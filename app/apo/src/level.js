import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { G } from './config.js';

// Niveau 1 « Rue Marceau » : couloir unique le long de +Z, décrit en données.
// Le décor statique est fusionné en 2 maillages (opaque + fenêtres éclairées).
export const LEVEL = {
  name: 'Rue Marceau',
  start: { x: 0, z: 2 },
  exitZ: 104,
  bounds: { x0: -9, x1: 9, z0: -3, z1: 110 },
  // Obstacles qui dessinent le chemin unique (x, z, demi-largeur x, demi-profondeur z, hauteur, couleur)
  blockers: [
    [0, -3.5, 9, 1.2, 3.2, 0x3b4148, 'bus'],
    [-3, 24, 5, 1.4, 3.0, 0x6b6a2c, 'bus'],
    [3, 46, 5, 1.3, 2.6, 0x2f5b78, 'container'],
    [4, 70, 4, 1.6, 2.2, 0x4a4440, 'rubble'],
    [-6.6, 70, 1.4, 1.2, 1.2, 0x4a4440, 'rubble'],
  ],
  gate: [0, 98, 2.6, 0.35, 2.4],
  covers: [
    { type: 'crate', x: -4, z: 13, stack: 2, dx: 1.05 },
    { type: 'sandbags', x: 3.5, z: 17, len: 5 },
    { type: 'car', x: -5.2, z: 33, rot: 1, color: 0x5d2b2b },
    { type: 'concrete', x: 4.5, z: 36 },
    { type: 'concrete', x: -4, z: 41 },
    { type: 'concrete', x: -3.5, z: 58 },
    { type: 'car', x: 4, z: 61.5, color: 0x3d5566 },
    { type: 'crate', x: -0.5, z: 64.5 },
    { type: 'sandbags', x: -5, z: 75, len: 4 },
    { type: 'crate', x: 1.8, z: 77, stack: 2, dx: 1.05 },
    { type: 'sandbags', x: -3.5, z: 84, len: 5 },
    { type: 'sandbags', x: 3.5, z: 86, len: 5 },
    { type: 'concrete', x: 6.5, z: 81 },
  ],
  barrels: [[5.5, 28], [-1.2, 39.5], [-1.8, 82.6], [4.8, 84.9], [0.5, 79.2], [-6.8, 60.5]],
  props: [
    ['box', -6, 6], ['box', -5.6, 6.6], ['bin', 6.8, 8], ['cone', 2, 10], ['cone', 2.6, 10.8], ['tire', -2, 16],
    ['box', 6.4, 21], ['bin', -7, 28], ['box', 0.5, 30], ['cone', -1, 34], ['tire', 1.5, 38], ['box', 6.8, 40],
    ['bin', -7.2, 52], ['box', 1, 54], ['box', 1.4, 54.5], ['cone', -1.5, 66], ['tire', 6.5, 66], ['box', -7, 80],
    ['bin', 7, 90], ['box', -2, 92], ['cone', 3, 93], ['tire', -5, 95], ['box', 6, 57], ['cone', 5, 50],
  ],
  pickups: [
    ['ammo', -6.5, 9], ['ammo', 6.4, 22], ['med', 6.6, 30], ['ammo', 6.6, 42.5], ['ammo', -6.9, 38], ['ammo', -6.8, 56], ['med', -6.8, 72], ['ammo', 7, 91],
  ],
  braziers: [[6.8, 19], [-6.8, 64], [7, 96]],
  alleys: [{ side: -1, z: 29 }, { side: 1, z: 66 }],
  encounters: [
    {
      id: 'E1', triggerZ: 12, label: 'Horde en approche',
      idle: [['walker', 3, 27], ['walker', -6, 21, 1], ['walker', -2.5, 19.5], ['walker', 6.5, 25.5, 1]],
      spawn: [
        ['walker', -3, 44], ['walker', -5.5, 43.2, 1], ['walker', -6.8, 49], ['walker', -4.2, 50.6, 1],
        ['walker', 2, 49.4], ['walker', 4.2, 50.2, 1], ['walker', 6.2, 52], ['walker', 0.4, 52.8],
        ['walker', -14, 28.2], ['walker', -14, 30, 1], ['walker', -12.4, 29.1], ['walker', -15.6, 29.4, 1],
      ],
    },
    {
      id: 'E2', triggerZ: 53, label: 'Pillards retranchés',
      raiders: [['raider', -3.5, 85.2], ['raider', 3.5, 87.2], ['raider', 6.5, 82.2]],
      spawn: [['walker', 14, 65.2], ['walker', 14, 66.9, 1], ['walker', 15.6, 66], ['walker', 12.4, 65.6], ['walker', 12.4, 67.3, 1], ['walker', 15.6, 64.6]],
      wave2: { delay: 14, list: [['walker', 14, 65.2, 1], ['walker', 15.6, 67], ['walker', 12.4, 66.2], ['walker', 14, 67.4], ['walker', 15.6, 65.3, 1], ['walker', 12.4, 64.6]] },
    },
  ],
};

class Builder {
  constructor() { this.geos = []; this.lit = []; this.colliders = []; }
  box(x, y, z, sx, sy, sz, color, { rotY = 0, lit = false, collide = false, list } = {}) {
    const g = new THREE.BoxGeometry(sx, sy, sz);
    if (rotY) g.rotateY(rotY);
    g.translate(x, y, z);
    paint(g, color);
    (list || (lit ? this.lit : this.geos)).push(g);
    if (collide) this.colliders.push([x, y, z, sx / 2, sy / 2, sz / 2, rotY]);
    return g;
  }
  cyl(x, y, z, r, h, color, { collide = false, seg = 8, r2 = r } = {}) {
    const g = new THREE.CylinderGeometry(r2, r, h, seg); g.translate(x, y, z); paint(g, color); this.geos.push(g);
    if (collide) this.colliders.push([x, y, z, r, h / 2, r, 0]);
  }
}
function paint(g, color) {
  const c = new THREE.Color(color); const n = g.attributes.position.count;
  const arr = new Float32Array(n * 3);
  const pos = g.attributes.position.array;
  for (let i = 0; i < n; i++) { // léger dégradé vertical : bas plus sombre
    const k = 0.82 + Math.min(0.18, pos[i * 3 + 1] * 0.03);
    arr[i * 3] = c.r * k; arr[i * 3 + 1] = c.g * k; arr[i * 3 + 2] = c.b * k;
  }
  g.setAttribute('color', new THREE.BufferAttribute(arr, 3));
  if (g.index) return;
}

const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[(Math.random() * a.length) | 0];

function asphaltTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#3a3936'; x.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 2600; i++) { const v = 40 + Math.random() * 30 | 0; x.fillStyle = `rgba(${v},${v},${v - 3},.55)`; x.fillRect(Math.random() * 256, Math.random() * 256, 2, 2); }
  x.strokeStyle = 'rgba(20,20,20,.6)'; x.lineWidth = 1.2;
  for (let i = 0; i < 7; i++) { x.beginPath(); let px = Math.random() * 256, py = Math.random() * 256; x.moveTo(px, py); for (let k = 0; k < 6; k++) { px += rnd(-30, 30); py += rnd(-30, 30); x.lineTo(px, py); } x.stroke(); }
  for (let i = 0; i < 3; i++) { x.fillStyle = 'rgba(70,68,64,.25)'; x.beginPath(); x.ellipse(Math.random() * 256, Math.random() * 256, rnd(14, 34), rnd(8, 20), Math.random() * 3, 0, 7); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

export function buildLevel(scene, phys, dest) {
  const L = LEVEL, b = new Builder();
  const root = new THREE.Group(); scene.add(root);
  // Sol
  const tex = asphaltTexture(); tex.repeat.set(5, 32);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 150).rotateX(-Math.PI / 2).translate(0, 0, 52), new THREE.MeshLambertMaterial({ map: tex }));
  ground.receiveShadow = true; root.add(ground);
  phys.addStaticBox(0, -0.5, 52, 30, 0.5, 90);

  // Trottoirs, marquages
  for (const s of [-1, 1]) {
    b.box(s * 7.8, 0.01, 52, 2.4, 0.02, 120, 0x5b5852);
    b.box(s * 6.55, 0.06, 52, 0.15, 0.12, 120, 0x7b776e);
  }
  for (let z = 0; z < 110; z += 5) b.box(0, 0.012, z, 0.18, 0.01, 2.4, 0xb9b08a);

  // Façades des deux côtés, avec ruelles
  const facade = [0x6e5244, 0x857865, 0x5d6266, 0x7b6a58, 0x4d4a47, 0x8c7f6e];
  for (const s of [-1, 1]) {
    let z = -8;
    while (z < 118) {
      let w = rnd(7, 13);
      const alley = L.alleys.find((a) => a.side === s && a.z + 2.7 > z && a.z - 2.7 < z + w);
      if (alley && alley.z - 2.7 > z + 3) w = alley.z - 2.7 - z; // le bâtiment s'arrête avant la ruelle
      else if (alley) {
        // ruelle : un mur au fond, deux murs latéraux (et un pan de mur pour boucher l'interstice)
        const gap = alley.z - 2.4 - z;
        if (gap > 0.1) b.box(s * 12, 3, z + gap / 2, 6, 6, gap, 0x4a4542, { collide: true });
        b.box(s * 17, 3, alley.z, 0.6, 6, 4, 0x3a3634, { collide: true });
        b.box(s * 13, 3, alley.z - 2.4, 8, 6, 0.6, 0x4a4542, { collide: true });
        b.box(s * 13, 3, alley.z + 2.4, 8, 6, 0.6, 0x4a4542, { collide: true });
        z = alley.z + 2.7; continue;
      }
      const h = rnd(6, 15), cz = z + w / 2, col = pick(facade), xF = s * 9;
      b.box(s * 12, h / 2, cz, 6, h, w - 0.15, col, { collide: true });
      // corniche + rez-de-chaussée
      b.box(xF - s * 0.1, h - 0.2, cz, 0.5, 0.4, w - 0.1, new THREE.Color(col).multiplyScalar(0.7).getHex());
      b.box(xF - s * 0.05, 1.6, cz, 0.3, 3.2, w - 0.3, new THREE.Color(col).multiplyScalar(0.6).getHex());
      // vitrines / rideaux
      const shops = Math.floor(w / 3.2);
      for (let i = 0; i < shops; i++) {
        const sz = cz - w / 2 + 1.6 + i * (w / shops);
        b.box(xF - s * 0.21, 1.35, sz, 0.06, 2.1, 2.2, Math.random() < 0.6 ? 0x2b2f33 : 0x6d6a62);
      }
      // fenêtres
      for (let fy = 4.2; fy < h - 1; fy += 2.8) {
        for (let fz = cz - w / 2 + 1.2; fz < cz + w / 2 - 1; fz += 1.9) {
          const r = Math.random();
          if (r < 0.06) b.box(xF - s * 0.02, fy, fz, 0.05, 1.3, 0.9, 0xff8a3a, { lit: true });
          else b.box(xF - s * 0.02, fy, fz, 0.06, 1.3, 0.9, r < 0.3 ? 0x101214 : 0x23282d);
        }
      }
      z += w;
    }
  }

  // Obstacles du chemin
  for (const [x, z, hx, hz, h, col, kind] of L.blockers) {
    if (kind === 'bus') {
      b.box(x, h / 2 + 0.3, z, hx * 2, h, hz * 2, col, { collide: true });
      for (let i = -hx + 1; i < hx - 0.5; i += 1.4) b.box(x + i, h * 0.72 + 0.3, z - hz - 0.01, 1.1, 0.8, 0.04, 0x14181b);
      for (const wx of [-hx + 1.2, hx - 1.2]) for (const sz of [-1, 1]) b.cyl(x + wx, 0.45, z + sz * hz * 0.95, 0.45, 0.3, 0x161616);
    } else if (kind === 'container') {
      b.box(x, h / 2, z, hx * 2, h, hz * 2, col, { collide: true });
      for (let i = -hx + 0.3; i < hx; i += 0.5) b.box(x + i, h / 2, z - hz - 0.02, 0.08, h * 0.95, 0.04, new THREE.Color(col).multiplyScalar(0.75).getHex());
    } else {
      b.box(x, h * 0.35, z, hx * 2, h * 0.7, hz * 2, col, { collide: true });
      for (let i = 0; i < 14; i++) b.box(x + rnd(-hx, hx), rnd(0.2, h), z + rnd(-hz, hz), rnd(0.4, 1.4), rnd(0.3, 0.9), rnd(0.4, 1.2), pick([0x5e5852, 0x6b645c, 0x3f3b37, 0x7a3d2a]), { rotY: rnd(0, 3) });
    }
  }

  // Décor : lampadaires, épaves contre les murs, poubelles, palissades
  for (let z = 4; z < 108; z += 12) for (const s of [-1, 1]) {
    const x = s * 7.1, zz = z + (s > 0 ? 6 : 0);
    b.cyl(x, 2.6, zz, 0.07, 5.2, 0x2a2c2e, { collide: true });
    b.box(x - s * 0.6, 5.15, zz, 1.3, 0.08, 0.12, 0x2a2c2e);
  }
  for (const [x, z, rot, c] of [[-7.6, 3, 0, 0x6d6457], [7.4, 13, 1, 0x3d3f42], [-7.5, 47, 1, 0x2e3b2c], [7.5, 54, 0, 0x5c3b2b], [-7.4, 88, 1, 0x4c4c50]]) {
    const ry = rot ? Math.PI / 2 : 0, L2 = 3.8, W = 1.7;
    b.box(x, 0.65, z, rot ? W : L2, 0.8, rot ? L2 : W, c, { collide: true });
    b.box(x, 1.25, z, rot ? W * 0.9 : 1.8, 0.45, rot ? 1.8 : W * 0.9, new THREE.Color(c).multiplyScalar(0.6).getHex());
    void ry;
  }
  for (const [x, z] of L.braziers) {
    b.cyl(x, 0.45, z, 0.3, 0.9, 0x3a2a22, { collide: true, seg: 10 });
  }
  // portail final (retiré quand E2 est nettoyé)
  const [gx, gz, ghx, ghz, gh] = L.gate;
  const gateGeo = [];
  b.box(gx, gh / 2, gz, ghx * 2, gh, ghz * 2, 0x6a5e3c, { list: gateGeo });
  for (let i = -ghx; i <= ghx; i += 0.4) b.box(gx + i, gh / 2, gz - ghz - 0.03, 0.06, gh, 0.04, 0x3c3424, { list: gateGeo });
  for (const s of [-1, 1]) b.box(s * 5.8, 1.4, gz, 6.4, 2.8, 0.8, 0x5c574e, { collide: true });
  const gate = new THREE.Mesh(mergeGeometries(gateGeo), new THREE.MeshLambertMaterial({ vertexColors: true }));
  gate.castShadow = true; root.add(gate);
  const gateCol = phys.addStaticBox(gx, gh / 2, gz, ghx, gh / 2, ghz);
  // fusée de détresse à la sortie
  b.cyl(0, 0.2, 106, 0.05, 0.4, 0xff3020);


  // Couverts, barils, accessoires
  for (const c of L.covers) {
    const cv = dest.addCover(c);
    for (const [wx, wz] of cv.wheels || []) {
      const g = new THREE.CylinderGeometry(0.34, 0.34, 0.24, 10).rotateZ(Math.PI / 2);
      if (cv.rot) g.rotateY(Math.PI / 2);
      g.translate(wx, 0.34, wz); paint(g, 0x151515); b.geos.push(g);
    }
  }
  for (const [x, z] of L.barrels) dest.addProp('barrel', x, z);
  for (const [k, x, z] of L.props) dest.addProp(k, x, z, Math.random() * 3);
  dest.finalize();

  // Fusion
  const merged = new THREE.Mesh(mergeGeometries(b.geos), new THREE.MeshLambertMaterial({ vertexColors: true }));
  merged.castShadow = true; merged.receiveShadow = true; root.add(merged);
  if (b.lit.length) root.add(new THREE.Mesh(mergeGeometries(b.lit), new THREE.MeshBasicMaterial({ vertexColors: true })));
  for (const [x, y, z, hx, hy, hz, ry] of b.colliders) phys.addStaticBox(x, y, z, hx, hy, hz, ry);

  // Ramassables
  const pickups = [];
  const ammoGeo = new THREE.BoxGeometry(0.42, 0.24, 0.28), medGeo = new THREE.BoxGeometry(0.4, 0.26, 0.4);
  const ammoMat = new THREE.MeshLambertMaterial({ color: 0x55603a, emissive: 0x1c2410 }), medMat = new THREE.MeshLambertMaterial({ color: 0xe8e4dc, emissive: 0x401010 });
  const crossMat = new THREE.MeshBasicMaterial({ color: 0xc81e1e });
  for (const [kind, x, z] of L.pickups) {
    const g = new THREE.Group(); g.position.set(x, 0.14, z);
    const m = new THREE.Mesh(kind === 'ammo' ? ammoGeo : medGeo, kind === 'ammo' ? ammoMat : medMat); m.castShadow = true; g.add(m);
    if (kind === 'med') { const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.07), crossMat); c1.position.y = 0.135; g.add(c1, c1.clone().rotateY(Math.PI / 2)); }
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: kind === 'ammo' ? 0xe0c060 : 0xff5050, transparent: true, opacity: 0.7 }));
    ring.position.y = -0.12; g.add(ring);
    root.add(g); pickups.push({ kind, x, z, obj: g, taken: false });
  }

  // Lumières des braseros (2 max pour le mobile)
  const fires = L.braziers.map(([x, z], i) => {
    let light = null;
    if (i < 2) { light = new THREE.PointLight(0xff7a2a, 3, 9, 1.8); light.position.set(x, 1.4, z); root.add(light); }
    return { p: new THREE.Vector3(x, 0.95, z), light };
  });

  // Grille de navigation (1 m) pour le champ de flux des zombies
  const grid = new NavGrid(-17, 17, -6, 112, 1);
  for (const [x, , z, hx, , hz] of b.colliders) grid.blockRect(x - hx, z - hz, x + hx, z + hz);
  grid.blockRect(gx - ghx, gz - ghz, gx + ghx, gz + ghz, 'gate');
  grid.markOpen(-17, -6, -9.2, 112); grid.markOpen(9.2, -6, 17, 112); // hors rue : bloqué sauf ruelles
  for (const a of L.alleys) grid.unblockRect(a.side > 0 ? 9 : -16.6, a.z - 2, a.side > 0 ? 16.6 : -9, a.z + 2);

  return { root, pickups, fires, gate, gateCol, grid };
}

// Grille + BFS depuis le héros : direction de descente pour chaque cellule.
export class NavGrid {
  constructor(x0, x1, z0, z1, cell) {
    this.x0 = x0; this.z0 = z0; this.cell = cell;
    this.w = Math.ceil((x1 - x0) / cell); this.h = Math.ceil((z1 - z0) / cell);
    this.block = new Uint8Array(this.w * this.h); this.dyn = new Uint8Array(this.w * this.h);
    this.dist = new Int32Array(this.w * this.h); this.queue = new Int32Array(this.w * this.h);
    this.gateCells = [];
  }
  idx(x, z) { const i = Math.floor((x - this.x0) / this.cell), j = Math.floor((z - this.z0) / this.cell); return i < 0 || j < 0 || i >= this.w || j >= this.h ? -1 : j * this.w + i; }
  _rect(x0, z0, x1, z1, fn) {
    const i0 = Math.max(0, Math.floor((x0 - this.x0) / this.cell)), i1 = Math.min(this.w - 1, Math.floor((x1 - this.x0) / this.cell));
    const j0 = Math.max(0, Math.floor((z0 - this.z0) / this.cell)), j1 = Math.min(this.h - 1, Math.floor((z1 - this.z0) / this.cell));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * this.w + i);
  }
  blockRect(x0, z0, x1, z1, tag) { this._rect(x0, z0, x1, z1, (k) => { this.block[k] = 1; if (tag === 'gate') this.gateCells.push(k); }); }
  unblockRect(x0, z0, x1, z1) { this._rect(x0, z0, x1, z1, (k) => { this.block[k] = 0; }); }
  markOpen(x0, z0, x1, z1) { this._rect(x0, z0, x1, z1, (k) => { this.block[k] = 1; }); }
  openGate() { for (const k of this.gateCells) this.block[k] = 0; }
  setDynamic(rects) { this.dyn.fill(0); for (const [x0, z0, x1, z1] of rects) this._rect(x0, z0, x1, z1, (k) => { this.dyn[k] = 1; }); }
  compute(tx, tz) {
    const D = this.dist; D.fill(-1);
    const s = this.idx(tx, tz); if (s < 0) return;
    let head = 0, tail = 0; this.queue[tail++] = s; D[s] = 0;
    while (head < tail) {
      const k = this.queue[head++]; const i = k % this.w, j = (k / this.w) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= this.w || nj >= this.h) continue;
        const nk = nj * this.w + ni;
        if (D[nk] >= 0 || this.block[nk] || this.dyn[nk]) continue;
        if (di && dj && (this.block[j * this.w + ni] || this.block[nj * this.w + i])) continue; // pas de coin coupé
        D[nk] = D[k] + 1; this.queue[tail++] = nk;
      }
    }
  }
  // Direction (dx,dz) normalisée vers le voisin le plus proche du héros
  dir(x, z, out) {
    const k = this.idx(x, z); if (k < 0) return false;
    const i = k % this.w, j = (k / this.w) | 0;
    let best = this.dist[k] < 0 ? 1e9 : this.dist[k], bi = 0, bj = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= this.w || nj >= this.h) continue;
      const d = this.dist[nj * this.w + ni];
      if (d >= 0 && d < best) { best = d; bi = di; bj = dj; }
    }
    if (!bi && !bj) return false;
    const cx = this.x0 + (i + bi + 0.5) * this.cell, cz = this.z0 + (j + bj + 0.5) * this.cell;
    out.set(cx - x, 0, cz - z).normalize();
    return true;
  }
}
