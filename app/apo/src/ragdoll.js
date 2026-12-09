import * as THREE from 'three';
import { RAPIER } from './physics.js';
import { G, groups, PHYS_BUDGET } from './config.js';

// Ragdoll simplifié à 8 corps, réservé aux morts par explosion.
// [os piloté, os de fin du segment, rayon, parent]
const SEGS = [
  ['pelvis', 'spine_02', 0.14, -1],
  ['spine_02', 'Head', 0.16, 0],
  ['upperarm_l', 'hand_l', 0.06, 1],
  ['upperarm_r', 'hand_r', 0.06, 1],
  ['thigh_l', 'calf_l', 0.08, 0],
  ['thigh_r', 'calf_r', 0.08, 0],
  ['calf_l', 'foot_l', 0.065, 4],
  ['calf_r', 'foot_r', 0.065, 5],
];
const Y = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3();

export class Ragdolls {
  constructor(phys) { this.phys = phys; this.list = []; }

  // Budget : un nouveau ragdoll ne chasse un ancien que si celui-ci a eu le temps de tomber
  canSpawn() { return this.list.length < PHYS_BUDGET.maxRagdolls || this.list[0].age > 0.8; }

  spawn(char, impulse) {
    if (this.list.length >= PHYS_BUDGET.maxRagdolls) this.freeze(this.list[0]);
    const w = this.phys.world;
    char.root.updateMatrixWorld(true);
    const rd = { char, segs: [], joints: [], age: 0 };
    for (const [bn, en, r, parent] of SEGS) {
      const bone = char.bones[bn], end = char.bones[en];
      bone.getWorldPosition(_a); end.getWorldPosition(_b);
      const len = Math.max(0.12, _a.distanceTo(_b));
      const dir = _v.subVectors(_b, _a).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(Y, dir);
      const c = new THREE.Vector3().addVectors(_a, _b).multiplyScalar(0.5);
      const body = w.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(c.x, c.y, c.z).setRotation(q)
        .setLinearDamping(0.4).setAngularDamping(1.2).setCanSleep(true));
      w.createCollider(RAPIER.ColliderDesc.capsule(Math.max(0.02, len / 2 - r), r).setDensity(1.0).setFriction(0.9)
        .setCollisionGroups(groups(G.RAGDOLL, G.STATIC | G.COVER | G.DEBRIS | G.PROP | G.GROUND)), body);
      const bw = bone.getWorldQuaternion(new THREE.Quaternion());
      const seg = {
        bone, body, parent, rotOff: q.clone().invert().multiply(bw),
        posOff: _v.subVectors(bone.getWorldPosition(new THREE.Vector3()), c).applyQuaternion(q.clone().invert()).clone(),
        p: c.clone(), q: q.clone(), start: _a.clone(),
      };
      seg.apply = (p, qq) => { seg.p.copy(p); seg.q.copy(qq); };
      this.phys.track(seg);
      rd.segs.push(seg);
      const m = body.mass();
      const spread = 0.6 + Math.random() * 0.8;
      body.applyImpulse({ x: impulse.x * m * spread, y: impulse.y * m * spread, z: impulse.z * m * spread }, true);
    }
    for (const seg of rd.segs) {
      if (seg.parent < 0) continue;
      const P = rd.segs[seg.parent];
      const a1 = _a.copy(seg.start).sub(P.p).applyQuaternion(_q.copy(P.q).invert());
      const a2 = _b.copy(seg.start).sub(seg.p).applyQuaternion(_q2.copy(seg.q).invert());
      const j = w.createImpulseJoint(RAPIER.JointData.spherical({ x: a1.x, y: a1.y, z: a1.z }, { x: a2.x, y: a2.y, z: a2.z }), P.body, seg.body, true);
      rd.joints.push(j);
    }
    this.list.push(rd);
    return rd;
  }

  // Applique la pose des corps aux os (parents d'abord).
  pose() {
    for (const rd of this.list) {
      for (const seg of rd.segs) {
        const parent = seg.bone.parent;
        parent.updateWorldMatrix(true, false);
        parent.getWorldQuaternion(_q);
        _q2.copy(seg.q).multiply(seg.rotOff);
        seg.bone.quaternion.copy(_q.invert()).multiply(_q2);
        if (seg.parent < 0) {
          _a.copy(seg.posOff).applyQuaternion(seg.q).add(seg.p);
          seg.bone.position.copy(parent.worldToLocal(_a));
        }
        seg.bone.updateMatrixWorld(true);
      }
    }
  }

  update(dt) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const rd = this.list[i]; rd.age += dt;
      const asleep = rd.segs.every((s) => s.body.isSleeping());
      if (rd.age > 5 || (rd.age > 1.5 && asleep)) this.freeze(rd);
    }
  }

  // Fige la pose et rend les corps au moteur.
  freeze(rd) {
    const w = this.phys.world;
    for (const j of rd.joints) w.removeImpulseJoint(j, true);
    for (const s of rd.segs) { this.phys.untrack(s); this.phys.removeBody(s.body); }
    this.list.splice(this.list.indexOf(rd), 1);
    rd.char.frozenRagdoll = true;
  }

  count() { return this.list.length; }
}
