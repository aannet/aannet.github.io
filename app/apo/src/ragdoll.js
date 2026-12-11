import * as THREE from 'three';
import { RAPIER } from './physics.js';
import { G, groups, PHYS_BUDGET } from './config.js';

// Ragdoll à 8 corps (toutes les morts : effondrement au pistolet, projection au fusil et à l'explosion), articulé comme un squelette :
// tous les corps partagent le repère du personnage au moment de la mort (la capsule est tournée dans le corps),
// si bien qu'une charnière autour de l'axe droit du personnage (−X local) a pour angle zéro la pose de départ.
// Sens vérifié dans Rapier : angle négatif = pied qui part en arrière (genou qui plie).
// [os piloté, os de fin, rayon, parent, articulation]
const SEGS = [
  ['pelvis', 'spine_02', 0.14, -1, null],
  ['spine_02', 'Head', 0.16, 0, 'spine'],
  ['upperarm_l', 'hand_l', 0.06, 1, 'shoulder'],
  ['upperarm_r', 'hand_r', 0.06, 1, 'shoulder'],
  ['thigh_l', 'calf_l', 0.08, 0, 'hip'],
  ['thigh_r', 'calf_r', 0.08, 0, 'hip'],
  ['calf_l', 'foot_l', 0.065, 4, 'knee'],
  ['calf_r', 'foot_r', 0.065, 5, 'knee'],
];
// limites des charnières (radians, relatives à la pose de départ) : buste plié en avant, hanche qui fléchit, genou qui plie
const LIMITS = { spine: [-1.0, 0.35], hip: [-0.45, 1.5], knee: [-2.2, 0.08] };
const RIGHT = { x: -1, y: 0, z: 0 };
// un ragdoll ne peut être figé (pour libérer sa place) qu'une fois retombé, sinon il resterait suspendu en l'air
// (bassin près du sol et presque immobile, ou plus de 1,6 s)
function landed(rd) {
  if (rd.age > 1.6) return true;
  const b = rd.segs[0].body, v = b.linvel(), t = b.translation(), g = this.heightAt ? this.heightAt(t.x, t.z) : t.y - 0.3;
  return rd.age > 0.6 && t.y - g < 0.45 && Math.abs(v.y) < 0.3 && Math.hypot(v.x, v.z) < 0.6;
}
const Y = new THREE.Vector3(0, 1, 0);
const _a = new THREE.Vector3(), _b = new THREE.Vector3(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3();

export class Ragdolls {
  constructor(phys) { this.phys = phys; this.list = []; }

  // Budget : un nouveau ragdoll ne chasse un ancien que si celui-ci a eu le temps de tomber
  canSpawn() { return this.list.length < PHYS_BUDGET.maxRagdolls || this.list.some(landed, this); }

  // opts : noise (m/s, écart propre à chaque membre), spin (rotation du buste), buckle (genoux qui lâchent)
  spawn(char, impulse, { noise = 0, spin = 0, buckle = 0 } = {}) {
    if (this.list.length >= PHYS_BUDGET.maxRagdolls) this.freeze(this.list.find(landed, this) || this.list[0]);
    const w = this.phys.world;
    char.root.updateMatrixWorld(true);
    const qRoot = char.root.getWorldQuaternion(new THREE.Quaternion()), qInv = qRoot.clone().invert();
    const rd = { char, segs: [], joints: [], age: 0 };
    char.root.traverse((o) => { if (o.isSkinnedMesh) o.frustumCulled = false; }); // les os s'éloignent de la racine : la sphère ne suit plus
    const spread = 0.85 + Math.random() * 0.3; // une seule poussée pour tout le corps : il part d'un bloc au lieu d'être écartelé
    for (const [bn, en, r, parent, kind] of SEGS) {
      const bone = char.bones[bn], end = char.bones[en];
      bone.getWorldPosition(_a); end.getWorldPosition(_b);
      const len = Math.max(0.12, _a.distanceTo(_b));
      const dir = _v.subVectors(_b, _a).normalize();
      const qCol = qInv.clone().multiply(new THREE.Quaternion().setFromUnitVectors(Y, dir)); // capsule orientée dans le repère du corps
      const c = new THREE.Vector3().addVectors(_a, _b).multiplyScalar(0.5);
      const limb = kind === 'shoulder' || kind === 'knee';
      const body = w.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(c.x, c.y, c.z).setRotation(qRoot)
        .setLinearDamping(0.4).setAngularDamping(limb ? 2.2 : 1.4).setCanSleep(true));
      w.createCollider(RAPIER.ColliderDesc.capsule(Math.max(0.02, len / 2 - r), r).setRotation(qCol).setDensity(1.0).setFriction(0.9)
        .setCollisionGroups(groups(G.RAGDOLL, G.STATIC | G.COVER | G.DEBRIS | G.PROP | G.GROUND)), body);
      const bw = bone.getWorldQuaternion(new THREE.Quaternion());
      const seg = {
        bone, body, parent, kind, rotOff: qInv.clone().multiply(bw),
        posOff: _v.subVectors(bone.getWorldPosition(new THREE.Vector3()), c).applyQuaternion(qInv).clone(),
        p: c.clone(), q: qRoot.clone(), start: _a.clone(),
      };
      seg.apply = (p, qq) => { seg.p.copy(p); seg.q.copy(qq); };
      this.phys.track(seg);
      rd.segs.push(seg);
      const m = body.mass(), k = spread * (kind === null || kind === 'spine' ? 1.1 : 0.9), core = kind === null || kind === 'spine';
      const n = () => (Math.random() - 0.5) * 2 * noise;
      body.applyImpulse({ x: (impulse.x * k + n()) * m, y: (impulse.y * k + n() * 0.5 - (core ? buckle : 0)) * m, z: (impulse.z * k + n()) * m }, true);
      if (kind === 'spine' && spin) body.applyTorqueImpulse({ x: 0, y: spin * m * 0.12, z: 0 }, true);
    }
    for (const seg of rd.segs) {
      if (seg.parent < 0) continue;
      const P = rd.segs[seg.parent];
      const a1 = _a.copy(seg.start).sub(P.p).applyQuaternion(qInv);
      const a2 = _b.copy(seg.start).sub(seg.p).applyQuaternion(qInv);
      const A1 = { x: a1.x, y: a1.y, z: a1.z }, A2 = { x: a2.x, y: a2.y, z: a2.z };
      let j;
      if (LIMITS[seg.kind]) { // charnière limitée
        j = w.createImpulseJoint(RAPIER.JointData.revolute(A1, A2, RIGHT), P.body, seg.body, true);
        j.setLimits(...LIMITS[seg.kind]);
      } else j = w.createImpulseJoint(RAPIER.JointData.spherical(A1, A2), P.body, seg.body, true); // épaule : rotule
      j.setContactsEnabled(false);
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
      if (rd.age > 4.5 || (rd.age > 1.3 && asleep)) this.freeze(rd);
    }
  }

  // Fige la pose et rend les corps au moteur.
  freeze(rd) {
    const w = this.phys.world;
    for (const j of rd.joints) w.removeImpulseJoint(j, true);
    for (const s of rd.segs) { this.phys.untrack(s); this.phys.removeBody(s.body); }
    this.list.splice(this.list.indexOf(rd), 1);
    rd.char.frozenRagdoll = true;
    // corps figé : culling rétabli, sphère recentrée sur le bassin (revue optimisations v0.24.0, G4)
    const pelvis = rd.char.bones.pelvis || rd.char.bones.Hips || rd.char.bones.spine_01;
    if (pelvis) {
      rd.char.root.updateMatrixWorld(true);
      const c = pelvis.getWorldPosition(new THREE.Vector3());
      rd.char.root.traverse((o) => { if (o.isSkinnedMesh) { o.boundingSphere ||= new THREE.Sphere(); o.boundingSphere.center.copy(o.worldToLocal(c.clone())); o.boundingSphere.radius = 1.4; o.frustumCulled = true; } });
    }
  }

  count() { return this.list.length; }
}
