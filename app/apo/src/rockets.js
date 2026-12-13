import * as THREE from 'three';
import { G, groups, WEAPONS } from './config.js';

// Roquettes du lance-roquettes (v0.33.0) : projectile visible, traînée de fumée, raycast à chaque pas sur la longueur parcourue.
// Explose au premier contact (décor, couvert, ennemi, accessoire, sol) ou en bout de portée, avec les paramètres de WEAPONS.rpg.
let GEO = null, MAT = null;
const _d = new THREE.Vector3(), _q = new THREE.Quaternion(), _up = new THREE.Vector3(0, 1, 0);
export class Rockets {
  constructor(game) { this.g = game; this.list = []; }
  launch(origin, dir, shooter) {
    GEO ||= new THREE.CylinderGeometry(0.05, 0.07, 0.55, 8).translate(0, 0.1, 0); MAT ||= new THREE.MeshBasicMaterial({ color: 0x5b5f45 });
    const m = new THREE.Mesh(GEO, MAT); m.position.copy(origin); m.quaternion.setFromUnitVectors(_up, dir); this.g.scene.add(m);
    this.list.push({ m, p: origin.clone(), dir: dir.clone().normalize(), left: WEAPONS.rpg.range, shooter });
  }
  update(dt) {
    const g = this.g, W = WEAPONS.rpg, flt = groups(0xffff, G.STATIC | G.COVER | G.ENEMY | G.PROP | G.DEBRIS | G.GROUND);
    for (let i = this.list.length - 1; i >= 0; i--) {
      const r = this.list[i], step = Math.min(r.left, W.speed * dt);
      const hit = g.phys.raycast(r.p, r.dir, step + 0.2, flt, null, null);
      if (hit || r.left - step <= 0) {
        const at = hit ? hit.point.clone().addScaledVector(r.dir, -0.25) : r.p.clone().addScaledVector(r.dir, step);
        this._remove(i); g.explode(at, W); continue;
      }
      r.p.addScaledVector(r.dir, step); r.left -= step; r.m.position.copy(r.p);
      g.fx.trail(r.p, r.dir);
    }
  }
  _remove(i) { const r = this.list[i]; this.g.scene.remove(r.m); this.list.splice(i, 1); }
  dispose() { for (let i = this.list.length - 1; i >= 0; i--) this._remove(i); }
}
