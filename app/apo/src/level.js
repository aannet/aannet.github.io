import * as THREE from 'three';
import { decorMaterial } from './proctex.js';
import { shotgunParts } from './assets.js';
import { G } from './config.js';
import { Terrain, vnoise, smooth, hash2 } from './terrain.js';
import { Builder, tree, deadTree, bush, lamp, trafficLight, hydrant, bench, dumpster, trashBags, barricade, tires, building } from './kit.js';

// ================================================================== Niveau 1 « La côte Marceau »
// Une rue qui monte, un carrefour sur le plateau, une rampe qui plonge vers un parking en contrebas,
// une sortie au fond du parking. Jour gris. Axe de progression : +Z.
const TOP = 5, PIT = 0.5;
const streetBase = (z) => TOP * smooth((z - 16) / 24);
const inRect = (x, z, r) => x >= r[0] && x < r[1] && z >= r[2] && z < r[3];
const DOCK = [-12.5, -4, 93, 100]; // quai de chargement surélevé dans le parking
const STAIRS = [-4, -2.2, 97, 99.4]; // escalier côté est du quai (flanc des pillards)
export const FINALE = { gateTime: 25, van: [1.4, 119.8], flare: [-0.6, 117.6] };
function pitHeight(x, z) {
  if (z >= 58 && z < 67 && Math.abs(x) < 5.5) return TOP - (TOP - PIT) * smooth((z - 58) / 9);
  if (z >= 67 && z < 100 && Math.abs(x) < 12.5) {
    if (inRect(x, z, STAIRS)) return PIT + 1.1 * (STAIRS[1] - x) / (STAIRS[1] - STAIRS[0]); // escalier de flanc du quai
    return inRect(x, z, DOCK) ? PIT + 1.1 : PIT;
  }
  if (z >= 100 && z < 114 && Math.abs(x) < 3.5) return z < 103 ? PIT : PIT + (TOP - PIT) * smooth((z - 103) / 11); // rampe de sortie vers la rue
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
const FACADE = 11.5; // façades de la côte, reculées : jardinets de 1,7 m derrière clôtures et murets
// épaves garées le long de la côte : x, z, modèle, écart de cap, enfoncement
const COAST_WRECKS = [[-3.8, 19, 'car3', 0.18, 0.1], [3.9, 23.6, 'car6', -0.12, 0], [-3.5, 31.2, 'car5', 0.32, 0.08], [3.7, 37.2, 'car2', -0.25, 0.1]];
const OTHER_WRECKS = [[-13.6, 48.4, -0.6], [13.6, 48.4, 0.6], [-2.4, -7.2, 0.35], [3.4, -8, -0.5]]; // x, z, cap
// mobilier posé dans les bandes enherbées : la végétation garde ses distances
const FURNITURE = [[-9.0, 5], [9.0, 34.5], [-8.7, 7.5], [8.7, 32], [-6.6, 12], [6.6, 27], [-7.6, 3.2], [8.4, 11.2], [7.8, 26]];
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
  start: { x: 0.8, z: -4.5 },
  exitZ: 117,
  ambiance: {
    // jour gris contrasté : ambiance faible et légèrement froide, soleil voilé chaud et plus bas (ombres longues et denses)
    bg: 0xaab0b2, fog: [0xaab0b2, 26, 70], hemi: [0xd6dee6, 0x4a463c, 0.85],
    sun: { color: 0xfff0dc, intensity: 2.8, offset: [-9, 16, -8], shadow: 1.0 }, exposure: 1.0, fires: false,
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
      rect(-5.5, 5.5, 58, 67, '#ff0000'); rect(-12.5, 12.5, 67, 100, '#ff0000'); rect(-3.5, 3.5, 100, 114, '#ff0000'); rect(-7, 7, 114, 124, '#ff0000');
      rect(STAIRS[0], STAIRS[1], STAIRS[2], STAIRS[3], '#00ff00');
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
      for (let z = 105; z < 113; z += 1.6) for (const s of [-1, 1]) line(s * 0.8, z, s * 1.8, z + 0.8, 0.16, yellow); // chevrons de la rampe de sortie
      for (let z = 115; z < 124; z += 4) line(0, z, 0, z + 2, 0.14, paint);
      // taches, plaques d'égout, papiers, feuilles, sang séché
      for (let i = 0; i < 70; i++) { const xx = (hash2(i, 1) - 0.5) * 10, zz = -14 + hash2(1, i) * 112; x.fillStyle = 'rgba(25,24,22,.22)'; x.beginPath(); x.ellipse(P.x(xx), P.z(zz), P.s(0.3 + hash2(i, 2)), P.s(0.2 + hash2(2, i) * 0.6), hash2(i, 3) * 3, 0, 7); x.fill(); }
      for (const [xx, zz] of [[1.8, 8], [-2, 30], [2.2, 51], [-6, 80], [6, 72]]) { x.fillStyle = 'rgba(35,35,36,.85)'; x.beginPath(); x.arc(P.x(xx), P.z(zz), P.s(0.4), 0, 7); x.fill(); x.strokeStyle = 'rgba(90,90,90,.6)'; x.lineWidth = 1; x.stroke(); }
      for (let c = 0; c < 16; c++) { // détritus groupés (papiers, carton, feuilles), discrets
        const cx = (hash2(c, 7) - 0.5) * 16, cz = -10 + hash2(7, c) * 108;
        for (let i = 0; i < 14; i++) {
          const px = cx + (hash2(c, i) - 0.5) * 3, pz = cz + (hash2(i, c) - 0.5) * 2.4, k = hash2(c + i, 5);
          x.fillStyle = k < 0.35 ? 'rgba(200,196,184,.5)' : k < 0.75 ? 'rgba(112,90,56,.6)' : 'rgba(86,92,54,.55)';
          x.fillRect(P.x(px), P.z(pz), P.s(0.12 + k * 0.12), P.s(0.08 + k * 0.1));
        }
      }
      for (const [xx, zz, r] of [[2.5, 50, 1.2], [-1, 31, 0.9], [-3, 74, 1.4], [5, 88, 1]]) { x.fillStyle = 'rgba(70,14,12,.45)'; x.beginPath(); x.ellipse(P.x(xx), P.z(zz), P.s(r), P.s(r * 0.6), 0.4, 0, 7); x.fill(); }
      // crasse le long des bordures et des pieds de mur (dégradé vers le mur)
      const grime = (x0, z0, x1, z1, w, a = 0.3) => {
        const g = x.createLinearGradient(P.x(x0), P.z(z0), P.x(x1), P.z(z1));
        g.addColorStop(0, `rgba(30,27,22,${a})`); g.addColorStop(1, 'rgba(30,27,22,0)');
        x.fillStyle = g; x.fillRect(Math.min(P.x(x0), P.x(x1)), Math.min(P.z(z0), P.z(z1)), Math.abs(P.x(x1) - P.x(x0)) || P.s(w), Math.abs(P.z(z1) - P.z(z0)) || P.s(w));
      };
      for (const s of [-1, 1]) {
        for (const [za, zb] of [[-16, 43], [56.5, 58]]) grime(s * 5, za, s * 4.55, zb, 0, 0.32);      // caniveaux de la côte
        grime(s * 12, 67, s * 11.4, 100, 0, 0.38); grime(s * 5, 58, s * 4.6, 67, 0, 0.35);          // pieds des murs de la fosse
        grime(s * 3, 100, s * 2.6, 114, 0, 0.35);
      }
      const hgrime = (x0, x1, zw, zf, a) => { const g = x.createLinearGradient(0, P.z(zw), 0, P.z(zf)); g.addColorStop(0, `rgba(30,27,22,${a})`); g.addColorStop(1, 'rgba(30,27,22,0)'); x.fillStyle = g; x.fillRect(P.x(x0), Math.min(P.z(zw), P.z(zf)), P.s(x1 - x0), P.s(Math.abs(zf - zw))); };
      hgrime(-12, -5.5, 67.1, 67.8, 0.38); hgrime(5.5, 12, 67.1, 67.8, 0.38);              // mur nord de la fosse
      hgrime(-4, -3, 99.5, 98.8, 0.38); hgrime(3, 12, 99.5, 98.8, 0.38);                  // mur sud
      hgrime(-12.5, -4, 92.5, 91.8, 0.4);                                                  // face du quai
      // ombres de contact : ellipse douce sous chaque voiture, couvert, benne (tient lieu d'ombre en qualité économie)
      const contact = (cx, cz, yaw, hl, hw, a = 0.5) => {
        x.save(); x.translate(P.x(cx), P.z(cz)); x.rotate(-yaw); x.scale(P.s(hl), P.s(hw));
        const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, `rgba(12,11,10,${a})`); g.addColorStop(0.55, `rgba(12,11,10,${a * 0.8})`); g.addColorStop(1, 'rgba(12,11,10,0)');
        x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore();
      };
      for (const c of LEVEL.covers) {
        const yaw = c.yaw ?? 0;
        if (c.type === 'car') contact(c.x, c.z, yaw, 2.9, 1.35, 0.68);
        else if (c.type === 'sandbags') contact(c.x, c.z, yaw, (c.len || 5) * 0.31 + 0.5, 0.65, 0.45);
        else if (c.type === 'concrete') contact(c.x, c.z, yaw, 1.6, 0.7, 0.45);
        else if (c.type === 'crate') contact(c.x + (c.dx || 0) * 0.5 * Math.cos(yaw), c.z - (c.dx || 0) * 0.5 * Math.sin(yaw), yaw, 1.4, 0.85, 0.42);
      }
      for (const [xx, zz, , off] of COAST_WRECKS) contact(xx, zz, -Math.PI / 2 + off, 2.9, 1.35, 0.68);
      for (const [xx, zz, yaw] of OTHER_WRECKS) contact(xx, zz, yaw, 2.9, 1.35, 0.68);
      for (const [xx, zz] of [[-9.0, 5], [9.0, 34.5], [-10.9, 98.5]]) contact(xx, zz, xx < 0 && zz > 90 ? 0 : Math.PI / 2, 1.3, 0.8, 0.45);
      for (const [xx, zz] of LEVEL.barrels) contact(xx, zz, 0, 0.55, 0.55, 0.4);
      // taches d'huile sous les places du parking
      for (const c of LEVEL.covers) if (c.type === 'car' && c.z > 66) { x.fillStyle = 'rgba(16,15,14,.35)'; x.beginPath(); x.ellipse(P.x(c.x + 0.4), P.z(c.z + 0.2), P.s(0.5), P.s(0.32), 0.3, 0, 7); x.fill(); }
    },
  },
  covers: [
    // départ
    { type: 'car', model: 'car2', x: -3.2, z: 9, yaw: 1.15 },
    { type: 'crate', x: 3.2, z: 13, stack: 2, dx: 1.05, yaw: 0.35 },
    // plateau / carrefour : accident en travers
    { type: 'car', model: 'police', x: -2.0, z: 49.6, yaw: 0.62 },
    { type: 'car', model: 'car5', x: 3.9, z: 47.4, yaw: -0.38 },
    { type: 'concrete', x: -8.4, z: 52.2, yaw: 0.5 },
    { type: 'sandbags', x: 7.6, z: 53.4, len: 4, yaw: -0.32 },
    // parking : voitures garées de travers, une percutée au milieu
    { type: 'car', model: 'car1', x: 9.3, z: 69.4, yaw: 0.14 },
    { type: 'car', model: 'car3', x: -9.3, z: 72.1, yaw: Math.PI - 0.12 },
    { type: 'car', model: 'car2', x: 9.0, z: 77.5, yaw: -0.28 },
    { type: 'car', model: 'car6', x: -8.7, z: 83.2, yaw: Math.PI + 0.32 },
    { type: 'car', model: 'taxi', x: 9.1, z: 88.6, yaw: 0.06 },
    { type: 'car', model: 'car4', x: -1.2, z: 85.8, yaw: 0.95 },
    { type: 'sandbags', x: 2.4, z: 73.4, len: 4, yaw: 0.42 },
    { type: 'concrete', x: -2.8, z: 78.8, yaw: -0.62 },
    { type: 'crate', x: 4.0, z: 82.6, stack: 2, dx: 1.05, yaw: 0.28 },
    { type: 'concrete', x: -5.4, z: 90.2, yaw: 0.3 },
    { type: 'car', model: 'car8', x: 6.6, z: 93.4, yaw: -0.14 },
    // quai des pillards
    { type: 'sandbags', x: -10, z: 93.6, len: 4, yaw: -0.06 },
    { type: 'sandbags', x: -6, z: 93.7, len: 4, yaw: 0.12 },
  ],
  barrels: [[5.6, 16], [0.8, 53.4], [-5.8, 46.2], [1.6, 87.6], [4.4, 90.9], [-7.6, 92.2], [-2, 70]],
  props: [
    ['box', -4, 4], ['bin', 6.2, 6], ['cone', 1.5, 11], ['cone', 2.2, 11.6], ['tire', -2, 20], ['box', 3, 26],
    ['bin', -6.4, 30], ['cone', 0.5, 36], ['box', 6.4, 40], ['tire', 1.5, 45], ['cone', -4, 51], ['cone', 5.2, 54.4],
    ['box', -1, 62], ['cone', 2.5, 64], ['box', 6, 71], ['bin', -11.6, 76], ['tire', 0.5, 76.5], ['box', -6, 86],
    ['cone', 1, 92], ['box', 11.4, 96], ['bin', -1.2, 98], ['box', 1.5, 106],
  ],
  pickups: [['shotgun', 1.8, 5.5], ['shells', -6.4, 31], ['shells', 3.6, 61.5], ['shells', -9.6, 80.5], ['shells', 9.8, 97], ['ammo', -6.2, 8], ['ammo', 6.3, 24], ['med', -6.3, 36], ['ammo', 6, 50], ['ammo', -11.5, 56.5], ['med', 11.3, 74.5], ['ammo', -11.2, 87.5], ['ammo', 2, 96]],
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
      id: 'E2', triggerZ: 70, label: 'Pillards sur le quai',
      raiders: [['raider', -10, 95.0], ['raider', -6, 95.0], ['raider', 10.2, 93.6]], // n°3 au flanc est du van, pas derrière (il tirait dedans)
      spawn: [['walker', 10.5, 97.5], ['walker', 8.6, 98.6, 1], ['walker', 11.2, 95.5], ['walker', 9.5, 99.2], ['walker', 1.5, 99], ['walker', -1.5, 99.4, 1]],
      wave2: { delay: 15, list: [['walker', -2, 55], ['walker', 2, 55.5, 1], ['walker', 0, 57], ['walker', -3, 57.5], ['walker', 3, 57, 1], ['walker', 1, 54.5]] },
    },
  ],
  gate: [0, 102, 3.1, 0.3, 2.6],
  finaleWaves: [
    { at: 0, list: [['walker', -2, 55], ['walker', 2, 55.5, 1], ['walker', 0, 57], ['walker', -3, 57.5, 1], ['walker', 3, 57], ['walker', 1, 54.5], ['walker', -1, 56, 1], ['walker', 2.5, 58]] },
    { at: 11, list: [['walker', -2.5, 56], ['walker', 1.5, 55, 1], ['walker', -0.5, 58], ['walker', 3, 56.5, 1], ['walker', -10.5, 97.5], ['walker', -8, 98.2, 1]] },
  ],
};

export function buildLevel(scene, phys, dest, terrain, psx) {
  psx.wrecks = []; // la bibliothèque PSX survit aux redémarrages, pas la liste des épaves
  const L = LEVEL, b = new Builder(), hAt = (x, z) => terrain.heightAt(x, z), gAt = (x, z) => terrain.groundAt(x, z);
  const root = new THREE.Group(); scene.add(root);
  // point bas du sol sous un objet de rayon r (aucun coin ne flotte), et registre d'occupation pour la végétation
  const low = (f, x, z, r) => Math.min(f(x - r, z - r), f(x + r, z - r), f(x - r, z + r), f(x + r, z + r), f(x, z)) - 0.04;
  const clear = (x, z, r) => FURNITURE.every(([fx, fz]) => Math.hypot(fx - x, fz - z) > r + 1.0);
  root.add(terrain.build(scene, phys));

  // ---- murs de soutènement du parking (avec parapet côté rue)
  const wall = (x0, x1, z0, z1) => {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, y0 = PIT - 0.6, y1 = TOP + 0.95;
    b.box(cx, (y0 + y1) / 2, cz, x1 - x0, y1 - y0, z1 - z0, 0x8b877e, { collide: true, mat: 1 });
    b.box(cx, y1 + 0.04, cz, x1 - x0 + 0.06, 0.08, z1 - z0 + 0.06, 0xa8a49a, { mat: 1 });
  };
  for (const s of [-1, 1]) {
    wall(s > 0 ? 5.0 : -5.6, s > 0 ? 5.6 : -5.0, 58, 67);
    wall(s > 0 ? 12.0 : -12.6, s > 0 ? 12.6 : -12.0, 66.5, 100.1);
    wall(s > 0 ? 5.0 : -12.6, s > 0 ? 12.6 : -5.0, 66.5, 67.1);
    wall(s > 0 ? 3.0 : -12.6, s > 0 ? 12.6 : -3.0, 99.5, 100.1);
    wall(s > 0 ? 3.0 : -3.6, s > 0 ? 3.6 : -3.0, 100, 114);
  }
  // quai de chargement : faces en béton, bande jaune et noire
  const dTop = PIT + 1.1;
  b.box((DOCK[0] + DOCK[1]) / 2, (PIT - 0.3 + dTop) / 2, 92.8, DOCK[1] - DOCK[0], dTop - PIT + 0.3, 0.6, 0x77736b, { collide: true, mat: 1 });
  b.box(-3.8, (PIT - 0.3 + dTop) / 2, 94.9, 0.6, dTop - PIT + 0.3, 4.2, 0x77736b, { collide: true, mat: 1 });
  b.box(-3.8, (PIT - 0.3 + dTop) / 2, 99.8, 0.6, dTop - PIT + 0.3, 0.8, 0x77736b, { collide: true, mat: 1 });
  // escalier de 3 marches vers le quai, nez de marche jaune
  for (let i = 0; i < 3; i++) {
    const x0 = STAIRS[0] + i * 0.6, top = PIT + 1.1 * (STAIRS[1] - (x0 + 0.3)) / 1.8 + 0.04;
    b.box(x0 + 0.3, (PIT - 0.1 + top) / 2, 98.2, 0.6, top - PIT + 0.1, 2.4, 0x86827a, { mat: 1 });
    b.box(x0 + 0.57, top + 0.005, 98.2, 0.06, 0.02, 2.4, 0xc9a22a);
  }
  for (let xx = DOCK[0] + 0.3; xx < DOCK[1]; xx += 0.6) b.box(xx, dTop - 0.06, 92.49, 0.3, 0.12, 0.02, 0xc9a22a);
  for (const xx of [-11, -8.5, -6]) b.box(xx, dTop - 0.45, 92.45, 0.5, 0.3, 0.1, 0x1c1c1c);
  // garde-corps au-dessus des murs du parking
  // ---- pièces PSX : pose le long d'un segment, en suivant la pente, avec trous, casse et petits écarts d'angle
  const put = (name, x, z, opts = {}) => { const c = psx.place(name, x, (opts.y ?? gAt(x, z)) - (opts.sink || 0), z, opts); if (c) b.colliders.push(c); };
  const run = (names, x0, z0, x1, z1, { seg, skip = 0, jitter = 0, post = null, y = null, broken = null, brokenP = 0, seed = 0, step = false } = {}) => {
    const L2 = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L2 / seg)), yaw = Math.atan2(-(z1 - z0), x1 - x0);
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n, ax = x0 + (x1 - x0) * t0, az = z0 + (z1 - z0) * t0, bx = x0 + (x1 - x0) * t1, bz = z0 + (z1 - z0) * t1;
      const mx = (ax + bx) / 2, mz = (az + bz) / 2, r = hash2(i + seed, seed * 3 + 1);
      if (post) put(post, ax, az, { y: y ?? gAt(ax, az), rotY: yaw });
      if (r < skip) continue;
      const ya = y ?? gAt(ax, az), yb = y ?? gAt(bx, bz), slope = Math.atan2(yb - ya, L2 / n);
      const name = broken && r < skip + brokenP ? broken : names[(i + seed) % names.length];
      // step : maçonnerie en redans horizontaux (base au point bas), sinon la pièce suit la pente
      put(name, mx, mz, step ? { y: Math.min(ya, yb) - 0.08, rotY: yaw + (hash2(seed, i) - 0.5) * jitter } : { y: (ya + yb) / 2, rotY: yaw + (hash2(seed, i) - 0.5) * jitter, tiltZ: slope });
    }
  };
  for (const s of [-1, 1]) {
    run(['metal_fence'], s * 12.3, 67.2, s * 12.3, 100, { seg: 2.7, y: TOP + 1.03, seed: 2 + s });
    run(['metal_fence_1'], s * 5.3, 58.3, s * 5.3, 66.8, { seg: 2.7, y: TOP + 1.03, seed: 4 + s });
  }

  // ---- bâtiments
  let seed = 3;
  for (const s of [-1, 1]) {
    // le long de la côte (jusqu'au carrefour)
    let z = -16;
    while (z < 42) {
      let w = Math.min(42 - z, 4 + hash2(seed, s) * 2.5); if (42 - z - w < 3) w = 42 - z;
      const ya = gAt(s * FACADE, z), yb = gAt(s * FACADE, z + w), y0 = Math.min(ya, yb) - 0.3;
      building(b, { x0: s > 0 ? FACADE : -FACADE - 7, x1: s > 0 ? FACADE + 7 : -FACADE, z0: z, z1: z + w, y0, h: 6.5 + hash2(s, seed) * 7, side: s, seed: seed++, shop: Math.abs(yb - ya) < 0.8 && hash2(seed, 5) > 0.35, escape: hash2(seed, 2) > 0.7 });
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
    run(['metal_fence', 'metal_fence_1'], s * 16.4, 44.6, s * 16.1, 55.4, { seg: 2.7, seed: 11 + s, jitter: 0.05 });
    b.colliders.push(psx.carStatic(root, s > 0 ? 'car1' : 'car4', s * 13.6, 0, 48.4, { rotY: s * 0.6, roll: 0.04, sink: 0.08, ground: gAt }));
    barricade(b, s * 13.2, gAt(s * 13.2, 52.6), 52.6, Math.PI / 2 + s * 0.4);
  }
  // cul-de-sac derrière le départ
  run(['plk_closed', 'plk_full'], -9.5, -10.2, 9.5, -10.2, { seg: 3.05, broken: 'plk_slanted', brokenP: 0.2, seed: 21 });
  b.colliders.push(psx.carStatic(root, 'car8', -2.4, 0, -7.2, { rotY: 0.35, sink: 0.08, roll: -0.04, ground: gAt }));
  b.colliders.push(psx.carStatic(root, 'car1', 3.4, 0, -8, { rotY: -0.5, sink: 0.1, roll: 0.06, ground: gAt }));
  b.colliders.push([0, 1.5, -9.4, FACADE + 0.1, 1.5, 0.5, 0]);

  // ---- épaves garées le long de la côte (inclinées selon la pente)
  for (const [xx, zz, m, yawOff, sink] of COAST_WRECKS) {
    // nez vers le haut de la côte (+Z), légèrement de travers ; tangage et roulis pris sur le sol
    b.colliders.push(psx.carStatic(root, m, xx, 0, zz, { rotY: -Math.PI / 2 + yawOff, sink, roll: sink ? 0.04 : 0, ground: gAt }));
  }
  // clôtures de jardin (départ) et murets de brique (côte), avec trous et pièces cassées
  for (const s of [-1, 1]) {
    run(['picket'], s * 9.8, -9, s * 9.8, 15.5, { seg: 2.39, skip: 0.15, broken: 'picket_open', brokenP: 0.15, jitter: 0.12, seed: 30 + s });
    run(['brick_wall_small'], s * 9.9, 16.5, s * 9.9, 41.5, { seg: 2.0, skip: 0.1, post: 'brick_pole', jitter: 0.03, seed: 40 + s, step: true });
  }
  for (const [n, x, z, r] of [['wood_broken', -7.6, 3.2, -0.3], ['wood_broken2', 8.4, 11.2, -0.8], ['wood_pile', 7.8, 26, 1.1], ['plk_slab', 10.6, 71, 0.4], ['plk_slab', -11.6, 97.5, Math.PI / 2], ['wood_pile', -6.4, 64.2, 0.3], ['dry_wall', 8.2, 61.5, 0.7], ['dry_half', -7.4, 58.8, -0.5]]) put(n, x, z, { rotY: r });

  // ---- mobilier, végétation
  for (const s of [-1, 1]) {
    for (let z = -12; z < 42; z += 13) lamp(b, s * 6.9, hAt(s * 6.9, z + (s > 0 ? 6 : 0)), z + (s > 0 ? 6 : 0), -s);
    for (let z = -10, i = 0; z < 41; z += 6.5 + hash2(i, s) * 3, i++) {
      const xx = s * (8.0 + hash2(s, i) * 0.4), y = gAt(xx, z);
      if (!clear(xx, z, 1.8)) continue;
      if (hash2(i, s + 4) > 0.82) deadTree(b, xx, y, z, 1.1, i); else tree(b, xx, y, z, 0.9 + hash2(i, 2) * 0.3, i + (s > 0 ? 50 : 0));
      if (hash2(i, 8) > 0.5 && clear(xx + s * 0.9, z + 2.6, 1.2)) bush(b, xx + s * 0.9, gAt(xx + s * 0.9, z + 2.6), z + 2.6, i);
    }
    trafficLight(b, s * 6.8, hAt(s * 6.8, s > 0 ? 44 : 56), s > 0 ? 44 : 56, -s);
    hydrant(b, s * 6.0, hAt(s * 6, 15 + s * 3), 15 + s * 3);
  }
  bench(b, -6.6, low(hAt, -6.6, 12, 0.8), 12, Math.PI / 2); bench(b, 6.6, low(hAt, 6.6, 27, 0.8), 27, -Math.PI / 2);
  dumpster(b, -9.0, low(gAt, -9.0, 5, 1.0), 5, Math.PI / 2); trashBags(b, -8.7, low(gAt, -8.7, 7.5, 0.6), 7.5, 1);
  dumpster(b, 9.0, low(gAt, 9.0, 34.5, 1.0), 34.5, Math.PI / 2, 0x5a4636); trashBags(b, 8.7, low(gAt, 8.7, 32, 0.6), 32, 2);
  tires(b, 11, PIT, 72); trashBags(b, -11.3, PIT, 69, 3); trashBags(b, 11.5, PIT, 92, 4);
  dumpster(b, -10.9, dTop, 98.5, 0, 0x5a4636);
  for (const [xx, zz] of [[-6.5, 75], [6.5, 86], [2.7, 109]]) lamp(b, xx, hAt(xx, zz), zz, xx < 0 ? 1 : -1);
  for (const s of [-1, 1]) for (let z = 61; z < 116; z += 9) tree(b, s * 13.5, TOP, z + (s > 0 ? 4 : 0), 0.7, z + s * 3);
  // butées de parking
  for (const s of [-1, 1]) for (let z = 69.4; z <= 91; z += 2.75) b.box(s * 11.7, PIT + 0.06, z, 0.2, 0.12, 1.4, 0x8a8780, { mat: 1 });

  // ---- portail de sortie (retiré quand E2 est nettoyé)
  const [gx, gz, ghx, ghz, gh] = L.gate;
  const gateB = new Builder();
  gateB.box(gx, PIT + gh / 2, gz, ghx * 2, gh, ghz * 2, 0x5d6a5f, { mat: 4 });
  for (let i = -ghx + 0.2; i <= ghx; i += 0.35) gateB.box(gx + i, PIT + gh / 2, gz - ghz - 0.03, 0.05, gh - 0.1, 0.05, 0x2f3632);
  const gate = gateB.mesh(decorMaterial());
  gate.castShadow = true; root.add(gate);
  const gateCol = phys.addStaticBox(gx, PIT + gh / 2, gz, ghx, gh / 2, ghz);
  // ---- fin de niveau : entrepôt derrière le quai, conteneurs, rue de sortie, fourgon d'extraction
  const W0 = TOP + 0.95, wh = [-12.6, -3.6, 99.5, 112], WH = 5.2;
  b.box((wh[0] + wh[1]) / 2, W0 + WH / 2, (wh[2] + wh[3]) / 2, wh[1] - wh[0], WH, wh[3] - wh[2], 0x6c7774, { mat: 4 });
  b.box((wh[0] + wh[1]) / 2, W0 + WH + 0.15, (wh[2] + wh[3]) / 2, wh[1] - wh[0] + 0.4, 0.3, wh[3] - wh[2] + 0.4, 0x4a4f4e);
  for (let xx = wh[0] + 0.25; xx < wh[1]; xx += 0.5) b.box(xx, W0 + WH / 2, wh[2] - 0.04, 0.12, WH, 0.08, 0x5c6663, { mat: 4 }); // tôle ondulée
  for (let zz = wh[2] + 0.5; zz < wh[3]; zz += 0.5) b.box(wh[1] + 0.04, W0 + WH / 2, zz, 0.08, WH, 0.12, 0x5c6663, { mat: 4 });
  for (const dx of [-10.4, -6.4]) { // portes roulantes sur le mur du quai
    b.box(dx, dTop + 1.45, 99.47, 3.2, 2.9, 0.06, 0x2c2f2e, { mat: 4 });
    for (let yy = dTop + 0.1; yy < dTop + 2.85; yy += 0.16) b.box(dx, yy, 99.43, 3.0, 0.07, 0.03, 0x7b827e, { mat: 4 });
    b.box(dx, dTop + 3.05, 99.42, 3.4, 0.3, 0.12, 0x3a3d3c);
    b.box(dx, dTop + 3.35, 99.38, 0.4, 0.12, 0.16, 0xfff3c0, { lit: true });
  }
  b.colliders.push([(wh[0] + wh[1]) / 2, W0 + WH / 2, (wh[2] + wh[3]) / 2, (wh[1] - wh[0]) / 2, WH / 2 + 1, (wh[3] - wh[2]) / 2, 0]);
  for (const [cx, cz, ry, col] of [[8.6, 104.2, 0.12, 0x7a3b2a], [7.9, 108.6, -0.05, 0x2f4f6a], [9.4, 104.4, 0.12, 0x3d5a40]]) {
    const cy = TOP + (col === 0x3d5a40 ? 2.6 + 1.3 : 1.3), c = Math.cos(ry), sn = Math.sin(ry);
    b.box(cx, cy, cz, 6.0, 2.5, 2.4, col, { rotY: ry, collide: true, mat: 4 });
    for (let t = -2.8; t <= 2.8; t += 0.35) for (const side of [-1, 1]) b.box(cx + t * c + side * 1.22 * sn, cy, cz - t * sn + side * 1.22 * c, 0.1, 2.3, 0.06, col === 0x2f4f6a ? 0x26425a : col === 0x7a3b2a ? 0x66301f : 0x324b35, { rotY: ry, mat: 4 });
  }
  b.colliders.push(psx.carStatic(root, 'car4', FINALE.van[0], 0, FINALE.van[1], { rotY: 0.28, tint: 0.85, ground: gAt }));
  b.colliders.push(psx.carStatic(root, 'police', -3.3, 0, 122.3, { rotY: -0.45, tint: 0.85, ground: gAt }));
  for (const [x0, z0] of [[-6, 114.5], [5.4, 114.5]]) b.box(x0, TOP + 0.5, z0 + 4.5, 0.3, 1.0, 9, 0x8b877e, { collide: true, mat: 1 }); // murets qui bordent la rue
  b.cyl(FINALE.flare[0], TOP + 0.12, FINALE.flare[1], 0.05, 0.25, 0xff3020);
  b.box(FINALE.flare[0], TOP + 0.3, FINALE.flare[1], 0.12, 0.12, 0.12, 0xff5030, { lit: true });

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

  psx.build(root);

  // ---- fusion du décor statique
  const decorMat = decorMaterial();
  for (const m of b.meshes(decorMat)) { m.castShadow = true; m.receiveShadow = true; root.add(m); }
  const litMesh = b.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), b.lit); if (litMesh) root.add(litMesh); // lampes, fumigène
  for (const [x, y, z, hx, hy, hz, ry] of b.colliders) phys.addStaticBox(x, y, z, hx, hy, hz, ry);

  // ---- ramassables
  const pickups = [];
  const ammoGeo = new THREE.BoxGeometry(0.42, 0.24, 0.28), medGeo = new THREE.BoxGeometry(0.4, 0.26, 0.4), shellGeo = new THREE.BoxGeometry(0.3, 0.18, 0.22);
  const shellMat = new THREE.MeshLambertMaterial({ color: 0x8e2a1c, emissive: 0x2a0806 });
  const ammoMat = new THREE.MeshLambertMaterial({ color: 0x55603a, emissive: 0x1c2410 }), medMat = new THREE.MeshLambertMaterial({ color: 0xe8e4dc, emissive: 0x401010 });
  const crossMat = new THREE.MeshBasicMaterial({ color: 0xc81e1e });
  for (const [kind, x, z] of L.pickups) {
    const y0 = hAt(x, z) + 0.14;
    const g = new THREE.Group(); g.position.set(x, y0, z);
    if (kind === 'shotgun') { // l'arme posée au sol, à plat
      const sg = new THREE.Group(); sg.add(new THREE.Mesh(shotgunParts.steel, new THREE.MeshLambertMaterial({ color: 0x26262a, emissive: 0x101010 })), new THREE.Mesh(shotgunParts.wood, new THREE.MeshLambertMaterial({ color: 0x6a4428, emissive: 0x1a0e06 })));
      sg.scale.setScalar(1.6); sg.rotation.set(-Math.PI / 2, 0, 0.6); sg.position.y = -0.06; g.add(sg);
    } else { const m = new THREE.Mesh(kind === 'ammo' ? ammoGeo : kind === 'shells' ? shellGeo : medGeo, kind === 'ammo' ? ammoMat : kind === 'shells' ? shellMat : medMat); m.castShadow = true; g.add(m); }
    if (kind === 'med') { const c1 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.07), crossMat); c1.position.y = 0.135; g.add(c1, c1.clone().rotateY(Math.PI / 2)); }
    const ring = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.5, 24).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: kind === 'ammo' ? 0xe0c060 : kind === 'med' ? 0xff5050 : 0xff9a40, transparent: true, opacity: 0.8 }));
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
  grid.blockRect(-5.6, 58, -5, 67); grid.blockRect(5, 58, 5.6, 67);
  grid.blockRect(gx - ghx, gz - ghz, gx + ghx, gz + ghz, 'gate');

  return { root, pickups, fires, gate, gateCol, grid, flare: new THREE.Vector3(FINALE.flare[0], TOP + 0.35, FINALE.flare[1]) };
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
