import * as THREE from 'three';
import { Physics, RAPIER } from './physics.js';
import { Destruction } from './destruction.js';
import { Ragdolls } from './ragdoll.js';
import { FX } from './fx.js';
import { buildLevel, LEVEL, FINALE } from './level.js';
import { Terrain } from './terrain.js';
import { PSXKit } from './psxkit.js';
import { Hero, Walker, Raider } from './actors.js';
import { DT, MAX_SUBSTEPS, BARREL, G, groups } from './config.js';
import { vibrate } from './haptics.js';

const _v = new THREE.Vector3(), _sph = new THREE.Sphere(new THREE.Vector3(), 1.8), _pm = new THREE.Matrix4();

// Orchestration d'une partie : monde, rencontres, résolution des tirs et explosions.
export class Game {
  constructor(renderer, assets, audio, input, hud) {
    this.renderer = renderer; this.assets = assets; this.audio = audio; this.input = input; this.hud = hud;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x3a3236);
    this.scene.fog = new THREE.Fog(0x3a3236, 16, 38);
    this.camera = new THREE.PerspectiveCamera(42, innerWidth / innerHeight, 0.5, 90);
    this._lights();
    this.actorsRoot = new THREE.Group(); this.scene.add(this.actorsRoot);
    this.fx = new FX(this.scene);
    this.camTarget = new THREE.Vector3(); this.camPos = new THREE.Vector3();
    this.groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0); this.raycaster = new THREE.Raycaster();
    this.acc = 0; this.time = 0; this.state = 'idle';
  }

  applyAmbiance(a) {
    this.scene.background.set(a.bg); this.scene.fog.color.set(a.fog[0]); this.scene.fog.near = a.fog[1]; this.scene.fog.far = a.fog[2];
    this.hemi.color.set(a.hemi[0]); this.hemi.groundColor.set(a.hemi[1]); this.hemi.intensity = a.hemi[2];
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
  }

  start() {
    this.cleanup();
    this.phys = new Physics();
    this.cc = this.phys.world.createCharacterController(0.02);
    this.cc.setApplyImpulsesToDynamicBodies(true);
    this.cc.setCharacterMass(75);
    this.cc.setSlideEnabled(true);
    this.terrain = new Terrain(LEVEL.terrain);
    const hAt = (x, z) => this.terrain.heightAt(x, z);
    this.fx.ground = hAt;
    this.psx = this.psx || new PSXKit(this.assets.psx);
    this.dest = new Destruction(this.scene, this.phys, hAt, this.psx);
    this.dest.decals = this.fx.decals;
    this.burning = []; this.dest.onBurn = (p, t) => this.burning.push({ p: p.clone(), t }); // voitures en feu après une explosion
    this.dest.onExplode = (p) => this.explode(p);
    this.dest.onCoverChanged = () => { this.navDirty = true; };
    this.ragdolls = new Ragdolls(this.phys); this.ragdolls.heightAt = hAt;
    const lvl = buildLevel(this.scene, this.phys, this.dest, this.terrain, this.psx);
    this.applyAmbiance(LEVEL.ambiance);
    this.level = lvl; this.pickups = lvl.pickups; this.grid = lvl.grid; this.fires = lvl.fires;
    this.hero = new Hero(this, LEVEL.start.x, LEVEL.start.z);
    this.hero.yaw = 0;
    this.enemies = [];
    this.encounters = LEVEL.encounters.map((e) => ({ def: e, started: false, members: [], wave2Done: !e.wave2, t: 0 }));
    // ennemis présents dès le départ
    for (const enc of this.encounters) {
      for (const [, x, z, f] of enc.def.idle || []) this._addEnemy(new Walker(this, x, z, !!f, true), enc);
      for (const [, x, z] of enc.def.raiders || []) this._addEnemy(new Raider(this, x, z), enc);
    }
    this.navDirty = true; this.navT = 0;
    this.gateOpen = false; this.gateT = 0; this.finale = { members: [], waves: 0, started: true }; this.flareAcc = 0; this.kills = 0; this.time = 0; this.acc = 0;
    this.camTarget.set(this.hero.pos.x, this.hero.pos.y + 0.8, this.hero.pos.z + 2);
    this.camPos.copy(this.camTarget).add(this._camOffset());
    this.state = 'play';
    this.input.consume(); this.input.fireHeld = false; this.hitStop = 0; this.fx.shake = 0; clearTimeout(this.endTimer); // rien de la partie précédente
    if (typeof window !== 'undefined') window.__apo = this;
    this.hud.objective('Monte la côte, traverse le parking, trouve la sortie.');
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

  _addEnemy(e, enc) { e.encounter = enc; enc.members.push(e); this.enemies.push(e); return e; }
  _spawnList(list, enc) {
    for (const [kind, x, z, f] of list) {
      const e = kind === 'raider' ? new Raider(this, x, z) : new Walker(this, x, z, !!f, false);
      this._addEnemy(e, enc);
    }
  }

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
    this.input.poll();
    if (this.state !== 'play' && this.state !== 'dead') this.input.consume(); // un appui sur un écran ne se reporte pas sur la partie suivante
    if (this.state === 'play' || this.state === 'dead') {
      this.acc += Math.min(dt, 0.1);
      let n = 0;
      while (this.acc >= DT && n < MAX_SUBSTEPS) {
        this.tick(DT); this.phys.step(); this.acc -= DT; n++;
        for (const e of this.enemies) e.syncPos();
        this.hero.syncPos();
        this.input.consume();
      }
      if (n === MAX_SUBSTEPS) this.acc = 0;
      this.phys.interpolate(this.acc / DT);
    }
    // visuels à la fréquence d'affichage
    this.hero.updateVisual(dt);
    for (const e of this.enemies) if (!e.gone) e.updateVisual(dt);
    this.ragdolls.pose();
    this.fx.update(dt);
    this.dest.update(dt);
    if (this.level.flare) { this.flareAcc += dt * 22; while (this.flareAcc >= 1) { this.flareAcc--; this.fx.flareSmoke(this.level.flare); } }
    for (let i = this.burning.length - 1; i >= 0; i--) {
      const b = this.burning[i]; b.t -= dt;
      if (b.t <= 0) { this.burning.splice(i, 1); continue; }
      const k = Math.min(1, b.t / 3);
      b.acc = (b.acc || 0) + dt * 80; while (b.acc >= 1) { b.acc--; this.fx.carFire(b.p, k); } // cadence par seconde, pas par frame
    }
    for (const f of this.fires) { f.acc = (f.acc || 0) + dt * 60; while (f.acc >= 1) { f.acc--; this.fx.fireSmoke(f.p); } if (f.light) f.light.intensity = 2.4 + Math.random() * 1.2; }
    for (const p of this.pickups) if (!p.taken) { p.obj.rotation.y += dt * 1.5; p.obj.position.y = p.y0 + Math.sin(this.time * 3 + p.x) * 0.04; }
    this._camera(dt);
    this.hud.update(this);
  }

  tick(dt) {
    this.time += dt;
    const h = this.hero;
    h.update(dt, this.input);
    // champ de flux : recalcul périodique
    this.navT -= dt;
    if (this.navT <= 0) {
      if (this.navDirty) { this.grid.setDynamic(this.dest.covers.map((c) => this.dest.coverWorldRect(c)).filter(Boolean).map((r) => [r[0] + 0.1, r[1] + 0.1, r[2] - 0.1, r[3] - 0.1])); this.navDirty = false; }
      this.grid.compute(h.pos.x, h.pos.z); this.navT = 0.3;
    }
    for (const e of this.enemies) if (!e.gone) e.update(dt);
    this.ragdolls.update(dt);
    this._encounters(dt);
    if (this.state === 'play' && this.gateOpen && h.pos.z > LEVEL.exitZ) this.win();
  }

  _encounters(dt) {
    const h = this.hero;
    for (const enc of this.encounters) {
      const d = enc.def;
      if (!enc.started && h.pos.z > d.triggerZ) {
        enc.started = true; enc.t = 0;
        this._spawnList(d.spawn || [], enc);
        for (const m of enc.members) m.wake?.();
        this.hud.banner(d.label);
      }
      if (enc.started && !enc.wave2Done) {
        enc.t += dt;
        if (enc.t > d.wave2.delay) { enc.wave2Done = true; this._spawnList(d.wave2.list, enc); this.hud.toast('Des renforts descendent la rampe'); }
      }
    }
    const last = this.encounters[this.encounters.length - 1];
    // fin : quand le quai est nettoyé, le portail met FINALE.gateTime secondes à s'ouvrir pendant la vague finale
    if (!this.gateOpen && !this.gateT && last.started && last.wave2Done && last.members.every((m) => m.dead)) {
      this.gateT = FINALE.gateTime; this.gateSec = -1;
      this.hud.banner('Le portail s\'ouvre : tiens bon');
      this.audio.groan?.();
    }
    if (this.gateT > 0) {
      this.gateT = Math.max(0, this.gateT - dt);
      const k = 1 - this.gateT / FINALE.gateTime, el = FINALE.gateTime - this.gateT;
      this.level.gate.position.x = -k * 6.2; // le vantail coulisse dans le mur, son collider avec lui
      const gc = this.level.gateCol, gt = gc.translation(); gc.setTranslationWrtParent({ x: LEVEL.gate[0] - k * 6.2, y: gt.y, z: gt.z });
      for (const w of LEVEL.finaleWaves) if (this.finale.waves < LEVEL.finaleWaves.length && w === LEVEL.finaleWaves[this.finale.waves] && el >= w.at) {
        this._spawnList(w.list, this.finale); this.finale.waves++;
        this.hud.toast(this.finale.waves === 1 ? 'Ils descendent la rampe' : 'Encore eux, par la rampe et le quai');
      }
      const sec = Math.ceil(this.gateT);
      if (sec !== this.gateSec) { this.gateSec = sec; this.hud.objective(`Ouverture du portail : ${sec} s`); }
      if (this.gateT <= 0) this.openGate();
    }
  }

  openGate() {
    this.gateOpen = true;
    this.phys.removeCollider(this.level.gateCol);
    this.grid.openGate();
    this.level.gate.visible = false;
    this.hud.banner('La sortie est ouverte');
    this.hud.objective('Monte la rampe et rejoins le fourgon au fumigène rouge.');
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
  hitEnemy(actor, point, normal, dir, dmg, { splash = 1, power = 0, fromHero = true } = {}) {
    this.fx.impact(point, normal, 'flesh', dir); this.audio.flesh();
    if (splash > 1) this.fx.splash(point, dir, splash - 1);
    const back = this.phys.raycast(point.clone().addScaledVector(dir, 0.45), dir, 2.4 + power, groups(0xffff, G.STATIC | G.COVER));
    if (back && Math.abs(back.normal.y) < 0.6) { const hb = this.fx.wallBlood(back.point, back.normal, dir); if (back.owner?.type === 'chunk') (back.owner.chunk.holes ||= []).push(hb); }
    if (fromHero) this.fx.shake = Math.max(this.fx.shake, 0.06 + power * 0.06);
    const wasAlive = !actor.dead;
    actor.damage(dmg, dir, false, power);
    if (wasAlive && actor.dead) { this.fx.kill(point, dir); this.hitStop = power > 0 ? 0 : 0.05; /* pas d'arrêt sur image sur une salve : le corps part dans la même frame */ this.fx.shake = Math.max(this.fx.shake, 0.14 + power * 0.08); }
    this.hud.hitMarker(actor.dead);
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
      this.fx.impact(hit.point, hit.normal, 'metal'); this.audio.impact();
      o.prop.body.applyImpulseAtPoint({ x: dir.x * 2, y: 0.5, z: dir.z * 2 }, hit.point, true);
      this.dest.damageBarrel(o.prop, dmg);
    } else {
      this.fx.impact(hit.point, hit.normal, 'dust'); if (!quiet) this.audio.impact();
      const body = hit.col.parent();
      if (body && body.isDynamic()) body.applyImpulseAtPoint({ x: dir.x * 1.5 * body.mass(), y: 0.4 * body.mass(), z: dir.z * 1.5 * body.mass() }, hit.point, true);
      else this.fx.hole(hit.point, hit.normal, 'dust'); // décor statique et sol : l'impact reste
    }
  }

  explode(p) {
    this.fx.explosion(p); this.audio.explosion();
    this.dest.blast(p, BARREL.radius, BARREL.impulse);
    for (const e of this.enemies) {
      if (e.dead) continue;
      const d = Math.hypot(e.pos.x - p.x, e.pos.z - p.z);
      if (d > BARREL.radius) continue;
      const k = 1 - d / BARREL.radius;
      const away = _v.set(e.pos.x - p.x, 0, e.pos.z - p.z).normalize().clone(), was = !e.dead;
      e.damage(BARREL.damage * (0.35 + 0.65 * k), away, true);
      // le souffle laisse aussi du sang : gerbe et flaque à l'endroit où le zombie est pris
      const at = new THREE.Vector3(e.pos.x, e.pos.y + 0.9, e.pos.z);
      if (was && e.dead) { this.fx.kill(at, away); this.fx.splash(at, away, 1.2); } else if (!e.dead) this.fx.splash(at, away, 0.7);
      if (!e.dead) e.wake?.();
    }
    const h = this.hero;
    const dh = Math.hypot(h.pos.x - p.x, h.pos.z - p.z);
    if (dh < BARREL.radius) h.damage(BARREL.heroDamage * (1 - dh / BARREL.radius), p);
    else if (dh < 16) vibrate([90 - dh * 4, 30, 50 - dh * 2]);
    this.navDirty = true;
  }

  onEnemyKilled(e) { this.kills++; if (e.kind === 'zombie') this.audio.groan(0, 0.08); }
  onHeroHurt(n, from) { this.hud.hurt(n); this.audio.hurt(); this.fx.shake = Math.max(this.fx.shake, 0.25); }
  onHeroDead() { if (this.state !== 'play') return; this.state = 'dead'; this.endTimer = setTimeout(() => { if (this.state === 'dead') this.hud.showEnd(false, this); }, 1600); }
  win() { if (this.state !== 'play') return; this.state = 'won'; this.hero.lean = this.hero.leanTarget = 0; this.hud.showEnd(true, this); }
  toast(t) { this.hud.toast(t); }
  // Visibilité approximative (frustum de la frame précédente, sphère de 1,8 m autour du personnage)
  inView(p) {
    if (!this._frustum) return true;
    _sph.center.set(p.x, p.y + 0.9, p.z); return this._frustum.intersectsSphere(_sph);
  }
  // Le niveau construit pour le décor du menu est intact (aucun pas de jeu) : on le joue tel quel
  beginFromMenu() { this.state = 'play'; this.input.consume(); this.input.fireHeld = false; this.hitStop = 0; this.fx.shake = 0; clearTimeout(this.endTimer); }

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
export { RAPIER, G };
