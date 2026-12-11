import * as THREE from 'three';

// Sapins Poly Haven (CC0, fir_tree_01, LOD2 allégé par tools : cartes d'aiguilles éclaircies, tronc décimé).
// Remplacent les arbres « tree » du kit par des sapins instanciés (aiguilles, tronc, branches) ; buissons « bush » en cartes de rameaux.
export const FIR = { ready: false, variants: [] };

const b64 = (s, T) => { const bin = atob(s), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return new T(u8.buffer); };

export async function loadFir(renderer) {
  const L = new THREE.TextureLoader(), an = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const tex = async (f) => { const t = await L.loadAsync('assets/fir/' + f); t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.anisotropy = an; t.userData.shared = true; return t; }; // flipY false : UV exportés avec v depuis le haut (convention glTF)
  const [data, twig, bark, tb] = await Promise.all([fetch('assets/fir/fir.json').then((r) => r.json()), tex('twig.webp'), tex('bark.webp'), tex('trunk_b.webp')]);
  const mat = (map, opts = {}) => { const m = new THREE.MeshLambertMaterial({ map, ...opts }); m.userData.shared = true; return m; };
  const mTwig = mat(twig, { alphaTest: 0.3, side: THREE.DoubleSide }), mBark = mat(bark);
  const trunks = { b: mat(tb) }; // le tronc de la variante a n'est plus chargé (variante écartée)
  for (const [k, v] of Object.entries(data)) {
    if (k === 'a') continue; // variante a (8 k triangles) écartée : b (5 k) suffit, la variété vient de l'échelle et de la rotation
    const parts = [];
    for (const [g, m] of [['twig', mTwig], ['trunk', trunks[k]], ['bark', mBark]]) {
      const d = v[g]; if (!d) continue;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(b64(d.pos, Float32Array), 3));
      geo.setAttribute('normal', new THREE.BufferAttribute(b64(d.nor, Float32Array), 3));
      geo.setAttribute('uv', new THREE.BufferAttribute(b64(d.uv, Float32Array), 2));
      geo.setIndex(new THREE.BufferAttribute(b64(d.idx, d.u32 ? Uint32Array : Uint16Array), 1));
      geo.userData.shared = true;
      parts.push({ geo, mat: m });
    }
    FIR.variants.push({ id: k, parts, radius: v.radius });
  }
  FIR.bushes = [0, 1].map((k) => ({ parts: [{ geo: bushGeometry(11 + k * 7), mat: mTwig }] }));
  FIR.ready = true;
}

// Buisson de conifère (genévrier) en cartes de rameaux de l'atlas du sapin : ~26 cartes rayonnant depuis le pied, hauteur 1
const SPRIGS = [[160, 205, 330, 395], [325, 232, 490, 425], [335, 20, 480, 190], [95, 25, 220, 160]]; // px de l'atlas 512, tige en bas
function bushGeometry(seed) {
  let r = seed * 9301 + 49297; const rnd = () => ((r = (r * 9301 + 49297) % 233280) / 233280);
  const P = [], N = [], U = [], I = [];
  for (let i = 0; i < 26; i++) {
    const [x0, y0, x1, y1] = SPRIGS[i % SPRIGS.length], len = 0.55 + rnd() * 0.45, wid = len * (x1 - x0) / (y1 - y0);
    const yaw = rnd() * 6.283, tilt = 0.35 + rnd() * 0.9, spin = (rnd() - 0.5) * 0.8; // inclinaison vers l'extérieur
    const dir = new THREE.Vector3(Math.sin(tilt) * Math.cos(yaw), Math.cos(tilt), Math.sin(tilt) * Math.sin(yaw));
    const side = new THREE.Vector3(-Math.sin(yaw), 0, Math.cos(yaw)).applyAxisAngle(dir, spin);
    const base = new THREE.Vector3(Math.cos(yaw) * 0.08, 0.02 + rnd() * 0.12, Math.sin(yaw) * 0.08);
    const n = new THREE.Vector3(Math.cos(yaw) * 0.7, 0.7, Math.sin(yaw) * 0.7).normalize(), v = P.length / 3;
    for (const [a, b, u, w] of [[-0.5, 0, x0, y1], [0.5, 0, x1, y1], [0.5, 1, x1, y0], [-0.5, 1, x0, y0]]) {
      const q = base.clone().addScaledVector(side, a * wid).addScaledVector(dir, b * len);
      P.push(q.x, q.y, q.z); N.push(n.x, n.y, n.z); U.push(u / 512, w / 512);
    }
    I.push(v, v + 1, v + 2, v, v + 2, v + 3);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.userData.shared = true;
  return g;
}

// Instances posées par le chargeur : [{ x, y, z, h, rot, v }] -> InstancedMesh par variante et par matériau
export function firMeshes(list, variants = FIR.variants) {
  const out = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  // tranches de 16 m le long de Z : chaque InstancedMesh a sa sphère englobante et se culle (sinon tous les sapins partent dans les deux passes)
  const buckets = new Map();
  for (const t of list) { const k = `${t.v % variants.length}:${Math.floor(t.z / 16)}`; if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(t); }
  for (const [k, mine] of buckets) {
    const V = variants[+k.split(':')[0]];
    for (const { geo, mat } of V.parts) {
      const im = new THREE.InstancedMesh(geo, mat, mine.length);
      mine.forEach((t, i) => { q.setFromAxisAngle(up, t.rot); im.setMatrixAt(i, M.compose(p.set(t.x, t.y - 0.05, t.z), q, s.setScalar(t.h))); });
      im.castShadow = mat === V.parts[0].mat; im.receiveShadow = true; im.computeBoundingSphere(); // seules les aiguilles portent ombre
      out.push(im);
    }
  }
  return out;
}
