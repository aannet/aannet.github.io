import * as THREE from 'three';
import { patchShader } from './shader.js';

// Bibliothèque des pièces PSX (CC0 : murs et clôtures de valsekamerplant, voitures de GGBot).
// Décor statique : un InstancedMesh par (pièce, primitive), quel que soit le nombre de placements.
// Voitures : géométrie découpée en 3 pièces destructibles le long de la longueur.
const CAR_SCALE = 0.75;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();

// la carrosserie est une coque ouverte : faces arrière rendues sombres (intérieur) au lieu d'être invisibles
function carMat(mat, tint) {
  const m = mat.clone(); m.color.setScalar(tint);
  m.side = THREE.DoubleSide; m.shadowSide = THREE.DoubleSide;
  return patchShader(m, 'psx-car-inside', { fragment: [['#include <color_fragment>', '#include <color_fragment>\n  if (!gl_FrontFacing) diffuseColor.rgb *= vec3(0.13, 0.12, 0.11);']] });
}

export class PSXKit {
  constructor(libScene) {
    this.lib = {}; this.mats = new Map(); this.place_ = new Map(); this.wrecks = [];
    libScene.updateMatrixWorld(true);
    for (const holder of libScene.children) {
      const parts = [];
      const inv = new THREE.Matrix4().copy(holder.matrixWorld).invert();
      holder.traverse((o) => {
        if (!o.isMesh) return;
        parts.push({ geo: o.geometry, mat: this._mat(o.material), local: new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld) });
      });
      const bb = new THREE.Box3();
      for (const p of parts) { p.geo.computeBoundingBox(); bb.union(p.geo.boundingBox.clone().applyMatrix4(p.local)); }
      this.lib[holder.name] = { parts, bb };
    }
  }
  _mat(m) {
    if (this.mats.has(m.uuid)) return this.mats.get(m.uuid);
    const blend = m.transparent || m.alphaTest > 0 || /fence/i.test(m.name);
    if (m.map) { // filtrage linéaire forcé (le pack impose NEAREST : gros pixels)
      m.map.colorSpace = THREE.SRGBColorSpace; m.map.anisotropy = 4; m.map.userData.psx = true;
      m.map.magFilter = THREE.LinearFilter; m.map.minFilter = THREE.LinearMipmapLinearFilter; m.map.generateMipmaps = true; m.map.needsUpdate = true;
    }
    const l = new THREE.MeshLambertMaterial({ map: m.map, color: 0xffffff, side: m.side, alphaTest: blend ? 0.45 : 0, transparent: false });
    this.mats.set(m.uuid, l); return l;
  }

  // Placement d'une pièce statique ; renvoie le collider en coordonnées monde (boîte tournée en Y)
  place(name, x, y, z, { rotY = 0, scale = 1, tiltX = 0, tiltZ = 0, collide = true, minThick = 0.18 } = {}) {
    const P = this.lib[name]; if (!P) return null;
    _q.setFromEuler(_e.set(tiltX, rotY, tiltZ, 'YXZ'));
    const M = new THREE.Matrix4().compose(_v.set(x, y, z), _q, _s.setScalar(scale));
    if (!this.place_.has(name)) this.place_.set(name, []);
    this.place_.get(name).push(M);
    if (!collide) return null;
    const c = P.bb.getCenter(new THREE.Vector3()).multiplyScalar(scale), h = P.bb.getSize(new THREE.Vector3()).multiplyScalar(scale / 2);
    h.x = Math.max(h.x, minThick / 2); h.z = Math.max(h.z, minThick / 2);
    const cw = c.clone().applyAxisAngle(_v.set(0, 1, 0), rotY);
    return [x + cw.x, y + c.y, z + cw.z, h.x, h.y, h.z, rotY];
  }

  // Construit les InstancedMesh de tout ce qui a été placé
  // par tranches de 16 m le long de Z, cullées (revue optimisations v0.24.0, G5) : seules les tranches vues sont dessinées
  build(root) {
    for (const [name, list] of this.place_) {
      const slices = new Map();
      for (const M of list) { const k = Math.floor(M.elements[14] / 16); (slices.get(k) || slices.set(k, []).get(k)).push(M); }
      for (const part of this.lib[name].parts) {
        for (const sl of slices.values()) {
          const im = new THREE.InstancedMesh(part.geo, part.mat, sl.length);
          sl.forEach((M, i) => im.setMatrixAt(i, _m.multiplyMatrices(M, part.local)));
          im.castShadow = true; im.receiveShadow = true; im.computeBoundingSphere();
          root.add(im);
        }
      }
    }
    this.place_.clear();
  }

  // Voiture découpée en 3 pièces le long de sa longueur (axe X local une fois tournée), sol à y = 0
  carPieces(name, tint = 0.82) {
    const P = this.lib[name];
    const fix = new THREE.Matrix4().makeRotationY(Math.PI / 2).multiply(new THREE.Matrix4().makeScale(CAR_SCALE, CAR_SCALE, CAR_SCALE));
    const geos = P.parts.map((p) => {
      let g = p.geo.index ? p.geo.toNonIndexed() : p.geo.clone();
      g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(fix, p.local));
      return { g, mat: p.mat };
    });
    const bb = new THREE.Box3(); for (const { g } of geos) { g.computeBoundingBox(); bb.union(g.boundingBox); }
    const L = bb.max.x - bb.min.x, cuts = [bb.min.x + L * 0.33, bb.min.x + L * 0.66];
    // 3 sections le long de la longueur : seules leurs boîtes servent (colliders, écrasement)
    const pieces = [0, 1, 2].map(() => ({ bb: new THREE.Box3() }));
    for (const { g } of geos) {
      const pos = g.attributes.position;
      for (let t = 0; t < pos.count; t += 3) {
        const cx = (pos.getX(t) + pos.getX(t + 1) + pos.getX(t + 2)) / 3, pb = pieces[cx < cuts[0] ? 0 : cx < cuts[1] ? 1 : 2].bb;
        for (let v = 0; v < 3; v++) pb.expandByPoint(_v.fromBufferAttribute(pos, t + v));
      }
    }
    // voiture entière (couverts depuis v0.9.1) : repère du modèle, longueur sur X, sol à y = 0
    const whole = () => {
      const grp = new THREE.Group(), mats = [];
      for (const { g, mat } of geos) { const m = carMat(mat, tint); mats.push(m); const mesh = new THREE.Mesh(g, m); mesh.castShadow = true; mesh.receiveShadow = true; mesh.userData.ownGeo = true; grp.add(mesh); }
      grp.userData.mats = mats; grp.userData.tint = tint;
      return grp;
    };
    return { pieces, bb, whole };
  }

  // Voiture entière statique (épave de décor). Avec ground(x, z), elle épouse le sol :
  // hauteur moyenne sous les 4 roues, tangage le long de sa longueur, roulis sur sa largeur.
  carStatic(root, name, x, y, z, { rotY = 0, pitch = 0, roll = 0, tint = 0.78, sink = 0, ground = null } = {}) {
    const P = this.lib[name]; const grp = new THREE.Group(), mats = [];
    for (const p of P.parts) {
      const m = p.mat.clone(); m.color.setScalar(tint); mats.push(m);
      const mesh = new THREE.Mesh(p.geo, m); mesh.applyMatrix4(p.local); mesh.castShadow = true; mesh.receiveShadow = true; grp.add(mesh);
    }
    grp.userData.mats = mats; grp.userData.tint = tint;
    const s = P.bb.getSize(new THREE.Vector3()).multiplyScalar(CAR_SCALE);
    if (ground) {
      const fx = Math.cos(rotY), fz = -Math.sin(rotY), lx = -Math.sin(rotY), lz = -Math.cos(rotY); // longueur, largeur (monde)
      const hl = s.z * 0.36, hw = s.x * 0.36, h = (a, b) => ground(x + fx * a + lx * b, z + fz * a + lz * b);
      const fl = h(hl, hw), fr = h(hl, -hw), bl = h(-hl, hw), br = h(-hl, -hw);
      y = (fl + fr + bl + br) / 4;
      pitch += -Math.atan2((fl + fr - bl - br) / 2, 2 * hl); // Rx positif baisse le nez (+Z modèle)
      roll += Math.atan2((fl + bl - fr - br) / 2, 2 * hw);   // Rz positif lève le flanc +X modèle
    }
    grp.scale.setScalar(CAR_SCALE);
    // modèle le long de Z : ordre YXZ, X = tangage (axe latéral), Z = roulis (axe de la longueur), puis rotY + π/2
    grp.rotation.set(pitch, rotY + Math.PI / 2, roll, 'YXZ');
    grp.position.set(x, y - sink, z);
    root.add(grp); this.wrecks.push(grp); // l'explosion peut les froisser (Destruction.crumpleCars)
    return [x, y + s.y * 0.4, z, s.z / 2, s.y * 0.4, s.x / 2, rotY]; // longueur (Z modèle) sur l'axe X local du collider
  }
}
