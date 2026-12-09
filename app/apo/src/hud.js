import { VERSION, HERO } from './config.js';

// HUD DOM : tout le texte est posé en textContent.
export class HUD {
  constructor(root) {
    this.$ = (id) => root.querySelector('#' + id);
    this.hp = this.$('hpfill'); this.hpTxt = this.$('hptxt'); this.ammo = this.$('ammo'); this.res = this.$('reserve'); this.wname = this.$('wname'); this.wBtn = this.$('btnWeapon');
    this.obj = this.$('objective'); this.ban = this.$('banner'); this.toastEl = this.$('toast');
    this.vig = this.$('vignette'); this.dbg = this.$('debug'); this.hm = this.$('hitmark');
    this.badge = this.$('coverBadge'); this.slideBtn = this.$('btnSlide'); this.reloadBtn = this.$('btnReload'); this.count = this.$('count');
    this.$('ver').textContent = 'v' + VERSION;
    this.fps = 60; this.frames = 0; this.fpsT = 0; this.vigA = 0; this.toastT = 0; this.banT = 0; this.dbgT = 0;
    this.onRestart = null;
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
  update(g) {
    const h = g.hero; const dt = 1 / Math.max(30, this.fps);
    this.hp.style.width = (h.hp / HERO.hp) * 100 + '%';
    this.hp.classList.toggle('low', h.hp < 35);
    this.hpTxt.textContent = Math.ceil(h.hp);
    this.ammo.textContent = h.reloading > 0 ? '…' : String(h.ammo);
    this.res.textContent = String(h.reserve);
    this.ammo.classList.toggle('empty', h.ammo === 0);
    const st = h.dead ? '' : h.hidden ? 'À couvert' : Math.abs(h.lean) > 0.3 ? 'Penché' : '';
    if (this.badge.textContent !== st) { this.badge.textContent = st; this.badge.classList.toggle('show', !!st); }
    this.slideBtn.classList.toggle('show', g.state === 'play' && !h.dead && !h.slide);
    this.reloadBtn.classList.toggle('show', h.ammo < h.W.mag && h.reserve > 0 && h.reloading <= 0 && !h.dead);
    if (this.wname.textContent !== h.W.name) this.wname.textContent = h.W.name;
    const other = h.weapon === 'pistol' ? 'shotgun' : 'pistol', canSwitch = g.state === 'play' && !h.dead && h.inv[other].owned;
    this.wBtn.classList.toggle('show', canSwitch);
    if (canSwitch && this.wBtn.dataset.w !== other) { this.wBtn.dataset.w = other; this.wBtn.textContent = other === 'shotgun' ? 'Canon scié' : 'Pistolet'; }
    const alive = g.enemies.filter((e) => !e.dead && e.encounter?.started).length;
    this.count.textContent = alive ? `${alive} hostile${alive > 1 ? 's' : ''}` : '';
    this.vigA = Math.max(0, this.vigA - dt * 0.9);
    const low = h.hp < 35 && !h.dead ? 0.25 + 0.12 * Math.sin(performance.now() / 180) : 0;
    this.vig.style.opacity = Math.max(this.vigA, low).toFixed(3);
    if (this.toastT > 0) { this.toastT -= dt; if (this.toastT <= 0) this.toastEl.classList.remove('show'); }
    this.dbgT -= dt;
    if (this.dbgT <= 0) {
      const s = g.stats();
      this.dbg.textContent = `${Math.round(this.fps)} fps · phys ${s.physMs.toFixed(1)} ms · ${s.bodies} corps`;
      this.dbgT = 0.5;
    }
  }
  showEnd(won, g) {
    const el = this.$('end');
    this.$('endTitle').textContent = won ? 'Tu as quitté la rue' : 'Tu es tombé';
    const h = g.hero; const acc = h.shots ? Math.round((h.hits / h.shots) * 100) : 0;
    const t = Math.round(g.time); const mm = Math.floor(t / 60), ss = String(t % 60).padStart(2, '0');
    this.$('endStats').textContent = `${g.kills} éliminés · précision ${acc} % · ${mm}:${ss}`;
    el.classList.add('show');
  }
  hideEnd() { this.$('end').classList.remove('show'); this.vigA = 0; }
}
