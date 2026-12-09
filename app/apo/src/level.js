import * as THREE from 'three';
import { G } from './config.js';
import { Terrain, vnoise, smooth, hash2 } from './terrain.js';
import { Builder, tree, deadTree, bush, lamp, trafficLight, hydrant, bench, dumpster, trashBags, barricade, fence, tires, building, carStatic } from './kit.js';

// ================================================================== Niveau 1 « La côte Marceau »
// Une rue qui monte, un carrefour sur le plateau, une rampe qui plonge vers un parking en contrebas,
// une sortie au fond du parking. Jour gris. Axe de progression : +Z.
const TOP = 5, PIT = 0.5;
const streetBase = (z) => TOP * smooth((z - 16) / 24);
const inRect = (x, z, r) => x >= r[0] && x < r[1] && z >= r[2] && z < r[3];
const DOCK = [-12.5, -4, 93, 100]; // quai de chargement surélevé dans le parking
function pitHeight(x, z) {
  if (z >= 58 && z < 67 && Math.abs(x) < 5.5) return TOP - (TOP - PIT) * smooth((z - 58) / 9);
  if (z >= 67 && z < 100 && Math.abs(x) < 12.5) return inRect(x, z, DOCK) ? PIT + 1.1 : PIT;
  if (z >= 100 && z < 114 && Math.abs(x) < 3.5) return PIT;
  return null;
}
function ground(x, z) {
  const p = pitHeight(x, z);
  if (p !== null) return p;
  let h = streetBase(z);
  const ax = Math.abs(x), cross = z > 44.5 && z < 55.5 && ax < 18;
  if (!cross && ax > 7.5 && z < 42) h += (vnoise(x * 0.2, z * 0.2) - 0.5) * 0.9 * smooth((ax - 7.5) / 2.5);
  if (ax > 19) h += smooth((ax - 19) / 9) * (2 + vnoise(x * 0.07, z * 0.07) * 4);
  if (z < -8) h += smooth((-8 - z) / 6) * 2.5;
  return h;
}
const SIDEWALKS = [];
for (const s of [-1, 1]) {
  const r = (a, b, z0, z1) => SIDEWALKS.push({ x0: Math.min(s * a, s * b), x1: Math.max(s * a, s * b), z0, z1 });
  r(5, 7.5, -14, 44.5);      // rue
  r(7.5, 17, 42, 44.5);      // angle du carrefour (avant)
  r(5.5, 17, 55.5, 60);      // angle du carrefour (après), le long du haut de la rampe
  r(12.5, 14.5, 60, 118);    // bord haut du parking
}
const sidewalkAt = (x, z) => SIDEWALKS.some((r) => x >= r.x0 && x < r.x1 && z >= r.z0 && z < r.z1);

export const LEVEL = {
  name: 'La côte Marceau',
  start: { x: 0, z: 2 },
  exitZ: 106,
  ambiance: {
    bg: 0xaab0b2, fog: [0xaab0b2, 28, 72], hemi: [0xe2e6e8, 0x5a594e, 1.75],
    sun: { color: 0xf2eee5, intensity: 1.6, offset: [-7, 22, -9], shadow: 0.55 }, exposure: 1.0, fires: false,
  },
  terrain: {
    x0: -30, x1: 30, z0: -16, z1: 124, res: 0.5, curb: 0.15, ground, sidewalk: sidewalkAt, sidewalks: SIDEWALKS,
    paintMaterials: (x, P) => {
      const rect = (x0, x1, z0, z1, c) => { x.fillStyle = c; x.fillRect(P.x(x0), P.z(z0), P.s(x1 - x0), P.s(z1 - z0)); };
      rect(-30, 30, -16, 124, '#0000ff');                 // herbe partout
      for (const s of [-1, 1]) for (let i = 0; i < 40; i++) { // terre battue dans l'herbe
        const zz = -14 + i * 3.4 + hash2(i, s) * 2, xx = s * (8 + hash2(s, i) * 2);
        x.fillStyle = 'rgba(0,160,120,.7)'; x.beginPath(); x.ellipse(P.x(xx), P.z(zz), P.s(0.8 + hash2(i, 9)), P.s(0.6 + hash2(9, i)), 0, 0, 7); x.fill();
      }
      rect(-5, 5, -16, 58, '#ff0000');                    // chaussée
      rect(-18, 18, 44.5, 55.5, '#ff0000');               // rue transversale
      rect(-5.5, 5.5, 58, 67, '#ff0000'); rect(-12.5, 12.5, 67, 100, '#ff0000'); rect(-3.5, 3.5, 100, 114, '#ff0000');
      rect(DOCK[0], DOCK[1], DOCK[2], DOCK[3], '#00ff00');
      for (const r of SIDEWALKS) rect(r.x0, r.x1, r.z0, r.z1, '#00ff00');
    },
    paintMarks: (x, P) => {
      const line = (x0, z0, x1, z1, w, c) => { x.strokeStyle = c; x.lineWidth = P.s(w); x.beginPath(); x.moveTo(P.x(x0), P.z(z0)); x.lineTo(P.x(x1), P.z(z1)); x.stroke(); };
      const paint = 'rgba(226,222,208,.78)', yellow = 'rgba(214,178,70,.8)';
      for (let z = -14; z < 42; z += 6) line(0, z, 0, z + 3, 0.14, paint);   // axe pointillé
      for (const s of [-1, 1]) line(s * 4.75, -14, s * 4.75, 43, 0.1, 'rgba(226,222,208,.45)');
      for (const zc of [43.6, 56.4]) for (let xx = -4.4; xx <= 4.4; xx += 1.0) line(xx, zc - 0.9, xx, zc + 0.9, 0.5, paint); // passages piétons
      for (const s of [-1, 1]) for (let zz = 46; zz <= 54; zz += 1.0) line(s * 6.2, zz, s * 8.0, zz, 0.5, paint);
      line(-4.8, 42.3, 4.8, 42.3, 0.3, paint); line(-5, 57.7, 5, 57.7, 0.3, paint);
      for (let z = 60; z < 66; z += 1.6) for (const s of [-1, 1]) line(s * 1.6, z, s * 2.6, z + 0.8, 0.16, yellow); // chevrons de rampe
      for (const s of [-1, 1]) for (let z = 68; z <= 92; z += 2.75) line(s * 7, z, s * 12.3, z, 0.12, paint); // places
      for (const s of [-1, 1]) line(s * 7, 68, s * 7, 92, 0.12, paint);
      for (let z = 70; z < 98; z += 7) { line(0, z, 0, z + 2.2, 0.3, paint); line(-0.5, z + 1.6, 0, z + 2.3, 0.3, paint); line(0.5, z + 1.6, 0, z + 2.3, 0.3, paint); }
      for (let xx = -2.8; xx <= 2.8; xx += 0.7) line(xx, 103, xx + 0.35, 103.6, 0.25, yellow);
      // taches, plaques d'égout, papiers, feuilles, sang séché
      for (let i = 0; i < 70; i++) { const xx = (hash2(i, 1) - 0.5) * 10, zz = -14 + hash2(1, i) * 112; x.fillStyle = 'rgba(25,24,22,.22)'; x.beginPath(); x.ellipse(P.x(xx), P.z(zz), P.s(0.3 + hash2(i, 2)), P.s(0.2 + hash2(2, i) * 0.6), hash2(i, 3) * 3, 0, 7); x.fill(); }
      for (const [xx, zz] of [[1.8, 8], [-2, 30], [2.2, 51], [-6, 80], [6, 72]]) { x.fillStyle = 'rgba(35,35,36,.85)'; x.beginPath(); x.arc(P.x(xx), P.z(zz), P.s(0.4), 0, 7); x.fill(); x.strokeStyle = 'rgba(90,90,90,.6)'; x.lineWidth = 1; x.stroke(); }
      for (let c = 0; c < 26; c++) {
        const cx = (hash2(c, 7) - 0.5) * 16, cz = -10 + hash2(7, c) * 108;
        for (let i = 0; i < 26; i++) {
          const px = cx + (hash2(c, i) - 0.5) * 3, pz = cz + (hash2(i, c) - 0.5) * 2.4, k = hash2(c + i, 5);
          x.fillStyle = k < 0.5 ? 'rgba(220,216,204,.85)' : k < 0.8 ? 'rgba(122,98,58,.75)' : 'rgba(96,104,60,.7)';
          x.fillRect(P.x(px), P.z(pz), P.s(0.12 + k * 0.12), P.s(0.08 + k * 0.1));
        }
      }
      for (const [xx, zz, r] of [[2.5, 50, 1.2], [-1, 31, 0.9], [-3, 74, 1.4], [5, 88, 1]]) { x.fillStyle = 'rgba(70,14,12,.45)'; x.beginPath(); x.ellipse(P.x(xx), P.z(zz), P.s(r), P.s(r * 0.6), 0.4, 0, 7); x.fill(); }
    },
  },
  covers: [
    // départ
    { type: 'car', kind: 'sedan', x: -3.6, z: 9, rot: 1, color: 0x6f7c84 },
    { type: 'crate', x: 3.2, z: 13, stack: 2, dx: 1.05 },
    // plateau / carrefour
    { type: 'car', kind: 'police', x: -2, z: 49.5, rot: 1 },
    { type: 'car', kind: 'sedan', x: 3.6, z: 47.2, color: 0x7b3b2e },
    { type: 'concrete', x: -8.5, z: 52 },
    { type: 'sandbags', x: 7.5, z: 53.5, len: 4 },
    // parking
    { type: 'car', kind: 'sedan', x: 9.6, z: 69.4, color: 0x45586a },
    { type: 'car', kind: 'sedan', x: -9.6, z: 72.1, color: 0x8a8578, flip: 1 },
    { type: 'car', kind: 'van', x: 9.6, z: 77.6, color: 0x5b6b4d },
    { type: 'car', kind: 'sedan', x: -9.6, z: 83.1, color: 0x6c2f2a, flip: 1 },
    { type: 'car', kind: 'police', x: 9.6, z: 88.6 },
    { type: 'sandbags', x: 2.2, z: 73.5, len: 4 },
    { type: 'concrete', x: -2.5, z: 79 },
    { type: 'crate', x: 3.5, z: 84.5, stack: 2, dx: 1.05 },
    { type: 'concrete', x: -3.5, z: 89.5 },
    { type: 'car', kind: 'van', x: 6.8, z: 93.6, color: 0x8b8a83 },
    // quai des pillards
    { type: 'sandbags', x: -10, z: 93.6, len: 4 },
    { type: 'sandbags', x: -6, z: 93.6, len: 4 },
  ],
  barrels: [[5.6, 16], [0.8, 52.8], [-5.8, 46.2], [-1, 83.5], [4.8, 90.6], [-7.6, 92.2], [-2, 70]],
  props: [
    ['box', -4, 4], ['bin', 6.2, 6], ['cone', 1.5, 11], ['cone', 2.2, 11.6], ['tire', -2, 20], ['box', 3, 26],
    ['bin', -6.4, 30], ['cone', 0.5, 36], ['box', 6.4, 40], ['tire', 1.5, 45], ['cone', -4, 51], ['cone', 5.2, 54.4],
    ['box', -1, 62], ['cone', 2.5, 64], ['box', 6, 71], ['bin', -11.6, 76], ['tire', 0.5, 76.5], ['box', -6, 86],
    ['cone', 1, 92], ['box', 11.4, 96], ['bin', -1.2, 98], ['box', 1.5, 106],
  ],
  pickups: [['ammo', -6.2, 8], ['ammo', 6.3, 24], ['med', -6.3, 36], ['ammo', 6, 50], ['ammo', -11.5, 56.5], ['med', 11.3, 74.5], ['ammo', -11.2, 87.5], ['ammo', 2, 96]],
  fires: [[-14.5, 50], [11.2, 98.5]],
  encounters: [
    {
      id: 'E1', triggerZ: 14, label: 'Ils descendent la côte',
      idle: [['walker', 3, 28], ['walker', -3.5, 23, 1], ['walker', 6.2, 33], ['walker', -6.3, 37, 1]],
      spawn: [
        ['walker', -2, 47], ['walker', 2.5, 51], ['walker', -4, 54, 1], ['walker', 0, 56.5],
        ['walker', -13, 47.5], ['walker', -14.5, 50.5, 1], ['walker', -12, 53], ['walker', 13, 48, 1],
        ['walker', 14.5, 51], ['walker', 12.2, 53.6], ['walker', 4.5, 57], ['walker', -1.5, 60, 1],
      ],
    },
    {
      id: 'E2', triggerZ: 63, label: 'Pillards sur le quai',
      raiders: [['raider', -10, 95.2], ['raider', -6, 95.4], ['raider', 6.8, 95.7]],
      spawn: [['walker', 10.5, 97.5], ['walker', 8.6, 98.6, 1], ['walker', 11.2, 95.5], ['walker', 9.5, 99.2], ['walker', 1.5, 99], ['walker', -1.5, 99.4, 1]],
      wave2: { delay: 15, list: [['walker', -2, 55], ['walker', 2, 55.5, 1], ['walker', 0, 57], ['walker', -3, 57.5], ['walker', 3, 57, 1], ['walker', 1, 54.5]] },
    },
  ],
  gate: [0, 102, 3.1, 0.3, 2.6],
};

export function buildLevel(scene, phys, dest, terrain) {
  const L = LEVEL, b = new Builder(), hAt = (x, z) => terrain.heightAt(x, z), gAt = (x, z) => terrain.groundAt(x, z);
  const root = new THREE.Group(); scene.add(root);
  root.add(terrain.build(scene, phys));

  // ---- murs de soutènement du parking (avec parapet côté rue)
  const wall = (x0, x1, z0, z1) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, y0 = PIT - 0.6, y1 = TOP + 0.95;
    b.box(cx, (y0 + y1) / 2, cz, x1 - x0, y1 - y0, z1 - z0, 0x8b877e, { collide: true });
    b.box(cx, y1 + 0.04, cz, x1 - x0 + 0.06, 0.08, z1 - z0 + 0.06, 0xa8a49a);
  };
  for (const s of [-1, 1]) {
    wall(s > 0 ? 5.0 : -5.6, s > 0 ? 5.6 : -5.0, 58, 67);
    wall(s > 0 ? 12.0 : -12.6, s > 0 ? 12.6 : -12.0, 66.5, 100.1);
    wall(s > 0 ? 5.0 : -12.6, s > 0 ? 12.6 : -5.0, 66.5, 67.1);
    wall(s > 0 ? 3.0 : -12.6, s > 0 ? 12.6 : -3.0, 99.5, 100.1);
    wall(s > 0 ? 3.0 : -3.6, s > 0 ? 3.6 : -3.0, 100, 114);
  }
  wall(-3.6, 3.6, 113.5, 114.1);
  // quai de chargement : faces en béton, bande jaune et noire
  const dTop = PIT + 1.1;
  b.box((DOCK[0] + DOCK[1]) / 2, (PIT - 0.3 + dTop) / 2, 92.8, DOCK[1] - DOCK[0], dTop - PIT + 0.3, 0.6, 0x77736b, { collide: true });
  b.box(-3.8, (PIT - 0.3 + dTop) / 2, 96.5, 0.6, dTop - PIT + 0.3, 7.4, 0x77736b, { collide: true });
  for (let xx = DOCK[0] + 0.3; xx < DOCK[1]; xx += 0.6) b.box(xx, dTop - 0.06, 92.49, 0.3, 0.12, 0.02, 0xc9a22a);
  for (const xx of [-11, -8.5, -6]) b.box(xx, dTop - 0.45, 92.45, 0.5, 0.3, 0.1, 0x1c1c1c);
  // garde-corps au-dessus des murs du parking
  for (const s of [-1, 1]) { fence(b, s * 12.9, 67, s * 12.9, 100, TOP, 1.1); fence(b, s * 5.9, 58.6, s * 5.9, 66.6, TOP, 1.1); }

  // ---- bâtiments
  let seed = 3;
  for (const s of [-1, 1]) {
    // le long de la côte (jusqu'au carrefour)
    let z = -16;
    while (z < 42) {
      const w = Math.min(42 - z, 7 + hash2(seed, s) * 6);
      const y0 = Math.min(gAt(s * 10, z), gAt(s * 10, z + w)) - 0.4;
      building(b, { x0: s > 0 ? 10 : -17, x1: s > 0 ? 17 : -10, z0: z, z1: z + w, y0, h: 7 + hash2(s, seed) * 8, side: s, seed: seed++, escape: hash2(seed, 2) > 0.6 });
      z += w;
    }
    // après le carrefour, au-dessus du parking
    z = 57;
    while (z < 120) {
      const w = Math.min(120 - z, 8 + hash2(seed, s) * 7);
      building(b, { x0: s > 0 ? 14.5 : -22, x1: s > 0 ? 22 : -14.5, z0: z, z1: z + w, y0: TOP - 0.3, h: 8 + hash2(s, seed) * 9, side: s, seed: seed++, shop: hash2(seed, 1) > 0.4, escape: hash2(seed, 3) > 0.5 });
      z += w;
    }
  }
  // fond de la rue transversale : barricades et épaves
  for (const s of [-1, 1]) {
    barricade(b, s * 16.2, gAt(s * 16.2, 47), 47, Math.PI / 2); barricade(b, s * 16.2, gAt(s * 16.2, 53), 53, Math.PI / 2);
    carStatic(b, s * 17.6, gAt(s * 17.6, 50), 50, { rotY: Math.PI / 2, kind: 'van', color: s > 0 ? 0x5c4f45 : 0x47515a, seed: 40 + s, wrecked: true });
    b.colliders.push([s * 17.4, TOP + 1, 50, 0.6, 1.5, 6, 0]);
  }
  // cul-de-sac derrière le départ
  carStatic(b, -1.5, gAt(-1.5, -7), -7, { rotY: 0.2, kind: 'van', color: 0x6b6f72, seed: 7, wrecked: true });
  carStatic(b, 2.8, gAt(2.8, -8), -8, { rotY: -0.4, kind: 'sedan', color: 0x3f4e3a, seed: 8, wrecked: true });
  b.colliders.push([0, 1.5, -9, 9, 1.5, 0.8, 0]);

  // ---- épaves garées le long de la côte (inclinées selon la pente)
  const slopeAt = (z) => Math.atan((streetBase(z + 1) - streetBase(z - 1)) / 2);
  for (const [xx, zz, k, c, s] of [[-4.0, 19, 'sedan', 0x4d5f6e, 21], [4.0, 23.5, 'sedan', 0x8d8676, 22], [-4.0, 31, 'van', 0x6a7454, 23], [4.0, 37, 'sedan', 0x5a2f2b, 24]]) {
    carStatic(b, xx, gAt(xx, zz), zz, { rotY: -Math.PI / 2, pitch: slopeAt(zz), kind: k, color: c, seed: s, wrecked: s % 2 === 0 });
  }

  // ---- mobilier, végétation
  for (const s of [-1, 1]) {
    for (let z = -12; z < 42; z += 13) lamp(b, s * 6.9, hAt(s * 6.9, z + (s > 0 ? 6 : 0)), z + (s > 0 ? 6 : 0), -s);
    for (let z = -10, i = 0; z < 41; z += 6.5 + hash2(i, s) * 3, i++) {
      const xx = s * (8.6 + hash2(s, i) * 0.8), y = gAt(xx, z);
      if (hash2(i, s + 4) > 0.82) deadTree(b, xx, y, z, 1.1, i); else tree(b, xx, y, z, 0.95 + hash2(i, 2) * 0.35, i + (s > 0 ? 50 : 0));
      if (hash2(i, 8) > 0.5) bush(b, xx + s * 0.6, y, z + 2.6, i);
    }
    trafficLight(b, s * 6.8, hAt(s * 6.8, s > 0 ? 44 : 56), s > 0 ? 44 : 56, -s);
    hydrant(b, s * 6.0, hAt(s * 6, 15 + s * 3), 15 + s * 3);
  }
  bench(b, -6.6, hAt(-6.6, 12), 12, Math.PI / 2); bench(b, 6.6, hAt(6.6, 27), 27, -Math.PI / 2);
  dumpster(b, -9.2, gAt(-9.2, 5), 5, Math.PI / 2); trashBags(b, -8.8, gAt(-8.8, 7.5), 7.5, 1);
  dumpster(b, 9.4, gAt(9.4, 33), 33, Math.PI / 2, 0x5a4636); trashBags(b, 8.8, gAt(8.8, 30.5), 30.5, 2);
  tires(b, 11, PIT, 72); trashBags(b, -11.3, PIT, 69, 3); trashBags(b, 11.5, PIT, 92, 4);
  dumpster(b, -11.3, dTop, 98.5, 0, 0x5a4636);
  for (const [xx, zz] of [[-6.5, 75], [6.5, 86], [2.7, 109]]) lamp(b, xx, hAt(xx, zz), zz, xx < 0 ? 1 : -1);
  for (const s of [-1, 1]) for (let z = 61; z < 116; z += 9) tree(b, s * 13.7, TOP, z + (s > 0 ? 4 : 0), 0.85, z + s * 3);
  // butées de parking
  for (const s of [-1, 1]) for (let z = 69.4; z <= 91; z += 2.75) b.box(s * 12.0, PIT + 0.06, z, 0.2, 0.12, 1.4, 0x8a8780);

  // ---- portail de sortie (retiré quand E2 est nettoyé)
  const [gx, gz, ghx, ghz, gh] = L.gate;
  const gateB = new Builder();
  gateB.box(gx, PIT + gh / 2, gz, ghx * 2, gh, ghz * 2, 0x5d6a5f);
  for (let i = -ghx + 0.2; i <= ghx; i += 0.35) gateB.box(gx + i, PIT + gh / 2, gz - ghz - 0.03, 0.05, gh - 0.1, 0.05, 0x2f3632);
  const gate = gateB.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }));
  gate.castShadow = true; root.add(gate);
  const gateCol = phys.addStaticBox(gx, PIT + gh / 2, gz, ghx, gh / 2, ghz);
  b.cyl(0, PIT + 0.2, 108, 0.05, 0.4, 0xff3020);

  // ---- couverts, barils, accessoires
  for (const c of L.covers) {
    const cv = dest.addCover(c);
    for (const w of cv.wheels || []) {
      const g = new THREE.CylinderGeometry(0.34, 0.34, 0.22, 10).rotateX(Math.PI / 2);
      if (!cv.rot) { /* roues orientées sur l'axe de la voiture */ } else g.rotateY(Math.PI / 2);
      g.translate(w.x, w.y, w.z); b.push(g, 0x181818, { shade: false });
    }
  }
  for (const [x, z] of L.barrels) dest.addProp('barrel', x, z);
  for (const [k, x, z] of L.props) dest.addProp(k, x, z, hash2(x, z) * 3);
  dest.finalize();

  const fires = L.fires.map(([x, z]) => ({ p: new THREE.Vector3(x, hAt(x, z) + 0.95, z), light: null }));
  for (const f of fires) b.cyl(f.p.x, f.p.y - 0.5, f.p.z, 0.3, 0.9, 0x3a2a22, { collide: true });

  // ---- fusion du décor statique
  const merged = b.mesh(new THREE.MeshLambertMaterial({ vertexColors: true }));
  merged.castShadow = true; merged.receiveShadow = true; root.add(merged);
  for (const [x, y, z, hx, hy, hz, ry] of b.colliders) phys.addStaticBox(x, y, z, hx, hy, hz, ry);

  // ---- ramassables
  const pickups = [];
  const ammoGeo = new THREE.BoxGeometry(0.42, 0.24, 0.28), medGeo = new THREE.BoxGeometry(0.4, 0.26, 0.4);
  const ammoMat = new THREE.MeshLambertMaterial({ color: 0x55603a, emissive: 0x1c2410 }), medMat = new THREE.MeshLambertMaterial({ color: 0xe8e4dc, emissive: 0x401010 });
  const crossMat = new THREE.MeshBasicMaterial({ color: 0xc81e1e });
  for (const [kind, x, z] of L.pickups) {
    const y0 = hAt(x, z) + 0.14;
    const g = new THREE.Group(); g.position.set(x, y0, z);
    const m = new THREE.Mesh(kind === 'ammo' ? ammoGeo : medGeo, kind === 'ammo' ? ammoMat : medMat); m.castShadow = true; g.add(m);
    if (kind === 'med') { const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.07), crossMat); c1.position.y = 0.135; g.add(c1, c1.clone().rotateY(Math.PI / 2)); }
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: kind === 'ammo' ? 0xe0c060 : 0xff5050, transparent: true, opacity: 0.8 }));
    ring.position.y = -0.12; g.add(ring);
    root.add(g); pickups.push({ kind, x, z, y0, obj: g, taken: false });
  }

  // ---- grille de navigation : tout bloqué, puis on ouvre les zones praticables
  const grid = new NavGrid(-19, 19, -16, 116, 1);
  grid.block.fill(1);
  grid.unblockRect(-9.5, -14, 9.5, 58); grid.unblockRect(-16, 42, 16, 58);
  grid.unblockRect(-5, 58, 5, 67); grid.unblockRect(-12, 67, 12, 100); grid.unblockRect(-3, 100, 3, 114);
  for (const [x, , z, hx0, , hz0, ry] of b.colliders) {
    const c = Math.abs(Math.cos(ry || 0)), sn = Math.abs(Math.sin(ry || 0));
    const hx = hx0 * c + hz0 * sn, hz = hx0 * sn + hz0 * c; // boîte englobante de la boîte tournée
    grid.blockRect(x - hx, z - hz, x + hx, z + hz);
  }
  grid.blockRect(DOCK[0], DOCK[2] - 0.5, DOCK[1] + 0.3, DOCK[3]);
  grid.blockRect(-5.6, 58, -5, 67); grid.blockRect(5, 58, 5.6, 67);
  grid.blockRect(gx - ghx, gz - ghz, gx + ghx, gz + ghz, 'gate');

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
        if (di && dj && (this.block[j * this.w + ni] || this.block[nj * this.w + i])) continue;
        D[nk] = D[k] + 1; this.queue[tail++] = nk;
      }
    }
  }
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
