import * as THREE from 'three';
import { RAPIER } from './physics.js';
import { makeCharacter, Animator } from './assets.js';
import { G, groups, HERO, WALKER, RAIDER } from './config.js';
import { vibrate } from './haptics.js';

const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _d = new THREE.Vector3();
const rnd = (a, b) => a + Math.random() * (b - a);
const lerpAngle = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * t; };
const yawOf = (x, z) => Math.atan2(x, z);

// Base commune : corps cinématique Rapier + contrôleur de personnage + modèle animé interpolé.
class Actor {
  constructor(game, kind, x, z, { female = false, member, filter, layered }) {
    this.game = game; this.kind = kind;
    this.char = makeCharacter(game.assets, kind, female);
    this.anim = new Animator(this.char, game.assets.clips, layered);
    game.actorsRoot.add(this.char.root);
    const phys = game.phys;
    this.hh = HERO.halfHeight; this.r = HERO.radius;
    this.y0 = this.hh + this.r + 0.02;
    this.body = phys.world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(x, this.y0, z));
    this.col = phys.world.createCollider(RAPIER.ColliderDesc.capsule(this.hh, this.r).setCollisionGroups(groups(member, 0xffff)), this.body);
    phys.owner.set(this.col.handle, { type: kind === 'hero' ? 'hero' : 'enemy', actor: this });
    this.moveGroups = groups(member, filter);
    this.pos = new THREE.Vector3(x, 0, z);
    this.yaw = 0; this.hp = 1; this.dead = false; this.flash = 0;
    this.trackItem = { body: this.body, apply: (p) => this.char.root.position.set(p.x, 0, p.z) };
    phys.track(this.trackItem);
    this.char.root.position.set(x, 0, z);
  }
  // Déplacement résolu par le contrôleur (glisse le long des obstacles, pousse les accessoires).
  move(dx, dz) {
    const cc = this.game.cc;
    cc.computeColliderMovement(this.col, { x: dx, y: 0, z: dz }, RAPIER.QueryFilterFlags.EXCLUDE_SENSORS, this.moveGroups);
    const m = cc.computedMovement();
    const t = this.body.translation();
    this.body.setNextKinematicTranslation({ x: t.x + m.x, y: this.y0, z: t.z + m.z });
  }
  syncPos() { if (!this.body) return; const t = this.body.translation(); this.pos.set(t.x, 0, t.z); }
  faceTo(yaw, dt, speed = 12) { this.yaw = lerpAngle(this.yaw, yaw, Math.min(1, dt * speed)); this.char.root.rotation.y = this.yaw; }
  hitFlash() { this.flash = 1; }
  updateVisual(dt) {
    if (this.flash > 0) { this.flash = Math.max(0, this.flash - dt * 6); for (const m of this.char.mats) m.userData.u.uFlash.value = this.flash * 0.7; }
    if (!this.char.frozenRagdoll && !this.ragdoll) this.anim.update(dt);
  }
  removePhysics() {
    const phys = this.game.phys;
    phys.untrack(this.trackItem);
    phys.removeCollider(this.col); phys.removeBody(this.body);
    this.col = null; this.body = null;
  }
  dispose() { this.game.actorsRoot.remove(this.char.root); }
}

// ------------------------------------------------------------------ Héros
export class Hero extends Actor {
  constructor(game, x, z) {
    super(game, 'hero', x, z, { member: G.HERO, filter: G.STATIC | G.COVER | G.ENEMY | G.PROP, layered: true });
    this.hp = HERO.hp; this.ammo = HERO.mag; this.reserve = HERO.reserve;
    this.fireCd = 0; this.reloading = 0; this.aimDir = new THREE.Vector3(0, 0, 1);
    this.cover = null; this.coverTarget = null; this.peeking = false; this.coverCandidate = null;
    this.slide = null; this.slideTarget = null;
    this.shots = 0; this.hits = 0; this.kills = 0; this.hurtT = 0;
    this.anim.play('L', 'idle'); this.anim.play('U', 'pistolIdle');
  }

  update(dt, input) {
    if (this.dead) return;
    const g = this.game;
    const mx = -input.move.x, mz = input.move.y;
    const mag = Math.min(1, Math.hypot(mx, mz));
    let aiming = input.aim.active;
    if (aiming) {
      if (input.usingMouse && input.mouseAim) {
        const p = g.screenToGround(input.mouseAim.x, input.mouseAim.y);
        if (p) this.aimDir.set(p.x - this.pos.x, 0, p.z - this.pos.z).normalize();
      } else if (Math.hypot(input.aim.x, input.aim.y) > 0.2) this.aimDir.set(-input.aim.x, 0, input.aim.y).normalize();
    }
    this.fireCd -= dt; this.hurtT -= dt;

    // Recharge
    if (this.reloading > 0) {
      this.reloading -= dt;
      if (this.reloading <= 0) { const n = Math.min(HERO.mag - this.ammo, this.reserve); this.ammo += n; this.reserve -= n; }
    } else if ((input.reloadTap && this.ammo < HERO.mag) || (this.ammo === 0 && input.fireHeld)) this.startReload();

    // Couverture : entrée / sortie / glissade vers un autre couvert
    this.coverCandidate = this.cover || this.slide ? null : g.dest.findCover(this.pos);
    if (!this.slide) {
      const sdir = mag > 0.3 ? _w.set(mx / mag, 0, mz / mag) : this.cover ? _w.set(-this.cover.normal.x, 0, -this.cover.normal.z) : _w.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
      this.slideTarget = this.findSlideTarget(sdir);
    } else this.slideTarget = null;
    if (input.coverTap) {
      if (this.cover) this.leaveCover();
      else if (this.coverCandidate) this.enterCover(this.coverCandidate);
      else if (this.slideTarget) this.startSlide(this.slideTarget);
    }
    if (input.slideTap && this.slideTarget && !this.slide) this.startSlide(this.slideTarget);
    if (this.cover && !g.dest.coverBox(this.cover.cover)) this.leaveCover();

    if (this.slide) { // course vers le couvert visé
      const sl = this.slide; sl.t += dt;
      const info = g.dest.coverInfoFrom(sl.cover, this.pos);
      if (!info || sl.t > 2.2) { this.slide = null; return; }
      _v.set(info.cx - this.pos.x, 0, info.cz - this.pos.z); const d = _v.length();
      if (d < this.r + 0.45) {
        this.slide = null; this.enterCover(info, true);
        g.fx.impact(new THREE.Vector3(this.pos.x, 0.1, this.pos.z), new THREE.Vector3(0, 1, 0), 'dust');
        g.fx.shake = Math.max(g.fx.shake, 0.18); vibrate(35);
        return;
      }
      _v.divideScalar(d);
      const before = this.pos.x * 1e3 + this.pos.z;
      this.move(_v.x * HERO.slideSpeed * dt, _v.z * HERO.slideSpeed * dt);
      sl.stuck = Math.abs(before - sl.last) < 1e-3 ? sl.stuck + dt : 0; sl.last = before;
      if (sl.stuck > 0.35) this.slide = null;
      this.faceTo(yawOf(_v.x, _v.z), dt, 20);
      this.anim.play('L', 'sprint', { fade: 0.1, speed: 1.2 }); this.anim.play('U', 'sprint', { fade: 0.1, speed: 1.2 });
      return;
    }

    if (this.coverTarget) { // glissade vers le couvert
      _v.subVectors(this.coverTarget, this.pos); const d = _v.length();
      if (d < 0.06) { this.coverTarget = null; }
      else { _v.multiplyScalar(Math.min(1, 9 * dt / d)); this.move(_v.x, _v.z); }
      this.faceTo(yawOf(-this.cover.normal.x, -this.cover.normal.z), dt, 16);
      this.anim.play('L', 'crouch', { fade: 0.12 }); this.anim.play('U', 'crouch', { fade: 0.12 });
      return;
    }

    if (this.cover) {
      const c = this.cover, n = c.normal;
      // sortie en poussant franchement vers l'arrière
      if (mag > 0.6 && (mx * n.x + mz * n.z) / mag > 0.75) { this.leaveCover(); return; }
      this.peeking = aiming && this.reloading <= 0;
      const along = c.axis === 'x' ? mx : mz;
      let step = this.peeking ? 0 : along * HERO.coverSpeed * dt;
      const cur = c.axis === 'x' ? this.pos.x : this.pos.z;
      const box = g.dest.coverBox(c.cover);
      const a0 = (c.axis === 'x' ? box.x0 : box.z0) + 0.15, a1 = (c.axis === 'x' ? box.x1 : box.z1) - 0.15;
      step = Math.max(a0 - cur, Math.min(a1 - cur, step));
      const plane = (c.axis === 'x' ? (n.z > 0 ? box.z1 : box.z0) : (n.x > 0 ? box.x1 : box.x0)) + (c.axis === 'x' ? n.z : n.x) * (this.r + 0.1);
      const curP = c.axis === 'x' ? this.pos.z : this.pos.x;
      const corr = plane - curP;
      if (c.axis === 'x') this.move(step, corr); else this.move(corr, step);
      if (this.peeking) {
        this.faceTo(yawOf(this.aimDir.x, this.aimDir.z), dt, 18);
        this.anim.play('L', 'idle', { fade: 0.1 }); this.anim.play('U', 'aim', { fade: 0.08 });
      } else {
        this.faceTo(yawOf(-n.x, -n.z), dt, 10);
        const moving = Math.abs(step) > 0.0005;
        this.anim.play('L', moving ? 'crouchWalk' : 'crouch', { fade: 0.15 });
        this.anim.play('U', this.reloading > 0 ? 'reload' : (moving ? 'crouchWalk' : 'crouch'), { fade: 0.15, speed: this.reloading > 0 ? 1.3 : 1 });
      }
    } else {
      this.peeking = false;
      const speed = aiming ? HERO.aimSpeed : HERO.speed;
      if (mag > 0.05) this.move(mx / Math.max(1, mag) * speed * dt * Math.min(1, mag * 1.4), mz / Math.max(1, mag) * speed * dt * Math.min(1, mag * 1.4));
      if (aiming) {
        this.faceTo(yawOf(this.aimDir.x, this.aimDir.z), dt, 18);
        const back = mag > 0.1 && (mx * this.aimDir.x + mz * this.aimDir.z) / mag < -0.3;
        this.anim.play('L', mag > 0.1 ? 'walk' : 'idle', { speed: back ? -1 : 1.1 });
        this.anim.play('U', this.reloading > 0 ? 'reload' : 'aim', { fade: 0.1, speed: this.reloading > 0 ? 1.3 : 1 });
      } else {
        if (mag > 0.1) this.faceTo(yawOf(mx, mz), dt, 12);
        const loco = mag < 0.1 ? 'idle' : mag < 0.55 ? 'walk' : 'jog';
        this.anim.play('L', loco, { speed: loco === 'jog' ? 1.05 : 1 });
        this.anim.play('U', this.reloading > 0 ? 'reload' : (mag < 0.1 ? 'pistolIdle' : loco), { speed: this.reloading > 0 ? 1.3 : 1 });
      }
    }

    if (aiming && input.fireHeld && this.fireCd <= 0 && this.reloading <= 0 && this.ammo > 0) this.fire();

    // Ramassables
    for (const p of g.pickups) {
      if (p.taken || Math.hypot(p.x - this.pos.x, p.z - this.pos.z) > 0.9) continue;
      if (p.kind === 'med' && this.hp >= HERO.hp) continue;
      p.taken = true; p.obj.visible = false;
      if (p.kind === 'ammo') { this.reserve += 12; g.toast('+12 munitions'); } else { this.hp = Math.min(HERO.hp, this.hp + 45); g.toast('+45 santé'); }
      g.audio.pickup(); vibrate(15);
    }
  }

  // Couvert le plus proche dans la direction donnée (cône de 35°, 1,6 à 8 m, chemin dégagé)
  findSlideTarget(dir) {
    const g = this.game; const cone = Math.cos(35 * Math.PI / 180);
    let best = null, bestScore = 1e9;
    for (const c of g.dest.covers) {
      if (this.cover && c === this.cover.cover) continue;
      const info = g.dest.coverInfoFrom(c, this.pos);
      if (!info || info.d < 1.6 || info.d > 8) continue;
      const vx = (info.cx - this.pos.x) / info.d, vz = (info.cz - this.pos.z) / info.d;
      const dot = vx * dir.x + vz * dir.z;
      if (dot < cone) continue;
      const score = info.d * (2 - dot);
      if (score >= bestScore) continue;
      // chemin dégagé à hauteur de hanche (on ignore son couvert et la cible)
      const own = this.cover?.cover, owner = g.phys.owner;
      const hit = g.phys.raycast({ x: this.pos.x, y: 0.6, z: this.pos.z }, { x: vx, y: 0, z: vz }, info.d,
        groups(0xffff, G.STATIC | G.COVER), null,
        (col) => { const o = owner.get(col.handle); return !(o && o.type === 'chunk' && (o.chunk.cover === own || o.chunk.cover === c)); });
      if (hit && hit.toi < info.d - 0.3) continue;
      bestScore = score; best = info;
    }
    return best;
  }

  startSlide(info) {
    this.leaveCover();
    this.slide = { cover: info.cover, t: 0, stuck: 0, last: 0 };
    this.game.audio.click(); vibrate(15);
  }

  enterCover(info, silent = false) {
    this.cover = info;
    const n = info.normal;
    const box = this.game.dest.coverBox(info.cover);
    const t = new THREE.Vector3();
    if (info.axis === 'x') t.set(Math.max(box.x0 + 0.2, Math.min(box.x1 - 0.2, this.pos.x)), 0, (n.z > 0 ? box.z1 : box.z0) + n.z * (this.r + 0.1));
    else t.set((n.x > 0 ? box.x1 : box.x0) + n.x * (this.r + 0.1), 0, Math.max(box.z0 + 0.2, Math.min(box.z1 - 0.2, this.pos.z)));
    this.coverTarget = t;
    if (!silent) { this.game.audio.click(); vibrate(20); }
  }
  leaveCover() { this.cover = null; this.coverTarget = null; this.peeking = false; this.slide = null; }

  startReload() {
    if (this.reloading > 0 || this.reserve <= 0 || this.ammo >= HERO.mag) { if (this.ammo === 0 && this.fireCd <= 0) { this.game.audio.click(); this.fireCd = 0.4; } return; }
    this.reloading = HERO.reloadTime; this.game.audio.reload();
  }

  // Solution de tir partagée par le tir et la ligne de visée.
  // Cibles assistées : ennemis vivants et barils intacts, la plus alignée avec la visée gagne.
  aimSolution() {
    const g = this.game;
    const origin = new THREE.Vector3(this.pos.x + this.aimDir.x * 0.45, 1.38, this.pos.z + this.aimDir.z * 0.45);
    const dir = this.aimDir.clone();
    const cone = Math.cos(HERO.aimAssistDeg * Math.PI / 180);
    let best = null, bestScore = -1;
    const consider = (x, z, y, ref) => {
      _d.set(x - this.pos.x, 0, z - this.pos.z); const dist = _d.length();
      if (dist > HERO.range || dist < 0.3) return;
      const dot = _d.divideScalar(dist).dot(this.aimDir);
      if (dot < cone) return;
      const score = dot - dist * 0.002; // l'alignement prime, la distance départage
      if (score > bestScore) { bestScore = score; best = { x, y, z, ref }; }
    };
    for (const e of g.enemies) if (!e.dead) consider(e.pos.x, e.pos.z, e.aimHeight(), e);
    for (const b of g.dest.barrels) {
      if (b.dead) continue;
      const t = b.body.translation(); consider(t.x, t.z, t.y, b);
    }
    if (best) dir.set(best.x, best.y, best.z).sub(origin).normalize();
    else dir.y = -0.03;
    return { origin, dir, target: best };
  }

  // On tire par-dessus son propre couvert : ses blocs sont ignorés par la balle du héros.
  shotFilter() {
    const own = this.cover?.cover;
    if (!own) return null;
    const owner = this.game.phys.owner;
    return (col) => { const o = owner.get(col.handle); return !(o && o.type === 'chunk' && o.chunk.cover === own); };
  }

  fire() {
    const g = this.game;
    this.fireCd = HERO.fireDelay; this.ammo--; this.shots++;
    const { origin, dir } = this.aimSolution();
    dir.x += rnd(-0.01, 0.01); dir.z += rnd(-0.01, 0.01); dir.normalize();
    const hit = g.phys.raycast(origin, dir, HERO.range, groups(0xffff, G.STATIC | G.COVER | G.ENEMY | G.PROP | G.DEBRIS), null, this.shotFilter());
    const end = hit ? hit.point : origin.clone().addScaledVector(dir, HERO.range);
    g.fx.tracer(origin, end); g.fx.muzzle(origin, dir); g.audio.shot(); vibrate(12);
    this.anim.play('U', 'shoot', { fade: 0.03, restart: true, speed: 2.2, once: true });
    setTimeout(() => { if (!this.dead && this.reloading <= 0) this.anim.play('U', this.peeking || this.game.input.aim.active ? 'aim' : 'pistolIdle', { fade: 0.12 }); }, 140);
    g.fx.shake = Math.max(g.fx.shake, 0.08);
    if (hit) g.resolveHit(hit, dir, HERO.damage, this);
  }

  damage(n, from) {
    if (this.dead) return;
    this.hp -= n; this.hitFlash(); this.hurtT = 0.4; vibrate(Math.min(120, 30 + n * 3));
    this.game.onHeroHurt(n, from);
    if (this.hp <= 0) { this.hp = 0; this.die(); }
  }
  die() {
    this.dead = true; this.leaveCover();
    this.anim.stopAll(); this.anim.play('F', 'death', { once: true, fade: 0.1 });
    this.game.onHeroDead();
  }
  aimHeight() { return this.cover && !this.peeking ? 0.85 : 1.3; }
}

// ------------------------------------------------------------------ Ennemis
class Enemy extends Actor {
  constructor(game, kind, x, z, opts) {
    super(game, kind, x, z, { member: G.ENEMY, filter: G.STATIC | G.COVER | G.HERO | G.ENEMY | G.PROP, ...opts });
    this.deadT = 0; this.encounter = null;
  }
  damage(n, dir, explosive = false) {
    if (this.dead) return;
    this.hp -= n; this.hitFlash(); this.onHurt?.();
    if (this.hp <= 0) this.die(dir, explosive);
  }
  die(dir, explosive) {
    this.dead = true;
    this.removePhysics();
    this.game.onEnemyKilled(this);
    if (explosive) {
      this.anim.stopAll(); this.ragdoll = true;
      const imp = (dir || new THREE.Vector3(0, 0, 1)).clone().setY(0).normalize().multiplyScalar(4.5).setY(4);
      this.game.ragdolls.spawn(this.char, imp);
    } else {
      this.anim.stopAll(); this.anim.play('F', 'death', { once: true, fade: 0.1, speed: 1.2 });
    }
  }
  updateDead(dt) {
    this.deadT += dt;
    if (this.ragdoll && !this.char.frozenRagdoll) return;
    if (this.deadT > 10) this.char.root.position.y -= dt * 0.5;
    if (this.deadT > 13) { this.gone = true; this.dispose(); }
  }
}

export class Walker extends Enemy {
  constructor(game, x, z, female, dormant) {
    super(game, 'zombie', x, z, { female, layered: false });
    this.hp = WALKER.hp; this.speed = WALKER.speed * rnd(0.8, 1.25);
    this.state = dormant ? 'dormant' : 'chase'; this.t = 0; this.atk = 0; this.stun = 0; this.groanT = rnd(2, 6);
    this.yaw = rnd(-3, 3); this.char.root.rotation.y = this.yaw;
    this.anim.play('F', dormant ? 'zIdle' : 'zWalk', { speed: this.speed / WALKER.speed });
    this.anim.cur.F.time = Math.random() * 1.3;
    this.flow = new THREE.Vector3();
  }
  wake() { if (this.state === 'dormant') { this.state = 'chase'; this.anim.play('F', 'zWalk', { speed: this.speed / WALKER.speed }); } }
  onHurt() { this.wake(); this.stun = 0.25; }
  aimHeight() { return 1.25; }
  update(dt) {
    if (this.dead) return this.updateDead(dt);
    const g = this.game, h = g.hero;
    const dx = h.pos.x - this.pos.x, dz = h.pos.z - this.pos.z, dist = Math.hypot(dx, dz);
    this.groanT -= dt;
    if (this.groanT < 0 && dist < 18) { this.groanT = rnd(3, 8); g.audio.groan(Math.max(-1, Math.min(1, -dx / 10)), 0.12 * (1 - dist / 20)); }
    if (this.state === 'dormant') { if (dist < 8) this.wake(); return; }
    if (h.dead) { this.anim.play('F', 'zIdle'); return; }
    if (this.stun > 0) { this.stun -= dt; return; }
    if (this.state === 'attack') {
      this.atk += dt; this.faceTo(yawOf(dx, dz), dt, 6);
      if (!this.didHit && this.atk > WALKER.hitAt) { this.didHit = true; if (dist < WALKER.attackRange + 0.45) h.damage(WALKER.damage, this.pos); }
      if (this.atk > WALKER.attackTime * 0.85) { this.state = 'chase'; this.anim.play('F', 'zWalk', { speed: this.speed / WALKER.speed }); }
      return;
    }
    if (dist < WALKER.attackRange) {
      this.state = 'attack'; this.atk = 0; this.didHit = false;
      this.anim.play('F', 'zAttack', { once: true, fade: 0.12, restart: true });
      return;
    }
    // champ de flux, puis ligne droite quand le héros est proche
    if (dist < 2.5 || !g.grid.dir(this.pos.x, this.pos.z, this.flow)) this.flow.set(dx / dist, 0, dz / dist);
    this.move(this.flow.x * this.speed * dt, this.flow.z * this.speed * dt);
    this.faceTo(yawOf(this.flow.x, this.flow.z), dt, 5);
  }
}

export class Raider extends Enemy {
  constructor(game, x, z) {
    super(game, 'raider', x, z, { layered: true });
    this.hp = RAIDER.hp; this.state = 'dormant'; this.t = rnd(0.5, 1.5); this.shotsLeft = 0; this.shotCd = 0;
    this.yaw = Math.PI; this.char.root.rotation.y = this.yaw;
    this.anim.play('L', 'crouch'); this.anim.play('U', 'crouch');
  }
  wake() { if (this.state === 'dormant') { this.state = 'hide'; this.t = rnd(0.3, 1.2); } }
  onHurt() { this.wake(); if (this.state === 'peek' && Math.random() < 0.5) { this.state = 'hide'; this.t = rnd(...RAIDER.hide); } }
  myCover() { const c = this.game.dest.findCover(this.pos, 1.4); return c && c.top > 0.8 ? c : null; }
  aimHeight() { return this.state === 'hide' || this.state === 'dormant' ? 0.85 : 1.3; }
  update(dt) {
    if (this.dead) return this.updateDead(dt);
    const g = this.game, h = g.hero;
    const dx = h.pos.x - this.pos.x, dz = h.pos.z - this.pos.z, dist = Math.hypot(dx, dz);
    this.move(0, 0);
    if (this.state === 'dormant') { if (dist < 15) this.wake(); return; }
    if (h.dead) { this.anim.play('L', 'idle'); this.anim.play('U', 'pistolIdle'); return; }
    if (dist > 17) { this.anim.play('L', 'crouch'); this.anim.play('U', 'crouch'); this.faceTo(yawOf(dx, dz), dt, 3); return; }
    this.t -= dt; this.shotCd -= dt;
    const exposed = !this.myCover() || dist < 4.5;
    if (exposed && this.state !== 'exposed') { this.state = 'exposed'; this.shotsLeft = 99; }
    if (this.state === 'hide') {
      this.faceTo(yawOf(dx, dz), dt, 4);
      this.anim.play('L', 'crouch'); this.anim.play('U', 'crouch');
      if (this.t <= 0) { this.state = 'peek'; this.t = RAIDER.peek + rnd(0, 0.6); this.shotsLeft = RAIDER.burst[0] + (Math.random() < 0.5 ? 1 : 0); this.shotCd = 0.35; }
    } else {
      this.faceTo(yawOf(dx, dz), dt, 10);
      this.anim.play('L', 'idle', { fade: 0.12 }); this.anim.play('U', 'aim', { fade: 0.1 });
      if (this.shotCd <= 0 && this.shotsLeft > 0 && dist < 17) { this.shoot(dist); this.shotsLeft--; this.shotCd = RAIDER.shotDelay + rnd(0, 0.25) + (this.state === 'exposed' ? 0.35 : 0); }
      if (this.state === 'peek' && (this.t <= 0 || this.shotsLeft <= 0) && this.shotCd < 0.1) { this.state = 'hide'; this.t = rnd(...RAIDER.hide); }
    }
  }
  shoot(dist) {
    const g = this.game, h = g.hero;
    const f = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const origin = new THREE.Vector3(this.pos.x + f.x * 0.45, 1.38, this.pos.z + f.z * 0.45);
    const target = new THREE.Vector3(h.pos.x, h.aimHeight(), h.pos.z);
    const dir = target.clone().sub(origin); const td = dir.length(); dir.divideScalar(td);
    const spread = RAIDER.spread * (h.slide ? 2.4 : h.cover ? 1 : 1.4) * (1 + dist / 25);
    dir.x += rnd(-spread, spread); dir.y += rnd(-spread, spread) * 0.4; dir.z += rnd(-spread, spread); dir.normalize();
    const hit = g.phys.raycast(origin, dir, td + 6, groups(0xffff, G.STATIC | G.COVER | G.PROP | G.DEBRIS));
    // le héros est touché si rien ne bloque avant lui et si la balle passe près de son axe
    const closest = _w.copy(target).sub(origin).dot(dir);
    const miss = _d.copy(origin).addScaledVector(dir, closest).sub(target).setY(0).length();
    let end;
    if (hit && hit.toi < closest - 0.35) { end = hit.point; g.resolveHit(hit, dir, RAIDER.damage, this); }
    else if (miss < 0.4 && !h.dead) { end = origin.clone().addScaledVector(dir, closest); h.damage(RAIDER.damage, this.pos); }
    else end = hit ? hit.point : origin.clone().addScaledVector(dir, td + 6);
    g.fx.tracer(origin, end); g.fx.muzzle(origin, dir);
    g.audio.enemyShot(Math.max(-1, Math.min(1, -(this.pos.x - h.pos.x) / 10)));
    this.anim.play('U', 'shoot', { fade: 0.03, restart: true, speed: 2, once: true });
    setTimeout(() => { if (!this.dead && this.state !== 'hide') this.anim.play('U', 'aim', { fade: 0.1 }); }, 150);
  }
}
