// Registre des couverts destructibles : un type = sa construction en blocs, ses PV par bloc, sa tuile d'atlas,
// son empreinte au sol (ombre de contact). Ajouter un couvert = ajouter une entrée ici, rien à toucher ailleurs.
// build(k) reçoit : add(lx, ly, lz, sx, sy, sz, color) pour un bloc en repère local, jit(color, a) pour varier la teinte,
// spec (la description du niveau) et, pour les cas particuliers, dest / cover / baseY / quat / toWorld / register.
import * as THREE from 'three';
import { TILE } from './coverTex.js';

export const COVERS = {
  sandbags: {
    hp: 70, tile: TILE.sandbag,
    foot: (s) => ({ hl: (s.len || 5) * 0.31 + 0.5, hw: 0.65, a: 0.45 }),
    build({ add, jit, spec }) { // 3 rangs décalés, le dernier plus court
      const n = spec.len || 5, L = 0.62, H = 0.34, D = 0.5;
      for (let r = 0; r < 3; r++) for (let i = 0; i < n - (r === 2 ? 1 : 0); i++)
        add((i - (n - 1) / 2) * L + (r % 2 ? L / 2 : 0), H / 2 + r * H, 0, L * 0.97, H * 0.95, D - r * 0.05, jit(0xc4b696, 0.1));
    },
  },
  crate: {
    hp: 40, tile: TILE.crate,
    foot: (s) => ({ lx: (s.dx || 0) * 0.5, hl: 1.4, hw: 0.85, a: 0.42 }),
    build({ add, jit, spec }) { // cube de 2×2×2 caisses, empilé stack fois avec un décalage dx
      for (let s = 0; s < (spec.stack || 1); s++) {
        const ox = (spec.dx || 0) * s;
        for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) for (let c = 0; c < 2; c++)
          add(ox + (a - 0.5) * 0.5, 0.25 + b * 0.5, (c - 0.5) * 0.5, 0.49, 0.49, 0.49, jit(0xd6ccbc, 0.12));
      }
    },
  },
  concrete: {
    hp: 140, tile: TILE.concrete,
    foot: { hl: 1.6, hw: 0.7, a: 0.45 },
    build({ add, jit }) { // muret de 4×2 blocs, rang du haut plus mince
      for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++)
        add((i - 1.5) * 0.6, 0.27 + j * 0.52, 0, 0.59, 0.51 - j * 0.04, 0.6 - j * 0.12, jit(0xc6c2ba, 0.06));
    },
  },
  car: {
    hp: 110, tile: TILE.plain,
    foot: { hl: 2.9, hw: 1.35, a: 0.68 },
    // voiture PSX d'un seul tenant, 3 sections destructibles (arrière, habitacle, avant) :
    // une section détruite s'écrase sur place (pas de coque creuse qui s'envole)
    build({ spec, dest, cover, baseY, quat, toWorld, register, hp }) {
      const model = dest.psx.carPieces(spec.model || 'car1', spec.tint ?? 0.8);
      const car = model.whole(); car.position.set(spec.x, baseY, spec.z); car.quaternion.copy(quat); dest.root.add(car);
      cover.car = car;
      for (const pc of model.pieces) {
        if (pc.bb.isEmpty()) continue;
        const c = pc.bb.getCenter(new THREE.Vector3()), size = pc.bb.getSize(new THREE.Vector3());
        const [wx, wz] = toWorld(c.x, c.z);
        register({ cover, idx: -1, car, sec: [pc.bb.min.x, pc.bb.max.x], pos: new THREE.Vector3(wx, baseY + c.y, wz), quat, lpos: c, lsize: size, half: size.clone().multiplyScalar(0.5), hp, hp0: hp, color: 0xffffff });
      }
    },
  },
};

export const coverYaw = (spec) => spec.yaw ?? (spec.rot ? Math.PI / 2 : 0);

// empreinte au sol d'un couvert en coordonnées monde (ombre de contact), ou null
export function coverFoot(spec) {
  const f = COVERS[spec.type]?.foot; if (!f) return null;
  const o = typeof f === 'function' ? f(spec) : f, yaw = coverYaw(spec), lx = o.lx || 0;
  return { x: spec.x + lx * Math.cos(yaw), z: spec.z - lx * Math.sin(yaw), yaw, hl: o.hl, hw: o.hw, a: o.a };
}
