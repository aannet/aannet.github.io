// Goélands : 3 groupes (posé sur la plage, en ronde sur l'île, près du joueur). Battement d'ailes dans le shader.
import { T, scene, uTime, tgt } from '../render/ctx.js';
import { clamp, lerp, wrap } from '../util.js';
import { W, sample } from '../world/terrain.js';
import { car } from '../vehicle/physics.js';
import { gull } from './audio.js';

function makeBird() {
  const v = [], c = [], tri = (a, b, d, col) => { v.push(...a, ...b, ...d); c.push(...col, ...col, ...col); };
  const Wc = [.97, .97, .95], Gc = [.74, .77, .8], Kc = [.15, .15, .16], Yc = [.95, .7, .18];
  const Nz = [0, .02, .42], Tl = [0, .03, -.36], Tp = [0, .12, 0], Bt = [0, -.09, .02], Lf = [-.11, .01, 0], Rt = [.11, .01, 0];
  tri(Nz, Tp, Rt, Wc); tri(Nz, Rt, Bt, Gc); tri(Nz, Bt, Lf, Gc); tri(Nz, Lf, Tp, Wc); tri(Tl, Rt, Tp, Wc); tri(Tl, Bt, Rt, Gc); tri(Tl, Lf, Bt, Gc); tri(Tl, Tp, Lf, Wc);
  for (const s of [-1, 1]) { const i0 = [.1 * s, .04, .13], i1 = [.1 * s, .04, -.12], m0 = [.55 * s, .05, .06], m1 = [.55 * s, .05, -.15], tp = [.95 * s, .04, -.2]; tri(i0, i1, m0, Wc); tri(m0, i1, m1, Wc); tri(m0, m1, tp, Kc); }
  tri([-.09, .03, -.3], [.09, .03, -.3], [0, .03, -.52], Wc); tri([-.03, .02, .42], [.03, .02, .42], [0, 0, .55], Yc);
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.setAttribute('color', new T.Float32BufferAttribute(c, 3)); g.computeVertexNormals(); return g;
}
const NB = 17, bGeo = makeBird(), bPh = new Float32Array(NB), bFl = new Float32Array(NB).fill(1), bOp = new Float32Array(NB).fill(1);
bGeo.setAttribute('aPhase', new T.InstancedBufferAttribute(bPh, 1)); bGeo.setAttribute('aFlap', new T.InstancedBufferAttribute(bFl, 1)); bGeo.setAttribute('aOpen', new T.InstancedBufferAttribute(bOp, 1));
const bMat = new T.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: T.DoubleSide });
bMat.onBeforeCompile = s => {
  s.uniforms.uTime = uTime;
  s.vertexShader = 'uniform float uTime;attribute float aPhase;attribute float aFlap;attribute float aOpen;\n' + s.vertexShader.replace('#include <begin_vertex>',
    'vec3 transformed=vec3(position);float ax=abs(position.x);if(ax>.11){float e=ax-.11;transformed.x=sign(position.x)*(.11+e*mix(.16,1.,aOpen));transformed.y+=sin(uTime*10.+aPhase)*.8*e*aFlap;transformed.z-=(1.-aOpen)*e*.55;}');
};
const birdsM = new T.InstancedMesh(bGeo, bMat, NB); birdsM.castShadow = true; birdsM.frustumCulled = false; scene.add(birdsM);
export const flocks = [{ mode: 'sit', perch: new T.Vector3(), timer: 0 }, { c: new T.Vector3(), ang: 0 }, { c: new T.Vector3() }];
export const birds = [...Array(NB)].map((_, i) => {
  const f = i < 6 ? 0 : i < 12 ? 1 : 2, R = f === 0 ? lerp(8, 15, Math.random()) : f === 1 ? lerp(14, 26, Math.random()) : lerp(8, 16, Math.random()); bPh[i] = Math.random() * 6.28;
  return { f, R, alt: f === 0 ? lerp(8, 13, Math.random()) : f === 1 ? lerp(20, 28, Math.random()) : lerp(13, 19, Math.random()), om: (f === 1 ? -1 : 1) * lerp(6.5, 9, Math.random()) / R, th: Math.random() * 6.28,
    p: new T.Vector3(), v: new T.Vector3(), yaw: 0, pitch: 0, roll: 0, sit: false, flap: 1, open: 1, off: new T.Vector3((Math.random() - .5) * 5, 0, (Math.random() - .5) * 5) };
});
const _bt = new T.Vector3(), _bd = new T.Vector3(), _bm = new T.Matrix4(), _bq = new T.Quaternion(), _be = new T.Euler(), _one = new T.Vector3(1, 1, 1);
const birdC = f => f === 0 ? flocks[0].perch : flocks[f].c;

export function resetBirds() {
  const F = flocks[0], sp = W.spawn; let best = null;
  for (const q of W.perches) { const d = Math.hypot(q.x - sp.x, q.z - sp.z); if (d > 18 && d < 40) { best = q; break; } }
  if (!best) best = W.perches[0] || new T.Vector3(sp.x + 25, 0, sp.z);
  F.perch.copy(best); F.mode = 'sit'; flocks[1].ang = Math.random() * 6.28; flocks[2].c.set(sp.x, 0, sp.z);
  for (const b of birds) {
    if (b.f === 0) { b.sit = true; b.open = 0; b.flap = 0; b.p.set(F.perch.x + b.off.x, 0, F.perch.z + b.off.z); b.p.y = sample(b.p.x, b.p.z) + .12; b.v.set(0, 0, 0); b.yaw = Math.random() * 6.28; b.pitch = b.roll = 0; }
    else { b.sit = false; const c = birdC(b.f); b.p.set(c.x + Math.cos(b.th) * b.R, Math.max(0, sample(c.x, c.z)) + b.alt, c.z + Math.sin(b.th) * b.R); b.v.set(0, 0, 0); }
  }
}

export function updBirds(dt) {
  const F0 = flocks[0], carD = Math.hypot(car.p.x - F0.perch.x, car.p.z - F0.perch.z), gv = clamp(1 - Math.hypot(F0.perch.x - tgt.x, F0.perch.z - tgt.z) / 60, 0, 1);
  if (F0.mode === 'sit' && carD < 14) {
    F0.mode = 'fly'; F0.timer = lerp(16, 26, Math.random());
    for (const b of birds) if (b.f === 0) { b.sit = false; const dx = b.p.x - car.p.x, dz = b.p.z - car.p.z, l = Math.hypot(dx, dz) || 1; b.v.set(dx / l * 4 + (Math.random() - .5) * 2, 4.5 + Math.random() * 2, dz / l * 4 + (Math.random() - .5) * 2); }
    gull(0, gv); gull(.25, gv * .8); gull(.6, gv * .7);
  } else if (F0.mode === 'fly') {
    F0.timer -= dt;
    if (F0.timer <= 0) {
      if (carD < 30) { const c = W.perches.filter(q => Math.hypot(q.x - car.p.x, q.z - car.p.z) > 35 && q.distanceTo(F0.perch) < 90); if (c.length) F0.perch.copy(c[Math.floor(Math.random() * c.length)]); }
      F0.mode = 'land';
    }
  } else if (F0.mode === 'land') { if (carD < 14) { F0.mode = 'fly'; F0.timer = 12; } else if (birds.every(b => b.f !== 0 || b.sit)) F0.mode = 'sit'; }
  const F1 = flocks[1]; F1.ang += dt * .03; F1.c.set(Math.sin(F1.ang) * 75, 0, Math.cos(F1.ang) * 75);
  flocks[2].c.lerp(_bt.set(tgt.x + 10, 0, tgt.z - 8), 1 - Math.exp(-dt * .15));
  if (Math.random() < dt * .07) gull(0, .5);
  birds.forEach((b, i) => {
    if (b.sit) { b.open = lerp(b.open, 0, Math.min(1, dt * 4)); b.flap = 0; b.pitch = lerp(b.pitch, 0, dt * 4); b.roll = 0; if (Math.random() < dt * .3) b.yaw += (Math.random() - .5) * 1.5; }
    else {
      let T_;
      if (b.f === 0 && F0.mode === 'land') {
        T_ = _bt.set(F0.perch.x + b.off.x, 0, F0.perch.z + b.off.z); T_.y = sample(T_.x, T_.z) + .12; const dh = Math.hypot(T_.x - b.p.x, T_.z - b.p.z);
        if (dh < .9 && Math.abs(b.p.y - T_.y) < .7) { b.sit = true; b.v.set(0, 0, 0); b.p.copy(T_); } else T_.y += Math.min(12, dh * .35);
      } else { const c = birdC(b.f); b.th += b.om * dt; T_ = _bt.set(c.x + Math.cos(b.th) * b.R, 0, c.z + Math.sin(b.th) * b.R); T_.y = Math.max(0, sample(T_.x, T_.z)) + b.alt + Math.sin(b.th * 2 + i) * 1.2; }
      if (!b.sit) {
        _bd.subVectors(T_, b.p).multiplyScalar(.9); const sp = _bd.length(); if (sp > 10) _bd.multiplyScalar(10 / sp);
        b.v.lerp(_bd, 1 - Math.exp(-dt * 1.6)); b.p.addScaledVector(b.v, dt);
        const hor = Math.hypot(b.v.x, b.v.z);
        if (hor > .3) { const ny = Math.atan2(b.v.x, b.v.z), yr = wrap(ny - b.yaw) / Math.max(dt, 1e-3); b.yaw = ny; b.roll = lerp(b.roll, clamp(-yr * .35, -.8, .8), Math.min(1, dt * 3)); }
        b.pitch = -Math.atan2(b.v.y, hor + .01) * .6;
        const ft = (b.v.y > .5 || hor < 4) ? 1 : (Math.sin(uTime.value * .6 + bPh[i]) > .35 ? 1 : .1);
        b.flap = lerp(b.flap, ft, Math.min(1, dt * 3)); b.open = lerp(b.open, 1, Math.min(1, dt * 4));
      }
    }
    _bq.setFromEuler(_be.set(b.pitch, b.yaw, b.roll, 'YXZ')); _bm.compose(b.p, _bq, _one); birdsM.setMatrixAt(i, _bm); bFl[i] = b.flap; bOp[i] = b.open;
  });
  birdsM.instanceMatrix.needsUpdate = true; bGeo.attributes.aFlap.needsUpdate = true; bGeo.attributes.aOpen.needsUpdate = true;
}
