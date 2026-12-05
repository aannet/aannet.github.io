// Physique du Defender : corps rigide 6 DDL, 4 suspensions raycast, adhérence par sol.
// Dépend seulement des classes mathématiques de three (pas du rendu) : testable sous Node.
import { Vector3 as V3, Quaternion } from 'three';
import { PI, clamp, lerp, wrap } from '../util.js';
import { W, S, sample, wl, current, MU, CRR } from '../world/terrain.js';

export const PH = 1 / 240;                         // pas fixe de la physique
export const REST = .55, RAD = .42;                // suspension au repos, rayon de roue
const KS = 22000, CB = 3200, CR = 4600, BUMP = .43, KAR = 7000;
const MASS = 2200, G = 9.81, IB = new V3(1 / 4020, 1 / 4140, 1 / 1280);

export const car = { p: new V3(), v: new V3(), q: new Quaternion(), w: new V3() };
export const ctrl = { drive: 0, brake: 0, hold: false, steer: 0, steerT: 0, gear: 1, throttle: 0 };
export const phys = { sub: 0 };                    // fraction immergée de la caisse
export const wheels = [[-.78, 1.4, 1], [.78, 1.4, 1], [-.78, -1.4, 0], [.78, -1.4, 0]].map(([x, z, f]) => ({
  hp: new V3(x, -.25, z), front: !!f, x: 0, load: 0, contact: false,
  cp: new V3(), n: new V3(0, 1, 0), wf: new V3(0, 0, 1), vf: 0, slip: 0, surf: 2, omega: 0,
}));

let impactCb = () => {};
export const setImpact = f => { impactCb = f; };

const _cur = { x: 0, z: 0 }, _u = new V3(), _f = new V3(), _r = new V3(), _o = new V3(), _F = new V3(), _T = new V3();
const _a = new V3(), _b = new V3(), _c = new V3(), _vp = new V3(), _iq = new Quaternion(), _dq = new Quaternion();
const _rn = new V3(), _k = new V3(), _kr = new V3();
function iinv(v, out) { _iq.copy(car.q).invert(); out.copy(v).applyQuaternion(_iq); out.set(out.x * IB.x, out.y * IB.y, out.z * IB.z).applyQuaternion(car.q); return out; }
function applyAt(F, r) { _F.add(F); _T.add(_a.crossVectors(r, F)); }
const CORNERS = [[-.85, -.45, 2.1], [.85, -.45, 2.1], [-.85, -.45, -2.15], [.85, -.45, -2.15], [-.85, 1.15, 1], [.85, 1.15, 1], [-.85, 1.15, -2], [.85, 1.15, -2], [0, 1.4, -.6], [-.85, .3, 2.2], [.85, .3, 2.2]].map(a => new V3(...a));
const CIRC = [1.55, 0, -1.55];

export function step(dt) {
  const { p, v, q, w } = car;
  _u.set(0, 1, 0).applyQuaternion(q); _f.set(0, 0, 1).applyQuaternion(q); _r.set(1, 0, 0).applyQuaternion(q);
  _F.set(0, -G * MASS, 0); _T.set(0, 0, 0);
  // suspensions : rayon le long de l'axe vertical de la caisse, résolu par Newton sur la surface
  for (const wh of wheels) {
    _o.copy(wh.hp).applyQuaternion(q).add(p);
    let t = 1e9;
    if (_u.y > .12) {
      sample(_o.x, _o.z); t = (_o.y - S.h) / _u.y;
      for (let k = 0; k < 3; k++) { const x = _o.x - _u.x * t, z = _o.z - _u.z * t, y = _o.y - _u.y * t; sample(x, z); let gp = -_u.y + S.dx * _u.x + S.dz * _u.z; if (gp > -.1) gp = -.1; t -= (y - S.h) / gp; }
    }
    const was = wh.contact;
    if (t < REST + RAD) {
      const x = clamp(REST + RAD - t, 0, REST + RAD), xv = clamp((x - (was ? wh.x : Math.max(0, x - .02))) / dt, -6, 8);
      if (!was && xv > 2.2) impactCb(xv * .6);
      let f = KS * x + (xv > 0 ? CB : CR) * xv; if (x > BUMP) { f += 150000 * (x - BUMP) + (xv > 0 ? 9000 * xv : 0); if (xv > 3) impactCb(xv); }
      wh.x = x; wh.load = Math.max(0, f); wh.contact = true;
      wh.cp.copy(_o).addScaledVector(_u, -t); wh.n.set(-S.dx, 1, -S.dz).normalize(); wh.surf = S.t;
    } else { wh.contact = false; wh.x = 0; wh.load = 0; }
  }
  // barres antiroulis
  for (const [a, b] of [[0, 1], [2, 3]]) { const A = wheels[a], B = wheels[b]; if (A.contact && B.contact) { const d = KAR * (A.x - B.x); A.load = Math.max(0, A.load + d); B.load = Math.max(0, B.load - d); } }
  // pneus : motricité, freinage, roulement, latéral, cercle de friction
  const cs = Math.cos(ctrl.steer), sn = Math.sin(ctrl.steer);
  for (const wh of wheels) {
    _o.copy(wh.hp).applyQuaternion(q).add(p);
    if (wh.front) wh.wf.copy(_f).multiplyScalar(cs).addScaledVector(_r, sn); else wh.wf.copy(_f);
    if (!wh.contact) { wh.omega += ((ctrl.throttle * ctrl.gear * 24) - wh.omega) * dt * (ctrl.throttle > 0 ? 2 : .4); wh.slip = 0; continue; }
    applyAt(_b.copy(_u).multiplyScalar(wh.load), _c.subVectors(_o, p));
    const n = wh.n, wf = _a.copy(wh.wf).addScaledVector(n, -wh.wf.dot(n)).normalize();
    const sd = _b.crossVectors(n, wf).normalize();
    _c.subVectors(wh.cp, p); _vp.crossVectors(w, _c).add(v);
    const vf = _vp.dot(wf), vs = _vp.dot(sd); wh.vf = vf;
    const inW = wh.cp.y < wl(wh.cp.x, wh.cp.z) - .05, mu = inW ? .5 : MU[wh.surf], crr = inW ? .13 : CRR[wh.surf], N = wh.load;
    let fl = ctrl.drive / 4;
    if (ctrl.brake > 0) fl -= clamp(vf * 4000, -ctrl.brake * 7000, ctrl.brake * 7000);
    if (ctrl.hold) fl -= clamp(vf * 40000, -mu * N, mu * N);
    fl -= clamp(vf * 4, -1, 1) * crr * N;
    let fs = -vs * (9000 + 50000 / (1 + Math.abs(vf) * 2));
    const mag = Math.hypot(fl, fs), lim = mu * N; wh.slip = 0;
    if (mag > lim && mag > 1) { const k = lim / mag; wh.slip = Math.min(2, (mag - lim) / Math.max(lim, 1)); fl *= k; fs *= k; }
    const Fv = _vp.copy(wf).multiplyScalar(fl).addScaledVector(sd, fs);
    const wc = _c.copy(_o).addScaledVector(_u, -(REST + RAD - wh.x - RAD)).sub(p);
    applyAt(Fv, wc);
    let om = vf / RAD; if (wh.slip > .05 && ctrl.throttle > .1 && Math.abs(ctrl.drive) > Math.abs(fl) * 2) om += ctrl.gear * ctrl.throttle * 18 * Math.min(1, wh.slip * 2);
    if (ctrl.brake > .8 && wh.slip > .3) om = 0;
    wh.omega = lerp(wh.omega, om, Math.min(1, dt * 30));
  }
  // caisse contre le sol
  for (const c of CORNERS) {
    _a.copy(c).applyQuaternion(q).add(p); const h = sample(_a.x, _a.z);
    if (_a.y < h) {
      const n = _b.set(-S.dx, 1, -S.dz).normalize(), d = (h - _a.y) * n.y, r = _c.subVectors(_a, p);
      _vp.crossVectors(w, r).add(v); const vn = _vp.dot(n);
      if (vn < -3) impactCb(-vn * .8);
      const fn = Math.max(0, 180000 * d - 14000 * vn);
      _vp.addScaledVector(n, -vn); const ft = Math.min(fn * .6, _vp.length() * 6000);
      const F = _a.copy(n).multiplyScalar(fn); if (_vp.lengthSq() > 1e-6) F.addScaledVector(_vp.normalize(), -ft);
      applyAt(F, r);
    }
  }
  // eau (traînée + courant + flottaison partielle), air
  const wlp = wl(p.x, p.z); const sub = phys.sub = clamp((wlp - (p.y - .95)) / 1.9, 0, 1);
  if (sub > 0) { current(p.x, p.z, _cur); const k = 1700 * sub; _F.x += (_cur.x * 1.3 - v.x) * k; _F.z += (_cur.z * 1.3 - v.z) * k; _F.y += -v.y * k + MASS * G * .3 * sub; _T.addScaledVector(w, -2600 * sub); }
  _F.addScaledVector(v, -1.4 * v.length());
  _T.addScaledVector(w, -260);
  // intégration semi-implicite
  v.addScaledVector(_F, dt / MASS);
  w.add(iinv(_T, _a).multiplyScalar(dt));
  p.addScaledVector(v, dt);
  _dq.set(w.x * dt * .5, w.y * dt * .5, w.z * dt * .5, 0).multiply(q);
  q.set(q.x + _dq.x, q.y + _dq.y, q.z + _dq.z, q.w + _dq.w).normalize();
  // arbres, rochers, poteaux : 3 cercles le long de la caisse, impulsions
  for (const zc of CIRC) {
    _a.set(0, .2, zc).applyQuaternion(q).add(p);
    for (const o of W.obstacles) {
      const dx = _a.x - o.x, dz = _a.z - o.z; if (Math.abs(dx) > 4 || Math.abs(dz) > 4 || _a.y > o.top) continue;
      const d = Math.hypot(dx, dz), R = .95 + o.r; if (d >= R || d < 1e-4) continue;
      const n = _b.set(dx / d, 0, dz / d); p.addScaledVector(n, (R - d) * .85);
      const r = _c.subVectors(_a, p); _vp.crossVectors(w, r).add(v); const vn = _vp.dot(n);
      if (vn < 0) {
        _rn.crossVectors(r, n); const k = iinv(_rn, _k), den = 1 / MASS + n.dot(_kr.crossVectors(k, r));
        const j = -(1.25) * vn / den; v.addScaledVector(n, j / MASS); w.addScaledVector(k, j); if (vn < -1.5) impactCb(-vn * 1.2);
      }
    }
  }
}

// Joystick « absolu » : on pousse vers une direction de l'écran, le 4x4 braque et avance.
// inp = {x, y, mag} en coordonnées écran ; az = azimut caméra.
export function control(dt, inp, az, stalled) {
  _u.set(0, 1, 0).applyQuaternion(car.q); _f.set(0, 0, 1).applyQuaternion(car.q);
  const spd = car.v.dot(_f), psi = Math.atan2(_f.x, _f.z);
  ctrl.brake = 0; ctrl.hold = false; ctrl.throttle = 0;
  let st = 0;
  if (inp.mag > .14 && !stalled) {
    const sa = Math.sin(az), ca = Math.cos(az), dx = ca * inp.x - sa * (-inp.y), dz = -sa * inp.x - ca * (-inp.y);
    const psiT = Math.atan2(dx, dz), eF = wrap(psiT - psi), eB = wrap(psiT - psi - PI);
    let braking = false;
    if (ctrl.gear > 0 && Math.abs(eF) > 2.15) { if (spd < 2) ctrl.gear = -1; else braking = true; }
    else if (ctrl.gear < 0 && Math.abs(eF) < 1.35) { if (spd > -2) ctrl.gear = 1; else braking = true; }
    const e = ctrl.gear > 0 ? eF : eB, m = Math.pow(clamp((inp.mag - .14) / .86, 0, 1), 1.2);
    st = ctrl.gear * clamp(e * 1.7, -1, 1);
    if (braking) ctrl.brake = 1;
    else ctrl.throttle = m * (.32 + .68 * Math.max(0, Math.cos(e)));
  } else { ctrl.brake = .3; if (Math.abs(spd) < .7) ctrl.hold = true; }
  const maxS = .62 / (1 + Math.abs(spd) / 9);
  ctrl.steerT = st * maxS;
  ctrl.steer += clamp(ctrl.steerT - ctrl.steer, -2.6 * dt, 2.6 * dt);
  ctrl.drive = ctrl.gear > 0 ? ctrl.throttle * 13500 * clamp(1 - Math.max(0, spd) / 25, 0, 1)
                             : -ctrl.throttle * 9000 * clamp(1 - Math.max(0, -spd) / 8, 0, 1);
  return spd;
}

// Commande « pilote » : pad = {steer -1..1 (droite +), pedal -1..1 (gaz +, frein -)}.
// Pédale en bas maintenue à l'arrêt → marche arrière (la pédale s'inverse : bas = gaz, haut = frein).
let revT = 0;
export function controlPilot(dt, pad, stalled) {
  _f.set(0, 0, 1).applyQuaternion(car.q);
  const spd = car.v.dot(_f), p = stalled ? 0 : pad.pedal;
  ctrl.brake = 0; ctrl.hold = false; ctrl.throttle = 0;
  if (ctrl.gear > 0 && p < -.15 && spd < .6) { revT += dt; if (revT > .3) { ctrl.gear = -1; revT = 0; } }
  else if (ctrl.gear < 0 && p > .15 && spd > -.6) { revT += dt; if (revT > .3) { ctrl.gear = 1; revT = 0; } }
  else revT = 0;
  const intent = ctrl.gear > 0 ? p : -p;
  if (intent > .05) ctrl.throttle = Math.pow(intent, 1.3);
  else if (intent < -.05) ctrl.brake = -intent;
  else if (Math.abs(spd) < .7) ctrl.hold = true;
  else ctrl.brake = .2;                              // frein moteur (≈2,5 m/s²)
  const maxS = .62 / (1 + Math.abs(spd) / 9);
  ctrl.steerT = -clamp(pad.steer, -1, 1) * maxS;     // +x local = gauche du véhicule
  ctrl.steer += clamp(ctrl.steerT - ctrl.steer, -2.6 * dt, 2.6 * dt);
  ctrl.drive = ctrl.gear > 0 ? ctrl.throttle * 13500 * clamp(1 - Math.max(0, spd) / 25, 0, 1)
                             : -ctrl.throttle * 9000 * clamp(1 - Math.max(0, -spd) / 8, 0, 1);
  return spd;
}
export function toggleGear() { _f.set(0, 0, 1).applyQuaternion(car.q); if (Math.abs(car.v.dot(_f)) < 1.2) ctrl.gear = -ctrl.gear; return ctrl.gear; }

// Inverse de la conversion écran → monde de control() : direction monde voulue → joystick.
export function worldToStick(wx, wz, az, mag = 1) {
  const sa = Math.sin(az), ca = Math.cos(az);
  return { x: (ca * wx - sa * wz) * mag, y: -(-sa * wx - ca * wz) * mag, mag };
}

export function resetCar(x, z, yaw) {
  car.p.set(x, sample(x, z) + 1.15, z); car.v.set(0, 0, 0); car.w.set(0, 0, 0);
  car.q.setFromAxisAngle(new V3(0, 1, 0), yaw); ctrl.steer = 0; ctrl.gear = 1;
  for (const wh of wheels) { wh.contact = false; wh.x = 0; wh.omega = 0; }
}
