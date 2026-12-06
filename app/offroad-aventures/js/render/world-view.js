// Rendu du monde : terrain à facettes, mer, rivière, écume du rivage, pont, balises, décor instancié.
import { T, scene, uTime, cutaway, moodU } from './ctx.js';
import { mergeParts, mt, NOISE } from './geom.js';
import { W, H, WL, N, NP, CS, HALF, MUD, MUDS, ROCK, CORN, BR, brAt, sample } from '../world/terrain.js';
import { activeCam } from './ctx.js';
import { uCarG } from './grass.js';
import { PI, lerp } from '../util.js';

// Mer : grille qui suit la caméra, vagues dans le shader.
const wGeo = new T.PlaneGeometry(320, 320, 160, 160); wGeo.rotateX(-PI / 2);
// pluie : ronds qui s'élargissent sur l'eau (une goutte par case de 1,4 m, phase aléatoire) → rg
const RINGS = '{vec2 q=P*.7,c=floor(q),f=fract(q)-.5;float h=hs(c),ph=fract(uTime*1.25+h),r=length(f-(vec2(h,hs(c+7.))-.5)*.5);rg=smoothstep(.06,0.,abs(r-ph*.42))*(1.-ph)*uRain;}';
// teinte des eaux dessinées sans éclairage (rivière, écume), selon le moment de la journée
export const moodTint = { value: new T.Vector3(1, 1, 1) };
export const wMat = new T.MeshPhongMaterial({ color: 0x2c9fc6, transparent: true, opacity: 0.72, shininess: 80, specular: 0xa8e4ff, flatShading: true, depthWrite: false });
wMat.onBeforeCompile = s => {
  s.uniforms.uTime = uTime; s.uniforms.uRain = moodU.uRain;
  s.fragmentShader = 'uniform float uTime,uRain;varying vec2 vWq;\n' + NOISE + s.fragmentShader.replace('#include <dithering_fragment>', '#include <dithering_fragment>\nfloat rg=0.;vec2 P=vWq;' + RINGS + 'gl_FragColor.rgb+=rg*.28;');
  s.vertexShader = 'uniform float uTime;varying vec2 vWq;\n' + s.vertexShader.replace('#include <begin_vertex>',
    'vec3 transformed=vec3(position);vec4 wq=modelMatrix*vec4(position,1.);vWq=wq.xz;transformed.y+=0.085*sin(wq.x*0.31+uTime*1.2)+0.07*sin(wq.z*0.37-uTime*0.9)+0.045*sin((wq.x+wq.z)*0.62+uTime*1.8);');
};
export const water = new T.Mesh(wGeo, wMat); water.renderOrder = 2; scene.add(water);

// Rivière : traînées calées sur l'axe (coordonnée latérale en mètres), vitesse = débit.
const rivMat = new T.ShaderMaterial({ uniforms: { uTime, uTint: moodTint, uRain: moodU.uRain }, transparent: true, depthWrite: false, side: T.DoubleSide,
  vertexShader: 'attribute float aSl;attribute float aFd;attribute float aFb;attribute float aAc;attribute float aHw;varying vec2 vUv;varying float vSl;varying float vFd;varying float vFb;varying float vAc;varying float vHw;void main(){vUv=uv;vSl=aSl;vFd=aFd;vFb=aFb;vAc=aAc;vHw=aHw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: NOISE + 'uniform float uTime;uniform vec3 uTint;uniform float uRain;varying vec2 vUv;varying float vSl;varying float vFd;varying float vFb;varying float vAc;varying float vHw;void main(){float ac=vAc,s=vUv.y*5.,T=uTime*vSl*1.5,eW=vHw-abs(ac);float n1=vn(vec2(ac*.8,(s-T)*.22)),n2=vn(vec2(ac*1.6+4.,(s-T*1.2)*.45)),n3=vn(vec2(ac*.45+9.,(s-T*.8)*.11));float lines=smoothstep(.64,.93,n1*.55+n2*.45);float fleck=smoothstep(.83,.97,vn(vec2(ac*2.4,(s-T*1.1))));float rap=clamp((vSl-.9)*.45,0.,1.);float foam=lines*(.3+rap*.5+vFb*.12)+fleck*.4+smoothstep(.55-rap*.25,.9,n3)*rap*.8;float bank=smoothstep(1.1,0.,eW)*(.45+.55*vn(vec2(ac*1.3,(s-T)*.5)));vec3 c=mix(vec3(.38,.73,.8),vec3(.12,.44,.58),smoothstep(0.,2.6,eW)*(1.-vFb*.6))+(n3-.5)*.07;c=mix(c,vec3(.95,.98,1.),clamp(foam+bank*.85,0.,1.));float rg=0.;vec2 P=vec2(ac,s*2.);' + RINGS + 'gl_FragColor=vec4(c*uTint+rg*.3,(.8+foam*.15)*vFd);}' });
const shoreMat = new T.ShaderMaterial({ uniforms: { uTime, uTint: moodTint }, transparent: true, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
  vertexShader: 'varying vec2 vUv;varying vec2 vW;void main(){vUv=uv;vW=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: NOISE + 'uniform float uTime;uniform vec3 uTint;varying vec2 vUv;varying vec2 vW;void main(){float x=vUv.x;float ph=fract(uTime*.2+vn(vW*.04)*2.);float ln=1.-ph;float wv=smoothstep(.15,0.,abs(x-ln))*(1.-ln*.4)*smoothstep(0.,.12,ph);float sh=smoothstep(.4,.08,x)*.5;float n=vn(vW*1.4+vec2(uTime*.15,0.))*.6+vn(vW*3.1)*.4;float a=(wv+sh)*smoothstep(.3,.62,n)*smoothstep(1.,.75,x);if(a<.01)discard;gl_FragColor=vec4(vec3(.96,.98,1.)*uTint,a*.85);}' });

const terrMat = wetGround(cutaway(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })));
// sol mouillé : couleurs plus sombres, flaques sur le plat (reflet gris du ciel)
function wetGround(m) {
  const prev = m.onBeforeCompile;
  m.onBeforeCompile = (s, r) => {
    prev && prev(s, r); Object.assign(s.uniforms, moodU);
    s.vertexShader = 'varying vec3 vWp;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvWp=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = 'uniform float uWet;uniform vec3 uPud;varying vec3 vWp;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      if (uWet > 0.) { vec3 wn = normalize(cross(dFdx(vWp), dFdy(vWp))); float pud = uWet * smoothstep(.66, .73, vn(vWp.xz * .3)) * smoothstep(.975, .99, abs(wn.y));
        diffuseColor.rgb *= 1. - .3 * uWet; diffuseColor.rgb = mix(diffuseColor.rgb, uPud, pud * .8); }`);
  };
  return m;
}
const vcMat = () => new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });

// Modèles du décor (un seul maillage chacun, instancié).
const GEO = {
  pine: mergeParts([[new T.CylinderGeometry(.16, .24, 1.6, 5), 0x6b4a2f, mt(0, .8, 0)], [new T.ConeGeometry(1.5, 2.6, 6), 0x3d6a34, mt(0, 2.3, 0)], [new T.ConeGeometry(1.05, 2, 6), 0x4a7c3b, mt(0, 3.5, 0, 0, .5)]]),
  oak: mergeParts([[new T.CylinderGeometry(.18, .26, 1.8, 5), 0x6b4a2f, mt(0, .9, 0)], [new T.IcosahedronGeometry(1.6, 0), 0x5b8b39, mt(0, 2.8, 0)], [new T.IcosahedronGeometry(1.1, 0), 0x6a9a42, mt(.7, 3.4, .3)]]),
  // palmier : tronc courbe en anneaux, couronne de 9 palmes qui retombent (3 segments chacune), noix de coco
  palm: (() => {
    const p = [], H5 = 5.2, seg = 7, tx = t => 1.25 * t * t;
    for (let i = 0; i < seg; i++) {
      const t0 = i / seg, t1 = (i + 1) / seg, x0 = tx(t0), x1 = tx(t1), y0 = t0 * H5, y1 = t1 * H5, l = Math.hypot(x1 - x0, y1 - y0), r = lerp(.19, .12, t0);
      p.push([new T.CylinderGeometry(r * .92, r, l, 6), i % 2 ? 0x8a6e4b : 0x7a5f40, mt((x0 + x1) / 2, (y0 + y1) / 2, 0, 0, 0, -Math.atan2(x1 - x0, y1 - y0))]);
      p.push([new T.CylinderGeometry(r * 1.08, r * 1.08, .07, 6), 0x5f4a32, mt(x1, y1 - .02, 0, 0, 0, -Math.atan2(x1 - x0, y1 - y0))]);
    }
    const cx = tx(1), cy = H5;
    for (let f = 0; f < 9; f++) {
      const a = f / 9 * 2 * PI + (f % 2) * .2, ca = Math.cos(a), sa = Math.sin(a); let px = cx, py = cy + .1, pz = 0;
      for (let k = 0; k < 3; k++) {
        const pitch = .25 - k * .5 - (f % 3) * .12, L = .95 - k * .12, dx = ca * Math.cos(pitch) * L, dy = Math.sin(pitch) * L, dz = sa * Math.cos(pitch) * L;
        const m = new T.Matrix4().compose(new T.Vector3(px + dx / 2, py + dy / 2, pz + dz / 2), new T.Quaternion().setFromEuler(new T.Euler(0, -a, pitch, 'YXZ')), new T.Vector3(1, 1, 1));
        p.push([new T.BoxGeometry(L, .03, .62 - k * .14), k === 2 ? 0x6f9a45 : f % 2 ? 0x4c8a38 : 0x5a9a3f, m]);
        px += dx; py += dy; pz += dz;
      }
    }
    for (let i = 0; i < 3; i++) p.push([new T.IcosahedronGeometry(.15, 0), 0x6b5233, mt(cx + Math.cos(i * 2.1) * .2, cy - .15, Math.sin(i * 2.1) * .2)]);
    return mergeParts(p);
  })(),
  rock: mergeParts([[new T.IcosahedronGeometry(1, 0), 0x8e8a83, mt(0, 0, 0)]]),
  // souche coupée ras, cachée dans la prairie haute (pas d'ancrage : pas de sangle)
  cut: mergeParts([[new T.CylinderGeometry(.26, .3, .3, 7), 0x5e4127, mt(0, .15, 0)], [new T.CylinderGeometry(.24, .24, .02, 7), 0xb59466, mt(0, .3, 0)]]),
  // souche d'ancrage : tronc coupé, cerne clair, racines, sangle orange
  stump: mergeParts([[new T.CylinderGeometry(.27, .36, .75, 7), 0x5e4127, mt(0, .37, 0)], [new T.CylinderGeometry(.25, .25, .03, 7), 0xb59466, mt(0, .76, 0)],
    [new T.BoxGeometry(.7, .16, .14), 0x553a22, mt(.3, .06, 0, 0, 0, -.25)], [new T.BoxGeometry(.6, .14, .13), 0x553a22, mt(-.12, .06, .25, 0, 2.2, -.25)], [new T.BoxGeometry(.55, .14, .13), 0x553a22, mt(-.12, .06, -.26, 0, -2.2, -.25)],
    [new T.CylinderGeometry(.34, .34, .07, 7), 0xf2a33a, mt(0, .5, 0)]]),
};

let parts = [], bridgeV = null;

// --- boue : maillage fin (50 cm) qui suit la profondeur creusée par les roues
const mudMat = cutaway(new T.MeshPhongMaterial({ vertexColors: true, transparent: true, shininess: 46, specular: 0x5a4c38, flatShading: true }));
// Relief fin dans le shader : grain et mottes (normale perturbée par un bruit), taches de couleur, flaques brillantes.
{
  const cut = mudMat.onBeforeCompile;
  mudMat.onBeforeCompile = s => {
    cut(s);
    s.vertexShader = 'attribute float aWet;varying float vWet;varying vec3 vMW;\n' + s.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvWet=aWet;vMW=(modelMatrix*vec4(transformed,1.)).xyz;');
    s.fragmentShader = NOISE + 'varying float vWet;varying vec3 vMW;\n' + s.fragmentShader
      .replace('#include <color_fragment>', '#include <color_fragment>\n{vec2 q=vMW.xz;float big=vn(q*.22),c=vn(q*1.7)*.6+vn(q*5.3)*.4;diffuseColor.rgb*=mix(.62,1.12,big)*(.72+.5*c);float pud=smoothstep(.45,.85,vWet);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.075,.06),vWet*.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.3,.36,.38),pud*.55*(.6+.4*vn(q*2.)));}')
      .replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n{vec2 q=vMW.xz*2.4;float e=.08;float gx=vn(q+vec2(e,0.))-vn(q-vec2(e,0.))+.5*(vn(q*2.7+vec2(e,0.))-vn(q*2.7-vec2(e,0.)));float gz=vn(q+vec2(0.,e))-vn(q-vec2(0.,e))+.5*(vn(q*2.7+vec2(0.,e))-vn(q*2.7-vec2(0.,e)));float k=(1.-vWet*.95)*4.2;vec3 nV=normalize((viewMatrix*vec4(normalize(vec3(-gx*k,1.,-gz*k)),0.)).xyz);vec3 upV=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);normal=normalize(normal+nV-upV);}')
      .replace('#include <specularmap_fragment>', '#include <specularmap_fragment>\nspecularStrength*=.18+1.9*vWet;');
  };
}
let mudV = [];   // une entrée par zone : { M, mesh, nv, base }
const MST = 1;
const C_DRY = [.36, .27, .17], C_WET = [.19, .135, .085], C_DEEP = [.11, .085, .06];
function mudVertex(mud, i, j, pos, col, wetA) {
  const M = mud.M, st = MST, nv = mud.nv, ci = Math.min(M.n - 1, i * st), cj = Math.min(M.n - 1, j * st), c = cj * M.n + ci, v = j * nv + i;
  const d = M.depth[c], s = M.soft[c];
  pos[v * 3 + 1] = mud.base[v] - d;
  const wet = Math.min(1, Math.max(0, (d - M.base[c]) / .12 + s * .25)), deep = Math.min(1, Math.max(0, (d - .22) / .12));
  for (let q = 0; q < 3; q++) col[v * 4 + q] = (C_DRY[q] + (C_WET[q] - C_DRY[q]) * wet) * (1 - deep) + C_DEEP[q] * deep;
  col[v * 4 + 3] = Math.min(1, Math.max(0, (s - .03) / .25));
  // humidité : fond des ornières et cuvettes (flaques), plus luisant
  wetA[v] = Math.min(1, Math.max(0, (d - .06) / .12)) * s;
}
function buildMud(M) {
  const st = MST, nv = Math.floor((M.n - 1) / st) + 1, mud = { M, nv, base: new Float32Array(nv * nv), mesh: null };
  const pos = new Float32Array(nv * nv * 3), col = new Float32Array(nv * nv * 4), wet = new Float32Array(nv * nv), idx = [];
  for (let j = 0; j < nv; j++) for (let i = 0; i < nv; i++) {
    const v = j * nv + i, x = M.x0 + i * st * M.cs, z = M.z0 + j * st * M.cs, c = Math.min(M.n - 1, j * st) * M.n + Math.min(M.n - 1, i * st);
    pos[v * 3] = x; pos[v * 3 + 2] = z; mud.base[v] = sample(x, z) + M.depth[c] + .015;
    mudVertex(mud, i, j, pos, col, wet);
    if (i < nv - 1 && j < nv - 1) { const a = v, b = v + 1, d = v + nv, e = v + nv + 1; if (M.soft[c] > 0 || M.soft[Math.min(M.n * M.n - 1, c + st * M.n + st)] > 0) idx.push(a, d, b, b, d, e); }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 4)); g.setAttribute('aWet', new T.BufferAttribute(wet, 1)); g.setIndex(idx);
  for (const a of ['position', 'color', 'aWet']) g.attributes[a].setUsage(T.DynamicDrawUsage);
  const m = add(new T.Mesh(g, mudMat)); m.receiveShadow = true; m.renderOrder = 1; mud.mesh = m;
  mudV.push(mud);
}
// Met à jour les sommets touchés depuis la dernière image (rectangle sale tenu par la physique).
export function updateMud() {
  for (const mud of mudV) {
    const M = mud.M, dr = M.dirty; if (dr.i1 < dr.i0) continue;
    const st = MST, nv = mud.nv, g = mud.mesh.geometry, pos = g.attributes.position.array, col = g.attributes.color.array, wet = g.attributes.aWet.array;
    const i0 = Math.max(0, Math.floor(dr.i0 / st)), i1 = Math.min(nv - 1, Math.ceil(dr.i1 / st)), j0 = Math.max(0, Math.floor(dr.j0 / st)), j1 = Math.min(nv - 1, Math.ceil(dr.j1 / st));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) mudVertex(mud, i, j, pos, col, wet);
    const P = g.attributes.position, Cc = g.attributes.color, Wt = g.attributes.aWet, rows = j1 - j0 + 1;
    if (P.addUpdateRange) { for (const [A, w] of [[P, 3], [Cc, 4], [Wt, 1]]) { A.clearUpdateRanges(); A.addUpdateRange(j0 * nv * w, rows * nv * w); } }
    P.needsUpdate = true; Cc.needsUpdate = true; Wt.needsUpdate = true;
    dr.i0 = M.n; dr.i1 = -1; dr.j0 = M.n; dr.j1 = -1;
  }
}
const add = (m, own = true) => { scene.add(m); parts.push({ m, own }); return m; };

// (Re)construit tout le rendu du monde à partir de W (après generate()).
export function buildView() {
  // libère tout ce qui a été créé pour l'île précédente (géométries propres, matériaux et textures non partagés)
  const SHARED = new Set([wMat, rivMat, shoreMat, terrMat, mudMat]);
  for (const { m, own } of parts) { scene.remove(m); if (own) m.geometry.dispose(); for (const mt2 of [].concat(m.material || [])) if (!SHARED.has(mt2)) { mt2.map?.dispose(); mt2.dispose(); } m.dispose?.(); }
  parts = [];
  // terrain
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(W.geo.pos, 3)); g.setAttribute('normal', new T.BufferAttribute(W.geo.nor, 3)); g.setAttribute('color', new T.BufferAttribute(W.geo.col, 3));
  const terrain = add(new T.Mesh(g, terrMat)); terrain.receiveShadow = true;
  mudV = []; for (const M of MUDS) buildMud(M);
  // corniche : chaussée de terre, paroi et à-pic rocheux (grille fine, la même que la physique)
  if (CORN.on) {
    const C2 = CORN, n = C2.n, m = C2.m, pos = new Float32Array(n * m * 3), col = new Float32Array(n * m * 3), idx = [], c = new T.Color(), ROAD = new T.Color(0x9b7f55), RUT = new T.Color(0x7d6545), ROCKC = new T.Color(0x8a8580), GR = new T.Color(0x6f9a45);
    for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
      const v = j * n + i, h = C2.hg[v]; if (h !== h) continue;
      const x = C2.x0 + i * C2.cs, z = C2.z0 + j * C2.cs; pos.set([x, h + .02, z], v * 3);
      const hx = C2.hg[v + 1] === C2.hg[v + 1] && i < n - 1 ? C2.hg[v + 1] : h, hz = C2.hg[v + n] === C2.hg[v + n] && j < m - 1 ? C2.hg[v + n] : h, sl = Math.hypot(hx - h, hz - h) / C2.cs;
      c.copy(sl < .3 ? ROAD : sl < .7 ? GR : ROCKC); if (sl < .3 && Math.sin(x * 2.1 + z * 1.3) > .6) c.lerp(RUT, .5); col.set([c.r, c.g, c.b], v * 3);
      if (i < n - 1 && j < m - 1) { const a = C2.hg[v + 1], b = C2.hg[v + n], d = C2.hg[v + n + 1]; if (a === a && b === b && d === d) idx.push(v, v + n, v + 1, v + 1, v + n, v + n + 1); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    const mm = add(new T.Mesh(g, cutaway(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })))); mm.castShadow = mm.receiveShadow = true;
  }
  // champ de rochers : maillage fin calé sur la grille physique (ce qu'on voit est ce qui porte les roues)
  if (ROCK.on) {
    const R = ROCK, n = R.n, pos = new Float32Array(n * n * 3), col = new Float32Array(n * n * 3), idx = [], c = new T.Color(), A = new T.Color(0x8e8a83), B = new T.Color(0x6d6a64), D = new T.Color(0x56524b);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const v = j * n + i, x = R.x0 + i * R.cs, z = R.z0 + j * R.cs, g = R.hgt[v], nz = Math.sin(x * 3.1 + z * 1.7) * .5 + Math.sin(x * .9 - z * 2.3) * .5;
      pos[v * 3] = x; pos[v * 3 + 1] = sample(x, z) + .01; pos[v * 3 + 2] = z;
      c.copy(D).lerp(A, Math.min(1, g / .35)).lerp(B, .25 + .25 * nz); col.set([c.r, c.g, c.b], v * 3);
      if (i < n - 1 && j < n - 1) { const g4 = Math.max(g, R.hgt[v + 1], R.hgt[v + n], R.hgt[v + n + 1]); if (g4 > .02) idx.push(v, v + n, v + 1, v + 1, v + n, v + n + 1); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = add(new T.Mesh(g, cutaway(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true })))); m.castShadow = m.receiveShadow = true;
  }
  const RP = W.river;
  // ruban de la rivière (5 sommets par section)
  {
    const rv = [], ruv = [], at = { aSl: [], aFd: [], aFb: [], aAc: [], aHw: [] }, ri = [];
    let end = RP.length - 1; for (let i = 0; i < RP.length; i++) if (RP[i].sf <= .02) { end = Math.min(RP.length - 1, i + 2); break; }
    for (let i = 0; i <= end; i++) {
      const p = RP[i], ax = -p.tz, az = p.tx, e = p.w + 1.4, y = Math.max(p.sf, .02);
      for (const k of [-1, -.5, 0, .5, 1]) { rv.push(p.x + ax * e * k, y, p.z + az * e * k); ruv.push((k + 1) / 2, p.s / 5); at.aSl.push(p.fl); at.aFb.push(p.fb); at.aFd.push(Math.min(1, i / 3, (end - i) / 3)); at.aAc.push(k * e); at.aHw.push(p.w); }
      if (i < end) for (let c = 0; c < 4; c++) { const a = i * 5 + c; ri.push(a, a + 5, a + 1, a + 1, a + 5, a + 6); }
    }
    if (end > 2) {
      const rg = new T.BufferGeometry(); rg.setAttribute('position', new T.Float32BufferAttribute(rv, 3)); rg.setAttribute('uv', new T.Float32BufferAttribute(ruv, 2));
      for (const k in at) rg.setAttribute(k, new T.Float32BufferAttribute(at[k], 1)); rg.setIndex(ri);
      const m = add(new T.Mesh(rg, rivMat)); m.renderOrder = 2; m.frustumCulled = false;
    }
  }
  // écume du rivage (marching squares sur le niveau de la mer)
  {
    const fv = [], fu = [], LV = .03, MS = { 1: [3, 0], 2: [0, 1], 3: [3, 1], 4: [1, 2], 5: [3, 0, 1, 2], 6: [0, 2], 7: [3, 2], 8: [2, 3], 9: [0, 2], 10: [0, 1, 2, 3], 11: [1, 2], 12: [1, 3], 13: [0, 1], 14: [3, 0] };
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = j * NP + i, a = H[k], b = H[k + 1], c = H[k + NP + 1], d = H[k + NP], cs = (a > LV) | (b > LV) << 1 | (c > LV) << 2 | (d > LV) << 3;
      if (cs === 0 || cs === 15 || WL[k] > 0 || WL[k + 1] > 0 || WL[k + NP] > 0) continue;
      const x0 = -HALF + i * CS, z0 = -HALF + j * CS, E = [() => [x0 + (LV - a) / (b - a) * CS, z0], () => [x0 + CS, z0 + (LV - b) / (c - b) * CS], () => [x0 + (LV - d) / (c - d) * CS, z0 + CS], () => [x0, z0 + (LV - a) / (d - a) * CS]];
      let gx = ((b - a) + (c - d)) / 2, gz = ((d - a) + (c - b)) / 2; const gl = Math.hypot(gx, gz) || 1; gx /= -gl; gz /= -gl;
      const sg = MS[cs];
      for (let q = 0; q < sg.length; q += 2) {
        const P0 = E[sg[q]](), P1 = E[sg[q + 1]]();
        const A = [P0[0] - gx * .4, P0[1] - gz * .4], B = [P1[0] - gx * .4, P1[1] - gz * .4], C2 = [P0[0] + gx * 2.4, P0[1] + gz * 2.4], D = [P1[0] + gx * 2.4, P1[1] + gz * 2.4];
        fv.push(A[0], .07, A[1], B[0], .07, B[1], C2[0], .07, C2[1], B[0], .07, B[1], D[0], .07, D[1], C2[0], .07, C2[1]); fu.push(0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 0);
      }
    }
    const sgm = new T.BufferGeometry(); sgm.setAttribute('position', new T.Float32BufferAttribute(fv, 3)); sgm.setAttribute('uv', new T.Float32BufferAttribute(fu, 2));
    const m = add(new T.Mesh(sgm, shoreMat)); m.renderOrder = 3; m.frustumCulled = false;
  }
  // pont suspendu : pylônes et ancrages fixes ; tablier, suspentes et câbles déformés à chaque image (updateBridge)
  bridgeV = null;
  const b = W.bridge;
  if (b) {
    const p = [], yA = b.y(-b.LA), yB = b.y(b.LB), TH = 4.6;
    for (const [u, y, sg] of [[-b.LA - .3, yA, -1], [b.LB + .3, yB, 1]]) {
      for (const s2 of [-1, 1]) {
        p.push([new T.BoxGeometry(.38, TH + 1.2, .38), 0x5a4128, mt(u, y + TH / 2 - .5, s2 * (b.hw + .3))]);                    // pylône
        p.push([new T.BoxGeometry(.6, .5, .6), 0x7c7468, mt(u, y - .6, s2 * (b.hw + .3))]);                                        // socle
        const gu = u + sg * 5, gy = sample(b.cx + b.ax * gu + b.tx * s2 * (b.hw + .6), b.cz + b.az * gu + b.tz * s2 * (b.hw + .6));
        const dx = gu - u, dy = gy - (y + TH), l = Math.hypot(dx, dy);
        p.push([new T.BoxGeometry(l, .06, .06), 0x2e2a25, mt(u + dx / 2, y + TH + dy / 2, s2 * (b.hw + .3), 0, 0, Math.atan2(dy, dx))]);  // hauban arrière
        p.push([new T.BoxGeometry(.7, .4, .7), 0x7c7468, mt(gu, gy + .1, s2 * (b.hw + .3))]);                                     // massif d'ancrage
      }
      p.push([new T.BoxGeometry(.3, .3, 2 * b.hw + 1), 0x5a4128, mt(u, y + TH + .45, 0)]);                                          // traverse haute
      p.push([new T.BoxGeometry(1.4, .5, 2 * b.hw + .4), 0x7c7468, mt(u + sg * .2, y - .3, 0)]);                                    // culée
    }
    const m = add(new T.Mesh(mergeParts(p), vcMat()));
    m.position.set(b.cx, 0, b.cz); m.rotation.y = Math.atan2(-b.az, b.ax); m.castShadow = m.receiveShadow = true;
    // pièces mobiles, instanciées
    const nP = Math.ceil((b.LA + b.LB) / .5), nH = (BR.n - 2) * 2, nB = (BR.n - 1) * 2;
    const iMat = () => cutaway(new T.MeshLambertMaterial({ flatShading: true }));
    const planks = add(new T.InstancedMesh(new T.BoxGeometry(.42, .1, 2 * b.hw), iMat(), nP));
    const beams = add(new T.InstancedMesh(new T.BoxGeometry(1, .22, .16), iMat(), nB));
    const hang = add(new T.InstancedMesh(new T.BoxGeometry(.035, 1, .035), new T.MeshLambertMaterial({ color: 0x2e2a25 }), nH));
    const c = new T.Color();
    for (let i = 0; i < nP; i++) planks.setColorAt(i, c.setHex(i % 3 === 0 ? 0x7a5b3a : i % 3 === 1 ? 0x8b6a44 : 0x84643f));
    for (let i = 0; i < nB; i++) beams.setColorAt(i, c.setHex(0x5f4630));
    for (const im of [planks, beams, hang]) { im.castShadow = true; im.frustumCulled = false; im.instanceMatrix.setUsage(T.DynamicDrawUsage); }
    const cab = [-1, 1].map(() => { const g = new T.BufferGeometry(), pos = new Float32Array(33 * 2 * 3), idx = []; for (let i = 0; i < 32; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setIndex(idx); const mm = add(new T.Mesh(g, new T.MeshBasicMaterial({ color: 0x2e2a25, side: T.DoubleSide }))); mm.frustumCulled = false; return { g, pos }; });
    bridgeV = { b, planks, beams, hang, cab, nP, TH };
    updateBridge(true);
  }
  // deux planches sur le ravin, posées sur des traverses enterrées dans les berges
  const pk = W.planks;
  if (pk) {
    const p = [], ry = Math.atan2(-pk.az, pk.ax), rz = Math.atan(pk.sl);
    for (const s2 of [-1, 1]) {
      p.push([new T.BoxGeometry(pk.L * 2, .2, pk.hw * 2 - .04), 0x8a6a45, mt(0, pk.y0 - .1, s2 * pk.off, 0, 0, rz)]);
      p.push([new T.BoxGeometry(pk.L * 2 - .3, .04, .05), 0x5f4630, mt(0, pk.y0 + .005, s2 * pk.off + .1, 0, 0, rz)]);   // veine
      p.push([new T.BoxGeometry(pk.L * 2 - .3, .04, .05), 0x5f4630, mt(0, pk.y0 + .005, s2 * pk.off - .12, 0, 0, rz)]);
    }
    for (const u of [-pk.L + .6, pk.L - .6]) p.push([new T.CylinderGeometry(.18, .18, 2.4, 7).rotateX(Math.PI / 2), 0x5e4127, mt(u, pk.y0 - .32 + pk.sl * u, 0)]);
    const m = add(new T.Mesh(mergeParts(p), vcMat()));
    m.position.set(pk.cx, 0, pk.cz); m.rotation.y = ry; m.castShadow = m.receiveShadow = true;
  }
  // balises du gué
  if (W.fordMarks.length) {
    const p = [];
    for (const { x, z, h } of W.fordMarks) [[0xc0392b, .25], [0xf4efe4, .7], [0xc0392b, 1.15], [0xf4efe4, 1.5]].forEach(([c, y]) => p.push([new T.CylinderGeometry(.08, .08, .45, 6), c, mt(x, h + y, z)]));
    const m = add(new T.Mesh(mergeParts(p), vcMat())); m.castShadow = true;
  }
  // décor instancié
  const m4 = new T.Matrix4(), q = new T.Quaternion(), v = new T.Vector3(), sc = new T.Vector3(), c = new T.Color(), Y = new T.Vector3(0, 1, 0);
  for (const kind of ['pine', 'oak', 'palm', 'rock', 'stump']) {
    const list = W.decor[kind]; if (!list.length) continue;
    const im = new T.InstancedMesh(GEO[kind], wind(cutaway(vcMat()), WIND[kind] || 0), list.length);
    im.castShadow = true; im.receiveShadow = true;
    list.forEach((d, i) => { m4.compose(v.set(d.x, d.y, d.z), q.setFromAxisAngle(Y, d.ry), sc.set(d.sx, d.sy, d.sz)); im.setMatrixAt(i, m4); c.setHSL(0, 0, d.l); im.setColorAt(i, c); });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    add(im, false);
  }
  // prairie haute : rochers bas et souches cachés dans l'herbe (même forme que le relief de sample)
  for (const k of [0, 1]) {
    const list = W.hidden.filter(o => o.k === k); if (!list.length) continue;
    const mat = cutaway(vcMat()), prev = mat.onBeforeCompile;   // au-delà de l'herbe dessinée (20 m), on ne les voit pas non plus
    mat.onBeforeCompile = (s, r) => { prev && prev(s, r); s.uniforms.uCarG = uCarG; s.vertexShader = 'uniform vec3 uCarG;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n  if (distance(instanceMatrix[3].xz, uCarG.xz) > 20.) transformed *= 0.;'); };
    mat.customProgramCacheKey = () => 'hidden';
    const im = new T.InstancedMesh(k ? GEO.cut : GEO.rock, mat, list.length); im.receiveShadow = true;   // pas d'ombre : elle trahirait la pierre au loin
    list.forEach((o, i) => {
      if (k) m4.compose(v.set(o.x, o.y - .03, o.z), q.setFromAxisAngle(Y, o.x * 7.3), sc.set(o.r / .28, (o.h + .03) / .3, o.r / .28));
      else m4.compose(v.set(o.x, o.y - o.h * .35, o.z), q.setFromAxisAngle(Y, o.a), sc.set(o.r, o.h * 1.35, o.r));
      im.setMatrixAt(i, m4); if (k) c.setHSL(0, 0, .9); else c.setRGB(.6, .68, .48).multiplyScalar(.9 + (o.a % 1) * .15); im.setColorAt(i, c);   // pierres moussues : elles se fondent dans l'herbe
    });
    im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
    add(im, false);
  }
}

// Vent : les arbres se balancent (plus fort en haut), chaque instance avec sa phase. amp en mètres à 5 m de haut.
const WIND = { pine: .12, oak: .1, palm: .3 };
function wind(m, amp) {
  if (!amp) return m; const prev = m.onBeforeCompile; m.customProgramCacheKey = () => 'wind' + amp;   // un programme par amplitude
  m.onBeforeCompile = (s, r) => {
    prev && prev(s, r); s.uniforms.uTime = uTime;
    s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
      { vec3 ip = instanceMatrix[3].xyz; float hf = pow(max(position.y, 0.) / 5., 1.6), ph = ip.x * .21 + ip.z * .17;
        float g = sin(uTime * 1.3 + ph) * .7 + sin(uTime * 2.9 + ph * 1.7) * .3;
        transformed.x += g * ${amp.toFixed(3)} * hf; transformed.z += sin(uTime * 1.1 + ph * 1.3) * ${(amp * .5).toFixed(3)} * hf; }
      #endif`);
  };
  return m;
}

// Déforme le pont à chaque image selon l'état de la physique (flèche + roulis).
const _m4 = new T.Matrix4(), _q4 = new T.Quaternion(), _e4 = new T.Euler(), _v4 = new T.Vector3(), _s4 = new T.Vector3(), _cp = new T.Vector3(), _ct = new T.Vector3(), _cs = new T.Vector3(), _ca = new T.Vector3();
const W2 = (b, u, v, y, out) => out.set(b.cx + b.ax * u + b.tx * v, y, b.cz + b.az * u + b.tz * v);
let brSig = NaN;
export function updateBridge(force) {
  const V = bridgeV; if (!V) return;
  // pont immobile (personne dessus, oscillation éteinte) : rien à redessiner
  let sig = BR.broken ? 1e6 + BR.breakU : 0; for (let i = 0; i < BR.n; i++) sig += Math.abs(BR.d[i]) * (i + 1) + Math.abs(BR.r[i]) * (i + 7);
  if (!force && Math.abs(sig - brSig) < 1e-5) return; brSig = sig;
  const { b, planks, beams, hang, cab, nP, TH } = V, ry = Math.atan2(-b.az, b.ax), Lt = b.LA + b.LB;
  const deckY = u => { const k = brAt(u); return b.y(u) + k.d; };
  for (let i = 0; i < nP; i++) {
    const u = -b.LA + (i + .5) * Lt / nP, k = brAt(u), y = b.y(u) + k.d, sl = (b.y(u + .05) - b.y(u - .05)) / .1 + k.s;
    _q4.setFromEuler(_e4.set(k.r, ry, Math.atan(sl), 'YXZ')); // roulis autour de l'axe du pont
    _m4.compose(W2(b, u, 0, y - .05, _v4), _q4, _s4.set(1, 1, 1)); planks.setMatrixAt(i, _m4);
  }
  let j = 0;
  for (let i = 0; i < BR.n - 1; i++) {
    const u0 = BR.u0 + i * BR.du, u1 = u0 + BR.du, um = (u0 + u1) / 2, k = brAt(um);
    const y0 = deckY(u0), y1 = deckY(u1), sl = (y1 - y0) / BR.du;
    for (const s2 of [-1, 1]) {
      const y = (y0 + y1) / 2 + k.r * s2 * b.hw - .17;
      _q4.setFromEuler(_e4.set(0, ry, Math.atan(sl), 'YXZ'));
      _m4.compose(W2(b, um, s2 * (b.hw - .05), y, _v4), _q4, _s4.set(Math.hypot(BR.du, y1 - y0) + .02, 1, 1)); beams.setMatrixAt(j++, _m4);
    }
  }
  // câbles porteurs : parabole entre les têtes de pylônes, abaissée comme le tablier qu'ils portent
  const yA = b.y(-b.LA) + TH, yB = b.y(b.LB) + TH, cable0 = u => { const t = (u + b.LA) / Lt; return yA + (yB - yA) * t - (TH - 1.05 + (yA + yB) / 2 - TH - b.y((b.LB - b.LA) / 2)) * 4 * t * (1 - t); };
  const cableY = (u, s2) => { const k = brAt(u), t = (u + b.LA) / Lt, w = Math.min(1, 4 * t * (1 - t) * 1.6); return cable0(u) + (k.d + k.r * s2 * b.hw) * w; };
  j = 0;
  for (let i = 1; i < BR.n - 1; i++) {
    const u = BR.u0 + i * BR.du, k = brAt(u), yd = b.y(u) + k.d;
    for (const s2 of [-1, 1]) {
      const ye = yd + k.r * s2 * b.hw, yc = cableY(u, s2), h = Math.max(.05, yc - ye);
      _m4.compose(W2(b, u, s2 * (b.hw + .08), ye + h / 2, _v4), _q4.identity(), _s4.set(1, h, 1)); hang.setMatrixAt(j++, _m4);
    }
  }
  const cam = activeCam(); cam.getWorldPosition(_cp);
  cab.forEach(({ g, pos }, si) => {
    const s2 = si ? 1 : -1;
    for (let i = 0; i <= 32; i++) {
      const u = -b.LA - .3 + (Lt + .6) * i / 32; W2(b, u, s2 * (b.hw + .08), cableY(Math.max(-b.LA, Math.min(b.LB, u)), s2), _ct);
      _ca.set(b.ax, (cableY(Math.min(b.LB, u + .1), s2) - cableY(Math.max(-b.LA, u - .1), s2)) / .2, b.az).normalize();
      _cs.subVectors(_cp, _ct).cross(_ca).normalize().multiplyScalar(.045);
      pos.set([_ct.x + _cs.x, _ct.y + _cs.y, _ct.z + _cs.z, _ct.x - _cs.x, _ct.y - _cs.y, _ct.z - _cs.z], i * 6);
    }
    g.attributes.position.needsUpdate = true;
  });
  planks.instanceMatrix.needsUpdate = beams.instanceMatrix.needsUpdate = hang.instanceMatrix.needsUpdate = true;
  if (force) { planks.instanceColor.needsUpdate = beams.instanceColor.needsUpdate = true; }
}
