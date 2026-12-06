// Monde procédural : hauteurs, rivière, pont, gué, décor (données seulement).
// Aucun rendu ici : ce module tourne aussi sous Node pour les tests physiques.
import { Color, Vector3 } from 'three';
import { PI, clamp, lerp, smooth, mulberry, perlin } from '../util.js';

export const WORLD = 360, N = 224, CS = WORLD / N, HALF = WORLD / 2, NP = N + 1;
export const H = new Float32Array(NP * NP), TT = new Uint8Array(N * N * 2);
export const WL = new Float32Array(NP * NP), FX = new Float32Array(NP * NP), FZ = new Float32Array(NP * NP);
// 0 fond marin, 1 sable mouillé, 2 sable, 3 herbe, 4 terre, 5 roche, 6 gravier, 7 pont, 8 boue
// MU = adhérence au pic, MUK = adhérence en patinage franc, KP = glissement du pic, CRR = résistance au roulement
export const MU  = [0.5, 0.72, 0.6, 0.86, 0.8, 0.95, 0.72, 0.9, 0.54];
export const MUK = [0.4, 0.58, 0.44, 0.66, 0.62, 0.78, 0.58, 0.74, 0.29];
export const KP  = [0.2, 0.15, 0.22, 0.12, 0.14, 0.1, 0.15, 0.1, 0.3];
export const CRR = [0.12, 0.05, 0.09, 0.035, 0.045, 0.02, 0.06, 0.02, 0.1];
export const SURF = ['Fond marin', 'Sable mouillé', 'Sable', 'Herbe', 'Terre', 'Roche', 'Gravier', 'Pont', 'Boue'];

// Boue : grille fine (25 cm) posée sur le terrain. depth = enfoncement (m, positif vers le bas),
// soft = souplesse 0..1 (0 = pas de boue). Le terrain dessous est abaissé de HL pour rester caché.
export const HL = new Float32Array(NP * NP);
// Pont suspendu : tablier en chaîne de nœuds (flèche d et roulis r par nœud), mis à jour par la physique.
export const BR = { on: false, broken: false, breakU: 0, n: 0, u0: 0, du: 1, d: new Float32Array(0), dv: new Float32Array(0), r: new Float32Array(0), rv: new Float32Array(0), fz: new Float32Array(0), tq: new Float32Array(0) };
export function brAt(u) {   // flèche, pente de flèche, roulis à l'abscisse u du tablier
  if (!BR.on) { _br.d = 0; _br.s = 0; _br.r = 0; return _br; }
  const f = Math.min(BR.n - 1.001, Math.max(0, (u - BR.u0) / BR.du)), i = f | 0, a = f - i;
  _br.d = BR.d[i] + (BR.d[i + 1] - BR.d[i]) * a; _br.s = (BR.d[i + 1] - BR.d[i]) / BR.du; _br.r = BR.r[i] + (BR.r[i + 1] - BR.r[i]) * a; return _br;
}
const _br = { d: 0, s: 0, r: 0 };
// Zones de boue : MUDS[0] === MUD (abords du gué), puis les fonds de vallée.
export const MUDS = [];
// Champ de rochers : grille fine (25 cm) de hauteurs de blocs posées sur le terrain.
// Corniche : grille fine de hauteurs absolues (NaN hors chaussée) qui remplace le terrain.
export const CORN = { on: false, x0: 0, z0: 0, n: 0, m: 0, cs: .25, hg: null };
// Prairies hautes : bosses cachées (rochers bas, souches coupées) rangées par cases de 4 m pour sample()
export const MEAD = { on: false, cs: 4, nw: Math.ceil(WORLD / 4), cells: null };
export const ROCK = { on: false, x0: 0, z0: 0, n: 0, m: 0, cs: .25, hgt: null, cx: 0, cz: 0, ax: 0, az: 1, L: 0, Wd: 0 };
export function zoneAt(x, z, pad = 0) { for (const M of MUDS) { const mx = (x - M.x0) / M.cs, mz = (z - M.z0) / M.cs; if (mx >= pad && mz >= pad && mx < M.n - 1 - pad && mz < M.n - 1 - pad) return M; } return null; }
export const MUD = { on: false, x0: 0, z0: 0, n: 0, cs: .25, cx: 0, cz: 0, R: 0, side: 1, soft: null, depth: null, base: null, dirty: null };

// État du monde courant, partagé par la physique, le rendu et le jeu.
export const W = {
  seed: 0, contract: null, corniche: null, rock: null, ridge: [], river: [], bridge: null, ford: null, crossings: [], perches: [], gully: null, planks: null,
  spawn: { x: 0, z: 0, yaw: 0 }, obstacles: [], fordMarks: [],
  decor: { pine: [], oak: [], palm: [], rock: [], stump: [] }, geo: null, anchors: [],
  meadows: [], hidden: [],
};

export function wl(x, z) {
  const gx = (x + HALF) / CS, gz = (z + HALF) / CS;
  if (gx < 0 || gz < 0 || gx >= N || gz >= N) return 0;
  const k = (gz | 0) * NP + (gx | 0);
  return Math.max(0, WL[k], WL[k + 1], WL[k + NP], WL[k + NP + 1]);
}
export function current(x, z, o) {
  const i = Math.round((x + HALF) / CS), j = Math.round((z + HALF) / CS);
  if (i < 0 || j < 0 || i > N || j > N) { o.x = o.z = 0; return o; }
  const k = j * NP + i; o.x = FX[k]; o.z = FZ[k]; return o;
}
export const nearRiver = (x, z, m) => W.river.some(p => (p.x - x) ** 2 + (p.z - z) ** 2 < (p.w + m) ** 2);
const crossUV = (c, x, z) => { const dx = x - c.cx, dz = z - c.cz; return [dx * c.ax + dz * c.az, dx * c.tx + dz * c.tz]; };
export const onRoad = (x, z) => W.crossings.some(c => { const dx = x - c.cx, dz = z - c.cz, u = dx * c.ax + dz * c.az, v = dx * c.tx + dz * c.tz; return Math.abs(v) < 2.4 && ((u > -c.LA - 16 && u < -c.LA + 1.5) || (u > c.LB - 1.5 && u < c.LB + 16)); }) || inCorniche(x, z, -.9);
const nearCross = (x, z) => W.crossings.some(c => { const [u, v] = crossUV(c, x, z); return Math.abs(v) < 6 && u > -c.LA - 18 && u < c.LB + 18; });
// Ravin : distance au ravin (m) dans son repère, pour l'éviter (décor, boue, départ).
export const inCorniche = (x, z, m) => { const c = W.corniche; if (!c) return false; for (const p of c.pts) if ((p.x - x) ** 2 + (p.z - z) ** 2 < (2.6 + m) ** 2) return true; return false; };
export const inGully = (x, z, m) => { const g = W.gully; if (!g) return false; const dx = x - g.cx, dz = z - g.cz, s = dx * g.gx + dz * g.gz, a = dx * g.nx + dz * g.nz; return (Math.abs(s) < g.L + m && Math.abs(a) < g.wt + m) || (Math.abs(s) < 3.5 + m && Math.abs(a) < 18); };   // + couloir d'approche des planches

// Échantillonne la surface (terrain à facettes + tablier du pont) : hauteur, pente, type de sol.
export const S = { h: 0, dx: 0, dz: 0, t: 0 };
// yref : hauteur du point qui interroge ; le tablier et les planches ne comptent que s'il n'est pas déjà dessous.
export function sample(x, z, yref = 1e9) {
  const gx = (x + HALF) / CS, gz = (z + HALF) / CS;
  if (gx < 0 || gz < 0 || gx >= N || gz >= N) { S.h = -9; S.dx = 0; S.dz = 0; S.t = 0; return -9; }
  const i = gx | 0, j = gz | 0, fx = gx - i, fz = gz - j, k = j * NP + i;
  const h00 = H[k], h10 = H[k + 1], h01 = H[k + NP], h11 = H[k + NP + 1];
  if (fx + fz <= 1) { S.dx = (h10 - h00) / CS; S.dz = (h01 - h00) / CS; S.h = h00 + (h10 - h00) * fx + (h01 - h00) * fz; S.t = TT[(j * N + i) * 2]; }
  else { S.dx = (h11 - h01) / CS; S.dz = (h11 - h10) / CS; S.h = h11 + (h01 - h11) * (1 - fx) + (h10 - h11) * (1 - fz); S.t = TT[(j * N + i) * 2 + 1]; }
  // hauteur d'origine : le terrain rendu est abaissé de HL sous la boue
  const l00 = HL[k], l10 = HL[k + 1], l01 = HL[k + NP], l11 = HL[k + NP + 1];
  if (l00 || l10 || l01 || l11) {
    if (fx + fz <= 1) { S.h += l00 + (l10 - l00) * fx + (l01 - l00) * fz; S.dx += (l10 - l00) / CS; S.dz += (l01 - l00) / CS; }
    else { S.h += l11 + (l01 - l11) * (1 - fx) + (l10 - l11) * (1 - fz); S.dx += (l11 - l01) / CS; S.dz += (l11 - l10) / CS; }
    const M = zoneAt(x, z);
    if (M) {
      const mx = (x - M.x0) / M.cs, mz = (z - M.z0) / M.cs, n = M.n, i = mx | 0, j = mz | 0, ax = mx - i, az = mz - j, q = j * n + i, D = M.depth;
      const d00 = D[q], d10 = D[q + 1], d01 = D[q + n], d11 = D[q + n + 1];
      const d0 = d00 + (d10 - d00) * ax, d1 = d01 + (d11 - d01) * ax;
      S.h -= d0 + (d1 - d0) * az;
      S.dx -= ((d10 - d00) * (1 - az) + (d11 - d01) * az) / M.cs;
      S.dz -= (d1 - d0) / M.cs;
      if (M.soft[Math.round(mz) * n + Math.round(mx)] > .15) S.t = 8;
    }
  }
  if (CORN.on) {
    const C2 = CORN, mx = (x - C2.x0) / C2.cs, mz = (z - C2.z0) / C2.cs;
    if (mx >= 0 && mz >= 0 && mx < C2.n - 1 && mz < C2.m - 1) {
      const i = mx | 0, j = mz | 0, ax = mx - i, az = mz - j, q = j * C2.n + i, G = C2.hg, n = C2.n, g00 = G[q], g10 = G[q + 1], g01 = G[q + n], g11 = G[q + n + 1];
      if (g00 === g00 && g10 === g10 && g01 === g01 && g11 === g11) {
        const g0 = g00 + (g10 - g00) * ax, g1 = g01 + (g11 - g01) * ax;
        S.h = g0 + (g1 - g0) * az; S.dx = ((g10 - g00) * (1 - az) + (g11 - g01) * az) / C2.cs; S.dz = (g1 - g0) / C2.cs;
        if (Math.hypot(S.dx, S.dz) < .4) S.t = 4; else S.t = 5;
      }
    }
  }
  if (ROCK.on) {
    const R = ROCK, mx = (x - R.x0) / R.cs, mz = (z - R.z0) / R.cs;
    if (mx >= 0 && mz >= 0 && mx < R.n - 1 && mz < R.m - 1) {
      const i = mx | 0, j = mz | 0, ax = mx - i, az = mz - j, q = j * R.n + i, G = R.hgt, n = R.n;
      const g00 = G[q], g10 = G[q + 1], g01 = G[q + n], g11 = G[q + n + 1];
      if (g00 || g10 || g01 || g11) {
        const g0 = g00 + (g10 - g00) * ax, g1 = g01 + (g11 - g01) * ax;
        S.h += g0 + (g1 - g0) * az; S.dx += ((g10 - g00) * (1 - az) + (g11 - g01) * az) / R.cs; S.dz += (g1 - g0) / R.cs;
        if (Math.max(g00, g10, g01, g11) > .04) S.t = 5;
      }
    }
  }
  if (MEAD.on) {
    const ci = Math.floor((x + HALF) / MEAD.cs), cj = Math.floor((z + HALF) / MEAD.cs), L = ci >= 0 && cj >= 0 && ci < MEAD.nw && cj < MEAD.nw ? MEAD.cells[cj * MEAD.nw + ci] : null;
    if (L) for (const o of L) {
      const dx = x - o.x, dz = z - o.z, d2 = dx * dx + dz * dz; if (d2 >= o.r * o.r) continue;
      let g, gd;   // hauteur ajoutée et sa dérivée radiale
      if (o.k) { const d = Math.sqrt(d2), t = clamp((o.r - d) / (o.r * .22), 0, 1); g = o.h * t * t * (3 - 2 * t); gd = t > 0 && t < 1 ? -o.h * 6 * t * (1 - t) / (o.r * .22) : 0; }   // souche : dessus plat, bord franc
      else { const q = Math.max(.06, 1 - d2 / (o.r * o.r)); g = o.h * Math.pow(q, .55); gd = -o.h * .55 * Math.pow(q, -.45) * 2 * Math.sqrt(d2) / (o.r * o.r); }   // rocher : dôme
      const d = Math.sqrt(d2) || 1; S.h += g; S.dx += gd * dx / d; S.dz += gd * dz / d; if (g > .05) S.t = 5;
    }
  }
  const b = W.bridge;
  if (b) {
    const dx = x - b.cx, dz = z - b.cz, u = dx * b.ax + dz * b.az, v = dx * b.tx + dz * b.tz;
    if (u > -b.LA && u < b.LB && Math.abs(v) < b.hw && !(BR.broken && Math.abs(u - BR.breakU) < 6)) {
      const k = brAt(u), y = b.y(u) + k.d + k.r * v;
      if (y > S.h && yref > y - .4) { const d = (b.y(u + .05) - b.y(u - .05)) / .1 + k.s; S.h = y; S.dx = d * b.ax + k.r * b.tx; S.dz = d * b.az + k.r * b.tz; S.t = 7; }
    }
  }
  const pk = W.planks;
  if (pk) {
    const dx = x - pk.cx, dz = z - pk.cz, u = dx * pk.ax + dz * pk.az, v = dx * pk.tx + dz * pk.tz;
    if (Math.abs(u) < pk.L && (Math.abs(v - pk.off) < pk.hw || Math.abs(v + pk.off) < pk.hw)) {
      const y = pk.y0 + pk.sl * u;
      if (y > S.h - .02 && yref > y - .4) { S.h = y; S.dx = pk.sl * pk.ax; S.dz = pk.sl * pk.az; S.t = 7; }
    }
  }
  return S.h;
}

// Enfoncement local sous un point (pour la résistance au roulement), 0 hors boue.
export function mudSink(x, z) {
  const M = zoneAt(x, z); if (!M) return 0;
  return Math.max(0, M.depth[Math.round((z - M.z0) / M.cs) * M.n + Math.round((x - M.x0) / M.cs)]);
}
// Une roue creuse : add = approfondissement (m) dû au patinage, settle = tassement visé (m) dû au poids.
// (fx, fz) = sens de la roue. La boue chassée remonte en bourrelets sur les côtés.
export function mudDig(x, z, fx, fz, add, settle) {
  const M = zoneAt(x, z); if (!M) return;
  const n = M.n, ci = Math.round((x - M.x0) / M.cs), cj = Math.round((z - M.z0) / M.cs);
  if (ci < 2 || cj < 2 || ci >= n - 2 || cj >= n - 2) return;
  const l = Math.hypot(fx, fz) || 1; fx /= l; fz /= l; const sx = -fz, sz = fx;
  for (let dj = -2; dj <= 2; dj++) for (let di = -2; di <= 2; di++) {
    const i = ci + di, j = cj + dj, k = j * n + i, s = M.soft[k]; if (s <= 0) continue;
    const px = M.x0 + i * M.cs - x, pz = M.z0 + j * M.cs - z, lat = Math.abs(px * sx + pz * sz), lon = Math.abs(px * fx + pz * fz);
    if (lon > .32) continue;
    let d = M.depth[k];
    if (lat < .2) {
      const t = settle * s; if (d < t) d += (t - d) * .2;
      d = Math.min(d + add * s * (1 - lat * 2), s * .4);
    } else if (lat < .45) d = Math.max(d - add * s * .35, -.08 * s);
    else continue;
    M.depth[k] = d;
  }
  const dr = M.dirty; dr.i0 = Math.min(dr.i0, ci - 2); dr.i1 = Math.max(dr.i1, ci + 2); dr.j0 = Math.min(dr.j0, cj - 2); dr.j1 = Math.max(dr.j1, cj + 2);
}

// Pose la zone de boue près du gué (aléatoire séparé : ne change rien au reste de l'île).
function createMud(sd) {
  MUD.on = false; HL.fill(0); MUDS.length = 0;
  const RP = W.river; if (!RP.length) return;
  const f = W.ford || RP[Math.floor(RP.length * .7)];
  const rm = mulberry(sd * 31 + 7);
  const R = 20;
  const nearBridge = (x, z) => { const b = W.bridge; if (!b) return false; const dx = x - b.cx, dz = z - b.cz, u = dx * b.ax + dz * b.az, v = dx * b.tx + dz * b.tz; return Math.abs(v) < 7 && u > -b.LA - 20 && u < b.LB + 20; };
  let best = null;
  const tryAt = (p, pen) => {
    const pax = -p.tz, paz = p.tx;
    for (const sg of [-1, 1]) for (const off of [22, 17, 28]) {
      const cx = p.x + pax * sg * (p.w + off), cz = p.z + paz * sg * (p.w + off); let ok = 0, sum = 0, sum2 = 0;
      for (let a = 0; a < 12; a++) for (const r of [0, 6, 12]) {
        const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, h = sample(x, z);
        if (h - wl(x, z) > .25 && Math.hypot(S.dx, S.dz) < .3 && !nearBridge(x, z) && !inGully(x, z, 6) && Math.hypot(x - W.spawn.x, z - W.spawn.z) > R + 8) ok++;
        sum += h; sum2 += h * h;
      }
      const cost = sum2 / 36 - (sum / 36) ** 2 + (off - 22) ** 2 * .01 + pen;
      if (ok >= 26 && (!best || cost < best.cost)) best = { cx, cz, sg, cost, p };
    }
  };
  tryAt(f, 0);
  // repli : ailleurs le long de la rivière, dans la vallée
  if (!best) for (let i = Math.floor(RP.length * .3); i < RP.length * .9; i += 4) if (RP[i].sf > .3) tryAt(RP[i], 5);
  if (!best) return;
  const fp = best.p;
  fillMud(MUD, best.cx, best.cz, R, best.sg, rm, { cx: fp.x, cz: fp.z, tx: fp.tx, tz: fp.tz }, nearBridge);
}

// Remplit une zone : masque mou, relief de base, ornières (piste rut + 2 vieilles traces), terrain abaissé dessous.
function fillMud(M, cx, cz, R, side, rm, fc, nearBridge) {
  const m1 = perlin(rm), m2 = perlin(rm), size = R * 2.8, n = Math.ceil(size / .25) + 1;
  Object.assign(M, { cs: .25, cx, cz, R, side, n, x0: cx - size / 2, z0: cz - size / 2, soft: new Float32Array(n * n), depth: new Float32Array(n * n), base: new Float32Array(n * n) });
  // vieilles traces qui traversent la zone (deux passages au hasard, légèrement courbes)
  const tracks = [0, 1].map(() => { const a = rm() * PI, o = (rm() - .5) * R; return { ca: Math.cos(a), sa: Math.sin(a), o, bend: (rm() - .5) * .04 }; });
  const maskAt = (x, z) => {
    const d = Math.hypot(x - M.cx, z - M.cz) / R + .28 * m1(x / 9, z / 9);
    let m = smooth(1.05, .55, d); if (m <= 0) return 0;
    const h = sample(x, z), sl = Math.hypot(S.dx, S.dz);
    if (wl(x, z) > h - .15 || nearBridge(x, z)) return 0;
    return m * smooth(.32, .12, sl);
  };
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = M.x0 + i * M.cs, z = M.z0 + j * M.cs, k = j * n + i, mk = maskAt(x, z); if (mk <= 0) continue;
    const s = mk * (.78 + .22 * (m2(x / 6, z / 6) * .5 + .5)); M.soft[k] = s;
    // relief de base : ondulations, mottes, cuvettes (flaques) et bosses
    let d = s * (.02 + .05 * (m1(x / 3 + 9, z / 3) * .5 + .5));
    d += s * .04 * m2(x / 1.1 + 3, z / 1.1);
    d += s * .09 * smooth(.3, .75, m1(x / 7 + 20, z / 7));
    d -= s * .06 * smooth(.35, .8, m2(x / 5 - 7, z / 5));
    const rut = (v, depth) => { const a = Math.abs(v); if (a > 1.5) return 0; return depth * Math.exp(-(((a - .78) / .2) ** 2)) - depth * .35 * Math.exp(-(((a - 1.18) / .14) ** 2)) - depth * .35 * Math.exp(-(((a - .38) / .12) ** 2)); };
    const dx = x - fc.cx, dz = z - fc.cz;
    d += s * rut(dx * fc.tx + dz * fc.tz, .12);                                    // ornières de la piste vers le gué
    for (const t of tracks) { const lx = x - M.cx, lz = z - M.cz, along = lx * t.ca + lz * t.sa, across = -lx * t.sa + lz * t.ca - t.o - along * along * t.bend; d += s * rut(across, .08); }
    M.depth[k] = d; M.base[k] = d;
  }
  // abaisse le terrain sous la boue pour qu'il ne la traverse jamais
  const i0 = Math.max(0, Math.floor((M.x0 + HALF) / CS)), i1 = Math.min(N, Math.ceil((M.x0 + size + HALF) / CS)), j0 = Math.max(0, Math.floor((M.z0 + HALF) / CS)), j1 = Math.min(N, Math.ceil((M.z0 + size + HALF) / CS));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const x = -HALF + i * CS, z = -HALF + j * CS, mi = Math.round((x - M.x0) / M.cs), mj = Math.round((z - M.z0) / M.cs);
    if (mi < 1 || mj < 1 || mi >= n - 1 || mj >= n - 1) continue;
    let mk = 0; for (let b2 = -4; b2 <= 4; b2 += 4) for (let a2 = -4; a2 <= 4; a2 += 4) { const q = Math.min(n - 1, Math.max(0, mj + b2)) * n + Math.min(n - 1, Math.max(0, mi + a2)); mk = Math.max(mk, M.soft[q]); }
    if (mk > .01) { const L = .06 + .62 * Math.min(1, mk * 1.4); H[j * NP + i] -= L; HL[j * NP + i] = L; }
  }
  M.dirty = { i0: n, i1: -1, j0: n, j1: -1 };
  M.on = true; MUDS.push(M);
}

// Fonds de vallée : cuvettes de terre ferme loin de l'eau, du départ, du pont et du ravin (aléatoire séparé).
function createValleyMud(sd) {
  if (!MUDS.length) return;
  const rv = mulberry(sd * 31 + 37);
  const nearBridge = (x, z) => { const b = W.bridge; if (!b) return false; const dx = x - b.cx, dz = z - b.cz, u = dx * b.ax + dz * b.az, v = dx * b.tx + dz * b.tz; return Math.abs(v) < 9 && u > -b.LA - 22 && u < b.LB + 22; };
  for (const [slMax, ringMax] of [[.16, .42], [.24, .55]]) {
    const cands = [];
    for (let t = 0; t < 1400; t++) {
      const x = (rv() - .5) * 250, z = (rv() - .5) * 250, h = sample(x, z), sl = Math.hypot(S.dx, S.dz);
      if (h < 1.6 || h > 28 || sl > slMax || nearRiver(x, z, 18) || inGully(x, z, 10) || nearBridge(x, z) || Math.hypot(x - W.spawn.x, z - W.spawn.z) < 45 || (W.ford && Math.hypot(x - W.ford.x, z - W.ford.z) < 42) || inCorniche(x, z, 14)) continue;
      let ring = 0, ok = true;
      for (let a = 0; a < 8 && ok; a++) for (const r of [8, 16]) { const px = x + Math.cos(a * .785) * r, pz = z + Math.sin(a * .785) * r, ph = sample(px, pz); if (ph - wl(px, pz) < .4 || Math.hypot(S.dx, S.dz) > ringMax) ok = false; ring += ph - h; }
      if (ok) cands.push({ x, z, score: ring / 16 });       // > 0 : cuvette
    }
    cands.sort((a, b) => b.score - a.score);
    for (const c of cands) {
      if (MUDS.length >= 3) return;
      if (c.score < -.3 || MUDS.some(M => Math.hypot(M.cx - c.x, M.cz - c.z) < M.R + 34)) continue;
      const ang = rv() * PI, R = lerp(13, 16, rv());
      fillMud({ on: false }, c.x, c.z, R, 1, rv, { cx: c.x, cz: c.z, tx: Math.cos(ang), tz: Math.sin(ang) }, nearBridge);
    }
  }
}

// Génère l'île complète pour une graine. L'ordre des tirages aléatoires est figé :
// le changer modifierait toutes les îles déjà partagées (#ile-N).
export function generate(sd) {
  _rc.clear(); W.seed = sd; MEAD.on = false; W.meadows = []; W.hidden = []; ROCK.on = false; CORN.on = false; W.rock = null; W.planks = null; W.gully = null; W.corniche = null; W.contract = null; W.ridge = []; MUD.on = false; MUDS.length = 0; HL.fill(0); const rnd = mulberry(sd * 9301 + 49297);   // rien de l'île précédente ne doit influencer celle-ci
  const n1 = perlin(rnd), n2 = perlin(rnd), n3 = perlin(rnd);
  const fbm = (x, z) => n1(x, z) * .55 + n2(x * 2.03, z * 2.03) * .28 + n3(x * 4.1, z * 4.1) * .14 + n1(x * 8.3 + 5, z * 8.3) * .06;
  const hFn = (x, z, val = 1, mb = 0) => {
    const wx = x + 30 * n1(x / 70 + 11.3, z / 70 - 4.1), wz = z + 30 * n2(x / 70 - 7.7, z / 70 + 19.2);
    const c = (118 + 14 * n3(x / 45, z / 45)) - Math.hypot(wx, wz);
    const bw = 15 + 13 * (n2(x / 60 + 40, z / 60 - 13) * .5 + .5);
    let b = c < 0 ? Math.max(-9, c * .14) : c < bw ? c / bw * .85 : .85 + (c - bw) * .07;
    if (c < -6) return b;   // au large : collines et détail sont multipliés par 0, inutile de les calculer
    const inl = smooth(bw * .55, bw + 42, c);
    const hills = Math.pow(clamp(fbm(x / 92, z / 92) * .5 + .52, 0, 1), 1.7) * 34 + n3(x / 26, z / 26) * 3.2;
    const det = (n3(x / 8.5 + 3, z / 8.5) * .55 + n1(x / 4.3, z / 4.3) * .2) * (.25 + .75 * inl) * smooth(-6, 4, c);
    return b + (hills + mb) * inl * val + det;
  };

  // --- tracé de la rivière en plan : d'un massif intérieur jusqu'à la côte
  WL.fill(-100); FX.fill(0); FZ.fill(0); W.bridge = null; BR.on = false; W.river = []; W.ford = null; W.crossings = [];
  const th0 = rnd() * 2 * PI, rS = lerp(26, 40, rnd()), sx = Math.sin(th0) * rS, sz = Math.cos(th0) * rS;
  const thm = th0 + (rnd() - .5) * .9; let mr = 60; while (mr < 175 && hFn(Math.sin(thm) * mr, Math.cos(thm) * mr) > -1.5) mr += 2;
  const mx = Math.sin(thm) * mr, mz = Math.cos(thm) * mr, dxm = mx - sx, dzm = mz - sz, dl = Math.hypot(dxm, dzm), pxn = -dzm / dl, pzn = dxm / dl, ph = rnd() * 10;
  let Pl = []; for (let t = 0; t <= 1.0001; t += 1 / 40) { const o = (n1(t * 2.4 + ph, ph) * 18 + n2(t * 6 + ph, 1) * 4) * Math.pow(Math.sin(PI * t), .6); Pl.push([sx + dxm * t + pxn * o, sz + dzm * t + pzn * o]); }
  for (let it = 0; it < 3; it++) { const Q = [Pl[0]]; for (let i = 0; i < Pl.length - 1; i++) { const a = Pl[i], b = Pl[i + 1]; Q.push([a[0] * .75 + b[0] * .25, a[1] * .75 + b[1] * .25], [a[0] * .25 + b[0] * .75, a[1] * .25 + b[1] * .75]); } Q.push(Pl[Pl.length - 1]); Pl = Q; }
  const RP = [{ x: Pl[0][0], z: Pl[0][1], s: 0 }]; for (const [x, z] of Pl) { const l = RP[RP.length - 1], d = Math.hypot(x - l.x, z - l.z); if (d >= 2) RP.push({ x, z, s: l.s + d }); }
  const RL0 = RP[RP.length - 1].s;
  // --- hauteurs (vallée creusée autour de la rivière, massif à la source)
  {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of RP) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    for (let j = 0; j < NP; j++) for (let i = 0; i < NP; i++) {
      const x = -HALF + i * CS, z = -HALF + j * CS, mb = 16 * Math.exp(-((x - sx) ** 2 + (z - sz) ** 2) / 900); let val = 1;
      if (x > x0 - 75 && x < x1 + 75 && z > z0 - 75 && z < z1 + 75) {
        let bd = 1e9, bsn = 0;
        for (let k = 0; k < RP.length - 1; k++) { const a = RP[k], b = RP[k + 1], ex = b.x - a.x, ez = b.z - a.z; let t = ((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez || 1); t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = x - a.x - ex * t, dz = z - a.z - ez * t, d = dx * dx + dz * dz; if (d < bd) { bd = d; bsn = a.s + (b.s - a.s) * t; } }
        val = lerp(1, smooth(7, 72, Math.sqrt(bd)), smooth(RL0 * .1, RL0 * .3, bsn));
      }
      H[j * NP + i] = hFn(x, z, val, mb);
    }
  }
  // --- arête rocheuse : prolonge le massif de la source jusqu'à la côte opposée. Avec la rivière, elle coupe l'île en deux :
  //     on ne change de moitié que par le gué, le pont (ou les planches s'ils sont du bon côté).
  {
    const rr = mulberry(sd * 31 + 51), ux = -dxm / dl, uz = -dzm / dl, RG = [];
    let x = sx, z = sz, a = Math.atan2(ux, uz), len = 0;
    while (len < 420) { RG.push([x, z]); a += (rr() - .5) * .35; a = Math.atan2(ux, uz) + clamp(a - Math.atan2(ux, uz), -.5, .5); x += Math.sin(a) * 4; z += Math.cos(a) * 4; len += 4; if (hFn(x, z) < -3 && len > 40) { for (let e = 0; e < 6; e++) { x += Math.sin(a) * 4; z += Math.cos(a) * 4; RG.push([x, z]); } break; } }
    W.ridge = RG;
    let rx0 = 1e9, rx1 = -1e9, rz0 = 1e9, rz1 = -1e9; for (const [x, z] of RG) { rx0 = Math.min(rx0, x); rx1 = Math.max(rx1, x); rz0 = Math.min(rz0, z); rz1 = Math.max(rz1, z); }
    const ri0 = Math.max(0, Math.floor((rx0 - 12 + HALF) / CS)), ri1 = Math.min(N, Math.ceil((rx1 + 12 + HALF) / CS)), rj0 = Math.max(0, Math.floor((rz0 - 12 + HALF) / CS)), rj1 = Math.min(N, Math.ceil((rz1 + 12 + HALF) / CS));
    for (let j = rj0; j <= rj1; j++) for (let i = ri0; i <= ri1; i++) {
      const px = -HALF + i * CS, pz = -HALF + j * CS; let bd = 1e9, bt = 0;
      for (let k = 0; k < RG.length - 1; k++) { const A = RG[k], B = RG[k + 1], ex = B[0] - A[0], ez = B[1] - A[1]; let t = ((px - A[0]) * ex + (pz - A[1]) * ez) / (ex * ex + ez * ez); t = t < 0 ? 0 : t > 1 ? 1 : t; const ddx = px - A[0] - ex * t, ddz = pz - A[1] - ez * t, d = ddx * ddx + ddz * ddz; if (d < bd) { bd = d; bt = k + t; } }
      const d = Math.sqrt(bd); if (d > 11) continue;
      const k = j * NP + i, top = 11 + 4 * Math.sin(bt * .7) + 2 * Math.sin(bt * 2.3);
      H[k] = Math.max(H[k], H[k] * .3 + top * (1 - smooth(1.5, 10, d)) + Math.max(0, H[k]) * .7 * (1 - smooth(1.5, 10, d)));
    }
  }
  // --- profil de la rivière : surface toujours descendante
  let sfv = 0;
  RP.forEach((p, i) => { const ht = sample(p.x, p.z); sfv = Math.max(0, Math.min(i ? sfv - .015 : ht - .4, ht - .45)); p.sf = sfv; });
  const RL = RL0 || 1; let Lin = 0; for (const p of RP) if (p.sf > .3) Lin = p.s;
  const sF = Lin * .84;
  RP.forEach((p, i) => {
    const a = RP[Math.max(0, i - 1)], b = RP[Math.min(RP.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    p.tx = (b.x - a.x) / l; p.tz = (b.z - a.z) / l;
    const fb = Math.exp(-(((p.s - sF) / 7) ** 2)); p.fb = fb;
    p.w = (2.2 + 2.4 * smooth(0, RL * .55, p.s)) * (1 + .8 * fb);
    p.dep = lerp(lerp(1.2, 1.5, smooth(RL * .02, RL * .12, p.s)), .4, fb);   // profonde presque partout : on ne la franchit qu'au gué ou au pont
    p.bed = p.sf - p.dep; p.bs = lerp(.5, .2, fb);
    p.fl = .9 + clamp((a.sf - b.sf) / l * 25, 0, 2.5);
  });
  W.river = RP;
  // --- creusement du lit, niveau d'eau, courant (rejoué plus tard autour du passage profond)
  const carve = (x0, x1, z0, z1) => {
    const i0 = Math.max(0, Math.floor((x0 - 40 + HALF) / CS)), i1 = Math.min(N, Math.ceil((x1 + 40 + HALF) / CS)), j0 = Math.max(0, Math.floor((z0 - 40 + HALF) / CS)), j1 = Math.min(N, Math.ceil((z1 + 40 + HALF) / CS));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = -HALF + i * CS, z = -HALF + j * CS; let bd = 1e9, bi = 0, bt = 0;
      for (let k = 0; k < RP.length - 1; k++) { const a = RP[k], b = RP[k + 1], ex = b.x - a.x, ez = b.z - a.z; let t = ((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez || 1); t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = x - a.x - ex * t, dz = z - a.z - ez * t, d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = k; bt = t; } }
      const a = RP[bi], b = RP[bi + 1] || a, d = Math.sqrt(bd), I = f => a[f] + (b[f] - a[f]) * bt;
      const w = I('w'), sf = I('sf'), bed = I('bed'), bs = I('bs'), k = j * NP + i, h0 = H[k];
      if ((sf < .02 && h0 < bed) || d > w + 50) continue;   // le chenal se creuse aussi dans les lagunes au niveau de la mer
      let h; if (d < w) h = Math.min(h0, bed + (sf + .12 - bed) * (d / w) ** 2); else { h = Math.min(h0, sf + .12 + (d - w) * bs); if (d < w + 2.5) h = Math.max(h, sf + .12); }
      H[k] = h;
      if (d < w + .6 && sf > .02) WL[k] = sf;
      if (d < w + 3) { const f = I('fl'); FX[k] = I('tx') * f; FZ[k] = I('tz') * f; }
    }
  };
  { let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of RP) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); } carve(x0, x1, z0, z1); }
  // --- estuaire : chenal profond à l'embouchure, on ne contourne plus la rivière par la plage
  if (RP.length > 2) {
    const m = RP[RP.length - 1], pm = RP[RP.length - 3], ex = m.x - pm.x, ez = m.z - pm.z, el = Math.hypot(ex, ez) || 1, ux = ex / el, uz = ez / el;
    for (let j = 0; j < NP; j++) for (let i = 0; i < NP; i++) {
      const x = -HALF + i * CS, z = -HALF + j * CS, dx = x - m.x, dz = z - m.z, s2 = dx * ux + dz * uz, a = Math.abs(dx * -uz + dz * ux);
      if (s2 < -14 || s2 > 40) continue;
      const hw = m.w + 2.5 + Math.max(0, s2) * .15; if (a > hw + 3) continue;
      const k = j * NP + i, lvl = -1.7 - Math.max(0, s2) * .03, f = 1 - smooth(hw, hw + 3, a);
      if (H[k] > lvl) H[k] = H[k] + (lvl - H[k]) * f * smooth(-14, -6, s2);
    }
  }
  // --- gué et pont
  const idx = s => { let b = 0; for (let i = 0; i < RP.length; i++) if (Math.abs(RP[i].s - s) < Math.abs(RP[b].s - s)) b = i; return b; };
  if (Lin > 40) {
    const f = RP[idx(sF)]; if (f.sf > .3) { W.ford = f; W.crossings.push({ cx: f.x, cz: f.z, ax: -f.tz, az: f.tx, tx: f.tx, tz: f.tz, LA: f.w + .5, LB: f.w + .5 }); }
    let bb = null;
    for (let pass = 0; pass < 2 && !bb; pass++) for (let i = 2; i < RP.length - 2; i++) {
      const p = RP[i]; if (p.sf < 1 || RP[i - 1].sf - RP[i + 1].sf > .4 || p.s < Lin * .18 || p.s > Lin * .78 || (W.ford && Math.abs(p.s - W.ford.s) < (pass ? 14 : 22))) continue;
      const ax = -p.tz, az = p.tx, ends = [];
      for (const sg of [-1, 1]) { let u = p.w + 1; while (u < p.w + 9 && sample(p.x + ax * u * sg, p.z + az * u * sg) < p.sf + 1.1) u += .5; ends.push(u); }
      const hA = sample(p.x - ax * ends[0], p.z - az * ends[0]), hB = sample(p.x + ax * ends[1], p.z + az * ends[1]);
      // sorties praticables : pas de mur au bout du tablier
      const exA = Math.abs(sample(p.x - ax * (ends[0] + 6), p.z - az * (ends[0] + 6)) - hA) / 6, exB = Math.abs(sample(p.x + ax * (ends[1] + 6), p.z + az * (ends[1] + 6)) - hB) / 6;
      if (Math.max(exA, exB) > .32) continue;
      const cost = Math.abs(hA - hB) + .3 * (ends[0] + ends[1]) + .05 * Math.abs(p.s - Lin * .45) + 6 * (exA + exB);
      if (!bb || cost < bb.cost) bb = { cost, p, ax, az, LA: ends[0], LB: ends[1], hA, hB };
    }
    if (bb) {
      const { p, ax, az, LA, LB, hA, hB } = bb, Lt = LA + LB, base = u => hA + (hB - hA) * (u + LA) / Lt, arch = Math.max(.35, p.sf + 1.45 - base(0));
      W.bridge = { cx: p.x, cz: p.z, ax, az, tx: p.tx, tz: p.tz, LA, LB, hw: 1.75, w: p.w, bed: p.bed, y: u => base(u) + arch * Math.sin(PI * clamp((u + LA) / Lt, 0, 1)) };
      const n = Math.max(6, Math.round(Lt / 1.1) + 1);
      Object.assign(BR, { on: true, broken: false, n, u0: -LA, du: Lt / (n - 1), d: new Float32Array(n), dv: new Float32Array(n), r: new Float32Array(n), rv: new Float32Array(n), fz: new Float32Array(n), tq: new Float32Array(n) });
      W.crossings.push(W.bridge);
    }
  }
  placeGully(sd);
  placeCorniche(sd);
  // --- facettes : type de sol et couleur par triangle
  const tri = N * N * 2, pos = new Float32Array(tri * 9), nor = new Float32Array(tri * 9), col = new Float32Array(tri * 9);
  const C = {}; ['d0e0b4', '2a6a73', 'c9b27c', 'ead7a2', '6f9a45', '8db35a', 'a6a560', '8c7550', '8a8580', 'aaa59b', 'a39a86', '3d6f6a', '9b7f55'].forEach(h => C[h] = new Color('#' + h));
  const tc = new Color(); let q = 0;
  const colorFor = (ha, ny, cx, cz, k) => {
    const nv = n2(cx / 16, cz / 16), jit = 1 + (rnd() - .5) * .09; let t;
    const wv = wl(cx, cz);
    if (wv > .01 && ha < wv - .04) { t = 6; tc.copy(C.a39a86).lerp(C['3d6f6a'], clamp((wv - ha) / 1.8, 0, 1)); }
    else if (ha > wv + .05 && ny > .8 && onRoad(cx, cz)) { t = 4; tc.copy(C['9b7f55']); }
    else if (ha < -0.12) { t = 0; tc.copy(C.d0e0b4).lerp(C['2a6a73'], clamp(-ha / 7, 0, 1)); }
    else if (ha < .13) { t = 1; tc.copy(C.c9b27c); }
    else if (ny < .72) { t = 5; tc.copy(C['8a8580']).lerp(C.aaa59b, clamp((ha - 10) / 20, 0, 1)); }
    else if (ha < 1.5 + nv * .9 && ny > .8) { t = 2; tc.copy(C.ead7a2); }
    else if (ny < .83) { t = 4; tc.copy(C['8c7550']); }
    else if (ha > 26) { t = 5; tc.copy(C.aaa59b); }
    else { t = 3; tc.copy(C['6f9a45']).lerp(C['8db35a'], nv * .5 + .5).lerp(C.a6a560, clamp((ha - 14) / 12, 0, 1) * .8); }
    TT[k] = t; tc.multiplyScalar(jit); return tc;
  };
  const put = (ax, ay, az_, bx, by, bz, cx, cy, cz, nx, ny, nz, c) => {
    pos[q] = ax; pos[q + 1] = ay; pos[q + 2] = az_; pos[q + 3] = bx; pos[q + 4] = by; pos[q + 5] = bz; pos[q + 6] = cx; pos[q + 7] = cy; pos[q + 8] = cz;
    for (let o = 0; o < 9; o += 3) { nor[q + o] = nx; nor[q + o + 1] = ny; nor[q + o + 2] = nz; col[q + o] = c.r; col[q + o + 1] = c.g; col[q + o + 2] = c.b; } q += 9;
  };
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const x0 = -HALF + i * CS, z0 = -HALF + j * CS, x1 = x0 + CS, z1 = z0 + CS, k = j * NP + i;
    const h00 = H[k], h10 = H[k + 1], h01 = H[k + NP], h11 = H[k + NP + 1];
    let dx = (h10 - h00) / CS, dz = (h01 - h00) / CS, l = Math.hypot(dx, 1, dz);
    put(x0, h00, z0, x0, h01, z1, x1, h10, z0, -dx / l, 1 / l, -dz / l, colorFor((h00 + h01 + h10) / 3, 1 / l, x0 + CS / 3, z0 + CS / 3, (j * N + i) * 2));
    dx = (h11 - h01) / CS; dz = (h11 - h10) / CS; l = Math.hypot(dx, 1, dz);
    put(x1, h10, z0, x0, h01, z1, x1, h11, z1, -dx / l, 1 / l, -dz / l, colorFor((h10 + h01 + h11) / 3, 1 / l, x1 - CS / 3, z1 - CS / 3, (j * N + i) * 2 + 1));
  }
  W.geo = { pos, nor, col };

  // --- point de départ : sur la plage, face à l'intérieur
  W.spawn = { x: 0, z: 0, yaw: 0 };
  for (let tries = 0; tries < 200; tries++) {
    const a = rnd() * 2 * PI; let r = 165, ok = false;
    while (r > 10) { const x = Math.sin(a) * r, z = Math.cos(a) * r; if (sample(x, z) > .45) { ok = true; break; } r -= 1; }
    if (!ok) continue; r -= 4; const x = Math.sin(a) * r, z = Math.cos(a) * r; const h = sample(x, z);
    if (h < 1.3 && Math.hypot(S.dx, S.dz) < .12 && h - wl(x, z) > .4 && !nearRiver(x, z, 8) && !inGully(x, z, 25)) { W.spawn = { x, z, yaw: Math.atan2(-x, -z) }; break; }
  }
  // --- obstacles fixes : poteaux du pont, balises du gué
  W.obstacles = []; W.fordMarks = [];
  const b = W.bridge;
  if (b) {
    // suspentes au bord du tablier (garde-corps) et pieds des pylônes
    for (let i = 1; i < BR.n - 1; i++) { const u = BR.u0 + i * BR.du; for (const s2 of [-1, 1]) W.obstacles.push({ x: b.cx + b.ax * u + b.tx * s2 * (b.hw + .08), z: b.cz + b.az * u + b.tz * s2 * (b.hw + .08), r: .07, top: b.y(u) + 3 }); }
    for (const u of [-b.LA - .3, b.LB + .3]) for (const s2 of [-1, 1]) W.obstacles.push({ x: b.cx + b.ax * u + b.tx * s2 * (b.hw + .3), z: b.cz + b.az * u + b.tz * s2 * (b.hw + .3), r: .22, top: b.y(u) + 6 });
  }
  for (const fd of [W.ford]) if (fd) {   // balises du gué
    const ax = -fd.tz, az = fd.tx;
    for (const sg of [-1, 1]) for (const off of [-3.4, 3.4]) {
      const u = fd.w + 1.8, x = fd.x + ax * u * sg + fd.tx * off, z = fd.z + az * u * sg + fd.tz * off, h = sample(x, z);
      if (h < wl(x, z) + .1) continue;
      W.fordMarks.push({ x, z, h }); W.obstacles.push({ x, z, r: .12, top: h + 3 });
    }
  }
  // --- décor : arbres, palmiers, rochers (positions, échelles, teinte)
  const place = (kind, count, test, rad, sMin, sMax) => {
    const rock = kind === 'rock', out = W.decor[kind] = []; let n = 0;
    for (let a = 0; a < count * 40 && n < count; a++) {
      const x = (rnd() - .5) * 300, z = (rnd() - .5) * 300, h = sample(x, z), sl = Math.hypot(S.dx, S.dz), t = S.t;
      if (Math.hypot(x - W.spawn.x, z - W.spawn.z) < 12 || !test(h, sl, t, x, z)) continue;
      if (wl(x, z) > h - .4 || nearRiver(x, z, 2.5) || nearCross(x, z) || inGully(x, z, 2.5) || inCorniche(x, z, 1)) continue;
      if (W.obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + rad * 1.6)) continue;
      const s = lerp(sMin, sMax, rnd()), ry = rnd() * 2 * PI;
      const sy = rock ? s * lerp(.5, .85, rnd()) : s;
      const sxx = s * (rock ? lerp(.9, 1.4, rnd()) : 1);
      out.push({ x, y: h - (rock ? s * .25 : .25), z, ry, sx: sxx, sy, sz: s, l: lerp(.85, 1.1, rnd()) }); n++;
      W.obstacles.push({ x, z, r: rad * s, top: h + (rock ? sy * .75 : 6), d: 1 });
    }
  };
  const forest = (x, z) => n1(x / 48 + 20, z / 48) > -0.05;
  place('pine', 170, (h, sl, t, x, z) => t === 3 && h > 3 && sl < .55 && forest(x, z), .42, .8, 1.35);
  place('oak', 90, (h, sl, t) => (t === 3 || t === 4) && h > 2 && h < 20 && sl < .6, .45, .85, 1.3);
  place('palm', 38, (h, sl, t) => t === 2 && h > .55 && h < 1.8, .35, .9, 1.25);
  place('rock', 70, (h, sl, t) => (t === 5 || t === 4 || (t === 2 && rnd() < .15)) && h > .3, .95, .6, 2.2);
  // --- perchoirs des goélands sur la plage
  W.perches = [];
  for (let a = 0; a < 4000 && W.perches.length < 40; a++) {
    const x = (rnd() - .5) * 300, z = (rnd() - .5) * 300, h = sample(x, z);
    if (S.t === 2 && h > .45 && h < 1.4 && wl(x, z) < h - .3 && !nearRiver(x, z, 5) && !inGully(x, z, 2)) W.perches.push(new Vector3(x, h, z));
  }
  // --- boue : après tout le reste, avec son propre aléatoire
  createMud(sd); createValleyMud(sd);
  if (MUDS.length) {
    const inMud = (x, z, m) => MUDS.some(M => { const i = Math.round((x - M.x0) / M.cs), j = Math.round((z - M.z0) / M.cs); if (i < 0 || j < 0 || i >= M.n || j >= M.n) return false; for (let b2 = -m; b2 <= m; b2++) for (let a2 = -m; a2 <= m; a2++) { const q = Math.min(M.n - 1, Math.max(0, j + b2)) * M.n + Math.min(M.n - 1, Math.max(0, i + a2)); if (M.soft[q] > .03) return true; } return false; });
    for (const k in W.decor) W.decor[k] = W.decor[k].filter(d => !inMud(d.x, d.z, 6));
    W.obstacles = W.obstacles.filter(o => !o.d || !inMud(o.x, o.z, 6));
    W.perches = W.perches.filter(p => !inMud(p.x, p.z, 4));
    // facettes du terrain abaissé
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = j * NP + i; if (!(HL[k] || HL[k + 1] || HL[k + NP] || HL[k + NP + 1])) continue;
      const h00 = H[k], h10 = H[k + 1], h01 = H[k + NP], h11 = H[k + NP + 1], q0 = (j * N + i) * 18;
      let dx = (h10 - h00) / CS, dz = (h01 - h00) / CS, l = Math.hypot(dx, 1, dz);
      pos[q0 + 1] = h00; pos[q0 + 4] = h01; pos[q0 + 7] = h10;
      for (let v = 0; v < 3; v++) { nor[q0 + v * 3] = -dx / l; nor[q0 + v * 3 + 1] = 1 / l; nor[q0 + v * 3 + 2] = -dz / l; }
      dx = (h11 - h01) / CS; dz = (h11 - h10) / CS; l = Math.hypot(dx, 1, dz);
      pos[q0 + 10] = h10; pos[q0 + 13] = h01; pos[q0 + 16] = h11;
      for (let v = 3; v < 6; v++) { nor[q0 + v * 3] = -dx / l; nor[q0 + v * 3 + 1] = 1 / l; nor[q0 + v * 3 + 2] = -dz / l; }
    }
  }
  placeContract(sd);
  placeRocks(sd);
  placeAnchors(sd);
  placeMeadows(sd);
  return W;
}

// Ravin sec franchi par deux planches à l'écartement des roues (aléatoire séparé).
// Il suit la pente (comme un ravinement) : les deux berges du passage sont à la même hauteur.
const GL = 24, GD = 3.6, GWF = 2.1, GWT = 2.5, PL = 5.3;   // parois quasi verticales : un seul pas de grille entre le fond et la berge
function placeGully(sd) {
  W.gully = null; W.planks = null;
  const rg = mulberry(sd * 31 + 23); let best = null;
  const farCross = (x, z) => !W.crossings.some(c => { const [u, v] = crossUV(c, x, z); return Math.abs(v) < 30 && u > -c.LA - 30 && u < c.LB + 30; });
  for (let t = 0; t < 1800 && !(t >= 900 && best); t++) {
    const relax = t >= 900, x = (rg() - .5) * 260, z = (rg() - .5) * 260, h = sample(x, z), sl = Math.hypot(S.dx, S.dz);
    if (h < 3.5 || h > 34 || sl > (relax ? .3 : .2) || nearRiver(x, z, relax ? 11 : 16) || !farCross(x, z)) continue;
    const ang = sl > .04 ? Math.atan2(-S.dx, -S.dz) : rg() * 2 * PI, gx = Math.sin(ang), gz = Math.cos(ang), nx = gz, nz = -gx;
    let ok = true, rough = 0;
    for (let s2 = -GL; s2 <= GL && ok; s2 += 4) for (const a of [-PL - 2, 0, PL + 2]) {
      const px = x + gx * s2 + nx * a, pz = z + gz * s2 + nz * a, ph = sample(px, pz);
      if (ph - wl(px, pz) < (a ? 1 : GD + .5) || Math.hypot(S.dx, S.dz) > (relax ? .7 : .55) || nearRiver(px, pz, relax ? 4 : 6) || !farCross(px, pz)) ok = false;
    }
    if (!ok) continue;
    const hA = sample(x - nx * PL, z - nz * PL), hB = sample(x + nx * PL, z + nz * PL);
    // abords plats sur 9 m de chaque côté : on arrive droit, sans dévers ni marche
    let side = 0;
    for (const a of [-PL - 9, -PL - 6, -PL - 3, -PL + 1, PL - 1, PL + 3, PL + 6, PL + 9]) {
      const ph = sample(x + nx * a, z + nz * a), line = hA + (hB - hA) * (a + PL) / (2 * PL);
      rough += Math.abs(ph - line) * (Math.abs(a) < PL + 4 ? 1 : .4); side = Math.max(side, Math.abs(S.dx * gx + S.dz * gz), Math.abs(S.dx * nx + S.dz * nz) * .7);
    }
    if (side > (relax ? .3 : .2)) continue;
    const cost = Math.abs(hA - hB) * 2 + rough + Math.abs(h - 9) * .05;
    if (Math.abs(hA - hB) < (relax ? .9 : .6) && rough < (relax ? 4.5 : 3) && (!best || cost < best.cost)) best = { cost, x, z, gx, gz, nx, nz, hA, hB };
  }
  if (!best) return;
  const { x, z, gx, gz, nx, nz, hA, hB } = best;
  W.gully = { cx: x, cz: z, gx, gz, nx, nz, L: GL, D: GD, wt: GWT };
  // creusement : fond plat, parois raides, profondeur qui s'éteint aux deux bouts
  const r = GL + 2, i0 = Math.max(0, Math.floor((x - r + HALF) / CS)), i1 = Math.min(N, Math.ceil((x + r + HALF) / CS)), j0 = Math.max(0, Math.floor((z - r + HALF) / CS)), j1 = Math.min(N, Math.ceil((z + r + HALF) / CS));
  for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
    const px = -HALF + i * CS - x, pz = -HALF + j * CS - z, s2 = px * gx + pz * gz, a = Math.abs(px * nx + pz * nz);
    if (Math.abs(s2) > GL || a > GWT) continue;
    H[j * NP + i] -= GD * (1 - smooth(GWF, GWT, a)) * (1 - smooth(GL - 9, GL, Math.abs(s2)));
  }
  W.planks = { cx: x, cz: z, ax: nx, az: nz, tx: gx, tz: gz, L: PL, off: .78, hw: .28, y0: (hA + hB) / 2 + .16, sl: (hB - hA) / (2 * PL) };
}

// Praticabilité grossière (cases de 1,6 m) : pente < 0,6, eau < 0,95 m. Avec block, le gué, le pont et les planches sont fermés.
// Renvoie la distance (m) depuis (x, z) pour chaque case, Infinity si inaccessible.
// petit cache par île : la même requête (dépôt ouvert / fermé, route) n'est calculée qu'une fois
const _rc = new Map();
export function reachFrom(x, z, block) { const key = W.seed + ':' + x + ':' + z + ':' + block; let r = _rc.get(key); if (!r) { if (_rc.size > 6) _rc.clear(); r = reachFrom0(x, z, block); _rc.set(key, r); } return r; }
function reachFrom0(x, z, block) {
  const pass = new Uint8Array(N * N), D = new Float32Array(N * N).fill(Infinity), b = W.bridge, f = W.ford, pk = W.planks;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const cx = -HALF + (i + .5) * CS, cz = -HALF + (j + .5) * CS, h = sample(cx, cz), sl = Math.hypot(S.dx, S.dz);
    let ok = wl(cx, cz) - h < .95 && sl < .5;
    if (block) {
      if (f && Math.hypot(cx - f.x, cz - f.z) < f.w + 9) ok = false;
      if (pk && Math.hypot(cx - pk.cx, cz - pk.cz) < pk.L + 3) ok = false;
      if (b) { const dx = cx - b.cx, dz = cz - b.cz, u = dx * b.ax + dz * b.az, v = dx * b.tx + dz * b.tz; if (Math.abs(v) < b.hw + 3 && u > -b.LA - 3 && u < b.LB + 3) ok = false; }
    }
    pass[j * N + i] = ok ? 1 : 0;
  }
  const si = Math.floor((x + HALF) / CS), sj = Math.floor((z + HALF) / CS); if (si < 0 || sj < 0 || si >= N || sj >= N) return D;
  const q = new Int32Array(N * N); let qh = 0, qt = 0; q[qt++] = sj * N + si; D[sj * N + si] = 0;
  while (qh < qt) { const c = q[qh++], ci = c % N, cj = (c / N) | 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { if (!di && !dj) continue; const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue; const n = nj * N + ni; if (!pass[n]) continue; const nd = D[c] + (di && dj ? 1.414 : 1) * CS; if (nd < D[n] - .01) { if (D[n] === Infinity) q[qt++] = n; D[n] = nd; } } }
  return D;
}
export const cellOf = (x, z) => Math.max(0, Math.min(N - 1, Math.floor((z + HALF) / CS))) * N + Math.max(0, Math.min(N - 1, Math.floor((x + HALF) / CS)));

// Contrat : dépôt sur la plage près du départ, camp sur l'autre rive, jerricans, points de vue (aléatoire séparé).
export const riverSide = (x, z) => { let b = null, bd = 1e18; for (const p of W.river) { const d = (p.x - x) ** 2 + (p.z - z) ** 2; if (d < bd) { bd = d; b = p; } } return b ? Math.sign((x - b.x) * -b.tz + (z - b.z) * b.tx) || 1 : 1; };
export const BRIDGE_LIMIT = 2600, CARGO_KG = 650;
function placeContract(sd) {
  const rc = mulberry(sd * 31 + 41), sp = W.spawn, fx = Math.sin(sp.yaw), fz = Math.cos(sp.yaw);
  const free = (x, z, r) => !W.obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + r);
  const flat = (x, z, r, mx) => { for (let a = 0; a < 8; a++) { sample(x + Math.cos(a * .785) * r, z + Math.sin(a * .785) * r); if (Math.hypot(S.dx, S.dz) > mx) return false; } sample(x, z); return Math.hypot(S.dx, S.dz) < mx; };
  const clearAround = (x, z, r) => { for (const k in W.decor) W.decor[k] = W.decor[k].filter(d => Math.hypot(d.x - x, d.z - z) > r); W.obstacles = W.obstacles.filter(o => !o.d || Math.hypot(o.x - x, o.z - z) > r); };
  // dépôt : à quelques mètres devant le départ, sur sol plat hors de l'eau
  let dock = null;
  for (let t = 0; t < 400; t++) { const d = 7 + t * .06, a = (rc() - .5) * (t < 60 ? 1.4 : 6.28), x = sp.x + Math.sin(sp.yaw + a) * d, z = sp.z + Math.cos(sp.yaw + a) * d, h = sample(x, z); if (h - wl(x, z) > .4 && flat(x, z, 3, t < 200 ? .14 : .2) && !inGully(x, z, 4)) { dock = { x, z }; break; } }
  // repli : la case plate la plus proche, accessible depuis le départ
  const scanBest = (score) => { let b = null; for (let c = 0; c < N * N; c++) { const x = -HALF + (c % N + .5) * CS, z = -HALF + ((c / N | 0) + .5) * CS, v = score(x, z, c); if (v !== null && (!b || v < b.v)) b = { x, z, v }; } return b; };
  if (!dock) { const Ds = reachFrom(sp.x, sp.z, false); dock = scanBest((x, z, c) => { if (!(Ds[c] < 60)) return null; const h = sample(x, z); return h - wl(x, z) > .4 && flat(x, z, 3, .22) && !inGully(x, z, 4) ? Ds[c] : null; }) || { x: sp.x + fx * 10, z: sp.z + fz * 10 }; }
  clearAround(dock.x, dock.z, 8);
  // camp : il faut passer par le gué, le pont ou les planches pour l'atteindre (contournement fermé, ou au moins deux fois plus long)
  const Dopen = reachFrom(dock.x, dock.z, false), Dblk = reachFrom(dock.x, dock.z, true); let camp = null, best = null;
  for (const [fl, nr, tries] of [[.14, 20, 2500], [.2, 12, 4000], [.28, 7, 6000]]) {
    for (let t = 0; t < tries; t++) {
      const x = (rc() - .5) * 290, z = (rc() - .5) * 290, h = sample(x, z);
      if (h < 1.2 || h > 30 || h - wl(x, z) < 1 || !flat(x, z, fl > .25 ? 4 : 6, fl) || nearRiver(x, z, nr) || inGully(x, z, 10) || zoneAt(x, z, -60)) continue;
      if (W.bridge && Math.hypot(x - W.bridge.cx, z - W.bridge.cz) < 35) continue;
      const c = cellOf(x, z), dO = Dopen[c], dB = Dblk[c]; if (!(dO < 600) || dO < 120) continue;
      const ratio = dB === Infinity ? 99 : dB / dO; if (ratio < 1.25) continue;
      const cost = -Math.min(ratio, 4) * 2 + Math.abs(dO - 260) * .01 + Math.hypot(S.dx, S.dz) * 5;
      if (!best || cost < best.cost) best = { x, z, cost, ratio, dO };
    }
    if (best && best.ratio > 3) break;
  }
  camp = best;
  // repli : la case accessible et plate où le contournement est le plus long (balayage complet, déterministe)
  if (!camp) camp = scanBest((x, z, c) => { const dO = Dopen[c]; if (!(dO < 600) || dO < 80) return null; const h = sample(x, z); if (h < 1.2 || h - wl(x, z) < 1 || nearRiver(x, z, 7) || inGully(x, z, 10) || zoneAt(x, z, -40) || !flat(x, z, 4, .26)) return null; const r = Dblk[c] === Infinity ? 99 : Dblk[c] / dO; return -Math.min(r, 4) * 2 + Math.abs(dO - 240) * .01; });
  if (!camp) camp = scanBest((x, z, c) => Dopen[c] < 600 && Dopen[c] > 40 && flat(x, z, 3, .3) ? -Dopen[c] : null) || { x: dock.x, z: dock.z };
  clearAround(camp.x, camp.z, 10);
  W.obstacles.push({ x: camp.x + 6.5, z: camp.z + 3, r: 1.6, top: sample(camp.x + 6.5, camp.z + 3) + 2.2, d: 2 }, { x: camp.x - 6, z: camp.z + 4.5, r: 1.6, top: sample(camp.x - 6, camp.z + 4.5) + 2.2, d: 2 });   // tentes
  // jerricans : trois, répartis (près du gué, à mi-chemin, côté camp), hors boue et hors eau
  const jer = [];
  const aims = [W.ford ? { x: W.ford.x, z: W.ford.z } : { x: (dock.x + camp.x) / 2, z: (dock.z + camp.z) / 2 }, { x: (dock.x * .6 + camp.x * .4), z: (dock.z * .6 + camp.z * .4) }, { x: camp.x * .7 + dock.x * .3, z: camp.z * .7 + dock.z * .3 }];
  for (const a of aims) for (let t = 0; t < 200; t++) {
    const r = 12 + rc() * 30, an = rc() * 2 * PI, x = a.x + Math.cos(an) * r, z = a.z + Math.sin(an) * r, h = sample(x, z);
    if (h - wl(x, z) < .6 || Math.hypot(S.dx, S.dz) > .3 || zoneAt(x, z, -12) || inGully(x, z, 3) || nearRiver(x, z, 4) || !free(x, z, 2) || jer.some(j => Math.hypot(j.x - x, j.z - z) < 40)) continue;
    jer.push({ x, z, taken: false }); break;
  }
  // points de vue : sommets dégagés (cairn) qui dévoilent la carte autour
  const views = [];
  if (W.corniche) { const t0 = W.corniche.top; views.push({ x: t0.x, z: t0.z, h: sample(t0.x, t0.z), seen: false, corniche: true }); clearAround(t0.x, t0.z, 3); W.obstacles.push({ x: t0.x, z: t0.z, r: .6, top: t0.h + 1.8, d: 2 }); }
  for (let t = 0; t < 2500 && views.length < 3; t++) {
    const x = (rc() - .5) * 260, z = (rc() - .5) * 260, h = sample(x, z);
    if (h < 14 || Math.hypot(S.dx, S.dz) > .3 || !free(x, z, 3) || views.some(v => Math.hypot(v.x - x, v.z - z) < 90)) continue;
    let top = true; for (let a = 0; a < 8 && top; a++) if (sample(x + Math.cos(a * .785) * 14, z + Math.sin(a * .785) * 14) > h + .3) top = false;
    if (!top) continue;
    views.push({ x, z, h, seen: false }); clearAround(x, z, 3); W.obstacles.push({ x, z, r: .6, top: h + 1.8, d: 2 });
  }
  W.contract = { dock, camp, jer, views, need: 2, kg: CARGO_KG, route: best ? { ratio: best.ratio, len: best.dO } : null };
}

// Route praticable du dépôt au camp (cases de 1,6 m), en descendant le champ de distances.
export function routePath(a, b) {
  const D = reachFrom(a.x, a.z, false), out = []; let c = cellOf(b.x, b.z); if (D[c] === Infinity) return out;
  for (let it = 0; it < 3000 && D[c] > 0; it++) {
    const ci = c % N, cj = (c / N) | 0; let nb = c;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue; const n = nj * N + ni; if (D[n] < D[nb]) nb = n; }
    if (nb === c) break; c = nb; out.push({ x: -HALF + (c % N + .5) * CS, z: -HALF + ((c / N | 0) + .5) * CS, d: D[c] });
  }
  return out.reverse();
}

// Champ de rochers posé en travers de la route du camp, sur une pente douce (aléatoire séparé).
function placeRocks(sd) {
  const k = W.contract; if (!k) return;
  const rr = mulberry(sd * 31 + 61), path = routePath(k.dock, k.camp); if (path.length < 30) return;
  const L = 24, Wd = 15;
  let best = null;
  for (let i = 8; i < path.length - 8; i++) {
    const p = path[i], q = path[Math.min(path.length - 1, i + 5)], ax = q.x - path[i - 5].x, az = q.z - path[i - 5].z, al = Math.hypot(ax, az) || 1, h = sample(p.x, p.z), sl = Math.hypot(S.dx, S.dz);
    if (h - wl(p.x, p.z) < 1 || sl > .3 || nearRiver(p.x, p.z, 12) || inGully(p.x, p.z, 10) || zoneAt(p.x, p.z, -50)) continue;
    if (Math.hypot(p.x - k.dock.x, p.z - k.dock.z) < 30 || Math.hypot(p.x - k.camp.x, p.z - k.camp.z) < 30 || Math.hypot(p.x - W.spawn.x, p.z - W.spawn.z) < 30) continue;
    if (W.bridge && Math.hypot(p.x - W.bridge.cx, p.z - W.bridge.cz) < W.bridge.LA + W.bridge.LB + 12) continue;
    if (W.ford && Math.hypot(p.x - W.ford.x, p.z - W.ford.z) < 25) continue;
    let ok = true; for (let u = -L / 2 - 8; u <= L / 2 + 8 && ok; u += 3) { const x = p.x + ax / al * u, z = p.z + az / al * u; sample(x, z); if (Math.abs(S.dx * ax / al + S.dz * az / al) > .36) ok = false; }
    for (const [u, v] of [[-L / 2, 0], [L / 2, 0], [0, -Wd / 2], [0, Wd / 2]]) { const x = p.x + ax / al * u - az / al * v, z = p.z + az / al * u + ax / al * v, hh = sample(x, z); if (hh - wl(x, z) < .8 || Math.hypot(S.dx, S.dz) > .55 || zoneAt(x, z)) ok = false; }
    if (!ok) continue;
    const cost = Math.abs(sl - .14) * 2 + Math.abs(i / path.length - .55) * .4;
    if (!best || cost < best.cost) best = { cost, x: p.x, z: p.z, ax: ax / al, az: az / al, sl };
  }
  if (!best) return;
  const R = ROCK, size = Math.hypot(L, Wd) + 2, n = Math.ceil(size / R.cs) + 1;
  Object.assign(R, { cx: best.x, cz: best.z, ax: best.ax, az: best.az, L, Wd, n, m: n, x0: best.x - size / 2, z0: best.z - size / 2, hgt: new Float32Array(n * n) });
  // blocs : dômes de 25 à 60 cm, plus serrés au milieu de la bande, sans laisser de ligne droite propre
  const rocks = [], lA = lerp(2, 3.5, rr()), lF = rr() * 6.28, lane = u => lA * Math.sin(u * .22 + lF);   // une ligne sinueuse où les blocs restent bas
  R.lane = { A: lA, F: lF };
  for (let t = 0; t < 1500 && rocks.length < 72; t++) {
    const u = (rr() - .5) * L, v = (rr() - .5) * Wd, edge = 1, dens = 1 - smooth(L * .38, L * .5, Math.abs(u));
    if (rr() > dens) continue;
    const r = lerp(.5, 1.15, rr()), hgt = lerp(.28, .65, rr() ** .8) * (.7 + .3 * edge) * (1 - smooth(.15, .42, best.sl) * .35);   // plus la pente est forte, plus les blocs sont bas
    if (rocks.some(o => Math.hypot(o.u - u, o.v - v) < (o.r + r) * .5)) continue;
    const inLane = 1 - smooth(1.1, 1.9, Math.abs(v - lane(u)));
    rocks.push({ u, v, r, h: hgt * (1 - .62 * inLane), e: lerp(.7, 1.3, rr()), a: rr() * PI });
  }
  for (const o of rocks) { o.ca = Math.cos(o.a); o.sa = Math.sin(o.a); o.R2 = (o.r * (o.e + 1 / o.e)) ** 2; }   // rejet rapide hors de l'ellipse
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = R.x0 + i * R.cs, z = R.z0 + j * R.cs, dx = x - R.cx, dz = z - R.cz, u = dx * R.ax + dz * R.az, v = -dx * R.az + dz * R.ax; let g = 0;
    for (const o of rocks) { const du = u - o.u, dv = v - o.v; if (du * du + dv * dv > o.R2) continue; const ca = o.ca, sa = o.sa, p1 = (du * ca + dv * sa) / o.e, p2 = (-du * sa + dv * ca) * o.e, rr2 = (p1 * p1 + p2 * p2) / (o.r * o.r); if (rr2 < 1) g = Math.max(g, o.h * Math.pow(1 - rr2, .55)); }
    const dl = Math.abs(v - lane(u)); if (dl < 1.35 && Math.abs(u) < L / 2 + 1) g = Math.min(g, .18 + .3 * smooth(.95, 1.35, dl));   // la ligne : blocs plafonnés à 18 cm
    R.hgt[j * n + i] = g;
  }
  R.on = true; R.rocks = rocks.length; W.rock = { cx: R.cx, cz: R.cz };
  // dégager le décor
  const inR = (x, z, m) => { const dx = x - R.cx, dz = z - R.cz, u = dx * R.ax + dz * R.az, v = -dx * R.az + dz * R.ax; return Math.abs(u) < L / 2 + m && Math.abs(v) < Wd / 2 + m; };
  const acc = (x, z) => { const dx = x - R.cx, dz = z - R.cz, u = dx * R.ax + dz * R.az, v = -dx * R.az + dz * R.ax; return Math.abs(v) < 4 && Math.abs(u) < L / 2 + 16; };   // couloir d'accès dégagé
  for (const kk in W.decor) W.decor[kk] = W.decor[kk].filter(d => !inR(d.x, d.z, 1.5) && !acc(d.x, d.z));
  W.obstacles = W.obstacles.filter(o => !o.d || (!inR(o.x, o.z, 1.5) && !acc(o.x, o.z)));
}
export const inRocks = (x, z, m = 0) => { const R = ROCK; if (!R.on) return false; const dx = x - R.cx, dz = z - R.cz, u = dx * R.ax + dz * R.az, v = -dx * R.az + dz * R.ax; return Math.abs(u) < R.L / 2 + m && Math.abs(v) < R.Wd / 2 + m; };

// Corniche : chemin taillé à flanc de colline qui monte en lacet doux vers un sommet (cairn),
// penché vers le vide (dévers 7°), paroi côté amont, à-pic côté aval. Aléatoire séparé, creusé avant les facettes.
function placeCorniche(sd) {
  W.corniche = null;
  const rc = mulberry(sd * 31 + 71), G = () => { const e = .8, h0 = sample(cx, cz); return [(sample(cx + e, cz) - h0) / e, (sample(cx, cz + e) - h0) / e]; };
  let cx = 0, cz = 0, best = null;
  const nearRidge = (x, z, m) => W.ridge.some(p => (p[0] - x) ** 2 + (p[1] - z) ** 2 < m * m);
  for (let t = 0; t < 1400; t++) {
    const tx = (rc() - .5) * 250, tz = (rc() - .5) * 250, th = sample(tx, tz);
    if (th < 10 || th > 46 || Math.hypot(S.dx, S.dz) > .3 || nearRiver(tx, tz, 18) || nearRidge(tx, tz, 13) || inGully(tx, tz, 15)) continue;   // (le départ n'est pas encore connu ici : la plage est loin des sommets)
    let top = true; for (let a = 0; a < 8 && top; a++) if (sample(tx + Math.cos(a * .785) * 10, tz + Math.sin(a * .785) * 10) > th + .2) top = false;
    if (!top) continue;
    // descente en lacet : on suit la courbe de niveau en perdant 14 cm par mètre
    const dirS = rc() < .5 ? 1 : -1, a0 = rc() * 6.28; cx = tx + Math.cos(a0) * 6; cz = tz + Math.sin(a0) * 6;
    let y = sample(cx, cz) - .2; const pts = [{ x: tx, z: tz, y: th - .1 }, { x: cx, z: cz, y }]; let steep = 0, ok = true;
    for (let k = 0; k < 40; k++) {
      let [gx, gz] = G(); const gl = Math.hypot(gx, gz); if (gl < .05) { ok = pts.length > 14; break; }
      const ux = -gz / gl * dirS, uz = gx / gl * dirS; y -= 2 * .14;
      let nx = cx + ux * 2, nz = cz + uz * 2;
      for (let it = 0; it < 3; it++) { const hh = sample(nx, nz), sx = S.dx, sz = S.dz, s2 = sx * sx + sz * sz || 1; nx -= (hh - y) * sx / s2; nz -= (hh - y) * sz / s2; }
      const st = Math.hypot(nx - cx, nz - cz); if (st > 3.5 || st < .8) { ok = pts.length > 14; break; }
      cx = nx; cz = nz; sample(cx, cz); const sl = Math.hypot(S.dx, S.dz);
      if (y < 3 || wl(cx, cz) > y - 1 || nearRiver(cx, cz, 6) || nearRidge(cx, cz, 10) || pts.some((p, i) => i < pts.length - 4 && Math.hypot(p.x - cx, p.z - cz) < 7)) { ok = pts.length > 14; break; }
      if (sl > .33) steep++;
      pts.push({ x: cx, z: cz, y });
      if (sl < .18 && pts.length > 18) break;   // arrivé en bas
    }
    if (!ok || steep < 7) continue;
    const score = steep + pts.length * .3;
    if (!best || score > best.score) best = { score, pts, top: { x: tx, z: tz, h: th } };
  }
  if (!best) return;
  const P = best.pts, HW = 1.9, TILT = .12;
  // aval : côté où le terrain descend, pour chaque segment
  const segs = []; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], ex = b.x - a.x, ez = b.z - a.z, el = Math.hypot(ex, ez) || 1, mx = (a.x + b.x) / 2, mz = (a.z + b.z) / 2, nx = -ez / el, nz = ex / el; const down = sample(mx + nx * 3, mz + nz * 3) < sample(mx - nx * 3, mz - nz * 3) ? 1 : -1; segs.push({ a, b, ex, ez, el, nx: nx * down, nz: nz * down }); }
  // grille fine (25 cm) qui remplace le terrain sous la corniche : chaussée penchée, paroi amont, à-pic aval
  const EX = HW + 3, x0 = Math.min(...P.map(p => p.x)) - EX - 1, x1 = Math.max(...P.map(p => p.x)) + EX + 1, z0 = Math.min(...P.map(p => p.z)) - EX - 1, z1 = Math.max(...P.map(p => p.z)) + EX + 1;
  const cs = .25, n = Math.ceil((x1 - x0) / cs) + 1, m = Math.ceil((z1 - z0) / cs) + 1, hg = new Float32Array(n * m).fill(NaN);
  const near = (x, z) => { let bd = 1e9, bs = null, bt = 0; for (const sg of segs) { let t = ((x - sg.a.x) * sg.ex + (z - sg.a.z) * sg.ez) / (sg.el * sg.el); t = t < 0 ? 0 : t > 1 ? 1 : t; const d = Math.hypot(x - sg.a.x - sg.ex * t, z - sg.a.z - sg.ez * t); if (d < bd) { bd = d; bs = sg; bt = t; } } return { bd, bs, bt }; };
  // segment le plus proche de chaque case : rasterisé segment par segment sur sa boîte englobante
  const nb = new Float64Array(n * m).fill(1e9), ns = new Int16Array(n * m).fill(-1), nt = new Float64Array(n * m);
  segs.forEach((sg, si) => { const ia = Math.max(0, Math.floor((Math.min(sg.a.x, sg.b.x) - EX - x0) / cs)), ib = Math.min(n - 1, Math.ceil((Math.max(sg.a.x, sg.b.x) + EX - x0) / cs)), ja = Math.max(0, Math.floor((Math.min(sg.a.z, sg.b.z) - EX - z0) / cs)), jb = Math.min(m - 1, Math.ceil((Math.max(sg.a.z, sg.b.z) + EX - z0) / cs));
    for (let j = ja; j <= jb; j++) for (let i = ia; i <= ib; i++) { const x = x0 + i * cs, z = z0 + j * cs; let t = ((x - sg.a.x) * sg.ex + (z - sg.a.z) * sg.ez) / (sg.el * sg.el); t = t < 0 ? 0 : t > 1 ? 1 : t; const d = Math.hypot(x - sg.a.x - sg.ex * t, z - sg.a.z - sg.ez * t), k = j * n + i; if (d < nb[k]) { nb[k] = d; ns[k] = si; nt[k] = t; } } });
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) {
    const x = x0 + i * cs, z = z0 + j * cs, kk = j * n + i, bd = nb[kk]; if (bd > EX) continue; const bs = segs[ns[kk]], bt = nt[kk];
    const yr = bs.a.y + (bs.b.y - bs.a.y) * bt, lat = (x - bs.a.x - bs.ex * bt) * bs.nx + (z - bs.a.z - bs.ez * bt) * bs.nz, nat = sample(x, z), e = (Math.abs(lat) - HW) / (EX - HW);
    let h;
    if (Math.abs(lat) <= HW) h = yr - TILT * lat;
    else if (lat > 0) { const edge = yr - TILT * HW; h = Math.min(edge, edge - (lat - HW) * 2.2); h = h + (Math.min(nat, h) - h) * smooth(.55, 1, e); }   // bord puis à-pic
    else { const edge = yr + TILT * HW; h = Math.max(edge, edge + (-lat - HW) * 1.8); h = h + (Math.max(nat, edge) - h) * smooth(.4, 1, e); }                // paroi amont
    hg[j * n + i] = h;
  }
  // le terrain grossier passe sous la corniche
  for (let j = Math.max(0, Math.floor((z0 + HALF) / CS)); j <= Math.min(N, Math.ceil((z1 + HALF) / CS)); j++) for (let i = Math.max(0, Math.floor((x0 + HALF) / CS)); i <= Math.min(N, Math.ceil((x1 + HALF) / CS)); i++) {
    const x = -HALF + i * CS, z = -HALF + j * CS, { bd, bs, bt } = near(x, z); if (bd > HW + 1.4) continue;
    const yr = bs.a.y + (bs.b.y - bs.a.y) * bt; H[j * NP + i] = Math.min(H[j * NP + i], yr - TILT * HW - 1.4);
  }
  Object.assign(CORN, { on: true, x0, z0, n, m, cs, hg });
  W.corniche = { pts: P, top: best.top, len: P.length * 2 };
}

// Points d'ancrage du treuil : arbres, rochers, et des souches posées autour de la boue
// pour qu'on puisse toujours se tirer de la zone (aléatoire séparé, comme la boue).
export const WINCH_LEN = 30;
function placeAnchors(sd) {
  W.decor.stump = []; W.anchors = [];
  const rs = mulberry(sd * 31 + 11);
  for (const M of MUDS) {
    const softAt = (x, z, m) => { let mx = 0; for (const Z of MUDS) { const i = Math.round((x - Z.x0) / Z.cs), j = Math.round((z - Z.z0) / Z.cs); for (let b = -m; b <= m; b++) for (let a = -m; a <= m; a++) { const ii = i + a, jj = j + b; if (ii >= 0 && jj >= 0 && ii < Z.n && jj < Z.n) mx = Math.max(mx, Z.soft[jj * Z.n + ii]); } } return mx; };
    const okAt = (x, z) => { const h = sample(x, z); return h - wl(x, z) > .3 && Math.hypot(S.dx, S.dz) < .55 && softAt(x, z, 3) < .12 && !nearRiver(x, z, 1.5) && !nearCross(x, z) && !W.obstacles.some(o => Math.hypot(o.x - x, o.z - z) < o.r + 1.6); };
    const put = (x, z) => {
      const h = sample(x, z), sc = lerp(.85, 1.25, rs());
      W.decor.stump.push({ x, y: h - .06, z, ry: rs() * 2 * PI, sx: sc, sy: lerp(.8, 1.15, rs()) * sc, sz: sc, l: lerp(.85, 1.08, rs()) });
      W.obstacles.push({ x, z, r: .34 * sc, top: h + .75, d: 1 });
    };
    // une couronne de souches au bord de la zone (10 secteurs)
    const SECT = 10;
    for (let k = 0; k < SECT; k++) for (let t = 0; t < 40; t++) {
      const a = (k + rs()) / SECT * 2 * PI, r = M.R - 3 + rs() * 14, x = M.cx + Math.cos(a) * r, z = M.cz + Math.sin(a) * r;
      if (okAt(x, z)) { put(x, z); break; }
    }
    // puis on comble : chaque point de boue doit avoir un ancrage à moins de 24 m (câble de 30 m)
    const near = (x, z) => { let b = 1e9; for (const o of W.obstacles) if (o.d && o.r > .25) b = Math.min(b, Math.hypot(o.x - x, o.z - z)); return b; };
    for (let pass = 0; pass < 6; pass++) {
      let wx = 0, wz = 0, wd = 0;
      for (let j = 0; j < M.n; j += 6) for (let i = 0; i < M.n; i += 6) { if (M.soft[j * M.n + i] < .3) continue; const x = M.x0 + i * M.cs, z = M.z0 + j * M.cs, d = near(x, z); if (d > wd) { wd = d; wx = x; wz = z; } }
      if (wd <= 24) break;
      let done = false;
      for (let t = 0; t < 120 && !done; t++) { const a = rs() * 2 * PI, r = 4 + rs() * 18, x = wx + Math.cos(a) * r, z = wz + Math.sin(a) * r; if (okAt(x, z)) { put(x, z); done = true; } }
      if (!done) break;
    }
  }
  // quatre souches aux abords des planches : repères du passage et ancrages pour sortir du ravin
  const pk = W.planks;
  if (pk) { const rp = mulberry(sd * 31 + 29); for (const sa of [-1, 1]) for (const sb of [-1, 1]) {
    const u = sa * (PL + 2.2), v = sb * 3.1, x = pk.cx + pk.ax * u + pk.tx * v, z = pk.cz + pk.az * u + pk.tz * v, h = sample(x, z), sc = lerp(.9, 1.15, rp());
    if (h - wl(x, z) < .3) continue;
    W.decor.stump.push({ x, y: h - .06, z, ry: rp() * 2 * PI, sx: sc, sy: sc, sz: sc, l: lerp(.9, 1.05, rp()) }); W.obstacles.push({ x, z, r: .34 * sc, top: h + .75, d: 1 });
  } }
  const D = W.decor;
  for (const d of D.pine) W.anchors.push({ x: d.x, z: d.z, y: d.y + 1.05, kind: 'Pin', r: .2 * d.sx });
  for (const d of D.oak) W.anchors.push({ x: d.x, z: d.z, y: d.y + 1.05, kind: 'Chêne', r: .22 * d.sx });
  for (const d of D.palm) W.anchors.push({ x: d.x, z: d.z, y: d.y + 1.05, kind: 'Palmier', r: .15 * d.sx });
  for (const d of D.rock) W.anchors.push({ x: d.x, z: d.z, y: d.y + d.sy * .55, kind: 'Rocher', r: .8 * d.sx });
  for (const d of D.stump) W.anchors.push({ x: d.x, z: d.z, y: d.y + .5 * d.sy, kind: 'Souche', r: .3 * d.sx });
}

// --- Prairies hautes : plaques d'herbe dense de 1 m (visuel), avec des rochers bas et des souches
//     cachés dedans (relief réel). Jusqu'à trois sur le chemin du contrat, 13 en tout. Aléatoire séparé.
export function meadowAt(x, z) {
  let m = 0;
  for (const p of W.meadows) {
    const dx = x - p.x, dz = z - p.z, d2 = dx * dx + dz * dz; if (d2 > p.r * p.r * 1.6) continue;
    const a = Math.atan2(dz, dx), R = p.r * (1 + .16 * Math.sin(3 * a + p.f1) + .09 * Math.sin(5 * a + p.f2));
    m = Math.max(m, 1 - smooth(R * .72, R, Math.sqrt(d2)));
  }
  return m;
}
function placeMeadows(sd) {
  const rm = mulberry(sd * 31 + 81), K = W.contract;
  const keep = []; if (K) { keep.push([K.dock, 14], [K.camp, 18]); for (const j of K.jer) keep.push([j, 5]); for (const v of K.views) keep.push([v, 5]); }
  keep.push([W.spawn, 14]);
  const okCenter = (x, z, r) => {
    const h = sample(x, z); if (S.t !== 3 || h - wl(x, z) < 1 || Math.hypot(S.dx, S.dz) > .5) return false;
    if (keep.some(([p, m]) => Math.hypot(p.x - x, p.z - z) < r + m) || W.meadows.some(p => Math.hypot(p.x - x, p.z - z) < p.r + r + 4)) return false;
    if (W.crossings.some(c => Math.hypot(c.cx - x, c.cz - z) < r + c.LA + 16) || zoneAt(x, z, -(r / .25 + 8)) || inGully(x, z, r + 6) || inCorniche(x, z, r + 4) || nearRiver(x, z, r * .3)) return false;
    if (ROCK.on && Math.hypot(ROCK.cx - x, ROCK.cz - z) < r + ROCK.L * .6 + 6) return false;
    let g = 0; for (let a = 0; a < 12; a++) { sample(x + Math.cos(a * .52) * r * .8, z + Math.sin(a * .52) * r * .8); if (S.t === 3) g++; }
    return g >= 7;   // surtout de l'herbe autour
  };
  const add = (x, z, r) => W.meadows.push({ x, z, r, f1: rm() * 6.28, f2: rm() * 6.28 });
  // sur le chemin le plus court dépôt → camp (descente du champ de distance)
  if (K) {
    const D = reachFrom(K.dock.x, K.dock.z, false), path = [];
    let c = cellOf(K.camp.x, K.camp.z);
    for (let n = 0; n < 2000 && D[c] > 0 && D[c] < Infinity; n++) {
      const ci = c % N, cj = (c / N) | 0; let b = c;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) { const ni = ci + di, nj = cj + dj; if (ni < 0 || nj < 0 || ni >= N || nj >= N) continue; const q = nj * N + ni; if (D[q] < D[b]) b = q; }
      if (b === c) break; c = b; path.push({ x: -HALF + (ci + .5) * CS, z: -HALF + (cj + .5) * CS });
    }
    for (const f of [.3, .55, .8]) for (let t = 0; t < 40; t++) {
      const i = Math.round(path.length * (f + (rm() - .5) * .25)); const p = path[i]; if (!p) break;
      const r = 13 + rm() * 7, a = rm() * 6.28, o = rm() * r * .4, x = p.x + Math.cos(a) * o, z = p.z + Math.sin(a) * o;
      if (okCenter(x, z, r)) { add(x, z, r); break; }
    }
  }
  for (let t = 0; t < 6000 && W.meadows.length < 14; t++) {
    const r = 11 + rm() * 15, x = (rm() - .5) * WORLD * .8, z = (rm() - .5) * WORLD * .8;
    if (okCenter(x, z, r)) add(x, z, r);
  }
  // bosses cachées : environ une pour 90 m² de prairie haute
  for (const p of W.meadows) {
    const n = Math.round(PI * p.r * p.r / 90);
    for (let k = 0, t = 0; k < n && t < n * 30; t++) {
      const a = rm() * 6.28, d = Math.sqrt(rm()) * p.r * .85, x = p.x + Math.cos(a) * d, z = p.z + Math.sin(a) * d, stump = rm() < .3;
      const o = stump ? { x, z, k: 1, r: .26 + rm() * .1, h: .26 + rm() * .1 } : { x, z, k: 0, r: .5 + rm() * .2, h: .3 + rm() * .12, a: rm() * 6.28 };   // assez hauts pour secouer à 20 km/h, franchissables au pas
      if (meadowAt(x, z) < .7) continue;
      const h = sample(x, z); if (S.t !== 3 || h - wl(x, z) < .5) continue;
      if (W.hidden.some(q => Math.hypot(q.x - x, q.z - z) < 2.6) || W.obstacles.some(q => Math.hypot(q.x - x, q.z - z) < q.r + 1.5)) continue;
      o.y = h; W.hidden.push(o); k++;
    }
  }
  if (W.hidden.length) {
    MEAD.cells = new Array(MEAD.nw * MEAD.nw).fill(null);
    for (const o of W.hidden) {
      const i0 = Math.floor((o.x - o.r + HALF) / MEAD.cs), i1 = Math.floor((o.x + o.r + HALF) / MEAD.cs), j0 = Math.floor((o.z - o.r + HALF) / MEAD.cs), j1 = Math.floor((o.z + o.r + HALF) / MEAD.cs);
      for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { if (i < 0 || j < 0 || i >= MEAD.nw || j >= MEAD.nw) continue; const q = j * MEAD.nw + i; (MEAD.cells[q] || (MEAD.cells[q] = [])).push(o); }
    }
    MEAD.on = true;
  }
  // sol plus sombre et plus vert sous la prairie haute (les brins paraissent plus serrés)
  const col = W.geo.col, tint = [.30, .47, .19];
  const tinted = new Uint8Array(N * N);
  for (const p of W.meadows) for (let j = Math.max(0, Math.floor((p.z - p.r * 1.3 + HALF) / CS)); j <= Math.min(N - 1, Math.ceil((p.z + p.r * 1.3 + HALF) / CS)); j++) for (let i = Math.max(0, Math.floor((p.x - p.r * 1.3 + HALF) / CS)); i <= Math.min(N - 1, Math.ceil((p.x + p.r * 1.3 + HALF) / CS)); i++) {
    if (tinted[j * N + i]) continue; tinted[j * N + i] = 1;
    const x = -HALF + (i + .5) * CS, z = -HALF + (j + .5) * CS, m = meadowAt(x, z); if (m <= 0) continue;
    for (let t = 0; t < 2; t++) { if (TT[(j * N + i) * 2 + t] !== 3) continue; const q0 = (j * N + i) * 18 + t * 9; for (let v = 0; v < 9; v += 3) for (let c = 0; c < 3; c++) col[q0 + v + c] += (tint[c] - col[q0 + v + c]) * m * .75; }
  }
}
