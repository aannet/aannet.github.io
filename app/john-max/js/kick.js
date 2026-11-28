import * as THREE from 'three';

// Coup de pied avant (jambe arrière) généré à partir de la garde : les packs gratuits n'en ont pas.
// On pose le squelette source en garde, puis on oriente cuisse, mollet, pied et buste vers des directions
// voulues (dans l'espace du personnage : +Z devant, +Y en haut). Ça évite de connaître les axes propres
// à chaque os. Toutes les autres pistes restent figées sur la garde (bras, tête…).
const LEG = ['thigh_r', 'calf_r', 'foot_r', 'spine_01'];
const v = (x, y, z) => new THREE.Vector3(x, y, z).normalize();
const KEYS = [ // instant (s de clip) -> directions cuisse / mollet / pied, inclinaison du buste (rad, négatif = en arrière)
  { t: 0, pose: null },
  { t: 0.09, pose: { thigh: v(0, -0.15, 1), calf: v(0, -1, -0.2), foot: v(0, -0.3, 1), lean: -0.12 } }, // genou monté
  { t: 0.17, pose: { thigh: v(0, 0.22, 1), calf: v(0, 0.3, 1), foot: v(0, 0.75, 0.65), lean: -0.3 } }, // jambe tendue
  { t: 0.27, pose: { thigh: v(0, 0.2, 1), calf: v(0, 0.26, 1), foot: v(0, 0.7, 0.7), lean: -0.28 } }, // tenue
  { t: 0.37, pose: { thigh: v(0, -0.2, 1), calf: v(0, -1, -0.25), foot: v(0, -0.3, 1), lean: -0.1 } }, // repli
  { t: 0.5, pose: null },
];
export const KICK_DUR = 0.5;

export function makeKick(lib) {
  const root = lib.male.scene;
  let skel = null;
  root.traverse((o) => { if (o.isSkinnedMesh && !skel && /superhero/i.test(o.material.name)) skel = o.skeleton; });
  const bones = Object.fromEntries(skel.bones.map((b) => [b.name, b]));
  const saved = skel.bones.map((b) => [b.position.clone(), b.quaternion.clone(), b.scale.clone()]);

  // pose de garde = 1re clé de chaque piste du clip Guard
  const guard = lib.clips.Guard;
  const applyGuard = () => {
    for (const tr of guard.tracks) {
      const [name, prop] = tr.name.split('.');
      const b = bones[name];
      if (!b) continue;
      if (prop === 'quaternion') b.quaternion.fromArray(tr.values, 0);
      else if (prop === 'position') b.position.fromArray(tr.values, 0);
      else if (prop === 'scale') b.scale.fromArray(tr.values, 0);
    }
    root.updateMatrixWorld(true);
  };

  const wq = new THREE.Quaternion(), pq = new THREE.Quaternion(), d = new THREE.Quaternion();
  const a = new THREE.Vector3(), b2 = new THREE.Vector3();
  // tourne l'os pour que (os -> enfant) pointe vers dir, en espace monde (= espace perso ici)
  const aim = (bone, child, dir) => {
    bone.getWorldPosition(a);
    child.getWorldPosition(b2);
    d.setFromUnitVectors(b2.sub(a).normalize(), dir);
    bone.getWorldQuaternion(wq);
    bone.parent.getWorldQuaternion(pq);
    bone.quaternion.copy(pq.invert().multiply(d.multiply(wq)));
    bone.updateMatrixWorld(true);
  };
  const leanBy = (bone, ang) => {
    bone.getWorldQuaternion(wq);
    bone.parent.getWorldQuaternion(pq);
    d.setFromAxisAngle(new THREE.Vector3(1, 0, 0), ang);
    bone.quaternion.copy(pq.invert().multiply(d.multiply(wq)));
    bone.updateMatrixWorld(true);
  };

  const frames = KEYS.map(({ pose }) => {
    applyGuard();
    if (pose) {
      leanBy(bones.spine_01, pose.lean);
      aim(bones.thigh_r, bones.calf_r, pose.thigh);
      aim(bones.calf_r, bones.foot_r, pose.calf);
      aim(bones.foot_r, bones.ball_r, pose.foot);
    }
    return Object.fromEntries(LEG.map((n) => [n, bones[n].quaternion.toArray()]));
  });

  const times = KEYS.map((k) => k.t);
  const tracks = [];
  for (const tr of guard.tracks) {
    const [name, prop] = tr.name.split('.');
    if (prop === 'quaternion' && LEG.includes(name)) {
      tracks.push(new THREE.QuaternionKeyframeTrack(tr.name, times, frames.flatMap((f) => f[name])));
    } else {
      const n = tr.getValueSize(), first = Array.from(tr.values.slice(0, n));
      const T = tr instanceof THREE.QuaternionKeyframeTrack ? THREE.QuaternionKeyframeTrack : THREE.VectorKeyframeTrack;
      tracks.push(new T(tr.name, [0, KICK_DUR], [...first, ...first]));
    }
  }
  // remet le squelette source dans son état d'origine (il sert de modèle aux clones)
  skel.bones.forEach((bn, i) => { bn.position.copy(saved[i][0]); bn.quaternion.copy(saved[i][1]); bn.scale.copy(saved[i][2]); });
  root.updateMatrixWorld(true);
  return new THREE.AnimationClip('Kick', KICK_DUR, tracks);
}
