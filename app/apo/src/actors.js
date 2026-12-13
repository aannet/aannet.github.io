import * as THREE from 'three';
import { RAPIER } from './physics.js';
import { meleeMesh } from './thrown.js';
import { PICKUPS } from './pickups.js';
import { makeCharacter, Animator } from './assets.js';
import { G, groups, HERO, WALKER, RAIDER, WEAPONS, WEAPON_ORDER, ANIM_LOD, RUNNER, SCREAMER, HORDE, ARMORED, MELEE, THROWN, BLOATER, LEAPER, BRUTE } from './config.js';
import { vibrate } from './haptics.js';
const gauss = () => { let u = 0; for (let i = 0; i < 3; i++) u += Math.random(); return (u - 1.5) / 0.5; }; // approx. normale

const _v = new THREE.Vector3(), _w = new THREE.Vector3(), _d = new THREE.Vector3(), _t = new THREE.Vector3();
let _rg = null;
const _ringGeo = () => (_rg ||= Object.assign(new THREE.RingGeometry(0.95, 1.25, 40, 1, 0, Math.PI * 1.7).rotateX(-Math.PI / 2), { userData: { shared: true } }));
const _MV = { x: 0, y: 0, z: 0 }, _MM = { x: 0, y: 0, z: 0 }, _MT = { x: 0, y: 0, z: 0 }, _MN = { x: 0, y: 0, z: 0 }; // move() sans allocation
const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion();
const rnd = (a, b) => a + Math.random() * (b - a);
const lerpAngle = (a, b, t) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return a + d * t; };
const yawOf = (x, z) => Math.atan2(x, z);
// vitesse au sol naturelle de chaque clip (m/s), mesurée sur la foulée : sert à caler la cadence des pas
const LOCO = { walk: 1.05, jog: 3.2, crouchWalk: 0.85 };

// Base commune : corps cinématique Rapier + contrôleur de personnage + modèle animé interpolé.
class Actor {
  constructor(game, kind, x, z, { female = false, member, filter, layered, look, r, hh }) {
    this.game = game; this.kind = kind;
    this.char = makeCharacter(game.assets, kind, female, look, game.charPool); this.female = female;
    this.anim = new Animator(this.char, game.assets.clips, layered);
    game.actorsRoot.add(this.char.root);
    const phys = game.phys;
    this.hh = hh || HERO.halfHeight; this.r = r || HERO.radius; // capsule (le Colosse est plus large)
    this.y0 = this.hh + this.r + 0.02;
    this.ground = game.terrain ? (px, pz) => game.terrain.heightAt(px, pz) : () => 0;
    const gy = this.ground(x, z);
    this.body = phys.world.createRigidBody(RAPIER.RigidBodyDesc.kinematicPositionBased().setTranslation(x, gy + this.y0, z));
    this.col = phys.world.createCollider(RAPIER.ColliderDesc.capsule(this.hh, this.r).setCollisionGroups(groups(member, 0xffff)), this.body);
    phys.owner.set(this.col.handle, { type: kind === 'hero' ? 'hero' : 'enemy', actor: this });
    this.moveGroups = groups(member, filter);
    this.pos = new THREE.Vector3(x, gy, z);
    this.yaw = 0; this.hp = 1; this.dead = false; this.flash = 0;
    this.trackItem = { body: this.body, apply: (p) => this.char.root.position.set(p.x, p.y - this.y0 + (this.visY || 0), p.z) }; // visY : décalage visuel (bond)
    phys.track(this.trackItem);
    this.char.root.position.set(x, gy, z);
  }
  // Déplacement résolu par le contrôleur (glisse le long des obstacles, pousse les accessoires).
  move(dx, dz) {
    const cc = this.game.cc;
    _MV.x = dx; _MV.z = dz;
    cc.computeColliderMovement(this.col, _MV, RAPIER.QueryFilterFlags.EXCLUDE_SENSORS, this.moveGroups);
    const m = cc.computedMovement(_MM);
    const t = this.body.translation(_MT);
    const nx = t.x + m.x, nz = t.z + m.z;
    _MN.x = nx; _MN.y = this.ground(nx, nz) + this.y0; _MN.z = nz;
    this.body.setNextKinematicTranslation(_MN);
  }
  syncPos() { if (!this.body) return; const t = this.body.translation(_MT); this.pos.set(t.x, t.y - this.y0, t.z); }
  faceTo(yaw, dt, speed = 12) { this.yaw = lerpAngle(this.yaw, yaw, Math.min(1, dt * speed)); this.char.root.rotation.y = this.yaw; }
  hitFlash() { this.flash = 1; }
  _findSkins() { const out = []; this.char.root.traverse((o) => { if (o.isSkinnedMesh) out.push(o); }); return out; }
  _findCasters() { const out = []; this.char.root.traverse((o) => { if (o.isSkinnedMesh && o.castShadow) out.push(o); }); return out; }
  updateVisual(dt) {
    if (this.flash > 0) { this.flash = Math.max(0, this.flash - dt * 6); for (const m of this.char.mats) m.userData.u.uFlash.value = this.flash * 0.7; }
    if (this.kind !== 'hero') { // ombre portée seulement près du champ (marge : l'ombre tombe vers +x, +z)
      const near = this.game.inView(this.pos, 3) && this.shadowOk !== false; // budget d'ombres en foule (Game._shadowBudget)
      if (near !== this._shadowOn) { this._shadowOn = near; for (const m of (this._casters ||= this._findCasters())) m.castShadow = near; }
    }
    if (this.char.frozenRagdoll || this.ragdoll) return;
    if (this.kind !== 'hero') { // hors champ : animation à 8 Hz ; au loin dans le champ : 30 puis 15 Hz (D-49)
      let step = 0;
      if (!this.game.inView(this.pos)) step = 0.125;
      else { const h = this.game.hero.pos, d = Math.hypot(this.pos.x - h.x, this.pos.z - h.z); for (const [r, s] of ANIM_LOD) if (d > r) step = s; }
      // D-50 : quand l'animation saute cette frame, le squelette n'est pas recalculé ni renvoyé au GPU (Skeleton.update, voir assets.js)
      const hold = !!step && (this._animAcc = (this._animAcc || 0) + dt) < step;
      for (const m of (this._skins ||= this._findSkins())) m.skeleton._hold = hold;
      if (hold) return;
      if (step) { dt = this._animAcc; this._animAcc = 0; }
    }
    this.anim.update(dt);
    this.game.dismember.enforce(this); // os coupés : l'animation ne doit pas les faire réapparaître
  }
  removePhysics() {
    const phys = this.game.phys;
    phys.untrack(this.trackItem);
    phys.removeCollider(this.col); phys.removeBody(this.body);
    this.col = null; this.body = null;
  }
  dispose() {
    if (this.disposed) return; this.disposed = true;
    this.game.actorsRoot.remove(this.char.root);
    if (this.kind === 'zombie' && this.game.charPool?.give(this.char, this.female)) return; // rendu à la réserve
    this.char.root.traverse((o) => { if (o.isSkinnedMesh) { o.skeleton.dispose(); o.material.dispose(); } }); // texture d'os par personnage
    this.char.mixer.stopAllAction(); this.char.mixer.uncacheRoot(this.char.root);
  }
}

// ------------------------------------------------------------------ Héros
export class Hero extends Actor {
  constructor(game, x, z) {
    super(game, 'hero', x, z, { member: G.HERO, filter: G.STATIC | G.COVER | G.ENEMY | G.PROP, layered: true });
    this.weapon = 'pistol';
    this.inv = { pistol: { owned: true, ammo: HERO.mag, reserve: Math.round(HERO.reserve * game.D.ammo) } };
    for (const k of WEAPON_ORDER) if (k !== 'pistol') this.inv[k] = { owned: false, ammo: 0, reserve: 0 };
    this.bloom = 0;
    this.hp = HERO.hp;
    this.fireCd = 0; this.reloading = 0; this.aimDir = new THREE.Vector3(0, 0, 1);
    this.peeking = false; this.hidden = false; this.nearCover = null;
    this.lean = 0; this.leanTarget = 0; this.leanSide = 1; this._leanInv = new THREE.Quaternion(); this._leanApplied = false;
    this.slide = null; this.rollCd = 0; this.rollBuf = 0;
    this.shots = 0; this.hits = 0;
    this.lures = game.horde.C.lureStart; // pétards (leurres), un en poche au début de chaque niveau
    this.meleeW = null; this.meleeCd = 0; this.held = null; // lot 2 : arme de fortune { kind, dur }, objet à lancer en main
    this.anim.play('L', 'idle'); this.anim.play('U', 'pistolIdle');
  }
  get facing() { return this.game.input.aim.active ? this.aimDir : _d.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)); }
  // ennemi le plus proche dans un cône devant soi (aide à la visée au pouce pour la mêlée et les lancers)
  _assist(range, cosMax, minD = 0) {
    const f = this.facing, fx = f.x, fz = f.z; let best = null, bd = 1e9;
    for (const e of this.game.enemies) {
      if (e.dead) continue;
      const dx = e.pos.x - this.pos.x, dz = e.pos.z - this.pos.z, d = Math.hypot(dx, dz);
      if (d > range || d < Math.max(0.01, minD) || (dx * fx + dz * fz) / d < cosMax) continue;
      if (d < bd && this.sees(e)) { bd = d; best = e; }
    }
    return best;
  }
  // même étage et aucun décor fixe entre la poitrine du héros et l'ennemi (mêlée, aide à la visée des lancers)
  sees(e) {
    if (Math.abs(e.pos.y - this.pos.y) > 1.2) return false;
    const dx = e.pos.x - this.pos.x, dz = e.pos.z - this.pos.z, d = Math.hypot(dx, dz); if (d < 0.3) return true;
    return !this.game.phys.raycast(_t.set(this.pos.x, this.pos.y + 1.4, this.pos.z), _v.set(dx / d, 0, dz / d), d, groups(0xffff, G.STATIC));
  }
  // Mêlée : crosse par défaut, arme de fortune si on en tient une. Silencieuse (aucun bruit pour la horde).
  melee() {
    const g = this.game; if (this.meleeCd > 0 || this.slide || this.dead) return;
    const kind = this.meleeW?.kind || 'crosse', M = MELEE[kind];
    this.meleeCd = M.cd; this.reloading = 0;
    const t = this._assist(M.range + 1, 0.34);
    if (t) { this.yaw = yawOf(t.pos.x - this.pos.x, t.pos.z - this.pos.z); this.char.root.rotation.y = this.yaw; this.aimDir.set(Math.sin(this.yaw), 0, Math.cos(this.yaw)); }
    this.anim.play('U', M.clip, { fade: 0.05, restart: true, once: true, speed: M.speed }); this.upperBackT = M.cd * 0.9;
    if (this.meleeW) { this._showMelee(true); this.char.guns && (this.char.guns[this.weapon].visible = false); this._meleeVisT = M.cd * 0.9; }
    g.audio.swoosh();
    g.after(M.hitAt, () => this._meleeHit(kind));
  }
  _meleeHit(kind) {
    const g = this.game, M = MELEE[kind]; if (this.dead) return;
    const fx = Math.sin(this.yaw), fz = Math.cos(this.yaw), c = Math.cos(M.arc / 2), hits = [];
    for (const e of g.enemies) {
      if (e.dead) continue;
      const dx = e.pos.x - this.pos.x, dz = e.pos.z - this.pos.z, d = Math.hypot(dx, dz);
      if (d > M.range + 0.35 || (d > 0.7 && (dx * fx + dz * fz) / d < c) || !this.sees(e)) continue;
      hits.push([d, e, dx / (d || 1), dz / (d || 1)]);
    }
    hits.sort((a, b) => a[0] - b[0]);
    for (const [, e, ux, uz] of hits.slice(0, M.max || 3)) { // max : ennemis touchés par coup
      const dir = new THREE.Vector3(ux, 0, uz), pt = new THREE.Vector3(e.pos.x - ux * 0.25, e.pos.y + 1.25, e.pos.z - uz * 0.25);
      e._cutBonus = M.cut || 0; // hachette : arrache plus souvent un membre
      g.hitEnemy(e, pt, dir.clone().negate(), dir, M.dmg, { power: M.power, melee: true });
      e._cutBonus = 0;
      if (!e.dead && e.stun !== undefined && !e.C?.noStun) { e.stun = Math.max(e.stun, M.stun); e.onStun?.(); }
    }
    if (!hits.length) return;
    if (!g.audio.play('injured', { vol: 0.9 })) g.audio.thud(); g.hitStop = Math.max(g.hitStop || 0, 0.035); vibrate(25);
    if (this.meleeW && --this.meleeW.dur <= 0) { g.audio.snap(); g.toast(`${M.name} cassée`); this.meleeW = null; this._showMelee(false); }
  }
  _showMelee(on) {
    const h = this.char.bones.hand_r; if (!h) return;
    if (this._mMesh && (!on || this._mKind !== this.meleeW?.kind)) { h.remove(this._mMesh); this._mMesh = null; }
    if (on && this.meleeW && !this._mMesh) { this._mMesh = meleeMesh(this._mKind = this.meleeW.kind); this._mMesh.position.set(-0.01, 0.06, 0.02); this._mMesh.rotation.set(-0.22 - 1.35, 0, 0); h.add(this._mMesh); }
    if (this._mMesh) this._mMesh.visible = on;
  }
  // bouton de lancer : l'objet en main d'abord, sinon un pétard
  throwTap() { if (this.slide) return; if (this.held) this.throwHeld(); else this.throwLure(); }
  throwHeld() {
    const g = this.game, type = this.held; if (!type || this.dead) return;
    const t = this._assist(13, 0.9, THROWN[type].boom ? 4 : 0), d = t ? _w.set(t.pos.x - this.pos.x, 0, t.pos.z - this.pos.z).normalize() : this.facing.clone();
    this.yaw = yawOf(d.x, d.z); this.char.root.rotation.y = this.yaw;
    const rt = this.right(_t), lo = this.lean * 0.6; // depuis la position penchée, comme le tir
    g.thrown.launch(type, _v.set(this.pos.x + d.x * 0.4 + rt.x * lo, this.pos.y + 1.5, this.pos.z + d.z * 0.4 + rt.z * lo), d);
    this.held = null; g.audio.swoosh();
    this.anim.play('U', 'throw', { fade: 0.05, restart: true, once: true, speed: 1.8 }); this.upperBackT = 0.45;
  }
  // Pétard lancé dans l'axe de visée (sinon devant soi), jusqu'à 10 m, arrêté avant le premier obstacle de la grille
  throwLure() {
    const g = this.game; if (this.lures <= 0 || this.dead) return;
    const d = this.facing;
    let x = this.pos.x, z = this.pos.z, s = 0.5;
    for (; s <= g.horde.C.lureThrow; s += 0.5) { const k = g.grid.idx(this.pos.x + d.x * s, this.pos.z + d.z * s); if (k < 0 || g.grid.block[k]) break; x = this.pos.x + d.x * s; z = this.pos.z + d.z * s; }
    if (s < 2.5) { g.toast('Pas de place pour lancer'); return; } // face à un mur : on garde le pétard
    this.lures--; g.horde.throwLure(_v.set(this.pos.x, this.pos.y + 1.4, this.pos.z), _w.set(x, 0, z));
    this.anim.play('U', 'shoot', { fade: 0.05, restart: true, speed: 1.2, once: true }); this.upperBackT = 0.25;
  }

  // munitions de l'arme en main (le reste du code lit h.ammo / h.reserve)
  get ammo() { return this.inv[this.weapon].ammo; }
  set ammo(v) { this.inv[this.weapon].ammo = v; }
  get reserve() { return this.inv[this.weapon].reserve; }
  set reserve(v) { this.inv[this.weapon].reserve = v; }
  get W() { return WEAPONS[this.weapon]; }
  switchWeapon(name = null) {
    const own = WEAPON_ORDER.filter((k) => this.inv[k].owned), next = name || own[(own.indexOf(this.weapon) + 1) % own.length]; // Tab / Y : arme possédée suivante
    if (next === this.weapon || !this.inv[next].owned || this.dead) return;
    this.weapon = next; this.reloading = 0; this.fireCd = 0.3;
    if (this.char.guns) for (const [k, m] of Object.entries(this.char.guns)) m.visible = k === next;
    this.game.audio.reload(); this.game.toast(WEAPONS[next].name);
  }

  // renversé (bond du Bondisseur, coup du Colosse) : ni déplacement ni tir pendant t s. La roulade esquive.
  knockdown(t, from) {
    if (this.dead || this.slide || this.downT > 0) return false;
    this.downT = t; this.reloading = 0;
    const dx = this.pos.x - from.x, dz = this.pos.z - from.z, d = Math.hypot(dx, dz) || 1; this.downV = [dx / d * 3.5, dz / d * 3.5];
    this.anim.play('L', 'idle', { fade: 0.05 }); this.anim.play('U', 'hit', { once: true, restart: true, fade: 0.04, speed: 0.6 }); this.upperBackT = t;
    this.game.fx.shake = Math.max(this.game.fx.shake, 0.35); vibrate(90); this.game.toast('À terre !');
    return true;
  }
  update(dt, input) {
    if (this.dead) return;
    const g = this.game;
    if (this.downT > 0) { // à terre : glisse un peu en arrière, puis se relève
      this.downT -= dt; const k = Math.max(0, this.downT) * 1.2;
      this.move(this.downV[0] * k * dt, this.downV[1] * k * dt);
      return;
    }
    const mx = -input.move.x, mz = input.move.y;
    const mag = Math.min(1, Math.hypot(mx, mz));
    let aiming = input.aim.active;
    if (aiming) {
      if (input.usingMouse && input.mouseAim) {
        const p = g.screenToGround(input.mouseAim.x, input.mouseAim.y);
        if (p) this.aimDir.set(p.x - this.pos.x, 0, p.z - this.pos.z).normalize();
      } else if (Math.hypot(input.aim.x, input.aim.y) > 0.2) this.aimDir.set(-input.aim.x, 0, input.aim.y).normalize();
    }
    this.fireCd -= dt; if (this.fireCd < -0.08) this.bloom = Math.max(0, this.bloom - dt * 0.09); // dispersion du fusil : se referme hors rafale

    // Recharge
    if (this.reloading > 0) {
      this.reloading -= dt;
      if (this.reloading <= 0) { const n = Math.min(this.W.mag - this.ammo, this.reserve); this.ammo += n; this.reserve -= n; }
    } else if ((input.reloadTap && this.ammo < this.W.mag) || (this.ammo === 0 && input.fireHeld)) this.startReload();
    if (input.switchTap) this.switchWeapon(input.switchTo || null);
    if (input.lureTap) this.throwTap();
    this.meleeCd -= dt;
    if (input.meleeTap) this.melee();
    if (this._meleeVisT > 0 && (this._meleeVisT -= dt) <= 0) { this._showMelee(false); if (this.char.guns) this.char.guns[this.weapon].visible = true; }

    // Glissade : roulade libre dans la direction du stick (sinon devant soi)
    this.rollCd -= dt; this.rollBuf -= dt;
    if (input.slideTap) this.rollBuf = 0.35; // appui mémorisé : pas de tap perdu pendant une roulade
    if (this.rollBuf > 0 && !this.slide && this.rollCd <= 0) {
      this.rollBuf = 0;
      if (mag > 0.3) this.startRoll(mx / mag, mz / mag); else this.startRoll(Math.sin(this.yaw), Math.cos(this.yaw));
    }
    if (this.upperBackT > 0 && (this.upperBackT -= dt) <= 0 && !this.slide && !this.hidden && this.reloading <= 0 && !this.dead)
      this.anim.play('U', this.peeking || input.aim.active ? 'aim' : 'pistolIdle', { fade: 0.12 });
    if (this.slide) {
      const sl = this.slide; sl.t += dt;
      const k = sl.t / HERO.rollTime;
      if (k >= 1) { this.slide = null; this.rollCd = 0.12; }
      else {
        const v = HERO.rollDist / HERO.rollTime * (1.35 - 0.7 * k);
        this.move(sl.dx * v * dt, sl.dz * v * dt);
        this.faceTo(yawOf(sl.dx, sl.dz), dt, 30);
        this.leanTarget = 0; this.hidden = false;
        this._pickups();
        return;
      }
    }

    // Couvert = pencher pour tirer. Pas de bouton ni d'accroche :
    // - en visée, si un obstacle haut bloque la ligne de tir, le héros se penche du côté dégagé ;
    // - un obstacle bas se tire par-dessus (on se relève) ;
    // - à l'arrêt sans viser contre un couvert bas, on s'accroupit derrière.
    this.nearCover = g.dest.findCover(this.pos, 0.95);
    const low = this.nearCover && this.nearCover.top < 1.35 ? this.nearCover : null;
    if (aiming && this.reloading <= 0) this.computeLean(); else this.leanTarget = 0;
    // accroupi aussi en marchant le long du couvert (mouvement surtout parallèle à sa face)
    const alongCover = !!low && mag > 0.15 && Math.abs((mx * low.normal.x + mz * low.normal.z) / mag) < 0.6;
    this.crouchWalk = !aiming && alongCover && !this.slide;
    this.hidden = !aiming && !!low && (mag < 0.15 || this.crouchWalk);
    this.peeking = aiming && (!!low || Math.abs(this.leanTarget) > 0);

    // sprint en bout de stick (sans viser), sinon marche
    this.sprinting = !aiming && !this.hidden && mag > 0.92 && this.reloading <= 0;
    const speed = aiming ? HERO.aimSpeed : this.crouchWalk ? HERO.coverSpeed : this.sprinting ? HERO.sprintSpeed : HERO.speed;
    const v = mag > 0.05 ? (this.sprinting ? speed : speed * Math.min(1, mag * 1.4)) : 0;
    if (v > 0) this.move(mx / mag * v * dt, mz / mag * v * dt);
    // pas du héros (v0.37.0) : un pas tous les 0,62 m en marche, 1,05 m en sprint ; accroupi derrière un couvert, rien
    if (v > 0 && !this.crouchWalk) { this.stepAcc = (this.stepAcc || 0) + v * dt; const L = this.sprinting ? 1.05 : 0.62;
      if (this.stepAcc >= L) { this.stepAcc = 0; this.game.audio.play(this.sprinting ? 'step_run' : 'step_walk', { vol: this.sprinting ? 0.55 : 0.4, jitter: 0.08 }); } }
    if (this.hidden) {
      if (this.crouchWalk) this.faceTo(yawOf(mx, mz), dt, 14);
      else this.faceTo(yawOf(low.cx - this.pos.x, low.cz - this.pos.z), dt, 10);
      const c = this.crouchWalk ? 'crouchWalk' : 'crouch';
      const ts = this.crouchWalk ? Math.min(2.2, v / LOCO.crouchWalk) : 1;
      this.anim.play('L', c, { fade: 0.12, speed: ts });
      this.anim.play('U', this.reloading > 0 ? 'reload' : c, { fade: 0.12, speed: this.reloading > 0 ? 1.3 : ts });
    } else {
      // Arme en joue en permanence : le buste vise, les jambes suivent le déplacement.
      if (!aiming && v > 0) this.aimDir.set(mx / mag, 0, mz / mag);
      const faceYaw = yawOf(this.aimDir.x, this.aimDir.z);
      this.faceTo(faceYaw, dt, aiming ? 22 : 16);
      if (v > 0) {
        let rel = yawOf(mx, mz) - this.yaw; while (rel > Math.PI) rel -= 2 * Math.PI; while (rel < -Math.PI) rel += 2 * Math.PI;
        const back = Math.abs(rel) > 1.75; // au-delà de 100° : marche arrière en gardant la visée
        if (this.sprinting) this.anim.play('L', 'jog', { fade: 0.15, speed: v / LOCO.jog });
        else this.anim.play('L', 'walk', { fade: 0.12, speed: Math.max(0.6, Math.min(2.0, v / LOCO.walk)) * (back ? -1 : 1) });
      } else this.anim.play('L', 'idle', { fade: 0.15 });
      const upper = this.reloading > 0 ? 'reload' : this.sprinting ? 'jog' : (aiming || v > 0 ? 'aim' : 'pistolIdle');
      this.anim.play('U', upper, { fade: 0.15, speed: this.reloading > 0 ? 1.3 : this.sprinting ? v / LOCO.jog : 1 });
    }

    const leanReady = Math.abs(this.lean - this.leanTarget) < 0.3; // on attend d'être penché pour tirer
    if (aiming && leanReady && input.fireHeld && this.fireCd <= 0 && this.reloading <= 0 && this.ammo > 0) this.fire();

    this._pickups();
  }

  // Ramassables (aussi pendant une roulade)
  _pickups() {
    const g = this.game;
    for (const p of g.pickups) {
      if (p.taken || Math.hypot(p.x - this.pos.x, p.z - this.pos.z) > 0.9) continue;
      const P = PICKUPS[p.kind];
      if (P.can && !P.can(this)) continue;
      p.taken = true; p.obj.visible = false;
      P.apply(this, g);
      g.audio.pickup(); vibrate(15);
    }
  }

  startRoll(dx, dz) {
    this.slide = { dx, dz, t: 0 };
    this.anim.play('L', 'roll', { once: true, restart: true, fade: 0.06, speed: 1.46 / HERO.rollTime });
    this.anim.play('U', 'roll', { once: true, restart: true, fade: 0.06, speed: 1.46 / HERO.rollTime });
    this.game.fx.impact(new THREE.Vector3(this.pos.x, this.pos.y + 0.1, this.pos.z), new THREE.Vector3(0, 1, 0), 'dust');
    this.game.audio.click(); vibrate(18);
  }

  right(out) { return out.set(-this.aimDir.z, 0, this.aimDir.x); }

  // Ligne de tir bloquée par un obstacle haut ? On cherche le côté où l'on peut se pencher.
  computeLean() {
    const g = this.game, f = this.aimDir, flt = groups(0xffff, G.STATIC | G.COVER);
    const o = { x: this.pos.x, y: this.pos.y + 1.38, z: this.pos.z };
    if (!g.phys.raycast(o, f, 1.3, flt)) { this.leanTarget = 0; return; }
    const r = this.right(_w);
    for (const side of [this.leanSide, -this.leanSide]) {
      const lat = { x: r.x * side, y: 0, z: r.z * side };
      if (g.phys.raycast(o, lat, 0.7, flt)) continue;                       // pas la place de se décaler
      const o2 = { x: o.x + lat.x * 0.6, y: o.y, z: o.z + lat.z * 0.6 };
      if (g.phys.raycast(o2, f, 2.2, flt)) continue;                        // toujours bloqué
      this.leanTarget = side; this.leanSide = side; return;
    }
    this.leanTarget = 0;
  }

  // Point du corps exposé aux tirs ennemis
  targetPoint(out) {
    if (this.hidden) return out.set(this.pos.x, this.pos.y + 0.85, this.pos.z);
    const r = this.right(_d);
    return out.set(this.pos.x + r.x * this.lean * 0.55, this.pos.y + 1.3, this.pos.z + r.z * this.lean * 0.55);
  }

  // Décalage latéral et inclinaison du buste, appliqués après l'animation
  applyLean(dt) {
    this.lean += (this.leanTarget - this.lean) * Math.min(1, dt * 12);
    if (Math.abs(this.lean) < 0.01) return;
    const r = this.right(_w);
    const st = this.game.state; if (st === 'play' || st === 'dead') this.char.root.position.addScaledVector(r, this.lean * 0.22); // hors jeu, la position n'est plus réécrite : le décalage s'accumulerait
    const spine = this.char.bones.spine_02; if (!spine) return;
    spine.parent.getWorldQuaternion(_q1);
    const axis = _d.set(this.aimDir.x, 0, this.aimDir.z).applyQuaternion(_q1.invert());
    _q2.setFromAxisAngle(axis.normalize(), this.lean * 0.38);
    spine.quaternion.premultiply(_q2);
    this._leanInv.copy(_q2).invert(); this._leanApplied = true;
  }

  updateVisual(dt) {
    // on retire l'inclinaison de la frame précédente avant l'animation : un os sans piste dans le clip
    // n'est pas réécrit par le mixer, l'offset s'accumulerait (buste qui tourne sur lui-même)
    const spine = this.char.bones.spine_02;
    if (spine && this._leanApplied) { spine.quaternion.premultiply(this._leanInv); this._leanApplied = false; }
    super.updateVisual(dt);
    if (!this.dead) this.applyLean(dt);
  }

  startReload() {
    if (this.reloading > 0 || this.reserve <= 0 || this.ammo >= this.W.mag) { if (this.ammo === 0 && this.fireCd <= 0) { this.game.audio.click(); this.fireCd = 0.4; } return; }
    this.reloading = this.W.reloadTime; this.game.audio.reload();
  }

  // Solution de tir partagée par le tir et la ligne de visée.
  // Cibles assistées : ennemis vivants et barils intacts, la plus alignée avec la visée gagne.
  aimSolution() {
    const g = this.game;
    const r = this.right(_t), lo = this.lean * 0.6;
    const origin = new THREE.Vector3(this.pos.x + this.aimDir.x * 0.4 + r.x * lo, this.pos.y + 1.38, this.pos.z + this.aimDir.z * 0.4 + r.z * lo);
    const dir = this.aimDir.clone();
    const cone = Math.cos(HERO.aimAssistDeg * Math.PI / 180);
    let best = null, bestScore = -1;
    const consider = (x, z, y, ref) => {
      _d.set(x - this.pos.x, 0, z - this.pos.z); const dist = _d.length();
      if (dist > this.W.range || dist < 0.3) return;
      const dot = _d.divideScalar(dist).dot(this.aimDir);
      if (dot < cone) return;
      const score = dot - dist * 0.002; // l'alignement prime, la distance départage
      if (score > bestScore) { bestScore = score; best = { x, y, z, ref }; }
    };
    for (const e of g.enemies) if (!e.dead) consider(e.pos.x, e.pos.z, e.pos.y + e.aimHeight(), e);
    for (const b of g.dest.barrels) {
      if (b.dead) continue;
      const t = b.body.translation(); consider(t.x, t.z, t.y, b);
    }
    if (best) dir.set(best.x, best.y, best.z).sub(origin).normalize();
    else dir.y = -0.03 + Math.max(-0.25, Math.min(0.25, (g.terrain.heightAt(this.pos.x + this.aimDir.x * 8, this.pos.z + this.aimDir.z * 8) - this.pos.y) / 8));
    return { origin, dir, target: best };
  }

  // On tire par-dessus son propre couvert : ses blocs sont ignorés par la balle du héros.
  shotFilter() {
    const own = this.nearCover && this.nearCover.top < 1.6 ? this.nearCover.cover : null; // on tire par-dessus un couvert bas, pas à travers un van
    if (!own) return null;
    const owner = this.game.phys.owner;
    return (col) => { const o = owner.get(col.handle); return !(o && o.type === 'chunk' && o.chunk.cover === own); };
  }

  fire() {
    if (this.weapon === 'shotgun') return this.fireShotgun();
    if (this.weapon === 'rpg') return this.fireRocket();
    const g = this.game, W = this.W, rifle = this.weapon === 'rifle';
    this.fireCd = W.fireDelay; this.ammo--; this.shots++;
    const { origin, dir } = this.aimSolution();
    const sp = rifle ? W.spread + this.bloom : 0.01; // fusil : la rafale ouvre la dispersion, qui se referme dès qu'on lâche
    if (rifle) this.bloom = Math.min(W.bloomMax, this.bloom + W.bloom);
    dir.x += rnd(-sp, sp); dir.z += rnd(-sp, sp); dir.normalize();
    const hit = g.phys.raycast(origin, dir, this.W.range, groups(0xffff, G.STATIC | G.COVER | G.ENEMY | G.PROP | G.DEBRIS | G.GROUND), null, this.shotFilter());
    const end = hit ? hit.point : origin.clone().addScaledVector(dir, this.W.range);
    g.fx.tracer(origin, end); g.fx.muzzle(origin, dir); if (rifle) g.audio.rifle(); else g.audio.shot(); vibrate(rifle ? 8 : 12);
    g.horde.noise(this.pos.x, this.pos.z, W.noise || 1);
    this.anim.play('U', 'shoot', { fade: 0.03, restart: true, speed: rifle ? 3 : 2.2, once: true });
    this.upperBackT = 0.14;
    g.fx.shake = Math.max(g.fx.shake, rifle ? 0.06 : 0.08);
    if (hit) g.resolveHit(hit, dir, W.damage, this);
  }

  // Roquette : projectile visible (src/rockets.js), explose au premier contact ou en bout de portée.
  fireRocket() {
    const g = this.game, W = this.W;
    this.fireCd = W.fireDelay; this.ammo--; this.shots++;
    const { origin, dir } = this.aimSolution();
    g.rockets.launch(origin, dir, this);
    g.fx.muzzle(origin, dir, true); g.audio.rocket(); vibrate(60);
    g.horde.noise(this.pos.x, this.pos.z, 1.5); // le départ ; l'explosion fait le reste
    g.fx.shake = Math.max(g.fx.shake, 0.3);
    this.move(-dir.x * 0.2, -dir.z * 0.2);
    this.anim.play('U', 'shoot', { fade: 0.03, restart: true, speed: 1.1, once: true });
    this.upperBackT = 0.3;
  }

  // Salve de plombs : chaque plomb est un raycast ; les plombs qui touchent un même ennemi sont cumulés
  // (dégâts, gerbe de sang, puissance de projection). Décor et couverts prennent chaque plomb (impacts, usure).
  fireShotgun() {
    const g = this.game, W = WEAPONS.shotgun;
    this.fireCd = W.fireDelay; this.ammo--; this.shots++;
    const { origin, dir } = this.aimSolution();
    const flt = groups(0xffff, G.STATIC | G.COVER | G.ENEMY | G.PROP | G.DEBRIS | G.GROUND), pred = this.shotFilter();
    const onEnemy = new Map();
    for (let i = 0; i < W.pellets; i++) {
      const d = dir.clone(); d.x += gauss() * W.spread; d.y += gauss() * W.spread * 0.3; d.z += gauss() * W.spread; d.normalize();
      const hit = g.phys.raycast(origin, d, W.range, flt, null, pred);
      if (i % 2 === 0) g.fx.tracer(origin, hit ? hit.point : origin.clone().addScaledVector(d, W.range));
      if (!hit) continue;
      if (hit.owner?.type === 'enemy') {
        const a = hit.owner.actor, dist = hit.toi, [f0, f1] = W.falloff;
        const fall = dist <= f0 ? 1 : Math.max(0.3, 1 - (dist - f0) / (f1 - f0));
        const acc = onEnemy.get(a) || { n: 0, dmg: 0, p: hit.point, nrm: hit.normal, dist };
        acc.n++; acc.dmg += W.damage * fall; onEnemy.set(a, acc);
      } else g.resolveHit(hit, d, W.damage, this, { quiet: i > 1 });
    }
    for (const [a, acc] of onEnemy) {
      const power = acc.n >= 4 && acc.dist < 8 ? Math.min(2, 0.8 + acc.n * 0.14) * (acc.dist < 4 ? 1.25 : 1) : acc.n >= 2 ? 0.45 : 0;
      g.hitEnemy(a, acc.p, acc.nrm, dir, acc.dmg, { splash: 0.6 + acc.n * 0.16, power, close: acc.dist < 8 });
    }
    if (onEnemy.size) this.hits++; // une touche par salve (précision ≤ 100 %)
    g.fx.muzzle(origin, dir, true); g.audio.shotgun(); vibrate(48);
    g.horde.noise(this.pos.x, this.pos.z, 1.8);
    g.fx.shake = Math.max(g.fx.shake, 0.32);
    this.move(-dir.x * 0.14, -dir.z * 0.14); // recul
    this.anim.play('U', 'shoot', { fade: 0.03, restart: true, speed: 1.4, once: true });
    this.upperBackT = 0.22;
  }

  damage(n, from) {
    if (this.dead) return;
    n *= this.game.D.dmg; // difficulté
    this.hp -= n; this.hitFlash(); vibrate(Math.min(120, 30 + n * 3));
    if (!this.slide && this.reloading <= 0 && n >= 8) { this.anim.play('U', 'hit', { once: true, restart: true, fade: 0.04, speed: 1.4 }); this.upperBackT = 0.22; }
    this.game.onHeroHurt(n, from);
    if (this.hp <= 0) { this.hp = 0; this.die(); }
  }
  die() {
    this.dead = true; this.slide = null; this.lean = 0;
    this.anim.stopAll(); this.anim.play('F', 'death', { once: true, fade: 0.1 });
    this.game.onHeroDead();
  }
  aimHeight() { return this.hidden ? 0.85 : 1.3; }
}

// ------------------------------------------------------------------ Ennemis
class Enemy extends Actor {
  constructor(game, kind, x, z, opts) {
    super(game, kind, x, z, { member: G.ENEMY, filter: G.STATIC | G.COVER | G.HERO | G.ENEMY | G.PROP, ...opts });
    this.deadT = 0; this.encounter = null;
  }
  // power > 0 : salve de fusil (recul marqué, ragdoll projeté si elle tue)
  damage(n, dir, explosive = false, power = 0) {
    if (this.dead) return;
    this.hp -= n; this.hitFlash(); this.power = power;
    if (dir) this.knock = { x: dir.x, z: dir.z, t: 0.16 + power * 0.14, v: 3.8 + power * 5 }; // recul dans l'axe du tir
    this.onHurt?.();
    const recent = this._lastHit && this.game.time - this._lastHitT < 0.05;
    this.game.dismember.consider(this, { point: recent ? this._lastHit : null, dir, power, explosive, killed: this.hp <= 0 });
    this._lastHit = null;
    if (this.hp <= 0) this.die(dir, explosive, power);
  }
  // recul physique appliqué pendant quelques frames
  applyKnock(dt) {
    const k = this.knock; if (!k || k.t <= 0) return false;
    const n = Math.hypot(k.x, k.z) || 1, v = (k.v || 3.8) * Math.min(1, k.t / 0.16);
    this.move(k.x / n * v * dt, k.z / n * v * dt); k.t -= dt;
    return true;
  }
  die(dir, explosive, power = 0) {
    this.dead = true;
    this.removePhysics();
    this.game.onEnemyKilled(this);
    if (!this.C?.noRagdoll && this.game.ragdolls.canSpawn()) {
      // pas de stopAll : arrêter le mixer remettrait le squelette en T-pose avant la lecture des os
      this.ragdoll = true;
      const d = (dir || new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw)).negate()).clone().setY(0).normalize();
      if (explosive) this.game.ragdolls.spawn(this.char, d.multiplyScalar(4.5).setY(4), { noise: 0.6, spin: rnd(-4, 4) });
      else if (power > 0.7) this.game.ragdolls.spawn(this.char, d.multiplyScalar(2.6 + power * 1.9).setY(1.5 + power * 0.6), { noise: 0.4, spin: rnd(-3, 3) }); // salve : projeté en arrière
      else { // pistolet : le corps s'effondre sur place, chaque chute est tirée au sort
        const lat = new THREE.Vector3(-d.z, 0, d.x).multiplyScalar(rnd(-0.6, 0.6)), r = Math.random();
        const imp = d.multiplyScalar(rnd(0.15, 0.9)).add(lat).setY(rnd(-0.4, 0.25));
        this.game.ragdolls.spawn(this.char, imp, r < 0.35 ? { buckle: rnd(0.8, 1.6), noise: 0.35 } // genoux qui lâchent
          : r < 0.65 ? { spin: rnd(-6, 6), noise: 0.3 }                                              // pivote en tombant
          : { noise: rnd(0.2, 0.6) });                                                               // bascule
      }
    } else {
      this.anim.play('F', 'death', { once: true, fade: 0.1, speed: explosive ? 1.6 : 1.2 });
      this.anim.cur.L?.fadeOut(0.1); this.anim.cur.U?.fadeOut(0.1);
    }
  }
  updateDead(dt) {
    this.deadT += dt;
    if (this.ragdoll && !this.char.frozenRagdoll) return;
    if (this.ragdoll && !this._skFrozen) { // corps figé : plus de recalcul ni d'envoi des os
      this._skFrozen = true;
      this.char.root.traverse((o) => { if (o.isSkinnedMesh && !o.skeleton._frozen) { o.skeleton.update(); o.skeleton._frozen = true; o.skeleton.update = () => {}; } });
    }
    if (this.deadT > 10) this.char.root.position.y -= dt * 0.5;
    if (this.deadT > 13) { this.gone = true; this.dispose(); }
  }
}

export class Walker extends Enemy {
  // C : constantes du type (WALKER, RUNNER, SCREAMER) ; look : retouches de tenue (assets.js)
  constructor(game, x, z, female, dormant, C = WALKER, look = null, cap = {}) {
    super(game, 'zombie', x, z, { female, layered: false, look, member: G.ENEMY | G.ZOMBIE, filter: G.STATIC | G.COVER | G.HERO | G.PROP | G.RAIDER, ...cap });
    this.sepX = 0; this.sepZ = 0;
    this.C = C; this.hp = C.hp; this.speed = C.speed * rnd(0.85, 1.2);
    this.walkClip = 'zWalk'; this.clipSpeed = WALKER.speed;
    this.state = dormant ? 'dormant' : 'chase'; this.t = 0; this.atk = 0; this.stun = 0; this.groanT = rnd(2, 6);
    this.yaw = rnd(-3, 3); this.char.root.rotation.y = this.yaw;
    this.anim.play('F', dormant ? 'zIdle' : 'zWalk', { speed: this.speed / WALKER.speed });
    this.anim.cur.F.time = Math.random() * 1.3;
    this.flow = new THREE.Vector3();
  }
  // la poussée de séparation (game._separate) s'ajoute au pas, qui reste résolu par le contrôleur contre les murs
  move(dx, dz) { super.move(dx + this.sepX, dz + this.sepZ); this.sepX = this.sepZ = 0; }
  walkAnim(fade = 0.15) { this.anim.play('F', this.walkClip, { fade, speed: this.speed / this.clipSpeed }); }
  onLimbLost(limb) { if (limb.startsWith('arm')) this.armsLost = (this.armsLost || 0) + 1; } // sans bras : il frappe moins fort, il avance toujours
  wake() { if (this.state === 'dormant') { this.state = 'chase'; this.walkAnim(0.2); } }
  onHurt() {
    const pw = this.power || 0;
    if (this.C.noStun) { this.wake(); return; } // Colosse : ni étourdi ni interrompu
    this.wake(); this.stun = 0.3 + pw * 0.4;
    if (pw > 0.4 && this.state === 'attack') this.state = 'chase'; // une salve casse l'attaque
    if (this.state !== 'attack') this.anim.play('F', 'hit', { once: true, restart: true, fade: 0.05, speed: 1.1 });
  }
  aimHeight() { return 1.25; }
  // proie : le héros, ou un pillard plus proche dans un rayon de 11 m (les morts-vivants ne font pas de différence)
  prey() {
    const h = this.game.hero; let best = h, bd = Math.hypot(h.pos.x - this.pos.x, h.pos.z - this.pos.z);
    for (const r of this.game.enemies) {
      if (r.kind !== 'raider' || r.dead) continue;
      const d = Math.hypot(r.pos.x - this.pos.x, r.pos.z - this.pos.z);
      if (d < 11 && d < bd && Math.abs(r.pos.y - this.pos.y) < 1.2 && this.game.grid.los(this.pos.x, this.pos.z, r.pos.x, r.pos.z)) { best = r; bd = d; } // atteignable en ligne droite, même étage
    }
    return best;
  }
  // atteignable : même étage et aucun décor fixe entre les deux (les couverts bas restent franchissables). Résultat gardé 0,15 s.
  reach(T) {
    if (this._reachT > 0 && this._reachOf === T) return this._reach;
    this._reachT = 0.15; this._reachOf = T;
    if (Math.abs(T.pos.y - this.pos.y) > 1.2) return (this._reach = false);
    const dx = T.pos.x - this.pos.x, dz = T.pos.z - this.pos.z, d = Math.hypot(dx, dz) || 1;
    _t.set(this.pos.x, this.pos.y + 1.2, this.pos.z); _d.set(dx / d, 0, dz / d);
    return (this._reach = !this.game.phys.raycast(_t, _d, d, groups(0xffff, G.STATIC)));
  }
  update(dt) {
    if (this.dead) return this.updateDead(dt);
    const g = this.game, h = g.hero;
    if ((this.preyT = (this.preyT || 0) - dt) <= 0) { this.target = this.prey(); this.preyT = 0.4 + Math.random() * 0.2; }
    if (!this.target || this.target.dead) this.target = h;
    const T = this.target, onHero = T === h;
    const dx = T.pos.x - this.pos.x, dz = T.pos.z - this.pos.z, dist = Math.hypot(dx, dz);
    this.groanT -= dt; this._reachT -= dt;
    if (this.groanT < 0 && dist < 18) { this.groanT = rnd(3, 8); g.audio.groan(g.audio.panOf(this.pos.x, h.pos.x), 0.12 * (1 - dist / 20)); }
    if (this.state === 'dormant') { if (dist < 8 || (this.C.sight && dist < this.C.sight && onHero && g.grid.los(this.pos.x, this.pos.z, h.pos.x, h.pos.z))) this.wake(); return; }
    if (onHero && h.dead) { this.anim.play('F', 'zIdle'); return; }
    if (this.stun > 0) {
      this.stun -= dt; this.applyKnock(dt);
      if (this.stun <= 0 && this.state !== 'attack') this.walkAnim();
      return;
    }
    const C = this.C;
    if (this.state === 'attack') {
      this.atk += dt; this.faceTo(yawOf(dx, dz), dt, 6);
      if (!this.didHit && this.atk > C.hitAt) {
        this.didHit = true;
        if (dist < C.attackRange + 0.45 && this.reach(T)) { const dmg = C.damage * (1 - 0.35 * (this.armsLost || 0)); if (onHero) { h.damage(dmg, this.pos); if (C.slamDown) h.knockdown(C.slamDown, this.pos); } else { T._byHero = false; T.damage(dmg, new THREE.Vector3(dx, 0, dz).normalize(), false, 0.2); } }
      }
      if (this.atk > C.attackTime * 0.85) { this.state = 'chase'; if (!this.afterAttack?.(dx, dz)) this.walkAnim(); }
      return;
    }
    if (this.special?.(dt, T, dx, dz, dist)) return; // comportement propre au type (recul du Coureur, cri du Hurleur)
    // leurre : on va au pétard, sauf si le héros est tout près ou qu'un pillard passe à portée
    const L = this.lure;
    if (L?.landed && (!onHero || dist > 3)) {
      const lx = L.p.x - this.pos.x, lz = L.p.z - this.pos.z, ld = Math.hypot(lx, lz);
      if (onHero || ld < Math.hypot(dx, dz)) {
        if (ld < 1.3) { if (this._atLure !== L) { this._atLure = L; this.anim.play('F', 'zIdle', { fade: 0.2, speed: 1.6 }); } this.faceTo(yawOf(lx, lz), dt, 4); return; }
        if (this._atLure) { this._atLure = null; this.walkAnim(); }
        if (ld < 2 || !g.grid.dir(this.pos.x, this.pos.z, this.flow, g.horde.lureD)) this.flow.set(lx / ld, 0, lz / ld);
        this.move(this.flow.x * this.speed * dt, this.flow.z * this.speed * dt);
        this.faceTo(yawOf(this.flow.x, this.flow.z), dt, 5);
        return;
      }
    }
    if (this._atLure) { this._atLure = null; this.walkAnim(); }
    const close = dist < 2.5 && this.reach(T); // ligne droite et attaque seulement si la cible est atteignable (pas au travers d'un mur ni d'un étage)
    if (dist < C.attackRange && close) {
      this.state = 'attack'; this.atk = 0; this.didHit = false;
      if (this.kind === 'zombie') this.game.audio.play('attack', { x: this.pos.x, z: this.pos.z, vol: 0.75, bus: 'voice', gap: 0.15 }); // grognement d'attaque
      this.anim.play('F', 'zAttack', { once: true, fade: 0.12, restart: true, speed: WALKER.attackTime / C.attackTime });
      return;
    }
    // champ de flux vers le héros, ligne droite vers une proie proche (pillard) ou quand le héros est à portée
    if ((!onHero && dist < 11) || close || !g.grid.dir(this.pos.x, this.pos.z, this.flow)) this.flow.set(dx / dist, 0, dz / dist);
    this.move(this.flow.x * this.speed * dt, this.flow.z * this.speed * dt);
    this.faceTo(yawOf(this.flow.x, this.flow.z), dt, 5);
  }
}

// Coureur (Dying Light : Viral ; State of Decay 3 : frais) : appelé par le bruit, court avec le clip humain, recule après chaque attaque.
export class Runner extends Walker {
  constructor(game, x, z, female) {
    super(game, x, z, female, false, RUNNER, { shirt: [0x9b3a2a, 0x2f5d8a, 0xa88a3a, 0x3d6b45][Math.random() * 4 | 0], sleeve: 0.72, fresh: 1 });
    this.walkClip = 'jog'; this.clipSpeed = LOCO.jog; this.walkAnim(0.05); this.recoilT = 0;
  }
  afterAttack(dx, dz) { this.recoilT = this.C.recoil; this.recoilDir = [-dx, -dz]; this.anim.play('F', 'zWalk', { fade: 0.1, speed: -1.6 }); return true; }
  special(dt, T, dx, dz, dist) {
    if (this.recoilT <= 0) return false;
    this.recoilT -= dt; const [rx, rz] = this.recoilDir, n = Math.hypot(rx, rz) || 1;
    this.move(rx / n * 1.6 * dt, rz / n * 1.6 * dt); this.faceTo(yawOf(dx, dz), dt, 8);
    if (this.recoilT <= 0) this.walkAnim(0.1);
    return true;
  }
}

// Hurleur (State of Decay : Screamer) : avant-bras arrachés, silhouette lisible en vue haute. Voit le héros, hurle, appelle la horde.
export class Screamer extends Walker {
  constructor(game, x, z, female, dormant) {
    super(game, x, z, female, dormant, SCREAMER, { shirt: 0xd2c8b4, pants: 0x2a2624, sleeve: 0.05 }); // torse blafard, presque nu
    game.dismember.strip(this, 'armL'); game.dismember.strip(this, 'armR'); this.armsLost = 2;
    this.char.root.scale.setScalar(1.35); this.screamCd = 1.5; this.screamT = 0;
  }
  onStun() { if (this.screamT > 0) { this.screamT = 0; this.screamCd = 4; } } // tout étourdissement (coup, nuage) coupe le cri
  onHurt() { this.onStun(); super.onHurt(); } // touché pendant le cri : interrompu, il recommence vite
  special(dt, T, dx, dz, dist) {
    const g = this.game, h = g.hero, C = this.C;
    this.screamCd -= dt;
    if (this.screamT > 0) {
      const t0 = this.screamT; this.screamT -= dt; this.faceTo(yawOf(h.pos.x - this.pos.x, h.pos.z - this.pos.z), dt, 6);
      const el = C.screamTime - this.screamT;
      if (el >= C.callAt && C.screamTime - t0 < C.callAt) { g.horde.noise(this.pos.x, this.pos.z, 2, { heat: false }); g.horde.call(g.horde.C.screamRunners, 'hurleur', true); }
      if (this.screamT <= 0) { this.screamCd = C.cooldown; this.walkAnim(0.2); }
      return true;
    }
    const hd = Math.hypot(h.pos.x - this.pos.x, h.pos.z - this.pos.z);
    if (this.screamCd <= 0 && !h.dead && hd < C.sight && hd > 2.2 && g.grid.los(this.pos.x, this.pos.z, h.pos.x, h.pos.z)) {
      this.screamT = C.screamTime; this.anim.play('F', 'zIdle', { fade: 0.1, speed: 3.2 });
      g.audio.scream(g.audio.panOf(this.pos.x, h.pos.x));
      return true;
    }
    return false;
  }
  updateVisual(dt) {
    super.updateVisual(dt);
    if (this.screamT > 0 && !this.dead && !this.ragdoll && this.game.inView(this.pos)) { // tête rejetée en arrière, buste cambré
      const b = this.char.bones, k = Math.min(1, (this.C.screamTime - this.screamT) * 4, this.screamT * 4);
      if (b.neck_01) b.neck_01.rotation.x -= 0.7 * k; if (b.spine_03) b.spine_03.rotation.x -= 0.35 * k;
    }
  }
}

// Gonflé (State of Decay : Bloater ; Dying Light : Bomber) : gonflé, verdâtre, lent. À sa mort, nuage toxique.
export class Bloater extends Walker {
  constructor(game, x, z, female, dormant) {
    super(game, x, z, female, dormant, BLOATER, { shirt: 0x5a5236, pants: 0x3a3428, skin: [0.86, 1.02, 0.62], sleeve: 0.34 });
    this.char.root.scale.set(1.32, 1.06, 1.32); this.puffT = rnd(0, 0.4);
  }
  updateVisual(dt) {
    super.updateVisual(dt);
    if (this.dead || (this.puffT -= dt) > 0 || !this.game.inView(this.pos)) return;
    this.puffT = 0.35; // fumerolles vertes : il prévient
    const p = this.pos; this.game.fx.norm.emit(_v.set(p.x + rnd(-0.3, 0.3), p.y + 1.1 + rnd(0, 0.5), p.z + rnd(-0.3, 0.3)), _w.set(rnd(-0.2, 0.2), 0.5, rnd(-0.2, 0.2)), 0x8fae3a, 0.35, 1.2, { grav: -0.1, grow: 1.2, alpha: 0.6 });
  }
  die(dir, explosive, power = 0) {
    super.die(dir, explosive, power);
    this.game.hazards.cloud(this.pos.x, this.pos.z, this.C.cloud, !!this._byHero);
  }
}

// Bondisseur (State of Decay : Feral) : grogne, se ramasse, bondit. Touché, le héros tombe ; la roulade esquive. Après le bond, il récupère.
export class Leaper extends Walker {
  constructor(game, x, z, female, dormant) {
    super(game, x, z, female, dormant, LEAPER, { shirt: 0x24221f, pants: 0x1c1b19, sleeve: 0.62 });
    this.char.root.scale.setScalar(0.95); this.leapCd = 2; this.phase = null; this.pt = 0;
  }
  onStun() { if (this.phase === 'wind') { this.phase = null; this.leapCd = 2.5; this.visY = 0; } }
  onHurt() { this.onStun(); super.onHurt(); }
  special(dt, T, dx, dz, dist) {
    const g = this.game, h = g.hero, C = this.C;
    this.leapCd -= dt;
    if (this.phase === 'wind') {
      this.pt -= dt; this.faceTo(yawOf(h.pos.x - this.pos.x, h.pos.z - this.pos.z), dt, 10); this.visY = -0.18 * Math.min(1, (C.windup - this.pt) * 4);
      if (this.pt <= 0) { // bond vers la position du héros, un peu devant lui
        let dx = h.pos.x - this.pos.x, dz = h.pos.z - this.pos.z; const d = Math.hypot(dx, dz) || 1, k = Math.min(1, C.leapMax / d);
        dx *= k; dz *= k; // vers la position du héros au départ, course plafonnée ; durée selon la longueur
        this.leap = { x0: this.pos.x, z0: this.pos.z, dx, dz, t: 0, T: C.leapTime + C.leapPerM * d * k, hit: false };
        this.phase = 'leap'; g.audio.swoosh();
        this.anim.play('F', 'zAttack', { once: true, restart: true, fade: 0.05, speed: 1.4 });
      }
      return true;
    }
    if (this.phase === 'leap') {
      const L = this.leap; L.t += dt / L.T; const k = Math.min(1, L.t);
      const nx = L.x0 + L.dx * k, nz = L.z0 + L.dz * k; this.move(nx - this.pos.x, nz - this.pos.z);
      this.visY = Math.sin(k * Math.PI) * 1.1;
      if (!L.hit && Math.hypot(h.pos.x - this.pos.x, h.pos.z - this.pos.z) < 1.1) {
        L.hit = true;
        if (h.knockdown(C.down, this.pos)) h.damage(C.leapDmg, this.pos);
        else if (h.slide) g.toast('Esquivé'); // la roulade passe sous le bond
      }
      if (k >= 1) { this.phase = 'recover'; this.pt = C.recover; this.visY = 0; this.anim.play('F', 'zIdle', { fade: 0.15, speed: 0.6 }); }
      return true;
    }
    if (this.phase === 'recover') { if ((this.pt -= dt) <= 0) { this.phase = null; this.leapCd = C.cd * this.game.D.leap; this.walkAnim(0.2); } return true; }
    const hd = Math.hypot(h.pos.x - this.pos.x, h.pos.z - this.pos.z);
    if (this.leapCd <= 0 && !h.dead && hd > C.leapMin && hd < C.leapMax && this.reach(h)) {
      this.phase = 'wind'; this.pt = C.windup; this.anim.play('F', 'zIdle', { fade: 0.1, speed: 3 });
      if (!g.audio.play('leaper', { x: this.pos.x, z: this.pos.z, vol: 1.1, bus: 'voice' })) g.audio.groan(g.audio.panOf(this.pos.x, h.pos.x), 0.22); // grognement : le signal
      return true;
    }
    return false;
  }
}

// Colosse (State of Decay : Juggernaut ; Dying Light : Goon) : grand, lent, très résistant. Barils et fusil à bout portant.
export class Brute extends Walker {
  constructor(game, x, z, female, dormant) {
    super(game, x, z, false, dormant, BRUTE, { shirt: 0x8a5a4c, pants: 0x161414, sleeve: 0.05, skin: [0.98, 0.72, 0.64] }, { r: 0.6, hh: HERO.halfHeight * 1.55 });
    this.char.root.scale.set(1.9, 1.6, 1.9); // massif vu d'en haut : la largeur se lit mieux que la hauteur en caméra plongeante
    // anneau rouge au sol : le Colosse se repère d'un coup d'œil dans la foule (un draw)
    this.ring = new THREE.Mesh(_ringGeo(), new THREE.MeshBasicMaterial({ color: 0xd8301c, transparent: true, opacity: 0.55, depthWrite: false }));
    this.ring.renderOrder = 2; game.level.root.add(this.ring); this.stepT = 0;
    this.chargeCd = 3; this.phase = null; this.pt = 0;
  }
  // Charge : se ramasse en rugissant, fonce vers l'endroit où était le héros, s'arrête au bout de sa course ou contre un mur (sonné).
  special(dt, T, dx, dz, dist) {
    const g = this.game, h = g.hero, C = this.C;
    this.chargeCd -= dt;
    if (this.phase === 'wind') {
      this.pt -= dt; this.faceTo(yawOf(h.pos.x - this.pos.x, h.pos.z - this.pos.z), dt, 8); this.visY = -0.2 * Math.min(1, (C.windup - this.pt) * 3);
      if (this.pt <= 0) {
        const cx = h.pos.x - this.pos.x, cz = h.pos.z - this.pos.z, cd = Math.hypot(cx, cz) || 1;
        this.ch = { ux: cx / cd, uz: cz / cd, left: Math.min(C.chargeSpeed * C.chargeTime, cd + 3), hit: false, stuck: 0 };
        this.phase = 'charge'; this.visY = 0; g.audio.swoosh();
        this.anim.play('F', 'jog', { fade: 0.08, speed: 1.5 });
      }
      return true;
    }
    if (this.phase === 'charge') {
      const c = this.ch, step = Math.min(c.left, C.chargeSpeed * dt);
      // déplacement réellement obtenu par le pas précédent (le contrôleur applique le mouvement au pas physique suivant)
      const moved = c.px === undefined ? c.pstep : Math.hypot(this.pos.x - c.px, this.pos.z - c.pz);
      c.px = this.pos.x; c.pz = this.pos.z;
      this.move(c.ux * step, c.uz * step); this.faceTo(yawOf(c.ux, c.uz), dt, 12); c.left -= step;
      if (!c.hit && Math.hypot(h.pos.x - this.pos.x, h.pos.z - this.pos.z) < 1.4) {
        c.hit = true;
        if (h.knockdown(C.chargeDown, this.pos)) { h.damage(C.chargeDmg, this.pos); g.fx.shake = Math.max(g.fx.shake, 0.35); }
        else if (h.slide) g.toast('Esquivé');
      }
      c.stuck = c.pstep && moved < c.pstep * 0.3 ? c.stuck + dt : 0; c.pstep = step;
      if (c.stuck > 0.12) { // contre un mur : sonné, c'est le moment de vider le chargeur
        this.phase = 'recover'; this.pt = C.wallStun; this.dazed = true; g.fx.shake = Math.max(g.fx.shake, 0.25); g.audio.thud();
        g.fx.impact(_v.set(this.pos.x + c.ux * 0.6, this.pos.y + 1.2, this.pos.z + c.uz * 0.6), _w.set(-c.ux, 0, -c.uz), 'dust');
        this.anim.play('F', 'zIdle', { fade: 0.1, speed: 0.4 }); return true;
      }
      if (c.left <= 0.01) { this.phase = 'recover'; this.pt = C.chargeRecover; this.anim.play('F', 'zIdle', { fade: 0.15, speed: 0.7 }); }
      return true;
    }
    if (this.phase === 'recover') { if ((this.pt -= dt) <= 0) { this.phase = null; this.dazed = false; this.chargeCd = C.chargeCd * g.D.charge; this.walkAnim(0.2); } return true; }
    const hd = Math.hypot(h.pos.x - this.pos.x, h.pos.z - this.pos.z);
    if (this.chargeCd <= 0 && !h.dead && T === h && hd > C.chargeMin && hd < C.chargeMax && this.reach(h)) {
      this.phase = 'wind'; this.pt = C.windup; this.anim.play('F', 'zIdle', { fade: 0.1, speed: 2.5 });
      if (!g.audio.play('roar', { x: this.pos.x, z: this.pos.z, vol: 1.3, jitter: 0.03 })) g.audio.groan(g.audio.panOf(this.pos.x, h.pos.x), 0.35); g.fx.shake = Math.max(g.fx.shake, 0.08); // rugissement : le signal
      return true;
    }
    return false;
  }
  updateVisual(dt) {
    super.updateVisual(dt);
    const r = this.ring; if (!r) return;
    if (this.dead) { r.material.opacity -= dt * 0.5; if (r.material.opacity <= 0) { r.parent?.remove(r); r.material.dispose(); this.ring = null; } return; }
    r.position.set(this.pos.x, this.pos.y + 0.05, this.pos.z); r.rotation.y += dt * 0.6;
    if (this.state !== 'dormant' && (this.stepT -= dt) <= 0 && this.game.inView(this.pos)) { // pas lourds : poussière, secousse de près
      this.stepT = 0.85; const g = this.game, d = Math.hypot(g.hero.pos.x - this.pos.x, g.hero.pos.z - this.pos.z);
      g.fx.impact(_v.set(this.pos.x, this.pos.y + 0.05, this.pos.z), _w.set(0, 1, 0), 'dust');
      if (d < 12) { g.fx.shake = Math.max(g.fx.shake, 0.12 * (1 - d / 12)); g.audio.thud(); }
    }
  }
  dispose() { if (this.ring) { this.ring.parent?.remove(this.ring); this.ring.material.dispose(); this.ring = null; } super.dispose(); }
  damage(n, dir, ex = false, pw = 0) {
    const C = this.C, m = (ex ? C.explosive : this._hitMelee ? C.melee : this._close && pw >= 0.45 ? C.close : C.bullet) * (this.dazed ? 1.5 : 1); // sonné contre un mur : × 1,5
    super.damage(n * m, dir, ex, pw * 0.25); // à peine repoussé
    if (!this.dead && this.knock) this.knock.v *= 0.2;
  }
}

// Blindé (Dead Rising, State of Decay : Juggernaut léger) : casque et gilet. De face, une balle ordinaire ricoche.
export class Armored extends Walker {
  constructor(game, x, z, female, dormant) {
    super(game, x, z, female, dormant, ARMORED, { vest: 0x262a2c, hat: 0x3b4034, shirt: 0x4a4e44, sleeve: 0.62 });
    this.char.root.scale.setScalar(1.1);
  }
  // dir : sens de la balle. De face = la balle va à l'opposé de son regard. Salve rapprochée, mêlée : pas de protection.
  deflect(dir, power, melee, close) {
    if (melee || (close && power >= 0.45) || !dir) return false;
    return dir.x * Math.sin(this.yaw) + dir.z * Math.cos(this.yaw) < -0.25;
  }
}

export class Raider extends Enemy {
  constructor(game, x, z) {
    super(game, 'raider', x, z, { layered: true, member: G.ENEMY | G.RAIDER });
    this.hp = RAIDER.hp; this.state = 'dormant'; this.t = rnd(0.5, 1.5); this.shotsLeft = 0; this.shotCd = 0; this.flinch = 0;
    this.gun = Math.random() < 0.3 ? 'shotgun' : 'pistol'; // ce qu'il lâchera
    this.home = { x, z }; // poste : il y revient après un recul
    this.yaw = Math.PI; this.char.root.rotation.y = this.yaw;
    this.anim.play('L', 'crouch'); this.anim.play('U', 'crouch');
  }
  wake() { if (this.state === 'dormant') { this.state = 'hide'; this.t = rnd(0.3, 1.2); } }
  onHurt() {
    this.wake(); this.flinch = 0.3 + (this.power || 0) * 0.3;
    this.anim.play('U', 'hit', { once: true, restart: true, fade: 0.05, speed: 1.1 });
    if (this.state === 'peek' && Math.random() < 0.5) { this.state = 'hide'; this.t = rnd(...RAIDER.hide); }
  }
  damage(n, dir, ex = false, pw = 0) { super.damage(n, dir, ex, pw); if (this.knock && !ex && pw < 0.7) this.knock.v *= 0.25; } // recul atténué : il garde son couvert
  myCover() { const c = this.game.dest.findCover(this.pos, 1.4); return c && c.top > 0.8 ? c : null; }
  aimHeight() { return this.state === 'hide' || this.state === 'dormant' ? 0.85 : 1.3; }
  // butin : son arme et de quoi la charger (pistolet ou canon scié), parfois une trousse
  die(dir, explosive, power = 0) {
    super.die(dir, explosive, power);
    const loot = this.gun === 'shotgun' ? ['shells', 'shells'] : ['ammo'];
    if (this.game.hero.inv.rifle?.owned && Math.random() < 0.6) loot.push('rammo'); // v0.33.0 : le fusil se nourrit aussi sur les pillards
    if (this.gun === 'shotgun' && !this.game.hero.inv.shotgun.owned) loot.unshift('shotgun');
    if (Math.random() < 0.3) loot.push('med');
    if (Math.random() < 0.35) loot.push('lure'); // pétards des pillards
    this.game.after(0.6, () => this.game.dropLoot(this.pos.x, this.pos.z, loot));
  }
  // mort-vivant le plus proche s'il est dangereux (moins de 8 m et plus près que le héros)
  zombieThreat(heroDist) {
    let best = null, bd = Math.min(8, heroDist);
    for (const e of this.game.enemies) {
      if (e.kind === 'raider' || e.dead || e.state === 'dormant') continue;
      const d = Math.hypot(e.pos.x - this.pos.x, e.pos.z - this.pos.z);
      if (d < bd && this.game.grid.los(this.pos.x, this.pos.z, e.pos.x, e.pos.z)) { best = e; bd = d; }
    }
    return best;
  }
  shootZombie(z) {
    const g = this.game, f = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const origin = new THREE.Vector3(this.pos.x + f.x * 0.45, this.pos.y + 1.38, this.pos.z + f.z * 0.45);
    const target = new THREE.Vector3(z.pos.x, z.pos.y + 1.2, z.pos.z), dir = target.clone().sub(origin).normalize();
    const wall = g.phys.raycast(origin, dir, origin.distanceTo(target), groups(0xffff, G.STATIC | G.COVER));
    if (!wall && Math.random() < 0.65) g.hitEnemy(z, target, dir.clone().negate(), dir, this.gun === 'shotgun' ? 45 : 24, { fromHero: false, power: this.gun === 'shotgun' ? 0.5 : 0 });
    g.fx.tracer(origin, wall ? wall.point : target); g.fx.muzzle(origin, dir);
    g.audio.enemyShot(g.audio.panOf(this.pos.x, g.hero.pos.x));
    g.horde.noise(this.pos.x, this.pos.z, 0.8, { heat: false }); // les tirs des pillards réveillent les morts, sans remplir la jauge du héros
    this.anim.play('U', 'shoot', { fade: 0.03, restart: true, speed: 2, once: true });
  }
  update(dt) {
    if (this.dead) return this.updateDead(dt);
    const g = this.game, h = g.hero;
    const dx = h.pos.x - this.pos.x, dz = h.pos.z - this.pos.z, dist = Math.hypot(dx, dz);
    // les morts-vivants d'abord : un pillard assailli se défend, quel que soit le héros
    if (!this.dead && this.flinch <= 0 && (this.zT = (this.zT || 0) - dt) <= 0) { this.threat = this.zombieThreat(dist); this.zT = 0.3; }
    if (this.threat && !this.threat.dead) {
      this.wake(); this.shotCd -= dt;
      const zx = this.threat.pos.x - this.pos.x, zz = this.threat.pos.z - this.pos.z;
      this.faceTo(yawOf(zx, zz), dt, 10); this.anim.play('L', 'idle', { fade: 0.12 }); this.anim.play('U', 'aim', { fade: 0.1 });
      if (this.shotCd <= 0) { this.shootZombie(this.threat); this.shotCd = (this.gun === 'shotgun' ? 0.9 : RAIDER.shotDelay) + rnd(0, 0.3); }
      this.applyKnock(dt);
      return;
    }
    if (!this.applyKnock(dt)) { // retour au poste
      const hx = this.home.x - this.pos.x, hz = this.home.z - this.pos.z, hd = Math.hypot(hx, hz);
      if (hd > 0.05) this.move(hx / hd * Math.min(hd, 1.2 * dt), hz / hd * Math.min(hd, 1.2 * dt)); // au poste : aucun appel au contrôleur
    }
    if (this.flinch > 0) { this.flinch -= dt; if (this.flinch > 0) return; this.anim.play('U', this.state === 'hide' ? 'crouch' : 'aim', { fade: 0.12 }); }
    if (this.state === 'dormant') { if (dist < 15) this.wake(); return; }
    if (h.dead) { this.anim.play('L', 'idle'); this.anim.play('U', 'pistolIdle'); return; }
    if (dist > RAIDER.range) { this.anim.play('L', 'crouch'); this.anim.play('U', 'crouch'); this.faceTo(yawOf(dx, dz), dt, 3); return; }
    this.t -= dt; this.shotCd -= dt;
    const exposed = !this.myCover() || dist < 4.5;
    if (exposed && this.state !== 'exposed') { this.state = 'exposed'; this.shotsLeft = 99; }
    else if (!exposed && this.state === 'exposed') { this.state = 'hide'; this.t = rnd(...RAIDER.hide); } // de nouveau à couvert
    if (this.state === 'hide') {
      this.faceTo(yawOf(dx, dz), dt, 4);
      this.anim.play('L', 'crouch'); this.anim.play('U', 'crouch');
      if (this.t <= 0) { this.state = 'peek'; this.t = RAIDER.peek + rnd(0, 0.6); this.shotsLeft = RAIDER.burst[0] + (Math.random() < 0.5 ? 1 : 0); this.shotCd = 0.35; }
    } else {
      this.faceTo(yawOf(dx, dz), dt, 10);
      this.anim.play('L', 'idle', { fade: 0.12 }); this.anim.play('U', 'aim', { fade: 0.1 });
      if (this.shotCd <= 0 && this.shotsLeft > 0 && dist < RAIDER.range) { this.shoot(dist); this.shotsLeft--; this.shotCd = RAIDER.shotDelay + rnd(0, 0.25) + (this.state === 'exposed' ? 0.35 : 0); }
      if (this.state === 'peek' && (this.t <= 0 || this.shotsLeft <= 0) && this.shotCd < 0.1) { this.state = 'hide'; this.t = rnd(...RAIDER.hide); }
    }
  }
  shoot(dist) {
    const g = this.game, h = g.hero;
    const f = new THREE.Vector3(Math.sin(this.yaw), 0, Math.cos(this.yaw));
    const origin = new THREE.Vector3(this.pos.x + f.x * 0.45, this.pos.y + 1.38, this.pos.z + f.z * 0.45);
    const target = h.targetPoint(new THREE.Vector3());
    const dir = target.clone().sub(origin); const td = dir.length(); dir.divideScalar(td);
    const spread = RAIDER.spread * g.D.aim * (h.slide ? 2.4 : h.sprinting ? 1.9 : h.hidden || Math.abs(h.lean) > 0.3 ? 1 : 1.4) * (1 + dist / 25);
    dir.x += rnd(-spread, spread); dir.y += rnd(-spread, spread) * 0.4; dir.z += rnd(-spread, spread); dir.normalize();
    // obstacle haut juste devant (van, mur) : se décaler sur le côté dégagé, comme le héros
    const flt0 = groups(0xffff, G.STATIC | G.COVER);
    if (g.phys.raycast(origin, dir, 1.6, flt0)) {
      const side = new THREE.Vector3(-f.z, 0, f.x);
      for (const s of [1, -1]) {
        const o2 = origin.clone().addScaledVector(side, 0.7 * s);
        if (!g.phys.raycast(origin, side.clone().multiplyScalar(s), 0.75, flt0) && !g.phys.raycast(o2, dir, 1.6, flt0)) { origin.copy(o2); break; }
      }
    }
    // son propre couvert barre encore la ligne : il ne tire pas dedans, il se recache
    const own = this.myCover(), blk = own && g.phys.raycast(origin, dir, 3, groups(0xffff, G.COVER));
    if (blk && blk.owner?.type === 'chunk' && blk.owner.chunk.cover === own.cover) { this.state = 'hide'; this.t = rnd(0.6, 1.2); return; }
    const hit = g.phys.raycast(origin, dir, td + 6, groups(0xffff, G.STATIC | G.COVER | G.PROP | G.DEBRIS | G.GROUND));
    // le héros est touché si rien ne bloque avant lui et si la balle passe près de son axe
    const closest = _w.copy(target).sub(origin).dot(dir);
    const miss = _d.copy(origin).addScaledVector(dir, closest).sub(target).setY(0).length();
    let end;
    if (hit && hit.toi < closest - 0.35) { end = hit.point; g.resolveHit(hit, dir, RAIDER.damage, this); }
    else if (miss < 0.4 && !h.dead) { end = origin.clone().addScaledVector(dir, closest); h.damage(RAIDER.damage, this.pos); }
    else end = hit ? hit.point : origin.clone().addScaledVector(dir, td + 6);
    g.fx.tracer(origin, end); g.fx.muzzle(origin, dir);
    g.audio.enemyShot(g.audio.panOf(this.pos.x, h.pos.x));
    g.horde.noise(this.pos.x, this.pos.z, 0.8, { heat: false }); // les tirs des pillards réveillent les morts, sans remplir la jauge du héros
    this.anim.play('U', 'shoot', { fade: 0.03, restart: true, speed: 2, once: true });
    this.game.after(0.15, () => { if (!this.dead && this.state !== 'hide') this.anim.play('U', 'aim', { fade: 0.1 }); });
  }
}

// Registre des classes d'ennemis (types déclarés dans types.js) : game.spawn ne connaît que cette table
export const ENEMIES = {
  walker: (g, x, z, f, d) => new Walker(g, x, z, f, d),
  runner: (g, x, z, f) => new Runner(g, x, z, f),
  screamer: (g, x, z, f, d) => new Screamer(g, x, z, f, d),
  armored: (g, x, z, f, d) => new Armored(g, x, z, f, d),
  bloater: (g, x, z, f, d) => new Bloater(g, x, z, f, d),
  leaper: (g, x, z, f, d) => new Leaper(g, x, z, f, d),
  brute: (g, x, z, f, d) => new Brute(g, x, z, f, d),
  raider: (g, x, z) => new Raider(g, x, z),
};
