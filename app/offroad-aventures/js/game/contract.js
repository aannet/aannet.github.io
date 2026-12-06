// Contrat « ravitailler le camp » : charger au dépôt, livrer au camp sur l'autre rive, deux fois.
// Logique pure (pas de rendu) : testable sous Node. Le jeu lit les évènements renvoyés par tick().
import { W, BR, BRIDGE_LIMIT, CARGO_KG } from '../world/terrain.js';
import { car, setLoad, load, totalMass, engineRpm, ctrl, shocks, VEH } from '../vehicle/physics.js';
import { MOOD, dewAt } from '../world/weather.js';

export const TANK = 28;                       // litres, réservoir d'origine (VEH.tank avec la galerie)
export const C = { state: 'load', done: 0, need: 2, fuel: TANK, t: 0, used: 0, dist: 0, loadT: 0, reason: '', jerTaken: 0, dryT: 0, flipT: 0, creakT: 0, cargo: 100, hitAcc: 0, quality: [] };
const ZONE_R = 4.5, LOAD_TIME = 2.5;

// Consommation (L/s) : ralenti + part liée au régime et à la pédale, majorée par la charge.
export function fuelRate(throttle, rpm, kg) {
  const r = Math.max(0, (rpm - 800) / 3300);
  return (.0035 + .022 * r + .075 * throttle * (.35 + .65 * r)) * (1 + kg / 2200 * .7);
}

export function startContract() {
  Object.assign(C, { state: 'load', done: 0, need: W.contract?.need || 2, fuel: VEH.tank, reward: null, bonus: MOOD.bonus * (C.momentAuto ? 1.1 : 1), t: 0, used: 0, dist: 0, loadT: 0, reason: '', jerTaken: 0, dryT: 0, flipT: 0, creakT: 0, cargo: 100, hitAcc: 0, quality: [] });
  setLoad(0); if (W.contract) for (const j of W.contract.jer) j.taken = false;
  repairBridge();
}
export function repairBridge() { if (!BR.on) return; BR.broken = false; BR.d.fill(0); BR.dv.fill(0); BR.r.fill(0); BR.rv.fill(0); }

// Cible courante : dépôt (à vide) ou camp (chargé).
export function target() { const k = W.contract; if (!k) return null; return C.state === 'load' ? { ...k.dock, name: 'Dépôt' } : C.state === 'deliver' ? { ...k.camp, name: 'Camp' } : null; }

// info : { dt, upY, drowned } ; renvoie une liste d'évènements { t: 'toast'|'loaded'|'unloaded'|'jerrican'|'creak'|'break'|'end', ... }
export function tick(dt, info) {
  const ev = [], k = W.contract; if (!k || C.state === 'end') return ev;
  C.t += dt; const spd = car.v.length(); C.dist += spd * dt; MOOD.dewK = dewAt(C.t);
  // carburant
  if (C.fuel > 0) { const f = fuelRate(ctrl.throttle, engineRpm(), load.kg) * VEH.fuelMul * dt; C.fuel = Math.max(0, C.fuel - f); C.used += f; if (C.fuel === 0) ev.push({ t: 'toast', text: 'Réservoir vide', ms: 2500 }); }
  if (C.fuel <= 0) { if (spd < .4) C.dryT += dt; if (C.dryT > 4) return end(ev, false, 'Panne sèche'); }
  // jerricans
  for (const j of k.jer) if (!j.taken && Math.hypot(car.p.x - j.x, car.p.z - j.z) < 2.6) { j.taken = true; C.jerTaken++; C.fuel = Math.min(VEH.tank, C.fuel + 12); C.dryT = 0; ev.push({ t: 'jerrican', j }); }
  // chargement / déchargement : s'arrêter dans le cercle
  const tg = target(), inZone = tg && Math.hypot(car.p.x - tg.x, car.p.z - tg.z) < ZONE_R;
  if (inZone && spd < 1) { C.loadT += dt; if (C.loadT >= LOAD_TIME) {
    C.loadT = 0;
    if (C.state === 'load') { setLoad(k.kg); C.state = 'deliver'; C.cargo = 100; ev.push({ t: 'loaded' }); }
    else { setLoad(0); C.done++; C.quality.push(C.cargo); ev.push({ t: 'unloaded' }); if (C.done >= C.need) return end(ev, true, ''); C.state = 'load'; }
  } } else C.loadT = 0;
  // chocs : rouler vite sur les rochers ou retomber lourdement abîme la cargaison ; au pas, elle tient
  const sh = shocks.max; shocks.max = 0;
  if (load.kg && sh > VEH.shockMin) {
    const d = (sh - VEH.shockMin) * 3 * VEH.shockMul * Math.min(1, Math.max(0, (spd - 2) / 2.5));
    if (d > 0) { C.cargo = Math.max(0, C.cargo - d); C.hitAcc += d; if (C.cargo <= 0) return end(ev, false, 'Cargaison détruite par les chocs'); }
  }
  if (C.hitAcc > 8) { ev.push({ t: 'toast', text: `Ça secoue : cargaison ${Math.round(C.cargo)} %`, ms: 1600 }); C.hitAcc = 0; }
  // la cargaison se perd si le 4x4 se couche ou se noie
  if (load.kg) {
    if (info.upY < .3) { C.flipT += dt; if (C.flipT > 1.5) return end(ev, false, 'Cargaison renversée'); } else C.flipT = 0;
    if (info.drowned) return end(ev, false, 'Cargaison noyée');
  }
  // pont : au-delà de la charge admise, il craque puis cède
  const b = W.bridge;
  if (b && BR.on && !BR.broken) {
    const dx = car.p.x - b.cx, dz = car.p.z - b.cz, u = dx * b.ax + dz * b.az, v = dx * b.tx + dz * b.tz;
    const on = u > -b.LA && u < b.LB && Math.abs(v) < b.hw + .5;
    if (on && totalMass() > BRIDGE_LIMIT) {
      C.creakT += dt; if (C.creakT < dt * 1.5) ev.push({ t: 'creak' });
      const span = b.LA + b.LB, into = Math.min(u + b.LA, b.LB - u);
      if (into > span * .28 || C.creakT > 3.5) { BR.broken = true; BR.breakU = u; ev.push({ t: 'break' }); }
    } else C.creakT = 0;
  }
  return ev;
}
function end(ev, ok, reason) { C.state = 'end'; C.ok = ok; C.reason = reason; setLoad(0); C.reward = payout(ok); ev.push({ t: 'end', ok, reason }); return ev; }
// Gain du contrat (en crédits, c'est aussi le score) : chaque livraison payée selon l'état de la cargaison,
// puis, si le contrat est rempli, prime au carburant restant et prime de temps. Échec : livraisons faites payées à moitié.
export const PAY = { trip: 600, perL: 20, timePar: 900, perS: .5 };
export function payout(ok) {
  const trips = C.quality.reduce((a, q) => a + Math.round(PAY.trip * q / 100), 0) * (ok ? 1 : .5);
  const fuel = ok ? Math.round(C.fuel * PAY.perL) : 0, time = ok ? Math.round(Math.max(0, PAY.timePar - C.t) * PAY.perS) : 0;
  const base = Math.round(trips) + fuel + time, bonus = C.bonus || 1;   // pluie ×1,3, hasard ×1,1
  return { trips: Math.round(trips), fuel, time, bonus, total: Math.round(base * bonus) };
}
export { CARGO_KG, BRIDGE_LIMIT };
