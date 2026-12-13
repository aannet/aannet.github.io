import { VERSION, HERO, MELEE, THROWN, WEAPON_ORDER } from './config.js';
import { iconSprite } from './icons.js';

// HUD DOM : tout le texte est posé en textContent.
export class HUD {
  constructor(root) {
    document.body.insertAdjacentHTML('afterbegin', iconSprite());
    this.$ = (id) => root.querySelector('#' + id);
    this.ui = this.$('ui') || root;
    this.hp = this.$('hpfill'); this.hpTxt = this.$('hptxt'); this.ammo = this.$('ammo'); this.res = this.$('reserve'); this.wname = this.$('wname');
    this.obj = this.$('objective'); this.objTxt = this.$('objtxt'); this.ban = this.$('banner'); this.toastEl = this.$('toast');
    this.vig = this.$('vignette'); this.dbg = this.$('debug'); this.hm = this.$('hitmark');
    this.boss = this.$('boss'); this.bossArrow = this.$('bossArrow'); this._bv = null; this.bossFill = this.$('bossfill'); this.noise = this.$('noise'); this.noiseFill = this.$('noisefill');
    this.pauseBtn = this.$('btnPause'); this.gearBtn = this.$('btnGear');
    this.act = this.$('act'); this.wBtn = Object.fromEntries(WEAPON_ORDER.map((k) => [k, [this.$('btnW' + k), this.$('wq' + k)]]));
    this.lureBtn = this.$('btnLure'); this.lureIco = this.$('lureIco'); this.lureTxt = this.$('lureTxt');
    this.meleeBtn = this.$('btnMelee'); this.meleeIco = this.$('meleeIco'); this.meleeTxt = this.$('meleeTxt');
    this.shield = this.$('shield'); this.slideBtn = this.$('btnSlide'); this.reloadBtn = this.$('btnReload');
    this.count = this.$('count'); this.countPill = this.$('countPill');
    this.wico = this.$('wico').firstElementChild; this.bullets = this.$('bullets'); this._mag = -1;
    this.ghostL = this.$('ghostL'); this.ghostR = this.$('ghostR');
    this.$('ver').textContent = 'v' + VERSION;
    this.perf = false; this.hintT = 0;
    this.obj.addEventListener('pointerdown', (e) => { e.stopPropagation(); this.obj.classList.toggle('mini'); }); // affiché en entier ; un appui le réduit ou le rouvre
    this.fps = 60; this.frames = 0; this.fpsT = 0; this.vigA = 0; this.toastT = 0; this.dbgT = 0;
  }
  // Aides des pouces : affichées aux 3 premiers lancements, effacées après 10 s de jeu (D-43)
  onStart() {
    let n = 0; try { n = +localStorage.getItem('apo.hints') || 0; localStorage.setItem('apo.hints', String(n + 1)); } catch { /* stockage indisponible */ }
    this.hintT = n < 3 ? 10 : 0; this._mag = -1;
  }
  setPerf(on) { this.perf = on; if (!on) this._txt(this.dbg, ''); this.dbgT = 0; }
  objective(t) {
    if (this.objTxt._v === t) return;
    const prev = this.objTxt._v || ''; this._txt(this.objTxt, t); this._cls(this.obj, 'empty', !t);
    if (prev.replace(/\d+/g, '') !== t.replace(/\d+/g, '')) this._cls(this.obj, 'mini', false); // nouvel objectif : affiché en entier (un compteur qui bouge ne le rouvre pas)
  }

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
    const playing = g.state === 'play' && !h.dead;
    this._sty(this.hp, 'transform', `scaleX(${Math.max(0, h.hp / HERO.hp).toFixed(3)})`); // composité, sans mise en page
    this._cls(this.hp, 'low', h.hp < 35);
    this._txt(this.hpTxt, String(Math.ceil(h.hp)));
    this._txt(this.ammo, h.reloading > 0 ? '…' : String(h.ammo));
    this._txt(this.res, String(h.reserve));
    this._cls(this.ammo, 'empty', h.ammo === 0);
    // bouclier : couvert plein (à couvert) ou partiel (penché) ; remplace le badge texte
    this._cls(this.shield, 'on', !h.dead && !!h.hidden); this._cls(this.shield, 'half', !h.dead && !h.hidden && Math.abs(h.lean) > 0.3);
    // carte arme : icône et balles du chargeur
    this._txt(this.wname, h.W.name);
    if (this.wico._w !== h.weapon) { this.wico._w = h.weapon; this.wico.setAttribute('href', '#i-' + h.weapon); }
    if (this._mag !== h.W.mag) { this._mag = h.W.mag; this.bullets.classList.toggle('dense', h.W.mag > 12); this.bullets.innerHTML = '<i></i>'.repeat(h.W.mag); this._bul = [...this.bullets.children]; this._shown = -1; }
    const shown = h.reloading > 0 ? 0 : h.ammo;
    if (this._shown !== shown) { this._shown = shown; this._bul.forEach((el, i) => el.classList.toggle('e', i >= shown)); }
    // panneau d'action
    this._cls(this.act, 'show', playing);
    for (const k of WEAPON_ORDER) { // cartes des armes possédées, munitions totales en coin, grisée à sec
      const [b, q] = this.wBtn[k], s = h.inv[k], n = s.ammo + s.reserve;
      this._cls(b, 'show', s.owned); this._cls(b, 'sel', h.weapon === k); this._cls(b, 'dry', s.owned && n === 0); if (s.owned) this._txt(q, String(n));
    }
    this._cls(this.reloadBtn, 'off', h.ammo >= h.W.mag || h.reserve <= 0); this._cls(this.reloadBtn, 'busy', h.reloading > 0);
    this._cls(this.slideBtn, 'busy', !!h.slide);
    const lureOk = playing && (h.held || h.lures > 0), lk = h.held ? h.held : 'petard';
    this._cls(this.lureBtn, 'off', !lureOk);
    if (this.lureIco._k !== lk) { this.lureIco._k = lk; this.lureIco.setAttribute('href', '#i-' + lk); }
    this._txt(this.lureTxt, h.held ? THROWN[h.held].name : h.lures > 1 ? `Pétard ×${h.lures}` : h.lures ? 'Pétard' : 'Vide');
    const mk = h.meleeW ? h.meleeW.kind : 'crosse';
    if (this.meleeIco._k !== mk) { this.meleeIco._k = mk; this.meleeIco.setAttribute('href', '#i-' + mk); }
    this._txt(this.meleeTxt, h.meleeW ? `${MELEE[mk].name} ${h.meleeW.dur}` : MELEE.crosse.name);
    // repères des pouces : masqués quand le stick correspondant est posé ; aides effacées après quelques secondes
    const st = g.input?.sticks || {};
    this._cls(this.ghostL, 'off', !!st.L || !playing); this._cls(this.ghostR, 'off', !!st.R || !playing);
    if (this.hintT > 0 && playing) this.hintT -= dt;
    this._cls(this.ui, 'hints', this.hintT > 0 && playing);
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
    this._cls(this.pauseBtn, 'show', g.state === 'play'); this._cls(this.gearBtn, 'show', g.state === 'play');
    let alive = 0; for (const e of g.enemies) if (!e.dead && e.encounter?.started) alive++;
    this._txt(this.count, alive ? `${alive} hostile${alive > 1 ? 's' : ''}` : ''); this._cls(this.countPill, 'show', alive > 0);
    this.vigA = Math.max(0, this.vigA - dt * 0.9);
    const low = h.hp < 35 && !h.dead ? 0.25 + 0.12 * Math.sin(performance.now() / 180) : 0;
    this._sty(this.vig, 'opacity', Math.max(this.vigA, low).toFixed(2));
    if (this.toastT > 0) { this.toastT -= dt; if (this.toastT <= 0) this.toastEl.classList.remove('show'); }
    this.dbgT -= dt;
    if (this.perf && this.dbgT <= 0) {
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
