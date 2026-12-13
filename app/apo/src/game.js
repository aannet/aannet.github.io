import * as THREE from 'three';
import { buildPickups } from './pickups.js';
import { Dismember } from './dismember.js';
import { Physics } from './physics.js';
import { Destruction } from './destruction.js';
import { Ragdolls } from './ragdoll.js';
import { FX } from './fx.js';
import { buildLevel } from './levelkit.js';
import { Director } from './director.js';
import { Terrain } from './terrain.js';
import { PSXKit } from './psxkit.js';
import { Hero, ENEMIES } from './actors.js';
import { Thrown } from './thrown.js';
import { Rockets } from './rockets.js';
import { Hazards } from './hazards.js';
import { DIFFICULTY, SHADOWS } from './config.js';
import { Horde } from './horde.js';
import { CharPool } from './assets.js';
import { DT, MAX_SUBSTEPS, BARREL, G, groups } from './config.js';
import { vibrate } from './haptics.js';

// Halos des lampadaires (nuit) : un seul nuage de points additif, aucun éclairage réel
function makeHalos(lights, night) {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,236,200,1)'); g.addColorStop(0.25, 'rgba(255,200,130,.55)'); g.addColorStop(1, 'rgba(255,170,90,0)');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  const geo = new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(lights.flatMap((l) => [l.x, l.y - 0.05, l.z]), 3));
  const mat = new THREE.PointsMaterial({ map: new THREE.CanvasTexture(c), size: night.halo ?? 2.6, sizeAttenuation: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false });
  const p = new THREE.Points(geo, mat); p.frustumCulled = false; return p;
}
const _v = new THREE.Vector3(), _sph = new THREE.Sphere(new THREE.Vector3(), 1.8), _pm = new THREE.Matrix4();

// Orchestration d'une partie : monde, rencontres, résolution des tirs et explosions.
const _blobM = new THREE.Matrix4(), _blobP = new THREE.Vector3(), _blobS = new THREE.Vector3(), _blobQ = new THREE.Quaternion(), _blobAx = new THREE.Vector3(0, 1, 0);
function makeBlobs() {
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d');
  const gr = x.createRadialGradient(32, 32, 2, 32, 32, 31); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(0.45, 'rgba(0,0,0,.75)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = gr; x.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  const mat = new THREE.MeshBasicMaterial({ map: tex, color: 0x000000, transparent: true, opacity: 0.55, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: true });
  const geo = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2);
  const B = new THREE.InstancedMesh(geo, mat, 128); B.count = 0; B.frustumCulled = false; B.renderOrder = 1; B.userData.own = true; B.name = 'blobs';
  return B;
}
export class Game {
  constructor(renderer, assets, audio, input, hud) {
    this.renderer = renderer; this.assets = assets; this.audio = audio; this.input = input; this.hud = hud;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x3a3236);
    this.scene.fog = new THREE.Fog(0x3a3236, 16, 38);
    this.camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.5, 90);
    this._lights();
    this.actorsRoot = new THREE.Group(); this.scene.add(this.actorsRoot);
    this.blobs = makeBlobs(); this.scene.add(this.blobs);
    this.fx = new FX(this.scene);
    this.camTarget = new THREE.Vector3(); this.camPos = new THREE.Vector3();
    this.raycaster = new THREE.Raycaster();
    this.acc = 0; this.time = 0; this.state = 'idle';
    if (typeof window !== 'undefined') window.__apo = this; // tests et outils : accessible dès l'accueil
  }

  applyAmbiance(a) {
    this.scene.background.set(a.bg); this.scene.fog.color.set(a.fog[0]); this.scene.fog.near = a.fog[1]; this.scene.fog.far = a.fog[2];
    this.hemi.color.set(a.hemi[0]); this.hemi.groundColor.set(a.hemi[1]); this.hemi.intensity = a.hemi[2];
    const hl = a.night?.heroLight; this.heroLight.intensity = hl ? hl.intensity ?? 7 : 0; if (hl?.color) this.heroLight.color.set(hl.color); this.heroLight.distance = hl?.distance ?? 9;
    this.sun.color.set(a.sun.color); this.sun.intensity = a.sun.intensity; this.sunOffset = a.sun.offset;
    if ('intensity' in this.sun.shadow) this.sun.shadow.intensity = a.sun.shadow;
    this.renderer.toneMappingExposure = a.exposure;
  }

  _lights() {
    const hemi = new THREE.HemisphereLight(0xa7b4cc, 0x4a3a30, 1.9); this.scene.add(hemi); this.hemi = hemi; this.sunOffset = [-5, 18, -4];
    const sun = new THREE.DirectionalLight(0xffb57e, 2.8);
    sun.position.set(-5, 18, -4); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    const s = sun.shadow.camera; s.left = -16; s.right = 16; s.top = 16; s.bottom = -16; s.near = 1; s.far = 50;
    sun.shadow.bias = -0.0008; sun.shadow.normalBias = 0.03;
    this.scene.add(sun, sun.target); this.sun = sun;
    // lumière qui suit le héros (niveaux de nuit) : toujours présente, éteinte le jour, pour que le nombre de lumières
    // ne change jamais (sinon tous les shaders recompilent au changement de niveau)
    this.heroLight = new THREE.PointLight(0xffd9a8, 0, 9, 1.6); this.scene.add(this.heroLight);
  }

  // def : définition de niveau (levels/*.js) ; sans argument, rejoue le niveau courant
  start(def = this.def) {
    this.cleanup(); this.def = def; this.hud.onStart?.(); this.starts = (this.starts || 0) + 1;
    this.crowd = false; this._crowdT = 0; if (this.renderer) this._applyPR(); // nouvelle partie : résolution pleine
    this.phys = new Physics();
    this.cc = this.phys.world.createCharacterController(0.02);
    this.cc.setApplyImpulsesToDynamicBodies(true);
    this.cc.setCharacterMass(75);
    this.cc.setSlideEnabled(true);
    this.terrain = new Terrain({ ...def.terrain }); // copie : buildLevel enveloppe paintMarks/paintGrowth, sans empiler les enveloppes à chaque relance
    const hAt = (x, z) => this.terrain.heightAt(x, z);
    this.fx.ground = hAt;
    this.psx = this.psx || new PSXKit(this.assets.psx);
    this.dest = new Destruction(this.scene, this.phys, hAt, this.psx);
    this.dest.decals = this.fx.decals;
    this.burning = []; this.dest.onBurn = (p, t) => this.burning.push({ p: p.clone(), t }); // voitures en feu après une explosion
    this.dest.onExplode = (p) => this.explode(p);
    this.dest.onCoverChanged = () => { this.navDirty = true; };
    this.dest.after = (s, fn) => this.after(s, fn);
    this.ragdolls = new Ragdolls(this.phys); this.ragdolls.heightAt = hAt;
    (this.dismember ||= new Dismember(this)).reset(); // membres détachés du niveau précédent : leurs corps physiques partent avec le monde
    const lvl = buildLevel(def, { scene: this.scene, phys: this.phys, dest: this.dest, terrain: this.terrain, psx: this.psx });
    this.applyAmbiance(def.ambiance);
    this.level = lvl; this.pickups = lvl.pickups; this.grid = lvl.grid; this.fires = lvl.fires;
    if (lvl.lights?.length) lvl.root.add(makeHalos(lvl.lights, def.ambiance.night));
    if (!this.charPool) { this.charPool = new CharPool(this.assets); this.charPool.prewarm(16); } // réserve de zombies, gardée d'un niveau à l'autre
    this.horde?.dispose(); this.horde = new Horde(this); // bruit, appels de Coureurs, leurres
    this.thrown?.dispose(); this.thrown = new Thrown(this); // objets lancés (lot 2)
    this.rockets?.dispose(); this.rockets = new Rockets(this); // roquettes (v0.33.0)
    this.hazards?.dispose(); this.hazards = new Hazards(this); // nuages toxiques (lot 3)
    this.hero = new Hero(this, def.start.x, def.start.z);
    this.hero.yaw = def.start.yaw || 0;
    this.enemies = []; this.spawnQ = []; this.emitters = (def.emitters || []).map((e) => ({ ...e, p: new THREE.Vector3(...e.at), acc: 0 }));
    this.director = new Director(this, def.script, lvl.doors);
    this.navDirty = true; this.navT = 0;
    this.kills = 0; this.time = 0; this.acc = 0;
    this.camTarget.set(this.hero.pos.x, this.hero.pos.y + 0.8, this.hero.pos.z + 2);
    this.camPos.copy(this.camTarget).add(this._camOffset());
    this.state = 'play';
    this.input.consume(); this.input.fireHeld = false; this.hitStop = 0; this.fx.shake = 0; this.timers = []; // rien de la partie précédente
    this.director.update(0); // événements de départ : objectif, ennemis en place
    if (typeof window !== 'undefined') window.__apo = this;
  }

  cleanup() {
    if (!this.phys) return;
    for (const e of this.enemies) e.dispose();
    this.hero.dispose();
    this.scene.remove(this.level.root, this.dest.root);
    const disposeTree = (r) => r.traverse((o) => {
      if (o.isInstancedMesh && !o.userData.own) { o.dispose(); return; } // géométrie partagée (bibliothèque PSX)
      if (o.geometry && o.geometry.userData.shared) return;
      o.geometry?.dispose();
      const free = (t) => { if (t?.isTexture && !t.userData.shared) t.dispose(); }; // textures de session (procédurales, PSX) gardées
      for (const m of [].concat(o.material || [])) { if (m.map && m.map.userData.psx) { m.dispose(); continue; } free(m.map); m.userData.u && Object.values(m.userData.u).forEach((u) => free(u.value)); m.dispose(); }
    });
    disposeTree(this.level.root); disposeTree(this.dest.root);
    this.fx.reset();
    this.dest.dead = true;
    this.phys.world.removeCharacterController(this.cc);
    this.phys.free(); this.phys = null;
  }

  // apparitions en file : SPAWN_PER_FRAME par frame, pour qu'une vague ne bloque pas une frame entière (banc S23 : 54 à 119 ms)
  queueSpawn(s, group, dormant = false) { group.pending = (group.pending || 0) + 1; this.spawnQ.push([s, group, dormant]); }
  _spawnQueue() { for (let n = 0; n < 2 && this.spawnQ.length; n++) { const [s, g, d] = this.spawnQ.shift(); g.pending--; this.spawn(s, g, d); } }
  // [kind, x, z, femme] dans un groupe du directeur
  spawn([kind, x, z, f], group, dormant = false) {
    const make = ENEMIES[kind]; if (!make) throw new Error(`type d'ennemi inconnu : ${kind}`);
    [x, z] = this.freeSpot(x, z); // point d'apparition dans un obstacle (voiture, mur de terrasse) : déplacé sur la cellule libre la plus proche
    const e = make(this, x, z, !!f, dormant);
    e.hp = Math.round(e.hp * this.D.hp); e.hp0 = e.hp; // PV selon la difficulté
    e.encounter = group; group.members.push(e); this.enemies.push(e); return e;
  }
  // Préchauffe (v0.34.0) : compile les shaders et envoie toutes les textures du niveau au GPU pendant l'écran de chargement.
  // Sans elle, le premier rendu du niveau 3 figeait le jeu ~5 s sur S23 (banc : « pic d'apparition » de 4,8 à 5,2 s).
  async prewarm(maxMs = 9000) {
    const R = this.renderer, t0 = performance.now(), texs = new Set();
    this.scene.traverse((o) => { const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : []; for (const m of ms) for (const k in m) { const v = m[k]; if (v && v.isTexture) texs.add(v); } });
    for (const t of texs) { R.initTexture(t); if (performance.now() - t0 > maxMs) break; }
    // v0.34.2 : zombies de la réserve posés un instant devant le héros, visibles et portant ombre. compileAsync ne compile que la
    // couleur ; le programme d'ombre des maillages animés n'était compilé qu'au premier zombie proche (gel de ~4 s sur S23 au banc).
    const temp = [];
    if (this.charPool && this.hero) for (const k of ['m', 'f']) { const ch = this.charPool.free[k][0]; if (!ch) continue;
      ch.root.position.set(this.hero.pos.x + (k === 'm' ? 1.2 : -1.2), this.hero.pos.y, this.hero.pos.z + 2.5); ch.root.visible = true;
      ch.root.traverse((o) => { if (o.isMesh) { o._cs = o.castShadow; o.castShadow = true; } }); this.actorsRoot.add(ch.root); temp.push(ch); }
    const p0 = R.info.programs?.length || 0;
    try { await Promise.race([R.compileAsync(this.scene, this.camera), new Promise((r) => setTimeout(r, Math.max(0, maxMs - (performance.now() - t0))))]); } catch { /* compileAsync absent : rendu normal */ }
    this.renderer.render(this.scene, this.camera); // un rendu complet hors écran de jeu (ombres comprises)
    for (const ch of temp) { this.actorsRoot.remove(ch.root); ch.root.traverse((o) => { if (o.isMesh) o.castShadow = o._cs; }); }
    return { textures: texs.size, programs: (R.info.programs?.length || 0) - p0, ms: Math.round(performance.now() - t0) };
  }
  // Ombres de contact (v0.32.0) : un disque sombre sous chaque personnage vivant près du champ. Sous un toit (halle), l'ombre
  // portée du personnage tombe dans l'ombre du toit et disparaît (même gris) ; le disque, lui, reste lisible partout. 1 draw call.
  _blobs() {
    const B = this.blobs, m = _blobM; let n = 0;
    const put = (a, r) => {
      if (n >= B.instanceMatrix.count || !this.inView(a.pos, 3)) return;
      _blobP.set(a.pos.x, a.pos.y + 0.05, a.pos.z); _blobS.set(r, 1, r * 0.85);
      m.compose(_blobP, _blobQ.setFromAxisAngle(_blobAx, a.yaw || 0), _blobS); B.setMatrixAt(n++, m);
    };
    if (this.hero && !this.hero.dead) put(this.hero, 0.62);
    for (const e of this.enemies) if (!e.dead && !e.gone) put(e, 0.6 * (e.r || 0.35) / 0.35);
    B.count = n; B.instanceMatrix.needsUpdate = true;
  }
  // Cellule praticable la plus proche (anneaux de 0,5 m jusqu'à rMax), hors couvert et hors collider statique.
  freeSpot(x, z, rMax = 6) {
    const g = this.grid; if (!g) return [x, z];
    const W = this.phys.world, FLT = groups(0xffff, G.STATIC | G.COVER), P = { x: 0, y: 0, z: 0 };
    const free = (px, pz) => {
      const k = g.idx(px, pz); if (k < 0 || g.block[k] || g.dyn[k]) return false;
      let n = 0; P.x = px; P.z = pz; P.y = this.terrain.heightAt(px, pz) + 1; W.intersectionsWithPoint(P, () => { n++; return false; }, undefined, FLT);
      return n === 0;
    };
    if (free(x, z)) return [x, z];
    for (let r = 0.5; r <= rMax; r += 0.5) {
      const n = Math.max(8, Math.round(r * 8));
      for (let i = 0; i < n; i++) { const a = (i / n) * 6.2832, px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r; if (free(px, pz)) return [px, pz]; }
    }
    return [x, z];
  }
  // Points praticables hors champ à [rMin, rMax] m de chemin du héros (appels de la horde, embuscades, retardataires).
  spotsAround(n, rMin = 14, rMax = 26, tries = 400) {
    const g = this.grid, h = this.hero, out = [];
    for (let i = 0; i < tries && out.length < n; i++) {
      const an = Math.random() * 6.2832, r = rMin + Math.random() * (rMax - rMin), x = h.pos.x + Math.sin(an) * r, z = h.pos.z + Math.cos(an) * r, k = g.idx(x, z);
      if (k < 0 || g.block[k] || g.dyn[k]) continue;
      const d = g.dist[k] * g.cell; if (d < rMin || d > rMax * 1.3) continue;
      if (this.inView(_v.set(x, this.terrain.heightAt(x, z), z), 2)) continue;
      out.push([x, z]);
    }
    return out;
  }
  // Retardataire : déplacé hors champ près du héros, réveillé.
  recall(e) {
    const s = this.spotsAround(1); if (!s.length) return false;
    const [x, z] = s[0], y = this.terrain.heightAt(x, z);
    e.body.setTranslation({ x, y: y + e.y0, z }, true); e.body.setNextKinematicTranslation({ x, y: y + e.y0, z }); e.pos.set(x, y, z); e.char.root.position.set(x, y, z);
    e.wake?.(); return true;
  }
  // campagne : liste des niveaux fournie par main.js (bouton « Niveau suivant »)
  get hasNext() { const L = this.levels || [], i = L.indexOf(this.def); return i >= 0 && i < L.length - 1; }

  _camOffset() {
    const portrait = innerHeight > innerWidth;
    return portrait ? _v.set(0, 12.5, -8.8) : _v.set(0, 8.6, -7.0);
  }

  screenToGround(x, y) {
    this.raycaster.setFromCamera({ x: (x / innerWidth) * 2 - 1, y: -(y / innerHeight) * 2 + 1 }, this.camera);
    const p = new THREE.Vector3();
    return this.raycaster.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), -(this.hero.pos.y + 1.3)), p) ? p : null;
  }

  // ---------- Boucle ----------
  frame(dt) {
    if (!this.phys) return;
    if (this.hitStop > 0) { this.hitStop -= dt; dt *= 0.08; } // arrêt sur image bref à chaque élimination
    const P = this.prof; if (P) P.start();
    this.input.poll();
    this._timers(dt);
    this._spawnQueue(); if (P) P.mark('entrées');
    if (this.state !== 'play' && this.state !== 'dead') this.input.consume(); // un appui sur un écran ne se reporte pas sur la partie suivante
    if (this.state === 'play' || this.state === 'dead') {
      // v0.35.1 : une frame d'affichage à ±2 ms de 1/60 s compte pour 1/60 s pile. Sans ça, la gigue du vsync faisait alterner 0 et 2 pas
      // physiques : banc v0.35.0, les frames lentes portaient un pas d'ennemis et de physique en plus (+2,7 et +1,5 ms).
      if (Math.abs(dt - DT) < 0.002) dt = DT;
      this.acc += Math.min(dt, 0.1);
      let n = 0;
      while (this.acc >= DT && n < MAX_SUBSTEPS) {
        this.tick(DT); this.phys.step(); this.acc -= DT; n++;
        for (const e of this.enemies) e.syncPos(); if (P) P.mark('physique');
        this.hero.syncPos();
        this.input.consume();
      }
      if (n === MAX_SUBSTEPS) this.acc = 0;
      this.phys.interpolate(this.acc / DT);
    }
    // visuels à la fréquence d'affichage
    this._shadowBudget(dt);
    this.audio.at(this.hero.pos.x, this.hero.pos.z);
    this.hero.updateVisual(dt);
    for (const e of this.enemies) if (!e.gone) e.updateVisual(dt);
    this._blobs(); if (P) P.mark('visuels');
    this.ragdolls.pose();
    this.dismember.update(dt);
    this.horde.flyStep(dt);
    this.fx.update(dt);
    this.dest.update(dt);
    for (const em of this.emitters) { em.acc += dt * em.rate; while (em.acc >= 1) { em.acc--; this.fx[em.fx](em.p); } }
    for (let i = this.burning.length - 1; i >= 0; i--) {
      const b = this.burning[i]; b.t -= dt;
      if (b.t <= 0) { this.burning.splice(i, 1); continue; }
      const k = Math.min(1, b.t / 3);
      b.acc = (b.acc || 0) + dt * 80; while (b.acc >= 1) { b.acc--; this.fx.carFire(b.p, k); } // cadence par seconde, pas par frame
    }
    for (const f of this.fires) { f.acc = (f.acc || 0) + dt * 60; while (f.acc >= 1) { f.acc--; this.fx.fireSmoke(f.p); } }
    for (const p of this.pickups) if (!p.taken) { p.obj.rotation.y += dt * 1.5; p.obj.position.y = p.y0 + Math.sin(this.time * 3 + p.x) * 0.04; }
    if (P) P.mark('effets');
    if (this.heroLight.intensity) this.heroLight.position.set(this.hero.pos.x, this.hero.pos.y + 2.4, this.hero.pos.z + 0.6);
    this._camera(dt);
    this.hud.update(this); if (P) P.mark('caméra+hud');
  }
  // Résolution (D-50) : basePR (réglage Qualité, posé par main.js) ; en foule, plafonnée à SHADOWS.crowdPR. La foule masque la différence.
  _applyPR() {
    const base = this.basePR || this.renderer.getPixelRatio(), pr = this.crowd ? Math.min(base, SHADOWS.crowdPR) : base;
    if (Math.abs(this.renderer.getPixelRatio() - pr) > 0.01) { this.renderer.setPixelRatio(pr); this.fx.setPixelRatio(pr); }
  }
  // Budget d'ombres (D-49) : recalculé toutes les 0,3 s. Calme : chaque ennemi près du champ porte son ombre. Foule : seuls les
  // SHADOWS.keep plus proches du héros la portent ; les autres gardent le disque de contact (Game._blobs). Hystérésis crowd / calm.
  _shadowBudget(dt) {
    if ((this._sbT = (this._sbT || 0) - dt) > 0) return; this._sbT = SHADOWS.every;
    const h = this.hero, vis = [];
    for (const e of this.enemies) if (!e.gone && !e.dead && this.inView(e.pos, 3)) vis.push(e); // même marge que les ombres portées (v0.35.1)
    this._crowdT = (this._crowdT || 0) + SHADOWS.every;
    const want = this.crowd ? vis.length > SHADOWS.calm : vis.length > SHADOWS.crowd;
    // v0.36.1 : entrer en foule vite (0,6 s), en sortir lentement (3 s) ; avant, 3 s dans les deux sens, et chaque début de partie restait 3 s au calme
    if (want !== !!this.crowd && this._crowdT >= (want ? SHADOWS.enter : SHADOWS.hold)) { this.crowd = want; this._crowdT = 0; this._applyPR(); }
    if (!this.crowd) { for (const e of this.enemies) e.shadowOk = true; return; }
    for (const e of vis) e._d2 = (e.pos.x - h.pos.x) ** 2 + (e.pos.z - h.pos.z) ** 2;
    vis.sort((a, b) => a._d2 - b._d2);
    for (const e of this.enemies) e.shadowOk = false;
    for (let i = 0; i < Math.min(SHADOWS.keep, vis.length); i++) vis[i].shadowOk = true;
  }

  tick(dt) {
    this.time += dt;
    const h = this.hero, P = this.prof;
    h.update(dt, this.input); if (P) P.mark('héros');
    // champ de flux : recalcul périodique
    this.navT -= dt;
    if (this.navT <= 0) {
      if (this.navDirty) { this.grid.setDynamic(this.dest.covers.map((c) => this.dest.coverWorldRect(c)).filter(Boolean).map((r) => [r[0] + 0.1, r[1] + 0.1, r[2] - 0.1, r[3] - 0.1])); this.navDirty = false; }
      this.grid.compute(h.pos.x, h.pos.z); this.navT = 0.3;
    }
    if (P) P.mark('grille');
    this._separate(); if (P) P.mark('séparation');
    for (const e of this.enemies) if (!e.gone) e.update(dt);
    for (const e of this.enemies) if (!e.dead && (e.sepX || e.sepZ) && Math.abs(e.sepX) + Math.abs(e.sepZ) > 0.004) e.move(0, 0); // immobiles mais serrés : la poussée seule
    if (P) P.mark('ennemis');
    this.ragdolls.update(dt); if (P) P.mark('ragdolls');
    this.director.update(dt);
    if (this.state === 'play') this.horde.update(dt);
    this.thrown.update(dt); this.rockets.update(dt); this.hazards.update(dt); if (P) P.mark('script+horde');
  }

  _camera(dt) {
    const h = this.hero;
    const lead = h.peeking || this.input.aim.active ? 2.2 : 1.2;
    const fwd = this.input.aim.active ? h.aimDir : _v.set(Math.sin(h.yaw), 0, Math.cos(h.yaw));
    const tx = h.char.root.position.x + fwd.x * lead, tz = h.char.root.position.z + fwd.z * lead + 0.6;
    this.camTarget.x += (tx - this.camTarget.x) * Math.min(1, dt * 6);
    this.camTarget.z += (tz - this.camTarget.z) * Math.min(1, dt * 6);
    this.camTarget.y += (h.char.root.position.y + 0.8 - this.camTarget.y) * Math.min(1, dt * 5);
    const off = this._camOffset();
    this.camPos.copy(this.camTarget).add(off);
    const s = this.fx.shake;
    this.camera.position.set(this.camPos.x + (Math.random() - 0.5) * s, this.camPos.y + (Math.random() - 0.5) * s, this.camPos.z + (Math.random() - 0.5) * s);
    this.camera.lookAt(this.camTarget);
    const fov = innerHeight > innerWidth ? 50 : 46;
    if (this.camera.fov !== fov) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
    const so = this.sunOffset;
    this.sun.position.set(this.camTarget.x + so[0], this.camTarget.y + so[1], this.camTarget.z + so[2]);
    this.sun.target.position.copy(this.camTarget);
  }

  // ---------- Combat ----------
  // Impact sur un ennemi : gerbe (splash > 1 pour une salve), sang au mur derrière, dégâts, recul (power)
  hitEnemy(actor, point, normal, dir, dmg, { splash = 1, power = 0, fromHero = true, melee = false, close = false } = {}) {
    actor._byHero = fromHero; actor._close = close; actor._hitMelee = melee; // auteur et nature du dernier coup
    if (actor.deflect?.(dir, power, melee, close)) { this.fx.impact(point, normal, 'metal'); if (!this.audio.play('twang', { x: point.x, z: point.z, vol: 0.6, gap: 0.1 })) this.audio.impact(); if (fromHero) this.hud.hitMarker(false); dmg *= actor.C.front; }
    else { this.fx.impact(point, normal, 'flesh', dir); this.audio.flesh(); }
    if (splash > 1) this.fx.splash(point, dir, splash - 1);
    const back = this.phys.raycast(point.clone().addScaledVector(dir, 0.45), dir, 2.4 + power, groups(0xffff, G.STATIC | G.COVER));
    if (back && Math.abs(back.normal.y) < 0.6) { const hb = this.fx.wallBlood(back.point, back.normal, dir); if (back.owner?.type === 'chunk') (back.owner.chunk.holes ||= []).push(hb); }
    if (fromHero) this.fx.shake = Math.max(this.fx.shake, 0.06 + power * 0.06);
    const wasAlive = !actor.dead;
    actor._lastHit = point; actor._lastHitT = this.time; // point d'impact : membre touché (démembrement)
    actor.damage(dmg, dir, false, power);
    if (wasAlive && actor.dead && !fromHero) this.fx.kill(point, dir);
    else if (wasAlive && actor.dead) { this.fx.kill(point, dir); this.hitStop = power > 0 ? 0 : 0.05; /* pas d'arrêt sur image sur une salve : le corps part dans la même frame */ this.fx.shake = Math.max(this.fx.shake, 0.14 + power * 0.08); }
    if (fromHero) this.hud.hitMarker(actor.dead);
  }
  // butin d'un humain tué : posé au sol en éventail autour du corps (ramassé comme les autres)
  dropLoot(x, z, kinds) {
    kinds.forEach((k, i) => { const a = i * 2.1 + Math.random(), r = 0.5 + 0.25 * i, [px0, pz0] = this.freeSpot(x + Math.cos(a) * r, z + Math.sin(a) * r, 2); this.pickups.push(...buildPickups([[k, px0, pz0]], this.level.root, (px, pz) => this.terrain.heightAt(px, pz))); });
  }

  resolveHit(hit, dir, dmg, shooter, { quiet = false } = {}) {
    const o = hit.owner;
    if (o?.type === 'enemy') {
      if (shooter === this.hero) this.hero.hits++;
      this.hitEnemy(o.actor, hit.point, hit.normal, dir, dmg, { fromHero: shooter === this.hero });
    } else if (o?.type === 'chunk') {
      const kind = o.chunk.cover.type === 'crate' ? 'wood' : o.chunk.cover.type === 'car' ? 'metal' : 'dust';
      this.fx.impact(hit.point, hit.normal, kind); if (!quiet) this.audio.impact();
      if (o.chunk.car) { // impact projeté sur la carrosserie (le collider de section déborde de la tôle)
        this._ray ||= new THREE.Raycaster();
        this._ray.set(hit.point.clone().addScaledVector(dir, -0.6), dir); this._ray.far = 1.8;
        const it = this._ray.intersectObject(o.chunk.car, true)[0];
        if (it) { const n = it.face.normal.clone().transformDirection(it.object.matrixWorld); if (n.dot(dir) > 0) n.negate(); (o.chunk.holes ||= []).push(this.fx.hole(it.point, n, kind)); }
      } else (o.chunk.holes ||= []).push(this.fx.hole(hit.point, hit.normal, kind));
      this.dest.damageChunk(o.chunk, dmg, dir);
    } else if (o?.type === 'barrel') {
      this.fx.impact(hit.point, hit.normal, 'metal'); if (!this.audio.play('twang', { x: hit.point.x, z: hit.point.z, vol: 0.5, gap: 0.12 })) this.audio.impact();
      o.prop.body.applyImpulseAtPoint({ x: dir.x * 2, y: 0.5, z: dir.z * 2 }, hit.point, true);
      this.dest.damageBarrel(o.prop, dmg);
    } else {
      this.fx.impact(hit.point, hit.normal, 'dust'); if (!quiet) this.audio.impact();
      const body = hit.col.parent();
      if (body && body.isDynamic()) body.applyImpulseAtPoint({ x: dir.x * 1.5 * body.mass(), y: 0.4 * body.mass(), z: dir.z * 1.5 * body.mass() }, hit.point, true);
      else this.fx.hole(hit.point, hit.normal, 'dust'); // décor statique et sol : l'impact reste
    }
  }

  explode(p, X = BARREL) { // X : baril par défaut, ou roquette (WEAPONS.rpg : radius, damage, heroDamage, impulse)
    this.fx.explosion(p); this.audio.explosion(); this.horde.noise(p.x, p.z, X.noise || 3);
    this.dest.blast(p, X.radius, X.impulse);
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.pos.x - p.x, e.pos.z - p.z);
      if (d > X.radius) continue;
      const k = 1 - d / X.radius;
      const away = _v.set(e.pos.x - p.x, 0, e.pos.z - p.z).normalize().clone(), was = !e.dead;
      e._byHero = true; e.damage(X.damage * (0.35 + 0.65 * k), away, true);
      // le souffle laisse aussi du sang : gerbe et flaque à l'endroit où le zombie est pris
      const at = new THREE.Vector3(e.pos.x, e.pos.y + 0.9, e.pos.z);
      if (was && e.dead) { this.fx.kill(at, away); this.fx.splash(at, away, 1.2); } else if (!e.dead) this.fx.splash(at, away, 0.7);
      if (!e.dead) e.wake?.();
    }
    const h = this.hero;
    const dh = Math.hypot(h.pos.x - p.x, h.pos.z - p.z);
    if (dh < X.radius) h.damage(X.heroDamage * (1 - dh / X.radius), p);
    else if (dh < 16) vibrate([90 - dh * 4, 30, 50 - dh * 2]);
    this.navDirty = true;
  }

  onEnemyKilled(e) { if (e._byHero) this.kills++; // seules les éliminations du héros (tir, mêlée, objet, explosion) comptent
    if (e.kind === 'zombie' && e._byHero) this._ammoAssist(e);
    if (e.kind === 'zombie') this.audio.groan(0, 0.08); }
  // Filet de sécurité (v0.33.0) : un zombie abattu lâche parfois des munitions pour une arme possédée ; la chance monte quand le stock
  // total est bas (balles et cartouches converties en « coups ») : on ne reste plus à sec face à 120 zombies.
  _ammoAssist(e) {
    const h = this.hero, inv = h.inv;
    const shots = (inv.pistol.ammo + inv.pistol.reserve) + (inv.shotgun.ammo + inv.shotgun.reserve) * 3 + (inv.rifle.owned ? (inv.rifle.ammo + inv.rifle.reserve) * 0.75 : 0);
    const p = (shots < 15 ? 0.22 : shots < 40 ? 0.1 : 0.03) * this.D.ammo;
    if (Math.random() > p) return;
    const opts = ['ammo']; if (inv.shotgun.owned) opts.push('shells'); if (inv.rifle.owned) opts.push('rammo', 'rammo');
    this.dropLoot(e.pos.x, e.pos.z, [opts[(Math.random() * opts.length) | 0]]);
  }
  onHeroHurt(n, from) { this.hud.hurt(n); this.audio.hurt(); this.fx.shake = Math.max(this.fx.shake, 0.25); }
  onHeroDead() { if (this.state !== 'play') return; this.state = 'dead'; this.after(1.6, () => { if (this.state === 'dead') this.hud.showEnd(false, this); }); }
  // Minuteur en temps de jeu (remplace setTimeout) : purgé au changement de partie, jamais appelé sur un niveau déchargé
  after(s, fn) { (this.timers ||= []).push({ t: s, fn }); }
  _timers(dt) {
    if (!this.timers?.length) return;
    for (let i = this.timers.length - 1; i >= 0; i--) { const o = this.timers[i]; if ((o.t -= dt) <= 0) { this.timers.splice(i, 1); o.fn(); } }
  }
  win() { if (this.state !== 'play') return; this.state = 'won'; this.onWin?.(this.def); this.hero.lean = this.hero.leanTarget = 0; this.hud.showEnd(true, this); }
  toast(t) { this.hud.toast(t); }
  // Visibilité approximative (frustum de la frame précédente, sphère de 1,8 m autour du personnage)
  // Séparation des zombies (revue optimisations v0.24.0, C1) : grille de hachage de 1 m, poussée proportionnelle au recouvrement
  // (rayon de contact 0,62 m), plafonnée à 4 cm par pas. Le contrôleur Rapier ne teste plus les zombies entre eux.
  _separate() {
    const cells = this._sepCells ||= new Map(); for (const a of cells.values()) a.length = 0;
    const key = (x, z) => ((x + 1024) | 0) * 4096 + ((z + 1024) | 0);
    for (const e of this.enemies) if (!e.dead && e.kind === 'zombie') { const k = key(e.pos.x, e.pos.z); let a = cells.get(k); if (!a) cells.set(k, (a = [])); a.push(e); }
    for (const e of this.enemies) {
      if (e.dead || e.kind !== 'zombie') continue;
      let px = 0, pz = 0; const cx = (e.pos.x + 1024) | 0, cz = (e.pos.z + 1024) | 0;
      for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) {
        const list = cells.get((cx + a) * 4096 + cz + b); if (!list) continue;
        for (const o of list) {
          if (o === e) continue;
          const dx = e.pos.x - o.pos.x, dz = e.pos.z - o.pos.z, d2 = dx * dx + dz * dz;
          if (d2 < 0.3844 && Math.abs(e.pos.y - o.pos.y) < 1.2) { const d = Math.sqrt(d2) || 1e-3, k = (0.62 - d) / d; px += (d2 > 1e-6 ? dx : Math.random() - 0.5) * k; pz += (d2 > 1e-6 ? dz : Math.random() - 0.5) * k; }
        }
      }
      const m = Math.hypot(px, pz) * 0.15, c = m > 0.04 ? 0.04 / m : 1;
      e.sepX = px * 0.15 * c; e.sepZ = pz * 0.15 * c;
    }
  }
  inView(p, margin = 0) {
    if (!this._frustum) return true;
    _sph.center.set(p.x, p.y + 0.9, p.z); const r = _sph.radius; _sph.radius += margin;
    const v = this._frustum.intersectsSphere(_sph); _sph.radius = r; return v;
  }
  // Le niveau construit pour le décor du menu est intact (aucun pas de jeu) : on le joue tel quel
  // difficulté : lue au début du niveau (horde, PV des ennemis, munitions) ; changer de difficulté reconstruit le niveau du menu
  get D() { return DIFFICULTY[this.difficulty] || DIFFICULTY.moyen; }

  render() {
    this.renderer.render(this.scene, this.camera);
    (this._frustum ||= new THREE.Frustum()).setFromProjectionMatrix(_pm.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse));
  }
  resize() { this.camera.aspect = innerWidth / innerHeight; this.camera.updateProjectionMatrix(); }
  stats() {
    return {
      bodies: this.phys ? this.dest.activeBodies() + this.ragdolls.count() * 8 : 0,
      physMs: this.phys ? this.phys.stepMs : 0,
      enemies: this.enemies ? this.enemies.filter((e) => !e.dead).length : 0,
    };
  }
}
