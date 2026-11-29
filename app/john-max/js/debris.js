import * as THREE from 'three';
import { G, groups } from './config.js';
import { toonGradient } from './toon.js';
import { S } from './stages.js';

// Débris légers au sol (canettes, papiers, cartons) qui s'envolent quand quelqu'un tombe, roule, prend un smash,
// ou au passage de la rame (métro). Feintes de budget :
//  - 1 InstancedMesh par type (3 draw calls pour tout le stage), sans contour ;
//  - corps Rapier créés endormis, freinés pour se rendormir vite ; on ne relit que ceux proches de la caméra ;
//  - au plus MAX_AWAKE réveillés par un même souffle (les plus proches).
const MAX_AWAKE = 8;
const _m = new THREE.Matrix4(), _p = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(1, 1, 1), _c = new THREE.Color();

const KINDS = {
  can: { geo: () => new THREE.CylinderGeometry(0.033, 0.033, 0.12, 8), shape: (R) => R.ColliderDesc.cylinder(0.06, 0.033), density: 0.6,
    lin: 0.3, ang: 1.2, colors: [0xc8202a, 0xb8bcc4, 0x2a6ad8, 0x3fae5a], lie: true },
  paper: { geo: () => new THREE.BoxGeometry(0.22, 0.006, 0.29), shape: (R) => R.ColliderDesc.cuboid(0.11, 0.004, 0.145), density: 0.15,
    lin: 4, ang: 4, gravity: 0.35, colors: [0xd8d4c8, 0xc8c0a8, 0xe8e4dc] },
  box: { geo: () => new THREE.BoxGeometry(0.34, 0.2, 0.26), shape: (R) => R.ColliderDesc.cuboid(0.17, 0.1, 0.13), density: 0.12,
    lin: 0.6, ang: 1.5, colors: [0x9a6a3a, 0x86592e, 0xa8784a] },
};
// combien par zone de 18 m, selon le thème
const MIX = { street: { can: 5, paper: 5, box: 2 }, metro: { can: 3, paper: 8, box: 1 }, park: { can: 2, paper: 3 } };

export class Debris {
  constructor(game, zones) {
    this.game = game;
    const { R, world, scene } = game;
    this.items = [];
    this.meshes = {};
    const mix = MIX[S.theme] || MIX.street;
    const mat = new THREE.MeshToonMaterial({ gradientMap: toonGradient() });
    let seed = S.theme === 'metro' ? 7 : 3;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647); // même placement à chaque partie
    for (const [kind, per] of Object.entries(mix)) {
      const K = KINDS[kind], n = per * zones.length;
      const mesh = new THREE.InstancedMesh(K.geo(), mat, n);
      mesh.frustumCulled = false;
      scene.add(mesh);
      this.meshes[kind] = mesh;
      let i = 0;
      for (const z of zones) {
        for (let k = 0; k < per; k++, i++) {
          const x = z.x0 + 1 + rnd() * (z.x1 - z.x0 - 2);
          // surtout le long du mur et au bord avant, un peu dans le couloir
          const r = rnd(), zz = r < 0.55 ? -1.9 + rnd() * 0.8 : r < 0.85 ? 1.25 + rnd() * 0.5 : -1 + rnd() * 2;
          const y = kind === 'box' ? 0.1 : kind === 'can' ? 0.034 : 0.004;
          _q.setFromEuler(new THREE.Euler(K.lie ? Math.PI / 2 : 0, rnd() * Math.PI * 2, 0, 'YXZ'));
          const body = world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x, y, zz).setRotation(_q)
            .setLinearDamping(K.lin).setAngularDamping(K.ang).setGravityScale(K.gravity || 1).setSleeping(true).setCanSleep(true));
          world.createCollider(K.shape(R).setDensity(K.density).setFriction(0.8).setRestitution(0.25).setCollisionGroups(groups(G.PROPS, 0xffff)), body);
          mesh.setMatrixAt(i, _m.compose(_p.set(x, y, zz), _q, _s));
          mesh.setColorAt(i, _c.setHex(K.colors[(rnd() * K.colors.length) | 0]));
          this.items.push({ body, mesh, i, x, z: zz, kind, gust: -1 });
        }
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
    }
    this.near = [];
    this.pass = 0;
    this.meshList = Object.values(this.meshes);
  }

  // Souffle radial : réveille les débris proches (les plus proches d'abord) et les projette
  blast(x, z, radius, k = 1) {
    const near = this.near;
    near.length = 0;
    for (const it of this.items) {
      const d = Math.hypot(it.x - x, (it.z - z) * 1.3);
      if (d < radius && Math.abs(it.x - this.game.camX) < 10) { it.d = d; near.push(it); }
    }
    if (!near.length) return;
    near.sort((a, b) => a.d - b.d);
    for (let n = 0; n < Math.min(MAX_AWAKE, near.length); n++) {
      const it = near[n], b = it.body, m = b.mass(), f = (1 - it.d / radius) * k;
      const dx = it.x - x || 0.1, dz = it.z - z, l = Math.hypot(dx, dz) || 1;
      b.applyImpulse({ x: (dx / l) * f * 2.2 * m, y: (1.6 + Math.random()) * f * m, z: (dz / l) * f * 1.2 * m }, true);
      b.applyTorqueImpulse({ x: (Math.random() - 0.5) * f * 0.02 * m, y: (Math.random() - 0.5) * f * 0.02 * m, z: (Math.random() - 0.5) * f * 0.02 * m }, true);
    }
  }

  update() {
    const { camX } = this.game;
    // métro : la rame fantôme pousse ce qui traîne sur le quai à son passage (une fois par passage)
    const decor = this.game.level.decor, train = decor.train;
    if (train?.visible) {
      if (!this.passing) { this.passing = true; this.pass++; }
      for (const it of this.items) {
        if (it.gust === this.pass || Math.abs(it.x - decor.trainX) > 2 || Math.abs(it.x - camX) > 10) continue; // hors champ : pas synchronisé, on n'y touche pas
        it.gust = this.pass;
        const b = it.body, m = b.mass(), f = 0.6 + 0.6 * Math.max(0, (it.z + 2) / 4); // plus fort côté voie
        b.applyImpulse({ x: (2.2 + Math.random() * 1.5) * f * m, y: (0.4 + Math.random() * 0.8) * f * m, z: (Math.random() - 0.3) * 0.6 * m }, true);
      }
    } else this.passing = false;
    // on ne relit que les corps éveillés près de la caméra
    const ml = this.meshList;
    for (let k = 0; k < ml.length; k++) ml[k].userData.dirty = false;
    for (const it of this.items) {
      if (Math.abs(it.x - camX) > 10 || it.body.isSleeping()) continue;
      const t = it.body.translation(), r = it.body.rotation();
      it.x = t.x; it.z = t.z;
      it.mesh.setMatrixAt(it.i, _m.compose(_p.set(t.x, t.y, t.z), _q.set(r.x, r.y, r.z, r.w), _s));
      it.mesh.userData.dirty = true;
    }
    for (let k = 0; k < ml.length; k++) if (ml[k].userData.dirty) ml[k].instanceMatrix.needsUpdate = true;
  }
}
