import * as THREE from 'three';
// Outils de dessin des textures procédurales (décor, couverts, décalques, sol)
export { rng } from './noise.js';

export function canvas(w, h = w) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
// texture issue d'un canvas ; shared : gardée toute la session (le nettoyage de partie ne la libère pas)
export function canvasTexture(c, { repeat = false, shared = false, anisotropy = 4 } = {}) {
  const t = new THREE.CanvasTexture(c);
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = anisotropy;
  if (shared) t.userData.shared = true;
  return t;
}
// points clairs et sombres semés
export function grain(x, w, h, r, a, n) {
  for (let i = 0; i < n; i++) { const v = r(); x.fillStyle = v > 0.5 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a})`; x.fillRect(r() * w, r() * h, 1 + r() * 1.5, 1 + r() * 1.5); }
}
// taches douces raccordables (copies décalées d'une période)
export function blotches(x, S, r, n, rmin, rmax, a, dark = true) {
  for (let i = 0; i < n; i++) {
    const cx = r() * S, cy = r() * S, rad = rmin + r() * (rmax - rmin), al = a * (0.4 + r() * 0.6);
    for (const ox of [-S, 0, S]) for (const oy of [-S, 0, S]) {
      const g = x.createRadialGradient(cx + ox, cy + oy, 0, cx + ox, cy + oy, rad);
      const c = dark ? '0,0,0' : '255,255,255';
      g.addColorStop(0, `rgba(${c},${al})`); g.addColorStop(1, `rgba(${c},0)`);
      x.fillStyle = g; x.fillRect(cx + ox - rad, cy + oy - rad, rad * 2, rad * 2);
    }
  }
}
// bruit en cases sur deux échelles (clair / sombre)
export function cellNoise(x, w, h, r, amp, cell) {
  for (const [c, a] of [[cell, amp], [cell / 3, amp * 0.6]]) {
    for (let y = 0; y < h; y += c) for (let xx = 0; xx < w; xx += c) {
      const v = (r() - 0.5) * a;
      x.fillStyle = v > 0 ? `rgba(255,255,255,${v})` : `rgba(0,0,0,${-v})`;
      x.fillRect(xx, y, c, c);
    }
  }
}
export function vignette(x, w, h, inner, a) {
  const g = x.createRadialGradient(w / 2, h / 2, w * inner, w / 2, h / 2, w * 0.74);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${a})`);
  x.fillStyle = g; x.fillRect(0, 0, w, h);
}
// atlas de tuiles : draw(x, tile) appelé pour chaque tuile, déjà translatée et découpée (flipY : la rangée 0 des UV est en bas)
export function atlasCanvas(cols, rows, T, draw) {
  const [c, x] = canvas(cols * T, rows * T);
  for (let t = 0; t < cols * rows; t++) {
    x.save(); x.translate((t % cols) * T, (rows - 1 - Math.floor(t / cols)) * T); x.beginPath(); x.rect(0, 0, T, T); x.clip(); draw(x, t); x.restore();
  }
  return c;
}
