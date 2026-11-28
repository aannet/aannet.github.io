import { audioOut } from './audio.js';

// Bande-son générée en WebAudio, dans l'esprit des beat'em up 16 bits (house + synthé FM façon Streets of Rage) :
// composition originale, aucun fichier. Séquenceur à la double-croche avec ordonnancement anticipé
// (setInterval 25 ms, notes calées sur l'horloge audio : pas de dérive, pas de saccade).
//  niveau 1 : batterie 4 temps, basse funky, nappes, arpège en écho ; un lead tous les 4 mesures.
//  niveau 2 (boss) : autre grille, lead permanent, charleston à la double, roulement en fin de cycle.
const BPM = 128, STEP = 60 / BPM / 4;
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);

// grilles : [fondamentale MIDI, intervalles de l'accord]
const PROG = {
  1: [[57, [0, 3, 7, 10]], [53, [0, 4, 7, 11]], [55, [0, 4, 7, 14]], [52, [0, 3, 7, 10]]], // Am7 Fmaj7 Gadd9 Em7
  2: [[50, [0, 3, 7, 10]], [46, [0, 4, 7, 11]], [48, [0, 4, 7, 14]], [45, [0, 4, 7, 10]]], // Dm7 Bbmaj7 Cadd9 A7
};
// basse : demi-tons depuis la fondamentale, null = silence (16 pas)
const BASS = [0, null, 12, 0, null, 0, 7, null, 0, null, 12, null, 10, 7, null, 5];
// leads : [pas, note MIDI, durée en pas] par mesure
const LEAD = {
  1: [
    [[0, 76, 3], [3, 74, 1], [4, 72, 2], [6, 74, 2], [8, 76, 4], [12, 79, 2], [14, 81, 2]],
    [[0, 81, 4], [4, 79, 2], [6, 76, 2], [8, 72, 6]],
    [[0, 71, 2], [2, 74, 2], [4, 79, 4], [8, 77, 2], [10, 76, 2], [12, 74, 4]],
    [[0, 76, 6], [6, 79, 2], [8, 83, 4], [12, 81, 2], [14, 79, 2]],
  ],
  2: [
    [[0, 74, 2], [2, 77, 2], [4, 81, 4], [8, 79, 2], [10, 77, 2], [12, 76, 2], [14, 77, 2]],
    [[0, 74, 4], [4, 77, 2], [6, 82, 6], [12, 81, 4]],
    [[0, 79, 2], [2, 76, 2], [4, 72, 4], [8, 74, 2], [10, 76, 2], [12, 79, 4]],
    [[0, 81, 6], [6, 80, 2], [8, 76, 4], [12, 73, 4]],
  ],
};

class Music {
  constructor() {
    this.level = 1;
    this.on = false;
    this.enabled = true;
    this.timer = null;
  }

  init(ctxIn, destIn) { // ctxIn/destIn : rendu hors ligne (aperçu), sinon le contexte du jeu
    const { ctx, master } = ctxIn ? { ctx: ctxIn, master: destIn } : audioOut();
    if (!ctx || this.ctx) return !!ctx;
    this.ctx = ctx;
    this.out = ctx.createGain();
    this.out.gain.value = this.enabled ? 0.5 : 0;
    this.out.connect(master);
    // écho (croche pointée) pour l'arpège et le lead
    this.echo = ctx.createDelay(1);
    this.echo.delayTime.value = STEP * 3;
    const fb = ctx.createGain(); fb.gain.value = 0.32;
    const wet = ctx.createGain(); wet.gain.value = 0.3;
    this.echo.connect(fb).connect(this.echo);
    this.echo.connect(wet).connect(this.out);
    const len = ctx.sampleRate * 0.5;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  start() {
    if (!this.init() || this.on) return;
    this.on = true;
    this.step = 0;
    this.next = this.ctx.currentTime + 0.1;
    this.timer = setInterval(() => this.schedule(), 25);
  }

  pause(p) {
    if (!this.ctx) return;
    if (p && this.on) { clearInterval(this.timer); this.on = false; this.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.05); }
    else if (!p && !this.on && !this.stopped) {
      this.on = true;
      this.next = this.ctx.currentTime + 0.08;
      this.out.gain.setTargetAtTime(this.enabled ? 0.5 : 0, this.ctx.currentTime, 0.1);
      this.timer = setInterval(() => this.schedule(), 25);
    }
  }

  setEnabled(on) {
    this.enabled = on;
    if (this.out) this.out.gain.setTargetAtTime(on ? 0.5 : 0, this.ctx.currentTime, 0.1);
  }

  // change de section au début de la mesure suivante
  setLevel(n) { this.pendingLevel = n; }

  // fin de stage : accord final tenu, puis silence
  finish() {
    if (!this.ctx) return;
    clearInterval(this.timer);
    this.on = false;
    this.stopped = true;
    const t = this.ctx.currentTime + 0.05;
    for (const m of [57, 64, 69, 72, 76]) this.pad(t, m, 2.6, 0.06);
    this.kick(t);
    this.crash(t);
  }

  schedule() {
    const ahead = this.ctx.currentTime + 0.12;
    while (this.next < ahead) {
      this.play(this.step, this.next);
      this.next += STEP;
      this.step++;
    }
  }

  play(step, t) {
    const s = step % 16;
    // changement de section à la mesure suivante ; la grille repart de son 1er accord
    if (s === 0 && this.pendingLevel) { this.level = this.pendingLevel; this.pendingLevel = 0; this.step0 = step; this.crash(t); }
    const bar = Math.floor((step - (this.step0 || 0)) / 16);
    const L = this.level, [root, iv] = PROG[L][bar % 4];
    const boss = L === 2, end = bar % 4 === 3 && s >= 12;
    // batterie
    if (s % 4 === 0) this.kick(t);
    if (boss && end && s % 2 === 1) this.kick(t);
    if (s === 4 || s === 12) this.snare(t);
    if (end && boss) this.snare(t, 0.5);
    if (s % 4 === 2) this.hat(t, 0.11, true);
    else if (boss || s % 2 === 1) this.hat(t, 0.045);
    // basse
    const b = BASS[s];
    if (b !== null) this.bass(t, root - 24 + b);
    // nappes : l'accord tenu une mesure
    if (s === 0) for (const i of iv.slice(0, 3)) this.pad(t, root + i, STEP * 16, 0.028);
    // arpège en écho
    const tones = [...iv, iv[0] + 12];
    const k = [0, 1, 2, 3, 4, 3, 2, 1][s % 8];
    if (!boss || s % 2 === 0) this.arp(t, root + 12 + tones[k]);
    // lead : en permanence sur le boss, sinon une phrase de 4 mesures toutes les 8
    if (boss || bar % 8 >= 4) for (const [ls, m, len] of LEAD[L][bar % 4]) if (ls === s) this.lead(t, m, len * STEP);
  }

  // ---- instruments
  env(g, t, a, peak, dec) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + dec);
  }

  kick(t) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.frequency.setValueAtTime(150, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    this.env(g, t, 0.002, 0.7, 0.24);
    o.connect(g).connect(this.out);
    o.start(t); o.stop(t + 0.3);
  }

  noiseHit(t, type, freq, q, peak, dec) {
    const c = this.ctx, n = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    n.buffer = this.noise;
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    this.env(g, t, 0.001, peak, dec);
    n.connect(f).connect(g).connect(this.out);
    n.start(t, Math.random() * 0.3); n.stop(t + dec + 0.05);
  }

  snare(t, k = 1) {
    this.noiseHit(t, 'bandpass', 1900, 0.8, 0.32 * k, 0.16);
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(160, t + 0.08);
    this.env(g, t, 0.001, 0.18 * k, 0.09);
    o.connect(g).connect(this.out); o.start(t); o.stop(t + 0.12);
  }

  hat(t, peak, open = false) { this.noiseHit(t, 'highpass', 8000, 0.5, peak, open ? 0.12 : 0.035); }
  crash(t) { this.noiseHit(t, 'highpass', 5000, 0.3, 0.12, 1.2); }

  // basse « slap » : carré + scie, filtre qui claque
  bass(t, m) {
    const c = this.ctx, f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'lowpass'; f.Q.value = 6;
    f.frequency.setValueAtTime(2200, t); f.frequency.exponentialRampToValueAtTime(260, t + 0.14);
    this.env(g, t, 0.003, 0.22, 0.17);
    for (const type of ['square', 'sawtooth']) {
      const o = c.createOscillator();
      o.type = type; o.frequency.value = mtof(m); o.detune.value = type === 'square' ? -6 : 6;
      o.connect(f); o.start(t); o.stop(t + 0.22);
    }
    f.connect(g).connect(this.out);
  }

  pad(t, m, dur, peak) {
    const c = this.ctx, f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'lowpass'; f.frequency.value = 1300;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.25);
    g.gain.setValueAtTime(peak, t + dur - 0.2);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    for (const dt of [-9, 9]) {
      const o = c.createOscillator();
      o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = dt;
      o.connect(f); o.start(t); o.stop(t + dur + 0.05);
    }
    f.connect(g).connect(this.out);
  }

  arp(t, m) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'square'; o.frequency.value = mtof(m);
    this.env(g, t, 0.002, 0.045, 0.1);
    o.connect(g);
    g.connect(this.out); g.connect(this.echo);
    o.start(t); o.stop(t + 0.14);
  }

  // lead FM (porteuse + modulateur ×2, indice qui retombe : attaque cuivrée, corps de cloche)
  lead(t, m, dur) {
    const c = this.ctx, car = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain();
    const fq = mtof(m);
    car.type = 'triangle'; car.frequency.value = fq;
    mod.frequency.value = fq * 2;
    mg.gain.setValueAtTime(fq * 3, t); mg.gain.exponentialRampToValueAtTime(fq * 0.6, t + 0.2);
    mod.connect(mg).connect(car.frequency);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.085, t + 0.01);
    g.gain.setValueAtTime(0.07, t + Math.max(0.02, dur - 0.05));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    car.connect(g);
    g.connect(this.out); g.connect(this.echo);
    car.start(t); mod.start(t); car.stop(t + dur + 0.1); mod.stop(t + dur + 0.1);
  }
}

export const music = new Music();
