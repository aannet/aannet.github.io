// Niveau 2 « Les Halles, de nuit » (maquette) : uniquement des données.
// Une rue droite qui descend doucement vers une place, des pillards retranchés au-delà, extraction au fumigène.
import { smooth, vnoise } from '../noise.js';
import { encounter } from '../director.js';

const ground = (x, z) => {
  const ax = Math.abs(x);
  let h = -1.2 * smooth((z - 10) / 30);                                  // la rue descend vers la place
  if (ax > 14) h += smooth((ax - 14) / 6) * (1.5 + vnoise(x * 0.1, z * 0.1) * 3); // talus derrière les façades
  if (z < -8) h += smooth((-8 - z) / 4) * 2;                              // fond du cul-de-sac
  return h;
};
const SIDEWALKS = [];
for (const s of [-1, 1]) {
  const r = (a, b, z0, z1) => SIDEWALKS.push({ x0: Math.min(s * a, s * b), x1: Math.max(s * a, s * b), z0, z1 });
  r(5, 8.5, -12, 40); r(5, 8.5, 52, 92);
}
const onWalk = (x, z) => SIDEWALKS.some((r) => x >= r.x0 && x < r.x1 && z >= r.z0 && z < r.z1);

export default {
  id: 'l2', name: 'Les Halles, de nuit', desc: 'Une traversée de nuit, entre les étals et un barrage de pillards.', endText: 'Tu as traversé les Halles',
  start: { x: 0, z: -6, yaw: 0 },
  ambiance: {
    bg: 0x0b1020, fog: [0x0b1020, 12, 46], hemi: [0x40507a, 0x121016, 0.6],
    sun: { color: 0xa8bcff, intensity: 1.1, offset: [-6, 18, 6], shadow: 0.85 }, exposure: 1.2,
    night: { lamp: [1, 0.78, 0.48], poolRadius: 5, poolStrength: 0.9, halo: 2.6, heroLight: { intensity: 7, distance: 9, color: 0xffd9a8 } },
  },
  terrain: {
    x0: -24, x1: 24, z0: -12, z1: 92, res: 0.5, curb: 0.15, ground, sidewalk: onWalk, sidewalks: SIDEWALKS, autoContact: true,
    paintMaterials: (x, P) => {
      const rect = (x0, x1, z0, z1, c) => { x.fillStyle = c; x.fillRect(P.x(x0), P.z(z0), P.s(x1 - x0), P.s(z1 - z0)); };
      rect(-24, 24, -12, 92, '#0000ff'); rect(-5, 5, -12, 92, '#ff0000'); rect(-12, 12, 40, 52, '#00ff00'); // herbe, chaussée, place
      for (const r of SIDEWALKS) rect(r.x0, r.x1, r.z0, r.z1, '#00ff00');
    },
    paintMarks: (x, P) => {
      const line = (x0, z0, x1, z1, w, c) => { x.strokeStyle = c; x.lineWidth = P.s(w); x.beginPath(); x.moveTo(P.x(x0), P.z(z0)); x.lineTo(P.x(x1), P.z(z1)); x.stroke(); };
      for (let z = -10; z < 38; z += 6) line(0, z, 0, z + 3, 0.14, 'rgba(226,222,208,.7)');
      for (let xx = -4.4; xx <= 4.4; xx += 1) line(xx, 37.4, xx, 39.2, 0.5, 'rgba(226,222,208,.7)');
    },
  },
  nav: { bounds: [-13, 13, -12, 92], walkable: [[-8.5, -10, 8.5, 90], [-12, 40, 12, 52]] },
  streetRows: [
    { side: -1, x: 9, z0: -12, z1: 40, seed: 101 }, { side: 1, x: 9, z0: -12, z1: 40, seed: 131 },
    { side: -1, x: 13, z0: 52, z1: 92, seed: 161, h: [9, 8] }, { side: 1, x: 13, z0: 52, z1: 92, seed: 191, h: [9, 8] },
  ],
  runs: [[['plk_closed', 'plk_full'], -8.5, -9.5, 8.5, -9.5, { seg: 3.05, broken: 'plk_slanted', brokenP: 0.3, seed: 7 }]],
  wrecks: [{ model: 'car3', x: -3.6, z: 6, yaw: -1.4, sink: 0.08, roll: 0.04 }, { model: 'taxi', x: 9.5, z: 46, yaw: 0.5 }, { model: 'car5', x: -9.8, z: 49.5, yaw: -0.4, sink: 0.1 }],
  decor: [
    ...[-6, 6, 18, 30, 58, 70, 82].flatMap((z, i) => [{ k: 'lamp', x: -6.9, z, dir: 1, walk: true }, { k: 'lamp', x: 6.9, z: z + 6, dir: -1, walk: true, seed: i }]),
    { k: 'dumpster', x: -7.4, z: 14, yaw: Math.PI / 2, walk: true, low: 1 }, { k: 'trashBags', x: -7.2, z: 16.6, seed: 2, walk: true },
    { k: 'dumpster', x: 7.4, z: 62, yaw: Math.PI / 2, color: 0x5a4636, walk: true, low: 1 },
    { k: 'trafficLight', x: 6.8, z: 37, dir: -1, walk: true }, { k: 'bench', x: -10, z: 44, yaw: 0 }, { k: 'bench', x: 10, z: 48, yaw: Math.PI },
    ...[[-8, 42], [8, 50], [-4, 51], [4, 41]].map(([x, z], i) => ({ k: 'tree', x, z, scale: 0.9, seed: i * 7, clear: 1.6 })),
    { k: 'barricade', x: 3.5, z: 73, yaw: 0.2 }, { k: 'hydrant', x: 6, z: 24, walk: true },
  ],
  covers: [
    { type: 'car', model: 'car6', x: 2.8, z: 10, yaw: 0.9 },
    { type: 'sandbags', x: -2.5, z: 20, len: 4, yaw: -0.2 }, { type: 'crate', x: 3.5, z: 27, stack: 2, dx: 1.05, yaw: 0.3 },
    { type: 'concrete', x: -6.5, z: 44.5, yaw: 0.4 }, { type: 'car', model: 'police', x: 1.5, z: 47, yaw: -0.5 }, { type: 'concrete', x: 6.8, z: 51, yaw: -0.3 },
    { type: 'sandbags', x: -3, z: 63.5, len: 5, yaw: 0.05 }, { type: 'sandbags', x: 3.2, z: 64, len: 4, yaw: -0.1 }, { type: 'car', model: 'car2', x: -1, z: 57, yaw: 1.3 },
  ],
  barrels: [[4.6, 18], [-1.2, 45.5], [0.2, 65.4], [-5.5, 61]],
  props: [['cone', 1, 4], ['cone', 1.6, 4.5], ['bin', -6, 22], ['box', 2, 34], ['tire', -2, 52], ['box', 5, 56], ['bin', -6.2, 75]],
  grass: { count: 60, seed: 21, dry: 0.3, open: 0.4 },
  pickups: [['shotgun', 1.5, -2], ['ammo', -6.5, 9], ['shells', 6.4, 31], ['med', -9.5, 46], ['ammo', 10.6, 43], ['shells', -6.4, 68], ['ammo', 6.4, 78], ['lure', 6.4, 40],
    ['m_planche', -5.5, 5.5], ['t_pot', 5, 20], ['t_bouteille', -10, 46], ['m_hache', 10, 50], ['t_bonbonne', -5, 62], ['t_brique', 4, 72]],
  fires: [[-10.5, 41], [10.5, 51]],
  emitters: [{ fx: 'flareSmoke', rate: 22, at: [0, -1.2 + 0.35, 86] }],
  script: [
    { id: 'intro', when: { start: true }, do: [{ objective: 'Descends vers les Halles et rejoins le fumigène rouge.' }] },
    ...encounter({
      id: 'E1', triggerZ: 12, label: 'Ça grouille sur la place',
      idle: [['walker', -2, 26], ['walker', 3, 30, 1], ['walker', -4, 34], ['screamer', 0.5, 38, 1], ['armored', 2.5, 33], ['bloater', -6, 40]],
      spawn: [['walker', -9, 44], ['walker', -6, 48, 1], ['walker', 0, 50], ['walker', 6, 44], ['walker', 9, 49, 1], ['walker', 3, 52], ['walker', -2, 53, 1], ['walker', 7, 53]],
    }),
    ...encounter({
      id: 'E2', triggerZ: 47, label: 'Barrage de pillards', objective: 'Élimine le barrage pour libérer la voie. Restants : {n}',
      raiders: [['raider', -3, 65.2], ['raider', 3.2, 65.7], ['raider', 7, 72]],
      spawn: [['leaper', -3, 82], ['walker', -5, 76], ['walker', 0, 78, 1], ['walker', 5, 77], ['walker', -2, 80], ['leaper', 4, 84, 1]],
      wave2: { delay: 12, toast: 'Ils arrivent dans ton dos', list: [['walker', -3, 22], ['walker', 0, 20, 1], ['walker', 3, 23], ['walker', -1, 18]] },
    }),
    { id: 'clear', when: { all: [{ after: 'E2.wave2' }, { cleared: 'E2' }] }, do: [{ banner: 'La voie est libre' }, { objective: 'Rejoins le fumigène rouge au bout de la rue.' }] },
    { id: 'extract', when: { all: [{ after: 'clear' }, { zone: { z: [84, Infinity] } }] }, do: [{ win: true }] },
  ],
};
