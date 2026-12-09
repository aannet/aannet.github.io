import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { vnoise, hash2 } from './terrain.js';

// Kit de décor procédural : tout est en couleurs de sommets, fusionné par le niveau.
const _c = new THREE.Color(), _c2 = new THREE.Color();

export function paint(g, color, shade = true) {
  const c = new THREE.Color(color), n = g.attributes.position.count, arr = new Float32Array(n * 3), p = g.attributes.position.array;
  for (let i = 0; i < n; i++) {
    const k = shade ? 0.86 + Math.min(0.14, (p[i * 3 + 1] % 3) * 0.05) : 1;
    arr[i * 3] = c.r * k; arr[i * 3 + 1] = c.g * k; arr[i * 3 + 2] = c.b * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  return g;
}

export class Builder {
  constructor() { this.geos = []; this.lit = []; this.colliders = []; }
  // mat : texture du décor (voir MAT dans proctex.js), stockée par sommet
  push(g, color, { lit = false, shade = true, mat = 0 } = {}) {
    if (g.index) g = g.toNonIndexed(); paint(g, color, shade);
    g.setAttribute('aMat', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(mat), 1));
    (lit ? this.lit : this.geos).push(g); return g;
  }
  box(x, y, z, sx, sy, sz, color, { rotY = 0, rotX = 0, rotZ = 0, lit = false, collide = false, mat = 0 } = {}) {
    const g = new THREE.BoxGeometry(sx, sy, sz);
    if (rotX) g.rotateX(rotX); if (rotZ) g.rotateZ(rotZ); if (rotY) g.rotateY(rotY);
    g.translate(x, y, z); this.push(g, color, { lit, mat });
    if (collide) this.colliders.push([x, y, z, sx / 2, sy / 2, sz / 2, rotY]);
    return g;
  }
  cyl(x, y, z, r, h, color, { r2 = r, seg = 8, collide = false, rotZ = 0, rotX = 0, mat = 0 } = {}) {
    const g = new THREE.CylinderGeometry(r2, r, h, seg);
    if (rotZ) g.rotateZ(rotZ); if (rotX) g.rotateX(rotX);
    g.translate(x, y, z); this.push(g, color, { mat });
    if (collide) this.colliders.push([x, y, z, r, h / 2, r, 0]);
  }
  blob(x, y, z, r, color, detail = 0) { const g = new THREE.IcosahedronGeometry(r, detail); g.translate(x, y, z); this.push(g, color, { shade: false, mat: 5 }); }
  // Décor fusionné en tranches de `slice` m le long de Z : chaque tranche a sa sphère englobante, donc est cullée
  meshes(material, list = this.geos, slice = 16) {
    const buckets = new Map();
    for (const g of list) {
      if (!g.boundingBox) g.computeBoundingBox();
      const k = Math.floor((g.boundingBox.min.z + g.boundingBox.max.z) / 2 / slice);
      if (!buckets.has(k)) buckets.set(k, []);
      buckets.get(k).push(g);
    }
    return [...buckets.values()].map((l) => this.mesh(material, l));
  }
  mesh(material, list = this.geos) {
    if (!list.length) return null;
    for (const g of list) { if (!g.attributes.uv) addUV(g); if (!g.attributes.aMat) g.setAttribute('aMat', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count), 1)); for (const a of Object.keys(g.attributes)) if (!['position', 'normal', 'uv', 'color', 'aMat'].includes(a)) g.deleteAttribute(a); }
    return new THREE.Mesh(mergeGeometries(list), material);
  }
}

// ------------------------------------------------------------------ Voitures
// Silhouettes latérales (x = longueur, y = hauteur), découpées en 3 pièces destructibles.
const PROFILES = {
  sedan: { pts: [[-2.2, 0.3], [2.2, 0.3], [2.25, 0.72], [1.25, 0.95], [0.45, 1.42], [-0.9, 1.42], [-1.6, 0.98], [-2.22, 0.9]], cuts: [-1.25, 0.95], width: 1.78, glass: [[-1.48, 1.0], [1.08, 1.0], [0.42, 1.36], [-0.82, 1.36]] },
  van: { pts: [[-2.4, 0.35], [2.4, 0.35], [2.42, 1.0], [1.95, 1.3], [1.55, 2.05], [-2.4, 2.05]], cuts: [-0.9, 1.35], width: 1.95, glass: [[1.0, 1.35], [1.85, 1.35], [1.5, 1.95], [1.0, 1.95]] },
};

function clipX(poly, xa, xb) {
  const clip = (pts, keep, inter) => {
    const out = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length], ka = keep(a), kb = keep(b);
      if (ka) out.push(a);
      if (ka !== kb) out.push(inter(a, b));
    }
    return out;
  };
  const at = (X) => (a, b) => { const t = (X - a[0]) / (b[0] - a[0]); return [X, a[1] + (b[1] - a[1]) * t]; };
  return clip(clip(poly, (p) => p[0] >= xa, at(xa)), (p) => p[0] <= xb, at(xb));
}
const extrude = (pts, depth, bevel = 0.05) => {
  const sh = new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y)));
  const g = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 1, curveSegments: 1 });
  g.translate(0, 0, -depth / 2);
  return g.index ? g.toNonIndexed() : g;
};

// Couleurs par face : peinture, rouille, mousse sur les faces horizontales, vitres inclinées
function weather(g, base, seed, { glassBand = null, lowerBand = null } = {}) {
  const p = g.attributes.position, n = p.count, col = new Float32Array(n * 3);
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3(), N = new THREE.Vector3();
  const rust = new THREE.Color(0x7a4a2c), moss = new THREE.Color(0x6f7f45), glass = new THREE.Color(0x2c3338);
  for (let i = 0; i < n; i += 3) {
    A.fromBufferAttribute(p, i); B.fromBufferAttribute(p, i + 1); C.fromBufferAttribute(p, i + 2);
    N.subVectors(C, B).cross(_v1.subVectors(A, B)).normalize();
    const cx = (A.x + B.x + C.x) / 3, cy = (A.y + B.y + C.y) / 3, cz = (A.z + B.z + C.z) / 3;
    _c.set(base);
    if (lowerBand && cy < lowerBand.y) _c.set(lowerBand.color);
    if (glassBand && cy > glassBand[0] && cy < glassBand[1] && Math.abs(N.y) > 0.15 && Math.abs(N.y) < 0.9) _c.copy(glass);
    else {
      const r = vnoise(cx * 2.3 + seed, cz * 2.3 + cy * 3 + seed);
      if (r > 0.64) _c.lerp(rust, Math.min(0.85, (r - 0.64) * 3));
      if (N.y > 0.6 && vnoise(cx * 2.6 - seed, cz * 2.6 + seed) > 0.68) _c.lerp(moss, 0.45);
    }
    _c.multiplyScalar(0.92 + hash2(cx * 13 + seed, cz * 7) * 0.12);
    for (let k = 0; k < 3; k++) { col[(i + k) * 3] = _c.r; col[(i + k) * 3 + 1] = _c.g; col[(i + k) * 3 + 2] = _c.b; }
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}
const _v1 = new THREE.Vector3();

// Retourne des pièces en coordonnées locales (voiture centrée, sol à y = 0, longueur sur X)
export function carModel(kind = 'sedan', color = 0x5d6b73, seed = 1) {
  const P = PROFILES[kind === 'police' ? 'sedan' : kind];
  const xs = [-10, ...P.cuts, 10], pieces = [];
  const opts = kind === 'police' ? { lowerBand: { y: 0.72, color: 0x1b1d20 } } : {};
  for (let k = 0; k < 3; k++) {
    const poly = clipX(P.pts, xs[k], xs[k + 1]);
    const geos = [weather(extrude(poly, P.width - 0.1), kind === 'police' ? 0xe6e6e2 : color, seed + k, { glassBand: [0.98, 1.4], ...opts })];
    if (k === 1 || (kind === 'van' && k === 2)) { // vitres latérales
      const gp = clipX(P.glass, xs[k], xs[k + 1]);
      if (gp.length > 2) { const gg = extrude(gp, P.width - 0.02, 0); paint(gg, 0x252c31, false); gg.computeVertexNormals(); geos.push(gg); }
    }
    if (kind === 'police' && k === 1) {
      const lb = new THREE.BoxGeometry(0.28, 0.12, 1.2).toNonIndexed(); lb.translate(-0.2, 1.5, 0);
      const cols = new Float32Array(lb.attributes.position.count * 3);
      for (let i = 0; i < lb.attributes.position.count; i++) { const z = lb.attributes.position.getZ(i); (z > 0 ? _c2.set(0xc8281e) : _c2.set(0x2546b8)).toArray(cols, i * 3); }
      lb.setAttribute('color', new THREE.BufferAttribute(cols, 3)); geos.push(lb);
    }
    if (k !== 1) { // pare-chocs, phares
      const front = k === 2 && kind !== 'van' ? 1 : k === 2 ? 1 : -1;
      const xEdge = front > 0 ? P.pts[1][0] : P.pts[0][0];
      const bump = new THREE.BoxGeometry(0.16, 0.2, P.width - 0.05).toNonIndexed(); bump.translate(xEdge + front * 0.04, 0.42, 0); paint(bump, 0x2a2a2a, false); geos.push(bump);
      for (const s of [-1, 1]) {
        const l = new THREE.BoxGeometry(0.06, 0.12, 0.3).toNonIndexed(); l.translate(xEdge + front * 0.06, 0.66, s * (P.width / 2 - 0.3)); paint(l, front > 0 ? 0xd9d4c0 : 0x8a1c16, false); geos.push(l);
      }
    }
    const g = mergeGeometries(geos.map((x) => { if (!x.attributes.uv) return x; x.deleteAttribute('uv'); return x; }).map((x) => { for (const a of Object.keys(x.attributes)) if (!['position', 'normal', 'color'].includes(a)) x.deleteAttribute(a); return x; }));
    g.computeBoundingBox();
    pieces.push({ geo: g, bb: g.boundingBox.clone() });
  }
  const wheels = [];
  const wx = kind === 'van' ? 1.55 : 1.35, wz = P.width / 2 - 0.12;
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) wheels.push([sx * wx, 0.34, sz * wz]);
  return { pieces, wheels, width: P.width, length: P.pts[1][0] - P.pts[0][0] };
}

// ------------------------------------------------------------------ Mobilier, végétation
export function tree(b, x, y, z, s = 1, seed = 0) {
  const lean = (hash2(seed, 3) - 0.5) * 0.15;
  b.cyl(x, y + 1.3 * s, z, 0.13 * s, 2.6 * s, 0x4a3b2e, { r2: 0.09 * s, seg: 6, collide: true, rotZ: lean });
  const greens = [0x56613a, 0x4c5a35, 0x66703f, 0x5a5136];
  for (let i = 0; i < 4; i++) {
    const a = hash2(seed, i) * 6.28, r = (0.5 + hash2(i, seed) * 0.6) * s;
    b.blob(x + Math.cos(a) * 0.6 * s, y + (2.7 + hash2(seed + 1, i) * 1.1) * s, z + Math.sin(a) * 0.6 * s, r + 0.4 * s, greens[(seed + i) % 4]);
  }
}
export function deadTree(b, x, y, z, s = 1, seed = 0) {
  b.cyl(x, y + 1.4 * s, z, 0.14 * s, 2.8 * s, 0x3e352d, { r2: 0.08 * s, seg: 6, collide: true });
  for (let i = 0; i < 4; i++) { const a = hash2(seed, i) * 6.28; b.box(x + Math.cos(a) * 0.45 * s, y + (2 + i * 0.3) * s, z + Math.sin(a) * 0.45 * s, 0.06 * s, 1.1 * s, 0.06 * s, 0x3e352d, { rotY: a, rotZ: 0.8 }); }
}
export function bush(b, x, y, z, seed = 0) { for (let i = 0; i < 3; i++) b.blob(x + (hash2(seed, i) - 0.5) * 0.8, y + 0.35, z + (hash2(i, seed) - 0.5) * 0.8, 0.45 + hash2(seed + 2, i) * 0.2, i % 2 ? 0x55603a : 0x4a5534); }
export function lamp(b, x, y, z, dir) {
  b.cyl(x, y + 2.7, z, 0.08, 5.4, 0x3b3f42, { collide: true });
  b.box(x + dir * 0.7, y + 5.35, z, 1.4, 0.08, 0.1, 0x3b3f42);
  b.box(x + dir * 1.35, y + 5.25, z, 0.45, 0.12, 0.22, 0x5d6266);
}
export function trafficLight(b, x, y, z, dir) {
  b.cyl(x, y + 2.2, z, 0.07, 4.4, 0x2f3234, { collide: true });
  b.box(x + dir * 1.6, y + 4.3, z, 3.2, 0.08, 0.08, 0x2f3234);
  b.box(x + dir * 3.0, y + 4.0, z, 0.3, 0.75, 0.3, 0x1c1e20);
  b.box(x + dir * 3.0, y + 4.18, z - 0.16, 0.14, 0.14, 0.02, 0x6b1b17);
}
export function hydrant(b, x, y, z) { b.cyl(x, y + 0.35, z, 0.13, 0.7, 0x9e2c22, { collide: true, seg: 8 }); b.cyl(x, y + 0.72, z, 0.1, 0.08, 0x7d231c, { seg: 8 }); }
export function bench(b, x, y, z, rotY = 0) {
  b.box(x, y + 0.45, z, 1.6, 0.06, 0.45, 0x6b5638, { rotY, collide: true });
  const bx = Math.cos(rotY), bz = -Math.sin(rotY);
  b.box(x - Math.sin(rotY) * 0.2, y + 0.75, z - Math.cos(rotY) * 0.2, 1.6, 0.4, 0.05, 0x6b5638, { rotY });
  for (const s of [-1, 1]) b.box(x + bx * s * 0.7, y + 0.22, z + bz * s * 0.7, 0.06, 0.44, 0.42, 0x2d2f31, { rotY });
}
export function dumpster(b, x, y, z, rotY = 0, color = 0x355042) {
  b.box(x, y + 0.65, z, 1.9, 1.3, 1.1, color, { rotY, collide: true });
  b.box(x, y + 1.33, z, 1.95, 0.08, 1.15, 0x1d2420, { rotY, rotX: 0.08 });
}
export function trashBags(b, x, y, z, seed = 0) { for (let i = 0; i < 4; i++) b.blob(x + (hash2(seed, i) - 0.5) * 1.2, y + 0.25, z + (hash2(i, seed) - 0.5) * 1.0, 0.28 + hash2(seed, i + 9) * 0.12, i % 3 ? 0x1d1e20 : 0x3a4a3a); }
export function barricade(b, x, y, z, rotY = 0) {
  const cx = Math.cos(rotY), cz = -Math.sin(rotY);
  for (const s of [-1, 1]) b.box(x + cx * s * 0.9, y + 0.5, z + cz * s * 0.9, 0.08, 1.0, 0.5, 0x5a4a34, { rotY });
  for (let i = 0; i < 2; i++) b.box(x, y + 0.55 + i * 0.3, z, 2.0, 0.18, 0.05, i ? 0xc9c3b6 : 0xb5361f, { rotY, collide: i === 0 });
}
export function fence(b, x0, z0, x1, z1, y, h = 2.0) {
  const L = Math.hypot(x1 - x0, z1 - z0), a = Math.atan2(-(z1 - z0), x1 - x0);
  const n = Math.ceil(L / 2.5);
  for (let i = 0; i <= n; i++) { const t = i / n; b.cyl(x0 + (x1 - x0) * t, y + h / 2, z0 + (z1 - z0) * t, 0.04, h, 0x55595c, { seg: 5 }); }
  b.box((x0 + x1) / 2, y + h / 2, (z0 + z1) / 2, L, h * 0.92, 0.03, 0x6d7274, { rotY: a, collide: true });
}
export function tires(b, x, y, z) { for (let i = 0; i < 3; i++) b.cyl(x + (i % 2) * 0.3, y + 0.12 + i * 0.22, z, 0.36, 0.22, 0x1c1c1c, { seg: 10, r2: 0.36 }); }

// ------------------------------------------------------------------ Bâtiments
const FACADES = [0x8a6f60, 0x9b968b, 0x6f7174, 0xa39888, 0x7d6656, 0x8f8a80, 0x645f5a];
const SIGNS = [0x6d3a2c, 0x2f4b5a, 0x54603c, 0x7a6a3a, 0x4a3f55];
// Façade donnant sur la rue côté x (side = +1 : bâtiment à droite (x > 0), façade en x0)
export function building(b, { x0, x1, z0, z1, y0, h, side, seed = 0, shop = true, escape = false }) {
  const col = FACADES[seed % FACADES.length], W = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
  const fx = side > 0 ? x0 : x1, o = -side; // o : direction vers la rue
  const wm = hash2(seed, 77) > 0.45 ? 2 : 3; // brique ou enduit
  b.box(cx, y0 + h / 2, cz, x1 - x0, h, W - 0.1, col, { collide: true, mat: wm });
  b.box(cx, y0 + 0.45, cz, x1 - x0 + 0.06, 0.9, W - 0.04, new THREE.Color(col).multiplyScalar(0.62).getHex(), { mat: 1 }); // soubassement sombre
  // toit : gravier, acrotère, équipements
  const top = y0 + h;
  b.box(cx, top + 0.02, cz, x1 - x0 - 0.5, 0.04, W - 0.6, 0x6c6a64, { mat: 6 });
  for (const s of [-1, 1]) { b.box(cx, top + 0.35, cz + s * (W / 2 - 0.2), x1 - x0, 0.7, 0.25, col, { mat: wm }); b.box(cx + s * ((x1 - x0) / 2 - 0.12), top + 0.35, cz, 0.25, 0.7, W - 0.2, col, { mat: wm }); }
  for (let i = 0; i < 2 + (seed % 3); i++) {
    const ax = cx + (hash2(seed, i) - 0.5) * (x1 - x0 - 2), az = cz + (hash2(i, seed) - 0.5) * (W - 2);
    b.box(ax, top + 0.4, az, 1.0, 0.8, 1.3, 0x9a9c9a);
  }
  if (seed % 4 === 0) { b.cyl(cx, top + 2.2, cz, 0.9, 1.8, 0x6b5440, { seg: 10 }); for (const [a, c2] of [[-0.5, -0.5], [0.5, 0.5], [-0.5, 0.5], [0.5, -0.5]]) b.cyl(cx + a, top + 0.65, cz + c2, 0.05, 1.3, 0x3b3b3b, { seg: 4 }); }
  // rez-de-chaussée
  if (shop) {
    b.box(fx + o * 0.06, y0 + 1.6, cz, 0.12, 3.2, W - 0.4, new THREE.Color(col).multiplyScalar(0.7).getHex());
    const nShop = Math.max(1, Math.floor(W / 4));
    for (let i = 0; i < nShop; i++) {
      const sz = z0 + (i + 0.5) * (W / nShop), r = hash2(seed + 5, i);
      b.box(fx + o * 0.14, y0 + 1.25, sz, 0.05, 2.1, W / nShop - 0.8, r < 0.3 ? 0x9a8460 : r < 0.6 ? 0x5b5f63 : 0x2b3136, { mat: r < 0.3 ? 4 : 5 }); // vitrine ou rideau métallique
      b.box(fx + o * 0.15, y0 + 2.75, sz, 0.08, 0.6, W / nShop - 0.5, SIGNS[(seed + i) % SIGNS.length]);
      if (r > 0.55) b.box(fx + o * 0.7, y0 + 3.05, sz, 1.2, 0.08, W / nShop - 0.6, SIGNS[(seed + i + 2) % SIGNS.length], { rotZ: o * 0.25 });
    }
  }
  // étages
  for (let fy = y0 + (shop ? 4.4 : 1.5); fy < top - 1.4; fy += 3) {
    for (let wz = z0 + 1.2; wz < z1 - 0.9; wz += 2.1) {
      const r = hash2(seed + fy, wz);
      b.box(fx + o * 0.04, fy, wz, 0.08, 1.55, 1.15, 0xc8c3b8);
      b.box(fx + o * 0.07, fy, wz, 0.06, 1.4, 1.0, r < 0.12 ? 0x111214 : r < 0.22 ? 0x9a8460 : 0x3a434b, { mat: r < 0.22 && r >= 0.12 ? 0 : 5 });
    }
    if (escape) { b.box(fx + o * 0.6, fy - 0.85, cz, 1.1, 0.06, Math.min(5, W - 1), 0x2a2c2e); b.box(fx + o * 1.12, fy - 0.45, cz, 0.04, 0.8, Math.min(5, W - 1), 0x2a2c2e); }
  }
}

// Épave non destructible (décor sur les pentes) : pièces fusionnées, inclinée selon la pente.
export function carStatic(b, x, y, z, { rotY = 0, pitch = 0, kind = 'sedan', color = 0x5d6b73, seed = 0, wrecked = false } = {}) {
  const m = carModel(kind, color, seed);
  const geos = m.pieces.map((p) => p.geo);
  for (const [wx, wy, wz] of m.wheels) {
    if (wrecked && hash2(wx + seed, wz) > 0.5) continue;
    const w = new THREE.CylinderGeometry(0.34, 0.34, 0.22, 10).rotateX(Math.PI / 2).toNonIndexed(); w.translate(wx, wy, wz);
    for (const a of Object.keys(w.attributes)) if (!['position', 'normal'].includes(a)) w.deleteAttribute(a);
    paint(w, 0x181818, false); geos.push(w);
  }
  const g = mergeGeometries(geos);
  if (wrecked) g.translate(0, -0.12, 0);
  g.rotateZ(pitch); g.rotateY(rotY); g.translate(x, y, z);
  b.geos.push(g.attributes.uv ? g : addUV(g));
  const hl = m.length / 2, hw = m.width / 2;
  b.colliders.push([x, y + 0.75, z, hl, 0.7, hw, rotY]);
}
function addUV(g) { g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2)); return g; }
