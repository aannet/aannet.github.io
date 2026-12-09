import * as THREE from 'three';
import { rng } from './proctex.js';

// Décalques persistants (sang, impacts de balles, brûlures) : un seul InstancedMesh de quads,
// atlas de 8 tuiles (6 taches de sang différentes, trou de balle, brûlure), tampon circulaire.
// Chaque décalque a une génération : un couvert détruit peut effacer les siens sans toucher aux suivants.
export const DTILE = { blood: [0, 1, 2, 3, 4], spray: 5, hole: 6, scorch: 7 };
const T = 256;
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3(), _n = new THREE.Vector3(), _c = new THREE.Color();
const Z = new THREE.Vector3(0, 0, 1), ZERO = new THREE.Matrix4().makeScale(0, 0, 0);

function bloodSplat(x, r, kind) {
  const c = T / 2;
  const red = () => `rgba(${70 + r() * 40 | 0},${4 + r() * 8 | 0},${4 + r() * 6 | 0},${0.85 + r() * 0.15})`;
  if (kind === 5) { // gerbe allongée vers +X (alignée sur la direction du tir)
    for (let i = 0; i < 60; i++) {
      const t = r(), px = 20 + t * (T - 40), spread = 6 + t * 70, py = c + (r() - 0.5) * spread, rad = (1 - t) * 9 + 1.5 + r() * 3;
      x.fillStyle = red(); x.beginPath(); x.ellipse(px, py, rad * (1.4 + t), rad, 0, 0, 7); x.fill();
    }
    return;
  }
  const R = 38 + r() * 30, n = 14 + (r() * 10 | 0);
  x.fillStyle = red(); x.beginPath(); // bord irrégulier
  for (let i = 0; i <= n; i++) { const a = (i / n) * Math.PI * 2, rr = R * (0.65 + r() * 0.5); const px = c + Math.cos(a) * rr, py = c + Math.sin(a) * rr; i ? x.lineTo(px, py) : x.moveTo(px, py); }
  x.closePath(); x.fill();
  for (let i = 0; i < 10; i++) { const a = r() * 6.28, d = R * (0.4 + r() * 0.5), rad = R * (0.25 + r() * 0.3); x.fillStyle = red(); x.beginPath(); x.arc(c + Math.cos(a) * d, c + Math.sin(a) * d, rad, 0, 7); x.fill(); }
  for (let i = 0; i < 26 + kind * 6; i++) { // gouttelettes et traînées
    const a = r() * 6.28, d = R * (1 + r() * 1.6), rad = 1.5 + r() * 5;
    if (d > T / 2 - 8) continue;
    x.fillStyle = red(); x.beginPath(); x.ellipse(c + Math.cos(a) * d, c + Math.sin(a) * d, rad * (1 + r() * 1.5), rad, a, 0, 7); x.fill();
  }
  const g = x.createRadialGradient(c, c, 0, c, c, R); g.addColorStop(0, 'rgba(20,0,0,.45)'); g.addColorStop(1, 'rgba(20,0,0,0)'); // centre plus sombre (épaisseur)
  x.fillStyle = g; x.beginPath(); x.arc(c, c, R, 0, 7); x.fill();
}
function hole(x, r) { // impact exagéré pour la caméra haute : éclat clair, fissures, cœur noir, suie
  const c = T / 2;
  const soot = x.createRadialGradient(c, c, 10, c, c, 118); soot.addColorStop(0, 'rgba(25,22,20,.55)'); soot.addColorStop(1, 'rgba(25,22,20,0)');
  x.fillStyle = soot; x.beginPath(); x.arc(c, c, 118, 0, 7); x.fill();
  x.fillStyle = 'rgba(225,220,210,.9)'; x.beginPath(); for (let i = 0; i <= 22; i++) { const a = i / 22 * 6.28, rr = 46 + r() * 34; i ? x.lineTo(c + Math.cos(a) * rr, c + Math.sin(a) * rr) : x.moveTo(c + rr, c); } x.fill();
  for (let i = 0; i < 16; i++) { const a = r() * 6.28, len = 60 + r() * 60; x.strokeStyle = `rgba(20,18,16,${0.45 + r() * 0.35})`; x.lineWidth = 1.5 + r() * 2; x.beginPath(); x.moveTo(c, c); let px = c, py = c; for (let k = 1; k <= 4; k++) { px = c + Math.cos(a + (r() - 0.5) * 0.4) * len * k / 4; py = c + Math.sin(a + (r() - 0.5) * 0.4) * len * k / 4; x.lineTo(px, py); } x.stroke(); }
  const g = x.createRadialGradient(c, c, 0, c, c, 40); g.addColorStop(0, 'rgba(5,5,5,1)'); g.addColorStop(0.7, 'rgba(15,13,12,1)'); g.addColorStop(1, 'rgba(30,26,24,0)');
  x.fillStyle = g; x.beginPath(); x.arc(c, c, 40, 0, 7); x.fill();
}
function scorch(x, r) {
  const c = T / 2;
  for (let i = 0; i < 40; i++) { const a = r() * 6.28, d = r() * 70, rad = 30 + r() * 40, g = x.createRadialGradient(c + Math.cos(a) * d, c + Math.sin(a) * d, 0, c + Math.cos(a) * d, c + Math.sin(a) * d, rad); g.addColorStop(0, 'rgba(12,10,8,.22)'); g.addColorStop(1, 'rgba(12,10,8,0)'); x.fillStyle = g; x.fillRect(0, 0, T, T); }
}

function atlas() {
  const cv = document.createElement('canvas'); cv.width = T * 4; cv.height = T * 2;
  const x = cv.getContext('2d');
  for (let t = 0; t < 8; t++) {
    x.save(); x.translate((t % 4) * T, (1 - Math.floor(t / 4)) * T); x.beginPath(); x.rect(0, 0, T, T); x.clip();
    const r = rng(500 + t * 31);
    if (t <= 5) bloodSplat(x, r, t); else if (t === 6) hole(x, r); else scorch(x, r);
    x.restore();
  }
  const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return tex;
}

export class Decals {
  constructor(scene, max = 1400) {
    this.max = max; this.i = 0;
    const geo = new THREE.PlaneGeometry(1, 1);
    this.tile = new THREE.InstancedBufferAttribute(new Float32Array(max), 1);
    geo.setAttribute('aTile', this.tile);
    this.gen = new Uint32Array(max);
    this.map = atlas();
    const mat = new THREE.MeshLambertMaterial({ map: this.map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4 });
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aTile;')
        .replace('#include <uv_vertex>', '#include <uv_vertex>\n  vMapUv = vMapUv * vec2(0.25, 0.5) + vec2(mod(aTile, 4.0) * 0.25, floor(aTile / 4.0) * 0.5);');
    };
    this.mesh = new THREE.InstancedMesh(geo, mat, max);
    this.mesh.count = 0; this.mesh.frustumCulled = false; this.mesh.receiveShadow = true; this.mesh.renderOrder = 1;
    this.mesh.setColorAt(0, _c.set(0xffffff));
    scene.add(this.mesh);
  }
  // p : point, n : normale (unitaire), size : taille (m), stretch : allongement le long de dir (vecteur dans le plan)
  add(p, n, size, tile, { color = 0xffffff, stretch = 1, dir = null, lift = 0.012 } = {}) {
    const i = this.i++ % this.max;
    _q.setFromUnitVectors(Z, n);
    let a = Math.random() * Math.PI * 2;
    if (dir) { // aligne l'axe X local de la tache sur la projection de dir dans le plan
      _v.set(1, 0, 0).applyQuaternion(_q); const xa = _v.clone(), ya = _s.set(0, 1, 0).applyQuaternion(_q).clone();
      const d = _n.copy(dir).addScaledVector(n, -dir.dot(n)); if (d.lengthSq() > 1e-4) a = Math.atan2(d.dot(ya), d.dot(xa));
    }
    _q2.setFromAxisAngle(n, a); _q.premultiply(_q2);
    _m.compose(_v.copy(p).addScaledVector(n, lift + (i % 9) * 0.0008), _q, _s.set(size * stretch, size, 1));
    this.mesh.setMatrixAt(i, _m); this.mesh.setColorAt(i, _c.set(color));
    this.tile.setX(i, tile); this.tile.needsUpdate = true;
    this.mesh.count = Math.min(this.max, Math.max(this.mesh.count, i + 1));
    this.mesh.instanceMatrix.needsUpdate = true; this.mesh.instanceColor.needsUpdate = true;
    this.gen[i]++;
    return [i, this.gen[i]];
  }
  // au sol : normale prise sur la pente du terrain
  ground(heightAt, x, z, size, tile, opts = {}) {
    const e = 0.25, h = heightAt(x, z);
    const n = new THREE.Vector3(heightAt(x - e, z) - heightAt(x + e, z), 2 * e, heightAt(x, z - e) - heightAt(x, z + e)).normalize();
    return this.add(_v.set(x, h, z).clone(), n, size, tile, opts);
  }
  hide(h) { if (h && this.gen[h[0]] === h[1]) { this.mesh.setMatrixAt(h[0], ZERO); this.mesh.instanceMatrix.needsUpdate = true; } }
  reset() { this.mesh.count = 0; this.i = 0; }
}
