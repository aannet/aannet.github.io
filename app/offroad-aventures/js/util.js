// Outils purs : aucun accès au DOM ni au rendu (utilisables sous Node).
export const PI = Math.PI;
export const clamp = (x, a, b) => x < a ? a : x > b ? b : x;
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };

// Générateur pseudo-aléatoire déterministe (une graine = une île).
export function mulberry(a) {
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// Bruit de Perlin 2D tiré du générateur.
export function perlin(rnd) {
  const p = new Uint8Array(512), pm = [...Array(256).keys()];
  for (let i = 255; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [pm[i], pm[j]] = [pm[j], pm[i]]; }
  for (let i = 0; i < 512; i++) p[i] = pm[i & 255];
  const GX = [.707, -.707, .707, -.707, 1, -1, 0, 0], GZ = [.707, .707, -.707, -.707, 0, 0, 1, -1];
  const g = (h, x, z) => GX[h & 7] * x + GZ[h & 7] * z, f = t => t * t * t * (t * (t * 6 - 15) + 10);
  return (x, z) => {
    const X = Math.floor(x), Z = Math.floor(z), xf = x - X, zf = z - Z, xi = X & 255, zi = Z & 255;
    const u = f(xf), v = f(zf);
    const a = lerp(g(p[p[xi] + zi], xf, zf), g(p[p[xi + 1] + zi], xf - 1, zf), u);
    const b = lerp(g(p[p[xi] + zi + 1], xf, zf - 1), g(p[p[xi + 1] + zi + 1], xf - 1, zf - 1), u);
    return lerp(a, b, v) * 1.4;
  };
}
