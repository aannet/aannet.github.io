// Tests de scénario de la physique, sans navigateur : node tests/physics.test.mjs
// Chaque scénario pose le 4x4 quelque part sur une île à graine fixe, simule, puis vérifie un résultat jouable.
import { generate, W, sample, wl, H, MUD, MUDS, BR, brAt, riverSide, reachFrom, cellOf, ROCK, CORN, S, MEAD, meadowAt } from '../js/world/terrain.js';
import { C, tick as contractTick, startContract, fuelRate, TANK, payout } from '../js/game/contract.js';
import { car, wheels, ctrl, phys, drive, step, control, controlPilot, resetCar, worldToStick, PH, setLoad, load, winch, winchCandidates, winchAttach, winchDetach, hookWorld, VEH, shocks } from '../js/vehicle/physics.js';
import { applyUpgrades, UPGRADES } from '../js/game/upgrades.js';
import { P, recordContract, buy, dailySeed } from '../js/game/save.js';
import { momentFor, setMood, MOOD, ORDER, dewAt } from '../js/world/weather.js';

const AZ = Math.PI / 4;           // azimut caméra par défaut
const FRAME = 1 / 60;
const results = [];
const up = () => { const q = car.q; return 1 - 2 * (q.x * q.x + q.z * q.z); }; // composante y de l'axe vertical de la caisse

// Simule `sec` secondes ; `input(t)` renvoie un joystick écran ou null ; `each(t)` peut arrêter (true).
function run(sec, input = () => null, each = () => false) {
  for (let t = 0; t < sec; t += FRAME) {
    const inp = input(t) || { x: 0, y: 0, mag: 0 };
    control(FRAME, inp, AZ, 0);
    for (let i = 0; i < 4; i++) step(PH);
    if (each(t)) return t;
  }
  return sec;
}
// Pose le 4x4 en (x,z), tourné vers la direction monde (dx,dz).
function place(x, z, dx, dz) { resetCar(x, z, Math.atan2(dx, dz)); }
// Joystick qui tient un cap monde, avec une correction latérale optionnelle.
const hold = (dx, dz, mag, corr = () => [0, 0]) => () => { const [cx, cz] = corr(); const l = Math.hypot(dx + cx, dz + cz); return worldToStick((dx + cx) / l, (dz + cz) / l, AZ, mag); };

function test(name, fn) {
  const t0 = performance.now();
  let ok = false, info = '';
  try { const r = fn(); ok = r.ok; info = r.info; } catch (e) { info = 'exception : ' + e.message; }
  results.push({ name, ok, info, ms: performance.now() - t0 });
}

const SEED = +(process.argv[2] || 48213);   // node tests/physics.test.mjs 777
const t0 = performance.now();
generate(SEED);
const genMs = performance.now() - t0;

test('Génération déterministe (même graine = même île)', () => {
  let sum = 0; for (let i = 0; i < H.length; i += 97) sum += H[i];
  const snap = { sum: sum.toFixed(3), obst: W.obstacles.length, sx: W.spawn.x.toFixed(2), bridge: !!W.bridge, ford: !!W.ford };
  generate(SEED);
  let sum2 = 0; for (let i = 0; i < H.length; i += 97) sum2 += H[i];
  const same = sum2.toFixed(3) === snap.sum && W.obstacles.length === snap.obst && W.spawn.x.toFixed(2) === snap.sx;
  return { ok: same, info: `checksum ${snap.sum}, ${snap.obst} obstacles, pont ${snap.bridge}, gué ${snap.ford}` };
});

test('Au repos sur la plage : 4 roues au sol, immobile, à plat', () => {
  const s = W.spawn; resetCar(s.x, s.z, s.yaw); run(3);
  const allIn = wheels.every(w => w.contact), v = car.v.length();
  return { ok: allIn && v < .05 && up() > .97, info: `vitesse ${v.toFixed(3)} m/s, axe vertical ${up().toFixed(3)}` };
});

// Cap le plus plat depuis le départ, au sec et sans obstacle sur 25 m (évite de foncer dans une colline).
function flatHeading(s) {
  let best = null;
  for (let k = 0; k < 16; k++) {
    const a = k / 16 * 2 * Math.PI, dx = Math.sin(a), dz = Math.cos(a); let cost = 0, h0 = sample(s.x, s.z), ok = true;
    for (let d = 2; d <= 25; d += 1.5) {
      const x = s.x + dx * d, z = s.z + dz * d, h = sample(x, z);
      if (h - wl(x, z) < .3 || W.obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + 1.6)) { ok = false; break; }
      cost += Math.abs(h - h0); h0 = h;
    }
    if (ok && (!best || cost < best.cost)) best = { a, cost };
  }
  return best ? best.a : s.yaw;
}

test('Accélération sur la plage : 0 → plus de 15 km/h en 4 s, sans se retourner', () => {
  const s = W.spawn, a = flatHeading(s); resetCar(s.x, s.z, a);
  run(4, hold(Math.sin(a), Math.cos(a), 1));
  const kmh = car.v.length() * 3.6;
  return { ok: kmh > 15 && kmh < 95 && up() > .8, info: `${kmh.toFixed(1)} km/h après 4 s` };
});

test('Traversée du gué aux deux tiers du gaz', () => {
  const f = W.ford; if (!f) return { ok: true, info: 'pas de gué sur cette île' };
  const sg = MUD.on && MUD.side < 0 ? -1 : 1, ax = -f.tz * sg, az = f.tx * sg, u0 = -(f.w + 6);   // part du côté sans boue
  place(f.x + ax * u0, f.z + az * u0, ax, az); run(1);
  let maxDepth = 0;
  const t = run(25, hold(ax, az, .65), () => {
    const d = wl(car.p.x, car.p.z) - sample(car.p.x, car.p.z); maxDepth = Math.max(maxDepth, d);
    const u = (car.p.x - f.x) * ax + (car.p.z - f.z) * az; return u > f.w + 3;
  });
  return { ok: t < 25 && maxDepth > .2 && maxDepth < 1.05 && up() > .8, info: `traversé en ${t.toFixed(1)} s, eau max ${maxDepth.toFixed(2)} m` };
});

test('Traversée du pont sans tomber', () => {
  const b = W.bridge; if (!b) return { ok: true, info: 'pas de pont sur cette île' };
  const u0 = -b.LA + .5;
  place(b.cx + b.ax * u0, b.cz + b.az * u0, b.ax, b.az); run(.5);
  let fell = false;
  const lateral = () => { const v = (car.p.x - b.cx) * b.tx + (car.p.z - b.cz) * b.tz; return [-b.tx * v * .35, -b.tz * v * .35]; };
  const t = run(20, hold(b.ax, b.az, .5, lateral), () => {
    const u = (car.p.x - b.cx) * b.ax + (car.p.z - b.cz) * b.az;
    if (u > -b.LA && u < b.LB && car.p.y < b.y(u) - .2) fell = true;
    return u > b.LB + 1;
  });
  return { ok: t < 20 && !fell && up() > .85, info: `traversé en ${t.toFixed(1)} s, chute ${fell}` };
});

test('Vers le large : l\'eau dépasse 1,05 m (le moteur doit se noyer)', () => {
  const s = W.spawn, dx = -Math.sin(s.yaw), dz = -Math.cos(s.yaw);
  place(s.x, s.z, dx, dz); run(.5);
  let maxDepth = 0;
  const t = run(20, hold(dx, dz, 1), () => { maxDepth = Math.max(maxDepth, wl(car.p.x, car.p.z) - sample(car.p.x, car.p.z)); return maxDepth > 1.05 && phys.sub > .2; });
  return { ok: t < 20, info: `eau ${maxDepth.toFixed(2)} m, immersion ${phys.sub.toFixed(2)} après ${t.toFixed(1)} s` };
});

// --- commande pilote (volant + pédale)
function runPilot(sec, pad) {
  for (let t = 0; t < sec; t += FRAME) { const p = typeof pad === 'function' ? pad(t) : pad; controlPilot(FRAME, p, 0); for (let i = 0; i < 4; i++) step(PH); }
}
const heading = () => { const q = car.q; const fx = 2 * (q.x * q.z + q.w * q.y), fz = 1 - 2 * (q.x * q.x + q.y * q.y); return Math.atan2(fx, fz); };
const fwdSpeed = () => { const q = car.q; const fx = 2 * (q.x * q.z + q.w * q.y), fy = 2 * (q.y * q.z - q.w * q.x), fz = 1 - 2 * (q.x * q.x + q.y * q.y); return car.v.x * fx + car.v.y * fy + car.v.z * fz; };

test('Pilote : gaz à fond puis volant à droite → le 4x4 tourne à droite', () => {
  const s = W.spawn, a = flatHeading(s); resetCar(s.x, s.z, a); runPilot(.5, { steer: 0, pedal: 0 });
  runPilot(2.5, { steer: 0, pedal: 1 }); const v = fwdSpeed(), h0 = heading();
  runPilot(1.2, { steer: 1, pedal: .5 }); const dh = ((heading() - h0 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
  return { ok: v > 3 && dh < -.15 && up() > .8, info: `${(v * 3.6).toFixed(0)} km/h, cap ${(dh * 180 / Math.PI).toFixed(0)}° (négatif = droite)` };
});

test('Pilote : pédale en bas à l\'arrêt → marche arrière, puis haut → marche avant', () => {
  const s = W.spawn, a = flatHeading(s); resetCar(s.x, s.z, a); runPilot(.5, { steer: 0, pedal: 0 });
  runPilot(2, { steer: 0, pedal: -1 }); const back = fwdSpeed(), g1 = ctrl.gear;
  runPilot(3, { steer: 0, pedal: 1 }); const fwd = fwdSpeed(), g2 = ctrl.gear;
  return { ok: g1 < 0 && back < -1 && g2 > 0 && fwd > 1, info: `R à ${(back * 3.6).toFixed(0)} km/h, puis D à ${(fwd * 3.6).toFixed(0)} km/h` };
});

test('Pilote : pédale relâchée → le 4x4 s\'arrête et tient', () => {
  const s = W.spawn, a = flatHeading(s); resetCar(s.x, s.z, a);
  runPilot(2, { steer: 0, pedal: 1 }); runPilot(5, { steer: 0, pedal: 0 });
  const v = car.v.length();
  return { ok: v < .3, info: `vitesse résiduelle ${v.toFixed(2)} m/s` };
});

// --- boue : le cœur de M1b. Plein gaz = on s'enterre ; gamme courte + blocage + dosage = on passe.
function mudStart() {
  generate(SEED);
  const f = W.ford || W.river[Math.floor(W.river.length * .7)], dx = f.x - MUD.cx, dz = f.z - MUD.cz, l = Math.hypot(dx, dz);
  // départ à moins de 6 m du centre, là où les 10 m de sortie sont les plus mous (le passage le plus exigeant)
  const ux = -dx / l, uz = -dz / l, so = (x, z) => { const i = Math.round((x - MUD.x0) / MUD.cs), j = Math.round((z - MUD.z0) / MUD.cs); return i >= 0 && j >= 0 && i < MUD.n && j < MUD.n ? MUD.soft[j * MUD.n + i] : 0; };
  let bx = MUD.cx, bz = MUD.cz, bs = -1;
  for (let j = 0; j < MUD.n; j += 4) for (let i = 0; i < MUD.n; i += 4) {
    const x = MUD.x0 + i * MUD.cs, z = MUD.z0 + j * MUD.cs; if (Math.hypot(x - MUD.cx, z - MUD.cz) >= 6) continue;
    let sc = 0; for (let k = 0; k <= 10; k += .5) sc += so(x + ux * k, z + uz * k);
    if (sc > bs) { bs = sc; bx = x; bz = z; }
  }
  // dos au gué : on sort par les ornières
  resetCar(bx, bz, Math.atan2(-dx / l, -dz / l)); drive.low = false; drive.lock = false;
  runPilot(1, { steer: 0, pedal: 0 });
  return { dx: -dx / l, dz: -dz / l, x0: car.p.x, z0: car.p.z };
}
const sinkAvg = () => wheels.reduce((a, w) => a + (w.surf === 8 ? Math.max(0, MUD.depth[Math.round((w.cp.z - MUD.z0) / MUD.cs) * MUD.n + Math.round((w.cp.x - MUD.x0) / MUD.cs)]) : 0), 0) / 4;

test('Boue : plein gaz en gamme haute → creuse et n\'avance plus qu\'au pas', () => {
  if (!MUD.on) return { ok: true, info: 'pas de boue sur cette île' };
  const st = mudStart(); let slow = 0;
  runPilot(10, t => { if (t > 4 && car.v.length() < .6) slow += FRAME; return { steer: 0, pedal: 1 }; });
  const dist = Math.hypot(car.p.x - st.x0, car.p.z - st.z0);
  return { ok: dist < 8, info: `${dist.toFixed(1)} m en 10 s, ${slow.toFixed(1)} s au pas, ornière ${(sinkAvg() * 100).toFixed(0)} cm` };
});

test('Boue : gamme courte + blocage + 45 % de gaz → avance de 15 m en moins de 40 s', () => {
  if (!MUD.on) return { ok: true, info: 'pas de boue sur cette île' };
  const st = mudStart(); drive.low = true; drive.lock = true; let t0 = 40;
  for (let t = 0; t < 40; t += FRAME) {
    controlPilot(FRAME, { steer: 0, pedal: .45 }, 0); for (let i = 0; i < 4; i++) step(PH);
    if ((car.p.x - st.x0) * st.dx + (car.p.z - st.z0) * st.dz > 15) { t0 = t; break; }
  }
  const d = (car.p.x - st.x0) * st.dx + (car.p.z - st.z0) * st.dz; drive.low = drive.lock = false;
  return { ok: t0 < 40, info: `${d.toFixed(1)} m parcourus en ${t0.toFixed(1)} s, vitesse ${(car.v.length() * 3.6).toFixed(1)} km/h` };
});

test('Boue : gamme haute à mi-pédale → reste en rade, la gamme courte bloquée passe', () => {
  if (!MUD.on) return { ok: true, info: 'pas de boue sur cette île' };
  let st = mudStart(); runPilot(20, { steer: 0, pedal: .5 }); const dH = Math.hypot(car.p.x - st.x0, car.p.z - st.z0);
  st = mudStart(); drive.low = true; drive.lock = true; runPilot(20, { steer: 0, pedal: .45 }); const dL = Math.hypot(car.p.x - st.x0, car.p.z - st.z0);
  drive.low = drive.lock = false;
  return { ok: dH < 5 && dL > 3 * dH + 5, info: `en 20 s : gamme haute ${dH.toFixed(1)} m, gamme courte + blocage ${dL.toFixed(1)} m` };
});

test('Boue : enterré à plein gaz, on s\'en sort en gamme courte + blocage', () => {
  if (!MUD.on) return { ok: true, info: 'pas de boue sur cette île' };
  const st = mudStart(); runPilot(5, { steer: 0, pedal: 1 }); const d1 = Math.hypot(car.p.x - st.x0, car.p.z - st.z0);
  runPilot(1, { steer: 0, pedal: 0 }); drive.low = true; drive.lock = true; runPilot(25, { steer: 0, pedal: .45 });
  const d2 = Math.hypot(car.p.x - st.x0, car.p.z - st.z0); drive.low = drive.lock = false;
  return { ok: d2 - d1 > 8, info: `${d1.toFixed(1)} m à plein gaz, puis +${(d2 - d1).toFixed(1)} m en 25 s en L + blocage` };
});

test('Treuil : le câble mou ne tire pas, tendu il rapproche le 4x4 de l\'ancrage', () => {
  const s = W.spawn; resetCar(s.x, s.z, s.yaw); runPilot(1, { steer: 0, pedal: 0 });
  // on cherche un ancrage devant, à 10-25 m, en tournant sur place si besoin
  let c = null;
  for (let k = 0; k < 16 && !c; k++) { resetCar(s.x, s.z, s.yaw + k * Math.PI / 8); runPilot(.5, { steer: 0, pedal: 0 }); c = winchCandidates().find(q => !q.rear && q.d > 10 && q.d < 25); }
  if (!c) return { ok: true, info: 'pas d\'ancrage près du départ' };
  winchAttach(c.a); winch.L += 3; runPilot(1, { steer: 0, pedal: 0 }); const slackT = winch.T;
  const d0 = hookWorld().distanceTo(winch.a); winch.mode = 1; let maxT = 0;
  for (let t = 0; t < 12; t += FRAME) { controlPilot(FRAME, { steer: 0, pedal: 0 }, 0); for (let i = 0; i < 4; i++) step(PH); maxT = Math.max(maxT, winch.Ts); }
  const d1 = hookWorld().distanceTo(winch.a); winchDetach();
  return { ok: slackT === 0 && d0 - d1 > 3 && maxT < 60000 && up() > .8, info: `mou : ${slackT.toFixed(0)} N ; enroulé 12 s : ${d0.toFixed(1)} → ${d1.toFixed(1)} m, effort max ${(maxT / 1000).toFixed(1)} kN` };
});

test('Treuil : on sort de 6 pièges au hasard dans la boue, sans reset', () => {
  if (!MUD.on) return { ok: true, info: 'pas de boue sur cette île' };
  let r = 7; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, out = [];
  const mudN = () => wheels.filter(w => w.contact && w.surf === 8).length;
  let fails = 0;
  for (let k = 0; k < 6; k++) {
    generate(SEED); let x = MUD.cx, z = MUD.cz;
    for (let t = 0; t < 800; t++) { const i = Math.floor(rnd() * MUD.n), j = Math.floor(rnd() * MUD.n); if (MUD.soft[j * MUD.n + i] > .6) { x = MUD.x0 + i * MUD.cs; z = MUD.z0 + j * MUD.cs; break; } }
    resetCar(x, z, rnd() * 2 * Math.PI); drive.low = drive.lock = false;
    runPilot(1, { steer: 0, pedal: 0 }); runPilot(5, { steer: 0, pedal: 1 }); runPilot(1, { steer: 0, pedal: 0 });   // on s'enterre
    const c = winchCandidates()[0]; if (!c) { fails++; out.push('aucun ancrage'); continue; }
    winchAttach(c.a, c.rear); winch.mode = 1; drive.low = drive.lock = true; ctrl.gear = c.rear ? -1 : 1; let t = 0;
    for (; t < 75; t += FRAME) { controlPilot(FRAME, { steer: 0, pedal: c.rear ? -.3 : .3 }, 0); for (let i = 0; i < 4; i++) step(PH); if (mudN() === 0 || winch.mode === 0) break; }
    const ok = (mudN() === 0 || winch.mode === 0) && up() > .7; if (!ok) fails++;
    out.push(`${c.a.kind} ${c.d.toFixed(0)} m${c.rear ? ' (arr.)' : ''} → ${ok ? t.toFixed(0) + ' s' : 'ÉCHEC'}`); winchDetach();
  }
  drive.low = drive.lock = false;
  return { ok: fails === 0, info: out.join(' · ') };
});

test('Pont suspendu : le tablier plie sous le 4x4, penche s\'il roule décentré, puis se calme', () => {
  const b = W.bridge; if (!b) return { ok: true, info: 'pas de pont sur cette île' };
  const u0 = -b.LA + 2.6, off = .55; resetCar(b.cx + b.ax * u0 + b.tx * off, b.cz + b.az * u0 + b.tz * off, Math.atan2(b.ax, b.az)); drive.low = true;
  let sag = 0, roll = 0, t = 0, out = false;
  for (; t < 30; t += FRAME) {
    const q = car.q, fx = 2 * (q.x * q.z + q.w * q.y), fz = 1 - 2 * (q.y * q.y + q.x * q.x), lx = 1 - 2 * (q.y * q.y + q.z * q.z), lz = 2 * (q.x * q.z - q.w * q.y);
    const v = (car.p.x - b.cx) * b.tx + (car.p.z - b.cz) * b.tz, ft = fx * b.tx + fz * b.tz, lt = lx * b.tx + lz * b.tz;
    const want = -Math.max(-.25, Math.min(.25, (v - off) * .6)), steer = Math.max(-1, Math.min(1, (ft - want) * 5 * Math.sign(lt || 1)));
    controlPilot(FRAME, { steer, pedal: .4 }, 0); for (let i = 0; i < 4; i++) step(PH);
    for (let i = 0; i < BR.n; i++) { sag = Math.min(sag, BR.d[i]); roll = Math.max(roll, Math.abs(BR.r[i])); }
    if ((car.p.x - b.cx) * b.ax + (car.p.z - b.cz) * b.az > b.LB + 4) { out = true; break; }
  }
  drive.low = false; runPilot(6, { steer: 0, pedal: 0 }); let rest = 0; for (let i = 0; i < BR.n; i++) rest = Math.max(rest, Math.abs(BR.d[i]));
  const span = b.LA + b.LB;
  return { ok: out && sag < -.06 && roll > .01 && rest < .02, info: `travée ${span.toFixed(0)} m : flèche max ${(-sag * 100).toFixed(0)} cm, roulis max ${(roll * 57.3).toFixed(1)}°, ${rest < .02 ? 'calmé' : 'oscille encore'} 6 s après (${(rest * 100).toFixed(1)} cm)` };
});

// --- planches sur le ravin
function plankRun(off, yawErr = 0) {
  const pk = W.planks, u0 = -pk.L - 6, yaw = Math.atan2(pk.ax, pk.az) + yawErr;
  resetCar(pk.cx + pk.ax * u0 + pk.tx * off, pk.cz + pk.az * u0 + pk.tz * off, yaw); drive.low = true; drive.lock = false;
  runPilot(1, { steer: 0, pedal: 0 }); let minY = 1e9, t = 0, crossed = false;
  for (; t < 30; t += FRAME) {
    // conducteur appliqué : tient la ligne v = off (cap + écart latéral)
    const q = car.q, fx = 2 * (q.x * q.z + q.w * q.y), fz = 1 - 2 * (q.y * q.y + q.x * q.x), lx = 1 - 2 * (q.y * q.y + q.z * q.z), lz = 2 * (q.x * q.z - q.w * q.y);
    const v = (car.p.x - pk.cx) * pk.tx + (car.p.z - pk.cz) * pk.tz, ft = fx * pk.tx + fz * pk.tz, lt = lx * pk.tx + lz * pk.tz;
    const want = -Math.max(-.25, Math.min(.25, (v - off) * .6)), steer = Math.max(-1, Math.min(1, (ft - want) * 5 * Math.sign(lt || 1)));
    controlPilot(FRAME, { steer, pedal: .55 }, 0); for (let i = 0; i < 4; i++) step(PH);
    const u = (car.p.x - pk.cx) * pk.ax + (car.p.z - pk.cz) * pk.az;
    if (Math.abs(u) < pk.L) minY = Math.min(minY, car.p.y - (pk.y0 + pk.sl * u));
    if (u > pk.L + 3) { crossed = true; break; }
    if (minY < -1.5 && t > 3) break;
  }
  drive.low = false; return { crossed, minY, t };
}
test('Planches : bien aligné, on traverse le ravin', () => {
  if (!W.planks) return { ok: true, info: 'pas de ravin sur cette île' };
  const r = plankRun(0);
  return { ok: r.crossed && r.minY > .5 && up() > .8, info: `traversé ${r.crossed} en ${r.t.toFixed(1)} s, caisse ${r.minY.toFixed(2)} m au-dessus des planches au plus bas` };
});
test('Planches : remis en place au-dessus du ravin, le 4x4 reste sur les planches', () => {
  const pk = W.planks; if (!pk) return { ok: true, info: 'pas de ravin sur cette île' };
  resetCar(pk.cx, pk.cz, Math.atan2(pk.ax, pk.az)); runPilot(2, { steer: 0, pedal: 0 });
  const dy = car.p.y - pk.y0;
  return { ok: dy > .4 && up() > .9, info: `caisse ${dy.toFixed(2)} m au-dessus des planches` };
});
test('Planches : décalé de 55 cm, les roues sortent et le 4x4 tombe', () => {
  if (!W.planks) return { ok: true, info: 'pas de ravin sur cette île' };
  const r = plankRun(.55);
  return { ok: !r.crossed || r.minY < .7, info: `traversé ${r.crossed}, caisse ${r.minY.toFixed(2)} m par rapport aux planches (${r.minY < -1 ? 'tombé' : r.minY < .7 ? 'perché sur une planche' : 'propre'})` };
});

// --- contrat
test('Contrat : dépôt près du départ, camp au loin, zones de boue, jerricans', () => {
  const k = W.contract, d = Math.hypot(k.camp.x - k.dock.x, k.camp.z - k.dock.z);
  const opp = !W.river.length || riverSide(k.camp.x, k.camp.z) !== riverSide(k.dock.x, k.dock.z);
  return { ok: Math.hypot(k.dock.x - W.spawn.x, k.dock.z - W.spawn.z) < 20 && d > 60 && MUDS.length >= 2 && k.jer.length >= 2,
    info: `dépôt→camp ${d.toFixed(0)} m, ${MUDS.length} zones de boue, ${k.jer.length} jerricans, ${k.views.length} points de vue` };
});
const ctick = (sec, pad, info = {}) => { const ev = []; for (let t = 0; t < sec; t += FRAME) { controlPilot(FRAME, pad, 0); for (let i = 0; i < 4; i++) step(PH); ev.push(...contractTick(FRAME, { upY: up(), drowned: false, ...info })); } return ev; };
test('Contrat : pas de raccourci, le camp ne s\'atteint que par le gué, le pont ou les planches', () => {
  const k = W.contract, c = cellOf(k.camp.x, k.camp.z), dO = reachFrom(k.dock.x, k.dock.z, false)[c], dB = reachFrom(k.dock.x, k.dock.z, true)[c];
  return { ok: dO < 600 && (dB === Infinity || dB > dO * 1.8), info: `route praticable ${dO.toFixed(0)} m ; sans franchissement : ${dB === Infinity ? 'impossible' : dB.toFixed(0) + ' m'}` };
});
test('Contrat : on charge en s\'arrêtant au dépôt, on décharge au camp, deux fois', () => {
  startContract(); const k = W.contract, evs = [];
  for (let n = 0; n < 2; n++) {
    resetCar(k.dock.x, k.dock.z, 0); evs.push(...ctick(4, { steer: 0, pedal: 0 }));
    const kg = load.kg; resetCar(k.camp.x, k.camp.z, 0); evs.push(...ctick(4, { steer: 0, pedal: 0 }));
    if (n === 0 && kg !== k.kg) return { ok: false, info: 'pas chargé au dépôt' };
  }
  const end = evs.find(e => e.t === 'end');
  return { ok: !!end && end.ok && C.done === 2 && load.kg === 0, info: `${evs.filter(e => e.t === 'loaded').length} chargements, ${evs.filter(e => e.t === 'unloaded').length} livraisons, fin ${end ? (end.ok ? 'réussie' : end.reason) : 'absente'}` };
});
test('Contrat : chargé, le pont craque puis cède ; à vide, il tient', () => {
  const b = W.bridge; if (!b) return { ok: true, info: 'pas de pont sur cette île' };
  const cross = kg => {
    startContract(); setLoad(kg); if (kg) C.state = 'deliver'; const u0 = -b.LA + 2.6;
    resetCar(b.cx + b.ax * u0, b.cz + b.az * u0, Math.atan2(b.ax, b.az)); drive.low = true; let broke = false, out = false;
    for (let t = 0; t < 25 && !out; t += FRAME) {
      const q = car.q, fx = 2 * (q.x * q.z + q.w * q.y), fz = 1 - 2 * (q.y * q.y + q.x * q.x), lx = 1 - 2 * (q.y * q.y + q.z * q.z), lz = 2 * (q.x * q.z - q.w * q.y);
      const v = (car.p.x - b.cx) * b.tx + (car.p.z - b.cz) * b.tz, ft = fx * b.tx + fz * b.tz, lt = lx * b.tx + lz * b.tz, want = -Math.max(-.25, Math.min(.25, v * .6));
      for (const e of ctick(FRAME, { steer: Math.max(-1, Math.min(1, (ft - want) * 5 * Math.sign(lt || 1))), pedal: .45 })) if (e.t === 'break') broke = true;
      if ((car.p.x - b.cx) * b.ax + (car.p.z - b.cz) * b.az > b.LB + 3) out = true;
    }
    drive.low = false; setLoad(0); return { broke, out };
  };
  const full = cross(W.contract.kg), empty = cross(0); startContract();
  return { ok: full.broke && !full.out && !empty.broke && empty.out, info: `chargé : ${full.broke ? 'cède' : 'tient'} ; à vide : ${empty.broke ? 'cède' : 'tient'}, traversé ${empty.out}` };
});
test('Carburant : patiner à plein gaz vide le réservoir 5 fois plus vite que rouler tranquille', () => {
  const calm = fuelRate(.35, 1700, 650), spin = fuelRate(1, 3900, 650), idle = fuelRate(0, 800, 0);
  return { ok: spin / calm > 4 && TANK / (spin * 60) < 5 && TANK / (calm * 60) > 15, info: `ralenti ${(idle * 60).toFixed(2)} L/min, tranquille ${(calm * 60).toFixed(2)} L/min (${(TANK / calm / 60).toFixed(0)} min), patinage ${(spin * 60).toFixed(1)} L/min (${(TANK / spin / 60).toFixed(1)} min)` };
});

// --- rochers et corniche
function rockRun(low, ped, follow) {
  const R = ROCK; startContract(); C.state = 'deliver'; setLoad(W.contract.kg);
  const lane = u => R.lane.A * Math.sin(u * .22 + R.lane.F), u0 = -R.L / 2 - 5, v0 = follow ? lane(-R.L / 2) : 0;
  resetCar(R.cx + R.ax * u0 - R.az * v0, R.cz + R.az * u0 + R.ax * v0, Math.atan2(R.ax, R.az)); drive.low = drive.lock = low;
  let pass = false;
  for (let t = 0; t < 40; t += FRAME) {
    const c = car.p, dx = c.x - R.cx, dz = c.z - R.cz, u = dx * R.ax + dz * R.az, v = -dx * R.az + dz * R.ax, q = car.q;
    const fx = 2 * (q.x * q.z + q.w * q.y), fz = 1 - 2 * (q.y * q.y + q.x * q.x), lx = 1 - 2 * (q.y * q.y + q.z * q.z), lz = 2 * (q.x * q.z - q.w * q.y), ft = -fx * R.az + fz * R.ax, lt = -lx * R.az + lz * R.ax;
    const want = -Math.max(-.45, Math.min(.45, (v - (follow ? lane(Math.min(R.L / 2, u + 2.5)) : v)) * .7)), steer = follow ? Math.max(-1, Math.min(1, (ft - want) * 4 * Math.sign(lt || 1))) : 0;
    controlPilot(FRAME, { steer, pedal: ped }, 0); for (let i = 0; i < 4; i++) step(PH); contractTick(FRAME, { upY: up(), drowned: false });
    if (C.state === 'end') break; if (u > R.L / 2 + 3) { pass = true; break; }
  }
  const r = { pass, cargo: C.cargo, dead: C.state === 'end' }; drive.low = drive.lock = false; setLoad(0); startContract(); return r;
}
test('Rochers : en gamme courte sur la bonne ligne on passe, à fond en gamme haute on casse ou on bute', () => {
  if (!ROCK.on) return { ok: true, info: 'pas de champ de rochers sur la route de cette île' };
  const fast = rockRun(false, .7, false), slow = [[.5, true], [.65, true], [.8, true]].map(([p, l]) => rockRun(true, p, l)).find(r => r.pass && r.cargo >= 60);
  const fastBad = !fast.pass || fast.dead || fast.cargo < 80;
  return { ok: !!slow && fastBad, info: `gamme courte sur la ligne : ${slow ? 'passe, cargaison ' + Math.round(slow.cargo) + ' %' : 'bloqué'} ; gamme haute à fond : ${fast.dead ? 'cargaison détruite' : fast.pass ? 'passe, cargaison ' + Math.round(fast.cargo) + ' %' : 'bute'}` };
});
// --- prairie haute : un rocher caché sous la roue avant gauche, à fond ou au pas
function meadowRun(o, ax, az, low, ped, vT = 0) {
  startContract(); C.state = 'deliver'; setLoad(W.contract.kg);
  const yaw = Math.atan2(ax, az), lx = Math.cos(yaw), lz = -Math.sin(yaw), x0 = o.x - ax * 30 - lx * .78, z0 = o.z - az * 30 - lz * .78;   // trajectoire de la roue avant gauche sur le rocher
  resetCar(x0, z0, yaw); drive.low = drive.lock = low; let pass = false, vmax = 0;
  for (let t = 0; t < 40; t += FRAME) {
    const dx = car.p.x - x0, dz = car.p.z - z0, u = dx * ax + dz * az, v = dx * lx + dz * lz, q = car.q, fx = 2 * (q.x * q.z + q.w * q.y), fz = 1 - 2 * (q.y * q.y + q.x * q.x), he = fx * lx + fz * lz;
    const pd = vT ? Math.max(-.3, Math.min(.8, (vT - fwdSpeed()) * 1.5)) : ped;   // au pas : régulateur de vitesse
    controlPilot(FRAME, { steer: Math.max(-1, Math.min(1, (v * .6 + he * 3))), pedal: pd }, 0); for (let i = 0; i < 4; i++) step(PH); contractTick(FRAME, { upY: up(), drowned: false });
    vmax = Math.max(vmax, Math.hypot(car.v.x, car.v.z)); if (C.state === 'end') break; if (u > 38) { pass = true; break; }
  }
  const r = { pass, cargo: C.cargo, vmax }; drive.low = drive.lock = false; setLoad(0); startContract(); return r;
}
for (const [kind, nom] of [[0, 'un rocher caché'], [1, 'une souche cachée']]) test(`Prairie haute : ${nom} abîme la cargaison à fond, pas au pas`, () => {
  if (!MEAD.on) return { ok: true, info: 'pas de prairie haute sur cette île' };
  // rocher caché le plus haut dont l'approche (30 m avant, 8 m après) est roulante et hors de l'eau
  const clearRun = (o, ax, az) => { for (let u = -30; u <= 8; u += .5) { const x = o.x + ax * u, z = o.z + az * u; for (const w of [-1.6, 0, 1.6]) { const px = x + az * w, pz = z - ax * w; sample(px, pz); if (Math.hypot(S.dx, S.dz) > .35 && Math.abs(u) > 1.2) return false; if (W.obstacles.some(q => Math.hypot(q.x - px, q.z - pz) < q.r + 1)) return false; if (wl(px, pz) > sample(px, pz) - .3) return false; } } return true; };
  let pick = null;
  for (const o of W.hidden.filter(q => q.k === kind).sort((a, b) => b.h - a.h)) { for (let k = 0; k < 16 && !pick; k++) { const a = k * Math.PI / 8, ax = Math.cos(a), az = Math.sin(a); if (clearRun(o, ax, az)) pick = { o, ax, az }; } if (pick) break; }
  if (!pick) return { ok: true, info: `aucune bosse de ce type avec une approche dégagée` };
  // les autres bosses sont retirées le temps du test : on mesure ce seul rocher
  const { o, ax, az } = pick, keep = MEAD.cells; MEAD.cells = keep.map(L => L && L.includes(o) ? [o] : null);
  const fast = meadowRun(o, ax, az, false, 1), slow = meadowRun(o, ax, az, true, 0, 1.5); MEAD.cells = keep;
  return { ok: (fast.cargo < 99 || fast.vmax < 4) && slow.pass && slow.cargo >= 99, info: `${(o.h * 100).toFixed(0)} cm : à fond (${(fast.vmax * 3.6).toFixed(0)} km/h) cargaison ${Math.round(fast.cargo)} %, au pas (${(slow.vmax * 3.6).toFixed(0)} km/h) ${slow.pass ? 'passe' : 'bloqué'}, ${Math.round(slow.cargo)} %` };
});
test('Prairie haute : les bosses cachées sont dans la prairie, jamais sur le dépôt, le camp ou un passage', () => {
  const K = W.contract, bad = W.hidden.filter(o => meadowAt(o.x, o.z) < .7 || Math.hypot(o.x - K.dock.x, o.z - K.dock.z) < 12 || Math.hypot(o.x - K.camp.x, o.z - K.camp.z) < 14 || W.crossings.some(c => Math.hypot(c.cx - o.x, c.cz - o.z) < c.LA + 14));
  return { ok: !bad.length && W.meadows.length >= 2, info: `${W.meadows.length} prairies, ${W.hidden.length} bosses cachées, ${bad.length} mal placées` };
});
test('Corniche : chaussée penchée vers le vide, un 4x4 chargé y tient à l\'arrêt, un écart de 3 m et il tombe', () => {
  const co = W.corniche; if (!co) return { ok: true, info: 'pas de corniche sur cette île' };
  // point le plus exposé : là où le vide est le plus profond à 4 m du bord
  const P = co.pts; let i = 2, drop = 0;
  for (let k = 2; k < P.length - 2; k++) { const ex = P[k + 1].x - P[k - 1].x, ez = P[k + 1].z - P[k - 1].z, el = Math.hypot(ex, ez), nx = -ez / el, nz = ex / el; const d = Math.max(P[k].y - sample(P[k].x + nx * 4.5, P[k].z + nz * 4.5, -99), P[k].y - sample(P[k].x - nx * 4.5, P[k].z - nz * 4.5, -99)); if (d > drop) { drop = d; i = k; } }
  const a = P[i - 1], b = P[i + 1], ex = b.x - a.x, ez = b.z - a.z, el = Math.hypot(ex, ez), nx = -ez / el, nz = ex / el;
  const down = sample(P[i].x + nx * 3, P[i].z + nz * 3) < sample(P[i].x - nx * 3, P[i].z - nz * 3) ? 1 : -1;
  sample(P[i].x, P[i].z); const tilt = Math.abs(S.dx * nx + S.dz * nz) * 57.3;
  const park = off => { setLoad(W.contract.kg); resetCar(P[i].x + nx * down * off, P[i].z + nz * down * off, Math.atan2(ex, ez)); runPilot(5, { steer: 0, pedal: 0 }); const y = car.p.y - P[i].y, dv = Math.abs((car.p.x - P[i].x) * nx + (car.p.z - P[i].z) * nz); setLoad(0); return { y, dv }; };
  const ok0 = park(0), off = park(3);
  return { ok: tilt > 4 && tilt < 14 && ok0.y > .3 && ok0.dv < 1.2 && off.y < -.6, info: `dévers ${tilt.toFixed(0)}° ; à l'arrêt : reste sur la chaussée (${ok0.dv.toFixed(2)} m du centre) ; décalé de 3 m : ${off.y < -.6 ? 'tombe' : 'reste'} (${off.y.toFixed(1)} m)` };
});

// --- améliorations (M4) : chacune doit se sentir au volant
const withUp = (own, fn) => { applyUpgrades(own); try { return fn(); } finally { applyUpgrades({}); drive.low = drive.lock = false; setLoad(0); } };
test('Améliorations : pneus boue → en gamme haute à plein gaz, jamais pire, souvent on s\'arrache', () => {
  if (!MUD.on) return { ok: true, info: 'pas de boue sur cette île' };
  const go = () => { const st = mudStart(); runPilot(10, { steer: 0, pedal: 1 }); return (car.p.x - st.x0) * st.dx + (car.p.z - st.z0) * st.dz; };
  const a = withUp({}, go), b = withUp({ tires: true }, go);
  return { ok: b >= a - .5, info: `gamme haute, 10 s : ${a.toFixed(1)} m d'origine, ${b.toFixed(1)} m en pneus boue${b > 15 ? ' (sorti)' : ''}` };
});
test('Améliorations : moteur préparé → plus vite sur la plage', () => {
  const go = () => { const s = W.spawn, a = flatHeading(s); resetCar(s.x, s.z, a); run(4, hold(Math.sin(a), Math.cos(a), 1)); return car.v.length() * 3.6; };
  const a = withUp({}, go), b = withUp({ engine: true }, go);
  return { ok: b > a * 1.08, info: `après 4 s : ${a.toFixed(1)} km/h d'origine, ${b.toFixed(1)} km/h préparé` };
});
test('Améliorations : treuil renforcé → des ancrages à plus de 30 m deviennent accessibles', () => {
  const s = W.spawn; resetCar(s.x, s.z, s.yaw); run(.5);
  const a = withUp({}, () => winchCandidates(99).length), b = withUp({ winch: true }, () => winchCandidates(99).length);
  return { ok: b > a && VEH.winchLen === 30, info: `ancrages à portée : ${a} avec 30 m, ${b} avec 45 m` };
});
test('Améliorations : galerie → contrat démarré avec 40 L ; suspension → un même choc coûte deux fois moins', () => {
  const tank = withUp({ rack: true }, () => { startContract(); return C.fuel; });
  const hit = own => withUp(own, () => { startContract(); C.state = 'deliver'; setLoad(W.contract.kg); const s = W.spawn; resetCar(s.x, s.z, flatHeading(s)); run(2, hold(Math.sin(flatHeading(s)), Math.cos(flatHeading(s)), 1)); C.cargo = 100; shocks.max = 9; contractTick(FRAME, { upY: 1, drowned: false }); return 100 - C.cargo; });
  const a = hit({}), b = hit({ susp: true }); startContract();
  return { ok: tank === 40 && a > 0 && b < a * .55, info: `réservoir ${tank} L ; choc de 9 : −${a.toFixed(1)} % d'origine, −${b.toFixed(1)} % renforcée` };
});
test('Progression : gain au contrat, record par île, achat refusé sans crédits, île du jour stable', () => {
  const save = { ...P, owned: { ...P.owned }, best: { ...P.best } }; Object.assign(P, { money: 0, owned: {}, best: {}, contracts: 0, done: 0 });
  startContract(); C.quality = [90, 80]; C.fuel = 10; C.t = 500; const r = payout(true);
  const rec = recordContract(SEED, r, true), m1 = P.money, noBuy = !buy(UPGRADES.find(u => u.price > r.total)); P.money = 5000; const yes = buy(UPGRADES[1]) && P.owned.rack && P.money === 5000 - UPGRADES[1].price;
  const d1 = dailySeed(new Date(2026, 11, 6)), d2 = dailySeed(new Date(2026, 11, 6, 23)), d3 = dailySeed(new Date(2026, 11, 7));
  Object.assign(P, save); startContract();
  return { ok: r.total === 1020 + 200 + 200 && rec.record && m1 === r.total && noBuy && yes && d1 === d2 && d1 !== d3, info: `gain ${r.total} (livraisons ${r.trips}, carburant ${r.fuel}, temps ${r.time}) ; île du jour ${d1}` };
});

test('Moments : le hasard dépend de l\'île et du contrat, les trois moments sortent, préréglage appliqué', () => {
  const a = momentFor(SEED, 1), b = momentFor(SEED, 1), seen = new Set(); for (let n = 1; n <= 30; n++) seen.add(momentFor(SEED, n));
  setMood('golden'); const g = MOOD.name; setMood('nope'); const fb = MOOD.id; setMood('noon');
  return { ok: a === b && seen.size === ORDER.length && g === 'Golden hour' && fb === 'noon', info: `contrat 1 : ${a} ; ${seen.size} moments sur 30 contrats` };
});

// --- météo (v0.12.2) : la pluie et la rosée se sentent au volant
function grassRun() {   // 33 m d'herbe peu pentue, sans obstacle ni bosse cachée, le plus près du départ
  let best = null; const s = W.spawn;
  for (let k = 0; k < 9000 && !best; k++) {
    const r = 10 + k * .03, a = k * 2.399, x = s.x + Math.cos(a) * r, z = s.z + Math.sin(a) * r, h0 = sample(x, z); if (S.t !== 3) continue;
    for (let d = 0; d < 8 && !best; d++) {
      const dx = Math.cos(d * .785), dz = Math.sin(d * .785); let ok = true;
      for (let u = -3; u <= 30 && ok; u += 1.5) { const px = x + dx * u, pz = z + dz * u, h = sample(px, pz); if (S.t !== 3 || Math.hypot(S.dx, S.dz) > .35 || Math.abs(h - h0) > 2.5 || wl(px, pz) > h - .3 || W.obstacles.some(o => Math.hypot(o.x - px, o.z - pz) < o.r + 1.8) || W.hidden.some(o => Math.hypot(o.x - px, o.z - pz) < o.r + 1.5)) ok = false; }
      if (ok) best = { x, z, dx, dz };
    }
  }
  return best;
}
function brakeOn(g, mood) {   // lancé en gamme haute, puis frein à fond : distance d'arrêt depuis ~22 km/h
  setMood(mood); resetCar(g.x, g.z, Math.atan2(g.dx, g.dz)); runPilot(.5, { steer: 0, pedal: 0 });
  for (let t = 0; t < 8 && fwdSpeed() < 6; t += FRAME) { controlPilot(FRAME, { steer: 0, pedal: 1 }, 0); for (let i = 0; i < 4; i++) step(PH); }
  const v0 = fwdSpeed(), x0 = car.p.x, z0 = car.p.z; let t = 0;
  for (; t < 8 && fwdSpeed() > .2; t += FRAME) { controlPilot(FRAME, { steer: 0, pedal: -1 }, 0); for (let i = 0; i < 4; i++) step(PH); }
  const d = Math.hypot(car.p.x - x0, car.p.z - z0); setMood('noon'); return { d, v0 };
}
test('Pluie : sur l\'herbe, freinage plus long qu\'au sec', () => {
  const g = grassRun(); if (!g) return { ok: true, info: 'pas de ligne droite d\'herbe plate près du départ' };
  const a = brakeOn(g, 'noon'), b = brakeOn(g, 'rain');
  return { ok: b.d > a.d * 1.12 && Math.abs(a.v0 - b.v0) < 1.5, info: `depuis ${(a.v0 * 3.6).toFixed(0)} km/h : ${a.d.toFixed(1)} m au sec, ${b.d.toFixed(1)} m sous la pluie` };
});
test('Pluie : la boue reste franchissable en gamme courte bloquée à 45 % (souvent plus lentement)', () => {
  if (!MUD.on) return { ok: true, info: 'pas de boue sur cette île' };
  const cross = m => { setMood(m); const st = mudStart(); drive.low = drive.lock = true; let t0 = 45;
    for (let t = 0; t < 45; t += FRAME) { controlPilot(FRAME, { steer: 0, pedal: .45 }, 0); for (let i = 0; i < 4; i++) step(PH); if ((car.p.x - st.x0) * st.dx + (car.p.z - st.z0) * st.dz > 15) { t0 = t; break; } }
    drive.low = drive.lock = false; setMood('noon'); return t0; };
  const a = cross('noon'), b = cross('rain');
  return { ok: b < 45, info: `15 m de boue : ${a < 45 ? a.toFixed(1) + ' s' : 'non franchis'} au sec, ${b < 45 ? b.toFixed(1) + ' s' : 'non franchis'} sous la pluie` };
});
test('Rosée : herbe à −10 % au départ de l\'aube, sèche en 5 min ; primes pluie et hasard', () => {
  setMood('dawn'); const g = grassRun(), d0 = dewAt(0), d300 = dewAt(300); let mu0 = 0, mu1 = 0;
  if (g) { resetCar(g.x, g.z, Math.atan2(g.dx, g.dz)); MOOD.dewK = dewAt(0); runPilot(.5, { steer: 0, pedal: .3 }); mu0 = Math.max(0, ...wheels.filter(w => w.surf === 3).map(w => w.mup)); MOOD.dewK = dewAt(400); runPilot(.5, { steer: 0, pedal: .3 }); mu1 = Math.max(0, ...wheels.filter(w => w.surf === 3).map(w => w.mup)); }
  setMood('rain'); startContract(); C.bonus = MOOD.bonus * 1.1; C.quality = [100, 100]; C.fuel = 0; C.t = 900; const r = payout(true); setMood('noon'); startContract();
  return { ok: Math.abs(d0 - .9) < 1e-9 && d300 === 1 && (!g || (mu0 < mu1 * .92 && mu1 > .8)) && r.total === Math.round(1200 * 1.3 * 1.1), info: `adhérence herbe ${mu0.toFixed(2)} → ${mu1.toFixed(2)} ; pluie au hasard : 1 200 → ${r.total} cr` };
});

test('Coût de la physique : 1 s simulée en moins de 40 ms', () => {
  const s = W.spawn; resetCar(s.x, s.z, s.yaw); run(.5);
  const t1 = performance.now(); run(1, hold(Math.sin(s.yaw), Math.cos(s.yaw), 1)); const ms = performance.now() - t1;
  return { ok: ms < 40, info: `${ms.toFixed(1)} ms pour 240 pas` };
});

let fails = 0;
console.log(`Île ${SEED} générée en ${genMs.toFixed(0)} ms\n`);
for (const r of results) { if (!r.ok) fails++; console.log(`${r.ok ? 'OK  ' : 'ÉCHEC'}  ${r.name}\n       ${r.info}`); }
console.log(`\n${results.length - fails}/${results.length} scénarios verts`);
process.exit(fails ? 1 : 0);
