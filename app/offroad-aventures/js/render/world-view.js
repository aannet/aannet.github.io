// Rendu du monde : terrain à facettes, mer, rivière, écume du rivage, pont, balises, décor instancié.
import { T, scene, uTime, cutaway } from './ctx.js';
import { mergeParts, mt, NOISE } from './geom.js';
import { W, H, WL, N, NP, CS, HALF, MUD, sample } from '../world/terrain.js';
import { PI } from '../util.js';

// Mer : grille qui suit la caméra, vagues dans le shader.
const wGeo = new T.PlaneGeometry(320, 320, 160, 160); wGeo.rotateX(-PI / 2);
const wMat = new T.MeshPhongMaterial({ color: 0x2c9fc6, transparent: true, opacity: 0.72, shininess: 80, specular: 0xa8e4ff, flatShading: true, depthWrite: false });
wMat.onBeforeCompile = s => {
  s.uniforms.uTime = uTime;
  s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>',
    'vec3 transformed=vec3(position);vec4 wq=modelMatrix*vec4(position,1.);transformed.y+=0.085*sin(wq.x*0.31+uTime*1.2)+0.07*sin(wq.z*0.37-uTime*0.9)+0.045*sin((wq.x+wq.z)*0.62+uTime*1.8);');
};
export const water = new T.Mesh(wGeo, wMat); water.renderOrder = 2; scene.add(water);

// Rivière : traînées calées sur l'axe (coordonnée latérale en mètres), vitesse = débit.
const rivMat = new T.ShaderMaterial({ uniforms: { uTime }, transparent: true, depthWrite: false, side: T.DoubleSide,
  vertexShader: 'attribute float aSl;attribute float aFd;attribute float aFb;attribute float aAc;attribute float aHw;varying vec2 vUv;varying float vSl;varying float vFd;varying float vFb;varying float vAc;varying float vHw;void main(){vUv=uv;vSl=aSl;vFd=aFd;vFb=aFb;vAc=aAc;vHw=aHw;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: NOISE + 'uniform float uTime;varying vec2 vUv;varying float vSl;varying float vFd;varying float vFb;varying float vAc;varying float vHw;void main(){float ac=vAc,s=vUv.y*5.,T=uTime*vSl*1.5,eW=vHw-abs(ac);float n1=vn(vec2(ac*.8,(s-T)*.22)),n2=vn(vec2(ac*1.6+4.,(s-T*1.2)*.45)),n3=vn(vec2(ac*.45+9.,(s-T*.8)*.11));float lines=smoothstep(.64,.93,n1*.55+n2*.45);float fleck=smoothstep(.83,.97,vn(vec2(ac*2.4,(s-T*1.1))));float rap=clamp((vSl-.9)*.45,0.,1.);float foam=lines*(.3+rap*.5+vFb*.12)+fleck*.4+smoothstep(.55-rap*.25,.9,n3)*rap*.8;float bank=smoothstep(1.1,0.,eW)*(.45+.55*vn(vec2(ac*1.3,(s-T)*.5)));vec3 c=mix(vec3(.38,.73,.8),vec3(.12,.44,.58),smoothstep(0.,2.6,eW)*(1.-vFb*.6))+(n3-.5)*.07;c=mix(c,vec3(.95,.98,1.),clamp(foam+bank*.85,0.,1.));gl_FragColor=vec4(c,(.8+foam*.15)*vFd);}' });
const shoreMat = new T.ShaderMaterial({ uniforms: { uTime }, transparent: true, depthWrite: false, side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
  vertexShader: 'varying vec2 vUv;varying vec2 vW;void main(){vUv=uv;vW=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: NOISE + 'uniform float uTime;varying vec2 vUv;varying vec2 vW;void main(){float x=vUv.x;float ph=fract(uTime*.2+vn(vW*.04)*2.);float ln=1.-ph;float wv=smoothstep(.15,0.,abs(x-ln))*(1.-ln*.4)*smoothstep(0.,.12,ph);float sh=smoothstep(.4,.08,x)*.5;float n=vn(vW*1.4+vec2(uTime*.15,0.))*.6+vn(vW*3.1)*.4;float a=(wv+sh)*smoothstep(.3,.62,n)*smoothstep(1.,.75,x);if(a<.01)discard;gl_FragColor=vec4(.96,.98,1.,a*.85);}' });

const terrMat = cutaway(new T.MeshLambertMaterial({ vertexColors: true, flatShading: true }));
const vcMat = () => new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });

// Modèles du décor (un seul maillage chacun, instancié).
const GEO = {
  pine: mergeParts([[new T.CylinderGeometry(.16, .24, 1.6, 5), 0x6b4a2f, mt(0, .8, 0)], [new T.ConeGeometry(1.5, 2.6, 6), 0x3d6a34, mt(0, 2.3, 0)], [new T.ConeGeometry(1.05, 2, 6), 0x4a7c3b, mt(0, 3.5, 0, 0, .5)]]),
  oak: mergeParts([[new T.CylinderGeometry(.18, .26, 1.8, 5), 0x6b4a2f, mt(0, .9, 0)], [new T.IcosahedronGeometry(1.6, 0), 0x5b8b39, mt(0, 2.8, 0)], [new T.IcosahedronGeometry(1.1, 0), 0x6a9a42, mt(.7, 3.4, .3)]]),
  palm: (() => {
    const p = [];
    for (let i = 0; i < 4; i++) p.push([new T.CylinderGeometry(.12, .16, 1.25, 5), 0x8a6e4b, mt(i * i * .07, .6 + i * 1.18, 0, 0, 0, -.06 * i)]);
    for (let i = 0; i < 7; i++) { const a = i / 7 * 2 * PI; p.push([new T.BoxGeometry(.32, .05, 2.1), 0x4c8a38, mt(1.1 + Math.sin(a) * .9, 4.75, Math.cos(a) * .9, 0, a, 0).multiply(mt(0, 0, 0, .38, 0, 0))]); }
    p.push([new T.IcosahedronGeometry(.28, 0), 0x6b5233, mt(1.1, 4.7, 0)]);
    return mergeParts(p);
  })(),
  rock: mergeParts([[new T.IcosahedronGeometry(1, 0), 0x8e8a83, mt(0, 0, 0)]]),
  // souche d'ancrage : tronc coupé, cerne clair, racines, sangle orange
  stump: mergeParts([[new T.CylinderGeometry(.27, .36, .75, 7), 0x5e4127, mt(0, .37, 0)], [new T.CylinderGeometry(.25, .25, .03, 7), 0xb59466, mt(0, .76, 0)],
    [new T.BoxGeometry(.7, .16, .14), 0x553a22, mt(.3, .06, 0, 0, 0, -.25)], [new T.BoxGeometry(.6, .14, .13), 0x553a22, mt(-.12, .06, .25, 0, 2.2, -.25)], [new T.BoxGeometry(.55, .14, .13), 0x553a22, mt(-.12, .06, -.26, 0, -2.2, -.25)],
    [new T.CylinderGeometry(.34, .34, .07, 7), 0xf2a33a, mt(0, .5, 0)]]),
};

let parts = [];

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
const mud = { mesh: null, st: 1, nv: 0, base: null };
const C_DRY = [.36, .27, .17], C_WET = [.19, .135, .085], C_DEEP = [.11, .085, .06];
function mudVertex(i, j, pos, col, wetA) {
  const M = MUD, st = mud.st, nv = mud.nv, ci = Math.min(M.n - 1, i * st), cj = Math.min(M.n - 1, j * st), c = cj * M.n + ci, v = j * nv + i;
  const d = M.depth[c], s = M.soft[c];
  pos[v * 3 + 1] = mud.base[v] - d;
  const wet = Math.min(1, Math.max(0, (d - M.base[c]) / .12 + s * .25)), deep = Math.min(1, Math.max(0, (d - .22) / .12));
  for (let q = 0; q < 3; q++) col[v * 4 + q] = (C_DRY[q] + (C_WET[q] - C_DRY[q]) * wet) * (1 - deep) + C_DEEP[q] * deep;
  col[v * 4 + 3] = Math.min(1, Math.max(0, (s - .03) / .25));
  // humidité : fond des ornières et cuvettes (flaques), plus luisant
  wetA[v] = Math.min(1, Math.max(0, (d - .06) / .12)) * s;
}
function buildMud() {
  if (!MUD.on) return;
  const M = MUD, st = mud.st, nv = mud.nv = Math.floor((M.n - 1) / st) + 1;
  const pos = new Float32Array(nv * nv * 3), col = new Float32Array(nv * nv * 4), wet = new Float32Array(nv * nv), idx = [];
  mud.base = new Float32Array(nv * nv);
  for (let j = 0; j < nv; j++) for (let i = 0; i < nv; i++) {
    const v = j * nv + i, x = M.x0 + i * st * M.cs, z = M.z0 + j * st * M.cs, c = Math.min(M.n - 1, j * st) * M.n + Math.min(M.n - 1, i * st);
    pos[v * 3] = x; pos[v * 3 + 2] = z; mud.base[v] = sample(x, z) + M.depth[c] + .015;
    mudVertex(i, j, pos, col, wet);
    if (i < nv - 1 && j < nv - 1) { const a = v, b = v + 1, d = v + nv, e = v + nv + 1; if (M.soft[c] > 0 || M.soft[Math.min(M.n * M.n - 1, c + st * M.n + st)] > 0) idx.push(a, d, b, b, d, e); }
  }
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(col, 4)); g.setAttribute('aWet', new T.BufferAttribute(wet, 1)); g.setIndex(idx);
  for (const a of ['position', 'color', 'aWet']) g.attributes[a].setUsage(T.DynamicDrawUsage);
  const m = add(new T.Mesh(g, mudMat)); m.receiveShadow = true; m.renderOrder = 1; mud.mesh = m;
}
// Met à jour les sommets touchés depuis la dernière image (rectangle sale tenu par la physique).
export function updateMud() {
  const M = MUD, dr = M.dirty; if (!M.on || !mud.mesh || dr.i1 < dr.i0) return;
  const st = mud.st, nv = mud.nv, g = mud.mesh.geometry, pos = g.attributes.position.array, col = g.attributes.color.array, wet = g.attributes.aWet.array;
  const i0 = Math.max(0, Math.floor(dr.i0 / st)), i1 = Math.min(nv - 1, Math.ceil(dr.i1 / st)), j0 = Math.max(0, Math.floor(dr.j0 / st)), j1 = Math.min(nv - 1, Math.ceil(dr.j1 / st));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) mudVertex(i, j, pos, col, wet);
  const P = g.attributes.position, Cc = g.attributes.color, Wt = g.attributes.aWet, rows = j1 - j0 + 1;
  if (P.addUpdateRange) { for (const [A, w] of [[P, 3], [Cc, 4], [Wt, 1]]) { A.clearUpdateRanges(); A.addUpdateRange(j0 * nv * w, rows * nv * w); } }
  P.needsUpdate = true; Cc.needsUpdate = true; Wt.needsUpdate = true;
  dr.i0 = M.n; dr.i1 = -1; dr.j0 = M.n; dr.j1 = -1;
}
const add = (m, own = true) => { scene.add(m); parts.push({ m, own }); return m; };

// (Re)construit tout le rendu du monde à partir de W (après generate()).
export function buildView() {
  for (const { m, own } of parts) { scene.remove(m); if (own) m.geometry.dispose(); m.dispose?.(); }
  parts = [];
  // terrain
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.BufferAttribute(W.geo.pos, 3)); g.setAttribute('normal', new T.BufferAttribute(W.geo.nor, 3)); g.setAttribute('color', new T.BufferAttribute(W.geo.col, 3));
  const terrain = add(new T.Mesh(g, terrMat)); terrain.receiveShadow = true;
  mud.mesh = null; buildMud();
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
  // pont en bois (un maillage)
  const b = W.bridge;
  if (b) {
    const p = [], dy = u => (b.y(u + .05) - b.y(u - .05)) / .1; let n = 0;
    for (let u = -b.LA - .4; u < b.LB + .4; u += .95, n++) {
      const y = b.y(u), r = Math.atan(dy(u));
      p.push([new T.BoxGeometry(.9, .13, 5.7), n % 2 ? 0x8b6a44 : 0x7a5b3a, mt(u, y - .07, 0, 0, 0, r)]);
      for (const s2 of [-1, 1]) p.push([new T.BoxGeometry(1, .3, .22), 0x5f4630, mt(u, y - .25, s2 * 2.8, 0, 0, r)]);
      if (n % 2 === 0 && u > -b.LA + 1.2 && u < b.LB - 1.2) for (const s2 of [-1, 1]) {
        p.push([new T.BoxGeometry(.16, 1.15, .16), 0x5a4128, mt(u, y + .5, s2 * 2.85)]);
        if (u + 1.9 < b.LB - 1.2) p.push([new T.BoxGeometry(1.95, .1, .1), 0x6e5236, mt(u + .95, b.y(u + .95) + 1.02, s2 * 2.85, 0, 0, Math.atan(dy(u + .95)))]);
      }
    }
    for (const u of [-b.w * .6, b.w * .6]) for (const s2 of [-1, 1]) { const y = b.y(u); p.push([new T.BoxGeometry(.4, y - b.bed + .3, .4), 0x4f3a26, mt(u, (y + b.bed) / 2 - .1, s2 * 2.1)]); }
    const m = add(new T.Mesh(mergeParts(p), vcMat()));
    m.position.set(b.cx, 0, b.cz); m.rotation.y = Math.atan2(-b.az, b.ax); m.castShadow = m.receiveShadow = true;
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
    const im = new T.InstancedMesh(GEO[kind], cutaway(vcMat()), list.length);
    im.castShadow = true; im.receiveShadow = true;
    list.forEach((d, i) => { m4.compose(v.set(d.x, d.y, d.z), q.setFromAxisAngle(Y, d.ry), sc.set(d.sx, d.sy, d.sz)); im.setMatrixAt(i, m4); c.setHSL(0, 0, d.l); im.setColorAt(i, c); });
    im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
    add(im, false);
  }
}
