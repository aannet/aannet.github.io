// Son procédural (Web Audio) : moteur 5 cylindres, grondement du sol, eau, chocs, goélands.
import { clamp, lerp } from '../util.js';

let AC = null, au = null, on = true;
export const sound = { get on() { return on; } };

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
  o1.start(); o2.start(); ns.start(); wo.start(); au = { master, o1, o2, lp, eg, rg, wg, buf, rpm: 850, wo, wgn };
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
