import * as THREE from 'three';
import { THROWN, G, groups } from './config.js';

// Objets lancés (lot 2) : vol balistique simple, sans corps Rapier. Chaque pas teste les zombies proches du segment
// et le décor par un raycast ; à l'arrivée, effet propre à l'objet (bris, leurre, explosion, nuage).
const GRAV = 9.8, _a = new THREE.Vector3(), _d = new THREE.Vector3(), _up = new THREE.Vector3(0, 1, 0);
const geoCache = {}, matCache = {};
export function thrownMesh(type) {
  const T = THROWN[type];
  const geo = geoCache[type] ||= Object.assign(T.cyl ? new THREE.CylinderGeometry(T.cyl[0], T.cyl[0], T.cyl[1], 10) : new THREE.BoxGeometry(...T.size), { userData: { shared: true } });
  const mat = matCache[type] ||= new THREE.MeshLambertMaterial({ color: T.color });
  return new THREE.Mesh(geo, mat);
}

// armes de fortune (lot 2), longueur dans l'axe +Z, poignée à l'origine : posées au sol et tenues en main
const meleeCache = {};
export function meleeMesh(kind) {
  const B = meleeCache[kind] ||= (() => {
    const lam = (c) => new THREE.MeshLambertMaterial({ color: c }), parts = [];
    const cyl = (r0, r1, l, z, m) => { const g = new THREE.CylinderGeometry(r1, r0, l, 8).rotateX(Math.PI / 2); g.translate(0, 0, z); parts.push([g, m]); };
    const box = (w, h, l, z, m, y = 0) => { const g = new THREE.BoxGeometry(w, h, l); g.translate(0, y, z); parts.push([g, m]); };
    if (kind === 'barre') cyl(0.018, 0.018, 0.95, 0.4, lam(0x5b5f63));
    else if (kind === 'planche') box(0.12, 0.035, 1.0, 0.42, lam(0x8a6a44));
    else if (kind === 'batte') cyl(0.02, 0.045, 0.86, 0.36, lam(0xa07a48));
    else { cyl(0.02, 0.022, 0.5, 0.18, lam(0x6a4a2c)); box(0.02, 0.14, 0.09, 0.4, lam(0x8a8c90), 0.04); } // hachette
    for (const [g, m] of parts) { g.userData.shared = true; m.userData.shared = true; }
    return parts;
  })();
  const grp = new THREE.Group(); for (const [g, m] of B) { const o = new THREE.Mesh(g, m); o.castShadow = true; grp.add(o); }
  return grp;
}

export class Thrown {
  constructor(game) { this.g = game; this.list = []; }
  launch(type, from, dir) {
    const T = THROWN[type], m = thrownMesh(type);
    m.position.copy(from); this.g.scene.add(m);
    this.list.push({ type, T, m, p: from.clone(), v: new THREE.Vector3(dir.x * T.v, T.vy, dir.z * T.v), t: 0, spin: new THREE.Vector3(Math.random() * 12, Math.random() * 8, 6) });
  }
  update(dt) {
    const g = this.g;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const o = this.list[i]; o.t += dt;
      _a.copy(o.p); o.v.y -= GRAV * dt; o.p.addScaledVector(o.v, dt);
      o.m.position.copy(o.p); o.m.rotation.x += o.spin.x * dt; o.m.rotation.y += o.spin.y * dt; o.m.rotation.z += o.spin.z * dt;
      // zombie ou pillard sur le segment (rayon 0,5 m, entre 0,2 et 2 m de haut)
      let hit = null, best = 1e9;
      for (const e of g.enemies) {
        if (e.dead) continue;
        const ex = e.pos.x, ez = e.pos.z, sx = o.p.x - _a.x, sz = o.p.z - _a.z, l2 = sx * sx + sz * sz || 1e-6;
        const k = Math.max(0, Math.min(1, ((ex - _a.x) * sx + (ez - _a.z) * sz) / l2)), qx = _a.x + sx * k - ex, qz = _a.z + sz * k - ez;
        const d = qx * qx + qz * qz, hy = _a.y + (o.p.y - _a.y) * k - e.pos.y;
        if (d < 0.25 && hy > 0.2 && hy < 2.1 && d < best) { best = d; hit = e; }
      }
      if (hit) { this._hitEnemy(o, hit); this._end(i, o.p); continue; }
      _d.subVectors(o.p, _a); const len = _d.length();
      const w = len > 1e-4 && g.phys.raycast(_a, _d.multiplyScalar(1 / len), len, groups(0xffff, G.STATIC | G.COVER));
      if (w) { o.p.copy(w.point); this._end(i, o.p, w.normal); continue; }
      if (o.p.y < g.terrain.heightAt(o.p.x, o.p.z) + 0.05 || o.t > 3) { o.p.y = g.terrain.heightAt(o.p.x, o.p.z) + 0.05; this._end(i, o.p, _up); }
    }
  }
  _hitEnemy(o, e) {
    const g = this.g, T = o.T, dir = _d.set(o.v.x, 0, o.v.z).normalize().clone();
    g.hitEnemy(e, o.p.clone(), dir.clone().negate(), dir, T.dmg, { power: T.power, melee: true });
    if (!e.dead && e.stun !== undefined && !e.C?.noStun) e.stun = Math.max(e.stun, T.stun);
  }
  _end(i, p, n = _up) {
    const g = this.g, o = this.list[i], T = o.T; this.list.splice(i, 1); g.scene.remove(o.m);
    if (T.boom) { // trop près du héros : la bonbonne roule et fume, explosion 1,5 s plus tard
      const h = g.hero, q = p.clone();
      if (Math.hypot(q.x - h.pos.x, q.z - h.pos.z) < 3) { const m = thrownMesh(o.type); m.position.copy(q); g.scene.add(m); g.audio.hiss(); g.after(1.5, () => { g.scene.remove(m); g.explode(q); }); }
      else g.explode(q);
      return;
    }
    if (T.cloud) { // extincteur : nuage blanc, zombies aveuglés et sonnés
      for (let k = 0; k < 26; k++) g.fx.norm.emit(p.clone().add(_a.set((Math.random() - 0.5) * 1.2, 0.3 + Math.random() * 0.8, (Math.random() - 0.5) * 1.2)), _d.set((Math.random() - 0.5) * 3, 0.6 + Math.random(), (Math.random() - 0.5) * 3), 0xe8eaec, 1.4, 2.4 + Math.random(), { grav: 0.2, grow: 1.6, alpha: 0.7 });
      for (const e of g.enemies) if (!e.dead && Math.hypot(e.pos.x - p.x, e.pos.z - p.z) < T.cloud && e.stun !== undefined && !e.C?.noStun) { e.wake?.(); e.stun = Math.max(e.stun, 3); e.onStun?.(); e.anim.play('F', 'zIdle', { fade: 0.1, speed: 2.5 }); }
      g.audio.hiss(); return;
    }
    g.fx.impact(p.clone(), n, o.type === 'bouteille' ? 'metal' : 'dust'); g.audio.impact();
    if (T.lure) { g.audio.glass(); g.horde.lureAt(p.clone(), T.lure); } // bouteille : le bris attire les morts proches
  }
  dispose() { for (const o of this.list) this.g.scene.remove(o.m); this.list.length = 0; }
}
