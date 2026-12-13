// Son : échantillons (v0.37.0, D-52, pack « Horror SFX Free » choisi par Alec, dossier sfx/) et sons procéduraux en repli.
// Chaque événement essaie d'abord un échantillon (play) ; s'il manque ou n'est pas encore décodé, le son procédural joue.
// Bus : effets, voix des zombies (6 au plus), ambiance, interface ; compresseur sur le master.
export const SFX = {
  zombie: ['zombie_1', 'zombie_2', 'zombie_3'], attack: ['growl_1'], leaper: ['growl_2'], horde: ['groan_robotic'], roar: ['roar'],
  step_walk: ['step_walk_1', 'step_walk_2', 'step_walk_3', 'step_walk_4'], step_run: ['step_run_1', 'step_run_2', 'step_run_3', 'step_run_4'],
  reload: ['reload'], injured: ['injured'], twang: ['twang'], stinger: ['stinger'], gate: ['gate_moan'], amb_street: ['amb_street'],
};
const MAXVOICE = 6, AUDIBLE = 40;
export class Audio {
  constructor() { this.ctx = null; this.vol = 0.6; this.volSfx = 1; this.volAmb = 1; this.buf = {}; this.last = {}; this.recent = {}; this.voices = 0; this.ear = { x: 0, z: 0 }; this.amb = null; }
  _ensure() {
    if (this.ctx) return this.ctx;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.comp = this.ctx.createDynamicsCompressor(); this.comp.threshold.value = -14; this.comp.ratio.value = 4; this.comp.connect(this.ctx.destination);
      this.master = this.ctx.createGain(); this.master.gain.value = this.vol; this.master.connect(this.comp);
      this.bus = {}; for (const [k, v] of [['sfx', this.volSfx], ['voice', 0.9 * this.volSfx], ['amb', 0.32 * this.volAmb], ['ui', 0.7]]) { const g = this.ctx.createGain(); g.gain.value = v; g.connect(this.master); this.bus[k] = g; }
      const len = this.ctx.sampleRate;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch { this.ctx = null; }
    return this.ctx;
  }
  unlock() { const c = this._ensure(); c?.resume?.(); }
  // chargement des échantillons (contexte créé suspendu si besoin : le décodage n'attend pas le premier geste)
  async load(base = 'sfx/', suffix = '') {
    const c = this._ensure(); if (!c) return 0; let n = 0;
    const names = [...new Set(Object.values(SFX).flat())];
    await Promise.all(names.map(async (nm) => {
      try { const r = await fetch(`${base}${nm}.mp3${suffix}`); if (!r.ok) return; this.buf[nm] = await c.decodeAudioData(await r.arrayBuffer()); n++; } catch { /* repli procédural */ }
    }));
    return n;
  }
  // joue un échantillon : variante sans répétition immédiate, hauteur ± 6 %, position (x, z) → pan et atténuation ; false si absent
  play(key, { vol = 1, pan = 0, x, z, rate = 1, bus = 'sfx', jitter = 0.06, gap = 0.04, loop = false } = {}) {
    const c = this.ctx, list = SFX[key]; if (!c || !list || c.state === 'closed') return false;
    const avail = list.filter((nm) => this.buf[nm]); if (!avail.length) return false;
    const now = c.currentTime; if (!loop && now - (this.recent[key] || -1) < gap) return true; this.recent[key] = now;
    if (x !== undefined) { const dx = x - this.ear.x, dz = z - this.ear.z, d = Math.hypot(dx, dz); if (d > AUDIBLE) return true; vol *= 1 / (1 + d / 7); pan = Math.max(-1, Math.min(1, -dx / 10)); }
    if (bus === 'voice') { if (this.voices >= MAXVOICE) return true; this.voices++; }
    let i = (Math.random() * avail.length) | 0; if (avail.length > 1 && avail[i] === this.last[key]) i = (i + 1) % avail.length; this.last[key] = avail[i];
    const s = c.createBufferSource(); s.buffer = this.buf[avail[i]]; s.loop = loop; s.playbackRate.value = rate * (1 + (Math.random() * 2 - 1) * jitter);
    const g = c.createGain(); g.gain.value = vol; this._lastGain = g; const p = c.createStereoPanner ? c.createStereoPanner() : null;
    s.connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(this.bus[bus]); } else g.connect(this.bus[bus]);
    if (bus === 'voice') s.onended = () => { this.voices--; };
    s.start(); return s;
  }
  at(x, z) { this.ear.x = x; this.ear.z = z; } // oreille : le héros
  ambient(key) { // boucle d'ambiance, fondu de 2 s ; null : coupe
    const c = this.ctx; if (!c) return;
    if (this.amb) { const { s, g } = this.amb; g.gain.setTargetAtTime(0, c.currentTime, 0.4); s.stop(c.currentTime + 2); this.amb = null; }
    if (!key) return;
    const s = this.play(key, { bus: 'amb', loop: true, jitter: 0, vol: 0 }); if (!s || s === true) return;
    this.amb = { s, g: this._lastGain }; this._lastGain.gain.setTargetAtTime(1, c.currentTime, 0.7);
  }
  duck(on) { this._ducked = on; if (this.bus) this.bus.amb.gain.setTargetAtTime(on ? 0 : 0.32 * this.volAmb, this.ctx.currentTime, 0.15); } // pause : ambiance coupée
  setVolumes(sfx, amb) { // réglages (Options) : effets = bus effets et voix, ambiance = bus ambiance
    this.volSfx = sfx; this.volAmb = amb; if (!this.bus) return; const t = this.ctx.currentTime;
    this.bus.sfx.gain.setTargetAtTime(sfx, t, 0.05); this.bus.voice.gain.setTargetAtTime(0.9 * sfx, t, 0.05); if (!this._ducked) this.bus.amb.gain.setTargetAtTime(0.32 * amb, t, 0.05);
  }
  _noise(dur, freq, q, gain, type = 'lowpass', pan = 0) {
    const c = this.ctx; if (!c) return;
    const s = c.createBufferSource(); s.buffer = this.noise; s.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); const t = c.currentTime;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    const p = c.createStereoPanner ? c.createStereoPanner() : null;
    s.connect(f).connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(this.bus.sfx); } else g.connect(this.bus.sfx);
    s.start(t, Math.random() * 0.5, dur + 0.05);
  }
  _tone(f0, f1, dur, gain, type = 'sine') {
    const c = this.ctx; if (!c) return;
    const o = c.createOscillator(); o.type = type; const g = c.createGain(); const t = c.currentTime;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.bus.sfx); o.start(t); o.stop(t + dur + 0.02);
  }
  shot() { this._noise(0.16, 2600, 0.7, 0.9); this._tone(180, 60, 0.12, 0.5, 'triangle'); }
  shotgun() { this._noise(0.42, 1100, 0.55, 1.25); this._tone(120, 38, 0.22, 0.85, 'triangle'); setTimeout(() => this._noise(0.08, 3000, 0.9, 0.18, 'bandpass'), 260); }
  enemyShot(pan) { this._noise(0.2, 1500, 0.8, 0.45, 'lowpass', pan); }
  impact() { this._noise(0.07, 3200, 0.9, 0.4, 'bandpass'); }
  flesh() { this._noise(0.12, 520, 1.1, 0.55); this._tone(120, 60, 0.08, 0.3, 'sine'); }
  rifle() { this._noise(0.1, 3200, 0.75, 0.6); this._tone(150, 70, 0.07, 0.35, 'square'); }
  rocket() { this._noise(0.9, 900, 0.4, 0.7); this._tone(220, 60, 0.6, 0.4, 'sawtooth'); }
  explosion() { this._noise(1.3, 380, 0.5, 1.2); this._tone(90, 28, 0.9, 0.9); }
  click() { this._tone(1200, 900, 0.04, 0.15, 'square'); }
  reload() { if (this.play('reload', { vol: 0.8 })) return; this._reloadP(); }
  _reloadP() { this._tone(700, 500, 0.06, 0.12, 'square'); setTimeout(() => this._tone(900, 1300, 0.05, 0.12, 'square'), 600); }
  pickup() { this._tone(520, 1040, 0.15, 0.25, 'triangle'); }
  // caméra derrière le héros, regard vers +Z : la droite de l'écran est −X. Source à gauche du héros (x plus grand) : panoramique négatif.
  panOf(x, heroX) { return Math.max(-1, Math.min(1, (heroX - x) / 10)); }
  glass() { this._noise(0.25, 5200, 2.2, 0.5, 'highpass'); setTimeout(() => this._noise(0.12, 7000, 3, 0.25, 'highpass'), 60); }
  hiss() { this._noise(1.6, 3800, 0.4, 0.4, 'bandpass'); }
  swoosh() { this._noise(0.14, 900, 1.6, 0.25, 'bandpass'); }
  thud() { this._noise(0.1, 300, 1, 0.6); this._tone(90, 50, 0.08, 0.4, 'sine'); }
  snap() { this._noise(0.09, 1800, 2.5, 0.7, 'bandpass'); this._tone(240, 80, 0.07, 0.3, 'square'); } // arme de fortune qui casse
  pop() { this._noise(0.05, 2400 + Math.random() * 1600, 1.4, 0.35, 'bandpass'); } // crépitement du pétard
  // cri du Hurleur : deux scies désaccordées qui montent puis s'étranglent, souffle par-dessus
  scream(pan = 0) {
    const c = this.ctx; if (!c) return; const t = c.currentTime;
    for (const [f, d] of [[340, 1], [355, 1.02]]) {
      const o = c.createOscillator(); o.type = 'sawtooth'; const g = c.createGain(), lp = c.createBiquadFilter(); lp.type = 'bandpass'; lp.frequency.value = 1400; lp.Q.value = 0.8;
      o.frequency.setValueAtTime(f * 0.7, t); o.frequency.linearRampToValueAtTime(f * 1.6 * d, t + 0.5); o.frequency.linearRampToValueAtTime(f * 1.2, t + 1.8);
      g.gain.setValueAtTime(0.001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.15); g.gain.setValueAtTime(0.22, t + 1.4); g.gain.exponentialRampToValueAtTime(0.001, t + 2);
      const p = c.createStereoPanner ? c.createStereoPanner() : null; o.connect(lp).connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(this.bus.sfx); } else g.connect(this.bus.sfx);
      o.start(t); o.stop(t + 2.05);
    }
    this._noise(1.6, 2200, 0.6, 0.25, 'bandpass', pan);
  }
  // appel de la horde : hurlements lointains (bruit filtré bas, long)
  howl() { if (this.play('horde', { vol: 0.9, jitter: 0.03 })) return; this._howlP(); }
  _howlP() { this._noise(1.8, 420, 2.5, 0.5, 'bandpass'); setTimeout(() => this._noise(1.4, 620, 3, 0.35, 'bandpass'), 450); }
  hurt() { this._tone(160, 90, 0.18, 0.35, 'sawtooth'); }
  groan(pan = 0, vol = 0.18) { if (this.play('zombie', { vol: Math.min(1, vol * 4), pan, bus: 'voice' })) return; this._groanP(pan, vol); }
  _groanP(pan, vol) {
    const c = this.ctx; if (!c) return;
    const o = c.createOscillator(); o.type = 'sawtooth'; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 3;
    const g = c.createGain(); const t = c.currentTime; const d = 0.7 + Math.random() * 0.6; const b = 75 + Math.random() * 40;
    o.frequency.setValueAtTime(b, t); o.frequency.linearRampToValueAtTime(b * 0.7, t + d);
    g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(vol, t + 0.15); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    const p = c.createStereoPanner ? c.createStereoPanner() : null;
    o.connect(f).connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(this.bus.sfx); } else g.connect(this.bus.sfx);
    o.start(t); o.stop(t + d + 0.05);
  }
}
