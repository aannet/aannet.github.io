import * as THREE from 'three';
import { CFG } from './config.js';
import { GameTime } from './time.js';
import { Input } from './input.js';
import { Juice } from './juice.js';
import { Level, ARENA } from './level.js';
import { Hero } from './hero.js';
import { Hazards } from './enemy.js';
import { Stage } from './stage.js';
import { Dressing } from './dressing.js';
import { Debris } from './debris.js';
import { VERSION } from './version.js';

document.getElementById('version').textContent = 'v' + VERSION;
import { Weapons } from './weapons.js';
import { Blobs } from './blobs.js';
import { UI, buildGui, loadSavedCfg } from './ui.js';
import { unlockAudio, sfx, setMuted, preloadSfx, setSfxCam, setSpace, onDuck } from './audio.js';
import { music } from './music.js';
import { S, STAGE_N, LAST_STAGE } from './stages.js';
import { Leaves } from './leaves.js';
import { loadLibrary } from './assets.js';

const loadBar = document.getElementById('load-fill');
const loadTxt = document.getElementById('load-txt');
const progress = (k, txt) => { loadBar.style.width = `${k * 100}%`; loadTxt.textContent = txt; };

// Plein écran + paysage : le navigateur exige un geste. On le demande au premier toucher (même pendant
// le chargement) et à nouveau si le joueur en sort. Installé sur l'écran d'accueil (manifeste), le jeu
// s'ouvre directement en plein écran.
async function goFullscreen() {
  const el = document.documentElement;
  if (document.fullscreenElement || !matchMedia('(pointer: coarse)').matches || !el.requestFullscreen) return;
  try { await el.requestFullscreen({ navigationUI: 'hide' }); } catch (e) { return; }
  try { await screen.orientation.lock('landscape'); } catch (e) {}
}
window.addEventListener('pointerdown', goFullscreen);

async function boot() {
  loadSavedCfg();
  preloadSfx('assets/sfx/sfx.mp3');
  setSpace(S.theme);
  onDuck((k, d) => music.duck(k, d));
  // physique, panneau et modèles téléchargés en parallèle (en série, chaque saut réseau s'additionnait)
  progress(0.25, 'Characters…');
  const rapierP = import('@dimforge/rapier3d-compat').then(async ({ default: R }) => { await R.init(); return R; });
  const guiP = import('lil-gui');
  const lib = await loadLibrary((k) => progress(0.25 + 0.6 * k, 'Characters…'));
  progress(0.88, 'Physics…');
  const R = await rapierP;
  const { default: GUI } = await guiP;
  progress(0.92, 'Street…');

  // Rendu en résolution réduite (CFG.renderLines) puis agrandi : 2 à 4 fois moins de pixels qu'en natif.
  // MSAA actif ; à 360 lignes ou moins, agrandissement « pixelated » pour un look pixel art assumé.
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  const applyRes = () => {
    const native = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(CFG.renderLines > 0 ? Math.min(native, CFG.renderLines / window.innerHeight) : native);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.domElement.classList.toggle('pixel', CFG.renderLines > 0 && CFG.renderLines <= 360);
  };
  applyRes();
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  document.getElementById('app').appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 60);
  const world = new R.World({ x: 0, y: -CFG.gravity, z: 0 });

  const game = { R, world, scene, camera, renderer, CFG, tokens: new Set(), camX: -3, applyRes, lib };
  game.time = new GameTime();
  game.input = new Input();
  game.input.cfg = CFG;
  game.input.clock = () => game.time.game;
  game.juice = new Juice(scene);
  game.ui = new UI(game);
  game.level = new Level(game);
  game.hero = new Hero(game);
  game.enemies = []; // ennemis actifs (le pool est dans stage.js)
  game.bottles = new Hazards(game);
  game.stage = new Stage(game);
  game.weapons = new Weapons(game);
  game.dressing = new Dressing(game);
  game.blobs = new Blobs(scene);
  game.debris = new Debris(game, S.zones);
  if (S.theme === 'park') game.leaves = new Leaves(game);
  game.juice.onDust = (x, z, a) => { if (a >= 0.7) { game.debris.blast(x, z, 0.5 + a * 0.6, a); game.dressing.poke(x, z, 1 + a * 0.6, a); game.leaves?.blast(x, z, 0.8 + a * 0.8, a); } }; // chaque gros nuage (chute, impact) soulève les débris

  game.onKO = (enemy) => {
    enemy.ko = true;
    enemy.die();
    game.ui.ko();
    const flashy = enemy.y > 0.3 || Math.abs(enemy.vx) > 4; // en l'air, projeté, renversé par un autre
    game.ui.addScore(enemy.T.boss ? 5000 : flashy ? 600 : 300);
    if (enemy.T.boss) { game.stage.bossDown(); game.ui.message('K.O.', 2); return; }
    const standing = game.enemies.filter((e) => e !== enemy && !e.ko);
    if (standing.length === 0 && !game.stage.queue.length && game.stage.lastWave()) {
      game.juice.camPunch(CFG.camPunch * 1.6); // plus de ralenti ici : il cassait le rythme sans rien apporter
      game.ui.message('K.O.', 1.2);
    }
  };

  const gui = buildGui(GUI, game);
  let guiOn = false;
  const toggleGui = () => { guiOn = !guiOn; gui.show(guiOn); if (guiOn) gui.open(); document.body.classList.toggle('gui-open', guiOn); };
  // réglages avancés : pause › OPTIONS, ou G / Select (plus de bouton dans le HUD)
  game.input.onMenu = toggleGui;

  // Pause (bouton ❚❚, P / Échap, Start) et écran K.O. : la boucle ne fait plus avancer le jeu
  // Un 2e doigt n'émet pas de click (pointeur non primaire) : on écoute pointerup au toucher, click en repli (clavier, souris).
  const tap = (el, fn) => {
    let t = 0;
    el.addEventListener('pointerup', (e) => { if (e.pointerType === 'touch') { t = performance.now(); fn(e); } });
    el.addEventListener('click', (e) => { if (performance.now() - t > 500) fn(e); });
  };
  const pauseEl = document.getElementById('pause');
  const pauseTitle = document.getElementById('pause-title'), pauseSub = document.getElementById('pause-sub');
  const resumeBtn = document.getElementById('pause-resume');
  game.paused = true; // gelé derrière l'écran titre, lancé par JOUER
  let gameOver = false, continues = 0, gameOvers = 0;
  const appEl = document.getElementById('app'), staticEl = document.getElementById('static');
  const rankEl = document.getElementById('rank');
  // vrai seulement si le record est battu (égaler ou faire 0 au premier essai ne compte pas)
  const record = (key, v) => { try { const b = +localStorage.getItem(key) || 0; if (v > b) { localStorage.setItem(key, String(v)); return true; } } catch (e) { /* idem */ } return false; };
  const setPause = (on) => {
    if (gameOver && !on) return;
    if (on && game.hero.state === 'charge') { game.hero.stopCharge(); game.hero.setState('free'); } // sinon grondement et lueur continuent dans le menu
    game.paused = on;
    music.pause(on);
    pauseEl.classList.toggle('on', on);
    game.input.clear();
  };
  const togglePause = () => {
    if (optEl.classList.contains('on')) { optEl.classList.remove('on'); return; }
    if (!loader.classList.contains('gone') || help.classList.contains('on')) return;
    // écrans de fin : Start / P valident (pas pendant l'extinction télé, le menu n'est pas encore là)
    if (gameOver) { if (pauseEl.classList.contains('on')) resumeBtn.click(); return; }
    setPause(!game.paused);
  };
  game.input.onPause = togglePause;
  tap(document.getElementById('btn-pause'), togglePause);
  matchMedia('(orientation: portrait) and (pointer: coarse)').addEventListener('change', (e) => { if (e.matches && loader.classList.contains('gone') && !game.paused) setPause(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden && loader.classList.contains('gone') && !game.paused) setPause(true); });
  // John à 0 PV : il tombe, puis CONTINUER ? (vie pleine, les ennemis proches sont repoussés)
  game.onHeroDown = () => {
    gameOver = true;
    const h = game.hero;
    h.lives--;
    game.ui.lives(h.lives);
    zoneReset = h.lives <= 0;
    pauseTitle.textContent = zoneReset ? 'GAME OVER' : 'K.O.';
    pauseSub.textContent = zoneReset ? 'SCORE RESET · THE ZONE RESTARTS' : `LIVES LEFT: ${h.lives}`;
    resumeBtn.textContent = zoneReset ? 'RESTART ZONE' : 'CONTINUE';
    game.paused = true;
    music.pause(true);
    game.input.clear();
    pauseEl.classList.add('over');
    if (!zoneReset) { pauseEl.classList.add('on'); return; }
    // GAME OVER : la télé s'éteint, neige « NO SIGNAL », puis le menu par-dessus
    appEl.classList.remove('tvon'); appEl.classList.add('tvoff'); sfx.tvOff();
    setTimeout(() => { staticEl.classList.add('on'); sfx.static(1.1); }, 380);
    setTimeout(() => { if (gameOver) { pauseEl.classList.add('on'); staticEl.classList.add('dim'); } }, 1300);
  };
  // Boss vaincu : bilan et rejouer
  let won = false, nextStage = 1, zoneReset = false, run = null;
  game.onStageClear = ({ time, kos, stage }) => {
    won = gameOver = true;
    game.hero.stopCharge();
    const m = Math.floor(time / 60), sec = String(Math.floor(time % 60)).padStart(2, '0'), last = stage >= LAST_STAGE;
    try { localStorage.setItem('jmUnlocked', String(Math.max(+localStorage.getItem('jmUnlocked') || 1, stage + 1))); } catch (e) { /* stockage indisponible */ }
    const h = game.hero, ui = game.ui;
    const bonus = Math.max(0, Math.round(300 - time)) * 20 + Math.round(Math.max(0, h.hp)) * 20 + h.lives * 1500;
    const final = Math.round((ui.score + bonus) * 0.5 ** gameOvers);
    const [sA, sB, sC] = S.rank, grade = final >= sA ? 'S' : final >= sB ? 'A' : final >= sC ? 'B' : 'C';
    ui.setScore(final);
    const best = record('jmBest' + stage, final);
    const arcade = run && last && record('jmBestArcade', final);
    pauseTitle.textContent = 'STAGE CLEAR';
    pauseSub.textContent = `SCORE ${final}${best ? ' · NEW RECORD!' : ''} · KO ${kos} · ${m}:${sec}${arcade ? ' · ARCADE RECORD!' : ''}${last ? ' · TO BE CONTINUED…' : ''}`;
    rankEl.textContent = grade;
    rankEl.className = 'on r' + grade;
    pauseEl.classList.add('over');
    resumeBtn.textContent = last ? 'PLAY AGAIN' : 'STAGE ' + (stage + 1);
    nextStage = last ? 1 : stage + 1;
    try { if (!last) sessionStorage.setItem('jmRun', JSON.stringify({ score: final, lives: Math.max(1, h.lives), hp: Math.max(30, h.hp) })); } catch (e) { /* idem */ }
    game.paused = true;
    music.finish();
    pauseEl.classList.add('on');
  };
  tap(resumeBtn, () => {
    if (won) { location.search = '?stage=' + nextStage + (nextStage > 1 ? '&run=1' : ''); return; } // stage suivant : nouveau chargement, la partie continue
    if (gameOver) {
      gameOver = false;
      continues++;
      const h = game.hero;
      h.hp = h.maxHp;
      h.invuln = 2;
      if (zoneReset) {
        gameOvers++; h.lives = 3; game.ui.lives(3); game.ui.setScore(0); game.stage.restartZone();
        game.ui.kos = 0; game.ui.koEl.textContent = '00'; game.ui.comboN = 0;
        staticEl.classList.remove('on', 'dim'); appEl.classList.remove('tvoff'); appEl.classList.add('tvon');
        setTimeout(() => appEl.classList.remove('tvon'), 750);
      }
      for (const e of game.enemies) {
        if (!e.hittable()) continue;
        const d = e.x - h.x;
        if (Math.abs(d) < 3) e.heavyHit({ x: (Math.sign(d) || 1) * CFG.knockHeavy, y: CFG.knockUp });
      }
      game.ui.message('CONTINUE', 1);
      pauseTitle.textContent = 'PAUSE';
      pauseSub.textContent = '';
      pauseEl.classList.remove('over');
      resumeBtn.textContent = 'RESUME';
    }
    setPause(false);
  });
  tap(document.getElementById('pause-help'), () => openHelp(true));

  // Options joueur (pause > OPTIONS), gardées dans le navigateur
  const OPT_KEY = 'jmOptions';
  const opts = { sound: 1, music: 1, vibration: 1, quality: CFG.renderLines, fps: 0 };
  try { Object.assign(opts, JSON.parse(localStorage.getItem(OPT_KEY) || '{}')); } catch (e) { /* stockage indisponible */ }
  const optEl = document.getElementById('options');
  const applyOpts = () => {
    setMuted(!opts.sound);
    music.setEnabled(!!opts.music);
    CFG.vibration = !!opts.vibration;
    if (CFG.renderLines !== opts.quality) { CFG.renderLines = opts.quality; applyRes(); }
    document.body.classList.toggle('show-fps', !!opts.fps);
    for (const c of optEl.querySelectorAll('.choice')) for (const b of c.children) b.classList.toggle('on', +b.dataset.v === +opts[c.dataset.opt]);
    try { localStorage.setItem(OPT_KEY, JSON.stringify(opts)); } catch (e) { /* idem */ }
  };
  tap(optEl, (e) => {
    const b = e.target.closest('.choice button');
    if (b) { opts[b.parentElement.dataset.opt] = +b.dataset.v; applyOpts(); }
  });
  tap(document.getElementById('pause-options'), () => optEl.classList.add('on'));
  tap(document.getElementById('opt-back'), () => optEl.classList.remove('on'));
  // le panneau avancé s'ouvre par-dessus la pause : le jeu reste gelé, l'image se redessine pour voir l'effet des réglages
  tap(document.getElementById('opt-advanced'), () => { optEl.classList.remove('on'); if (!guiOn) toggleGui(); });
  applyOpts();

  // Caméra
  const camX = { v: game.hero.x };
  const shake = new THREE.Vector3();
  const look = new THREE.Vector3();
  const BASE_FOV = 38;
  function updateCamera(dt) {
    const target = Math.max(ARENA.minX + 4.6, Math.min(ARENA.maxX - 4.6, game.hero.x + game.hero.facing * 0.6));
    camX.v += (target - camX.v) * (1 - Math.exp(-4 * dt));
    game.camX = camX.v;
    setSfxCam(camX.v);
    game.juice.cameraOffset(shake);
    camera.position.set(camX.v + shake.x, 2.9 + shake.y, 7.4);
    look.set(camX.v + shake.x * 0.5, 1.0 + shake.y * 0.5, -0.45);
    camera.lookAt(look);
    const fov = BASE_FOV * (1 - game.juice.punch - game.juice.chargeZoom * 0.07);
    if (Math.abs(camera.fov - fov) > 0.01) { camera.fov = fov; camera.updateProjectionMatrix(); }
    game.level.update(camX.v, game.time.real, dt);
    game.dressing.update(dt);
  }

  // « Bowling » : un ennemi projeté renverse ceux qu'il percute
  const _bp = new THREE.Vector3(), _bh = new THREE.Vector3();
  function bowlHit(a, b, p, v) {
    a.bowled.add(b);
    b.hp -= 12 * CFG.damageMult;
    game.ui.addScore(400); // bowling : bonus de style
    const ko = b.hp <= 0;
    b.heavyHit({ x: v.x * 0.75, y: Math.max(2.5, v.y * 0.4 + 2.5) });
    game.juice.flash(b.rig);
    game.juice.shake(CFG.shakeHeavy * 0.8);
    game.juice.hit(_bp.set(p.x, p.y, p.z), Math.sign(v.x), 1, b.headPos(_bh));
    game.time.hitstop(CFG.hitstopHeavy * 0.7);
    sfx.at(b.x).punch(true);
    game.ui.combo();
    if (ko) game.onKO(b);
  }
  const _bp2 = { x: 0, y: 0, z: 0 }, _bv = { x: 0, y: 0 };
  function bowling() {
    if (!CFG.bowling) return;
    for (const a of game.enemies) {
      if (a.state !== 'knock' || Math.abs(a.vx) <= 2.5) continue;
      const p = _bp2;
      p.x = a.x + Math.sign(a.vx) * 0.3; p.y = a.y + 0.6; p.z = a.z;
      if (p.y >= 1.8) continue;
      for (let i = 0; i < game.enemies.length; i++) {
        const b = game.enemies[i];
        if (b === a || b.T.boss || !b.hittable() || a.bowled.has(b) || Math.hypot(p.x - b.x, p.z - b.z) >= 0.5) continue;
        _bv.x = a.vx; _bv.y = a.vy;
        bowlHit(a, b, p, _bv);
      }
    }
  }

  // Séparation entre persos debout
  const _sep = [];
  function separate() {
    const list = _sep;
    list.length = 0;
    list.push(game.hero);
    for (const e of game.enemies) if (e.hittable() || e.state === 'enter') list.push(e);
    for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i], b = list[j];
        const dx = b.x - a.x, dz = b.z - a.z;
        const d = Math.hypot(dx, dz * 1.6);
        const min = 0.62;
        if (d < min && d > 1e-4) {
          const push = (min - d) * 0.5;
          const nx = dx / d, nz = dz / d;
          if (a === game.hero) { b.x += nx * push * 2; b.z += nz * push; }
          else { a.x -= nx * push; a.z -= nz * push * 0.5; b.x += nx * push; b.z += nz * push * 0.5; }
        }
      }
    }
  }

  function tick(gdt) {
    if (gdt <= 0) return; // hitstop : tout est gelé
    game.hero.update(gdt);
    for (const e of game.enemies) e.update(gdt);
    separate();
    world.timestep = gdt;
    world.step();
    bowling();
    game.level.sync(gdt);
    game.debris.update();
    game.leaves?.update(gdt);
    game.weapons.update(gdt);
    game.bottles.update(gdt);
    game.stage.update(gdt);
  }

  // Portrait du HUD : photo du héros (vrai modèle, pose de garde) prise une fois au chargement, derrière l'écran titre.
  // Rendu dans un coin du canvas principal (mêmes shaders, même sortie sRGB : aucune compilation en plus), copié aussitôt.
  function snapshotPortrait() {
    const S = 96, h = game.hero, pr = renderer.getPixelRatio(), s = S / pr;
    const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 30);
    const head = h.headPos(new THREE.Vector3());
    cam.position.set(head.x + h.facing * 0.75, head.y + 0.05, head.z + 1.5);
    cam.lookAt(head.x, head.y - 0.3, head.z);
    const shown = scene.children.map((o) => o.visible);
    scene.children.forEach((o) => { o.visible = o === h.model.root || o.isLight; });
    renderer.setViewport(0, 0, s, s);
    renderer.setScissor(0, 0, s, s);
    renderer.setScissorTest(true);
    renderer.render(scene, cam);
    const cv = renderer.domElement;
    document.querySelector('#portrait canvas').getContext('2d').drawImage(cv, 0, cv.height - S, S, S, 0, 0, S, S);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, window.innerWidth, window.innerHeight);
    scene.children.forEach((o, i) => { o.visible = shown[i]; });
  }

  let last = performance.now(), jit = 0.028;
  function frame(now) {
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    game.input.poll();
    if (game.paused) {
      if (guiOn) { updateCamera(0); renderer.render(scene, camera); }
      requestAnimationFrame(frame);
      return;
    }
    game.time.advance(dt, tick);
    if (game.time.hitstopT > 0) { jit = -jit; for (const f of game.juice.flashes) f.rig.root.position.x += jit; }
    game.juice.update(dt);
    game.ui.update(dt);
    for (const e of game.enemies) e.updateBar();
    game.blobs.update(game);
    updateCamera(dt);
    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }

  window.addEventListener('resize', () => {
    applyRes();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });

  game.hero.anim('Guard', { speed: 0, loop: true }); // pose de garde
  for (let i = 0; i < 20; i++) game.hero.step(1 / 60);
  snapshotPortrait();
  // compile tous les shaders pendant l'écran titre, y compris hors champ (vitrines) et hors scène (ennemis, barres de vie) :
  // un render() ne compile que ce qui passe le frustum, le reste saccadait à la 1re apparition
  const warm = game.stage.pool[0];
  if (warm) { scene.add(warm.model.root, warm.bar); warm.model.root.visible = warm.bar.visible = true; }
  try { await renderer.compileAsync(scene, camera); } catch (e) { /* compileAsync absent : le render suffit */ }
  if (warm) { scene.remove(warm.model.root, warm.bar); warm.model.root.visible = warm.bar.visible = false; }
  renderer.render(scene, camera);
  progress(1, 'Ready');
  const loader = document.getElementById('loader');
  loader.classList.add('ready');
  const start = () => {
    unlockAudio();
    game.paused = false;
    game.input.clear();
    game.stage.start();
    music.configure(S.music);
    music.start();
    loader.classList.add('gone');
    sfx.tvOff?.();
    const off = (e) => { if (e.target === loader) { loader.classList.add('off'); loader.removeEventListener('animationend', off); loader.removeEventListener('transitionend', off); } };
    loader.addEventListener('animationend', off); loader.addEventListener('transitionend', off);
  };
  // aide : panneau des commandes, fermé par ✕, Échap ou un toucher hors de la carte
  const help = document.getElementById('help');
  const openHelp = (on) => help.classList.toggle('on', on);
  document.getElementById('help-btn').addEventListener('click', () => openHelp(true));
  help.querySelector('.close').addEventListener('click', () => openHelp(false));
  help.addEventListener('click', (e) => { if (e.target === help) openHelp(false); });
  window.addEventListener('keydown', (e) => { if (e.code === 'Escape' && help.classList.contains('on')) { e.stopImmediatePropagation(); openHelp(false); } }, true);

  // accueil : stage choisi (bouton STAGE 2 une fois débloqué), mention du stage en cours sous le titre
  let unlocked = 1;
  try { unlocked = +localStorage.getItem('jmUnlocked') || 1; } catch (e) { /* idem */ }
  if (STAGE_N === 1 && unlocked >= 2) {
    document.getElementById('stage2-wrap').hidden = false;
    document.getElementById('stage2-btn').addEventListener('click', () => { location.search = '?stage=2'; });
  }
  // stage 3 (parc) en test : accessible directement depuis l'accueil
  if (STAGE_N === 1) {
    document.getElementById('stage3-wrap').hidden = false;
    document.getElementById('stage3-btn').addEventListener('click', () => { location.search = '?stage=3'; });
  }
  if (STAGE_N > 1) document.getElementById('stage-tag').textContent = `STAGE ${STAGE_N} · ${S.place}`;
  if (new URLSearchParams(location.search).get('run')) {
    try { run = JSON.parse(sessionStorage.getItem('jmRun') || 'null'); } catch (e) { /* idem */ }
    if (run) { game.ui.setScore(run.score); game.hero.lives = run.lives; game.hero.hp = run.hp; game.ui.lives(run.lives); }
  }
  {
    const g = (k) => { try { return +localStorage.getItem(k) || 0; } catch (e) { return 0; } };
    const parts = [['S1', g('jmBest1')], ['S2', g('jmBest2')], ['ARCADE', g('jmBestArcade')]].filter((p) => p[1]);
    if (parts.length) document.getElementById('records').textContent = 'RECORDS  ' + parts.map(([n, v]) => `${n} ${v}`).join('  ·  ');
  }

  // démarrage uniquement par le bouton (clic, toucher, Entrée/Espace quand il a le focus)
  const play = document.getElementById('play');
  play.addEventListener('click', () => { goFullscreen(); start(); }, { once: true });
  const onKey = (e) => {
    if ((e.code !== 'Enter' && e.code !== 'Space') || help.classList.contains('on')) return;
    window.removeEventListener('keydown', onKey);
    play.click();
  };
  window.addEventListener('keydown', onKey);
  // Audio débloqué au premier geste, même si l'écran de démarrage a été passé autrement
  window.addEventListener('pointerdown', unlockAudio);

  window.__game = game;
  requestAnimationFrame(frame);
}

boot().catch((e) => {
  console.error(e);
  const msg = String(e && e.message || e).slice(0, 120);
  loadTxt.textContent = `Loading failed (${msg}). Tap to retry.`;
  loadTxt.classList.add('err');
  document.getElementById('loader').addEventListener('pointerdown', () => location.reload(), { once: true });
});
