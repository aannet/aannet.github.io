import * as THREE from 'three';

// Coup de pied avant (jambe arrière) généré à partir de la garde : les packs gratuits n'en ont pas.
// Le squelette source est posé en garde, puis chaque clé oriente les os vers des directions voulues dans
// l'espace du personnage (+Z devant, +Y en haut) : on n'a pas à connaître les axes propres à chaque os.
// Tout le corps travaille : le bassin recule et descend, le buste bascule en arrière (réparti sur 3 vertèbres,
// le cou compense pour garder le regard), les bras font balancier, la jambe d'appui plie avec le pied
// gardé au sol par une IK à deux os.
const POSED = ['pelvis', 'spine_01', 'spine_02', 'spine_03', 'neck_01', 'upperarm_l', 'upperarm_r',
  'thigh_r', 'calf_r', 'foot_r', 'thigh_l', 'calf_l', 'foot_l'];
const v = (x, y, z) => new THREE.Vector3(x, y, z).normalize();
// lean : bascule totale du buste (rad, négatif = en arrière) ; back / drop : recul et descente du bassin (m)
// armL / armR : balancier des bras (rad autour de l'axe latéral ; positif = un bras qui pend part vers l'arrière)
const KEYS = [
  { t: 0, pose: null },
  { t: 0.09, pose: { thigh: v(0, -0.15, 1), calf: v(0, -1, -0.2), foot: v(0, -0.3, 1), lean: -0.22, back: 0.03, drop: 0.03, armL: 0.25, armR: 0.15 } }, // genou monté
  { t: 0.17, pose: { thigh: v(0, 0.22, 1), calf: v(0, 0.3, 1), foot: v(0, 0.75, 0.65), lean: -0.55, back: 0.1, drop: 0.06, armL: 0.7, armR: 0.45 } }, // jambe tendue
  { t: 0.27, pose: { thigh: v(0, 0.2, 1), calf: v(0, 0.26, 1), foot: v(0, 0.7, 0.7), lean: -0.5, back: 0.09, drop: 0.06, armL: 0.65, armR: 0.4 } }, // tenue
  { t: 0.37, pose: { thigh: v(0, -0.2, 1), calf: v(0, -1, -0.25), foot: v(0, -0.3, 1), lean: -0.2, back: 0.03, drop: 0.03, armL: 0.2, armR: 0.12 } }, // repli
  { t: 0.5, pose: null },
];
export const KICK_DUR = 0.5;
const X = new THREE.Vector3(1, 0, 0), FWD = new THREE.Vector3(0, 0, 1);

// La 1re frame du jab (notre garde) plie les genoux sans descendre le bassin assez : les orteils passent sous le sol.
// On compare les pieds posés en garde à ceux de l'idle du pack et on décale la piste du bassin d'autant.
export function groundGuard(lib) {
  const root = lib.male.scene;
  let skel = null;
  root.traverse((o) => { if (o.isSkinnedMesh && !skel) skel = o.skeleton; });
  const B = Object.fromEntries(skel.bones.map((b) => [b.name, b]));
  const saved = skel.bones.map((b) => [b.position.clone(), b.quaternion.clone()]);
  const tr = lib.clips.Guard.tracks.find((t) => t.name === 'pelvis.position');
  if (!tr) return;
  const low = () => { root.updateMatrixWorld(true); const p = new THREE.Vector3(); return Math.min(...['ball_l', 'ball_r', 'foot_l', 'foot_r'].map((n) => B[n].getWorldPosition(p).y)); };
  const pose0 = (clip) => {
    skel.bones.forEach((bn, i) => { bn.position.copy(saved[i][0]); bn.quaternion.copy(saved[i][1]); });
    for (const t of clip.tracks) {
      const [n, prop] = t.name.split('.');
      if (B[n] && prop === 'quaternion') B[n].quaternion.fromArray(t.values, 0);
      else if (B[n] && prop === 'position') B[n].position.fromArray(t.values, 0);
    }
  };
  // référence = pieds de l'idle du pack (pas la pose de repos) : la garde reste à la hauteur des autres clips
  pose0(lib.clips.Idle_Loop);
  const rest = low();
  pose0(lib.clips.Guard);
  const dy = rest - low();
  // décalage monde → espace du parent du bassin
  const par = B.pelvis.parent, a = par.worldToLocal(new THREE.Vector3(0, 0, 0)), b = par.worldToLocal(new THREE.Vector3(0, dy, 0)), d = b.sub(a);
  for (let i = 0; i < tr.values.length; i += 3) { tr.values[i] += d.x; tr.values[i + 1] += d.y; tr.values[i + 2] += d.z; }
  skel.bones.forEach((bn, i) => { bn.position.copy(saved[i][0]); bn.quaternion.copy(saved[i][1]); });
  root.updateMatrixWorld(true);
  return dy;
}

export function makeKick(lib) {
  const root = lib.male.scene;
  let skel = null;
  root.traverse((o) => { if (o.isSkinnedMesh && !skel && /superhero/i.test(o.material.name)) skel = o.skeleton; });
  const bones = Object.fromEntries(skel.bones.map((b) => [b.name, b]));
  const saved = skel.bones.map((b) => [b.position.clone(), b.quaternion.clone(), b.scale.clone()]);
  const restore = () => skel.bones.forEach((bn, i) => { bn.position.copy(saved[i][0]); bn.quaternion.copy(saved[i][1]); bn.scale.copy(saved[i][2]); });

  // pose de garde = 1re clé de chaque piste du clip Guard (les os sans piste restent au repos)
  const guard = lib.clips.Guard;
  const applyGuard = () => {
    restore();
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
  const a = new THREE.Vector3(), b2 = new THREE.Vector3(), c = new THREE.Vector3();
  const setWorldQuat = (bone, q) => {
    bone.parent.getWorldQuaternion(pq);
    bone.quaternion.copy(pq.invert().multiply(q));
    bone.updateMatrixWorld(true);
  };
  // tourne l'os pour que (os -> enfant) pointe vers dir
  const aim = (bone, child, dir) => {
    bone.getWorldPosition(a);
    child.getWorldPosition(b2);
    d.setFromUnitVectors(b2.sub(a).normalize(), dir);
    bone.getWorldQuaternion(wq);
    setWorldQuat(bone, d.multiply(wq));
  };
  // rotation de l'os autour de l'axe latéral du perso (X)
  const pitch = (bone, ang) => {
    bone.getWorldQuaternion(wq);
    setWorldQuat(bone, d.setFromAxisAngle(X, ang).multiply(wq));
  };
  // déplace l'os en espace monde
  const shift = (bone, off) => {
    bone.getWorldPosition(a).add(off);
    bone.position.copy(bone.parent.worldToLocal(a));
    bone.updateMatrixWorld(true);
  };
  // IK à deux os : hanche -> genou -> cheville sur la cible, genou vers l'avant
  const ik = (thigh, calf, foot, target) => {
    const hip = thigh.getWorldPosition(new THREE.Vector3());
    const la = calf.getWorldPosition(new THREE.Vector3()).distanceTo(hip);
    const lb = foot.getWorldPosition(new THREE.Vector3()).distanceTo(calf.getWorldPosition(c));
    const to = target.clone().sub(hip), dd = Math.min(to.length(), la + lb - 1e-4);
    const dir = to.normalize();
    const cosA = THREE.MathUtils.clamp((la * la + dd * dd - lb * lb) / (2 * la * dd), -1, 1);
    const perp = FWD.clone().sub(dir.clone().multiplyScalar(FWD.dot(dir))).normalize();
    const knee = hip.clone().addScaledVector(dir, la * cosA).addScaledVector(perp, la * Math.sqrt(1 - cosA * cosA));
    aim(thigh, calf, knee.clone().sub(hip).normalize());
    aim(calf, foot, target.clone().sub(knee).normalize());
  };

  const frames = KEYS.map(({ pose }) => {
    applyGuard();
    if (pose) {
      const ankle = bones.foot_l.getWorldPosition(new THREE.Vector3());
      const footQ = bones.foot_l.getWorldQuaternion(new THREE.Quaternion());
      // bassin : recule, descend, bascule un peu ; le buste part en arrière sur 3 vertèbres, le cou compense
      shift(bones.pelvis, new THREE.Vector3(0, -pose.drop, -pose.back));
      pitch(bones.pelvis, pose.lean * 0.25);
      pitch(bones.spine_01, pose.lean * 0.35);
      pitch(bones.spine_02, pose.lean * 0.25);
      pitch(bones.spine_03, pose.lean * 0.15);
      pitch(bones.neck_01, -pose.lean * 0.6);
      // bras en balancier vers l'arrière
      pitch(bones.upperarm_l, pose.armL);
      pitch(bones.upperarm_r, pose.armR);
      // jambe qui frappe (directions monde : indépendantes de la bascule du bassin)
      aim(bones.thigh_r, bones.calf_r, pose.thigh);
      aim(bones.calf_r, bones.foot_r, pose.calf);
      aim(bones.foot_r, bones.ball_r, pose.foot);
      // jambe d'appui : le pied reste planté, le genou plie
      ik(bones.thigh_l, bones.calf_l, bones.foot_l, ankle);
      setWorldQuat(bones.foot_l, footQ);
    }
    return Object.fromEntries(POSED.map((n) => [n, { q: bones[n].quaternion.toArray(), p: bones[n].position.toArray() }]));
  });

  const times = KEYS.map((k) => k.t);
  const tracks = [];
  for (const n of POSED) tracks.push(new THREE.QuaternionKeyframeTrack(n + '.quaternion', times, frames.flatMap((f) => f[n].q)));
  tracks.push(new THREE.VectorKeyframeTrack('pelvis.position', times, frames.flatMap((f) => f.pelvis.p)));
  // les autres pistes de la garde restent figées (bras, mains, tête…)
  for (const tr of guard.tracks) {
    const [name, prop] = tr.name.split('.');
    if (POSED.includes(name) && (prop === 'quaternion' || (name === 'pelvis' && prop === 'position'))) continue;
    const n = tr.getValueSize(), first = Array.from(tr.values.slice(0, n));
    const T = tr instanceof THREE.QuaternionKeyframeTrack ? THREE.QuaternionKeyframeTrack : THREE.VectorKeyframeTrack;
    tracks.push(new T(tr.name, [0, KICK_DUR], [...first, ...first]));
  }
  restore();
  root.updateMatrixWorld(true);
  return new THREE.AnimationClip('Kick', KICK_DUR, tracks);
}
