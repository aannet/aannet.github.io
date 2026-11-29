import { CFG } from './config.js';

const POP = [{ scale: 1.5, filter: 'blur(2px)' }, { scale: 1, filter: 'none' }];
const POP_T = { duration: 220, easing: 'cubic-bezier(.2, 2.2, .4, 1)' };

// HUD DOM : vie du héros, compteur de combo, messages, fps. Panneau de debug lil-gui.
export class UI {
  constructor(game) {
    this.game = game;
    this.hpFill = document.getElementById('hp-fill');
    this.spFill = document.getElementById('sp-fill');
    this.status = document.getElementById('status');
    this.upBtn = document.getElementById('btn-upper');
    this.flashEl = document.getElementById('flash');
    this.app = document.getElementById('app');
    this.tearEl = document.getElementById('tear');
    this.portrait = document.getElementById('portrait');
    this.hpRow = this.hpFill.closest('.hp');
    this.comboEl = document.getElementById('combo');
    this.msgEl = document.getElementById('msg');
    this.fpsEl = document.getElementById('fps');
    this.koEl = document.getElementById('ko-count');
    this.hpPct = document.getElementById('hp-pct');
    this.spLbl = document.getElementById('sp-lbl');
    this.comboNEl = document.getElementById('combo-n');
    this.comboFill = document.getElementById('combo-fill');
    this.lastHp = -1;
    this.score = 0;
    this.scoreEl = document.getElementById('score');
    this.livesEl = document.getElementById('lives');
    this.lastSp = -1;
    this.comboN = 0;
    this.comboT = 0;
    this.msgT = 0;
    this.kos = 0;
    this.frames = 0;
    this.fpsT = 0;
  }

  combo() {
    this.comboN = this.comboT > 0 ? this.comboN + 1 : 1;
    this.comboT = 1.3;
    if (this.comboN >= 2) {
      this.comboNEl.textContent = `X${this.comboN} COMBO`;
      this.comboNEl.animate(POP, POP_T); // Web Animations : pas de reflow forcé à chaque coup
      this.comboEl.classList.add('on');
    }
  }

  // Conseil contextuel : bandeau + bouton concerné qui pulse ; une seule fois par conseil (jmTips)
  tip(id, text, btn = null) {
    let seen = {};
    try { seen = JSON.parse(localStorage.getItem('jmTips') || '{}'); } catch (e) { /* idem */ }
    if (seen[id]) return false;
    seen[id] = 1;
    try { localStorage.setItem('jmTips', JSON.stringify(seen)); } catch (e) { /* idem */ }
    const el = document.getElementById('tip');
    el.textContent = text;
    el.classList.add('on');
    clearTimeout(this.tipTO);
    document.querySelectorAll('.hex.hint').forEach((b) => b.classList.remove('hint'));
    const b = btn && document.getElementById(btn);
    if (b) b.classList.add('hint');
    this.tipTO = setTimeout(() => { el.classList.remove('on'); if (b) b.classList.remove('hint'); }, 4200);
    return true;
  }

  // Carte de présentation d'un type d'ennemi à sa première apparition (jmSeen)
  card(type, name, hint) {
    let seen = {};
    try { seen = JSON.parse(localStorage.getItem('jmSeen') || '{}'); } catch (e) { /* idem */ }
    if (seen[type]) return false;
    seen[type] = 1;
    try { localStorage.setItem('jmSeen', JSON.stringify(seen)); } catch (e) { /* idem */ }
    const el = document.getElementById('card');
    el.innerHTML = `<b>${name}</b><span>${hint}</span>`;
    el.classList.remove('on'); void el.offsetWidth; el.classList.add('on');
    clearTimeout(this.cardTO);
    this.cardTO = setTimeout(() => el.classList.remove('on'), 2600);
    return true;
  }

  addScore(n) { this.setScore(this.score + n); }

  setScore(v) {
    this.score = v;
    this.scoreEl.textContent = String(v).padStart(7, '0');
  }

  lives(n) { this.livesEl.textContent = '×' + Math.max(0, n); }

  ko() {
    this.kos++;
    this.koEl.textContent = String(this.kos).padStart(2, '0');
  }

  message(text, dur = 1) {
    this.msgEl.textContent = text;
    this.msgEl.classList.remove('pop');
    void this.msgEl.offsetWidth;
    this.msgEl.classList.add('pop', 'on');
    this.msgT = dur;
  }

  specialDenied() {
    this.status.classList.remove('denied');
    void this.status.offsetWidth;
    this.status.classList.add('denied');
  }

  // relance une classe d'animation CSS (retirée à la fin, réarmable aussitôt)
  glitch(el, cls, ms) {
    el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    clearTimeout(el._gt); el._gt = setTimeout(() => el.classList.remove(cls), ms);
  }
  flashScreen(kind = '') {
    this.flashEl.className = kind;
    void this.flashEl.offsetWidth;
    this.flashEl.classList.add('on');
    if (kind === 'smash') { this.glitch(this.app, 'tear', 240); this.glitch(this.tearEl, 'on', 240); }
  }

  update(dt) {
    const h = this.game.hero;
    // le DOM n'est touché que si la valeur change
    const hp = Math.max(0, Math.round((h.hp / h.maxHp) * 100));
    if (hp !== this.lastHp) { this.lastHp = hp; this.hpFill.style.transform = `scaleX(${hp / 100})`; this.hpPct.textContent = `HP ${hp}%`;
      const low = hp > 0 && hp < 25; this.portrait.classList.toggle('low', low); this.hpRow.classList.toggle('low', low); }
    const sp = Math.round(h.special);
    const ready = h.special >= 100;
    if (sp !== this.lastSp) { this.lastSp = sp; this.spFill.style.transform = `scaleX(${sp / 100})`; this.spLbl.innerHTML = ready ? 'MAX<br>READY' : sp + '%'; }
    this.status.classList.toggle('ready', ready);
    this.upBtn.classList.toggle('ready', ready);
    this.comboT -= dt;
    if (this.comboT <= 0) this.comboEl.classList.remove('on');
    else this.comboFill.style.transform = `scaleX(${this.comboT / 1.3})`;
    this.msgT -= dt;
    if (this.msgT <= 0) this.msgEl.classList.remove('on');
    this.frames++;
    this.fpsT += dt;
    if (this.fpsT >= 0.5) {
      this.fpsEl.textContent = `${Math.round(this.frames / this.fpsT)} fps`;
      this.frames = 0;
      this.fpsT = 0;
    }
  }
}

export function buildGui(GUI, game) {
  const gui = new GUI({ title: 'Game feel', width: 270 });
  gui.hide();
  const f = (name) => gui.addFolder(name);

  const n = f('Snappiness');
  n.add(CFG, 'animSpeed', 0.6, 1.6, 0.01).name('animation speed');
  n.add(CFG, 'heroSpeed', 1, 7, 0.1).name('hero speed');
  n.add(CFG, 'enemySpeed', 0.5, 4, 0.1).name('enemy speed');

  const r = f('Rendering');
  r.add(CFG, 'renderLines', { '240 (gros pixels)': 240, '360 (pixel art)': 360, '540': 540, '720': 720, 'natif': 0 }).name('resolution').onChange(() => game.applyRes());

  const t = f('Time');
  t.add(CFG, 'timeScale', 0.1, 1.5, 0.05).name('global speed');
  t.add(CFG, 'hitstopLight', 0, 0.2, 0.005).name('light hitstop (s)');
  t.add(CFG, 'hitstopHeavy', 0, 0.3, 0.005).name('heavy hitstop (s)');
  t.add(CFG, 'slowmoScale', 0.05, 1, 0.05).name('last-KO slow-mo');
  t.add(CFG, 'slowmoDuration', 0, 2, 0.05).name('slow-mo duration (s)');

  const c = f('Camera');
  c.add(CFG, 'shakeLight', 0, 1, 0.01).name('light shake');
  c.add(CFG, 'shakeHeavy', 0, 1, 0.01).name('heavy shake');
  c.add(CFG, 'shakeMax', 0, 1, 0.01).name('max amplitude (m)');
  c.add(CFG, 'shakeDecay', 0.5, 8, 0.1).name('damping');
  c.add(CFG, 'camPunch', 0, 0.3, 0.01).name('punch zoom');

  const k = f('Impact');
  k.add(CFG, 'fxScale', 0.5, 2.5, 0.05).name('effect size ×');
  k.add(CFG, 'fxTime', 0.5, 2.5, 0.05).name('effect duration ×');
  k.add(CFG, 'knockLight', 0, 6, 0.1).name('light-hit pushback');
  k.add(CFG, 'knockHeavy', 0, 20, 0.1).name('heavy-hit impulse');
  k.add(CFG, 'knockUp', 0, 10, 0.1).name('vertical impulse');
  k.add(CFG, 'groundDrag', 0, 15, 0.5).name('ground friction');
  k.add(CFG, 'gravity', 5, 25, 0.5).name('gravity').onChange((v) => { game.world.gravity = { x: 0, y: -v, z: 0 }; });
  k.add(CFG, 'bowling').name('thrown enemies bowl others over');
  k.add(CFG, 'flashTime', 0, 0.2, 0.005).name('flash (s)');
  k.add(CFG, 'particles', 0, 3, 0.1).name('particle amount');

  const u = f('Uppercut & juggle');
  u.add(CFG, 'upperUp', 2, 14, 0.1).name('uppercut vertical');
  u.add(CFG, 'upperX', 0, 6, 0.1).name('uppercut horizontal');
  u.add(CFG, 'juggleUp', 0, 10, 0.1).name('air relaunch');
  u.add(CFG, 'juggleX', 0, 6, 0.1).name('air push');

  const sp = f('Special gauge & smash');
  sp.add(CFG, 'specialHit', 0, 30, 1).name('gain per hit');
  sp.add(CFG, 'specialHeavy', 0, 40, 1).name('gain per heavy hit');
  sp.add(CFG, 'specialHurt', 0, 40, 1).name('gain when hit');
  sp.add(CFG, 'smashRadius', 1, 6, 0.1).name('smash radius (m)');
  sp.add(CFG, 'smashKnock', 2, 20, 0.5).name('smash knockback');
  sp.add(CFG, 'smashDmg', 0, 100, 1).name('smash damage');
  sp.add(CFG, 'vibration').name('vibration');
  sp.add({ go: () => { game.hero.special = 100; } }, 'go').name('fill gauge');

  const ch = f('Charged Punch, jump, dodge');
  ch.add(CFG, 'chargeDelay', 0.1, 0.6, 0.01).name('hold before charge (s)');
  ch.add(CFG, 'chargeFull', 0.3, 2, 0.05).name('full charge time (s)');
  ch.add(CFG, 'chargeKnock', 0, 5, 0.1).name('charged knockback ×');
  ch.add(CFG, 'chargeWave', 0, 5, 0.1).name('shockwave range (m)');
  ch.add(CFG, 'jumpV', 3, 10, 0.1).name('jump impulse');
  ch.add(CFG, 'airControl', 0, 1.2, 0.05).name('air control');
  ch.add(CFG, 'throwV', 2, 14, 0.5).name('throw force');
  ch.add(CFG, 'grabTime', 0.5, 6, 0.1).name('grab duration (s)');
  ch.add(CFG, 'grabDelay', 0, 1, 0.05).name('push before grab (s)');
  ch.add(CFG, 'dodgeDist', 1, 5, 0.1).name('roll distance (m)');
  ch.add(CFG, 'dodgeInvuln', 0, 1, 0.05).name('invincible share');

  const cb = f('Combat');
  cb.add(CFG, 'inputBuffer', 0, 0.5, 0.01).name('input buffer (s)');
  cb.add(CFG, 'damageMult', 0.2, 5, 0.1).name('damage ×');
  cb.add(CFG, 'enemyAggro', 0.3, 3, 0.1).name('aggression');
  cb.add(CFG, 'enemyWindup', 0.3, 1.2, 0.05).name('enemy windup (speed)');
  cb.add(CFG, 'enemyDmg', 0, 30, 1).name('enemy damage');
  cb.add(CFG, 'knockWindow', 0, 10, 0.5).name('knockdown window (s)');
  cb.add(CFG, 'heroInvincible').name('invincible hero');

  const b = f('Weapons');
  b.add(CFG, 'durabilityMult', 0.2, 5, 0.1).name('durability ×');
  b.add(CFG, 'canThrowV', 4, 20, 0.5).name('trash can throw force');
  for (const [t, n] of [['bat', 'bat'], ['pipe', 'iron pipe'], ['sign', 'road sign']]) b.add({ go: () => game.weapons.dropNear(t) }, 'go').name('drop: ' + n);

  const d = f('Scene');
  d.add({ go: () => game.level.resetProps() }, 'go').name('reset props');
  d.add({ go: () => { // relance la vague en cours (sans passer par la victoire si le boss est là)
    const s = game.stage;
    for (const e of [...game.enemies]) { e.deactivate(); game.enemies.splice(game.enemies.indexOf(e), 1); }
    if (s.zone >= 0) { s.queue.length = 0; s.state = 'fight'; s.wave = 0; s.queueWave(); }
  } }, 'go').name('restart wave');
  d.add({ go: () => { try { localStorage.setItem('btaCfg4', JSON.stringify(CFG)); game.ui.message('Settings saved', 0.8); } catch (e) {} } }, 'go').name('save settings');
  d.add({ go: () => { navigator.clipboard?.writeText(JSON.stringify(CFG, null, 2)).then(() => game.ui.message('Copied', 0.8)).catch(() => {}); } }, 'go').name('copy settings (JSON)');
  d.add({ go: () => { try { localStorage.removeItem('btaCfg4'); } catch (e) {} location.reload(); } }, 'go').name('default settings');
  for (const folder of gui.folders) folder.close();
  return gui;
}

export function loadSavedCfg() {
  try {
    const s = localStorage.getItem('btaCfg4');
    if (s) Object.assign(CFG, JSON.parse(s));
  } catch (e) { /* stockage indisponible */ }
}
