import * as THREE from 'three';
import { G, ALL } from './config.js';

// Démembrement aux articulations (personnages Quaternius : un maillage déformé par le squelette).
// Chaque membre = un os coupé et ses descendants. Au détachement : l'os est écrasé (échelle quasi nulle : ses sommets se replient
// sur l'articulation), un double figé dans la pose du moment part dans la physique, un moignon bouche l'articulation.
// Les sous-ensembles de triangles par membre sont calculés une fois par géométrie.
const LIMBS = {
  head: { cut: 'Head', stump: 'neck_01', end: 'Head', mid: 1.0 },
  armL: { cut: 'lowerarm_l', stump: 'upperarm_l', end: 'hand_l', mid: 0.5 },
  armR: { cut: 'lowerarm_r', stump: 'upperarm_r', end: 'hand_r', mid: 0.5 },
  legL: { cut: 'calf_l', stump: 'thigh_l', end: 'foot_l', mid: 0.5 },
  legR: { cut: 'calf_r', stump: 'thigh_r', end: 'foot_r', mid: 0.5 },
};
const COLLAPSE = 1e-4, MAX_LIMBS = 24, LIFE = 9;
const SUB = new Map(); // géométrie -> membre -> { tri: [indices de sommets], verts: [sommets uniques] }
let STUMP = null;
const stumpMesh = () => {
  if (!STUMP) { STUMP = { geo: new THREE.IcosahedronGeometry(0.06, 1), mat: new THREE.MeshLambertMaterial({ color: 0x5a0d0b, emissive: 0x1a0202 }) }; STUMP.geo.userData.shared = STUMP.mat.userData.shared = true; }
  const m = new THREE.Mesh(STUMP.geo, STUMP.mat); m.scale.set(1, 0.7, 1); m.userData.stump = true; return m;
};
const _v = new THREE.Vector3(), _a = new THREE.Vector3(), _b = new THREE.Vector3();

function subsetFor(mesh, limb) {
  const geo = mesh.geometry;
  let per = SUB.get(geo); if (!per) SUB.set(geo, (per = {}));
  if (per[limb]) return per[limb];
  const bones = mesh.skeleton.bones, root = bones.find((b) => b.name === LIMBS[limb].cut), set = new Set();
  root?.traverse((o) => { const i = bones.indexOf(o); if (i >= 0) set.add(i); });
  const si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight, n = si.count, mine = new Uint8Array(n);
  for (let i = 0; i < n; i++) { let best = 0, bi = -1; for (let k = 0; k < 4; k++) { const w = sw.getComponent(i, k); if (w > best) { best = w; bi = si.getComponent(i, k); } } mine[i] = set.has(bi) ? 1 : 0; }
  const idx = geo.index ? geo.index.array : [...Array(n).keys()], tri = [], used = new Map();
  for (let t = 0; t < idx.length; t += 3) if (mine[idx[t]] && mine[idx[t + 1]] && mine[idx[t + 2]]) for (let k = 0; k < 3; k++) { const v = idx[t + k]; if (!used.has(v)) used.set(v, used.size); tri.push(used.get(v)); }
  return (per[limb] = { tri, verts: [...used.keys()] });
}

// matériau propre au membre détaché : mêmes couleurs, mais son flash de dégâts ne suit plus celui du corps
function limbMat(mat) {
  const u = mat.userData.u; if (!u) return mat;
  const c = mat.clone(), u2 = { ...u, uFlash: { value: 0 } };
  c.onBeforeCompile = (sh) => { mat.onBeforeCompile(sh); Object.assign(sh.uniforms, u2); };
  c.customProgramCacheKey = mat.customProgramCacheKey; c.userData = { u: u2, limb: true };
  return c;
}

export class Dismember {
  constructor(game) { this.g = game; this.list = []; }
  reset() { this.list = []; }

  // membre le plus proche du point d'impact (articulation à mi-longueur), ou null si c'est le tronc
  nearest(actor, p) {
    let best = null, bd = 0.42;
    for (const [k, L] of Object.entries(LIMBS)) {
      if (actor.cut?.has(k)) continue;
      const b = actor.char.bones[L.cut], e = actor.char.bones[L.end]; if (!b || !e) continue;
      b.getWorldPosition(_a); e.getWorldPosition(_b); if (k === 'head') _a.y += 0.1;
      const d = _v.lerpVectors(_a, _b, L.mid === 1 ? 0 : L.mid).distanceTo(p);
      if (d < bd) { bd = d; best = k; }
    }
    return best;
  }

  // décide après un coup : explosion (plusieurs membres à la mort), salve (membre touché), tir précis (tête à la mort)
  consider(actor, { point, dir, power = 0, explosive = false, killed }) {
    if (!actor.char?.bones?.Head) return;
    if (explosive) {
      if (!killed) return;
      const keys = Object.keys(LIMBS).filter((k) => !actor.cut?.has(k)).sort(() => Math.random() - 0.5);
      const n = Math.random() < 0.85 ? 1 + (Math.random() * 3 | 0) : 0;
      keys.slice(0, n).forEach((k, i) => this.detach(actor, k, dir, 1.4 + i * 0.3));
      return;
    }
    if (!point) return;
    const k = this.nearest(actor, point); if (!k) return;
    const t = this.g.time;
    if (actor._cutT && t - actor._cutT < 0.15) return; // une salve n'arrache qu'un membre
    let p = 0;
    if (power >= 0.35) p = k === 'head' || k.startsWith('leg') ? (killed ? 0.4 + power * 0.5 : 0) : 0.3 + power * 0.45;
    if (actor._cutBonus && (k.startsWith('arm') || killed)) p += actor._cutBonus; // hachette
    else if (killed && k === 'head') p = 0.35;
    if (Math.random() < p) { actor._cutT = t; this.detach(actor, k, dir, 0.6 + power); }
  }

  detach(actor, limb, dir, power = 1) {
    const ch = actor.char, L = LIMBS[limb], bone = ch.bones[L.cut], stumpBone = ch.bones[L.stump];
    if (!bone || actor.cut?.has(limb)) return;
    const body = actor._casters || actor._findCasters?.() || []; // corps vêtu (les yeux ne portent pas d'ombre)
    ch.root.updateMatrixWorld(true);
    const g = this.g, center = new THREE.Vector3(), pieces = [];
    for (const mesh of body) {
      const S = subsetFor(mesh, limb); if (!S.tri.length) continue;
      mesh.skeleton.update();
      const geo = new THREE.BufferGeometry(), pos = new Float32Array(S.verts.length * 3);
      S.verts.forEach((vi, j) => { mesh.getVertexPosition(vi, _v).applyMatrix4(mesh.matrixWorld); pos.set([_v.x, _v.y, _v.z], j * 3); center.add(_v); });
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      for (const [name, a] of Object.entries(mesh.geometry.attributes)) {
        if (name === 'position' || name === 'normal' || name === 'skinIndex' || name === 'skinWeight') continue;
        const arr = new a.array.constructor(S.verts.length * a.itemSize);
        S.verts.forEach((vi, j) => { for (let c = 0; c < a.itemSize; c++) arr[j * a.itemSize + c] = a.array[vi * a.itemSize + c]; });
        geo.setAttribute(name, new THREE.BufferAttribute(arr, a.itemSize, a.normalized));
      }
      geo.setIndex(S.tri); pieces.push({ geo, mat: limbMat(mesh.material), n: S.verts.length });
    }
    const nv = pieces.reduce((s, x) => s + x.n, 0); if (!nv) return;
    center.divideScalar(nv);
    const grp = new THREE.Group(), box = new THREE.Box3();
    for (const { geo, mat } of pieces) {
      geo.translate(-center.x, -center.y, -center.z); geo.computeVertexNormals(); geo.computeBoundingBox(); box.union(geo.boundingBox);
      const m = new THREE.Mesh(geo, mat); m.castShadow = true; grp.add(m);
    }
    grp.position.copy(center); g.level.root.add(grp);
    // l'os coupé se replie sur l'articulation ; moignon au bout de l'os parent
    (actor.cut ||= new Set()).add(limb); (actor.cutBones ||= []).push(bone); bone.scale.setScalar(COLLAPSE);
    if (stumpBone) { const s = stumpMesh(); s.position.copy(bone.position); stumpBone.add(s); }
    // physique : boîte du membre, éjecté dans l'axe du coup
    if (this.list.length >= MAX_LIMBS) this._kill(this.list[0]);
    const size = box.getSize(_v), hb = [Math.max(0.04, size.x / 2), Math.max(0.04, size.y / 2), Math.max(0.04, size.z / 2)];
    const { body: rb } = g.phys.addDynamic(center, new THREE.Quaternion(), { box: hb }, { member: G.DEBRIS, density: 1.1, filter: ALL & ~G.HERO & ~G.ENEMY, angDamp: 0.4 });
    const m = rb.mass(), d = dir ? _a.copy(dir).setY(0).normalize() : _a.set(Math.random() - 0.5, 0, Math.random() - 0.5).normalize();
    rb.applyImpulse({ x: (d.x * 2.2 + (Math.random() - 0.5) * 1.5) * m * power, y: (1.6 + Math.random() * 1.8) * m * power, z: (d.z * 2.2 + (Math.random() - 0.5) * 1.5) * m * power }, true);
    rb.applyTorqueImpulse({ x: (Math.random() - 0.5) * m * 0.4, y: (Math.random() - 0.5) * m * 0.4, z: (Math.random() - 0.5) * m * 0.4 }, true);
    const item = { body: rb, grp, age: 0, apply: (p, q) => { grp.position.copy(p); grp.quaternion.copy(q); } };
    g.phys.track(item); this.list.push(item);
    // sang : gerbe, flaque, giclées du moignon
    const fx = g.fx, sp = center.clone();
    fx.splash(sp, d.clone(), 1.6); fx.kill(sp, d.clone());
    for (let i = 1; i <= 3; i++) g.after(0.15 * i, () => { if (stumpBone) { stumpBone.getWorldPosition(_b); fx.impact(_b.clone(), new THREE.Vector3(0, 1, 0), 'flesh', d.clone()); } });
    actor.onLimbLost?.(limb);
  }

  // membre absent dès l'apparition (Hurleur) : os replié et moignon, sans morceau ni sang
  strip(actor, limb) {
    const ch = actor.char, L = LIMBS[limb], bone = ch.bones[L.cut], st = ch.bones[L.stump];
    if (!bone || actor.cut?.has(limb)) return;
    (actor.cut ||= new Set()).add(limb); (actor.cutBones ||= []).push(bone); bone.scale.setScalar(COLLAPSE);
    if (st) { const s = stumpMesh(); s.position.copy(bone.position); st.add(s); }
  }

  // l'animation réécrit l'échelle des os : on replie les os coupés après chaque mise à jour
  enforce(actor) { if (actor.cutBones) for (const b of actor.cutBones) b.scale.setScalar(COLLAPSE); }

  update(dt) {
    for (let i = this.list.length - 1; i >= 0; i--) {
      const it = this.list[i]; it.age += dt;
      if (it.age > LIFE - 1.5) it.grp.position.y -= dt * 0.25; // s'enfonce avant de disparaître
      if (it.age > LIFE) this._kill(it);
    }
  }
  _kill(it) {
    const g = this.g; g.phys?.untrack(it); if (g.phys) g.phys.removeBody(it.body);
    it.grp.parent?.remove(it.grp); it.grp.traverse((o) => { o.geometry?.dispose(); if (o.material?.userData.limb) o.material.dispose(); });
    this.list.splice(this.list.indexOf(it), 1);
  }
}
