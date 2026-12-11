import RAPIER from '@dimforge/rapier3d-compat';
import * as THREE from 'three';
import { G, groups, ALL } from './config.js';

export { RAPIER };
export async function initPhysics() { await RAPIER.init(); }

const _T = { x: 0, y: 0, z: 0 }, _Q = { x: 0, y: 0, z: 0, w: 1 }; // cibles réutilisées (lectures Rapier sans allocation)
// Monde physique + registre collider -> entité + interpolation rendu.
export class Physics {
  constructor() {
    this.world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });
    this.world.timestep = 1 / 60;
    this.world.numSolverIterations = 6; // articulations des ragdolls tenues (4 par défaut)
    // Correctifs d'allocation (revue optimisations v0.24.0, G1 ; internes de rapier3d-compat 0.21.0, version figée) :
    // sans filtre, plus de rappel JS par collider candidat du contrôleur ; createCollider / removeCollider tiennent déjà la table JS.
    const cs = this.world.colliders;
    cs.castClosure = function (f) { return f ? (h) => f(this.get(h)) : undefined; };
    this.world.mapNewSoftBodies = () => {};
    this.owner = new Map(); // collider.handle -> entité
    this.tracked = new Set(); // corps dynamiques interpolés
    this.staticBody = this.world.createRigidBody(RAPIER.RigidBodyDesc.fixed());
    this.ray = new RAPIER.Ray({ x: 0, y: 0, z: 0 }, { x: 0, y: 0, z: 1 });
    this.stepMs = 0;
  }

  addStaticBox(cx, cy, cz, hx, hy, hz, rotY = 0, member = G.STATIC) {
    const d = RAPIER.ColliderDesc.cuboid(hx, hy, hz).setTranslation(cx, cy, cz)
      .setCollisionGroups(groups(member, ALL)).setFriction(0.8);
    if (rotY) d.setRotation(quatY(rotY));
    return this.world.createCollider(d, this.staticBody);
  }

  // Corps dynamique interpolé. shape: {box:[hx,hy,hz]} | {cyl:[hh,r]} | {capsule:[hh,r]}
  addDynamic(pos, quat, shape, { member = G.PROP, density = 1, friction = 0.7, restitution = 0.1, linDamp = 0.05, angDamp = 0.2, filter = ALL } = {}) {
    const bd = RAPIER.RigidBodyDesc.dynamic().setTranslation(pos.x, pos.y, pos.z)
      .setLinearDamping(linDamp).setAngularDamping(angDamp).setCanSleep(true);
    if (quat) bd.setRotation({ x: quat.x, y: quat.y, z: quat.z, w: quat.w });
    const body = this.world.createRigidBody(bd);
    let cd;
    if (shape.box) cd = RAPIER.ColliderDesc.cuboid(...shape.box);
    else if (shape.cyl) cd = RAPIER.ColliderDesc.cylinder(...shape.cyl);
    else cd = RAPIER.ColliderDesc.capsule(...shape.capsule);
    cd.setDensity(density).setFriction(friction).setRestitution(restitution).setCollisionGroups(groups(member, filter));
    const col = this.world.createCollider(cd, body);
    return { body, col };
  }

  track(item) { // item: {body, apply(p,q)}
    const t = item.body.translation(), r = item.body.rotation();
    item.p0 = new THREE.Vector3(t.x, t.y, t.z); item.p1 = item.p0.clone();
    item.q0 = new THREE.Quaternion(r.x, r.y, r.z, r.w); item.q1 = item.q0.clone();
    this.tracked.add(item);
  }
  untrack(item) { this.tracked.delete(item); }

  removeBody(body) { if (body && this.world.bodies.contains(body.handle)) this.world.removeRigidBody(body); }
  removeCollider(col) { if (col && this.world.colliders.contains(col.handle)) { this.owner.delete(col.handle); this.world.removeCollider(col, true); } }

  step() {
    for (const it of this.tracked) { it.p0.copy(it.p1); it.q0.copy(it.q1); }
    const t0 = performance.now();
    this.world.step();
    this.stepMs = this.stepMs * 0.9 + (performance.now() - t0) * 0.1;
    for (const it of this.tracked) {
      const t = it.body.translation(_T), r = it.body.rotation(_Q);
      it.p1.set(t.x, t.y, t.z); it.q1.set(r.x, r.y, r.z, r.w);
    }
  }

  interpolate(alpha) {
    for (const it of this.tracked) {
      _p.lerpVectors(it.p0, it.p1, alpha); _q.slerpQuaternions(it.q0, it.q1, alpha);
      it.apply(_p, _q);
    }
  }

  // Raycast : retourne {col, toi, point, normal, owner} ou null
  raycast(origin, dir, maxToi, filterGroups = groups(ALL, ALL), excludeCol = null, pred = null) {
    this.ray.origin = { x: origin.x, y: origin.y, z: origin.z };
    this.ray.dir = { x: dir.x, y: dir.y, z: dir.z };
    const hit = this.world.castRayAndGetNormal(this.ray, maxToi, true, undefined, filterGroups, excludeCol || undefined, undefined, pred || undefined);
    if (!hit) return null;
    const toi = hit.timeOfImpact ?? hit.toi;
    return {
      col: hit.collider, toi,
      point: new THREE.Vector3(origin.x + dir.x * toi, origin.y + dir.y * toi, origin.z + dir.z * toi),
      normal: new THREE.Vector3(hit.normal.x, hit.normal.y, hit.normal.z),
      owner: this.owner.get(hit.collider.handle),
    };
  }

  free() { this.world.free(); }
}

const _p = new THREE.Vector3(), _q = new THREE.Quaternion();
function quatY(a) { return { x: 0, y: Math.sin(a / 2), z: 0, w: Math.cos(a / 2) }; }
