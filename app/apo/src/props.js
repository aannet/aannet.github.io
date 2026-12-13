import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Props photo CC0 (Poly Haven, allégés par tools/ph_prop.py) : assets/props/<id>.glb, une variante par nœud « <id>__<n> »,
// origine au pied. Un niveau les pose en données : def.scenery = [{ p: 'shrub_02', x, z, v, yaw, s | h, y, solid, shadow }].
// Instanciés par (asset, variante) et par tranche de 16 m le long de Z, matériaux Lambert (couleur + alpha test).
export const PROPS = new Map(); // id -> [{ parts: [{ geo, mat }], size: Vector3 }]

export async function loadProps(ids, renderer) {
  const L = new GLTFLoader(), an = Math.min(4, renderer.capabilities.getMaxAnisotropy());
  await Promise.all([...new Set(ids)].filter((id) => !PROPS.has(id)).map(async (id) => {
    try {
      const g = await L.loadAsync(`assets/props/${id}.glb`);
      const vars = [];
      g.scene.traverse((o) => {
        const m = /__(\d+)$/.exec(o.name); if (!m) return;
        const parts = [], box = new THREE.Box3();
        o.updateMatrixWorld(true);
        o.traverse((c) => {
          if (!c.isMesh) return;
          const geo = c.geometry.clone().applyMatrix4(new THREE.Matrix4().copy(o.matrixWorld).invert().multiply(c.matrixWorld));
          geo.userData.shared = true; box.union(new THREE.Box3().setFromBufferAttribute(geo.attributes.position));
          parts.push({ geo, mat: lambert(c.material, an) });
        });
        if (!parts.length) return;
        // recentrage horizontal : certaines variantes Poly Haven ont leur maillage décalé de leur nœud (jusqu'à ~2 m, ×3 à 8 avec l'échelle) ;
        // la plante s'affichait alors loin de son point de pose, par ex. une plante de la terrasse flottant au-dessus du grand escalier
        const cx = (box.min.x + box.max.x) / 2, cz = (box.min.z + box.max.z) / 2;
        if (Math.abs(cx) > 0.02 || Math.abs(cz) > 0.02) { for (const p of parts) p.geo.translate(-cx, 0, -cz); box.translate(new THREE.Vector3(-cx, 0, -cz)); }
        vars[+m[1]] = { parts, size: box.getSize(new THREE.Vector3()) };
      });
      PROPS.set(id, vars.filter(Boolean));
    } catch (e) { console.warn('prop indisponible', id, e); PROPS.set(id, []); }
  }));
}

const MATS = new Map();
// libère tout (GPU et mémoire) : utilisé par la bibliothèque, qui charge ses propres props à la demande
export function disposeProps() {
  for (const vars of PROPS.values()) for (const V of vars) for (const { geo } of V.parts) geo.dispose();
  for (const m of MATS.values()) { m.map?.dispose(); m.dispose(); }
  PROPS.clear(); MATS.clear();
}
function lambert(m, an) {
  if (MATS.has(m)) return MATS.get(m);
  if (m.map) { m.map.anisotropy = an; m.map.userData.shared = true; }
  const alpha = m.alphaTest > 0 || m.transparent;
  // brins fins : avec un seuil haut, les mipmaps font disparaître l'herbe au-delà de quelques mètres ; seuil bas + alpha to coverage (MSAA)
  const out = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.color, alphaTest: alpha ? 0.22 : 0, alphaToCoverage: alpha, side: alpha ? THREE.DoubleSide : THREE.FrontSide });
  if (alpha) out.color.multiply(new THREE.Color(0.84, 0.9, 0.8)); // feuillage photo un peu désaturé : moins « plastique » sous le soleil
  out.userData.shared = true; MATS.set(m, out); return out;
}

// Pose : renvoie { meshes, colliders } ; gAt(x, z) donne la hauteur de la surface (trottoir compris)
export function propMeshes(list, gAt) {
  const buckets = new Map(), colliders = [], M = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
  for (const d of list) {
    const vars = PROPS.get(d.p); if (!vars?.length) continue;
    const vi = (d.v ?? 0) % vars.length, V = vars[vi];
    const s = d.h ? d.h / Math.max(0.01, V.size.y) : d.s ?? 1, yaw = d.yaw ?? 0, y = d.y ?? gAt(d.x, d.z);
    const k = `${d.p}:${vi}:${Math.floor(d.z / 16)}`;
    if (!buckets.has(k)) buckets.set(k, { V, list: [], shadow: d.shadow ?? V.size.y * s > 0.6 });
    buckets.get(k).list.push({ x: d.x, y: y - (d.sink ?? 0.02), z: d.z, s, yaw });
    if (d.solid) colliders.push([d.x, y + V.size.y * s / 2, d.z, V.size.x * s / 2 * 0.9, V.size.y * s / 2, V.size.z * s / 2 * 0.9, yaw]);
  }
  const meshes = [];
  for (const { V, list: l, shadow } of buckets.values()) for (const { geo, mat } of V.parts) {
    const im = new THREE.InstancedMesh(geo, mat, l.length);
    l.forEach((t, i) => im.setMatrixAt(i, M.compose(p.set(t.x, t.y, t.z), q.setFromAxisAngle(up, t.yaw), sc.setScalar(t.s))));
    im.castShadow = shadow; im.receiveShadow = true; im.computeBoundingSphere();
    meshes.push(im);
  }
  return { meshes, colliders };
}
