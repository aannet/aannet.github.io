import { MeshoptSimplifier } from 'meshoptimizer/simplifier';
import * as THREE from 'three';
import { canvas, canvasTexture } from './canvas.js';
import { patchShader } from './shader.js';
import { PHOTO } from './photo.js';
import { RAPIER } from './physics.js';
import { G, groups } from './config.js';

import { hash2, vnoise, smooth } from './noise.js';
export { hash2, vnoise, smooth }; // compat : les niveaux importaient le bruit d'ici

// Textures de détail procédurales (tuilées en coordonnées monde)
function canvasTex(size, draw, repeat = true) { const [c, x] = canvas(size); draw(x, size); return canvasTexture(c, { repeat }); }
const grain = (x, s, base, amp, n, sz = 2) => {
  for (let i = 0; i < n; i++) { const v = base + (Math.random() - 0.5) * amp | 0; x.fillStyle = `rgb(${v},${v},${v - 2})`; x.fillRect(Math.random() * s, Math.random() * s, sz, sz); }
};
let TERRAIN_TEX = null;
const _n = new THREE.Vector3();
// Simplification du terrain (meshoptimizer, chargé au démarrage par main.js) : erreur absolue en mètres
function simplifyTerrain(geo, err) {
  const S = MeshoptSimplifier; if (!S || !S.supported || !S._ok) return;
  const idx = geo.index.array, pos = geo.attributes.position.array;
  const [out] = S.simplify(new Uint32Array(idx), pos, 3, 0, err, ['LockBorder', 'ErrorAbsolute']);
  geo.setIndex(new THREE.BufferAttribute(pos.length / 3 > 65535 ? out : new Uint16Array(out), 1));
}
export async function initTerrainSimplifier() { try { await MeshoptSimplifier.ready; MeshoptSimplifier._ok = true; } catch { /* pas de simplification */ } }
export const TEX = {
  asphalt: () => canvasTex(256, (x, s) => {
    x.fillStyle = '#56575a'; x.fillRect(0, 0, s, s); grain(x, s, 88, 40, 5000);
    x.strokeStyle = 'rgba(30,30,32,.55)'; x.lineWidth = 1;
    for (let i = 0; i < 6; i++) { x.beginPath(); let px = Math.random() * s, py = Math.random() * s; x.moveTo(px, py); for (let k = 0; k < 7; k++) { px += (Math.random() - 0.5) * 50; py += (Math.random() - 0.5) * 50; x.lineTo(px, py); } x.stroke(); }
    for (let i = 0; i < 4; i++) { x.fillStyle = 'rgba(74,76,80,.16)'; x.beginPath(); x.ellipse(Math.random() * s, Math.random() * s, 20 + Math.random() * 40, 14 + Math.random() * 30, Math.random() * 3, 0, 7); x.fill(); }
  }),
  concrete: () => canvasTex(256, (x, s) => {
    x.fillStyle = '#8d8a83'; x.fillRect(0, 0, s, s); grain(x, s, 140, 30, 3500);
    x.strokeStyle = 'rgba(60,58,54,.7)'; x.lineWidth = 2; // dalles d'1 m (la texture couvre 2 m)
    for (let i = 0; i <= 2; i++) { x.beginPath(); x.moveTo(i * s / 2, 0); x.lineTo(i * s / 2, s); x.stroke(); x.beginPath(); x.moveTo(0, i * s / 2); x.lineTo(s, i * s / 2); x.stroke(); }
    for (let i = 0; i < 8; i++) { x.fillStyle = `rgba(${90 + Math.random() * 30},${95 + Math.random() * 30},70,.25)`; x.fillRect(Math.random() * s, Math.random() * s, 16 + Math.random() * 40, 10 + Math.random() * 30); }
  }),
  grass: () => canvasTex(256, (x, s) => {
    x.fillStyle = '#5b6340'; x.fillRect(0, 0, s, s);
    for (let i = 0; i < 9000; i++) { const g = 80 + Math.random() * 50 | 0; x.fillStyle = `rgb(${g - 20},${g},${g - 45})`; x.fillRect(Math.random() * s, Math.random() * s, 1.5, 3); }
    for (let i = 0; i < 14; i++) { x.fillStyle = 'rgba(105,88,62,.45)'; x.beginPath(); x.ellipse(Math.random() * s, Math.random() * s, 8 + Math.random() * 22, 6 + Math.random() * 16, Math.random() * 3, 0, 7); x.fill(); }
  }),
};

// Terrain : heightfield Rapier + maillage peint (asphalte / béton / herbe par une carte de matières)
// + carte de marquages (peinture, taches, papiers) + trottoirs surélevés en bandes.
export class Terrain {
  constructor(spec) {
    this.spec = spec;
    this.x0 = spec.x0; this.x1 = spec.x1; this.z0 = spec.z0; this.z1 = spec.z1; this.res = spec.res;
    this.nx = Math.round((this.x1 - this.x0) / this.res); this.nz = Math.round((this.z1 - this.z0) / this.res);
    // grille de hauteurs du sol (sans trottoirs)
    this.h = new Float32Array((this.nx + 1) * (this.nz + 1));
    for (let j = 0; j <= this.nz; j++) for (let i = 0; i <= this.nx; i++)
      this.h[j * (this.nx + 1) + i] = spec.ground(this.x0 + i * this.res, this.z0 + j * this.res);
  }
  // Hauteur du sol interpolée sur la grille (cohérente avec le collider et le maillage)
  groundAt(x, z) {
    const fx = Math.max(0, Math.min(this.nx - 1e-4, (x - this.x0) / this.res)), fz = Math.max(0, Math.min(this.nz - 1e-4, (z - this.z0) / this.res));
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, W = this.nx + 1;
    const a = this.h[j * W + i], b = this.h[j * W + i + 1], c = this.h[(j + 1) * W + i], d = this.h[(j + 1) * W + i + 1];
    // même découpage en triangles que PlaneGeometry
    return u + v <= 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  }
  // Hauteur où marchent les personnages (trottoirs compris)
  heightAt(x, z) { return this.groundAt(x, z) + (this.spec.sidewalk(x, z) ? this.spec.curb : 0); }

  build(scene, phys) {
    const root = new THREE.Group();
    // ---- collider
    const rows = this.nz, cols = this.nx, hf = new Float32Array((rows + 1) * (cols + 1));
    for (let r = 0; r <= rows; r++) for (let c = 0; c <= cols; c++) hf[r + c * (rows + 1)] = this.h[r * (cols + 1) + c];
    const desc = RAPIER.ColliderDesc.heightfield(rows, cols, hf, { x: this.x1 - this.x0, y: 1, z: this.z1 - this.z0 })
      .setTranslation((this.x0 + this.x1) / 2, 0, (this.z0 + this.z1) / 2).setFriction(0.9)
      .setCollisionGroups(groups(G.GROUND, 0xffff));
    phys.world.createCollider(desc, phys.staticBody);

    // ---- maillage : tranches de 16 m le long de Z (chacune cullée), normales analytiques (pas de couture),
    // puis simplifiées à 5 mm d'erreur avec bords verrouillés (les tranches se raccordent exactement)
    const geos = [], SL = 16, rowsPer = Math.round(SL / this.res);
    for (let j0 = 0; j0 < this.nz; j0 += rowsPer) {
      const nzS = Math.min(rowsPer, this.nz - j0), za = this.z0 + j0 * this.res, zb = za + nzS * this.res;
      const geo = new THREE.PlaneGeometry(this.x1 - this.x0, zb - za, this.nx, nzS);
      geo.rotateX(-Math.PI / 2); geo.translate((this.x0 + this.x1) / 2, 0, (za + zb) / 2);
      const pos = geo.attributes.position, nor = geo.attributes.normal, e = this.res;
      for (let k = 0; k < pos.count; k++) {
        const x = pos.getX(k), z = pos.getZ(k), g = this.spec.ground;
        pos.setY(k, g(x, z));
        _n.set(g(x - e, z) - g(x + e, z), 2 * e, g(x, z - e) - g(x, z + e)).normalize(); nor.setXYZ(k, _n.x, _n.y, _n.z);
      }
      simplifyTerrain(geo, 0.005);
      geo.computeBoundingSphere(); geo.computeBoundingBox();
      geos.push(geo);
    }

    // cartes : matières (2 px/m) et marquages (8 px/m)
    const W = this.x1 - this.x0, D = this.z1 - this.z0;
    const matC = document.createElement('canvas'); matC.width = W * 2; matC.height = D * 2;
    const mk = document.createElement('canvas'); mk.width = W * 8; mk.height = D * 8;
    const toPx = (ppm) => ({ x: (x) => (x - this.x0) * ppm, z: (z) => (z - this.z0) * ppm, s: (m) => m * ppm });
    this.spec.paintMaterials(matC.getContext('2d'), toPx(2));
    this.spec.paintMarks(mk.getContext('2d'), toPx(8));
    const matTex = new THREE.CanvasTexture(matC); matTex.flipY = false; matTex.colorSpace = THREE.NoColorSpace;
    // carte de lumière peinte (nuit) : flaques des lampadaires, ajoutées après l'éclairage. Coût fixe, quel que soit leur nombre
    const gl = document.createElement('canvas'); gl.width = this.spec.glow ? W * 2 : 1; gl.height = this.spec.glow ? D * 2 : 1;
    if (this.spec.glow) {
      const g = gl.getContext('2d'), P = toPx(2); g.fillStyle = '#000'; g.fillRect(0, 0, gl.width, gl.height); g.globalCompositeOperation = 'lighter';
      for (const l of this.spec.glow) {
        const c = l.color.map((v) => Math.round(v * 255)).join(','), gr = g.createRadialGradient(P.x(l.x), P.z(l.z), 0, P.x(l.x), P.z(l.z), P.s(l.r));
        gr.addColorStop(0, `rgba(${c},${l.a})`); gr.addColorStop(0.45, `rgba(${c},${l.a * 0.45})`); gr.addColorStop(1, `rgba(${c},0)`);
        g.fillStyle = gr; g.fillRect(P.x(l.x - l.r), P.z(l.z - l.r), P.s(l.r * 2), P.s(l.r * 2));
      }
    }
    const glTex = new THREE.CanvasTexture(gl); glTex.flipY = false; glTex.colorSpace = THREE.SRGBColorSpace;
    // couche de reprise par la nature (2 px/m) : R = litière de feuilles, G = boue et pousses, B = herbe ; peinte par spec.paintGrowth
    const grC = document.createElement('canvas'); grC.width = this.spec.paintGrowth ? W * 2 : 1; grC.height = this.spec.paintGrowth ? D * 2 : 1;
    { const g = grC.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, grC.width, grC.height); this.spec.paintGrowth?.(g, toPx(2)); }
    const grTex = new THREE.CanvasTexture(grC); grTex.flipY = false; grTex.colorSpace = THREE.NoColorSpace;
    const mkTex = new THREE.CanvasTexture(mk); mkTex.flipY = false; mkTex.colorSpace = THREE.SRGBColorSpace; mkTex.anisotropy = 4;
    const photo = !!PHOTO.asphalt;
    TERRAIN_TEX ||= { a: TEX.asphalt(), c: TEX.concrete(), g: TEX.grass() }; // textures de session
    const tx = photo ? { a: PHOTO.asphalt, c: PHOTO.concrete || TERRAIN_TEX.c, g: PHOTO.grass || TERRAIN_TEX.g } : TERRAIN_TEX;
    for (const t of Object.values(tx)) t.userData.shared = true;
    const mat = new THREE.MeshLambertMaterial({ color: 0xffffff });
    if (photo) mat.defines = { APO_PHOTO: '' };
    const u = {
      uMat: { value: matTex }, uMarks: { value: mkTex }, uGlow: { value: glTex }, uA: { value: tx.a }, uC: { value: tx.c }, uG: { value: tx.g },
      uOrigin: { value: new THREE.Vector2(this.x0, this.z0) }, uSize: { value: new THREE.Vector2(W, D) },
      uGrow: { value: grTex }, uLv: { value: PHOTO.leaves || grTex }, uMud: { value: PHOTO.mud || grTex },
    };
    patchShader(mat, photo ? 'apo-terrain-photo' : 'apo-terrain', {
      uniforms: u,
      vertex: [['#include <common>', '#include <common>\nvarying vec3 vW;'], ['#include <begin_vertex>', '#include <begin_vertex>\nvW = (modelMatrix * vec4(position, 1.0)).xyz;']],
      fragment: [
        ['#include <common>', `#include <common>
varying vec3 vW; uniform sampler2D uMat, uMarks, uA, uC, uG, uGlow; uniform vec2 uOrigin, uSize;
#ifdef APO_PHOTO
uniform sampler2D uGrow, uLv, uMud;
float apoH(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float apoN(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(apoH(i), apoH(i + vec2(1, 0)), f.x), mix(apoH(i + vec2(0, 1)), apoH(i + 1.), f.x), f.y); }
#endif`],
        ['#include <map_fragment>', `
  vec2 mu = (vW.xz - uOrigin) / uSize;
  vec3 w = texture2D(uMat, mu).rgb; w /= max(.001, w.r + w.g + w.b);
#ifdef APO_PHOTO
  // photo tuilée tous les 2,2 m (asphalte) et 2,5 m (herbe) ; deux tirages tournés de 90° mêlés par un bruit large : la répétition ne se voit plus
  vec2 p = vW.xz; float an = smoothstep(.35, .65, apoN(p * .11));
  vec3 ca = mix(texture2D(uA, p * .45).rgb, texture2D(uA, vec2(p.y, -p.x) * .45 + .37).rgb, an);
  vec3 cg = mix(texture2D(uG, p * .4).rgb, texture2D(uG, vec2(-p.y, p.x) * .4 + .61).rgb, an);
  cg = mix(vec3(dot(cg, vec3(.3, .55, .15))), cg, .75) * vec3(.9, 1.04, 1.); // herbe sèche moins orangée
  vec3 c = ca * .88 * w.r + texture2D(uC, p * .33).rgb * 2.2 * w.g + cg * w.b; // béton photo sombre (moyenne 0,4) remonté
  c *= .86 + .28 * apoN(p * .045);
  vec3 gr = texture2D(uGrow, mu).rgb; // la nature reprend : litière de feuilles et boue à pousses, bords rongés par le bruit
  if (gr.r + gr.g + gr.b > .02) { float e = apoN(p * 1.7) * .5 + .25; c = mix(c, texture2D(uLv, p * .55).rgb * .95, smoothstep(e - .2, e + .2, gr.r)); c = mix(c, texture2D(uMud, p * .4).rgb, smoothstep(e - .2, e + .2, gr.g));
    c = mix(c, texture2D(uG, p * .5).rgb * mix(vec3(.66, 1.02, .5), vec3(.86, .88, .62), smoothstep(.3, .7, apoN(p * .23))), smoothstep(e - .15, e + .25, gr.b)); } // vert frais ou paille, par grandes plages // B : herbe repoussée sous les touffes
#else
  vec3 c = texture2D(uA, vW.xz * .22).rgb * w.r + texture2D(uC, vW.xz * .5).rgb * w.g + texture2D(uG, vW.xz * .3).rgb * w.b;
  c *= .9 + .2 * texture2D(uA, vW.xz * .031).r;
#endif
  vec4 m = texture2D(uMarks, mu);
  diffuseColor.rgb = mix(c, m.rgb, m.a);`],
        ['#include <opaque_fragment>', 'outgoingLight += texture2D(uGlow, (vW.xz - uOrigin) / uSize).rgb * diffuseColor.rgb * 2.2;\n#include <opaque_fragment>'],
      ],
    });
    for (const geo of geos) { const mesh = new THREE.Mesh(geo, mat); mesh.receiveShadow = true; root.add(mesh); }

    // ---- trottoirs : dalle qui suit le terrain + bordure verticale
    root.add(this._sidewalks(photo && PHOTO.slabs ? PHOTO.slabs : tx.c, photo && !!PHOTO.slabs));
    scene.add(root);
    return root;
  }

  _sidewalks(concreteTex, slabs = false) {
    const spec = this.spec, curb = spec.curb, step = 0.5;
    const pos = [], col = [], idx = [];
    const add = (x, y, z, k) => { pos.push(x, y, z); col.push(k, k, k * 0.98); return pos.length / 3 - 1; };
    for (const s of spec.sidewalks) { // bande axis-aligned {x0,x1,z0,z1}
      const alongZ = (s.z1 - s.z0) >= (s.x1 - s.x0);
      const L = alongZ ? s.z1 - s.z0 : s.x1 - s.x0, n = Math.max(1, Math.ceil(L / step));
      const across = alongZ ? [s.x0, s.x1] : [s.z0, s.z1];
      const row = [];
      for (let i = 0; i <= n; i++) {
        const t = (alongZ ? s.z0 : s.x0) + (L * i) / n;
        const pts = across.map((a) => (alongZ ? [a, t] : [t, a]));
        const top = pts.map(([x, z]) => add(x, this.groundAt(x, z) + curb, z, 1));
        const bot = pts.map(([x, z]) => add(x, this.groundAt(x, z) - 0.05, z, 0.62));
        const topE = pts.map(([x, z]) => add(x, this.groundAt(x, z) + curb, z, 0.8));
        row.push({ top, bot, topE });
      }
      for (let i = 0; i < n; i++) {
        const a = row[i], b = row[i + 1];
        idx.push(a.top[0], b.top[0], a.top[1], a.top[1], b.top[0], b.top[1]); // dessus
        for (const e of [0, 1]) idx.push(a.topE[e], a.bot[e], b.topE[e], b.topE[e], a.bot[e], b.bot[e]); // bordures
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide });
    patchShader(m, slabs ? 'apo-sidewalk-slabs' : 'apo-sidewalk', {
      uniforms: { uC: { value: concreteTex } },
      vertex: [['#include <common>', '#include <common>\nvarying vec3 vW2;'], ['#include <begin_vertex>', '#include <begin_vertex>\nvW2 = (modelMatrix * vec4(position, 1.0)).xyz;']],
      // dalles photo : 3 × 3 dalles de 60 cm par tuile de 1,8 m ; sinon béton procédural (2 m)
      fragment: [['#include <common>', '#include <common>\nvarying vec3 vW2; uniform sampler2D uC;'], ['#include <map_fragment>', slabs ? 'diffuseColor.rgb *= texture2D(uC, vW2.xz * .555 + vW2.y * .555).rgb * 1.9;' : 'diffuseColor.rgb *= texture2D(uC, vW2.xz * .5 + vW2.y * .5).rgb * 1.15;']],
    });
    const mesh = new THREE.Mesh(g, m); mesh.receiveShadow = true; mesh.castShadow = false;
    return mesh;
  }
}
