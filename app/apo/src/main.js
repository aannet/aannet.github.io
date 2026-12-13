import * as THREE from 'three';
import { initTerrainSimplifier } from './terrain.js';
import { loadPhotoTextures } from './photo.js';
import { installBench } from './bench.js';
import { loadProps } from './props.js';
import { loadFir } from './fir.js';
import { initPhysics } from './physics.js';
import { loadAssets } from './assets.js';
import { Game } from './game.js';
import { LEVELS } from './levels/index.js';
import { Input } from './input.js';
import { HUD } from './hud.js';
import { Audio } from './audio.js';
import { G, groups, VERSION } from './config.js';
import { setVibration, vibrationOn, vibrate } from './haptics.js';

{
  const $ = (id) => document.getElementById(id);
  $('titleVer').textContent = 'v' + VERSION; // version visible dès l'accueil, avant le chargement
  const bar = $('loadbar'), loadTxt = $('loadtxt');
  let quality = 'high';
  try { quality = localStorage.getItem('apo.quality') || 'high'; } catch { /* stockage indisponible */ }

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setSize(innerWidth, innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  $('view').appendChild(renderer.domElement);

  const applyQuality = () => {
    // haute : résolution ×1,5 ; auto : résolution ×1, ombres gardées (palier automatique) ; économie : ×1 sans ombres portées
    const shadows = quality !== 'low';
    renderer.setPixelRatio(Math.min(devicePixelRatio, quality === 'high' ? 1.5 : 1));
    if (game) { game.basePR = renderer.getPixelRatio(); game.crowd = false; }
    renderer.shadowMap.enabled = shadows;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    if (game) { game.fx.setPixelRatio(renderer.getPixelRatio()); game.sun.castShadow = shadows; game.scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; }); }
    $('btnQuality').textContent = $('btnQuality2').textContent = quality === 'low' ? 'Qualité : économie' : 'Qualité : haute';
  };

  const audio = new Audio();
  const hud = new HUD(document.body);
  const input = new Input($('touch'), $('ui'));
  let game = null;
  let libOpen = false; // bibliothèque ouverte : la boucle du jeu ne rend plus rien
  // Campagne : niveaux débloqués en gagnant (localStorage apo.progress = index du dernier niveau ouvert) ; ?level=n pour les tests
  const store = { get: (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* indisponible */ } } };
  const forced = +new URLSearchParams(location.search).get('level') || 0;
  if (new URLSearchParams(location.search).get('grass') === '0') for (const L of LEVELS) delete L.grass; // ?grass=0 : sans herbe repoussée (mesure perf)
  let unlocked = Math.min(LEVELS.length - 1, Math.max(+store.get('apo.progress', 0) || 0, forced ? forced - 1 : 0));
  let cur = forced ? Math.min(LEVELS.length - 1, forced - 1) : unlocked;
  const renderLevels = () => {
    const box = $('levels'); box.innerHTML = '';
    LEVELS.forEach((L, i) => {
      const bt = document.createElement('button'); bt.className = 'ghost' + (i === cur ? ' sel' : ''); bt.disabled = i > unlocked;
      bt.textContent = `${i + 1}. ${L.name}`;
      bt.addEventListener('click', () => { if (i === cur) return; cur = i; renderLevels(); }); // simple choix : le niveau se construit au lancement
      box.appendChild(bt);
    });
    const L = LEVELS[cur]; $('levelInfo').textContent = L ? L.desc || '' : '';
  };
  // Menu d'accueil en onglets (v0.38.0) : Niveaux, Options, Crédits
  for (const t of document.querySelectorAll('#menuTabs .tab')) t.addEventListener('click', () => {
    for (const u of document.querySelectorAll('#menuTabs .tab')) { u.classList.toggle('sel', u === t); $(u.dataset.tab).hidden = u !== t; }
  });
  applyQuality();

  const boot = async () => {
    try {
      await initPhysics(); await initTerrainSimplifier();
      // assets photo CC0 (D-22, go) : sol, sapins, buissons ; ?assets=proc garde le rendu procédural d'avant (comparaison, secours)
      if (new URLSearchParams(location.search).get('assets') !== 'proc') await Promise.all([loadPhotoTextures(renderer), loadFir(renderer).catch((e) => console.warn('sapins indisponibles', e)), loadProps(LEVELS.flatMap((L) => (L.scenery || []).map((d) => d.p).concat(L.grass ? ['grass_medium_02', 'grass_dry'] : [])), renderer)]);
      loadTxt.textContent = 'Chargement des survivants…';
      const assets = await loadAssets((p) => { bar.style.width = Math.round(p * 100) + '%'; });
      game = new Game(renderer, assets, audio, input, hud);
      audio.load('sfx/', '?v=' + VERSION).then((n) => { game.sfxLoaded = n; }); // échantillons en tâche de fond (repli procédural en attendant)
      game.difficulty = store.get('apo.difficulty', 'moyen'); diffLabel();
      game.fx.setPixelRatio(renderer.getPixelRatio()); game.basePR = renderer.getPixelRatio();
      applyQuality();
      // Ligne de visée
      const aimGeo = new THREE.PlaneGeometry(0.035, 1).rotateX(-Math.PI / 2).translate(0, 0, 0.5);
      const aimLine = new THREE.Mesh(aimGeo, new THREE.MeshBasicMaterial({ color: 0xff4a2a, transparent: true, opacity: 0.55, depthWrite: false, blending: THREE.AdditiveBlending }));
      game.scene.add(aimLine); game.aimLine = aimLine;
      loadTxt.textContent = 'Prêt';
      $('btnPlay').disabled = false; $('btnLib').disabled = false;
      // L'accueil ne construit aucun niveau (D-42) : il reste fluide et cliquable ; le niveau choisi se construit au lancement
      game.levels = LEVELS;
      if (new URLSearchParams(location.search).get('bench')) installBench(game, { restart: () => { cur = forced ? forced - 1 : 0; renderLevels(); startLevel(); } }); // banc de horde (?bench=1[&level=n])
      game.onWin = () => { if (cur + 1 > unlocked && cur + 1 < LEVELS.length) { unlocked = cur + 1; store.set('apo.progress', unlocked); renderLevels(); } };
      renderLevels();
      requestAnimationFrame(loop);
    } catch (e) {
      loadTxt.textContent = 'Erreur de chargement : ' + e.message;
      console.error(e);
    }
  };

  // Pause (D-40) : bouton ❚❚, Échap ou P, Start à la manette ; automatique quand la page passe en arrière-plan
  let paused = false;
  const setPause = (on, title = 'Pause') => {
    if (on === paused || (on && game?.state !== 'play')) return;
    paused = on; $('pause').classList.toggle('show', on); $('pauseTitle').textContent = title; audio.duck(on);
    if (on) { $('pauseInfo').textContent = `${LEVELS[cur].name} · difficulté ${game.D.label.toLowerCase()}`; audio.ctx?.suspend?.(); }
    else { audio.ctx?.resume?.(); input.consume(); input.fireHeld = false; last = performance.now(); }
  };
  input.onPause = () => setPause(!paused);
  const FWD = new THREE.Vector3(0, 0, 1);
  let last = performance.now(), slowT = 0, drops = 0;
  const loop = (now) => {
    requestAnimationFrame(loop);
    if (libOpen) { last = now; return; } // bibliothèque plein écran par-dessus : rien à calculer ni à rendre
    if (!game.level || game.state === 'idle') { last = now; return; } // accueil : aucun niveau à simuler ni à rendre
    if (paused) { last = now; input.poll(); return; } // pause : image figée, seule la manette est lue (Start pour reprendre)
    const dt = Math.min(0.1, (now - last) / 1000); last = now;
    hud.tickFps(dt);
    game.frame(dt);
    // ligne de visée
    const h = game.hero, al = game.aimLine;
    al.visible = game.state === 'play' && input.aim.active && !h.dead && h.reloading <= 0 && !h.slide;
    if (al.visible) {
      const sol = h.aimSolution();
      const hit = game.phys.raycast(sol.origin, sol.dir, 16, groups(0xffff, G.STATIC | G.COVER | G.ENEMY | G.PROP | G.GROUND), null, h.shotFilter());
      al.position.copy(sol.origin);
      al.quaternion.setFromUnitVectors(FWD, sol.dir);
      al.scale.z = hit ? hit.toi : 16;
      al.material.color.setHex(sol.target ? 0xffb020 : 0xff4a2a);
      al.material.opacity = sol.target ? 0.85 : 0.5;
    }
    game.render();
    // qualité auto : bascule en économie si le téléphone n'arrive pas à suivre
    // qualité auto : un palier « auto » (résolution réduite, ombres gardées) quand le téléphone décroche, retour à la haute quand il respire.
    // Jamais de coupure automatique des ombres (elles disparaissaient pour toute la session après une grosse horde).
    if (game.state === 'play' && quality !== 'low' && !window.__apoNoAutoQ) { // __apoNoAutoQ : tests headless
      if (quality === 'high') { slowT = hud.fps < 42 ? slowT + dt : Math.max(0, slowT - dt); if (slowT > 4) { quality = 'auto'; drops++; applyQuality(); slowT = 0; } }
      else if (drops < 2) { slowT = hud.fps > 58 ? slowT + dt : 0; if (slowT > 12) { quality = 'high'; applyQuality(); slowT = 0; } } // deux décrochages : on reste en auto
    }
  };

  // Lancer le niveau choisi : message de chargement affiché d'abord (deux frames), construction ensuite, puis la partie
  let starting = false;
  const startLevel = (def = LEVELS[cur]) => {
    if (starting) return; starting = true;
    document.activeElement?.blur?.(); audio.unlock();
    hud.hideEnd(); loadTxt.textContent = `Chargement : ${def.name}…`; $('btnPlay').disabled = true;
    requestAnimationFrame(() => requestAnimationFrame(async () => {
      try { game.start(def); } catch (e) { loadTxt.textContent = 'Erreur de chargement : ' + e.message; console.error(e); starting = false; $('btnPlay').disabled = false; return; }
      game.state = 'idle'; loadTxt.textContent = `Chargement : ${def.name}… préparation de l'affichage`; // le jeu attend la fin de la préchauffe
      try { game.lastPrewarm = await game.prewarm(); } catch (e) { console.warn('préchauffe', e); }
      game.state = 'play'; audio.ambient(def.ambiance?.sound || 'amb_street');
      $('title').classList.add('hide'); document.body.classList.remove('menu');
      loadTxt.textContent = 'Prêt'; $('btnPlay').disabled = false; starting = false; last = performance.now();
      goFull();
    }));
  };
  const play = () => { // depuis l'accueil : niveau choisi ; depuis l'écran de fin : même niveau relancé
    if (!$('title').classList.contains('hide')) return startLevel();
    document.activeElement?.blur?.(); audio.unlock(); hud.hideEnd(); game.start();
    game.state = 'idle'; game.prewarm().catch(() => {}).finally(() => { game.state = 'play'; last = performance.now(); }); // même préchauffe au redémarrage
  };
  $('btnPlay').addEventListener('click', play);
  input.onMenuConfirm = () => { // manette : A lance ou relance la partie depuis l'écran affiché
    if (libOpen) return;
    if (!$('title').classList.contains('hide') && !$('btnPlay').disabled) play();
    else if ($('end').classList.contains('show')) ($('btnNext').style.display === 'none' ? play : () => $('btnNext').click())();
  };
  $('btnRestart').addEventListener('click', play);
  // plein écran : redemandé à la reprise (un passage portrait/paysage ou un retour Android le fait souvent perdre) ; geste utilisateur requis
  const goFull = () => { if (!document.fullscreenElement) try { document.documentElement.requestFullscreen?.().catch(() => {}); } catch { /* refusé */ } };
  $('btnResume').addEventListener('click', () => { setPause(false); goFull(); });
  $('btnFull').addEventListener('click', () => { goFull(); }); $('btnFullT').addEventListener('click', () => { goFull(); });
  $('btnPauseRestart').addEventListener('click', () => { setPause(false); game.start(); });
  $('btnPauseMenu').addEventListener('click', () => { // retour à l'accueil : la partie s'arrête, rien n'est reconstruit
    setPause(false); game.state = 'idle'; audio.ambient(null);
    $('title').classList.remove('hide'); document.body.classList.add('menu'); renderLevels();
  });
  // difficulté : facile, moyen (réglages d'origine), difficile ; mémorisée ; le niveau du menu est reconstruit avec
  const DIFFS = ['facile', 'moyen', 'difficile'];
  const diffLabel = () => { $('btnDiff').textContent = `Difficulté : ${game ? game.D.label.toLowerCase() : 'moyen'}`; };
  $('btnDiff').addEventListener('click', () => {
    if (!game) return;
    game.difficulty = DIFFS[(DIFFS.indexOf(game.difficulty) + 1) % 3]; store.set('apo.difficulty', game.difficulty); diffLabel(); // appliquée au prochain lancement
  });
  // Bibliothèque des textures et modèles : bundle séparé (library.js), chargé au premier clic seulement ; rien au démarrage
  const openLibrary = () => {
    if (libOpen) return;
    libOpen = true; $('title').classList.add('hide');
    const back = (msg) => { libOpen = false; $('title').classList.remove('hide'); if (msg) loadTxt.textContent = msg; };
    const go = () => { try { window.APO_LIBRARY.open({ onClose: () => back() }); } catch (e) { console.warn(e); back('Bibliothèque indisponible'); } };
    if (window.APO_LIBRARY) return go();
    const s = document.createElement('script'), r = window.__THREE__;
    delete window.__THREE__; // le bundle embarque son propre Three.js : pas d'avertissement « Multiple instances »
    s.src = 'library.js?v=' + VERSION;
    s.onload = () => { window.__THREE__ = r; go(); };
    s.onerror = () => { window.__THREE__ = r; s.remove(); back('Bibliothèque indisponible ici (library.js non servi)'); };
    document.head.appendChild(s);
  };
  $('btnLib').addEventListener('click', openLibrary);
  $('btnNext').addEventListener('click', () => { // niveau suivant : construit puis joué tout de suite
    if (cur + 1 >= LEVELS.length) return;
    cur++; renderLevels(); game.start(LEVELS[cur]); hud.hideEnd(); last = performance.now();
  });
  const toggleQuality = () => {
    quality = quality === 'low' ? 'high' : 'low';
    try { localStorage.setItem('apo.quality', quality); } catch { /* stockage indisponible */ }
    applyQuality();
  };
  $('btnQuality').addEventListener('click', toggleQuality); $('btnQuality2').addEventListener('click', toggleQuality);
  // réglages en jeu (roue crantée) : perfs à l'écran, masquées par défaut (D-43)
  const perfLabel = () => { $('btnPerf').textContent = $('btnPerfT').textContent = hud.perf ? 'Perfs : oui' : 'Perfs : non'; };
  hud.setPerf(store.get('apo.perf', '0') === '1' || !!new URLSearchParams(location.search).get('bench')); perfLabel();
  const togglePerf = () => { hud.setPerf(!hud.perf); store.set('apo.perf', hud.perf ? '1' : '0'); perfLabel(); };
  $('btnPerf').addEventListener('click', togglePerf); $('btnPerfT').addEventListener('click', togglePerf);
  // volumes (v0.38.0) : effets (bus effets et voix) et ambiance, 100 / 70 / 40 / 0 %
  const VOLS = [1, 0.7, 0.4, 0];
  const volLabel = () => { $('btnSfxVol').textContent = `Effets : ${Math.round(audio.volSfx * 100)} %`; $('btnAmbVol').textContent = `Ambiance : ${Math.round(audio.volAmb * 100)} %`; };
  audio.setVolumes(+store.get('apo.vsfx', '1'), +store.get('apo.vamb', '1')); volLabel();
  const nextVol = (v) => VOLS[(VOLS.findIndex((x) => Math.abs(x - v) < 0.01) + 1) % VOLS.length];
  $('btnSfxVol').addEventListener('click', () => { audio.setVolumes(nextVol(audio.volSfx), audio.volAmb); store.set('apo.vsfx', String(audio.volSfx)); volLabel(); audio.unlock(); audio.play('reload'); });
  $('btnAmbVol').addEventListener('click', () => { audio.setVolumes(audio.volSfx, nextVol(audio.volAmb)); store.set('apo.vamb', String(audio.volAmb)); volLabel(); });
  const press = (el, fn) => {
    el.addEventListener('touchstart', (e) => { e.preventDefault(); e.stopPropagation(); fn(); }, { passive: false });
    el.addEventListener('mousedown', (e) => { e.stopPropagation(); fn(); });
  };
  press($('btnReload'), () => { input.reloadTap = true; });
  for (const k of ['pistol', 'shotgun', 'rifle', 'rpg']) press($('btnW' + k), () => { input.switchTap = true; input.switchTo = k; });
  press($('btnGear'), () => setPause(true, 'Réglages'));
  press($('btnSlide'), () => { input.slideTap = true; });
  press($('btnLure'), () => { input.lureTap = true; });
  press($('btnMelee'), () => { input.meleeTap = true; });
  press($('btnPause'), () => setPause(true));
  const vibeLabel = () => { $('btnVibe').textContent = $('btnVibe2').textContent = vibrationOn() ? 'Vibration : oui' : 'Vibration : non'; };
  vibeLabel();
  const toggleVibe = () => { setVibration(!vibrationOn()); vibeLabel(); vibrate(40); };
  $('btnVibe').addEventListener('click', toggleVibe); $('btnVibe2').addEventListener('click', toggleVibe);
  addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); game?.resize(); });
  document.addEventListener('visibilitychange', () => { last = performance.now(); if (document.hidden) setPause(true); else if (!paused) audio.ctx?.resume?.(); }); // arrière-plan : pause
  renderer.domElement.addEventListener('webglcontextlost', (e) => { e.preventDefault(); hud.toast('Affichage perdu, rechargement…'); });
  renderer.domElement.addEventListener('webglcontextrestored', () => location.reload());
  boot();
}
