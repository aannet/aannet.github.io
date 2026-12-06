// Son procédural (Web Audio) : moteur 5 cylindres, grondement du sol, eau, chocs, goélands.
import { clamp, lerp } from '../util.js';

let AC = null, au = null, on = true;

export function initAudio() {
  if (AC) { try { AC.resume(); } catch (e) {} return; }
  try { AC = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const master = AC.createGain(); master.gain.value = .55; master.connect(AC.destination);
  const o1 = AC.createOscillator(), o2 = AC.createOscillator(); o1.type = 'sawtooth'; o2.type = 'square';
  const g1 = AC.createGain(), g2 = AC.createGain(); g1.gain.value = .5; g2.gain.value = .3;
  const lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 3; lp.frequency.value = 300;
  const eg = AC.createGain(); eg.gain.value = 0;
  o1.connect(g1).connect(lp); o2.connect(g2).connect(lp); lp.connect(eg).connect(master);
  const buf = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const ns = AC.createBufferSource(); ns.buffer = buf; ns.loop = true;
  const bp = AC.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 170; bp.Q.value = .7; const rg = AC.createGain(); rg.gain.value = 0;
  const hp = AC.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1400; const wg = AC.createGain(); wg.gain.value = 0;
  ns.connect(bp).connect(rg).connect(master); ns.connect(hp).connect(wg).connect(master);
  // moteur électrique du treuil : sifflement qui baisse quand il force
  const wo = AC.createOscillator(); wo.type = 'sawtooth'; wo.frequency.value = 180; const wf = AC.createBiquadFilter(); wf.type = 'bandpass'; wf.frequency.value = 900; wf.Q.value = 2; const wgn = AC.createGain(); wgn.gain.value = 0;
  wo.connect(wf).connect(wgn).connect(master);
  // ambiance : vent (souffle filtré qui varie), ressac (grondement grave par vagues)
  const ns2 = AC.createBufferSource(); ns2.buffer = buf; ns2.loop = true; ns2.playbackRate.value = .9;
  const vf = AC.createBiquadFilter(); vf.type = 'bandpass'; vf.frequency.value = 520; vf.Q.value = .6; const vg = AC.createGain(); vg.gain.value = 0;
  const sfF = AC.createBiquadFilter(); sfF.type = 'lowpass'; sfF.frequency.value = 420; const sg = AC.createGain(); sg.gain.value = 0;
  ns2.connect(vf).connect(vg).connect(master); ns2.connect(sfF).connect(sg).connect(master);
  // pluie : bruit clair et continu
  const ns3 = AC.createBufferSource(); ns3.buffer = buf; ns3.loop = true; ns3.playbackRate.value = 1.13;
  const rnH = AC.createBiquadFilter(); rnH.type = 'highpass'; rnH.frequency.value = 900; const rnL = AC.createBiquadFilter(); rnL.type = 'lowpass'; rnL.frequency.value = 7000; const rng = AC.createGain(); rng.gain.value = 0;
  ns3.connect(rnH).connect(rnL).connect(rng).connect(master);
  o1.start(); o2.start(); ns.start(); wo.start(); ns2.start(); ns3.start(); au = { master, o1, o2, lp, eg, rg, wg, buf, rpm: 850, wo, wgn, vf, vg, sg, rng, birdT: 1 };
}
export function toggleSound() {
  on = !on; initAudio();
  if (au) au.master.gain.setTargetAtTime(on ? .55 : 0, AC.currentTime, .05);
  return on;
}
export function suspend(hidden) { if (!AC) return; hidden ? AC.suspend() : AC.resume(); }

export function burst(freq, dur, vol, type) {
  if (!au || !on) return; const t = AC.currentTime;
  if (type === 'thud') { const o = AC.createOscillator(), g = AC.createGain(); o.frequency.setValueAtTime(95, t); o.frequency.exponentialRampToValueAtTime(38, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g).connect(au.master); o.start(t); o.stop(t + dur + .05); }
  const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = au.buf; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = .9;
  g.gain.setValueAtTime(vol * .8, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(f).connect(g).connect(au.master); s.start(t, Math.random()); s.stop(t + dur + .05);
}

// rpm : régime moteur réel (déduit de la vitesse des roues et de la gamme), fourni par la physique.
export function updAudio(spd, dt, rough, inWater, throttle, rpm, stalled) {
  if (!au) return; const t = AC.currentTime, a = Math.abs(spd);
  const target = stalled ? 0 : rpm;
  au.rpm = lerp(au.rpm, target, Math.min(1, dt * (target > au.rpm ? 5 : 3)));
  const f = Math.max(20, au.rpm / 60 * 2.5);
  au.o1.frequency.setTargetAtTime(f, t, .03); au.o2.frequency.setTargetAtTime(f * .5, t, .03);
  au.lp.frequency.setTargetAtTime(180 + au.rpm * .22 + throttle * 700, t, .05);
  au.eg.gain.setTargetAtTime(stalled ? 0 : .06 + throttle * .09, t, .08);
  au.rg.gain.setTargetAtTime(Math.min(.5, a * .018 * (.5 + rough)), t, .1);
  au.wg.gain.setTargetAtTime(inWater ? Math.min(.35, a * .05 + .02) : 0, t, .1);
}

let vibT = 0;
export function impact(s) {
  const now = performance.now(); if (now - vibT < 160) return; vibT = now;
  const k = clamp(s / 6, 0, 1); burst(140, .12 + k * .18, .15 + k * .5, 'thud');
  try { navigator.vibrate && navigator.vibrate(Math.round(12 + k * 60)); } catch (e) {}
}

export function gull(delay, vol) {
  if (!au || !on || vol <= 0) return; const t = AC.currentTime + delay, o = AC.createOscillator(), g = AC.createGain(), f = AC.createBiquadFilter();
  o.type = 'triangle'; f.type = 'bandpass'; f.frequency.value = 1600; f.Q.value = 1.1; const p = lerp(.85, 1.15, Math.random());
  o.frequency.setValueAtTime(1300 * p, t); o.frequency.linearRampToValueAtTime(1750 * p, t + .06); o.frequency.exponentialRampToValueAtTime(950 * p, t + .32);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.13 * vol, t + .03); g.gain.exponentialRampToValueAtTime(.001, t + .36);
  o.connect(f).connect(g).connect(au.master); o.start(t); o.stop(t + .4);
}

// Treuil : actif = enroule ou déroule ; charge 0..1 (effort / calage).
export function updWinchAudio(active, load) {
  if (!au) return; const t = AC.currentTime;
  au.wgn.gain.setTargetAtTime(active ? .05 + load * .04 : 0, t, .06);
  au.wo.frequency.setTargetAtTime(230 - load * 110, t, .08);
}

// Ambiance selon le lieu : wind 0..1 (altitude, dégagement), surf 0..1 (proximité de la mer), birds 0..1 (arbres autour).
export function updAmbience(dt, wind, surf, birds, crickets = 0, rain = 0) {
  if (!au || !on) return; const t = AC.currentTime;
  au.rng.gain.setTargetAtTime(rain * (.055 + .015 * Math.sin(t * .4)), t, .6);
  const gust = .55 + .45 * Math.sin(t * .23) * Math.sin(t * .071 + 1.3);
  au.vg.gain.setTargetAtTime(.012 + wind * .05 * gust, t, .4); au.vf.frequency.setTargetAtTime(380 + 420 * gust * (.5 + wind * .5), t, .5);
  const wave = Math.pow(.5 + .5 * Math.sin(t * 2 * Math.PI / 6.5), 2.2);
  au.sg.gain.setTargetAtTime(surf * (.025 + .09 * wave), t, .25);
  // oiseaux : petites trilles aléatoires
  au.birdT -= dt;
  if (au.birdT <= 0) { au.birdT = .6 + Math.random() * (5 - birds * 3.8); if (birds > .08 && Math.random() < birds + .1) chirp(t, birds); }
  // grillons (golden hour) : trains d'impulsions aiguës
  au.crT = (au.crT ?? 0) - dt;
  if (crickets > .05 && au.crT <= 0) { au.crT = .5 + Math.random() * 1.6; cricket(t, crickets); }
}
function cricket(t, k) {
  const f = 4200 + Math.random() * 900, o = AC.createOscillator(), g = AC.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.value = 0; o.connect(g).connect(au.master);
  const n = 3 + (Math.random() * 3 | 0);
  for (let i = 0; i < n; i++) { const ti = t + i * .055; g.gain.setValueAtTime(0, ti); g.gain.linearRampToValueAtTime(.006 * k, ti + .008); g.gain.linearRampToValueAtTime(0, ti + .035); }
  o.start(t); o.stop(t + n * .055 + .05);
}
function chirp(t, birds) {
  const n = 2 + (Math.random() * 4 | 0), f0 = 2300 + Math.random() * 1800, g = AC.createGain(); g.connect(au.master); g.gain.value = 0;
  const o = AC.createOscillator(); o.type = 'sine'; o.connect(g);
  for (let i = 0; i < n; i++) { const ti = t + i * .11; o.frequency.setValueAtTime(f0, ti); o.frequency.exponentialRampToValueAtTime(f0 * (1.25 + Math.random() * .3), ti + .07); g.gain.setValueAtTime(0, ti); g.gain.linearRampToValueAtTime(.018 + birds * .02, ti + .015); g.gain.linearRampToValueAtTime(0, ti + .09); }
  o.start(t); o.stop(t + n * .11 + .1);
}
