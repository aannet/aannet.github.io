import * as THREE from 'three';
import { RAPIER } from './physics.js';
import { G, groups, ALL, COVER_HP, PHYS_BUDGET, BARREL } from './config.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { coverAtlas, atlasMaterial, TILE } from './coverTex.js';

// Couverts pré-fracturés en blocs (un seul InstancedMesh pour tous les blocs),
// débris dynamiques, accessoires poussables et barils explosifs.
const _m = new THREE.Matrix4(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _q = new THREE.Quaternion(), _c = new THREE.Color();
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const _e = new THREE.Euler();
const hash3 = (x, y, z) => { const s = Math.sin(Math.round(x * 40) * 12.9898 + Math.round(y * 40) * 78.233 + Math.round(z * 40) * 37.719) * 43758.5453; return s - Math.floor(s); };

export class Destruction {
  constructor(scene, phys, heightAt = () => 0, psx = null) {
    this.phys = phys; this.heightAt = heightAt; this.scene = scene; this.psx = psx;
    this.carMat = new THREE.MeshLambertMaterial({ vertexColors: true });
    this.root = new THREE.Group(); scene.add(this.root);
    // blocs légèrement chanfreinés, texturés par tuile d'atlas (sac, caisse, béton, carton)
    const boxGeo = new RoundedBoxGeometry(1, 1, 1, 1, 0.09);
    this.tiles = new THREE.InstancedBufferAttribute(new Float32Array(900).fill(TILE.plain), 1);
    boxGeo.setAttribute('aTile', this.tiles);
    this.atlas = coverAtlas(); // mémorisé pour la session
    this.box = new THREE.InstancedMesh(boxGeo, atlasMaterial(this.atlas), 900);
    this.box.count = 0; this.box.castShadow = true; this.box.receiveShadow = true; this.box.frustumCulled = false;
    const cylGeo = new THREE.CylinderGeometry(0.5, 0.5, 1, 12);
    this.cyl = new THREE.InstancedMesh(cylGeo, new THREE.MeshLambertMaterial({ color: 0xffffff }), 80);
    this.cyl.count = 0; this.cyl.castShadow = true; this.cyl.receiveShadow = true; this.cyl.frustumCulled = false;
    this.box.userData.own = this.cyl.userData.own = true;
    this.root.add(this.box, this.cyl);
    this.covers = []; this.chunks = []; this.debris = []; this.barrels = []; this.props = [];
    this.onExplode = null; this.onCoverChanged = null; this.onBurn = null;
    this.hops = []; // voitures soulevées par un souffle (visuel)
    this.freeBox = []; // instances de blocs libérées (tôles disparues)
  }

  _boxInstance(color, sx, sy, sz, pos, quat, tile = TILE.plain) {
    const i = this.freeBox.length ? this.freeBox.pop() : this.box.count < 900 ? this.box.count++ : -1; // indices des tôles recyclés
    if (i < 0) return -1;
    this.tiles.setX(i, tile); this.tiles.needsUpdate = true;
    _m.compose(pos, quat || _q.identity(), _s.set(sx, sy, sz));
    this.box.setMatrixAt(i, _m); this.box.setColorAt(i, _c.set(color)); this.box.instanceColor.needsUpdate = true; // sinon couleur initiale blanche
    return i;
  }

  // ---------- Couverts ----------
  // spec: {type, x, z, yaw (radians, orientation libre), ...}. Tout est calculé dans le repère local du couvert.
  addCover(spec) {
    const baseY = this.heightAt(spec.x, spec.z);
    const yaw = spec.yaw ?? (spec.rot ? Math.PI / 2 : 0);
    const cover = { type: spec.type, chunks: [], x: spec.x, z: spec.z, alive: 0, baseY, yaw, cos: Math.cos(yaw), sin: Math.sin(yaw) };
    const quat = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw);
    const toWorld = (lx, lz) => [spec.x + lx * cover.cos + lz * cover.sin, spec.z - lx * cover.sin + lz * cover.cos];
    const register = (ch) => { this.phys.owner.set(ch.col.handle, { type: 'chunk', chunk: ch }); cover.chunks.push(ch); this.chunks.push(ch); cover.alive++; };
    const tile = TILE[spec.type] ?? TILE.plain;
    const add = (lx, ly, lz, sx, sy, sz, color) => {
      const [wx, wz] = toWorld(lx, lz);
      const pos = new THREE.Vector3(wx, ly + baseY, wz);
      const idx = this._boxInstance(color, sx, sy, sz, pos, quat, tile);
      const col = this.phys.addStaticBox(wx, ly + baseY, wz, sx / 2, sy / 2, sz / 2, yaw, G.COVER);
      register({ cover, idx, pos, quat, lpos: new THREE.Vector3(lx, ly, lz), lsize: new THREE.Vector3(sx, sy, sz), half: new THREE.Vector3(sx / 2, sy / 2, sz / 2), hp: COVER_HP[spec.type], hp0: COVER_HP[spec.type], color, col, state: 'fixed' });
    };
    const jit = (c, a = 0.08) => _c.set(c).offsetHSL(0, 0, (Math.random() - 0.5) * a).getHex();
    if (spec.type === 'sandbags') {
      const n = spec.len || 5, L = 0.62, H = 0.34, D = 0.5;
      for (let r = 0; r < 3; r++) for (let i = 0; i < n - (r === 2 ? 1 : 0); i++) {
        const off = r % 2 ? L / 2 : 0;
        add((i - (n - 1) / 2) * L + off, H / 2 + r * H, 0, L * 0.97, H * 0.95, D - r * 0.05, jit(0xc4b696, 0.1));
      }
    } else if (spec.type === 'crate') {
      const stack = spec.stack || 1;
      for (let s = 0; s < stack; s++) {
        const ox = (spec.dx || 0) * s;
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++)
          add(ox + (a - 0.5) * 0.5, 0.25 + b * 0.5, (c - 0.5) * 0.5, 0.49, 0.49, 0.49, jit(0xd6ccbc, 0.12));
      }
    } else if (spec.type === 'concrete') {
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++)
        add((i - 1.5) * 0.6, 0.27 + j * 0.52, 0, 0.59, 0.51 - j * 0.04, 0.6 - j * 0.12, jit(0xc6c2ba, 0.06));
    } else if (spec.type === 'car') {
      // voiture PSX d'un seul tenant, 3 sections destructibles (arrière, habitacle, avant) :
      // une section détruite s'écrase sur place (pas de coque creuse qui s'envole)
      const model = this.psx.carPieces(spec.model || 'car1', spec.tint ?? 0.8);
      const car = model.whole(); car.position.set(spec.x, baseY, spec.z); car.quaternion.copy(quat); this.root.add(car);
      cover.car = car;
      for (const pc of model.pieces) {
        if (!pc.parts.length) continue;
        const c = pc.bb.getCenter(new THREE.Vector3()), size = pc.bb.getSize(new THREE.Vector3());
        const [wx, wz] = toWorld(c.x, c.z);
        const pos = new THREE.Vector3(wx, baseY + c.y, wz);
        const half = size.clone().multiplyScalar(0.5);
        const col = this.phys.addStaticBox(wx, pos.y, wz, half.x, half.y, half.z, yaw, G.COVER);
        register({ cover, idx: -1, mesh: null, car, sec: [pc.bb.min.x, pc.bb.max.x], pos, quat, lpos: c, lsize: size, half, hp: COVER_HP.car, hp0: COVER_HP.car, color: 0xffffff, col, state: 'fixed' });
      }
    }
    this.covers.push(cover);
    return cover;
  }

  // Boîte (repère local) des blocs encore utiles comme couvert (haut > 0.7 m)
  coverBox(cover) {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9, top = 0, n = 0;
    for (const ch of cover.chunks) {
      if (ch.state !== 'fixed') continue;
      const t = ch.lpos.y + ch.lsize.y / 2; top = Math.max(top, t);
      if (t < 0.7) continue;
      n++;
      x0 = Math.min(x0, ch.lpos.x - ch.lsize.x / 2); x1 = Math.max(x1, ch.lpos.x + ch.lsize.x / 2);
      z0 = Math.min(z0, ch.lpos.z - ch.lsize.z / 2); z1 = Math.max(z1, ch.lpos.z + ch.lsize.z / 2);
    }
    return n ? { x0, x1, z0, z1, top } : null;
  }
  // Rectangle monde englobant (grille de navigation)
  coverWorldRect(cover) {
    let b = this.coverBox(cover);
    if (cover.car) { // voiture : toutes les sections, même écrasées, restent des obstacles
      const cs = cover.chunks.filter((c) => c.state === 'fixed' || c.state === 'crushed');
      if (cs.length) b = { x0: Math.min(...cs.map((c) => c.lpos.x - c.lsize.x / 2)), x1: Math.max(...cs.map((c) => c.lpos.x + c.lsize.x / 2)), z0: Math.min(...cs.map((c) => c.lpos.z - c.lsize.z / 2)), z1: Math.max(...cs.map((c) => c.lpos.z + c.lsize.z / 2)) };
    }
    if (!b) return null;
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
    for (const [lx, lz] of [[b.x0, b.z0], [b.x1, b.z0], [b.x0, b.z1], [b.x1, b.z1]]) {
      const wx = cover.x + lx * cover.cos + lz * cover.sin, wz = cover.z - lx * cover.sin + lz * cover.cos;
      x0 = Math.min(x0, wx); x1 = Math.max(x1, wx); z0 = Math.min(z0, wz); z1 = Math.max(z1, wz);
    }
    return [x0, z0, x1, z1];
  }

  // Face d'un couvert vue depuis p : point le plus proche (monde), normale (monde), hauteur utile
  coverInfoFrom(c, p) {
    const b = this.coverBox(c); if (!b) return null;
    const dx0 = p.x - c.x, dz0 = p.z - c.z;
    const lx = dx0 * c.cos - dz0 * c.sin, lz = dx0 * c.sin + dz0 * c.cos; // inverse de la rotation
    const qx = Math.max(b.x0, Math.min(lx, b.x1)), qz = Math.max(b.z0, Math.min(lz, b.z1));
    const d = Math.hypot(lx - qx, lz - qz);
    const ox = lx < b.x0 ? lx - b.x0 : lx > b.x1 ? lx - b.x1 : 0;
    const oz = lz < b.z0 ? lz - b.z0 : lz > b.z1 ? lz - b.z1 : 0;
    let nx = 0, nz = 0;
    if (Math.abs(oz) >= Math.abs(ox)) nz = Math.sign(oz || lz - (b.z0 + b.z1) / 2) || -1; else nx = Math.sign(ox);
    const normal = new THREE.Vector3(nx * c.cos + nz * c.sin, 0, -nx * c.sin + nz * c.cos);
    return { cover: c, d, cx: c.x + qx * c.cos + qz * c.sin, cz: c.z - qx * c.sin + qz * c.cos, normal, top: b.top };
  }

  // Le couvert le plus proche utilisable depuis p, avec la face côté p.
  findCover(p, maxDist = 1.15) {
    let best = null;
    for (const c of this.covers) {
      if (Math.abs(c.x - p.x) > 6 || Math.abs(c.z - p.z) > 6) continue;
      const info = this.coverInfoFrom(c, p);
      if (info && info.d <= maxDist && (!best || info.d < best.d)) best = info;
    }
    return best;
  }

  damageChunk(ch, dmg, dir) {
    if (ch.state !== 'fixed') return;
    ch.hp -= dmg;
    const k = Math.max(0.35, ch.hp / ch.hp0);
    if (ch.car) { const u = ch.car.userData; let kk = 1; for (const o of ch.cover.chunks) if (o.state === 'fixed') kk = Math.min(kk, Math.max(0.35, o.hp / o.hp0)); u.wear = kk; for (const m of u.mats) m.color.setScalar(u.tint * (0.5 + 0.5 * kk) * (1 - 0.7 * (u.burn || 0))); }
    else if (ch.mesh) { const u = ch.mesh.userData; for (const m of u.mats) m.color.setScalar(u.tint * (0.5 + 0.5 * k) * (1 - 0.7 * (u.burn || 0))); }
    else { this.box.setColorAt(ch.idx, _c.set(ch.color).multiplyScalar(0.55 + 0.45 * k)); this.box.instanceColor.needsUpdate = true; }
    if (ch.hp <= 0) this.release(ch, dir, 1);
  }

  release(ch, dir, power) {
    if (ch.state !== 'fixed') return;
    if (ch.car) { this._crush(ch, dir); return; }
    ch.state = 'debris';
    if (ch.holes) { for (const h of ch.holes) this.decals?.hide(h); ch.holes = null; } // impacts et sang collés au bloc
    this.phys.removeCollider(ch.col);
    ch.cover.alive--;
    // ce qui reposait dessus tombe aussi
    const top = ch.lpos.y + ch.lsize.y / 2;
    for (const o of ch.cover.chunks) {
      if (o.state !== 'fixed' || o.mesh) continue;
      const bottom = o.lpos.y - o.lsize.y / 2;
      if (Math.abs(bottom - top) < 0.08 && Math.abs(o.lpos.x - ch.lpos.x) < (o.lsize.x + ch.lsize.x) / 2 - 0.05 && Math.abs(o.lpos.z - ch.lpos.z) < (o.lsize.z + ch.lsize.z) / 2 - 0.05)
        queueMicrotask(() => this.release(o, dir, power * 0.4));
    }
    this._spawnDebris(ch, dir, power);
    this.onCoverChanged?.();
  }

  _spawnDebris(ch, dir, power) {
    if (this.debris.length >= PHYS_BUDGET.maxDebris) this._killDebris(this.debris[0]);
    const s = ch.lsize;
    const hb = [ch.half.x * 0.95, ch.half.y * 0.95, ch.half.z * 0.95];
    const { body } = this.phys.addDynamic(ch.pos, ch.quat, { box: hb }, { member: G.DEBRIS, density: ch.cover.type === 'concrete' ? 2.2 : 0.9, filter: ALL & ~G.HERO & ~G.ENEMY });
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
    if (it.ch.panel) this.freeBox.push(it.ch.idx);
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
    this.crumpleCars(center, radius);
    for (const b of this.barrels) {
      if (b.dead) continue;
      const t = b.body.translation(); const d = Math.hypot(t.x - center.x, t.z - center.z);
      if (d < radius * 0.8) this.damageBarrel(b, 999, 0.15 + Math.random() * 0.15);
      else if (d < radius) { const k = (1 - d / radius) * impulse * b.body.mass(); b.body.applyImpulse({ x: (t.x - center.x) / d * k, y: k * 0.6, z: (t.z - center.z) / d * k }, true); }
    }
  }

  // Section de voiture détruite : tôle écrasée sur place, collider abaissé (plus un couvert, toujours un obstacle)
  _crush(ch, dir) {
    ch.state = 'crushed';
    if (ch.holes) { for (const h of ch.holes) this.decals?.hide(h); ch.holes = null; }
    const cv = ch.cover;
    this.phys.removeCollider(ch.col);
    const hy = Math.max(0.28, ch.half.y * 0.5);
    ch.col = this.phys.addStaticBox(ch.pos.x, cv.baseY + hy, ch.pos.z, ch.half.x, hy, ch.half.z, cv.yaw, G.COVER);
    this.phys.owner.set(ch.col.handle, { type: 'chunk', chunk: ch });
    cv.alive--;
    const d = dir || _v.set(0, 0, 0), ldx = d.x * cv.cos - d.z * cv.sin, ldz = d.x * cv.sin + d.z * cv.cos; // direction du coup, repère local
    const [x0, x1] = ch.sec, sm = (t) => Math.max(0, Math.min(1, t));
    for (const mesh of ch.car.children) {
      if (!mesh.isMesh) continue;
      const pos = mesh.geometry.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        let x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
        const w = sm((x - x0 + 0.3) / 0.6) * sm((x1 - x + 0.3) / 0.6); // fondu aux limites de section : pas de déchirure
        if (w <= 0) continue;
        const h = hash3(x, y, z);
        if (y > 0.32) y -= (y - 0.32) * (0.42 + 0.3 * h) * w;
        x += ldx * 0.12 * w * h; z += ldz * 0.22 * w * h + (h - 0.5) * 0.08 * w;
        pos.setXYZ(i, x, y, z);
      }
      pos.needsUpdate = true; mesh.geometry.computeVertexNormals(); mesh.geometry.computeBoundingSphere();
    }
    this._burn(ch.car, 0.15);
    this._panel(ch, ch.pos.clone().sub(d), 0.5);
    this.onCoverChanged?.();
  }

  // ---------- Voitures froissées par le souffle ----------
  // Pièces de couvert encore en place et épaves de décor : tôle enfoncée côté souffle, toit écrasé,
  // carrosserie noircie, voiture soulevée puis retombée de travers, incendie, panneaux arrachés.
  crumpleCars(center, radius) {
    const R = radius * 1.15;
    const groupsHit = [];
    for (const cover of this.covers) {
      if (cover.type !== 'car') continue;
      const live = cover.chunks.filter((ch) => ch.state === 'fixed' || ch.state === 'crushed');
      if (!live.length || !cover.car) continue;
      const d = Math.min(...live.map((ch) => ch.pos.distanceTo(center)));
      if (d > R) continue;
      const k = 1 - d / R;
      const hop = { h: 0.25 + 0.55 * k, rx: (Math.random() - 0.5) * 0.12 * k, rz: (Math.random() - 0.5) * 0.12 * k };
      this._dent(cover.car, center, R, k); this._burn(cover.car, k); this._hop(cover.car, hop);
      for (const ch of cover.chunks) if (ch.holes) { ch.holes.forEach((h) => this.decals?.hide(h)); ch.holes = null; }
      if (!cover.burnt && k > 0.25) { cover.burnt = true; const c = live[(live.length / 2) | 0].pos; this.onBurn?.(c, 6 + 6 * k); }
      if (k > 0.35) for (let i = 0; i < 1 + (k > 0.7 ? 1 : 0); i++) this._panel(live[(Math.random() * live.length) | 0], center, k);
      groupsHit.push(cover);
    }
    for (const g of this.psx?.wrecks || []) {
      const d = g.position.distanceTo(center);
      if (d > R + 1.5) continue;
      const k = Math.max(0, 1 - Math.max(0, d - 1.5) / R);
      this._dent(g, center, R + 1.5, k); this._burn(g, k);
      this._hop(g, { h: 0.2 + 0.4 * k, rx: (Math.random() - 0.5) * 0.1 * k, rz: (Math.random() - 0.5) * 0.1 * k });
      if (!g.userData.burnt && k > 0.3) { g.userData.burnt = true; this.onBurn?.(g.position.clone().setY(g.position.y + 0.6), 5 + 5 * k); }
    }
    return groupsHit;
  }
  _dent(grp, center, R, k) {
    grp.updateMatrixWorld(true);
    const w = new THREE.Vector3(), n = new THREE.Vector3(), away = new THREE.Vector3(), inv = new THREE.Matrix4(), nm = new THREE.Matrix3();
    for (const mesh of grp.children) {
      if (!mesh.isMesh) continue;
      if (!mesh.userData.ownGeo) { mesh.geometry = mesh.geometry.clone(); mesh.userData.ownGeo = true; } // les épaves partagent la géométrie de la bibliothèque
      const pos = mesh.geometry.attributes.position, nor = mesh.geometry.attributes.normal;
      inv.copy(mesh.matrixWorld).invert(); nm.getNormalMatrix(mesh.matrixWorld);
      for (let i = 0; i < pos.count; i++) {
        w.fromBufferAttribute(pos, i).applyMatrix4(mesh.matrixWorld);
        const dist = w.distanceTo(center); if (dist > R) continue;
        away.subVectors(w, center).normalize();
        const face = nor ? Math.max(0, -n.fromBufferAttribute(nor, i).applyMatrix3(nm).normalize().dot(away)) : 0.5; // face tournée vers le souffle
        const h = hash3(w.x, w.y, w.z); // même valeur pour les sommets confondus : pas de déchirure
        const a = Math.min(0.6, 1.05 * (0.4 + 0.6 * k) * (1 - dist / R) * (0.3 + 0.7 * face) * (0.55 + 0.9 * h));
        w.addScaledVector(away, a); w.y -= a * 0.6 * (0.4 + h) * (w.y > grp.position.y + 0.9 ? 1.4 : 0.6); // le toit s'affaisse davantage
        pos.setXYZ(i, ...w.applyMatrix4(inv).toArray());
      }
      pos.needsUpdate = true; mesh.geometry.computeVertexNormals(); mesh.geometry.computeBoundingSphere();
    }
  }
  _burn(grp, k) {
    const u = grp.userData; if (!u.mats) return;
    u.burn = Math.min(1, (u.burn || 0) + 0.25 + 0.5 * k);
    for (const m of u.mats) m.color.setRGB(1, 0.96, 0.92).multiplyScalar(u.tint * (0.5 + 0.5 * (u.wear ?? 1)) * (1 - 0.7 * u.burn));
  }
  _hop(grp, { h, rx, rz }, ch = null) {
    if (!grp.userData.base) grp.userData.base = { y: grp.position.y, q: grp.quaternion.clone() };
    this.hops.push({ grp, ch, t: 0, h, rx, rz, q0: grp.quaternion.clone() });
  }
  _panel(ch, center, k) { // tôle arrachée (portière, capot) : débris plat aux couleurs sombres de la voiture
    const quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(Math.random() * 3, Math.random() * 3, Math.random() * 3));
    const pos = ch.pos.clone().add(new THREE.Vector3(0, 0.5, 0));
    const lsize = new THREE.Vector3(0.9 + Math.random() * 0.4, 0.05, 0.55 + Math.random() * 0.3);
    const col = new THREE.Color().setRGB(0.05, 0.05, 0.055); // linéaire : tôle sombre
    const idx = this._boxInstance(col.getHex(), lsize.x, lsize.y, lsize.z, pos, quat, TILE.plain);
    if (idx < 0) return;
    const fake = { cover: ch.cover, idx, pos, quat, lsize, half: lsize.clone().multiplyScalar(0.5), state: 'debris', mesh: null, panel: true };
    this._spawnDebris(fake, _v.subVectors(pos, center).setY(0).normalize().clone(), 0.8 + k);
  }

  update(dt) {
    for (let i = this.hops.length - 1; i >= 0; i--) {
      const o = this.hops[i], T = 0.55;
      if (o.ch && o.ch.state !== 'fixed') { this.hops.splice(i, 1); continue; } // devenue débris : la physique la pilote
      o.t += dt; const t = Math.min(o.t, T), b = o.grp.userData.base;
      o.grp.position.y = b.y + o.h * 4 * t * (T - t) / (T * T) - (o.t >= T ? 0.03 : 0);
      o.grp.quaternion.copy(o.q0).multiply(_q.setFromEuler(_e.set(o.rx * t / T, 0, o.rz * t / T)));
      if (o.t >= T) { b.y -= 0.03; this.hops.splice(i, 1); }
    }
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
