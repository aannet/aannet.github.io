import { VERSION, HERO, MELEE, THROWN } from './config.js';

// HUD DOM : tout le texte est posé en textContent.
export class HUD {
  constructor(root) {
    this.$ = (id) => root.querySelector('#' + id);
    this.hp = this.$('hpfill'); this.hpTxt = this.$('hptxt'); this.ammo = this.$('ammo'); this.res = this.$('reserve'); this.wname = this.$('wname'); this.wBtn = this.$('btnWeapon');
    this.obj = this.$('objective'); this.ban = this.$('banner'); this.toastEl = this.$('toast');
    this.vig = this.$('vignette'); this.dbg = this.$('debug'); this.hm = this.$('hitmark');
    this.boss = this.$('boss'); this.bossArrow = this.$('bossArrow'); this._bv = null; this.bossFill = this.$('bossfill'); this.noise = this.$('noise'); this.noiseFill = this.$('noisefill'); this.lureBtn = this.$('btnLure'); this.pauseBtn = this.$('btnPause'); this.meleeBtn = this.$('btnMelee');
    this.badge = this.$('coverBadge'); this.slideBtn = this.$('btnSlide'); this.reloadBtn = this.$('btnReload'); this.count = this.$('count');
    this.$('ver').textContent = 'v' + VERSION;
    this.fps = 60; this.frames = 0; this.fpsT = 0; this.vigA = 0; this.toastT = 0; this.dbgT = 0;
  }
  objective(t) { this.obj.textContent = t; }
  banner(t) { this.ban.textContent = t; this.ban.classList.remove('show'); void this.ban.offsetWidth; this.ban.classList.add('show'); }
  toast(t) { this.toastEl.textContent = t; this.toastEl.classList.add('show'); this.toastT = 1.8; }
  hurt(n) { this.vigA = Math.min(0.85, this.vigA + n / 40); }
  hitMarker(kill) { this.hm.classList.remove('on', 'kill'); void this.hm.offsetWidth; this.hm.classList.add('on'); if (kill) this.hm.classList.add('kill'); }
  tickFps(dt) {
    this.frames++; this.fpsT += dt;
    if (this.fpsT >= 0.5) { this.fps = this.frames / this.fpsT; this.frames = 0; this.fpsT = 0; }
  }
  // Écritures DOM seulement quand la valeur change (chaque écriture peut forcer un recalcul de mise en page)
  _txt(el, v) { if (el._v !== v) { el._v = v; el.textContent = v; } }
  _cls(el, c, on) { const k = '_c' + c; if (el[k] !== on) { el[k] = on; el.classList.toggle(c, on); } }
  _sty(el, p, v) { const k = '_s' + p; if (el[k] !== v) { el[k] = v; el.style[p] = v; } }
  update(g) {
    const h = g.hero; const dt = 1 / Math.max(30, this.fps);
    this._sty(this.hp, 'transform', `scaleX(${Math.max(0, h.hp / HERO.hp).toFixed(3)})`); // composité, sans mise en page
    this._cls(this.hp, 'low', h.hp < 35);
    this._txt(this.hpTxt, String(Math.ceil(h.hp)));
    this._txt(this.ammo, h.reloading > 0 ? '…' : String(h.ammo));
    this._txt(this.res, String(h.reserve));
    this._cls(this.ammo, 'empty', h.ammo === 0);
    const st = h.dead ? '' : h.hidden ? 'À couvert' : Math.abs(h.lean) > 0.3 ? 'Penché' : '';
    this._txt(this.badge, st); this._cls(this.badge, 'show', !!st);
    // boutons gardés sous le pouce pendant l'action (grisés) : un second appui ne tombe pas sur le stick de visée
    this._cls(this.slideBtn, 'show', g.state === 'play' && !h.dead); this._cls(this.slideBtn, 'busy', !!h.slide);
    this._cls(this.reloadBtn, 'show', h.ammo < h.W.mag && h.reserve > 0 && !h.dead); this._cls(this.reloadBtn, 'busy', h.reloading > 0);
    this._txt(this.wname, h.W.name);
    const other = h.weapon === 'pistol' ? 'shotgun' : 'pistol', canSwitch = g.state === 'play' && !h.dead && h.inv[other].owned;
    this._cls(this.wBtn, 'show', canSwitch);
    if (canSwitch) this._txt(this.wBtn, other === 'shotgun' ? 'Canon scié' : 'Pistolet');
    let boss = null, bd = 18; // Colosse éveillé à moins de 18 m : barre de vie en haut de l'écran
    for (const e of g.enemies) if (!e.dead && e.C?.noRagdoll && e.state !== 'dormant') { const d = Math.hypot(e.pos.x - h.pos.x, e.pos.z - h.pos.z); if (d < bd) { bd = d; boss = e; } }
    this._cls(this.boss, 'show', !!boss); if (boss) this._sty(this.bossFill, 'transform', `scaleX(${Math.max(0, boss.hp / (boss.hp0 || boss.C.hp)).toFixed(3)})`);
    // hors champ : flèche rouge au bord de l'écran, dans la direction du Colosse (D-42)
    let off = false;
    if (boss && g.camera) {
      const v = (this._bv ||= boss.pos.clone()).copy(boss.pos); v.y += 1.6; v.project(g.camera);
      const behind = v.z > 1; let x = v.x, y = v.y; if (behind) { x = -x; y = -y; }
      off = behind || Math.abs(x) > 0.92 || Math.abs(y) > 0.92;
      if (off) {
        const m = Math.max(Math.abs(x), Math.abs(y)) || 1, k = 0.86 / m, W = innerWidth / 2, H = innerHeight / 2;
        const px = W + x * k * W, py = H - y * k * H, a = Math.atan2(x, y);
        this._sty(this.bossArrow, 'transform', `translate(${(px - 13) | 0}px,${(py - 13) | 0}px) rotate(${a.toFixed(2)}rad)`);
      }
    }
    this._cls(this.bossArrow, 'show', off);
    const nz = g.horde ? g.horde.meter : 0; // jauge de bruit : pleine, la horde envoie des coureurs
    this._cls(this.noise, 'show', nz > 0.04 && !h.dead); this._cls(this.noise, 'hot', nz > 0.7);
    this._sty(this.noiseFill, 'transform', `scaleX(${nz.toFixed(2)})`);
    const playing = g.state === 'play' && !h.dead, lureOk = playing && (h.held || h.lures > 0);
    this._cls(this.lureBtn, 'show', lureOk); if (lureOk) this._txt(this.lureBtn, h.held ? `Lancer ${THROWN[h.held].name.toLowerCase()}` : h.lures > 1 ? `Pétard ×${h.lures}` : 'Pétard');
    this._cls(this.pauseBtn, 'show', g.state === 'play');
    this._cls(this.meleeBtn, 'show', playing); if (playing) this._txt(this.meleeBtn, h.meleeW ? `${MELEE[h.meleeW.kind].name} ${h.meleeW.dur}` : 'Frapper');
    let alive = 0; for (const e of g.enemies) if (!e.dead && e.encounter?.started) alive++;
    this._txt(this.count, alive ? `${alive} hostile${alive > 1 ? 's' : ''}` : '');
    this.vigA = Math.max(0, this.vigA - dt * 0.9);
    const low = h.hp < 35 && !h.dead ? 0.25 + 0.12 * Math.sin(performance.now() / 180) : 0;
    this._sty(this.vig, 'opacity', Math.max(this.vigA, low).toFixed(2));
    if (this.toastT > 0) { this.toastT -= dt; if (this.toastT <= 0) this.toastEl.classList.remove('show'); }
    this.dbgT -= dt;
    if (this.dbgT <= 0) {
      const s = g.stats();
      this._txt(this.dbg, `${Math.round(this.fps)} fps · phys ${s.physMs.toFixed(1)} ms · ${s.bodies} corps`);
      this.dbgT = 0.5;
    }
  }
  showEnd(won, g) {
    const el = this.$('end');
    this.$('endTitle').textContent = won ? (g.def?.endText || 'Tu as quitté la rue') : 'Tu es tombé';
    this.$('btnNext').style.display = won && g.hasNext ? '' : 'none';
    const h = g.hero; const acc = h.shots ? Math.round((h.hits / h.shots) * 100) : 0;
    const t = Math.round(g.time); const mm = Math.floor(t / 60), ss = String(t % 60).padStart(2, '0');
    this.$('endStats').textContent = `${g.kills} éliminés · précision ${acc} % · ${mm}:${ss} · ${g.D.label.toLowerCase()}`;
    el.classList.add('show');
  }
  hideEnd() { this.$('end').classList.remove('show'); this.vigA = 0; }
}
