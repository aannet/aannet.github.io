// Structures paramétrées pour le décor des niveaux décrit en données : { k: 'retainingWall', ... } dans def.structures.
// Chaque entrée reçoit (b, s, ctx) : b est le Builder du niveau, s la description, ctx le contexte du chargeur.
import * as THREE from 'three';
import { MAT } from './proctex.js';

// invisible à la caméra, présent dans la carte d'ombre : toit d'une halle que la caméra haute doit traverser
const SHADOW_ONLY = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false }); SHADOW_ONLY.userData.shared = true;

const CONCRETE = 0x8b877e, CAP = 0xa8a49a, YELLOW = 0xc9a22a;

export const STRUCT = {
  // boîte libre (pièce unique) : la forme la plus simple d'un décor en données
  box(b, s) { b.box(s.x, s.y, s.z, s.sx, s.sy, s.sz, s.color ?? CONCRETE, { collide: !!s.collide, mat: s.mat ?? 0, lit: !!s.lit, rotY: s.rotY || 0 }); },
  // collider seul (limite invisible)
  collider(b, s) { b.colliders.push([s.x, s.y, s.z, s.hx, s.hy, s.hz, s.rotY || 0]); },
  // mur de soutènement en béton avec chaperon : rectangle [x0, x1] × [z0, z1], de y0 à y1
  retainingWall(b, { x0, x1, z0, z1, y0, y1, color = CONCRETE, cap = CAP }) {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    b.box(cx, (y0 + y1) / 2, cz, x1 - x0, y1 - y0, z1 - z0, color, { collide: true, mat: MAT.concrete });
    b.box(cx, y1 + 0.04, cz, x1 - x0 + 0.06, 0.08, z1 - z0 + 0.06, cap, { mat: MAT.concrete });
  },
  // escalier le long de X (marches de largeur w, profondeur depth centrée en z), monte de base à base + rise vers x0
  stairs(b, { x0, x1, z, depth, base, rise, steps = 3, color = 0x86827a, nose = YELLOW }) {
    const w = (x1 - x0) / steps;
    for (let i = 0; i < steps; i++) {
      const xs = x0 + i * w, top = base + rise * (x1 - (xs + w / 2)) / (x1 - x0) + 0.04;
      b.box(xs + w / 2, (base - 0.1 + top) / 2, z, w, top - base + 0.1, depth, color, { mat: MAT.concrete });
      b.box(xs + w - 0.03, top + 0.005, z, 0.06, 0.02, depth, nose);
    }
  },
  // bande de sécurité jaune (pavés réguliers) le long de X
  hazardStripe(b, { x0, x1, y, z, step = 0.6, w = 0.3, h = 0.12, color = YELLOW }) { for (let x = x0 + w; x < x1; x += step) b.box(x, y, z, w, h, 0.02, color); },
  // butoirs noirs sur la face d'un quai
  bumpers(b, { xs, y, z }) { for (const x of xs) b.box(x, y, z, 0.5, 0.3, 0.1, 0x1c1c1c); },
  // butées de parking alignées le long de Z
  wheelStops(b, { x, z0, z1, step, y }) { for (let z = z0; z <= z1; z += step) b.box(x, y, z, 0.2, 0.12, 1.4, 0x8a8780, { mat: MAT.concrete }); },
  // porte roulante sur une face orientée -Z (lames, coffre, lampe allumée)
  rollerDoor(b, { x, y, z, w = 3.2, h = 2.9 }) {
    b.box(x, y + 1.45, z, w, h, 0.06, 0x2c2f2e, { mat: MAT.metal });
    for (let yy = y + 0.1; yy < y + h - 0.05; yy += 0.16) b.box(x, yy, z - 0.04, w - 0.2, 0.07, 0.03, 0x7b827e, { mat: MAT.metal });
    b.box(x, y + h + 0.15, z - 0.05, w + 0.2, 0.3, 0.12, 0x3a3d3c);
    b.box(x, y + h + 0.45, z - 0.09, 0.4, 0.12, 0.16, 0xfff3c0, { lit: true });
  },
  // entrepôt en tôle ondulée (côtés -Z et +X nervurés), collider plus haut que le toit
  warehouse(b, { x0, x1, z0, z1, y0, h, color = 0x6c7774, rib = 0x5c6663, roof = 0x4a4f4e }) {
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    b.box(cx, y0 + h / 2, cz, x1 - x0, h, z1 - z0, color, { mat: MAT.metal });
    b.box(cx, y0 + h + 0.15, cz, x1 - x0 + 0.4, 0.3, z1 - z0 + 0.4, roof);
    for (let x = x0 + 0.25; x < x1; x += 0.5) b.box(x, y0 + h / 2, z0 - 0.04, 0.12, h, 0.08, rib, { mat: MAT.metal });
    for (let z = z0 + 0.5; z < z1; z += 0.5) b.box(x1 + 0.04, y0 + h / 2, z, 0.08, h, 0.12, rib, { mat: MAT.metal });
    b.colliders.push([cx, y0 + h / 2, cz, (x1 - x0) / 2, h / 2 + 1, (z1 - z0) / 2, 0]);
  },
  // conteneur maritime nervuré (y = centre)
  container(b, { x, y, z, rotY = 0, color, rib }) {
    const c = Math.cos(rotY), sn = Math.sin(rotY);
    b.box(x, y, z, 6.0, 2.5, 2.4, color, { rotY, collide: true, mat: MAT.metal });
    for (let t = -2.8; t <= 2.8; t += 0.35) for (const side of [-1, 1]) b.box(x + t * c + side * 1.22 * sn, y, z - t * sn + side * 1.22 * c, 0.1, 2.3, 0.06, rib, { rotY, mat: MAT.metal });
  },
  // escalier monumental le long de Z qui suit le relief du terrain (la pente du sol porte la marche ; les marches sont visuelles)
  stairsZ(b, { x0, x1, z0, z1, step = 0.32, color = 0xb9b1a2, nose = 0x8f877a }, ctx) {
    const G = (x, z) => ctx.terrain.groundAt(x, z), xc = (x0 + x1) / 2;
    for (let z = z0; z < z1 - 0.01; z += step) {
      const top = G(xc, Math.min(z1, z + step)) + 0.04, bot = G(xc, z) - 0.45;
      b.box(xc, (top + bot) / 2, z + step / 2, x1 - x0, top - bot, step, color, { mat: MAT.stone });
      b.box(xc, top + 0.005, z + step - 0.025, x1 - x0, 0.012, 0.05, nose);
    }
  },
  // toit qui porte ombre sans masquer la vue (ctx.root : racine du niveau)
  shadowRoof(b, { x, y, z, sx, sy = 0.15, sz, rotY = 0 }, ctx) { const m = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), SHADOW_ONLY); m.position.set(x, y, z); m.rotation.y = rotY; m.castShadow = true; ctx.root.add(m); },
  // fusée de détresse posée au sol (bâton + tête allumée)
  flare(b, { x, y, z }) { b.cyl(x, y + 0.12, z, 0.05, 0.25, 0xff3020); b.box(x, y + 0.3, z, 0.12, 0.12, 0.12, 0xff5030, { lit: true }); },
};
