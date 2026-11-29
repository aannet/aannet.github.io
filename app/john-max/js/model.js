import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/addons/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { toonGradient } from './toon.js';

// Poivre et sel : chaque sommet prend un gris tiré au hasard (majorité sombre, quelques mèches claires)
// valeurs sRGB converties en linéaire (les couleurs de sommet sont lues en linéaire par le shader)
const GREYS = [0.09, 0.14, 0.24, 0.42, 0.68].map((k) => new THREE.Color().setRGB(k, k, k * 1.03, THREE.SRGBColorSpace).toArray());
const WEIGHTS = [0.3, 0.24, 0.2, 0.16, 0.1];
function grey() {
  let r = Math.random();
  for (let i = 0; i < GREYS.length; i++) { if ((r -= WEIGHTS[i]) <= 0) return GREYS[i]; }
  return GREYS[0];
}
function saltPepper(geo) {
  const n = geo.attributes.position.count, c = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) c.set(grey(), i * 3);
  geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
}

// Mèches dressées : cônes posés sur les sommets du dessus du crâne (espace monde, pose de repos),
// orientés selon la normale, vers le haut et un peu vers l'arrière. Fusionnés en un seul maillage.
function spikes(src, world, { count = 42, len = 0.11 }, colored) {
  const pos = src.attributes.position, nor = src.attributes.normal;
  const nm = new THREE.Matrix3().getNormalMatrix(world);
  const pts = [];
  let top = -Infinity;
  const v = new THREE.Vector3(), n = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) top = Math.max(top, v.fromBufferAttribute(pos, i).applyMatrix4(world).y);
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).applyMatrix4(world);
    n.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize();
    if (n.y > 0.2 && v.y > top - 0.11 && n.z < 0.75) pts.push([v.clone(), n.clone()]);
  }
  const geos = [], up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), q = new THREE.Quaternion(), m = new THREE.Matrix4();
  for (let k = 0; k < count && pts.length; k++) {
    const [p, nn] = pts[Math.floor(Math.random() * pts.length)];
    const L = len * (0.7 + Math.random() * 0.6);
    const cone = new THREE.ConeGeometry(0.02 + Math.random() * 0.012, L, 5).translate(0, L / 2, 0);
    dir.copy(nn).multiplyScalar(0.9).add(up.clone().multiplyScalar(0.55)).add(new THREE.Vector3((Math.random() - 0.5) * 0.25, 0, -0.55)).normalize();
    q.setFromUnitVectors(up, dir);
    m.compose(p.clone().addScaledVector(dir, -0.012), q, new THREE.Vector3(1, 1, 1));
    cone.applyMatrix4(m);
    if (colored) saltPepper(cone);
    geos.push(cone);
  }
  return mergeGeometries(geos);
}

// Personnage riggé (Quaternius, squelette 65 os) : toon + contour + liseré, habillé par teinte par sommet.
// L'habit est calculé une fois au chargement selon l'os dominant de chaque sommet :
// aucune texture à repeindre, et chaque ennemi a sa palette sans dupliquer la texture.

const _m = new THREE.Matrix4();

// Régions d'habit -> couleur (rgb 0..1) + opacité du mélange (a)
function clothAttribute(geo, skeleton, look) {
  const pos = geo.attributes.position, si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight;
  geo.computeBoundingBox();
  const bb = geo.boundingBox, H = bb.max.y - bb.min.y, cx = (bb.max.x + bb.min.x) / 2;
  const names = skeleton.bones.map((b) => b.name);
  const out = new Float32Array(pos.count * 4);
  const C = (hex) => new THREE.Color(hex);
  const pal = {
    shirt: look.shirt != null ? C(look.shirt) : null, pants: C(look.pants), boots: C(look.boots),
    belt: C(look.belt ?? 0x3a3c44), hands: look.hands != null ? C(look.hands) : null, ink: C(0x1c1416),
    pocket: C(look.pants).multiplyScalar(1.6), flap: C(look.pants).multiplyScalar(0.45), red: C(0x6a1414),
  };
  const v = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i);
    const t = (v.y - bb.min.y) / H; // hauteur relative 0 (pieds) .. 1 (tête)
    // os dominant et poids vers la main / le pied
    let best = 0, bw = -1, handW = 0, footW = 0;
    for (let k = 0; k < 4; k++) {
      const w = sw.getComponent(i, k), n = names[si.getComponent(i, k)] || '';
      if (w > bw) { bw = w; best = n; }
      if (/^(hand|index|middle|ring|pinky|thumb)/.test(n)) handW += w;
      if (/^(foot|ball)/.test(n)) footW += w;
    }
    let c = null;
    if (footW > 0.2 || t < 0.12) c = pal.boots;
    else if (/^(thigh|calf)/.test(best) || (best === 'pelvis' && t < 0.57)) {
      // cargo : poches latérales sur les cuisses (casse l'effet collant)
      // poche cargo sur le côté de la cuisse : plus claire, rabat sombre en haut
      const side = look.tank && /^thigh/.test(best) && Math.abs(v.x - cx) > H * 0.04;
      c = side && t > 0.31 && t < 0.43 ? (t > 0.405 ? pal.flap : pal.pocket) : pal.pants;
    }
    else if (best === 'pelvis' || (/^spine_01/.test(best) && t < 0.585)) c = t > 0.55 ? pal.belt : pal.pants;
    else if (/^spine/.test(best) && pal.shirt) c = pal.shirt;
    // débardeur : couvre aussi la poitrine (os des clavicules), les épaules et les bras restent nus
    else if (look.tank && pal.shirt && /^clavicle/.test(best) && Math.abs(v.x - cx) < H * 0.062 && t < 0.815) c = pal.shirt;
    else if (handW > 0.35 && pal.hands) c = pal.hands;
    else if (look.tattoo && /^(upperarm|clavicle|lowerarm)_/.test(best) && !(/^lowerarm/.test(best) && t < 0.66)) {
      // tatouage Oni (irezumi) épaules + bras, des deux côtés (comme sur l'écran titre) : visible quel que soit
      // le sens où John regarde ; grandes volutes d'encre noire, aplats rouge sombre
      const a = Math.sin(v.y * 24 + Math.sin(v.z * 22 + v.x * 16) * 2.2);
      const r = Math.sin(v.y * 13 - v.z * 18 + 1.3) * Math.cos(v.x * 14);
      c = a > 0.15 ? pal.ink : r > 0.35 ? pal.red : null;
    } else if (look.tattoo && best === 'neck_01' && Math.abs(v.x - cx) > 0.015 && t < 0.875) {
      if (Math.sin(v.y * 30 + v.z * 26) > 0) c = pal.ink; // remonte sur le côté du cou
    }
    if (c) { out[i * 4] = c.r; out[i * 4 + 1] = c.g; out[i * 4 + 2] = c.b; out[i * 4 + 3] = c === pal.red ? 0.9 : 1; }
  }
  geo.setAttribute('aCloth', new THREE.BufferAttribute(out, 4));
}

// Patch du shader toon : habit par sommet + liseré (rim) fresnel
function patchToon(mat, rim, k = 0.55, pw = 4) {
  const rimColor = new THREE.Color(rim || 0x000000).multiplyScalar(k);
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uRim = { value: rimColor };
    sh.uniforms.uRimPow = { value: pw };
    sh.vertexShader = 'attribute vec4 aCloth;\nvarying vec4 vCloth;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvCloth = aCloth;');
    sh.fragmentShader = 'uniform vec3 uRim;\nuniform float uRimPow;\nvarying vec4 vCloth;\n' + sh.fragmentShader
      .replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vCloth.rgb, vCloth.a);')
      .replace('#include <opaque_fragment>', 'outgoingLight += uRim * pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), uRimPow) * (1.0 - 0.65 * vCloth.a);\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey = () => 'cloth-rim';
}

const BOUNDS = new THREE.Sphere(new THREE.Vector3(0, 0.95, 0), 1.35);

// Contour inverted hull compatible skinning : on gonfle la position avant le skinning
const outlineMat = new THREE.MeshBasicMaterial({ color: 0x0c0810, side: THREE.BackSide });
outlineMat.onBeforeCompile = (sh) => {
  sh.vertexShader = sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = position + normal * 0.012;');
};

export class Model {
  // look : { body: 'male'|'female', hair: [...], hairColor, skin, shirt, pants, boots, hands, tattoo, rim }
  constructor(lib, look) {
    this.root = cloneSkinned(lib[look.body].scene);
    this.mats = [];
    const g = toonGradient();
    let body = null;
    this.root.traverse((o) => {
      if (!o.isMesh) return;
      // culling sur une sphère fixe autour du perso (le calcul auto d'un skinned mesh suivrait mal les poses)
      if (o.isSkinnedMesh) o.boundingSphere = BOUNDS.clone();
      const src = o.material;
      const mat = new THREE.MeshToonMaterial({ color: 0xffffff, map: src.map || null, gradientMap: g });
      if (/superhero/i.test(src.name)) {
        body = o;
        o.geometry = o.geometry.clone();
        clothAttribute(o.geometry, o.skeleton, look);
        if (look.skin) mat.color.set(look.skin);
        patchToon(mat, look.rim, look.rimK, look.rimPow);
      } else if (/hair/i.test(src.name)) { // sourcils
        mat.map = null; mat.color.set(look.hairColor ?? 0x1b1512);
      }
      o.material = mat;
      this.mats.push(mat);
    });
    this.body = body;
    const outline = new THREE.SkinnedMesh(body.geometry, outlineMat);
    outline.bind(body.skeleton, body.bindMatrix);
    outline.boundingSphere = BOUNDS.clone();
    body.parent.add(outline);

    this.bones = {};
    for (const b of body.skeleton.bones) this.bones[b.name] = b;

    // Coiffures : maillages statiques « origine au corps », rattachés à l'os de la tête.
    // look.saltPepper : gris aléatoires par sommet (poivre et sel) ; look.spikes : mèches dressées générées
    // sur le dessus du crâne de la coupe rasée.
    this.root.updateWorldMatrix(true, true);
    const head = this.bones.Head;
    const inv = new THREE.Matrix4().copy(head.matrixWorld).invert();
    const hairMat = new THREE.MeshToonMaterial({ color: look.saltPepper ? 0xffffff : look.hairColor ?? 0x1b1512, gradientMap: g, vertexColors: !!look.saltPepper });
    this.mats.push(hairMat);
    const attach = (geo, world) => {
      const m = new THREE.Mesh(geo, hairMat);
      m.matrixAutoUpdate = false;
      m.matrix.multiplyMatrices(inv, world);
      m.frustumCulled = false;
      head.add(m);
    };
    for (const h of look.hair || []) {
      const scene = lib['hair_' + h].scene.clone();
      scene.updateWorldMatrix(true, true);
      scene.traverse((o) => {
        if (!o.isMesh) return;
        let geo = o.geometry;
        if (look.saltPepper) { geo = geo.clone(); saltPepper(geo); }
        attach(geo, o.matrixWorld);
        if (look.spikes && h === 'buzzed') attach(spikes(o.geometry, o.matrixWorld, look.spikes, !!look.saltPepper), new THREE.Matrix4());
      });
    }

    // Points de contact (hitboxes) accrochés aux os
    this.tips = {};
    const tip = (name, bone, off) => { const o = new THREE.Object3D(); o.position.fromArray(off); this.bones[bone].add(o); this.tips[name] = o; };
    tip('fistL', 'hand_l', [0, 0.08, 0]);
    tip('fistR', 'hand_r', [0, 0.08, 0]);
    tip('footL', 'ball_l', [0, 0.05, 0]);
    tip('footR', 'ball_r', [0, 0.05, 0]);
    tip('head', 'Head', [0, 0.25, 0]);

    // Animation
    this.mixer = new THREE.AnimationMixer(this.root);
    this.actions = {};
    this.current = null;
    for (const [name, clip] of Object.entries(lib.clips)) this.actions[name] = this.mixer.clipAction(clip);
  }

  // Joue un clip avec fondu. opts : { fade, loop, speed, from }
  play(name, opts = {}) {
    const a = this.actions[name];
    if (!a) return null;
    const { fade = 0.12, loop = /_Loop$/.test(name), speed = 1, from = 0 } = opts;
    if (this.current === a && loop) { a.timeScale = speed; return a; }
    // crossFadeFrom laisse l'ancienne action active à poids 0 : sans ça, 12 actions restaient appliquées à chaque frame
    if (this.prev && this.prev !== a && this.prev !== this.current) this.prev.stop();
    this.prev = this.current;
    a.reset();
    a.setLoop(loop ? THREE.LoopRepeat : THREE.LoopOnce, Infinity);
    a.clampWhenFinished = !loop;
    a.timeScale = speed;
    a.time = from;
    a.enabled = true;
    a.setEffectiveWeight(1);
    if (this.current && this.current !== a) a.crossFadeFrom(this.current, fade, false);
    a.play();
    this.current = a;
    return a;
  }

  update(dt) {
    this.mixer.update(dt);
  }

  // Flash d'impact (blanc) ou teinte de télégraphie (couleur)
  setFlash(k, color = null) {
    for (const m of this.mats) color ? m.emissive.copy(color).multiplyScalar(k) : m.emissive.setRGB(k, k, k);
  }
}
