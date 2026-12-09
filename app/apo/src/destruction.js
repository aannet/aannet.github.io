import * as THREE from 'three';
import { RAPIER } from './physics.js';
import { G, groups, ALL, COVER_HP, PHYS_BUDGET, BARREL } from './config.js';
import { carModel } from './kit.js';

// Couverts pré-fracturés en blocs (un seul InstancedMesh pour tous les blocs),
// débris dynamiques, accessoires poussables et barils explosifs.
const _m = new THREE.Matrix4(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _q = new THREE.Quaternion(), _c = new THREE.Color();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

export class Destruction {
  constructor(scene, phys, heightAt = () => 0) {
    this.phys = phys; this.heightAt = heightAt; this.scene = scene;
    this.carMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.root = new THREE.Group(); scene.add(this.root);
    const boxGeo = new THREE.BoxGeometry(1, 1, 1);
    this.box = new THREE.InstancedMesh(boxGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), 900);
    this.box.count = 0; this.box.castShadow = true; this.box.receiveShadow = true; this.box.frustumCulled = false;
    const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 12);
    this.cyl = new THREE.InstancedMesh(cylGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), 80);
    this.cyl.count = 0; this.cyl.castShadow = true; this.cyl.receiveShadow = true; this.cyl.frustumCulled = false;
    this.root.add(this.box, this.cyl);
    this.covers = []; this.chunks = []; this.debris = []; this.barrels = []; this.props = [];
    this.onExplode = null; this.onCoverChanged = null;
  }

  _boxInstance(color, sx, sy, sz, pos, quat) {
    const i = this.box.count++;
    _m.compose(pos, quat || _q.identity(), _s.set(sx, sy, sz));
    this.box.setMatrixAt(i, _m); this.box.setColorAt(i, _c.set(color));
    return i;
  }

  // ---------- Couverts ----------
  // spec: {type, x, z, rot (0|1 = tourné 90°)}
  addCover(spec) {
    const baseY = this.heightAt(spec.x, spec.z);
    const cover = { type: spec.type, chunks: [], x: spec.x, z: spec.z, alive: 0, baseY };
    const rot = !!spec.rot;
    const add = (lx, ly, lz, sx, sy, sz, color) => {
      const [wx, wz, ex, ez] = rot ? [spec.x + lz, spec.z + lx, sz, sx] : [spec.x + lx, spec.z + lz, sx, sz];
      const pos = new THREE.Vector3(wx, ly + baseY, wz);
      const idx = this._boxInstance(color, ex, sy, ez, pos);
      const col = this.phys.addStaticBox(wx, ly + baseY, wz, ex / 2, sy / 2, ez / 2, 0, G.COVER);
      const ch = { cover, idx, pos, size: new THREE.Vector3(ex, sy, ez), hp: COVER_HP[spec.type], hp0: COVER_HP[spec.type], color, col, state: 'fixed' };
      this.phys.owner.set(col.handle, { type: 'chunk', chunk: ch });
      cover.chunks.push(ch); this.chunks.push(ch); cover.alive++;
    };
    const jit = (c, a = 0.08) => _c.set(c).offsetHSL(0, 0, (Math.random() - 0.5) * a).getHex();
    if (spec.type === 'sandbags') {
      const n = spec.len || 5, L = 0.62, H = 0.34, D = 0.5;
      for (let r = 0; r < 3; r++) for (let i = 0; i < n - (r === 2 ? 1 : 0); i++) {
        const off = r % 2 ? L / 2 : 0;
        add((i - (n - 1) / 2) * L + off, H / 2 + r * H, 0, L * 0.97, H * 0.95, D - r * 0.05, jit(0x8f805d, 0.1));
      }
    } else if (spec.type === 'crate') {
      const stack = spec.stack || 1;
      for (let s = 0; s < stack; s++) {
        const ox = (spec.dx || 0) * s;
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++)
          add(ox + (a - 0.5) * 0.5, 0.25 + b * 0.5, (c - 0.5) * 0.5, 0.49, 0.49, 0.49, jit(0x7d5c38, 0.12));
      }
    } else if (spec.type === 'concrete') {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++)
        add((i - 1.5) * 0.6, 0.27 + j * 0.52, 0, 0.59, 0.51 - j * 0.04, 0.6 - j * 0.12, jit(0x9a968e, 0.06));
    } else if (spec.type === 'car') {
      // trois pièces modélisées (arrière, habitacle, avant), chacune destructible
      const model = carModel(spec.kind || 'sedan', spec.color || 0x5a6b74, spec.x * 3.1 + spec.z);
      const q = new THREE.Quaternion().setFromAxisAngle(_v.set(0, 1, 0), rot ? Math.PI / 2 : 0);
      if (spec.flip) q.multiply(new THREE.Quaternion().setFromAxisAngle(_v.set(0, 1, 0), Math.PI));
      for (const pc of model.pieces) {
        const c = pc.bb.getCenter(new THREE.Vector3()), half = pc.bb.getSize(new THREE.Vector3()).multiplyScalar(0.5);
        pc.geo.translate(-c.x, -c.y, -c.z);
        const pos = c.clone().applyQuaternion(q).add(_v.set(spec.x, baseY, spec.z));
        const mat = this.carMat.clone();
        const mesh = new THREE.Mesh(pc.geo, mat); mesh.position.copy(pos); mesh.quaternion.copy(q);
        mesh.castShadow = true; mesh.receiveShadow = true; this.root.add(mesh);
        const wHalf = half.clone().applyQuaternion(q); wHalf.set(Math.abs(wHalf.x), half.y, Math.abs(wHalf.z));
        const col = this.phys.addStaticBox(pos.x, pos.y, pos.z, wHalf.x, wHalf.y, wHalf.z, 0, G.COVER);
        const ch = { cover, idx: -1, mesh, mat, half, pos, size: wHalf.clone().multiplyScalar(2), hp: COVER_HP.car, hp0: COVER_HP.car, color: 0xffffff, col, state: 'fixed' };
        this.phys.owner.set(col.handle, { type: 'chunk', chunk: ch });
        cover.chunks.push(ch); this.chunks.push(ch); cover.alive++;
      }
      cover.wheels = model.wheels.map(([a, y, b]) => _v.set(a, y, b).applyQuaternion(q).add(new THREE.Vector3(spec.x, baseY, spec.z)).clone());
      cover.rot = rot;
    }
    this.covers.push(cover);
    return cover;
  }

  // Boîte englobante des blocs encore utiles comme couvert (haut > 0.7 m)
  coverBox(cover) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, top = 0, n = 0;
    for (const ch of cover.chunks) {
      if (ch.state !== 'fixed') continue;
      const t = ch.pos.y + ch.size.y / 2 - cover.baseY; top = Math.max(top, t);
      if (t < 0.7) continue;
      n++;
      x0 = Math.min(x0, ch.pos.x - ch.size.x / 2); x1 = Math.max(x1, ch.pos.x + ch.size.x / 2);
      z0 = Math.min(z0, ch.pos.z - ch.size.z / 2); z1 = Math.max(z1, ch.pos.z + ch.size.z / 2);
    }
    return n ? { x0, x1, z0, z1, top } : null;
  }

  // Face d'un couvert vue depuis p (null si le couvert n'est plus utilisable)
  coverInfoFrom(c, p) {
    const b = this.coverBox(c); if (!b) return null;
    const cx = Math.max(b.x0, Math.min(p.x, b.x1)), cz = Math.max(b.z0, Math.min(p.z, b.z1));
    const d = Math.hypot(p.x - cx, p.z - cz);
    const dx = p.x < b.x0 ? p.x - b.x0 : p.x > b.x1 ? p.x - b.x1 : 0;
    const dz = p.z < b.z0 ? p.z - b.z0 : p.z > b.z1 ? p.z - b.z1 : 0;
    let normal, a0, a1, axis, planeV;
    if (Math.abs(dz) >= Math.abs(dx)) { normal = new THREE.Vector3(0, 0, Math.sign(dz || p.z - (b.z0 + b.z1) / 2) || -1); axis = 'x'; a0 = b.x0; a1 = b.x1; planeV = normal.z > 0 ? b.z1 : b.z0; }
    else { normal = new THREE.Vector3(Math.sign(dx), 0, 0); axis = 'z'; a0 = b.z0; a1 = b.z1; planeV = normal.x > 0 ? b.x1 : b.x0; }
    return { cover: c, d, cx, cz, normal, axis, a0, a1, planeV, top: b.top };
  }

  // Le couvert le plus proche utilisable depuis p, avec la face côté p.
  findCover(p, maxDist = 1.15) {
    let best = null;
    for (const c of this.covers) {
      const info = this.coverInfoFrom(c, p);
      if (info && info.d <= maxDist && (!best || info.d < best.d)) best = info;
    }
    return best;
  }

  damageChunk(ch, dmg, dir) {
    if (ch.state !== 'fixed') return;
    ch.hp -= dmg;
    const k = Math.max(0.35, ch.hp / ch.hp0);
    if (ch.mesh) ch.mat.color.setScalar(0.55 + 0.45 * k);
    else { this.box.setColorAt(ch.idx, _c.set(ch.color).multiplyScalar(0.55 + 0.45 * k)); this.box.instanceColor.needsUpdate = true; }
    if (ch.hp <= 0) this.release(ch, dir, 1);
  }

  release(ch, dir, power) {
    if (ch.state !== 'fixed') return;
    ch.state = 'debris';
    this.phys.removeCollider(ch.col);
    ch.cover.alive--;
    // ce qui reposait dessus tombe aussi
    const top = ch.pos.y + ch.size.y / 2;
    for (const o of ch.cover.chunks) {
      if (o.state !== 'fixed') continue;
      const bottom = o.pos.y - o.size.y / 2;
      if (Math.abs(bottom - top) < 0.08 && Math.abs(o.pos.x - ch.pos.x) < (o.size.x + ch.size.x) / 2 - 0.05 && Math.abs(o.pos.z - ch.pos.z) < (o.size.z + ch.size.z) / 2 - 0.05)
        queueMicrotask(() => this.release(o, dir, power * 0.4));
    }
    this._spawnDebris(ch, dir, power);
    this.onCoverChanged?.();
  }

  _spawnDebris(ch, dir, power) {
    if (this.debris.length >= PHYS_BUDGET.maxDebris) this._killDebris(this.debris[0]);
    const s = ch.size;
    const hb = ch.mesh ? [ch.half.x * 0.95, ch.half.y * 0.95, ch.half.z * 0.95] : [s.x / 2 * 0.95, s.y / 2 * 0.95, s.z / 2 * 0.95];
    const { body } = this.phys.addDynamic(ch.pos, ch.mesh ? ch.mesh.quaternion : null, { box: hb }, { member: G.DEBRIS, density: ch.cover.type === 'concrete' ? 2.2 : 0.9, filter: ALL & ~G.HERO & ~G.ENEMY });
    const m = body.mass();
    const d = dir || _v.set(0, 0, 0);
    body.applyImpulse({ x: (d.x * 3 + (Math.random() - 0.5) * 2) * m * power, y: (1.5 + Math.random() * 2) * m * power, z: (d.z * 3 + (Math.random() - 0.5) * 2) * m * power }, true);
    body.applyTorqueImpulse({ x: (Math.random() - 0.5) * m, y: (Math.random() - 0.5) * m, z: (Math.random() - 0.5) * m }, true);
    const item = {
      body, ch, age: 0, scale: 1,
      apply: (p, q) => {
        if (ch.mesh) { ch.mesh.position.copy(p); ch.mesh.quaternion.copy(q); ch.mesh.scale.setScalar(Math.max(0.001, item.scale)); return; }
        _m.compose(p, q, _s.copy(s).multiplyScalar(item.scale)); this.box.setMatrixAt(ch.idx, _m);
      },
    };
    this.phys.track(item); this.debris.push(item);
  }
  _killDebris(it) {
    this.phys.untrack(it); this.phys.removeBody(it.body);
    if (it.ch.mesh) it.ch.mesh.visible = false; else this.box.setMatrixAt(it.ch.idx, ZERO);
    it.ch.state = 'gone';
    this.debris.splice(this.debris.indexOf(it), 1);
  }

  // ---------- Accessoires dynamiques ----------
  addProp(kind, x, z, rotY = 0) {
    const defs = {
      box: { box: [0.28, 0.22, 0.28], color: 0x9a7a4e, density: 0.3, y: 0.22 },
      bin: { cyl: [0.45, 0.3], color: 0x3f4a3e, density: 0.5, y: 0.45 },
      cone: { cyl: [0.3, 0.16], color: 0xd25a1e, density: 0.4, y: 0.3 },
      barrel: { cyl: [0.45, 0.32], color: 0xa3241b, density: 0.8, y: 0.46 },
      tire: { cyl: [0.12, 0.38], color: 0x1d1d1d, density: 0.6, y: 0.12 },
    };
    const d = defs[kind];
    const q = new THREE.Quaternion().setFromAxisAngle(_v.set(0, 1, 0), rotY);
    const { body, col } = this.phys.addDynamic(new THREE.Vector3(x, d.y + this.heightAt(x, z) + 0.02, z), q, d.box ? { box: d.box } : { cyl: d.cyl }, { member: G.PROP, density: d.density, angDamp: 0.6, linDamp: 0.3 });
    const isCyl = !!d.cyl;
    const mesh = isCyl ? this.cyl : this.box;
    const idx = mesh.count++;
    const scale = isCyl ? new THREE.Vector3(d.cyl[1] * 2, d.cyl[0] * 2, d.cyl[1] * 2) : new THREE.Vector3(d.box[0] * 2, d.box[1] * 2, d.box[2] * 2);
    mesh.setColorAt(idx, _c.set(d.color));
    const prop = {
      kind, body, col, idx, mesh, hp: BARREL.hp, dead: false,
      apply: (p, qq) => { _m.compose(p, qq, scale); mesh.setMatrixAt(idx, _m); },
    };
    prop.apply(body.translation(), q);
    this.phys.track(prop);
    this.phys.owner.set(col.handle, { type: kind === 'barrel' ? 'barrel' : 'prop', prop });
    (kind === 'barrel' ? this.barrels : this.props).push(prop);
    return prop;
  }

  damageBarrel(b, dmg, delay = 0) {
    if (b.dead) return;
    b.hp -= dmg;
    if (b.hp > 0) return;
    b.dead = true;
    const go = () => {
      if (this.dead) return;
      const t = b.body.translation(); const p = new THREE.Vector3(t.x, t.y, t.z);
      this.phys.untrack(b); this.phys.removeCollider(b.col); this.phys.removeBody(b.body);
      b.mesh.setMatrixAt(b.idx, ZERO);
      this.onExplode?.(p);
    };
    delay ? setTimeout(go, delay * 1000) : go();
  }

  // Dégâts de zone sur les blocs + impulsion sur tout ce qui est dynamique
  blast(center, radius, impulse) {
    for (const ch of this.chunks) {
      if (ch.state !== 'fixed') continue;
      const d = ch.pos.distanceTo(center);
      if (d < radius) {
        const k = 1 - d / radius;
        _v.subVectors(ch.pos, center).setY(0).normalize();
        this.damageChunk(ch, 150 * k, _v.clone().multiplyScalar(1 + k));
      }
    }
    const dyn = [...this.debris, ...this.props];
    for (const it of dyn) {
      const t = it.body.translation();
      const dx = t.x - center.x, dy = t.y - center.y, dz = t.z - center.z, d = Math.hypot(dx, dy, dz);
      if (d > radius) continue;
      const k = (1 - d / radius) * impulse * it.body.mass();
      it.body.applyImpulse({ x: dx / (d + 0.01) * k, y: k * 0.9, z: dz / (d + 0.01) * k }, true);
      it.body.applyTorqueImpulse({ x: (Math.random() - 0.5) * k * 0.3, y: (Math.random() - 0.5) * k * 0.3, z: (Math.random() - 0.5) * k * 0.3 }, true);
    }
    for (const b of this.barrels) {
      if (b.dead) continue;
      const t = b.body.translation(); const d = Math.hypot(t.x - center.x, t.z - center.z);
      if (d < radius * 0.8) this.damageBarrel(b, 999, 0.15 + Math.random() * 0.15);
      else if (d < radius) { const k = (1 - d / radius) * impulse * b.body.mass(); b.body.applyImpulse({ x: (t.x - center.x) / d * k, y: k * 0.6, z: (t.z - center.z) / d * k }, true); }
    }
  }

  update(dt) {
    for (let i = this.debris.length - 1; i >= 0; i--) {
      const it = this.debris[i];
      it.age += dt;
      if (it.age > PHYS_BUDGET.debrisLife) {
        it.scale = Math.max(0, it.scale - dt * 1.5);
        if (it.scale <= 0) this._killDebris(it);
      }
    }
    // les accessoires qui dorment n'ont pas besoin d'être réécrits, mais InstancedMesh est global : un flag suffit
    this.box.instanceMatrix.needsUpdate = true; this.cyl.instanceMatrix.needsUpdate = true;
    if (this.cyl.instanceColor) this.cyl.instanceColor.needsUpdate = true;
  }

  activeBodies() { return this.debris.length + this.props.length + this.barrels.filter((b) => !b.dead).length; }

  finalize() {
    this.box.instanceMatrix.needsUpdate = true; if (this.box.instanceColor) this.box.instanceColor.needsUpdate = true;
    if (this.cyl.instanceColor) this.cyl.instanceColor.needsUpdate = true;
  }
}
