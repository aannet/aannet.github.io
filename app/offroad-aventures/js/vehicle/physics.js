// Physique du Defender : corps rigide 6 DDL, 4 suspensions raycast, adhérence par sol.
// Dépend seulement des classes mathématiques de three (pas du rendu) : testable sous Node.
import { Vector3 as V3, Quaternion } from 'three';
import { PI, clamp, wrap, smooth } from '../util.js';
import { W, S, sample, wl, current, MU, MUK, KP, CRR, mudSink, mudDig, BR } from '../world/terrain.js';
import { MOOD } from '../world/weather.js';

export const PH = 1 / 240;                         // pas fixe de la physique
export const REST = .55, RAD = .42;                // suspension au repos, rayon de roue
const KS = 22000, CB = 3200, CR = 4600, BUMP = .43, KAR = 7000;
const MASS = 2200, G = 9.81, IB0 = new V3(1 / 4020, 1 / 4140, 1 / 1280), IB = IB0.clone();
// Cargaison sur la galerie : masse en plus, posée haut (centre de gravité qui monte, plus de roulis).
export const load = { kg: 0 }, CARGO_AT = new V3(0, 1.45, -.75);
let MT = MASS; const _cgF = new V3(), _cgR = new V3();
export function setLoad(kg) { load.kg = kg; MT = MASS + kg; const k = 1 + kg / 900; IB.set(IB0.x / k, IB0.y / (1 + kg / 1300), IB0.z / (1 + kg / 1600)); }
export const totalMass = () => MT;

export const car = { p: new V3(), v: new V3(), q: new Quaternion(), w: new V3() };
export const ctrl = { drive: 0, brake: 0, hold: false, steer: 0, steerT: 0, gear: 1, throttle: 0 };
export const phys = { sub: 0, wmean: 0 };          // fraction immergée de la caisse, vitesse moyenne des roues
// Transmission : gamme haute / courte, blocage des différentiels.
export const drive = { low: false, lock: false };
// f0 = poussée max (N), vmax = vitesse de roue max (m/s), iw = inertie roue + transmission ramenée (kg·m²)
const GEARS = { H: { f0: 13500, vmax: 11, iw: 4 }, L: { f0: 21000, vmax: 4.2, iw: 9 }, R: { f0: 9000, vmax: 4, iw: 6 }, RL: { f0: 16000, vmax: 2.6, iw: 9 } };
// Réglages de la boue et des différentiels (exposés pour les tests de réglage)
export const TUNE = { pre: .55, bias: 3, bull: .4, dig: .035, settle: .16, slick: .35, lug: .35, dpow: 2 };
let PRE = TUNE.pre, BIAS = TUNE.bias;
// Fiche du véhicule, lue en direct par la physique, le contrat et le jeu. Les améliorations la modifient (game/upgrades.js).
//   mudGrip : adhérence dans la boue · slick : perte d'adhérence quand la roue s'enfonce · lug : couple gardé en gamme haute dans la boue
//   wade : profondeur d'eau avant que le moteur ne se noie · shockMin / shockMul : seuil et poids des chocs sur la cargaison
//   winchLen / winchPull : longueur du câble, effort de calage du treuil · tank : réservoir (L)
//   power / vmax / fuelMul : poussée, vitesse de roue max et consommation relatives
export const VEH_BASE = { mudGrip: 1, slick: TUNE.slick, lug: TUNE.lug, wade: 1.05, shockMin: 4, shockMul: 1, winchLen: 30, winchPull: 38000, tank: 28, power: 1, vmax: 1, fuelMul: 1 };
export const VEH = { ...VEH_BASE };
export const gearDef = () => ctrl.gear > 0 ? (drive.low ? GEARS.L : GEARS.H) : (drive.low ? GEARS.RL : GEARS.R);
// Courbe d'adhérence : montée jusqu'au pic (glissement kp), puis décroissance vers muk quand ça patine.
function mu(kap, mup, muk, kp) {
  const t = Math.abs(kap) / kp, f = t <= 1 ? 2 * t / (1 + t * t) : (muk / mup) + (1 - muk / mup) * Math.exp(-(t - 1) * .6);
  return Math.sign(kap) * mup * f;
}
// Régime moteur pour le son : déduit de la vitesse des roues et de la gamme.
export function engineRpm() { const g = gearDef(); return 800 + clamp(Math.abs(phys.wmean) * RAD / g.vmax, 0, 1.12) * 3300 + ctrl.throttle * 250; }
export const wheels = [[-.78, 1.4, 1], [.78, 1.4, 1], [-.78, -1.4, 0], [.78, -1.4, 0]].map(([x, z, f]) => ({
  hp: new V3(x, -.25, z), front: !!f, x: 0, load: 0, contact: false, o: new V3(), wfp: new V3(), sd: new V3(), N: 0, vs: 0, inW: false, mup: 1, muk: 1, kp: .1, fxk: 0, fxs: 0, fx: 0,
  cp: new V3(), n: new V3(0, 1, 0), wf: new V3(0, 0, 1), vf: 0, slip: 0, surf: 2, omega: 0,
}));

let impactCb0 = () => {};
// shocks.max : choc le plus violent depuis la dernière lecture (m/s de compression ou de contact) — sert à abîmer la cargaison
export const shocks = { max: 0 };
const impactCb = v => { if (v > shocks.max) shocks.max = v; impactCb0(v); };
export const setImpact = f => { impactCb0 = f; };

const _cur = { x: 0, z: 0 }, _u = new V3(), _f = new V3(), _r = new V3(), _o = new V3(), _F = new V3(), _T = new V3();
const _a = new V3(), _b = new V3(), _c = new V3(), _vp = new V3(), _iq = new Quaternion(), _dq = new Quaternion();
const _rn = new V3(), _k = new V3(), _kr = new V3();
function iinv(v, out) { _iq.copy(car.q).invert(); out.copy(v).applyQuaternion(_iq); out.set(out.x * IB.x, out.y * IB.y, out.z * IB.z).applyQuaternion(car.q); return out; }
function applyAt(F, r) { _F.add(F); _T.add(_a.crossVectors(r, F)); }
const CORNERS = [[-.85, -.45, 2.1], [.85, -.45, 2.1], [-.85, -.45, -2.15], [.85, -.45, -2.15], [0, -.5, 1.2], [0, -.5, -1.2], [-.5, -.5, 0], [.5, -.5, 0], [-.85, 1.15, 1], [.85, 1.15, 1], [-.85, 1.15, -2], [.85, 1.15, -2], [0, 1.4, -.6], [-.85, .3, 2.2], [.85, .3, 2.2]].map(a => new V3(...a));
const CIRC = [1.55, 0, -1.55];

export function step(dt) {
  const { p, v, q, w } = car;
  _u.set(0, 1, 0).applyQuaternion(q); _f.set(0, 0, 1).applyQuaternion(q); _r.set(1, 0, 0).applyQuaternion(q);
  _F.set(0, -G * MASS, 0); _T.set(0, 0, 0);
  if (load.kg) applyAt(_cgF.set(0, -G * load.kg, 0), _cgR.copy(CARGO_AT).applyQuaternion(q));   // poids de la cargaison, appliqué sur la galerie
  // suspensions : rayon le long de l'axe vertical de la caisse, résolu par Newton sur la surface
  for (const wh of wheels) {
    _o.copy(wh.hp).applyQuaternion(q).add(p);
    let t = 1e9;
    if (_u.y > .12) {
      const yr = _o.y - REST - RAD + .3;   // bas de roue : ignore ce qui est au-dessus (planche vue d'en dessous)
      sample(_o.x, _o.z, yr); t = (_o.y - S.h) / _u.y;
      for (let k = 0; k < 3; k++) { const x = _o.x - _u.x * t, z = _o.z - _u.z * t, y = _o.y - _u.y * t; sample(x, z, yr); let gp = -_u.y + S.dx * _u.x + S.dz * _u.z; if (gp > -.1) gp = -.1; t -= (y - S.h) / gp; }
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
  // le pont suspendu porte les roues : charge verticale et couple de roulis répartis sur ses nœuds
  if (BR.on) { const b = W.bridge; for (const wh of wheels) if (wh.contact && wh.surf === 7) {
    const dx = wh.cp.x - b.cx, dz = wh.cp.z - b.cz, u = dx * b.ax + dz * b.az, v = dx * b.tx + dz * b.tz;
    if (u <= -b.LA || u >= b.LB || Math.abs(v) > b.hw + .2) continue;
    const f = (u - BR.u0) / BR.du, i = Math.min(BR.n - 2, f | 0), a = f - i, F = wh.load * wh.n.y;
    BR.fz[i] -= F * (1 - a); BR.fz[i + 1] -= F * a; BR.tq[i] -= F * v * (1 - a); BR.tq[i + 1] -= F * v * a;
  } bridgeStep(dt); }
  // barres antiroulis
  for (const [a, b] of [[0, 1], [2, 3]]) { const A = wheels[a], B = wheels[b]; if (A.contact && B.contact) { const d = KAR * (A.x - B.x); A.load = Math.max(0, A.load + d); B.load = Math.max(0, B.load - d); } }
  // pneus : roue à vitesse simulée, patinage, enfoncement, latéral, cercle de friction
  const g = gearDef(), cs = Math.cos(ctrl.steer), sn = Math.sin(ctrl.steer);
  let wm = 0; for (const wh of wheels) wm += wh.omega; wm /= 4; phys.wmean = wm;
  // poussée totale selon la vitesse moyenne des roues (différentiels ouverts : une roue qui patine fait chuter le couple de toutes)
  const rv = Math.max(0, ctrl.gear * wm * RAD / (g.vmax * VEH.vmax)), fTot = ctrl.throttle * g.f0 * VEH.power * clamp(1 - rv * rv, 0, 1);   // couple plein à bas régime, chute près de vmax
  // gamme haute dans la boue : à bas régime le moteur s'écroule sous la charge (il faut des tours, donc du patinage).
  //   La gamme courte reste dans sa plage de couple ; sur sol ferme l'embrayage compense, pas de pénalité.
  let mudN = 0; for (const wh of wheels) if (wh.contact && wh.surf === 8) mudN++;
  const lugF = drive.low ? 1 : 1 - (1 - VEH.lug) * (mudN / 4) * (1 - smooth(0, .25, rv));
  const fEng = fTot * lugF;
  const Tw = ctrl.gear * fEng * RAD / 4, Tb = ctrl.brake * 2800 + (ctrl.hold ? 2500 : 0);
  const SUBW = 8, h = dt / SUBW;
  // 1) géométrie de contact de chaque roue
  for (const wh of wheels) {
    _o.copy(wh.hp).applyQuaternion(q).add(p); wh.o.copy(_o);
    if (wh.front) wh.wf.copy(_f).multiplyScalar(cs).addScaledVector(_r, sn); else wh.wf.copy(_f);
    if (!wh.contact) { wh.N = 0; wh.vf = 0; continue; }
    applyAt(_b.copy(_u).multiplyScalar(wh.load), _c.subVectors(_o, p));
    const n = wh.n; wh.wfp.copy(wh.wf).addScaledVector(n, -wh.wf.dot(n)).normalize(); wh.sd.crossVectors(n, wh.wfp).normalize();
    _c.subVectors(wh.cp, p); _vp.crossVectors(w, _c).add(v);
    wh.vf = _vp.dot(wh.wfp); wh.vs = _vp.dot(wh.sd); wh.N = wh.load * clamp((n.dot(_u) - .35) / .5, 0, 1);   // sur une paroi raide, le pneu n'a plus d'appui pour tracter
    wh.inW = wh.cp.y < wl(wh.cp.x, wh.cp.z) - .05; const sf = wh.inW ? 0 : wh.surf;
    wh.mup = wh.inW ? .5 : MU[sf]; wh.muk = wh.inW ? .36 : MUK[sf]; wh.kp = wh.inW ? .2 : KP[sf]; wh.fxs = 0;
    if (!wh.inW) { const gw = MOOD.grip[sf] * (sf === 3 ? MOOD.dewK : 1); wh.mup *= gw; wh.muk *= gw; }   // pluie, rosée
    // boue : plus la roue est enfoncée, plus le fond est gras (chaque roue a son adhérence propre)
    if (sf === 8) { const sk = Math.min(1, mudSink(wh.cp.x, wh.cp.z) / .3), g = VEH.mudGrip * (1 - VEH.slick * sk); wh.mup *= g; wh.muk *= g; }
  }
  // 2) dynamique des roues en sous-pas. Différentiels ouverts à glissement limité : le couple transmis
  //    suit la roue qui accroche le moins (55 % garantis) ; « Bloc. » rend tout rigide.
  for (let k = 0; k < SUBW; k++) {
    for (const wh of wheels) wh.fxk = wh.N ? wh.N * mu((wh.omega * RAD - wh.vf) / Math.max(Math.abs(wh.vf), 1.5), wh.mup, wh.muk, wh.kp) : 0;
    let tq = [Tw, Tw, Tw, Tw];
    if (!drive.lock && Tw !== 0) {
      const r = wheels.map(wh => Math.abs(wh.fxk) * RAD), aT = Math.abs(Tw);
      const axF = Math.min(aT, PRE * aT + BIAS * Math.min(r[0], r[1])), axR = Math.min(aT, PRE * aT + BIAS * Math.min(r[2], r[3]));
      const c = Math.min(aT, PRE * aT + BIAS * Math.min(axF, axR)) * Math.sign(Tw);
      tq = [Math.min(Math.abs(c), axF) * Math.sign(Tw), Math.min(Math.abs(c), axF) * Math.sign(Tw), Math.min(Math.abs(c), axR) * Math.sign(Tw), Math.min(Math.abs(c), axR) * Math.sign(Tw)];
    }
    wheels.forEach((wh, i) => {
      const s0 = wh.omega * RAD - wh.vf;
      let om = wh.omega + (tq[i] - wh.fxk * RAD) / g.iw * h;
      if (wh.N && s0 !== 0 && Math.sign(om * RAD - wh.vf) !== Math.sign(s0)) om = wh.vf / RAD;
      const dec = Tb / g.iw * h; om = Math.abs(om) <= dec ? 0 : om - Math.sign(om) * dec;
      const omMax = 1.5 * g.vmax / RAD; wh.omega = clamp(om, -omMax, omMax); wh.fxs += wh.fxk;
    });
    if (drive.lock) { let a = 0; for (const wh of wheels) a += wh.omega; a /= 4; for (const wh of wheels) wh.omega = a; }
  }
  // 3) forces au sol
  for (const wh of wheels) {
    if (!wh.contact) { wh.slip = 0; wh.fx = 0; continue; }
    const N = wh.N, sf = wh.inW ? 0 : wh.surf;
    let fl = wh.fxs / SUBW; wh.fx = fl;
    const slipV = Math.abs(wh.omega * RAD - wh.vf); wh.slip = Math.min(2, slipV / 3);
    // roulement : base du sol + effet bulldozer quand la roue est enfoncée dans la boue
    const sink = sf === 8 ? mudSink(wh.cp.x, wh.cp.z) : 0;
    fl -= clamp(wh.vf * 4, -1, 1) * N * ((wh.inW ? .13 : CRR[sf]) + TUNE.bull * sink / RAD);
    // latéral, limité par ce que le patinage laisse de grip
    let fs = -wh.vs * (9000 + 50000 / (1 + Math.abs(wh.vf) * 2));
    const latCap = Math.sqrt(Math.max(0, (wh.mup * N) ** 2 - wh.fx * wh.fx));
    fs = clamp(fs, -latCap, latCap);
    const Fv = _vp.copy(wh.wfp).multiplyScalar(fl).addScaledVector(wh.sd, fs);
    const wc = _c.copy(wh.o).addScaledVector(_u, -(REST + RAD - wh.x - RAD)).sub(p);
    applyAt(Fv, wc);
    // la boue se creuse sous la roue : tassement par le poids, approfondissement par le patinage
    if (sf === 8) mudDig(wh.cp.x, wh.cp.z, wh.wfp.x, wh.wfp.z, TUNE.dig * MOOD.mudSoft * Math.pow(Math.min(slipV, 8) / 5, TUNE.dpow) * 5 * dt, TUNE.settle * (1 + (MOOD.mudSoft - 1) * .4) * N / 5400);   // pluie : un peu plus d'enfoncement statique   // le patinage violent creuse bien plus vite
  }
  // caisse contre le sol
  for (const c of CORNERS) {
    _a.copy(c).applyQuaternion(q).add(p); const h = sample(_a.x, _a.z, _a.y);
    if (_a.y < h) {
      const n = _b.set(-S.dx, 1, -S.dz).normalize(), d = (h - _a.y) * n.y, r = _c.subVectors(_a, p);
      _vp.crossVectors(w, r).add(v); const vn = _vp.dot(n);
      if (vn < -3) impactCb(-vn * .8);
      const fn = Math.max(0, 180000 * d - 14000 * vn);
      _vp.addScaledVector(n, -vn); const ft = Math.min(fn * (S.t === 7 ? 1.3 : .6), _vp.length() * 6000);   // le bois accroche la caisse : on reste perché
      const F = _a.copy(n).multiplyScalar(fn); if (_vp.lengthSq() > 1e-6) F.addScaledVector(_vp.normalize(), -ft);
      applyAt(F, r);
    }
  }
  // treuil : câble entre le crochet du pare-chocs et l'ancrage, ne tire que tendu
  if (winch.on) winchForce(dt);
  // eau (traînée + courant + flottaison partielle), air
  const wlp = wl(p.x, p.z); const sub = phys.sub = clamp((wlp - (p.y - .95)) / 1.9, 0, 1);
  if (sub > 0) { current(p.x, p.z, _cur); const k = 1700 * sub; _F.x += (_cur.x * 1.3 - v.x) * k; _F.z += (_cur.z * 1.3 - v.z) * k; _F.y += -v.y * k + MT * G * .3 * sub; _T.addScaledVector(w, -2600 * sub); }
  _F.addScaledVector(v, -1.4 * v.length());
  _T.addScaledVector(w, -260);
  // intégration semi-implicite
  v.addScaledVector(_F, dt / MT);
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
        _rn.crossVectors(r, n); const k = iinv(_rn, _k), den = 1 / MT + n.dot(_kr.crossVectors(k, r));
        const j = -(1.25) * vn / den; v.addScaledVector(n, j / MT); w.addScaledVector(k, j); if (vn < -1.5) impactCb(-vn * 1.2);
      }
    }
  }
}

// --- Pont suspendu : corde tendue (flèche) + torsion (roulis), extrémités fixées aux pylônes, amortie.
//     Flèche statique sous le 4x4 ≈ P·L / 4T : ~35 cm au milieu d'une travée de 20 m.
const BT = 310000, BM = 170, BTR = 900000, BI = 170;
function bridgeStep(dt) {
  const n = BR.n, k = BT / BR.du, kr = BTR / BR.du, L = BR.du * (n - 1);
  const w1 = PI / L * Math.sqrt(BT / (BM / BR.du)), c = 2 * .12 * w1 * BM, cr = 2 * .14 * w1 * 2.2 * BI;
  const { d, dv, r, rv, fz, tq } = BR;
  for (let i = 1; i < n - 1; i++) {
    dv[i] += ((k * (d[i - 1] + d[i + 1] - 2 * d[i]) - c * dv[i] + fz[i]) / BM) * dt;
    rv[i] += ((kr * (r[i - 1] + r[i + 1] - 2 * r[i]) - cr * rv[i] + tq[i]) / BI) * dt;
  }
  for (let i = 1; i < n - 1; i++) { d[i] += dv[i] * dt; r[i] += rv[i] * dt; }
  if (BR.broken) for (let i = 1; i < n - 1; i++) {        // tablier rompu : chaque moitié pend depuis son pylône
    const u = BR.u0 + i * BR.du, s = u < BR.breakU ? u - BR.u0 : BR.u0 + L - u, tgt = -Math.min(6, s * .8);
    d[i] += (tgt - d[i]) * Math.min(1, dt * 3); dv[i] = 0;
  }
  fz.fill(0); tq.fill(0);
}

// --- Treuil (pare-chocs avant). Câble de 30 m, raide quand il est tendu, mou sinon.
//     Le moteur du treuil enroule à vitesse constante tant que l'effort reste sous la charge de calage.
export const HOOK = new V3(0, -.3, 2.45), HOOK_R = new V3(0, -.3, -2.42);   // treuil avant, point de traction arrière (câble renvoyé)
const WK = 120000, WC = 9000, TMAX = 90000;   // longueur et effort de calage : VEH.winchLen, VEH.winchPull
export const winch = { on: false, rear: false, a: new V3(), L: 0, d: 0, mode: 0, T: 0, Ts: 0, anchor: null, hook: new V3() };
const _wh = new V3(), _wd = new V3(), _wr = new V3(), _wv = new V3();
export function hookWorld(out = _wh, rear = winch.rear) { return out.copy(rear ? HOOK_R : HOOK).applyQuaternion(car.q).add(car.p); }
// Ancrages accessibles, le mieux placé d'abord : devant on tire au treuil, derrière par le point arrière (câble renvoyé).
export function winchCandidates(max = 8) {
  const f = _wd.set(0, 0, 1).applyQuaternion(car.q); const fx = f.x, fz = f.z, fl = Math.hypot(fx, fz) || 1;
  const hf = hookWorld(new V3(), false), hr = hookWorld(new V3(), true), out = [];
  for (const a of W.anchors) {
    const ex = a.x - car.p.x, ez = a.z - car.p.z, c = (ex * fx + ez * fz) / ((Math.hypot(ex, ez) || 1) * fl), rear = c < -.35, h = rear ? hr : hf;
    const d = Math.hypot(a.x - h.x, a.z - h.z); if (d > VEH.winchLen - .5 || d < 2.2) continue;
    out.push({ a, d, rear, score: d + (rear ? 10 : (1 - c) * 6) });
  }
  return out.sort((p, q) => p.score - q.score).slice(0, max);
}
export function winchAttach(a, rear = false) {
  winch.rear = rear; const h = hookWorld(); const dx = h.x - a.x, dz = h.z - a.z, l = Math.hypot(dx, dz) || 1;
  winch.a.set(a.x + dx / l * a.r, a.y, a.z + dz / l * a.r); winch.anchor = a;
  winch.on = true; winch.mode = 0; winch.L = winch.a.distanceTo(h) + .25; winch.T = winch.Ts = 0; winch.d = winch.L;
}
export function winchDetach() { winch.on = false; winch.mode = 0; winch.anchor = null; winch.T = winch.Ts = 0; }
function winchForce(dt) {
  const { p, v, w, q } = car;
  const h = _wh.copy(winch.rear ? HOOK_R : HOOK).applyQuaternion(q).add(p); winch.hook.copy(h);
  const D = _wd.subVectors(winch.a, h), d = D.length(); winch.d = d; if (d < 1e-3) return;
  D.multiplyScalar(1 / d);
  const r = _wr.subVectors(h, p), vh = _wv.crossVectors(w, r).add(v), rate = -vh.dot(D);
  let T = 0; if (d > winch.L) T = clamp(WK * (d - winch.L) + WC * rate, 0, TMAX);
  if (T > 0) applyAt(_vp.copy(D).multiplyScalar(T), r);
  winch.T = T; winch.Ts += (T - winch.Ts) * Math.min(1, dt * 8);
  if (winch.mode > 0) {
    const sp = d < winch.L - .05 ? 1.6 : .7 * clamp(1 - T / VEH.winchPull, 0, 1);       // reprend le mou vite, puis tire
    winch.L = Math.max(2.4, winch.L - sp * dt); if (winch.L <= 2.4) winch.mode = 0;
  } else if (winch.mode < 0) winch.L = Math.min(VEH.winchLen, winch.L + .9 * dt);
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
  ctrl.drive = ctrl.throttle * ctrl.gear;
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
  ctrl.drive = ctrl.throttle * ctrl.gear;
  return spd;
}
export function toggleGear() { _f.set(0, 0, 1).applyQuaternion(car.q); if (Math.abs(car.v.dot(_f)) < 1.2) ctrl.gear = -ctrl.gear; return ctrl.gear; }

// Inverse de la conversion écran → monde de control() : direction monde voulue → joystick.
export function worldToStick(wx, wz, az, mag = 1) {
  const sa = Math.sin(az), ca = Math.cos(az);
  return { x: (ca * wx - sa * wz) * mag, y: -(-sa * wx - ca * wz) * mag, mag };
}

export function resetCar(x, z, yaw) {
  // hauteur : si les 4 roues sont nettement plus haut que le centre (posé entre deux planches), on prend la plus basse des roues
  const s = Math.sin(yaw), c = Math.cos(yaw), h0 = sample(x, z); let h = Infinity;
  for (const [lx, lz] of [[-.78, 1.25], [.78, 1.25], [-.78, -1.25], [.78, -1.25]]) h = Math.min(h, sample(x + lx * c + lz * s, z - lx * s + lz * c));
  car.p.set(x, (h - h0 > .6 ? h : h0) + 1.15, z); car.v.set(0, 0, 0); car.w.set(0, 0, 0);   // remonte seulement s'il y a une vraie marche (planche, tablier) sous les roues
  car.q.setFromAxisAngle(new V3(0, 1, 0), yaw); ctrl.steer = 0; ctrl.gear = 1;
  winchDetach();
  for (const wh of wheels) { wh.contact = false; wh.x = 0; wh.omega = 0; wh.fx = 0; }
}
