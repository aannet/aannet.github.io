import * as THREE from 'three';
import { CFG, G, groups } from './config.js';
import { Model } from './model.js';
import { ARENA } from './level.js';

const _v = new THREE.Vector3();
const NO_BLOCK = new Set(['knock', 'grabbed', 'down', 'enter']);

// Base commune héros / ennemis : modèle riggé + AnimationMixer, capsule cinématique (pousse le décor).
// La logique de chaque perso choisit les clips ; la base gère la lecture et le placement.
// Tous les clips Quaternius posent les orteils ~4,5 cm plus bas que la pose de repos (mesuré : os ball à -0,03
// en idle, jab, garde ; +0,016 au repos). On remonte le modèle d'autant plutôt que de retoucher chaque clip.
const FOOT_LIFT = 0.045;

export class Character {
  constructor(game, look, opts = {}) {
    this.game = game;
    this.model = new Model(game.lib, look);
    game.scene.add(this.model.root);
    this.x = opts.x || 0;
    this.z = opts.z || 0;
    this.facing = opts.facing || 1;
    this.yaw = this.facing > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.lean = 0; // léger pivot vers la profondeur quand il se déplace en Z
    this.pitch = 0; // buste penché vers l'avant (course), en arrière (freinage)
    this.turnRate = 20;
    this.kx = 0;
    this.y = 0; // hauteur en l'air (chutes animées)
    this.vx = 0;
    this.vy = 0;
    this.maxHp = opts.hp || 100;
    this.hp = this.maxHp;
    this.state = 'free';
    this.t = 0;
    this.clip = null;

    const { R, world } = game;
    this.body = world.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(this.x, 0.9, this.z));
    this.collider = world.createCollider(
      R.ColliderDesc.capsule(0.5, 0.28).setCollisionGroups(groups(G.CHAR, G.PROPS)),
      this.body
    );
  }

  get rig() { return this.model; } // flash du juice

  setState(s) {
    this.state = s;
    this.t = 0;
  }

  // Lance un clip s'il n'est pas déjà en cours. Retourne l'action.
  anim(name, opts) {
    if (this.clip === name && !opts?.restart) {
      const a = this.model.actions[name];
      if (opts?.speed != null) a.timeScale = opts.speed;
      return a;
    }
    this.clip = name;
    return this.model.play(name, opts);
  }

  clampArena() {
    if (this.state !== 'enter') this.x = Math.max(ARENA.minX, Math.min(ARENA.maxX, this.x));
    this.z = Math.max(ARENA.minZ, Math.min(ARENA.maxZ, this.z));
    if (this.y === 0 && !NO_BLOCK.has(this.state)) this.game.level.breakables?.block(this, this.lastX ?? this.x);
    this.lastX = this.x;
  }

  // Avance l'animation et place le modèle
  step(dt, leanTarget = 0, pitchTarget = 0) {
    if (dt <= 0) return;
    this.model.mixer.timeScale = CFG.animSpeed;
    this.model.update(dt);
    const goal = this.facing > 0 ? Math.PI / 2 : -Math.PI / 2;
    this.yaw += (goal - this.yaw) * (1 - Math.exp(-this.turnRate * dt));
    this.lean += (leanTarget - this.lean) * (1 - Math.exp(-10 * dt));
    this.pitch += (pitchTarget - this.pitch) * (1 - Math.exp(-14 * dt));
    const root = this.model.root;
    root.position.set(this.x, this.y + FOOT_LIFT, this.z);
    root.rotation.set(this.pitch, this.yaw + this.lean * this.facing, 0, 'YXZ');
    // pas de updateMatrixWorld ici : renderer.render le refait, et tip() / getWorldPosition mettent à jour leurs parents
    this.body.setNextKinematicTranslation({ x: this.x, y: 0.9, z: this.z });
  }

  tip(name, out) {
    return this.model.tips[name].getWorldPosition(out);
  }

  // Distance d'un point à la capsule « hurtbox » du perso debout
  hurtDist(p) {
    const s = this.hScale || 1;
    const y = Math.max(0.25 * s + this.y, Math.min(1.65 * s + this.y, p.y));
    return Math.hypot(p.x - this.x, p.y - y, p.z - this.z);
  }

  headPos(out) {
    return this.tip('head', out).add(_v.set(0, 0.2, 0));
  }
}
