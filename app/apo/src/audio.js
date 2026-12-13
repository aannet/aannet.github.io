// Sons procéduraux WebAudio : aucun fichier à charger.
export class Audio {
  constructor() { this.ctx = null; this.vol = 0.6; }
  unlock() {
    if (this.ctx) { this.ctx.resume?.(); return; }
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.master = this.ctx.createGain(); this.master.gain.value = this.vol; this.master.connect(this.ctx.destination);
      const len = this.ctx.sampleRate;
      this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noise.getChannelData(0); for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    } catch { this.ctx = null; }
  }
  _noise(dur, freq, q, gain, type = 'lowpass', pan = 0) {
    const c = this.ctx; if (!c) return;
    const s = c.createBufferSource(); s.buffer = this.noise; s.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = c.createGain(); const t = c.currentTime;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    const p = c.createStereoPanner ? c.createStereoPanner() : null;
    s.connect(f).connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(this.master); } else g.connect(this.master);
    s.start(t, Math.random() * 0.5, dur + 0.05);
  }
  _tone(f0, f1, dur, gain, type = 'sine') {
    const c = this.ctx; if (!c) return;
    const o = c.createOscillator(); o.type = type; const g = c.createGain(); const t = c.currentTime;
    o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this.master); o.start(t); o.stop(t + dur + 0.02);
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
  reload() { this._tone(700, 500, 0.06, 0.12, 'square'); setTimeout(() => this._tone(900, 1300, 0.05, 0.12, 'square'), 600); }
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
      const p = c.createStereoPanner ? c.createStereoPanner() : null; o.connect(lp).connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(this.master); } else g.connect(this.master);
      o.start(t); o.stop(t + 2.05);
    }
    this._noise(1.6, 2200, 0.6, 0.25, 'bandpass', pan);
  }
  // appel de la horde : hurlements lointains (bruit filtré bas, long)
  howl() { this._noise(1.8, 420, 2.5, 0.5, 'bandpass'); setTimeout(() => this._noise(1.4, 620, 3, 0.35, 'bandpass'), 450); }
  hurt() { this._tone(160, 90, 0.18, 0.35, 'sawtooth'); }
  groan(pan = 0, vol = 0.18) {
    const c = this.ctx; if (!c) return;
    const o = c.createOscillator(); o.type = 'sawtooth'; const f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 3;
    const g = c.createGain(); const t = c.currentTime; const d = 0.7 + Math.random() * 0.6; const b = 75 + Math.random() * 40;
    o.frequency.setValueAtTime(b, t); o.frequency.linearRampToValueAtTime(b * 0.7, t + d);
    g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(vol, t + 0.15); g.gain.exponentialRampToValueAtTime(0.001, t + d);
    const p = c.createStereoPanner ? c.createStereoPanner() : null;
    o.connect(f).connect(g); if (p) { p.pan.value = pan; g.connect(p).connect(this.master); } else g.connect(this.master);
    o.start(t); o.stop(t + d + 0.05);
  }
}
