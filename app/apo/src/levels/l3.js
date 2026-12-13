// Niveau 3 « La Traversée » : une petite ville française, des années après. La nature a repris la rue.
// 450 m en cinq zones : rue envahie, barrage militaire tombé, halle du marché (tenir jusqu'à l'ouverture de la grille),
// rue de la gare, parvis de la gare (évacuation). Uniquement des données ; le décor photo vient de def.scenery (src/props.js).
import { hash2, smooth, vnoise } from '../noise.js';
import { encounter } from '../director.js';

// ---------- géographie ----------
const ROAD = (z) => (z < 100 ? 5 : z < 180 ? 14 : z < 280 ? 20 : z < 380 ? 6 : 18); // demi-largeur praticable (chaussée ou place)
// la halle est sur un plateau : deux volées d'escalier depuis le barrage (paliers), puis l'avenue redescend en pente douce
const RISE = 4.8, STAIR = [180, 187, 189, 196], STAIR_X = 9.5;
const plateau = (x, z) => {
  if (z < STAIR[0]) return 0;
  if (Math.abs(x) > STAIR_X && z < STAIR[3]) return 1; // terrasses de part et d'autre de l'escalier : mur plein
  if (z < STAIR[1]) return 0.48 * (z - STAIR[0]) / (STAIR[1] - STAIR[0]);
  if (z < STAIR[2]) return 0.48;
  if (z < STAIR[3]) return 0.48 + 0.52 * (z - STAIR[2]) / (STAIR[3] - STAIR[2]);
  if (z < 282) return 1;
  return 1 - smooth((z - 282) / 60);
};
// sur l'escalier, le relief ne varie pas en travers : les marches sont plates (construites à x = 0) ; sans ça, le décor posé
// au relief flottait jusqu'à ~0,4 m au-dessus des marches et le terrain perçait sur les côtés. Raccord sur 2,5 m en bas et en haut.
const stairFlat = (x, z) => (Math.abs(x) > STAIR_X + 0.5 ? 0 : smooth((z - STAIR[0] + 2.5) / 2.5) * (1 - smooth((z - STAIR[3]) / 2.5)));
const ground = (x, z) => {
  const ax = Math.abs(x), half = ROAD(z) + (z >= 280 && z < 380 ? 4 : z < 100 ? 3.5 : 0), xn = x * (1 - stairFlat(x, z));
  let h = 0.5 * vnoise(xn * 0.05, z * 0.04) + 0.25 * vnoise(xn * 0.17 + 9, z * 0.13) + RISE * plateau(x, z) + 1.4 * smooth((z - 40) / 50) - 1.4 * smooth((z - 380) / 40); // relief : la rue monte, plateau de la halle, la gare en contrebas
  if (ax > half + 1) h += smooth((ax - half - 1) / 6) * (1.2 + vnoise(x * 0.1, z * 0.1) * 2.5); // talus derrière les façades
  if (z < -8) h += smooth((-8 - z) / 4) * 2;
  return h;
};
const SIDEWALKS = [];
for (const s of [-1, 1]) {
  const r = (a, b, z0, z1) => SIDEWALKS.push({ x0: Math.min(s * a, s * b), x1: Math.max(s * a, s * b), z0, z1 });
  r(5, 8.5, -12, 48); r(5, 8.5, 56, 100); r(6, 10, 284, 378);
}
const HALL = ground(0, 226), GATE = ground(0, 279.5), STATION = ground(0, 446); // hauteurs de référence des structures
const onWalk = (x, z) => SIDEWALKS.some((r) => x >= r.x0 && x < r.x1 && z >= r.z0 && z < r.z1);

// ---------- générateurs de décor (hash déterministes) ----------
const pick = (arr, i, j) => arr[Math.floor(hash2(i, j) * arr.length) % arr.length];
// [asset, hauteur min, max, variantes entières] : les variantes réduites à une feuille isolée sont écartées (elles flottaient une fois agrandies)
const SMALL = [['grass_medium_02', 0.35, 0.6, [2, 3, 4]], ['weed_plant_02', 0.3, 0.45, [3, 4]], ['nettle_plant', 0.6, 1.1, [0, 4, 5]], ['fern_02', 0.4, 0.6, [0, 1, 2, 3]], ['shrub_03', 0.8, 1.2, [0, 1, 2, 3]], ['grass_medium_02', 0.4, 0.7, [3, 4]]];
// végétation au pied des façades et le long des bordures : une touffe tous les ~1,3 m
function edgeGrowth(x, z0, z1, seed, dens = 1) {
  const out = [];
  for (let z = z0, i = 0; z < z1; z += 0.8 / dens, i++) {
    if (hash2(i, seed) < 0.15) continue;
    const [p, h0, h1, vs] = pick(SMALL, i, seed + 1);
    out.push({ p, x: x + (hash2(i, seed + 2) - 0.5) * 0.9, z: z + hash2(i, seed + 3) * 0.8, v: vs[Math.floor(hash2(i, seed + 4) * vs.length)], h: (h0 + hash2(i, seed + 5) * (h1 - h0)) * 1.25, yaw: hash2(i, seed + 6) * 6.28, shadow: h1 > 0.7 }); // les grandes touffes portent ombre : elles tiennent au sol à l'œil
  }
  return out;
}
// touffes dans les fissures de la chaussée et de la place
function cracks(x0, x1, z0, z1, n, seed) {
  const out = [];
  for (let i = 0; i < n; i++) {
    const x = x0 + hash2(i, seed) * (x1 - x0), z = z0 + hash2(seed, i) * (z1 - z0);
    out.push({ p: hash2(i, seed + 9) < 0.7 ? 'grass_medium_02' : 'weed_plant_02', x, z, v: hash2(i, seed + 9) < 0.7 ? 2 + (i % 3) : 3 + (i % 2), h: 0.25 + hash2(i, seed + 3) * 0.35, yaw: i, shadow: false });
  }
  return out;
}
// massifs : gros buissons + fougères, là où la ville a lâché prise
function thicket(x, z, r, seed) {
  const out = [{ p: 'shrub_02', x, z, v: seed % 4, s: 0.9 + hash2(seed, 1) * 0.4, yaw: seed, solid: false }];
  for (let i = 0; i < 6; i++) {
    const a = hash2(i, seed) * 6.28, d = r * (0.4 + hash2(seed, i) * 0.6);
    out.push({ p: i % 3 ? 'fern_02' : 'shrub_03', x: x + Math.cos(a) * d, z: z + Math.sin(a) * d, v: i % 4, h: i % 3 ? 0.45 + hash2(i, seed + 2) * 0.25 : 0.7 + hash2(i, seed + 2) * 0.4, yaw: a, shadow: true });
  }
  return out;
}
// tas d'abandon : sacs, cartons, poubelle, un objet de vie quotidienne
const JUNK = ['trashbag', 'trashbag', 'cardboard_box_01', 'metal_trash_can', 'old_tyre', 'cardboard_box_01'];
function junk(x, z, seed, extra) {
  const out = [];
  for (let i = 0; i < 4; i++) out.push({ p: pick(JUNK, i, seed), x: x + (hash2(i, seed) - 0.5) * 1.6, z: z + (hash2(seed, i) - 0.5) * 1.6, yaw: hash2(i, seed + 1) * 6.28 });
  if (extra) out.push({ p: extra, x: x + 0.8, z: z - 0.6, yaw: hash2(seed, 7) * 6.28, solid: true });
  return out;
}
const covered = (x, z, yaw) => ({ p: 'covered_car', x, z, yaw, solid: true });

// ---------- zones ----------
const SCENERY = [
  // Zone 1 : rue envahie
  ...[-1, 1].flatMap((s) => [...edgeGrowth(s * 8.3, -10, 47, 10 + s), ...edgeGrowth(s * 8.3, 57, 99, 20 + s), ...edgeGrowth(s * 5.2, -10, 99, 30 + s, 0.6)]),
  ...cracks(-4.5, 4.5, -10, 99, 160, 41),
  covered(-3.4, 14, 0.06), covered(3.6, 33, -0.08), covered(-3.5, 71, 3.1), covered(3.3, 88, 0.12),
  ...thicket(-11, 52, 2.2, 3), ...thicket(11.5, 51, 2.5, 5), ...thicket(7.2, 62, 1.6, 7),
  ...junk(-7.2, 7, 11, 'sofa_02'), ...junk(7, 22, 13, 'wheelchair_01'), ...junk(-7, 40, 15), ...junk(7.3, 76, 17, 'vintage_suitcase'), ...junk(-7.1, 92, 19, 'plastic_monobloc_chair_01'),
  { p: 'dead_tree_trunk', x: 1.5, z: 56, yaw: 1.2, solid: true }, { p: 'tree_stump_01', x: -12.5, z: 49.5, yaw: 0.3 }, { p: 'dry_branches_medium_01', x: 2.6, z: 55.4, v: 1, yaw: 0.7 },
  { p: 'fire_hydrant', x: 6.1, z: 18, yaw: 1.6 }, { p: 'utility_box_01', x: -8.2, z: 27, yaw: 1.57, solid: true }, { p: 'power_box_01', x: 8.3, z: 64, yaw: -1.57 },
  ...thicket(-10.5, 22, 1.4, 61), ...thicket(-10.6, 30, 1.2, 62), ...thicket(10.8, 36, 1.4, 63), ...thicket(10.9, 44, 1.2, 64), ...thicket(-10.2, 82, 1.4, 65), ...thicket(-10.3, 94, 1.3, 66), ...thicket(10, 60, 1.3, 67),
  ...thicket(-11.8, 326, 1.4, 68), ...thicket(11.4, 306, 1.4, 69), ...thicket(11.5, 313, 1.2, 70),
  // escalier : jardinières envahies sur les terrasses, végétation dans les joints
  ...[-1, 1].flatMap((s) => [...thicket(s * 12.5, 184, 1.8, 71 + s), ...thicket(s * 16, 190, 2, 73 + s)]),
  // Zone 2 : barrage militaire tombé (place élargie, chicane de blocs béton, campement)
  ...[-1, 1].flatMap((s) => edgeGrowth(s * 13.6, 101, 179, 50 + s, 0.8)),
  ...cracks(-13, 13, 101, 179, 200, 52),
  ...[-12, -9.4, -6.8, 6.8, 9.4, 12].map((x, i) => ({ p: i % 2 ? 'concrete_road_barrier' : 'concrete_road_barrier_02', x, z: 122, yaw: (hash2(i, 3) - 0.5) * 0.3, solid: true })),
  ...[-4.5, -1.9, 0.7, 3.3].map((x, i) => ({ p: 'concrete_road_barrier', x, z: 140 + (i % 2) * 0.6, yaw: (hash2(i, 5) - 0.5) * 0.4, solid: true })),
  ...[[-10, 132], [-9.2, 133.4], [-11, 134], [10.5, 150], [9.6, 151.4]].map(([x, z], i) => ({ p: i % 2 ? 'old_military_crate' : 'wooden_military_crate', x, z, v: i, yaw: i * 0.4, solid: true })),
  { p: 'portable_generator', x: -8.6, z: 136.2, yaw: 0.6, solid: true }, { p: 'portable_searchlight', x: -7.6, z: 137, h: 0.5, yaw: -0.5 }, { p: 'portable_searchlight', x: 8.4, z: 148, h: 0.5, yaw: 2.4 },
  ...[[-11.6, 128], [11.2, 156], [-3, 160]].flatMap(([x, z], i) => [{ p: 'metal_jerrycan', x, z, yaw: i }, { p: 'medical_box', x: x + 0.6, z: z + 0.4, yaw: i * 2 }, { p: 'cement_bag', x: x - 0.5, z: z + 0.5, yaw: i }]),
  covered(-10.5, 110, 1.4), covered(10.8, 170, -1.3), covered(-9.8, 165, 0.2),
  ...thicket(-12.5, 175, 2.5, 21), ...thicket(12.6, 104, 2, 23),
  // Zone 3 : halle du marché (étals abandonnés autour de la halle)
  ...[-1, 1].flatMap((s) => edgeGrowth(s * 19.5, 181, 279, 60 + s, 0.8)),
  ...cracks(-19, 19, 181, 279, 260, 62),
  ...[...Array(14)].flatMap((_, i) => {
    const x = (i % 2 ? 1 : -1) * (4 + (i % 4 < 2 ? 0 : 4)), z = 204 + Math.floor(i / 2) * 6.5;
    return [{ p: 'wooden_crate_01', x, z, yaw: i * 0.3, solid: true }, { p: 'plastic_crate_01', x: x + 0.9, z: z + 0.4, yaw: i, s: 1 }, { p: i % 3 ? 'cardboard_box_01' : 'plastic_monobloc_chair_01', x: x - 0.7, z: z + 0.8, yaw: i * 1.3 }];
  }),
  { p: 'hand_truck', x: -14, z: 196, yaw: 0.8 }, { p: 'compost_bags', x: 14.5, z: 232, yaw: 1.6, solid: true }, { p: 'barrel_03', x: -15, z: 241 }, { p: 'Barrel_01', x: -14.2, z: 242, yaw: 1 },
  ...thicket(-17, 268, 2.5, 31), ...thicket(17, 190, 2.5, 33), ...thicket(16.5, 262, 2, 35),
  covered(-16, 214, 1.6), covered(15.5, 250, -1.5),
  // Zone 4 : rue de la gare (avenue, commerces fermés, rideaux de fer)
  ...[-1, 1].flatMap((s) => [...edgeGrowth(s * 10.2, 285, 377, 70 + s), ...edgeGrowth(s * 6.2, 285, 377, 80 + s, 0.6)]),
  ...cracks(-5.5, 5.5, 284, 378, 160, 72),
  ...[-1, 1].flatMap((s) => [...Array(12)].map((_, i) => ({ p: i % 3 ? 'rollershutter_window_01' : 'rollershutter_door', x: s * 10.42, z: 290 + i * 7.5, v: i % 2, yaw: s > 0 ? -Math.PI / 2 : Math.PI / 2, y: undefined, shadow: false }))),
  covered(-4.2, 300, 0.1), covered(4, 326, -0.06), covered(-3.8, 352, 0.15),
  ...junk(-8.5, 312, 41, 'sofa_02'), ...junk(8.6, 338, 43), ...junk(-8.6, 366, 45, 'wheelchair_01'),
  ...thicket(-8.4, 322, 1.5, 41), ...thicket(8.5, 357, 1.6, 43),
  { p: 'dead_tree_trunk', x: -1, z: 344, yaw: 1.9, solid: true }, { p: 'utility_box_01', x: 9.4, z: 296, yaw: -1.57, solid: true },
  // Zone 5 : parvis de la gare
  ...[-1, 1].flatMap((s) => edgeGrowth(s * 17.5, 381, 438, 90 + s, 0.8)),
  ...cracks(-17, 17, 381, 438, 200, 92),
  ...[-8, -5.4, 5.4, 8].map((x, i) => ({ p: 'concrete_road_barrier_02', x, z: 404, yaw: 0.1 * (i - 1.5), solid: true })),
  ...[[-12, 420], [12.5, 418], [-13, 395]].flatMap(([x, z], i) => [{ p: 'wooden_military_crate', x, z, yaw: i, solid: true }, { p: 'portable_generator', x: x + 1.4, z: z - 0.8, yaw: i + 1, solid: true }]),
  covered(-14.5, 430, 1.5), covered(14, 390, -1.7),
  ...thicket(-16, 386, 2.5, 51), ...thicket(16, 436, 2.2, 53),
];

// arbres (sapins photo) : alignements de la rue et de l'avenue, quelques-uns sur les places
const TREES = [
  ...[-1, 1].flatMap((s) => [...Array(7)].map((_, i) => ({ k: 'tree', x: s * 7.6, z: 4 + i * 13 + (s > 0 ? 6 : 0), scale: 0.9 + hash2(i, s) * 0.3, seed: i * 3 + (s > 0 ? 1 : 0), clear: 1.5 }))),
  ...[-1, 1].flatMap((s) => [...Array(7)].map((_, i) => ({ k: 'tree', x: s * 8.6, z: 290 + i * 13 + (s > 0 ? 6 : 0), scale: 1 + hash2(i, s + 7) * 0.3, seed: 40 + i * 3 + (s > 0 ? 1 : 0), clear: 1.5 }))),
  ...[[-12, 112], [12, 127], [-12.5, 158], [-17, 202], [17.5, 224], [-17.5, 246], [16, 274], [-15, 410], [15, 402], [-6, 434], [6, 434]].map(([x, z], i) => ({ k: 'tree', x, z, scale: 1.1, seed: 80 + i, clear: 1.5 })),
];
const LAMPS = [...[-1, 1].flatMap((s) => [0, 26, 52, 78].map((z) => ({ k: 'lamp', x: s * 6.9, z: z + (s > 0 ? 13 : 0), dir: -s, walk: true }))),
  ...[-1, 1].flatMap((s) => [292, 318, 344, 370].map((z) => ({ k: 'lamp', x: s * 7.9, z: z + (s > 0 ? 13 : 0), dir: -s, walk: true })))];

export default {
  id: 'l3', name: 'La Traversée', desc: '450 m de ville reprise par la nature, une halle à tenir, la gare au bout.', endText: 'Tu as atteint la gare',
  start: { x: 0, z: -4, yaw: 0 },
  ambiance: {
    bg: 0xb6bcc0, fog: [0xb6bcc0, 30, 95], hemi: [0xd8dfe4, 0x50493e, 0.9],
    sun: { color: 0xfff2e0, intensity: 2.6, offset: [-9, 16, -8], shadow: 1.0 }, exposure: 1.0,
  },
  terrain: {
    x0: -26, x1: 26, z0: -12, z1: 456, res: 0.5, curb: 0.15, ground, sidewalk: onWalk, sidewalks: SIDEWALKS, autoContact: true,
    paintMaterials: (x, P) => {
      const rect = (x0, x1, z0, z1, c) => { x.fillStyle = c; x.fillRect(P.x(x0), P.z(z0), P.s(x1 - x0), P.s(z1 - z0)); };
      rect(-26, 26, -12, 456, '#0000ff');
      rect(-5, 5, -12, 100, '#ff0000'); rect(-14, 14, 48, 56, '#ff0000'); // rue et rue transversale
      rect(-14, 14, 100, 180, '#ff0000'); rect(-20, 20, 180, 280, '#ff0000'); rect(-6, 6, 280, 380, '#ff0000'); rect(-18, 18, 380, 452, '#ff0000');
      rect(-10, 10, 196, 256, '#00ff00'); // dalle de béton sous la halle
      for (const r of SIDEWALKS) rect(r.x0, r.x1, r.z0, r.z1, '#00ff00');
      // la nature reprend : plaques d'herbe sur la chaussée et les places
      for (let i = 0; i < 260; i++) {
        const z = -10 + hash2(i, 1) * 460, half = ROAD(z), px = (hash2(1, i) - 0.5) * 2 * half, r = 0.6 + hash2(i, 3) * 2.2;
        x.fillStyle = `rgba(0,0,255,${0.25 + hash2(i, 4) * 0.45})`; x.beginPath(); x.ellipse(P.x(px), P.z(z), P.s(r), P.s(r * (0.5 + hash2(i, 5))), hash2(i, 6) * 3, 0, 6.28); x.fill();
      }
    },
    // reprise par la nature : litière de feuilles au pied des façades, sous les arbres et dans les angles ; boue à pousses sur les bords
    paintGrowth: (x, P) => {
      const blob = (cx, cz, rx, rz, col) => { x.fillStyle = col; x.beginPath(); x.ellipse(P.x(cx), P.z(cz), P.s(rx), P.s(rz), 0, 0, 6.28); x.fill(); };
      x.filter = `blur(${P.s(0.6)}px)`;
      for (let z = -12; z < 452; z += 1.2) for (const s of [-1, 1]) {
        const half = ROAD(z), wall = z < 100 ? 8.6 : z < 280 && z >= 180 ? 20 : z < 180 ? 14 : z < 380 ? 10.3 : 18;
        if (hash2(z * 3, s) > 0.3) blob(s * (wall - 0.4), z, 0.7 + hash2(z, s) * 1.2, 0.9 + hash2(s, z) * 1.5, `rgba(255,0,0,${0.5 + hash2(z, s + 3) * 0.5})`);
        if (hash2(z * 5, s + 1) > 0.55) blob(s * (half - 0.3 - hash2(z, s + 7) * 0.8), z, 0.5 + hash2(z, s + 4), 0.8 + hash2(z, s + 5) * 1.6, `rgba(0,255,0,${0.35 + hash2(z, s + 6) * 0.5})`);
      }
      for (const t of TREES) blob(t.x, t.z, 2.4, 2.4, 'rgba(255,0,0,.75)');
      for (let i = 0; i < 220; i++) { const z = hash2(i, 21) * 450, half = ROAD(z); blob((hash2(21, i) - 0.5) * 2 * half, z, 0.8 + hash2(i, 22) * 2, 0.6 + hash2(i, 23) * 1.8, `rgba(${hash2(i, 24) > 0.5 ? '255,0' : '0,255'},0,${0.3 + hash2(i, 25) * 0.4})`); }
      x.filter = 'none';
    },
    paintMarks: (x, P) => {
      const line = (x0, z0, x1, z1, w, c) => { x.strokeStyle = c; x.lineWidth = P.s(w); x.beginPath(); x.moveTo(P.x(x0), P.z(z0)); x.lineTo(P.x(x1), P.z(z1)); x.stroke(); };
      for (let z = -10; z < 98; z += 6) if (hash2(z, 2) > 0.2) line(0, z, 0, z + 3, 0.14, 'rgba(226,222,208,.45)');
      for (let z = 282; z < 378; z += 6) if (hash2(z, 3) > 0.2) line(0, z, 0, z + 3, 0.14, 'rgba(226,222,208,.45)');
      for (let xx = -4.4; xx <= 4.4; xx += 1) line(xx, 45.4, xx, 47.2, 0.5, 'rgba(226,222,208,.5)');
      // fissures
      for (let i = 0; i < 160; i++) { const z = hash2(i, 7) * 450, ax = (hash2(7, i) - 0.5) * 2 * ROAD(z); let px = ax, pz = z; x.strokeStyle = 'rgba(30,28,24,.5)'; x.lineWidth = P.s(0.05); x.beginPath(); x.moveTo(P.x(px), P.z(pz)); for (let k = 0; k < 5; k++) { px += (hash2(i, k) - 0.5) * 1.4; pz += (hash2(k, i) - 0.5) * 1.4; x.lineTo(P.x(px), P.z(pz)); } x.stroke(); }
    },
  },
  nav: { bounds: [-21, 21, -12, 452], walkable: [[-8.5, -10, 8.5, 100], [-14, 48, 14, 56], [-14, 100, 14, 180], [-20, 180, 20, 280], [-10, 280, 10, 380], [-18, 380, 18, 446]] },
  streetRows: [
    // rue : alignements cassés, retraits avec jardinets envahis
    { side: -1, x: 9, z0: -12, z1: 18, seed: 301 }, { side: -1, x: 12, z0: 18, z1: 34, seed: 311 }, { side: -1, x: 9, z0: 34, z1: 48, seed: 321 },
    { side: 1, x: 9.5, z0: -12, z1: 10, seed: 331 }, { side: 1, x: 9, z0: 10, z1: 30, seed: 341 }, { side: 1, x: 12.5, z0: 30, z1: 48, seed: 351 },
    { side: -1, x: 9, z0: 56, z1: 74, seed: 361 }, { side: -1, x: 11.5, z0: 74, z1: 100, seed: 371 },
    { side: 1, x: 11, z0: 56, z1: 70, seed: 391 }, { side: 1, x: 9, z0: 70, z1: 100, seed: 381 },
    { side: -1, x: 14.5, z0: 100, z1: 180, seed: 421, h: [9, 6] }, { side: 1, x: 14.5, z0: 100, z1: 180, seed: 451, h: [9, 6] },
    { side: -1, x: 20.5, z0: 180, z1: 280, seed: 481, h: [10, 7], w: [7, 5] }, { side: 1, x: 20.5, z0: 180, z1: 280, seed: 511, h: [10, 7], w: [7, 5] },
    { side: -1, x: 10.5, z0: 280, z1: 320, seed: 541, shop: 0.9 }, { side: -1, x: 13, z0: 320, z1: 336, seed: 551 }, { side: -1, x: 10.5, z0: 336, z1: 380, seed: 561, shop: 0.9 },
    { side: 1, x: 10.5, z0: 280, z1: 300, seed: 571, shop: 0.9 }, { side: 1, x: 12.5, z0: 300, z1: 318, seed: 581 }, { side: 1, x: 10.5, z0: 318, z1: 380, seed: 591, shop: 0.9 },
    { side: -1, x: 18.5, z0: 380, z1: 446, seed: 601, h: [8, 5] }, { side: 1, x: 18.5, z0: 380, z1: 446, seed: 631, h: [8, 5] },
  ],
  structures: [
    // murets de jardinets, en ruine (trous)
    ...[[-1, 18, 34], [1, 30, 48], [-1, 74, 100], [1, 56, 70], [-1, 320, 336], [1, 300, 318]].flatMap(([s, z0, z1], j) => [...Array(Math.floor((z1 - z0) / 2.2))].flatMap((_, i) => {
      if (hash2(i, j + 90) < 0.3) return [];
      const z = z0 + 1.1 + i * 2.2, x = s * (z > 280 ? 10.25 : 8.75);
      return [{ k: 'box', x, y: ground(x, z) + 0.35, z, sx: 0.3, sy: 0.7 - hash2(i, j) * 0.3, sz: 2.1, color: 0x9a9283, collide: true, mat: 1 }];
    })),
    // fond du départ et fonds de la rue transversale
    { k: 'collider', x: 0, y: 1.5, z: -10.6, hx: 9, hy: 1.5, hz: 0.4 }, { k: 'collider', x: -14.6, y: 1.5, z: 52, hx: 0.4, hy: 1.5, hz: 4 }, { k: 'collider', x: 14.6, y: 1.5, z: 52, hx: 0.4, hy: 1.5, hz: 4 },
    // escalier monumental du barrage à la halle : deux volées, palier, murs de terrasse en pierre, garde-corps
    { k: 'stairsZ', x0: -STAIR_X, x1: STAIR_X, z0: STAIR[0], z1: STAIR[3] },
    ...[-1, 1].flatMap((s) => [
      { k: 'box', x: s * (STAIR_X + 5.25), y: ground(s * 12, 179) + RISE / 2, z: 179.8, sx: 10.5, sy: RISE + 1, sz: 0.5, color: 0xa99f8d, collide: true, mat: 7 },
      { k: 'box', x: s * (STAIR_X + 0.25), y: ground(s * 12, 188) + 0.6, z: 188, sx: 0.5, sy: 1.2, sz: 16.4, color: 0xa99f8d, collide: true, mat: 7 },
      { k: 'box', x: s * (STAIR_X + 5.25), y: HALL + 1.0 + 0.45, z: 179.8, sx: 10.5, sy: 0.9, sz: 0.25, color: 0x8f877a, collide: true, mat: 7 },
    ]),
    // halle : piliers en fonte, charpente et toit de tôle (ombre sur le marché)
    ...[-9, -3, 3, 9].flatMap((x) => [198, 208, 218, 228, 238, 248, 254].map((z) => ({ k: 'box', x, y: ground(x, z) + 3.1, z, sx: 0.36, sy: 6.4, sz: 0.36, color: 0x3b4240, collide: true, mat: 4 }))),
    ...[...Array(36)].flatMap((_, i) => { const cx = -8.25 + (i % 4) * 5.5, cz = 198 + Math.floor(i / 4) * 6.2 + 3; return hash2(i, 77) < 0.28 ? [] : [{ k: 'shadowRoof', x: cx, y: HALL + 7.4, z: cz, sx: 5.5, sz: 6 }]; }), // toit troué : ombre du marché, taches de soleil où les plaques manquent, transparent pour la caméra
    ...[-9, -3, 3, 9].map((x) => ({ k: 'box', x, y: HALL + 6.5, z: 226, sx: 0.12, sy: 0.14, sz: 58, color: 0x59605c, mat: 4 })), // pannes fines (la caméra passe au travers)
    // grille entre la place et l'avenue : murs de part et d'autre
    { k: 'box', x: -6.8, y: GATE + 1.4, z: 279.5, sx: 7.4, sy: 2.8, sz: 0.4, color: 0x8b877e, collide: true, mat: 1 }, { k: 'box', x: 6.8, y: GATE + 1.4, z: 279.5, sx: 7.4, sy: 2.8, sz: 0.4, color: 0x8b877e, collide: true, mat: 1 },
    { k: 'box', x: -15.2, y: GATE + 1.4, z: 279.5, sx: 9.6, sy: 2.8, sz: 0.4, color: 0x8b877e, collide: true, mat: 1 }, { k: 'box', x: 15.2, y: GATE + 1.4, z: 279.5, sx: 9.6, sy: 2.8, sz: 0.4, color: 0x8b877e, collide: true, mat: 1 },
    // gare : façade de pierre et de brique au fond du parvis, verrière
    { k: 'box', x: 0, y: STATION + 6, z: 450, sx: 38, sy: 12, sz: 8, color: 0xb4a48e, collide: true, mat: 7 },
    { k: 'box', x: 0, y: STATION + 12.6, z: 448, sx: 16, sy: 1.6, sz: 4, color: 0x9a8f80, mat: 7 },
    ...[-12, -6, 0, 6, 12].map((x) => ({ k: 'box', x, y: STATION + 2.4, z: 445.95, sx: 3.2, sy: 4.4, sz: 0.1, color: 0x2a2f32, mat: 5 })),
    { k: 'collider', x: 0, y: STATION + 1.5, z: 446.5, hx: 19, hy: 1.5, hz: 0.5 },
    { k: 'flare', x: 0, y: ground(0, 438), z: 438 },
  ],
  scenery: SCENERY,
  decor: [...TREES, ...LAMPS],
  covers: [
    { type: 'car', model: 'car6', x: 2.6, z: 24, yaw: 0.7 }, { type: 'sandbags', x: -2.4, z: 44, len: 4, yaw: 0.1 }, { type: 'crate', x: 3, z: 64, stack: 2, dx: 1.05, yaw: -0.2 },
    { type: 'concrete', x: -2, z: 80, yaw: 0.3 },
    { type: 'sandbags', x: -8, z: 118, len: 5, yaw: 0 }, { type: 'sandbags', x: 8, z: 118.4, len: 5, yaw: 0 }, { type: 'concrete', x: 0, z: 128, yaw: 0.1 },
    { type: 'sandbags', x: -5, z: 152, len: 4, yaw: -0.2 }, { type: 'sandbags', x: 5.5, z: 156, len: 4, yaw: 0.2 }, { type: 'car', model: 'police', x: 0.5, z: 168, yaw: 1.1 },
    { type: 'crate', x: -6, z: 192, stack: 2, dx: 1.05, yaw: 0.4 }, { type: 'concrete', x: 6, z: 196, yaw: -0.3 },
    { type: 'sandbags', x: 0, z: 262, len: 5, yaw: 0 }, { type: 'concrete', x: -12, z: 266, yaw: 0.2 }, { type: 'concrete', x: 12, z: 266, yaw: -0.2 },
    { type: 'car', model: 'car2', x: 2.5, z: 312, yaw: -0.4 }, { type: 'sandbags', x: -2.5, z: 336, len: 4, yaw: 0.1 }, { type: 'crate', x: 2.8, z: 360, stack: 2, dx: 1.05, yaw: 0.2 },
    { type: 'sandbags', x: -3, z: 396, len: 5, yaw: 0 }, { type: 'sandbags', x: 3.5, z: 397, len: 5, yaw: 0 }, { type: 'concrete', x: -9, z: 414, yaw: 0.3 }, { type: 'concrete', x: 9, z: 414, yaw: -0.3 },
  ],
  barrels: [[4.5, 52], [-11, 120], [11, 144], [-7, 210], [7, 236], [0, 272], [-4.5, 330], [-11, 400], [11, 426]],
  doors: { gate: { kit: 'slidingGate', x: 0, z: 279.5, y: GATE, hx: 3.1, hz: 0.3, h: 2.6, slide: [-6.2, 0] } },
  bench: { x: 0, z: 232 } /* v0.34.0 : dans la halle (toit, étals, ombres), demande d'Alec */, // banc de horde : le parvis, prairies et façades (pire cas de rendu)
  grass: { count: 190, seed: 31, dry: 0.35, open: 0.5 },
  // v0.33.0 (équilibrage, « 0 munition pour 120 zombies ») : fusil d'assaut avant le barrage, lance-roquettes à l'entrée de la halle,
  // 2 roquettes plus loin (avenue, parvis), 9 chargeurs de fusil, 2 boîtes de balles de plus ; et le filet de sécurité de Game._ammoAssist.
  pickups: [['shotgun', 1.6, 4], ['rifle', 3.5, 66], ['rammo', -9.5, 100], ['rammo', 10, 150], ['rpg', -3, 204], ['rammo', 6, 216], ['rammo', -10, 240],
    ['rammo', 10, 284], ['rocket', -4, 330], ['rammo', 5, 352], ['rammo', -9, 382], ['rocket', 6, 394], ['rammo', -4, 416], ['rammo', 9, 432], ['ammo', 6, 110], ['ammo', -6, 340],
    ['lure', -6.4, 96], ['lure', 8, 290], ['lure', -5, 236],
    ['m_hache', 5, 20], ['t_brique', -5, 44], ['t_bonbonne', -4, 112], ['m_batte', 6, 150], ['t_extincteur', 6, 200], ['t_bouteille', -6, 250], ['m_barre', 4, 296], ['t_parpaing', -5, 330], ['t_pot', 3, 400], ['ammo', -6.4, 12], ['shells', 6.4, 30], ['ammo', -6.4, 58], ['med', 6.4, 84],
    ['ammo', -12, 126], ['shells', 12, 131], ['med', -10.6, 134.5], ['ammo', 9, 162], ['shells', -9, 176],
    ['ammo', -8, 200], ['shells', 8, 214], ['med', 0, 230], ['ammo', -8, 244], ['shells', 8, 250], ['ammo', 0, 266], ['med', -15, 270],
    ['ammo', 7.5, 296], ['shells', -7.5, 318], ['med', 7.5, 342], ['ammo', -7.5, 364],
    ['ammo', -11, 398], ['shells', 11, 400], ['med', 0, 412], ['ammo', -13.5, 421], ['shells', 13, 424]],
  emitters: [{ fx: 'flareSmoke', rate: 22, at: [0, ground(0, 438) + 0.35, 438] }],
  script: [
    { id: 'intro', when: { start: true }, do: [{ objective: 'Traverse la ville jusqu\'à la gare : l\'évacuation part du parvis.' }] },
    ...encounter({
      id: 'E1', triggerZ: 26, label: 'Ils dormaient dans la rue',
      idle: [['walker', -2, 36], ['walker', 3, 40, 1], ['walker', -6, 46], ['walker', 1, 58], ['walker', 6.5, 66, 1], ['walker', -3, 74], ['screamer', 2, 62, 1]],
      spawn: [['walker', -12, 51], ['walker', -10, 53, 1], ['walker', 12, 50], ['walker', 11, 54], ['walker', 0, 84], ['walker', 2, 88, 1], ['walker', -2, 90], ['walker', 4, 94], ['walker', -4, 96, 1], ['walker', 1, 98], ['walker', -12.5, 54.5], ['walker', 12.6, 52.5, 1]],
    }),
    ...encounter({
      id: 'E2', triggerZ: 104, label: 'Le barrage est tombé', objective: 'Élimine tout le monde au barrage : la grille de la halle ne s\'ouvrira qu\'après. Restants : {n}',
      raiders: [['raider', -9, 124], ['raider', 9.5, 124.5], ['raider', 0, 143], ['raider', -3, 162]],
      spawn: [...[...Array(18)].map((_, i) => ['walker', -12 + (i % 6) * 4.8, 150 + Math.floor(i / 6) * 9, i % 3 === 0 ? 1 : 0]), ['bloater', -6, 160], ['bloater', 6, 168, 1]],
      wave2: { delay: 16, toast: 'Ils remontent la rue derrière toi', list: [...Array(14)].map((_, i) => ['walker', -4 + (i % 5) * 2, 72 + Math.floor(i / 5) * 4, i % 2]) },
    }),
    { id: 'E2.done', when: { all: [{ after: 'E2.wave2' }, { cleared: 'E2' }] }, do: [{ banner: 'Le barrage est à toi' }, { objective: 'Passe la halle du marché : la grille vers l\'avenue s\'ouvrira.' }] },
    // Zone 3 : la halle n'est pas vide (v0.31.0) : des dormants entre les étals, réveillés à l'approche ou quand la grille se bloque
    { id: 'H.setup', when: { start: true }, do: [{ group: 'E3', dormant: true, spawn: [
      ['walker', -6, 202], ['walker', 2.2, 206, 1], ['walker', 6.3, 211], ['walker', -2, 215, 1], ['walker', -11.5, 219], ['walker', 12, 223, 1], ['screamer', 0, 226],
      ['walker', -6.2, 230], ['walker', 6, 236, 1], ['armored', -2.5, 240], ['walker', 11, 244], ['walker', -12, 248, 1], ['walker', 2.4, 252], ['walker', -6, 258, 1], ['walker', 7, 262]] }] },
    // la grille vers l'avenue est fermée, il faut tenir pendant qu'elle s'ouvre ; les vagues arrivent autour du héros, hors champ
    { id: 'E3', when: { all: [{ after: 'E2.done' }, { zone: { z: [214, Infinity] } }] }, do: [
      { banner: 'La grille est bloquée : tiens la halle' }, { sfx: 'groan' }, { openDoor: 'gate', time: 40, countdown: 'Ouverture de la grille : {s} s' },
      { group: 'E3', spawn: [...[...Array(16)].map((_, i) => ['walker', (i % 2 ? 1 : -1) * (16 + (i % 3)), 190 + Math.floor(i / 2) * 9, i % 3 === 0 ? 1 : 0]), ['leaper', -14, 214], ['leaper', 14, 232, 1]] }, { engage: 'E3' }] },
    { id: 'E3.w1', when: { doorElapsed: ['gate', 8] }, do: [{ group: 'E3', ambush: { n: 20, r: [12, 22] } }, { toast: 'Une horde monte du barrage' }] },
    { id: 'E3.w2', when: { doorElapsed: ['gate', 19] }, do: [{ group: 'E3', ambush: { n: 22, kinds: ['walker', 'walker', 'walker', 'armored', 'walker', 'walker', 'walker', 'walker', 'leaper', 'walker', 'walker'], r: [13, 24] } }, { toast: 'Ils sortent des immeubles' }] },
    { id: 'E3.w3', when: { doorElapsed: ['gate', 30] }, do: [{ group: 'E3', ambush: { n: 12, kinds: ['walker', 'walker', 'bloater', 'walker'], r: [12, 20] } }, { toast: 'Encore eux, tiens bon' }] },
    { id: 'E3.open', when: { doorOpen: 'gate' }, do: [{ banner: 'La grille est ouverte' }, { objective: 'Remonte l\'avenue jusqu\'à la gare.' }] },
    ...encounter({
      id: 'E4', triggerZ: 300, label: 'L\'avenue n\'est pas vide',
      idle: [['walker', -3, 318], ['walker', 2, 324, 1], ['walker', -6, 330], ['walker', 6, 338], ['walker', 0, 346, 1], ['walker', -4, 352], ['walker', 4.5, 360], ['walker', -1, 368, 1], ['screamer', 3, 340], ['armored', -2, 344], ['armored', 4, 356], ['brute', 0, 334]],
      raiders: [['raider', 2.5, 362.5], ['raider', -3, 338]],
      spawn: [...Array(18)].map((_, i) => ['walker', -5 + (i % 6) * 2, 372 + Math.floor(i / 6) * 3, i % 2]),
      wave2: { delay: 14, toast: 'Encore eux, derrière la grille', list: [...Array(12)].map((_, i) => ['walker', -4 + (i % 4) * 2.6, 268 + Math.floor(i / 4) * 3, i % 2]) },
    }),
    // finale : le parvis, la horde entière, puis l'évacuation
    { id: 'F', when: { all: [{ after: 'E3.open' }, { zone: { z: [392, Infinity] } }] }, do: [
      { banner: 'Le parvis grouille : tiens jusqu\'à l\'évacuation' }, { sfx: 'groan' },
      { group: 'F', spawn: [...[...Array(26)].map((_, i) => [i % 9 === 4 ? 'armored' : 'walker', -16 + (i % 13) * 2.6, 426 + Math.floor(i / 13) * 4, i % 3 === 0 ? 1 : 0]), ['brute', 0, 440], ['leaper', -12, 418], ['leaper', 12, 420, 1], ['bloater', 0, 432]] }, { engage: 'F' }, { objective: 'Élimine la horde du parvis : l\'évacuation attend que la place soit nette. Restants : {n}', track: 'F' }] },
    { id: 'F.w1', when: { after: 'F', delay: 12 }, do: [{ group: 'F', spawn: [...Array(26)].map((_, i) => ['walker', -5 + (i % 6) * 2, 360 + Math.floor(i / 6) * 3, i % 2]) }, { toast: 'Ils remontent l\'avenue' }] },
    { id: 'F.w2', when: { after: 'F', delay: 24 }, do: [{ group: 'F', spawn: [...Array(20)].map((_, i) => ['walker', (i % 2 ? 1 : -1) * 16.5, 384 + Math.floor(i / 2) * 5, i % 3 === 2 ? 1 : 0]) }, { toast: 'Par les côtés' }] },
    { id: 'clear', when: { all: [{ after: 'F.w2' }, { cleared: 'F' }] }, do: [{ banner: 'Le parvis est dégagé' }, { objective: 'Rejoins le fumigène rouge devant la gare.' }] },
    { id: 'extract', when: { all: [{ after: 'clear' }, { zone: { z: [434, Infinity] } }] }, do: [{ win: true }] },
  ],
};
