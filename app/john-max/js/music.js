import { audioOut } from './audio.js';

// Bande-son générée en WebAudio, dans l'esprit des beat'em up 16 bits (Streets of Rage), version sombre et « deep » :
// composition originale, aucun fichier. Séquenceur à la double-croche avec ordonnancement anticipé
// (setInterval 25 ms, notes calées sur l'horloge audio : pas de dérive, pas de saccade).
//  niveau 1 : batterie 4 temps, sous-basse, nappes graves à 4 voix (filtre balayé par un LFO, réverbe),
//             arpège discret en écho, lead FM grave 4 mesures sur 8.
//  niveau 2 (boss) : grille phrygienne, lead permanent, charleston plus serré, roulement en fin de cycle.
let STEP = 60 / 120 / 4; // réglé par stage (configure)
const mtof = (m) => 440 * 2 ** ((m - 69) / 12);

// grilles : [fondamentale MIDI, intervalles de l'accord]
// thème sombre : mineur naturel, accords à 4 voix avec 9e ; le boss passe en phrygien (bII) avec une dominante tendue
const PROG = {
  1: [[57, [0, 3, 7, 14]], [53, [0, 4, 7, 11]], [50, [0, 3, 7, 14]], [52, [0, 5, 7, 10]]], // Am(9) Fmaj7 Dm(9) E7sus4
  2: [[50, [0, 3, 7, 10]], [51, [0, 4, 7, 11]], [43, [0, 3, 7, 10]], [45, [0, 4, 7, 10]]], // Dm7 Ebmaj7 Gm7 A7
};
// basse : demi-tons depuis la fondamentale, null = silence (16 pas)
const BASS = [0, null, null, 0, null, null, 12, null, 0, null, null, 0, 7, null, 10, null]; // plus espacée, plus lourde
// leads : [pas, note MIDI, durée en pas] par mesure
const LEAD = {
  1: [ // phrases longues, une octave plus bas
    [[0, 64, 6], [6, 62, 2], [8, 60, 4], [12, 59, 4]],
    [[0, 57, 8], [8, 60, 4], [12, 64, 4]],
    [[0, 65, 6], [6, 64, 2], [8, 62, 6], [14, 60, 2]],
    [[0, 59, 8], [8, 62, 4], [12, 64, 4]],
  ],
  2: [
    [[0, 74, 2], [2, 77, 2], [4, 81, 4], [8, 79, 2], [10, 77, 2], [12, 76, 2], [14, 74, 2]],
    [[0, 75, 4], [4, 79, 2], [6, 82, 6], [12, 79, 4]],
    [[0, 79, 2], [2, 77, 2], [4, 74, 4], [8, 70, 2], [10, 74, 2], [12, 77, 4]],
    [[0, 81, 6], [6, 80, 2], [8, 76, 4], [12, 73, 4]],
  ],
};

// Pistes enregistrées (DavidKBD, Pink Bloom Synthwave Music Pack, CC-BY 4.0), lues en streaming par des <audio>
// branchés dans le graphe WebAudio (même master, même compresseur, ducking). Une piste de stage, une de boss,
// fondu enchaîné entre les deux. Pas de décodage complet en mémoire (≈50 Mo par piste en float).
const TRACKS = { pink: 'assets/music/pink-bloom.m4a', portal: 'assets/music/portal-to-underworld.m4a' };
const TRACK_VOL = 0.8;
class TrackPlayer {
  constructor(ctx, dest) {
    this.ctx = ctx; this.dest = dest; this.els = {};
  }
  el(name) {
    if (this.els[name]) return this.els[name];
    const a = new Audio(TRACKS[name]);
    a.loop = true; a.preload = 'auto'; a.crossOrigin = 'anonymous';
    const g = this.ctx.createGain(); g.gain.value = 0;
    this.ctx.createMediaElementSource(a).connect(g).connect(this.dest);
    return (this.els[name] = { a, g });
  }
  // fondu vers une piste (les autres s'éteignent)
  play(name, fade = 0.6) {
    const t = this.ctx.currentTime;
    for (const [k, e] of Object.entries(this.els)) if (k !== name) { e.g.gain.setTargetAtTime(0, t, fade / 3); setTimeout(() => e.g.gain.value < 0.02 && e.a.pause(), fade * 2000); }
    const e = this.el(name);
    e.a.play().catch(() => {});
    e.g.gain.setTargetAtTime(TRACK_VOL, t, fade / 3);
    this.cur = name;
  }
  pause(p) {
    const e = this.els[this.cur];
    if (!e) return;
    if (p) e.a.pause(); else e.a.play().catch(() => {});
  }
  stop(fade = 1.5) {
    const t = this.ctx.currentTime;
    for (const e of Object.values(this.els)) { e.g.gain.setTargetAtTime(0, t, fade / 3); setTimeout(() => e.a.pause(), fade * 1500); }
  }
}

class Music {
  constructor() {
    this.level = 1;
    this.on = false;
    this.enabled = true;
    this.timer = null;
    this.tr = 0; // transposition (demi-tons) du stage
  }

  // tonalité et tempo du stage (stages.js) : le métro est plus grave et plus lent
  configure({ transpose = 0, bpm = 120, track = null, boss = null }) {
    this.track = track; this.bossTrack = boss; // pistes enregistrées : remplacent le séquenceur
    this.tr = transpose;
    STEP = 60 / bpm / 4;
    if (this.echo) this.echo.delayTime.value = STEP * 3;
  }

  // k = niveau visé (0..1), d = durée avant de remonter (s)
  duck(k, d) {
    if (!this.duckG) return;
    const g = this.duckG.gain, t = this.ctx.currentTime;
    g.cancelScheduledValues(t);
    g.setTargetAtTime(k, t, 0.015);
    g.setTargetAtTime(1, t + d, 0.12);
  }

  init(ctxIn, destIn) { // ctxIn/destIn : rendu hors ligne (aperçu), sinon le contexte du jeu
    const { ctx, master } = ctxIn ? { ctx: ctxIn, master: destIn } : audioOut();
    if (!ctx || this.ctx) return !!ctx;
    this.ctx = ctx;
    this.out = ctx.createGain();
    this.out.gain.value = this.enabled ? 0.5 : 0;
    this.duckG = ctx.createGain(); // baisse brève sur les gros impacts (voir audio.js onDuck)
    this.out.connect(this.duckG).connect(master);
    // écho (croche pointée) pour l'arpège et le lead
    this.echo = ctx.createDelay(1);
    this.echo.delayTime.value = STEP * 3;
    const fb = ctx.createGain(); fb.gain.value = 0.32;
    const wet = ctx.createGain(); wet.gain.value = 0.3;
    this.echo.connect(fb).connect(this.echo);
    this.echo.connect(wet).connect(this.out);
    // réverbe : bruit qui décroît sur 3,2 s, en stéréo (profondeur des nappes et du lead)
    this.verb = ctx.createConvolver();
    const ir = ctx.createBuffer(2, ctx.sampleRate * 3.2, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const dd = ir.getChannelData(ch); for (let i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * (1 - i / dd.length) ** 2.6; }
    this.verb.buffer = ir;
    const vg = ctx.createGain(); vg.gain.value = 0.55;
    this.verb.connect(vg).connect(this.out);
    // nappes : un seul filtre passe-bas commun, balayé lentement par un LFO (mouvement « deep »)
    this.padBus = ctx.createBiquadFilter();
    this.padBus.type = 'lowpass'; this.padBus.frequency.value = 650; this.padBus.Q.value = 2;
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.frequency.value = 0.07; lg.gain.value = 420;
    lfo.connect(lg).connect(this.padBus.frequency); lfo.start();
    this.padBus.connect(this.out); this.padBus.connect(this.verb);
    const len = ctx.sampleRate * 0.5;
    this.noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return true;
  }

  start() {
    if (!this.init() || this.on) return;
    if (this.track) {
      this.tracks ??= new TrackPlayer(this.ctx, this.out);
      this.on = true;
      this.tracks.play(this.track);
      return;
    }
    this.on = true;
    this.step = 0;
    this.next = this.ctx.currentTime + 0.1;
    this.timer = setInterval(() => this.schedule(), 25);
  }

  pause(p) {
    if (!this.ctx) return;
    if (this.tracks) {
      if (this.stopped) return;
      this.on = !p; this.tracks.pause(p);
      this.out.gain.setTargetAtTime(p || !this.enabled ? 0 : 0.5, this.ctx.currentTime, 0.05);
      return;
    }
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
  setLevel(n) {
    if (this.tracks) { if (n === 2 && this.bossTrack) this.tracks.play(this.bossTrack, 1.2); return; }
    this.pendingLevel = n;
  }

  // fin de stage : accord final tenu, puis silence
  finish() {
    if (!this.ctx) return;
    if (this.tracks) { this.stopped = true; this.on = false; this.tracks.stop(); return; }
    clearInterval(this.timer);
    this.on = false;
    this.stopped = true;
    const t = this.ctx.currentTime + 0.05;
    for (const m of [45, 52, 57, 60, 64, 71]) this.pad(t, m, 4, 0.05);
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
    if (s % 4 === 2) this.hat(t, 0.07, true);
    else if (boss && s % 2 === 1) this.hat(t, 0.03);
    // basse
    const b = BASS[s];
    if (b !== null) this.bass(t, root - 24 + b);
    // nappes graves : l'accord complet tenu une mesure, avec un recouvrement sur la suivante
    if (s === 0) for (const i of iv) this.pad(t, root - 12 + i, STEP * 16 + 0.8, 0.034);
    // arpège en écho
    const tones = [...iv, iv[0] + 12];
    const k = [0, 1, 2, 3, 4, 3, 2, 1][s % 8];
    if (s % 2 === 0) this.arp(t, root + tones[k]); // arpège discret, à la croche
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
  // basse : sous-basse sinus + scie au filtre sombre, plus longue
  bass(t, m) {
    const c = this.ctx, f = c.createBiquadFilter(), g = c.createGain();
    f.type = 'lowpass'; f.Q.value = 4;
    f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(160, t + 0.25);
    this.env(g, t, 0.004, 0.26, 0.32);
    for (const [type, k] of [['sine', 1], ['sawtooth', 0.5]]) {
      const o = c.createOscillator(), og = c.createGain();
      o.type = type; o.frequency.value = mtof(m + this.tr); og.gain.value = k;
      o.connect(og).connect(f); o.start(t); o.stop(t + 0.4);
    }
    f.connect(g).connect(this.out);
  }

  pad(t, m, dur, peak) {
    const c = this.ctx, g = c.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.9);
    g.gain.setValueAtTime(peak, t + dur - 0.7);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    for (const dt of [-14, 0, 14]) {
      const o = c.createOscillator();
      o.type = 'sawtooth'; o.frequency.value = mtof(m + this.tr); o.detune.value = dt;
      o.connect(g); o.start(t); o.stop(t + dur + 0.05);
    }
    g.connect(this.padBus || this.out);
  }

  arp(t, m) {
    const c = this.ctx, o = c.createOscillator(), g = c.createGain();
    o.type = 'triangle'; o.frequency.value = mtof(m + this.tr);
    this.env(g, t, 0.003, 0.05, 0.16);
    o.connect(g);
    g.connect(this.out); g.connect(this.echo);
    o.start(t); o.stop(t + 0.14);
  }

  // lead FM (porteuse + modulateur ×2, indice qui retombe : attaque cuivrée, corps de cloche)
  lead(t, m, dur) {
    const c = this.ctx, car = c.createOscillator(), mod = c.createOscillator(), mg = c.createGain(), g = c.createGain();
    const fq = mtof(m + this.tr);
    car.type = 'triangle'; car.frequency.value = fq;
    mod.frequency.value = fq * 2;
    mg.gain.setValueAtTime(fq * 1.6, t); mg.gain.exponentialRampToValueAtTime(fq * 0.35, t + 0.3); // FM plus douce, plus sombre
    mod.connect(mg).connect(car.frequency);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.085, t + 0.01);
    g.gain.setValueAtTime(0.07, t + Math.max(0.02, dur - 0.05));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.08);
    car.connect(g);
    g.connect(this.out); g.connect(this.echo); g.connect(this.verb);
    car.start(t); mod.start(t); car.stop(t + dur + 0.1); mod.stop(t + dur + 0.1);
  }
}

export const music = new Music();
