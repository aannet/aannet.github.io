import * as THREE from 'three';
import { shotgunParts } from './assets.js';
import { thrownMesh, meleeMesh } from './thrown.js';

// Ramassables : maillage posé au sol + anneau coloré. L'effet est appliqué par Hero (actors.js).
let G = null; // géométries et matériaux partagés entre niveaux
function shared() {
  if (G) return G;
  const lam = (color, emissive) => new THREE.MeshLambertMaterial({ color, emissive });
  G = {
    ammo: [new THREE.BoxGeometry(0.42, 0.24, 0.28), lam(0x55603a, 0x1c2410), 0xe0c060],
    shells: [new THREE.BoxGeometry(0.3, 0.18, 0.22), lam(0x8e2a1c, 0x2a0806), 0xff9a40],
    med: [new THREE.BoxGeometry(0.4, 0.26, 0.4), lam(0xe8e4dc, 0x401010), 0xff5050],
    lure: [new THREE.CylinderGeometry(0.07, 0.07, 0.34, 8).rotateZ(Math.PI / 2), lam(0xc8281a, 0x3a0a04), 0x6ad0ff], // pétard
    cross: [new THREE.BoxGeometry(0.24, 0.02, 0.07), new THREE.MeshBasicMaterial({ color: 0xc81e1e })],
    ring: new THREE.RingGeometry(0.42, 0.5, 24).rotateX(-Math.PI / 2),
    gun: [lam(0x26262a, 0x101010), lam(0x6a4428, 0x1a0e06)],
  };
  for (const o of Object.values(G)) for (const x of [].concat(o)) if (x && x.userData) x.userData.shared = true;
  shotgunParts.steel.userData.shared = shotgunParts.wood.userData.shared = true;
  return G;
}

export function buildPickups(list, root, hAt) {
  const S = shared(), out = [];
  for (const [kind, x, z] of list) {
    const y0 = hAt(x, z) + 0.14, g = new THREE.Group(); g.position.set(x, y0, z);
    if (kind === 'shotgun') { // l'arme posée au sol, à plat
      const sg = new THREE.Group(); sg.add(new THREE.Mesh(shotgunParts.steel, S.gun[0]), new THREE.Mesh(shotgunParts.wood, S.gun[1]));
      sg.scale.setScalar(1.6); sg.rotation.set(-Math.PI / 2, 0, 0.6); sg.position.y = -0.06; g.add(sg);
    } else if (kind.startsWith('m_')) { const m = meleeMesh(kind.slice(2)); m.rotation.set(0, 0.7, 0); m.position.set(-0.15, -0.1, -0.3); g.add(m); } // arme de fortune, à plat
    else if (kind.startsWith('t_')) { const m = thrownMesh(kind.slice(2)); m.castShadow = true; m.position.y = -0.04; g.add(m); } // objet à lancer
    else { const [geo, mat] = S[kind]; const m = new THREE.Mesh(geo, mat); m.castShadow = true; g.add(m); }
    if (kind === 'med') { const c1 = new THREE.Mesh(...S.cross); c1.position.y = 0.135; g.add(c1, c1.clone().rotateY(Math.PI / 2)); }
    const ring = new THREE.Mesh(S.ring, new THREE.MeshBasicMaterial({ color: kind === 'shotgun' ? 0xff9a40 : kind.startsWith('m_') ? 0xe8e0c8 : kind.startsWith('t_') ? 0xb8c4a8 : S[kind][2], transparent: true, opacity: 0.8 }));
    ring.position.y = -0.12; g.add(ring);
    root.add(g); out.push({ kind, x, z, y0, obj: g, taken: false });
  }
  return out;
}
