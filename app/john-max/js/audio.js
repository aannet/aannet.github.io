// Effets sonores. Hybride : échantillons CC0 (Kenney) pour tout ce qui est physique (coups, chutes, bois, verre,
// métal), synthèse gardée pour l'énergie et l'interface (charge, smash, rame, télé). Une seule planche audio
// (assets/sfx/sfx.mp3, ~200 Ko) téléchargée au démarrage, décodée au premier toucher.
// Ce qui évite le côté « bip » : variantes tirées au hasard + hauteur et volume qui varient, stéréo selon la
// position à l'écran, réverb par lieu (sèche dans la rue, tunnel dans le métro), musique baissée sur les gros coups.
import { SFX_MAP } from './sfxmap.js';

let ctx = null, master = null, noise = null, shaper = null, muted = false;
let sprite = null, spriteBytes = null, bus = null, revSend = null, camX = 0, atX = null, atT = -1;
let space = 'street';
const lastPick = {};

// téléchargement lancé au chargement de la page, en parallèle du reste
export function preloadSfx(url) {
  spriteBytes = fetch(url).then((r) => r.arrayBuffer()).catch(() => null);
}
export function setSfxCam(x) { camX = x; }
export const sfxReady = () => !!sprite;
export function setSpace(s) { space = s; if (ctx) buildReverb(); }

// réponse impulsionnelle générée (bruit qui décroît) : pas de fichier, une par lieu
function buildReverb() {
  const metro = space === 'metro', dur = metro ? 1.6 : 0.45, n = Math.floor(ctx.sampleRate * dur);
  const ir = ctx.createBuffer(2, n, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const d = ir.getChannelData(c);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, metro ? 2.2 : 4);
  }
  revSend.conv.buffer = ir;
  revSend.gain.value = metro ? 0.32 : 0.12;
}

export function setMuted(m) {
  muted = m;
  if (master) master.gain.value = m ? 0 : 0.8;
}

// accès au contexte pour la musique (music.js), qui passe par le même master et le même compresseur
export const audioOut = () => ({ ctx, master, noise });

export function unlockAudio() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.8;
  const comp = ctx.createDynamicsCompressor();
  comp.threshold.value = -14;
  comp.ratio.value = 6;
  master.connect(comp).connect(ctx.destination);
  const len = ctx.sampleRate;
  noise = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  shaper = ctx.createWaveShaper();
  const curve = new Float32Array(256);
  for (let i = 0; i < 256; i++) { const x = (i / 128) - 1; curve[i] = Math.tanh(x * 3); }
  shaper.curve = curve;
  shaper.connect(master);
  bus = ctx.createGain(); bus.connect(master);
  const conv = ctx.createConvolver(), rg = ctx.createGain();
  conv.connect(rg).connect(master);
  revSend = { conv, gain: rg.gain, node: conv };
  bus.connect(conv);
  buildReverb();
  spriteBytes?.then((b) => b && ctx.decodeAudioData(b)).then((buf) => { if (buf) sprite = buf; }).catch(() => {});
}

// Joue une variante d'un échantillon de la planche (jamais deux fois de suite la même)
function play(name, { rate = 1, gain = 1, vary = 0.08, delay = 0, x = null } = {}) {
  if (!sprite) return;
  const list = SFX_MAP[name];
  let k = (Math.random() * list.length) | 0;
  if (list.length > 1 && k === lastPick[name]) k = (k + 1) % list.length;
  lastPick[name] = k;
  const [off, dur] = list[k], t = ctx.currentTime + delay;
  const src = ctx.createBufferSource(), g = ctx.createGain();
  src.buffer = sprite;
  src.playbackRate.value = rate * rnd(vary * 2);
  g.gain.value = gain * rnd(vary * 2);
  let out = g;
  const px = x ?? (atT === ctx.currentTime ? atX : null);
  if (px !== null && ctx.createStereoPanner) {
    const p = ctx.createStereoPanner();
    p.pan.value = Math.max(-0.8, Math.min(0.8, (px - camX) / 6));
    g.connect(p); out = p;
  }
  out.connect(bus);
  src.connect(g);
  src.start(t, off, dur);
}

// la musique s'efface une fraction de seconde pour laisser passer les gros impacts
let duckFn = null;
export function onDuck(fn) { duckFn = fn; }
const duck = (k, d) => duckFn?.(k, d);

const rnd = (a) => 1 + (Math.random() - 0.5) * a;

function noiseBurst(t, dur, freq, q, gain, type = 'bandpass', dest = master) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  src.playbackRate.value = rnd(0.3);
  const f = ctx.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.003);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f).connect(g).connect(dest);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.02);
  return f;
}

function thump(t, f0, f1, dur, gain, dest = master) {
  const o = ctx.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(gain, t + 0.004);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(dest);
  o.start(t);
  o.stop(t + dur + 0.02);
}

let chargeNodes = null;

export const sfx = {
  // Extinction de télé : souffle de neige qui se coupe + sifflement haut qui retombe + déclic
  // neige de télé : souffle large qui s'éteint
  static(dur = 1) {
    if (!ctx) return;
    const t = ctx.currentTime, src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = noise; src.loop = true; f.type = 'bandpass'; f.frequency.value = 2400; f.Q.value = 0.4;
    g.gain.setValueAtTime(0.09, t); g.gain.setValueAtTime(0.09, t + dur * 0.7); g.gain.linearRampToValueAtTime(0, t + dur);
    src.connect(f).connect(g).connect(master); src.start(t); src.stop(t + dur + 0.05);
  },
  tvOff() {
    if (!ctx) return;
    const t = ctx.currentTime;
    noiseBurst(t, 0.22, 3500, 0.6, 0.18, 'highpass');
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(9000, t); o.frequency.exponentialRampToValueAtTime(600, t + 0.3);
    g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.32);
    o.connect(g).connect(master); o.start(t); o.stop(t + 0.34);
    thump(t + 0.3, 180, 60, 0.06, 0.25);
  },
  // Montée d'énergie : grondement en dent de scie dont la fréquence monte pendant la charge
  chargeStart(full = 0.9) {
    if (!ctx) return;
    this.chargeStop();
    const t = ctx.currentTime;
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(70, t);
    o.frequency.exponentialRampToValueAtTime(240, t + full);
    f.type = 'lowpass';
    f.frequency.setValueAtTime(300, t);
    f.frequency.exponentialRampToValueAtTime(1800, t + full);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.1);
    o.connect(f).connect(g).connect(master);
    o.start(t);
    chargeNodes = { o, g };
  },
  chargeStop() {
    if (!ctx || !chargeNodes) return;
    const t = ctx.currentTime, { o, g } = chargeNodes;
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.linearRampToValueAtTime(0, t + 0.05);
    o.stop(t + 0.06);
    chargeNodes = null;
  },
  // Impact chargé : coup lourd + basse profonde + claquement
  // Position de la source pour les sons suivants du même instant : sfx.at(x).thud()
  at(x) { if (ctx) { atX = x; atT = ctx.currentTime; } return this; },
  charged(k = 1) {
    if (!ctx) return;
    const t = ctx.currentTime;
    play('punchH', { rate: 0.85, gain: 1 });
    play('body', { rate: 0.8, gain: 0.6 });
    thump(t, 120, 26, 0.45 + 0.3 * k, 0.8, shaper);
    noiseBurst(t, 0.3 + 0.2 * k, 420, 0.6, 0.45, 'lowpass', shaper);
    duck(0.45, 0.35);
  },
  punch(heavy = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    if (heavy) {
      play('punchH', { rate: 0.95, gain: 1 });
      play('soft', { rate: 0.8, gain: 0.45 });
      thump(t, 140, 45, 0.16, 0.45, shaper);
      duck(0.6, 0.22);
    } else {
      play('punchL', { rate: 1.08, gain: 0.8 });
      thump(t, 160, 70, 0.06, 0.18);
    }
  },
  bat() {
    if (!ctx) return;
    play('wood', { rate: 0.95, gain: 0.9 });
    play('punchH', { rate: 0.85, gain: 0.7 });
    duck(0.5, 0.25);
  },
  crack() {
    if (!ctx) return;
    play('wood', { rate: 1.25, gain: 1 });
    play('woodL', { rate: 1.4, gain: 0.6, delay: 0.03 });
  },
  whoosh(heavy = false) {
    if (!ctx) return;
    const t = ctx.currentTime;
    play('cloth', { rate: heavy ? 0.85 : 1.2, gain: heavy ? 0.55 : 0.35, vary: 0.12 });
    const f = noiseBurst(t, heavy ? 0.2 : 0.11, 500, 1.2, heavy ? 0.08 : 0.04); // souffle d'air léger par-dessus
    f.frequency.setValueAtTime(350, t);
    f.frequency.exponentialRampToValueAtTime(heavy ? 1500 : 2200, t + (heavy ? 0.18 : 0.1));
  },
  thud(v = 1) {
    if (!ctx) return;
    const t = ctx.currentTime, k = Math.min(1, v);
    play('body', { rate: 0.8, gain: 0.9 * k });
    thump(t, 80 * rnd(0.2), 32, 0.2, 0.4 * k, shaper);
  },
  hurt() {
    if (!ctx) return;
    play('punchH', { rate: 0.92, gain: 0.95 });
    play('soft', { rate: 0.7, gain: 0.5 });
    duck(0.5, 0.25);
  },
  box(v = 1) {
    if (!ctx) return;
    play('woodL', { rate: 1.1, gain: 0.6 * Math.min(1, v) });
  },
  // jauge pleine : montée douce (deux sinus en quinte), plus de fanfare arcade
  ready() {
    if (!ctx) return;
    const t = ctx.currentTime;
    for (const [f, d] of [[440, 0], [660, 0.06]]) {
      const o = ctx.createOscillator(), g = ctx.createGain(), s = t + d;
      o.type = 'sine'; o.frequency.setValueAtTime(f, s); o.frequency.exponentialRampToValueAtTime(f * 1.5, s + 0.25);
      g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.06, s + 0.04); g.gain.exponentialRampToValueAtTime(0.0001, s + 0.4);
      o.connect(g).connect(master); o.start(s); o.stop(s + 0.42);
    }
  },
  // refus (UP sans jauge) : bruit sourd et court, plus de buzzer
  denied() {
    if (!ctx) return;
    thump(ctx.currentTime, 110, 70, 0.09, 0.25);
    noiseBurst(ctx.currentTime, 0.06, 500, 1, 0.12, 'lowpass');
  },
  smash() {
    if (!ctx) return;
    const t = ctx.currentTime;
    play('punchH', { rate: 0.7, gain: 1 });
    play('body', { rate: 0.6, gain: 0.8 });
    thump(t, 70, 18, 1.0, 0.9, shaper);
    noiseBurst(t, 0.8, 240, 0.5, 0.7, 'lowpass', shaper);
    noiseBurst(t + 0.03, 0.25, 3200, 0.8, 0.35, 'highpass'); // crépitement électrique
    duck(0.25, 0.6);
  },
  // Annonce d'une attaque ennemie : l'ennemi arme son coup (froissement grave + souffle qui monte), ni bip ni déclic
  warn() {
    if (!ctx) return;
    const t = ctx.currentTime;
    play('cloth', { rate: 0.75, gain: 0.5, vary: 0.06 });
    const f = noiseBurst(t, 0.16, 300, 1.4, 0.07, 'bandpass');
    f.frequency.setValueAtTime(260, t);
    f.frequency.exponentialRampToValueAtTime(900, t + 0.15);
  },
  // rame de métro qui passe : grondement grave qui enfle et retombe, crissement métallique
  train() {
    if (!ctx) return;
    const t = ctx.currentTime;
    const n = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    n.buffer = noise; n.loop = true;
    f.type = 'lowpass'; f.frequency.value = 260;
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.9, t + 0.55); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.7);
    n.connect(f).connect(g).connect(master); n.start(t); n.stop(t + 1.8);
    const s = ctx.createBufferSource(), sf = ctx.createBiquadFilter(), sg = ctx.createGain();
    s.buffer = noise; s.loop = true;
    sf.type = 'bandpass'; sf.frequency.value = 3200; sf.Q.value = 18;
    sg.gain.setValueAtTime(0.0001, t + 0.3); sg.gain.exponentialRampToValueAtTime(0.25, t + 0.7); sg.gain.exponentialRampToValueAtTime(0.0001, t + 1.4);
    s.connect(sf).connect(sg).connect(master); s.start(t + 0.3); s.stop(t + 1.5);
  },
  metal() {
    if (!ctx) return;
    play('metal', { rate: 1.05, gain: 0.75 });
    play('punchL', { rate: 0.95, gain: 0.5 });
  },
  sign() {
    if (!ctx) return;
    play('plate', { gain: 0.85 });
    play('punchH', { rate: 0.9, gain: 0.55 });
    duck(0.55, 0.25);
  },
  wood() {
    if (!ctx) return;
    play('wood', { gain: 0.9 });
  },
  glass() {
    if (!ctx) return;
    play('glass', { gain: 0.9 });
    play('glassM', { rate: 1.25, gain: 0.45, delay: 0.06 });
  },
  clang() {
    if (!ctx) return;
    play('tin', { gain: 0.8 });
  },
  // ramassage : on empoigne l'objet (tissu + petit choc), pas de lame qu'on dégaine
  pickup() {
    if (!ctx) return;
    play('cloth', { rate: 1.1, gain: 0.45 });
    play('woodL', { rate: 1.5, gain: 0.3, delay: 0.04 });
  },
};
