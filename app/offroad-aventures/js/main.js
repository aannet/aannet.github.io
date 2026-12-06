// Point d'entrée : assemble monde, véhicule, effets, interface et boucle de jeu.
import { T, renderer, scene, camera, cam3, activeCam, applyViewMode, viewDir, sun, SUN, EL, view, tgt, uTime, cutU, frustum, getDpr, setDpr, maxDpr } from './render/ctx.js';
import { water, buildView, updateMud, updateBridge } from './render/world-view.js';
import { W, MUD, ROCK, S, generate, sample, wl, SURF, inGully, meadowAt } from './world/terrain.js';
import { car, wheels, ctrl, phys, drive, step, control, controlPilot, toggleGear, resetCar, setImpact, engineRpm, PH, REST, RAD, winch, winchCandidates, winchAttach, winchDetach, hookWorld } from './vehicle/physics.js';
import { drawCable, drawMarks, screenOf } from './render/winch-view.js';
import { carG, wheelViz, dirtU, cargoG, setKit } from './vehicle/model.js';
import { C, tick as contractTick, startContract, target as contractTarget } from './game/contract.js';
import { VEH } from './vehicle/physics.js';
import { applyUpgrades } from './game/upgrades.js';
import { P, loadProfile, recordContract, dailySeed } from './game/save.js';
import { initGarage, openGarage, fmtCr } from './ui/garage.js';
import { MOOD, MOMENTS, setMood, momentFor } from './world/weather.js';
import { applyMood, updateSky } from './render/sky.js';
import { updateRain } from './render/rain.js';
import { buildContractView, updateContractView } from './render/contract-view.js';
import { buildMap, reveal, drawMap } from './ui/map.js';
import { updateGrass, trampleGrass, setGrassDensity, getGrassDensity, resetGrass, grass } from './render/grass.js';
import { addMark, clearMarks, emit, updParticles } from './fx/particles.js';
import { waterFX, clearWaterFX } from './fx/water.js';
import { resetBirds, updBirds, birds, flocks } from './fx/birds.js';
import { initAudio, toggleSound, burst, updAudio, impact, suspend, updWinchAudio, updAmbience } from './fx/audio.js';
import { inp, pad, camIn, settings, setControlMode, initInput, keyInput, rotateView } from './ui/input.js';
import { toast, tickToast, updateHud, perf, perfSample, perfTick, togglePerf } from './ui/hud.js';
import { VERSION, MILESTONE } from './version.js';
import { clamp, lerp, wrap, PI } from './util.js';

const $ = id => document.getElementById(id);
setImpact(impact);
for (const wh of wheels) Object.assign(wh, { vis: REST, last: new T.Vector3(), hasLast: false, em: 0 });

// --- état de jeu
const G = { cn: 0, rec: null, mead: 0, meadHint: false, endTimer: 0, ambT: 0, amb: null, grassOn: true, fpsAcc: 0, fpsN: 0, drowned: false, revT: 0, running: false, stalled: 0, drownT: 0, flipT: 0, safe: { x: 0, z: 0, yaw: 0 }, safeT: 0, prevSub: 0, plankD: 0, hudT: 0, dirt: 0, stuckT: 0, stuckHintT: -99, stuckN: 0 };
function respawn(x, z, yaw) { resetCar(x, z, yaw); closeWinch(); chase.init = false; G.stuckT = 0; G.stalled = 0; G.drownT = 0; G.flipT = 0; for (const wh of wheels) wh.hasLast = false; }
function newIsle(sd) {
  generate(sd); buildView(); buildContractView(); buildMap();
  G.cn = 0; newContract();
  resetBirds(); clearWaterFX(); clearMarks(); resetGrass(); tgt.copy(car.p); G.dirt = 0; dirtU.value = 0;
  try { history.replaceState(null, '', '#ile-' + sd); } catch (e) {}
  $('isleName').textContent = sd === dailySeed() ? 'Île du jour' : 'Île ' + sd;
}
// progression : crédits, améliorations (fiche véhicule + équipements visibles)
function refreshProfile() { applyUpgrades(P.owned); setKit(P.owned); $('garState').textContent = fmtCr(P.money); const ds = dailySeed(); $('dailyState').textContent = P.best[ds] ? 'record ' + fmtCr(P.best[ds]) : 'n° ' + ds; }
loadProfile(); refreshProfile();
initGarage(u => { refreshProfile(); toast(`${u.name} installé`, 2000); burst(700, .3, .4, 'thud'); });

// --- contrat : départ au dépôt, deux livraisons au camp
function newContract() {
  clearTimeout(G.endTimer); G.rec = null; G.cn++; pickMoment(); startContract(); cargoG.visible = false; $('endc').classList.remove('on');
  respawn(W.spawn.x, W.spawn.z, W.spawn.yaw); G.safe = { ...W.spawn }; G.revT = 0; G.meadHint = false; reveal(car.p.x, car.p.z, 45);
}
const fmtT = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
function showEnd(ok, reason) {
  const el = $('endc'); el.classList.toggle('ok', ok); el.classList.toggle('ko', !ok);
  $('endT').textContent = ok ? 'Contrat rempli' : 'Contrat échoué';
  $('endP').textContent = ok ? `${C.need} chargements livrés au camp.` : reason + (C.done ? ` — ${C.done}/${C.need} livré${C.done > 1 ? 's' : ''}.` : '.');
  const R = C.reward || { total: 0, trips: 0, fuel: 0, time: 0 }, rec = G.rec || { best: 0, record: false };
  $('eG').textContent = '+' + fmtCr(R.total); $('eGd').textContent = ok ? `livraisons ${fmtCr(R.trips)} · carburant restant ${fmtCr(R.fuel)} · temps ${fmtCr(R.time)}${R.bonus > 1 ? ` · prime ×${R.bonus.toFixed(2).replace('.', ',').replace(/0$/, '')}` : ''}` : (R.total ? 'livraisons faites, payées à moitié' : 'rien de livré');
  $('eB').textContent = rec.record ? 'nouveau record' : rec.best ? fmtCr(rec.best) : '—'; $('eB').classList.toggle('rec', rec.record);
  $('eM').textContent = MOOD.name + (C.momentAuto ? ' (hasard)' : '');
  $('eT').textContent = fmtT(C.t); $('eD').textContent = Math.round(C.dist) + ' m'; $('eF').textContent = C.used.toFixed(1) + ' L'; $('eJ').textContent = C.jerTaken + ' / ' + (W.contract?.jer.length || 0); $('eQ').textContent = C.quality.length ? C.quality.map(q => Math.round(q) + ' %').join(' · ') : '—';
  el.classList.add('on'); $('eAgain').focus();
}
function onContract(ev) {
  for (const e of ev) {
    if (e.t === 'toast') toast(e.text, e.ms || 1800);
    else if (e.t === 'loaded') { cargoG.visible = true; burst(500, .25, .4, 'thud'); toast(`Chargé : ${W.contract.kg} kg sur la galerie. Pont limité à 2,6 t`, 3200); }
    else if (e.t === 'unloaded') { cargoG.visible = false; burst(500, .25, .4, 'thud'); if (C.state !== 'end') toast(`Livraison ${C.done}/${C.need} — retour au dépôt`, 2600); }
    else if (e.t === 'jerrican') { burst(1400, .2, .3); toast('+12 L de carburant', 1600); }
    else if (e.t === 'creak') { impact(2); burst(220, .6, .5); toast('Le pont craque : trop lourd !', 2000); }
    else if (e.t === 'break') { impact(6); burst(160, 1.2, .7, 'thud'); toast('Le pont cède !', 2200); }
    else if (e.t === 'end') { G.rec = recordContract(W.seed, C.reward, e.ok); refreshProfile(); cargoG.visible = false; clearTimeout(G.endTimer); G.endTimer = setTimeout(() => { if (C.state === 'end') showEnd(e.ok, e.reason); }, e.ok ? 600 : 1500); }
  }
}
$('eAgain').onclick = () => newContract();
$('eNew').onclick = () => newIsle(Math.floor(Math.random() * 90000) + 10000);
$('eGar').onclick = () => openGarage();
$('bGarage').onclick = () => { menu(false); openGarage(); };
$('bDaily').onclick = () => { menu(false); newIsle(dailySeed()); toast('Île du jour : la même pour tout le monde aujourd\'hui', 2600); };
// carte : met le jeu en pause tant qu'elle est ouverte
let mapOn = false;
function openMap(on) { mapOn = on; $('mapv').classList.toggle('on', on); if (on) $('mapX').focus(); }
$('bMap').onclick = () => openMap(true); $('mapX').onclick = () => openMap(false);
$('mapc').onclick = () => openMap(false);
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === 'm') openMap(!mapOn); if (k === 'escape' && mapOn) openMap(false); });
// objectif : nom, distance et flèche relative à la caméra
function updObjective() {
  const tg = contractTarget(), el = $('obj');
  el.classList.toggle('load', C.state === 'load'); el.classList.toggle('deliver', C.state === 'deliver');
  if (!tg) { $('objTxt').textContent = C.ok ? 'Contrat rempli' : 'Contrat'; $('objSub').textContent = ''; return; }
  const dx = tg.x - car.p.x, dz = tg.z - car.p.z, d = Math.hypot(dx, dz), cy = view.mode === 'iso' ? view.az : chase.yaw, fx = -Math.sin(cy), fz = -Math.cos(cy);
  $('objArr').style.transform = `rotate(${Math.atan2(dx * -fz + dz * fx, dx * fx + dz * fz)}rad)`;
  $('objTxt').textContent = `${tg.name} · ${d < 1000 ? Math.round(d) + ' m' : (d / 1000).toFixed(1) + ' km'}`;
  $('objSub').textContent = C.loadT > 0 ? (C.state === 'load' ? 'chargement…' : 'déchargement…') : C.state === 'load' ? `charger ${C.done + 1}/${C.need} · ${MOOD.name}` : `livrer ${C.done + 1}/${C.need} · ${MOOD.name}`;
}

// --- interface
$('ver').textContent = 'v' + VERSION; $('verMs').textContent = MILESTONE; $('verChip').textContent = 'v' + VERSION; $('msChip').textContent = MILESTONE;
// réglages mémorisés (vue, commandes) — facultatif : le jeu marche sans stockage
const saved = (() => { try { return JSON.parse(localStorage.getItem('oa-settings') || '{}'); } catch (e) { return {}; } })();
const startView = ['near', 'far', 'iso'].includes(saved.view) ? saved.view : 'near'; settings.ctl = saved.ctl === 'balade' ? 'balade' : 'pilote';
const save = () => { try { localStorage.setItem('oa-settings', JSON.stringify({ view: curView, ctl: settings.ctl, mom: momChoice })); } catch (e) {} };
// moment de la journée : « auto » (hasard, tiré de l'île et du n° de contrat) ou un moment choisi
let momChoice = ['auto', 'dawn', 'noon', 'golden', 'rain'].includes(saved.mom) ? saved.mom : 'auto';
const MOM_LABEL = { auto: 'Hasard', dawn: 'Aube', noon: 'Midi', golden: 'Golden hour', rain: 'Pluie' }, MOM_NEXT = { auto: 'dawn', dawn: 'noon', noon: 'golden', golden: 'rain', rain: 'auto' };
function pickMoment() {
  const id = momChoice === 'auto' ? momentFor(W.seed, G.cn) : momChoice; setMood(id); applyMood(); C.momentAuto = momChoice === 'auto'; C.bonus = MOOD.bonus * (C.momentAuto ? 1.1 : 1);
  $('momState').textContent = MOM_LABEL[momChoice] + (momChoice === 'auto' ? ' · ' + MOOD.name : '');
  document.querySelectorAll('#momPick button').forEach(b => b.setAttribute('aria-checked', b.dataset.m === momChoice));
}
// en cours de contrat, le nouveau moment ne s'applique qu'au suivant (sinon on choisirait la prime de pluie au soleil)
function setMoment(m) { momChoice = m; save(); if (C.t > 10 && C.state !== 'end') { $('momState').textContent = MOM_LABEL[m] + ' · au prochain contrat'; return false; } pickMoment(); return true; }
const HINTS = { pilote: 'Pouce gauche : volant · pouce droit : gaz / frein', balade: 'Pose un doigt et pousse vers où aller' };
// Trois vues : 3D proche, 3D large (plus haut et plus loin, toujours derrière), isométrique.
const VIEWS = { near: 'PRÈS', far: 'LOIN', iso: 'ISO' }, NEXT = { near: 'far', far: 'iso', iso: 'near' };
let curView = 'near';
function setView(m) {
  curView = m; view.mode = m === 'iso' ? 'iso' : 'chase'; view.far = m === 'far';
  document.body.classList.toggle('iso', m === 'iso'); applyViewMode();
  $('bView').textContent = VIEWS[m]; $('bView').setAttribute('aria-label', 'Vue ' + VIEWS[m].toLowerCase() + ' — toucher pour changer'); save();
}
function setCtl(m) {
  setControlMode(m); $('ctlState').textContent = m === 'balade' ? 'joystick' : 'volant + pédale'; $('bCtl').setAttribute('aria-checked', m === 'balade');
  $('hint').textContent = HINTS[m]; save();
}
initInput({ onFirstTouch: () => { $('hint').style.opacity = 0; }, onTap: (x, y) => pickAnchor(x, y) });
setView(startView); setCtl(settings.ctl);
$('bView').onclick = () => setView(NEXT[curView]);
$('bCtl').onclick = () => { setCtl(settings.ctl === 'pilote' ? 'balade' : 'pilote'); menu(false); };
$('bMoment').onclick = () => { const now = setMoment(MOM_NEXT[momChoice]); toast(now ? 'Moment : ' + MOOD.name + (momChoice === 'auto' ? ' (hasard)' : '') : MOM_LABEL[momChoice] + ' au prochain contrat', 1600); };
document.querySelectorAll('#momPick button').forEach(b => b.onclick = () => setMoment(b.dataset.m));
$('bGear').onclick = () => toggleGear();
const fwdSpd = () => { const f = new T.Vector3(0, 0, 1).applyQuaternion(car.q); return car.v.dot(f); };
function setLow(on) {
  if (on !== drive.low && Math.abs(fwdSpd()) > 3) { toast('Ralentis pour changer de gamme', 1200); return; }
  drive.low = on; $('bLow').classList.toggle('on', on); $('bLow').setAttribute('aria-pressed', on);
}
function setLock(on) { drive.lock = on; $('bLock').classList.toggle('on', on); $('bLock').setAttribute('aria-pressed', on); }
$('bLow').onclick = () => setLow(!drive.low); $('bLock').onclick = () => setLock(!drive.lock);
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === 'l') setLow(!drive.low); if (k === 'b') setLock(!drive.lock); });
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === 'v') $('bView').click(); if (k === 'c') $('bCtl').click(); });
$('bRotL').onclick = () => rotateView(-1); $('bRotR').onclick = () => rotateView(1);
$('bFix').onclick = () => {
  // couché sur terrain sûr : on redresse sur place ; dans l'eau, la boue, sur les planches, le pont ou coincé : retour au dernier point sûr
  $('bFix').classList.remove('pulse'); const h = sample(car.p.x, car.p.z), f = _f.set(0, 0, 1).applyQuaternion(car.q), up = _u.set(0, 1, 0).applyQuaternion(car.q).y;
  const risky = wl(car.p.x, car.p.z) - h > .6 || wheels.some(w => w.surf === 8 || w.surf === 7) || inGully(car.p.x, car.p.z, 1) || G.stuckN > 0 || up > .6;
  if (risky) respawn(G.safe.x, G.safe.z, G.safe.yaw); else respawn(car.p.x, car.p.z, Math.atan2(f.x, f.z));
  G.stuckN = 0; G.stuckT = 0;
};
$('bSnd').onclick = () => { const on = toggleSound(); $('bSnd').classList.toggle('on', on); $('bSnd').setAttribute('aria-checked', on); $('sndState').textContent = on ? 'activé' : 'coupé'; };
$('bNew').onclick = () => { menu(false); newIsle(Math.floor(Math.random() * 90000) + 10000); };
const perfBtn = () => { togglePerf(); $('bPerf').classList.toggle('on', perf.shown); $('bPerf').setAttribute('aria-checked', perf.shown); $('perfState').textContent = perf.shown ? 'affichées' : 'masquées'; };
$('bPerf').onclick = () => { perfBtn(); menu(false); };
$('bGrass').onclick = () => { G.grassOn = !G.grassOn; grass.visible = G.grassOn; if (G.grassOn) { resetGrass(); setGrassDensity(1); } $('grassState').textContent = G.grassOn ? 'auto' : 'coupée'; $('bGrass').setAttribute('aria-checked', G.grassOn); };
// menu ☰ : se ferme au choix, à un toucher ailleurs ou avec Échap
function menu(on) { $('menu').classList.toggle('on', on); $('bMenu').setAttribute('aria-expanded', on); $('bMenu').classList.toggle('on', on); }
$('bMenu').onclick = e => { e.stopPropagation(); menu(!$('menu').classList.contains('on')); };
addEventListener('pointerdown', e => { if ($('menu').classList.contains('on') && !e.target.closest('#menu,#bMenu')) menu(false); }, true);
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });

// --- treuil : visée (repères sur les ancrages à portée), puis enrouler / dérouler / décrocher
const WU = { aim: false, cands: [], sel: 0, candT: 0 };
const KIND_ART = { Pin: 'un pin', 'Chêne': 'un chêne', Palmier: 'un palmier', Rocher: 'un rocher', Souche: 'une souche' };
function winchPanel(m) { const el = $('winch'); el.classList.toggle('on', !!m); document.body.classList.toggle('wopen', !!m); if (m) el.dataset.m = m; $('bWinch').classList.toggle('on', !!m); $('bWinch').setAttribute('aria-pressed', !!m); }
function refreshCands(keep) {
  const prev = WU.cands[WU.sel]?.a; WU.cands = winchCandidates();
  const i = keep && prev ? WU.cands.findIndex(c => c.a === prev) : -1; WU.sel = i >= 0 ? i : 0;
}
function aimLabel() { const c = WU.cands[WU.sel]; $('wName').textContent = c ? c.a.kind : '—'; $('wInfo').textContent = c ? `${c.d.toFixed(0)} m${c.rear ? ' · arrière' : ''} · ${WU.sel + 1}/${WU.cands.length}` : 'hors de portée'; $('wHook').disabled = !c; }
function openWinch() {
  if (winch.on) { winchPanel('on'); return; }
  refreshCands(false);
  if (!WU.cands.length) { toast('Aucun ancrage à moins de 30 m devant', 2000); return; }
  WU.aim = true; winchPanel('aim'); aimLabel();
}
function closeWinch() { WU.aim = false; if (winch.on) winchDetach(); winchPanel(null); setReel(0); }
function setReel(m) { winch.mode = winch.mode === m ? 0 : m; $('wIn').classList.toggle('act', winch.mode > 0); $('wOut').classList.toggle('act', winch.mode < 0); }
function pickAnchor(x, y) {
  if (!WU.aim) return; let best = -1, bd = 80; const o = {};
  WU.cands.forEach((c, i) => { screenOf(c.a, o); const d = Math.hypot(o.x - x, o.y - y); if (o.front && d < bd) { bd = d; best = i; } });
  if (best >= 0) { WU.sel = best; aimLabel(); }
}
$('bWinch').onclick = () => { initAudio(); $('bWinch').classList.remove('pulse'); if ($('winch').classList.contains('on') && !winch.on) closeWinch(); else openWinch(); };
$('wPrev').onclick = () => { if (WU.cands.length) { WU.sel = (WU.sel + WU.cands.length - 1) % WU.cands.length; aimLabel(); } };
$('wNext').onclick = () => { if (WU.cands.length) { WU.sel = (WU.sel + 1) % WU.cands.length; aimLabel(); } };
$('wHook').onclick = () => {
  const c = WU.cands[WU.sel]; if (!c) return;
  winchAttach(c.a, c.rear); WU.aim = false; winchPanel('on'); setReel(1); burst(1200, .15, .25);
  toast('Câble sur ' + KIND_ART[c.a.kind] + (c.rear ? ' par l\'arrière — recule doucement' : ' — le treuil enroule'), 2200);
};
$('wIn').onclick = () => setReel(1); $('wOut').onclick = () => setReel(-1);
$('wX').onclick = () => { if (winch.on) burst(700, .12, .2); closeWinch(); };
addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (k === 't') $('bWinch').click(); if (k === 'enter' && WU.aim) $('wHook').click(); });
function updWinchUI(dt) {
  if (WU.aim) { WU.candT -= dt; if (WU.candT <= 0) { WU.candT = .4; refreshCands(true); aimLabel(); if (!WU.cands.length) { closeWinch(); toast('Plus d\'ancrage à portée', 1500); } } }
  const c = WU.aim && WU.cands[WU.sel];
  drawMarks(WU.aim ? WU.cands : null, WU.sel, uTime.value);
  if (winch.on) {
    const load = winch.Ts / 38000; drawCable(hookWorld(), winch.a, winch.L, load, false);
    $('wName').textContent = winch.anchor.kind; $('wInfo').textContent = `${winch.L.toFixed(0)} m · ${(winch.Ts / 1000).toFixed(0)} kN`; $('wBar').style.width = Math.min(100, load * 100) + '%';
    if (winch.mode === 0) { $('wIn').classList.remove('act'); $('wOut').classList.remove('act'); }
    updWinchAudio(winch.mode !== 0, Math.min(1, load));
  } else if (c) { const h = hookWorld(undefined, c.rear); _ga.set(c.a.x, c.a.y, c.a.z); drawCable(h, _ga, h.distanceTo(_ga) + 1.5, 0, true); updWinchAudio(false, 0); }
  else { drawCable(null); updWinchAudio(false, 0); }
}
const _ga = new T.Vector3();

// --- résolution dynamique : baisse si les images ralentissent, remonte quand c'est fluide
let dprT = 0;
function adaptDpr(dt) {
  dprT += dt; if (dprT < 2) return;
  const d = getDpr();
  if (perf.frameEma > 19 && d > 1.25) { setDpr(Math.max(1.25, d - .25)); dprT = 0; }
  else if (perf.frameEma < 13 && d < maxDpr && dprT > 6) { setDpr(Math.min(maxDpr, d + .25)); dprT = 0; }
}

// --- caméras
// 3D : derrière le véhicule, orbite au doigt, retour automatique, jamais sous le sol.
const chase = { yaw: 0, off: 0, pitch: .36, init: false, k: 1 };
const _ct = new T.Vector3();
function updateCamera(dt) {
  if (view.mode === 'iso') {
    view.az += (view.azT - view.az) * Math.min(1, dt * 7);
    _lead.set(car.v.x, 0, car.v.z).multiplyScalar(.55).add(car.p);
    tgt.lerp(_lead, 1 - Math.exp(-dt * 4));
    camera.position.set(tgt.x + Math.sin(view.az) * Math.cos(EL) * 150, tgt.y + Math.sin(EL) * 150, tgt.z + Math.cos(view.az) * Math.cos(EL) * 150);
    camera.lookAt(tgt); camera.updateMatrixWorld();
    viewDir.subVectors(camera.position, tgt).normalize();
    return;
  }
  _f.set(0, 0, 1).applyQuaternion(car.q);
  const behind = Math.atan2(_f.x, _f.z) + PI;
  chase.off += camIn.dyaw; chase.pitch = clamp(chase.pitch + camIn.dpitch, .06, 1.2); camIn.dyaw = camIn.dpitch = 0;
  const aimA = WU.aim && WU.cands[WU.sel]?.a;
  if (aimA && performance.now() - camIn.lastDrag > 1600) { const want = Math.atan2(car.p.x - aimA.x, car.p.z - aimA.z); chase.off += wrap(want - behind - chase.off) * Math.min(1, dt * 2.5); chase.pitch += (.55 - chase.pitch) * Math.min(1, dt * 2); }   // en visée : la caméra montre l'ancrage choisi
  else if (performance.now() - camIn.lastDrag > 1600) { chase.off = wrap(chase.off) * Math.exp(-dt * 1.4); chase.pitch += ((view.far ? .5 : .36) - chase.pitch) * Math.min(1, dt * .8); }
  if (!chase.init) { chase.yaw = behind; chase.init = true; }
  chase.yaw += wrap(behind + chase.off - chase.yaw) * Math.min(1, dt * 3);
  // vise un peu devant le 4x4 pour le placer dans le tiers bas ; recule davantage en portrait
  _ct.set(car.p.x + Math.sin(behind) * -2.2, car.p.y + 1.2, car.p.z + Math.cos(behind) * -2.2);
  if (aimA) _ct.lerp(_ga.set(aimA.x, aimA.y, aimA.z), .3);   // cadre le 4x4 et l'ancrage
  tgt.lerp(_ct, 1 - Math.exp(-dt * (aimA ? 4 : 10)));
  chase.k += ((view.far || aimA ? 1.75 : 1) - chase.k) * Math.min(1, dt * 3);   // transition douce entre proche et large
  const portrait = innerWidth < innerHeight, dist = (portrait ? 14 : 10.5) * chase.k / view.zoom3, cp = Math.cos(chase.pitch);
  cam3.position.set(tgt.x + Math.sin(chase.yaw) * cp * dist, tgt.y + Math.sin(chase.pitch) * dist, tgt.z + Math.cos(chase.yaw) * cp * dist);
  const floor = Math.max(sample(cam3.position.x, cam3.position.z), wl(cam3.position.x, cam3.position.z)) + 1.2;
  if (cam3.position.y < floor) cam3.position.y = floor;
  cam3.lookAt(tgt); cam3.updateMatrixWorld();
  viewDir.subVectors(cam3.position, tgt).normalize();
}

// --- boucle
let acc = 0, last = performance.now();
const _lead = new T.Vector3(), _u = new T.Vector3(), _f = new T.Vector3(), _r = new T.Vector3();
function frame(now) {
  requestAnimationFrame(frame);
  if (now - last < 14.5) return;   // plafond ~60 images/s : un écran 120 Hz ne fait pas tout calculer deux fois
  const rawMs = now - last, dt = Math.min(.05, rawMs / 1000); last = now; uTime.value += dt;
  let physMs = 0;
  if (mapOn) drawMap($('mapc'), { x: car.p.x, z: car.p.z, yaw: Math.atan2(2 * (car.q.x * car.q.z + car.q.w * car.q.y), 1 - 2 * (car.q.x * car.q.x + car.q.y * car.q.y)) }, contractTarget(), uTime.value);
  if (G.running && !mapOn) {
    keyInput();
    const dry = C.fuel <= 0 || C.state === 'end' ? 1 : 0;   // panne sèche ou contrat terminé : moteur coupé
    const spd = settings.ctl === 'pilote' ? controlPilot(dt, pad, G.stalled || dry) : control(dt, inp, view.mode === 'iso' ? view.az : chase.yaw, G.stalled || dry);
    const p0 = performance.now();
    acc += dt; let n = 0; while (acc >= PH && n < 14) { step(PH); acc -= PH; n++; } if (n >= 14) acc = 0;
    physMs = performance.now() - p0;
    // états de jeu : noyade, flanc, dernier point sûr
    const gh = sample(car.p.x, car.p.z), wlc = wl(car.p.x, car.p.z), depth = wlc - gh;
    if (!G.stalled) {
      if (depth > VEH.wade && car.p.y < wlc + .55) { G.drownT += dt; if (G.drownT > .4) { G.stalled = 2.6; G.drowned = true; toast('Moteur noyé — retour au rivage', 2400); impact(4); } } else G.drownT = 0;
      if (depth > .55 && depth <= VEH.wade && Math.random() < dt * .8) toast('Gué profond', 900);
    } else { G.stalled -= dt; if (G.stalled <= 0) respawn(G.safe.x, G.safe.z, G.safe.yaw); }
    if (phys.sub > .04 && G.prevSub <= .04 && car.v.length() > 2.5) {
      for (let i = 0; i < 46; i++) { const a = Math.random() * 2 * PI, s = 1 + Math.random() * 3; emit(car.p.x + Math.cos(a) * 1.4, wlc + .1, car.p.z + Math.sin(a) * 2, Math.cos(a) * s + car.v.x * .3, 3 + Math.random() * 3.5, Math.sin(a) * s + car.v.z * .3, .9, .35, .7, .93, .97, 1, .9, 9.8, .6); }
      burst(900, .5, .5); impact(3);
    }
    G.prevSub = phys.sub;
    _u.set(0, 1, 0).applyQuaternion(car.q); _f.set(0, 0, 1).applyQuaternion(car.q); _r.set(1, 0, 0).applyQuaternion(car.q);
    if (_u.y < .25 && car.v.length() < 1.2) { G.flipT += dt; if (G.flipT > 2.2 && !$('bFix').classList.contains('pulse')) { $('bFix').classList.add('pulse'); toast('Sur le flanc — touche redresser', 2200); } } else G.flipT = 0;
    G.safeT += dt; if (G.safeT > .5) { G.safeT = 0; if (gh - wlc > .35 && _u.y > .85 && wheels.every(w => w.contact && w.surf !== 8 && w.surf !== 7) && !inGully(car.p.x, car.p.z, 1)) G.safe = { x: car.p.x, z: car.p.z, yaw: Math.atan2(_f.x, _f.z) }; }
    // roues visibles, traces, particules
    let rough = 0, inWater = false;
    wheels.forEach((wh, i) => {
      const V = wheelViz[i], L = wh.contact ? REST - wh.x : REST; wh.vis = lerp(wh.vis, L, wh.contact ? 1 : Math.min(1, dt * 10));
      V.piv.position.set(wh.hp.x, wh.hp.y - wh.vis, wh.hp.z); V.piv.rotation.y = wh.front ? ctrl.steer : 0;
      V.spin.rotation.x += wh.omega * dt;
      if (!wh.contact) { wh.hasLast = false; return; }
      rough += Math.abs(wh.x - REST * .4);
      const wwl = wl(wh.cp.x, wh.cp.z), wet = wh.cp.y < wwl; if (wet) inWater = true;
      const soft = !wet && wh.surf >= 1 && wh.surf <= 4;
      if (soft) { if (!wh.hasLast) { wh.last.copy(wh.cp); wh.hasLast = true; } else if (wh.last.distanceTo(wh.cp) > .42) { addMark(wh.cp, wh.n, wh.wf, wh.surf >= 3 ? 1 : 0); wh.last.copy(wh.cp); } } else wh.hasLast = false;
      const a = Math.abs(wh.vf), sp = wh.slip, r = Math.random;
      if (wet && a > 1) { wh.em += a * dt * 5; while (wh.em >= 1) { wh.em--; emit(wh.cp.x, wwl + .05, wh.cp.z, -wh.wf.x * a * .25 + (r() - .5) * 1.5, 1.8 + r() * 2.6, -wh.wf.z * a * .25 + (r() - .5) * 1.5, .75, .22, .5, .92, .97, 1, .85, 9.8, .4); } }
      else if (!wet && wh.surf === 8) {        // mottes de boue projetées par le patinage
        const slipV = Math.abs(wh.omega * RAD - wh.vf);
        wh.em += (slipV * 9 + (a > 1.5 ? a * 1.5 : 0)) * dt;
        while (wh.em >= 1) { wh.em--; const sgn = Math.sign(wh.omega || 1), up = 1.8 + r() * 2.6, sp2 = (1 + r()) * Math.min(slipV, 6) * .55;
          emit(wh.cp.x + (r() - .5) * .3, wh.cp.y + .2, wh.cp.z + (r() - .5) * .3, -wh.wf.x * sgn * sp2 + (r() - .5) * 1.2, up, -wh.wf.z * sgn * sp2 + (r() - .5) * 1.2, .7 + r() * .4, .13 + r() * .08, .1, .26, .18, .11, .95, 9.8, .3); }
      }
      else if (!wet && MOOD.wet > 0) {        // sol mouillé : gerbes d'eau, pas de poussière
        if (a < 2) { wh.em = 0; return; }
        wh.em += a * dt * 2.2; while (wh.em >= 1) { wh.em--; emit(wh.cp.x + (r() - .5) * .3, wh.cp.y + .12, wh.cp.z + (r() - .5) * .3, -wh.wf.x * a * .2 + (r() - .5) * 1.2, 1 + r() * 1.8, -wh.wf.z * a * .2 + (r() - .5) * 1.2, .5, .13, .32, .78, .82, .86, .55, 9.8, .4); }
      }
      else if (!wet) {
        if ((wh.surf === 5 && sp < .2) || wh.surf === 7) { wh.em = 0; return; }
        const col = wh.surf <= 2 ? [.88, .79, .6] : (wh.surf === 5 || wh.surf === 6) ? [.62, .6, .57] : [.56, .48, .34];
        wh.em += ((a > 1.5 ? a * .5 : 0) + sp * ctrl.throttle * 30) * dt * (wh.surf === 3 ? .45 : 1);
        while (wh.em >= 1) { wh.em--; const back = -(ctrl.gear > 0 ? 1 : -1) * (1 + sp * 2); emit(wh.cp.x + (r() - .5) * .3, wh.cp.y + .15, wh.cp.z + (r() - .5) * .3, wh.wf.x * back * (1 + r()) + (r() - .5) * .8, .5 + r() * 1.2, wh.wf.z * back * (1 + r()) + (r() - .5) * .8, 1.1 + r() * .8, .5, 1.8 + sp, col[0], col[1], col[2], .38, -.25, 1.6); }
      }
    });
    // saleté : la boue colle quand on patine dedans, l'eau lave
    const inMud = wheels.filter(w => w.contact && w.surf === 8).length, slipAvg = wheels.reduce((s, w) => s + w.slip, 0) / 4;
    G.dirt = clamp(G.dirt + dt * inMud / 4 * (.015 + .1 * slipAvg) - dt * phys.sub * .5, 0, 1); dirtU.value = G.dirt;
    // bloqué : on accélère mais on n'avance plus → conseil gradué (gamme courte, puis treuil, puis point sûr)
    if (ctrl.throttle > .25 && Math.abs(spd) < .6 && !winch.on) G.stuckT += dt; else G.stuckT = Math.max(0, G.stuckT - dt * 2);
    if (G.stuckT > 3 && uTime.value - G.stuckHintT > 14) {
      G.stuckHintT = uTime.value; G.stuckN++;
      const cs = winchCandidates(1);
      if (inMud && !(drive.low && drive.lock) && G.stuckN === 1) toast('Enlisé : gamme courte L, blocage, et dose le gaz', 3200);
      else if (cs.length) { toast(`Coincé : treuil sur ${KIND_ART[cs[0].a.kind]} à ${cs[0].d.toFixed(0)} m`, 3200); $('bWinch').classList.add('pulse'); }
      else { toast('Coincé : touche redresser pour revenir au dernier point sûr', 3200); $('bFix').classList.add('pulse'); }
    }
    if (G.stuckT === 0) G.stuckN = 0;
    updWinchUI(dt);
    if (G.grassOn) {
      updateGrass(car.p);
      const sp = Math.hypot(car.v.x, car.v.z); if (sp > .6) { const dir = Math.atan2(car.v.z, car.v.x); for (const wh of wheels) if (wh.contact && wh.surf === 3) trampleGrass(wh.cp.x, wh.cp.z, dir); }   // l'herbe couchée garde la trace des roues
    }
    // ambiance sonore : mer proche, arbres autour, altitude
    G.ambT -= dt; if (G.ambT <= 0) { G.ambT = .5; let sea = 0, tr = 0;
      for (let a = 0; a < 8; a++) if (sample(car.p.x + Math.cos(a * .785) * 22, car.p.z + Math.sin(a * .785) * 22) < -.3) sea++;
      for (const k of ['pine', 'oak', 'palm']) for (const d of W.decor[k]) if (Math.abs(d.x - car.p.x) < 28 && Math.abs(d.z - car.p.z) < 28) tr++;
      G.amb = { surf: Math.min(1, sea / 4), birds: Math.min(1, tr / 14), wind: Math.min(1, Math.max(0, (car.p.y - 4) / 22)) }; }
    if (G.amb) updAmbience(dt, G.amb.wind, G.amb.surf, Math.min(1, G.amb.birds * MOOD.birds), MOOD.crickets * (1 - G.amb.surf), MOOD.rain);
    // densité d'herbe automatique : baisse si l'image dépasse ~21 ms pendant 3 s, remonte si tout va bien
    G.fpsAcc += rawMs / 1000; G.fpsN++; if (G.fpsAcc > 3) { const avg = G.fpsAcc / G.fpsN, d = getGrassDensity(); if (G.grassOn) { if (avg > 1 / 47 && d > .2) setGrassDensity(d * .5); else if (avg < 1 / 57 && d < 1) setGrassDensity(Math.min(1, d * 1.5)); } G.fpsAcc = 0; G.fpsN = 0; }
    onContract(contractTick(dt, { upY: _u.y, drowned: G.drowned })); G.drowned = false;
    updateContractView(C.state, C.loadT / 2.5, uTime.value, car.p);
    G.revT -= dt; if (G.revT <= 0) { G.revT = .3; reveal(car.p.x, car.p.z, 36);
      G.mead = meadowAt(car.p.x, car.p.z); if (G.mead > .6 && !G.meadHint) { G.meadHint = true; toast('Herbe haute : des pierres s\'y cachent, roule au pas', 3400); }
      for (const v of W.contract?.views || []) if (!v.seen && Math.hypot(car.p.x - v.x, car.p.z - v.z) < 8) { v.seen = true; reveal(v.x, v.z, 150); burst(900, .3, .3); toast('Point de vue : la carte se dévoile', 2400); } }
    updateMud(); updateBridge();
    waterFX(dt, wlc, depth, G.stalled);
    if (wheels.some(w => w.contact && w.surf === 7)) { G.plankD += Math.abs(spd) * dt; if (G.plankD > .95) { G.plankD = 0; burst(260, .07, .16); } }
    updBirds(dt);
    updParticles(dt);
    updAudio(spd, dt, rough, inWater, ctrl.throttle, engineRpm(), G.stalled || dry);
    carG.position.copy(car.p); carG.quaternion.copy(car.q);
    G.hudT -= dt;
    if (G.hudT <= 0) {
      G.hudT = .1; const cw = wheels.find(w => w.contact);
      updObjective();
      $('fuelL').textContent = Math.ceil(C.fuel); $('fuelBar').style.width = (C.fuel / VEH.tank * 100) + '%'; $('fuel').classList.toggle('low', C.fuel < 5);
      $('mass').hidden = !cargoG.visible; $('cargo').hidden = !cargoG.visible; $('cargo').textContent = '▣ ' + Math.round(C.cargo) + ' %'; $('cargo').classList.toggle('bad', C.cargo < 50); $('mass').textContent = ((2200 + (cargoG.visible ? W.contract.kg : 0)) / 1000).toFixed(2).replace('.', ',') + ' t';
      $('bGear').textContent = ctrl.gear > 0 ? 'D' : 'R'; $('bGear').classList.toggle('rev', ctrl.gear < 0);
      updateHud({ kmh: Math.round(Math.abs(spd) * 3.6), gear: (ctrl.gear > 0 ? 'D' : 'R') + (drive.low ? '·L' : '') + (drive.lock ? '·B' : ''), pitch: Math.asin(clamp(_f.y, -1, 1)) * 180 / PI, roll: Math.asin(clamp(-_r.y, -1, 1)) * 180 / PI,
        surface: inWater ? (depth > .55 ? 'Gué profond' : 'Gué') : cw ? (cw.surf === 3 && G.mead > .5 ? 'Herbe haute' : SURF[cw.surf]) : 'En l\'air' });
    }
    tickToast(dt);
  }
  updateCamera(dt);
  const cam = activeCam();
  cutU.value.set(car.p.x, car.p.y + .3, car.p.z).applyMatrix4(cam.matrixWorldInverse);
  sun.position.copy(tgt).addScaledVector(SUN, 90); sun.target.position.copy(tgt);
  water.position.set(Math.round(tgt.x / 2) * 2, 0, Math.round(tgt.z / 2) * 2);
  updateSky(cam, view.mode === 'iso'); updateRain(cam, G.grassOn ? getGrassDensity() : .5);
  renderer.render(scene, cam);
  perfSample(rawMs, physMs); perfTick(dt); if (G.running) adaptDpr(dt);
}

// --- démarrage
const m = location.hash.match(/^#ile-(\d{1,7})$/);
newIsle(m ? +m[1] : Math.floor(Math.random() * 90000) + 10000);
requestAnimationFrame(frame);
const go = $('go'); go.disabled = false; go.textContent = 'Démarrer';
go.onclick = () => { initAudio(); $('intro').remove(); G.running = true; $('hint').style.opacity = 1; setTimeout(() => $('hint').style.opacity = 0, 6000); };
document.addEventListener('visibilitychange', () => { suspend(document.hidden); last = performance.now(); });
// iOS : le son ne reprend qu'après un geste ; on le relance au premier toucher qui suit
addEventListener('pointerdown', () => { if (G.running) initAudio(); }, { passive: true });
window.__ready = true;
// Accès de débogage (console / tests navigateur).
window.__dbg = { setMoment, setGrassDensity, ROCK, S, G, C, W, MUD, drive, winch, WU, openMap, newContract, newIsle, setLow, setLock, car, wheels, inp, pad, ctrl, view, setView, setCtl, sample, wl, tgt, birds, flocks, perf, VERSION,
  setZoom: z => { view.zoom = z; frustum(); }, setRun: v => { G.running = v; }, togglePerf,
  get bridge() { return W.bridge; }, get ford() { return W.ford; }, get river() { return W.river; }, get spawn() { return W.spawn; } };
