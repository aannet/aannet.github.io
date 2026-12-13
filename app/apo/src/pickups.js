import * as THREE from 'three';
import { shotgunParts, rifleParts, rpgParts } from './assets.js';
import { thrownMesh, meleeMesh } from './thrown.js';
import { HERO, WEAPONS, MELEE, THROWN } from './config.js';

// Registre des ramassables : un objet = une entrée. can(hero) : ramassable maintenant ; apply(hero, game) : effet.
// Armes de fortune (m_*) et objets à lancer (t_*) sont tirés de MELEE et THROWN.
export const PICKUPS = {
  ammo: { label: 'Balles', ring: 0xe0c060, apply: (h, g) => { const n = Math.max(1, Math.round(WEAPONS.pistol.pickup * g.D.ammo)); h.inv.pistol.reserve += n; g.toast(`+${n} balles`); } },
  shells: { label: 'Cartouches', ring: 0xff9a40, apply: (h, g) => { const n = Math.max(1, Math.round(WEAPONS.shotgun.pickup * g.D.ammo)); h.inv.shotgun.reserve += n; g.toast(`+${n} cartouches`); } },
  med: { label: 'Trousse', ring: 0xff5050, can: (h) => h.hp < HERO.hp, apply: (h, g) => { h.hp = Math.min(HERO.hp, h.hp + HERO.medHeal); g.toast(`+${HERO.medHeal} santé`); } },
  lure: { label: 'Pétard', ring: 0x6ad0ff, apply: (h, g) => { h.lures++; g.toast('+1 pétard (leurre)'); } },
  shotgun: { label: 'Canon scié', ring: 0xff9a40, apply: (h, g) => { const s = h.inv.shotgun; s.owned = true; s.ammo = WEAPONS.shotgun.mag; s.reserve += Math.max(1, Math.round(WEAPONS.shotgun.pickup * g.D.ammo)); h.switchWeapon('shotgun'); g.toast('Canon scié ramassé'); } },
  // v0.33.0 : fusil d'assaut, lance-roquettes et leurs munitions (roquettes plafonnées à WEAPONS.rpg.maxReserve)
  rifle: { label: "Fusil d'assaut", ring: 0x9ad070, apply: (h, g) => { const s = h.inv.rifle, W = WEAPONS.rifle; const first = !s.owned; s.owned = true; if (first) s.ammo = W.mag; s.reserve += Math.max(1, Math.round(W.start * g.D.ammo)); h.switchWeapon('rifle'); g.toast(first ? "Fusil d'assaut : tir automatique" : `+${W.start} balles de fusil`); } },
  rammo: { label: 'Chargeur', ring: 0x9ad070, apply: (h, g) => { const n = Math.max(1, Math.round(WEAPONS.rifle.pickup * g.D.ammo)); h.inv.rifle.reserve += n; g.toast(h.inv.rifle.owned ? `+${n} balles de fusil` : `+${n} balles de fusil (sans fusil)`); } },
  rpg: { label: 'Lance-roquettes', ring: 0xff5a2a, apply: (h, g) => { const s = h.inv.rpg, W = WEAPONS.rpg; const first = !s.owned; s.owned = true; if (first) s.ammo = W.mag; s.reserve = Math.min(W.maxReserve, s.reserve + W.start); h.switchWeapon('rpg'); g.toast(first ? 'Lance-roquettes : munitions rares' : '+1 roquette'); } },
  rocket: { label: 'Roquette', ring: 0xff5a2a, can: (h) => h.inv.rpg.reserve < WEAPONS.rpg.maxReserve, apply: (h, g) => { h.inv.rpg.reserve++; g.toast(`+1 roquette (${h.inv.rpg.reserve + h.inv.rpg.ammo})`); } },
};
for (const [k, M] of Object.entries(MELEE)) if (M.dur) PICKUPS['m_' + k] = { label: M.name, ring: 0xe8e0c8,
  can: (h) => !(h.meleeW && h.meleeW.dur > 2), // on ne lâche pas une arme encore bonne
  apply: (h, g) => { h.meleeW = { kind: k, dur: M.dur }; g.toast(`${M.name} ramassée : bouton Frapper`); } };
for (const [k, T] of Object.entries(THROWN)) PICKUPS['t_' + k] = { label: T.name, ring: 0xb8c4a8,
  can: (h) => !h.held, // un seul objet en main
  apply: (h, g) => { h.held = k; g.toast(`${T.name} en main : bouton Lancer`); } };

// Ramassables : maillage posé au sol + anneau coloré. L'effet est appliqué par Hero (actors.js).
let G = null; // géométries et matériaux partagés entre niveaux
function shared() {
  if (G) return G;
  const lam = (color, emissive) => new THREE.MeshLambertMaterial({ color, emissive });
  G = {
    ammo: [new THREE.BoxGeometry(0.42, 0.24, 0.28), lam(0x55603a, 0x1c2410), 0xe0c060],
    shells: [new THREE.BoxGeometry(0.3, 0.18, 0.22), lam(0x8e2a1c, 0x2a0806), 0xff9a40],
    rammo: [new THREE.BoxGeometry(0.12, 0.3, 0.2).rotateZ(Math.PI / 2), lam(0x3a4030, 0x10140c), 0x9ad070],
    rocket: [new THREE.ConeGeometry(0.09, 0.55, 10).rotateZ(Math.PI / 2), lam(0x6b6e5a, 0x201a10), 0xff5a2a],
    med: [new THREE.BoxGeometry(0.4, 0.26, 0.4), lam(0xe8e4dc, 0x401010), 0xff5050],
    lure: [new THREE.CylinderGeometry(0.07, 0.07, 0.34, 8).rotateZ(Math.PI / 2), lam(0xc8281a, 0x3a0a04), 0x6ad0ff], // pétard
    cross: [new THREE.BoxGeometry(0.24, 0.02, 0.07), new THREE.MeshBasicMaterial({ color: 0xc81e1e })],
    ring: new THREE.RingGeometry(0.42, 0.5, 24).rotateX(-Math.PI / 2),
    gun: [lam(0x26262a, 0x101010), lam(0x6a4428, 0x1a0e06)],
  };
  for (const o of Object.values(G)) for (const x of [].concat(o)) if (x && x.userData) x.userData.shared = true;
  for (const g of [shotgunParts.steel, shotgunParts.wood, rifleParts.steel, rifleParts.poly, rpgParts.tube, rpgParts.head]) g.userData.shared = true;
  G.olive = lam(0x4a5236, 0x10120a);
  return G;
}

export function buildPickups(list, root, hAt) {
  const S = shared(), out = [];
  for (const [kind, x, z] of list) {
    if (!PICKUPS[kind]) throw new Error(`ramassable inconnu : ${kind}`);
    const y0 = hAt(x, z) + 0.14, g = new THREE.Group(); g.position.set(x, y0, z);
    if (kind === 'shotgun') { // l'arme posée au sol, à plat
      const sg = new THREE.Group(); sg.add(new THREE.Mesh(shotgunParts.steel, S.gun[0]), new THREE.Mesh(shotgunParts.wood, S.gun[1]));
      sg.scale.setScalar(1.6); sg.rotation.set(-Math.PI / 2, 0, 0.6); sg.position.y = -0.06; g.add(sg);
    } else if (kind === 'rifle' || kind === 'rpg') {
      const gr = new THREE.Group(); const parts = kind === 'rifle' ? [[rifleParts.steel, S.gun[0]], [rifleParts.poly, S.gun[0]]] : [[rpgParts.tube, S.olive], [rpgParts.head, S.gun[0]]];
      for (const [geo, mat] of parts) gr.add(new THREE.Mesh(geo, mat));
      gr.scale.setScalar(kind === 'rifle' ? 1.5 : 1.15); gr.rotation.set(-Math.PI / 2, 0, 0.6); gr.position.y = -0.06; g.add(gr);
    } else if (kind.startsWith('m_')) { const m = meleeMesh(kind.slice(2)); m.rotation.set(0, 0.7, 0); m.position.set(-0.15, -0.1, -0.3); g.add(m); } // arme de fortune, à plat
    else if (kind.startsWith('t_')) { const m = thrownMesh(kind.slice(2)); m.castShadow = true; m.position.y = -0.04; g.add(m); } // objet à lancer
    else { const [geo, mat] = S[kind]; const m = new THREE.Mesh(geo, mat); m.castShadow = true; g.add(m); }
    if (kind === 'med') { const c1 = new THREE.Mesh(...S.cross); c1.position.y = 0.135; g.add(c1, c1.clone().rotateY(Math.PI / 2)); }
    const ring = new THREE.Mesh(S.ring, new THREE.MeshBasicMaterial({ color: PICKUPS[kind].ring, transparent: true, opacity: 0.8 }));
    ring.position.y = -0.12; g.add(ring);
    root.add(g); out.push({ kind, x, z, y0, obj: g, taken: false });
  }
  return out;
}
