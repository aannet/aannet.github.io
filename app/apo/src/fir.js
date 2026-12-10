import * as THREE from 'three';

// Sapins Poly Haven (CC0, fir_tree_01, LOD2 allégé par tools : cartes d'aiguilles éclaircies, tronc décimé).
// Essai ?tree=fir : remplace les arbres « tree » du kit par des sapins instanciés (3 maillages par variante : aiguilles, tronc, branches).
export const FIR = { ready: false, variants: [] };

const b64 = (s, T) => { const bin = atob(s), u8 = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i); return new T(u8.buffer); };

export async function loadFir(renderer) {
  const L = new THREE.TextureLoader(), an = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  const tex = async (f) => { const t = await L.loadAsync('assets/fir/' + f); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = an; t.userData.shared = true; return t; };
  const [data, twig, bark, ta, tb] = await Promise.all([fetch('assets/fir/fir.json').then((r) => r.json()), tex('twig.webp'), tex('bark.webp'), tex('trunk_a.webp'), tex('trunk_b.webp')]);
  const mat = (map, opts = {}) => { const m = new THREE.MeshLambertMaterial({ map, ...opts }); m.userData.shared = true; return m; };
  const mTwig = mat(twig, { alphaTest: 0.3, side: THREE.DoubleSide }), mBark = mat(bark);
  const trunks = { a: mat(ta), b: mat(tb) };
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
  FIR.ready = true;
}

// Instances posées par le chargeur : [{ x, y, z, h, rot, v }] -> InstancedMesh par variante et par matériau
export function firMeshes(list) {
  const out = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  // tranches de 16 m le long de Z : chaque InstancedMesh a sa sphère englobante et se culle (sinon tous les sapins partent dans les deux passes)
  const buckets = new Map();
  for (const t of list) { const k = `${t.v % FIR.variants.length}:${Math.floor(t.z / 16)}`; if (!buckets.has(k)) buckets.set(k, []); buckets.get(k).push(t); }
  for (const [k, mine] of buckets) {
    const V = FIR.variants[+k.split(':')[0]];
    for (const { geo, mat } of V.parts) {
      const im = new THREE.InstancedMesh(geo, mat, mine.length);
      mine.forEach((t, i) => { q.setFromAxisAngle(up, t.rot); im.setMatrixAt(i, M.compose(p.set(t.x, t.y - 0.05, t.z), q, s.setScalar(t.h))); });
      im.castShadow = mat === V.parts[0].mat; im.receiveShadow = true; // seules les aiguilles portent ombre im.computeBoundingSphere();
      out.push(im);
    }
  }
  return out;
}
