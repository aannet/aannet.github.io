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
export const MUD = { on: false, x0: 0, z0: 0, n: 0, cs: .25, cx: 0, cz: 0, R: 0, side: 1, soft: null, depth: null, base: null, dirty: null };

// État du monde courant, partagé par la physique, le rendu et le jeu.
export const W = {
  seed: 0, river: [], bridge: null, ford: null, crossings: [], perches: [],
  spawn: { x: 0, z: 0, yaw: 0 }, obstacles: [], fordMarks: [],
  decor: { pine: [], oak: [], palm: [], rock: [], stump: [] }, geo: null, anchors: [],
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
export const onRoad = (x, z) => W.crossings.some(c => { const [u, v] = crossUV(c, x, z); return Math.abs(v) < 2.4 && ((u > -c.LA - 16 && u < -c.LA + 1.5) || (u > c.LB - 1.5 && u < c.LB + 16)); });
const nearCross = (x, z) => W.crossings.some(c => { const [u, v] = crossUV(c, x, z); return Math.abs(v) < 6 && u > -c.LA - 18 && u < c.LB + 18; });

// Échantillonne la surface (terrain à facettes + tablier du pont) : hauteur, pente, type de sol.
export const S = { h: 0, dx: 0, dz: 0, t: 0 };
export function sample(x, z) {
  const gx = (x + HALF) / CS, gz = (z + HALF) / CS;
  if (gx < 0 || gz < 0 || gx >= N || gz >= N) { S.h = -9; S.dx = 0; S.dz = 0; S.t = 0; return -9; }
  const i = gx | 0, j = gz | 0, fx = gx - i, fz = gz - j, k = j * NP + i;
  const h00 = H[k], h10 = H[k + 1], h01 = H[k + NP], h11 = H[k + NP + 1];
  if (fx + fz <= 1) { S.dx = (h10 - h00) / CS; S.dz = (h01 - h00) / CS; S.h = h00 + (h10 - h00) * fx + (h01 - h00) * fz; S.t = TT[(j * N + i) * 2]; }
  else { S.dx = (h11 - h01) / CS; S.dz = (h11 - h10) / CS; S.h = h11 + (h01 - h11) * (1 - fx) + (h10 - h11) * (1 - fz); S.t = TT[(j * N + i) * 2 + 1]; }
  if (MUD.on) {
    const mx = (x - MUD.x0) / MUD.cs, mz = (z - MUD.z0) / MUD.cs, n = MUD.n;
    if (mx >= 0 && mz >= 0 && mx < n - 1 && mz < n - 1) {
      // hauteur d'origine : le terrain rendu est abaissé de HL sous la boue
      const l00 = HL[k], l10 = HL[k + 1], l01 = HL[k + NP], l11 = HL[k + NP + 1];
      if (fx + fz <= 1) { S.h += l00 + (l10 - l00) * fx + (l01 - l00) * fz; S.dx += (l10 - l00) / CS; S.dz += (l01 - l00) / CS; }
      else { S.h += l11 + (l01 - l11) * (1 - fx) + (l10 - l11) * (1 - fz); S.dx += (l11 - l01) / CS; S.dz += (l11 - l10) / CS; }
      const i = mx | 0, j = mz | 0, ax = mx - i, az = mz - j, q = j * n + i, D = MUD.depth;
      const d00 = D[q], d10 = D[q + 1], d01 = D[q + n], d11 = D[q + n + 1];
      const d0 = d00 + (d10 - d00) * ax, d1 = d01 + (d11 - d01) * ax;
      S.h -= d0 + (d1 - d0) * az;
      S.dx -= ((d10 - d00) * (1 - az) + (d11 - d01) * az) / MUD.cs;
      S.dz -= (d1 - d0) / MUD.cs;
      if (MUD.soft[Math.round(mz) * n + Math.round(mx)] > .15) S.t = 8;
    }
  }
  const b = W.bridge;
  if (b) {
    const dx = x - b.cx, dz = z - b.cz, u = dx * b.ax + dz * b.az, v = dx * b.tx + dz * b.tz;
    if (u > -b.LA && u < b.LB && Math.abs(v) < b.hw) {
      const y = b.y(u);
      if (y > S.h) { const d = (b.y(u + .05) - b.y(u - .05)) / .1; S.h = y; S.dx = d * b.ax; S.dz = d * b.az; S.t = 7; }
    }
  }
  return S.h;
}

// Enfoncement local sous un point (pour la résistance au roulement), 0 hors boue.
export function mudSink(x, z) {
  if (!MUD.on) return 0;
  const i = Math.round((x - MUD.x0) / MUD.cs), j = Math.round((z - MUD.z0) / MUD.cs);
  if (i < 0 || j < 0 || i >= MUD.n || j >= MUD.n) return 0;
  return Math.max(0, MUD.depth[j * MUD.n + i]);
}
// Une roue creuse : add = approfondissement (m) dû au patinage, settle = tassement visé (m) dû au poids.
// (fx, fz) = sens de la roue. La boue chassée remonte en bourrelets sur les côtés.
export function mudDig(x, z, fx, fz, add, settle) {
  const M = MUD, n = M.n, ci = Math.round((x - M.x0) / M.cs), cj = Math.round((z - M.z0) / M.cs);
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
  MUD.on = false; HL.fill(0);
  const RP = W.river; if (!RP.length) return;
  const f = W.ford || RP[Math.floor(RP.length * .7)];
  const rm = mulberry(sd * 31 + 7), m1 = perlin(rm), m2 = perlin(rm);
  const R = 20;
  const nearBridge = (x, z) => { const b = W.bridge; if (!b) return false; const dx = x - b.cx, dz = z - b.cz, u = dx * b.ax + dz * b.az, v = dx * b.tx + dz * b.tz; return Math.abs(v) < 7 && u > -b.LA - 20 && u < b.LB + 20; };
  let best = null;
  const tryAt = (p, pen) => {
    const pax = -p.tz, paz = p.tx;
    for (const sg of [-1, 1]) for (const off of [22, 17, 28]) {
      const cx = p.x + pax * sg * (p.w + off), cz = p.z + paz * sg * (p.w + off); let ok = 0, sum = 0, sum2 = 0;
      for (let a = 0; a < 12; a++) for (const r of [0, 6, 12]) {
        const x = cx + Math.cos(a) * r, z = cz + Math.sin(a) * r, h = sample(x, z);
        if (h - wl(x, z) > .25 && Math.hypot(S.dx, S.dz) < .3 && !nearBridge(x, z) && Math.hypot(x - W.spawn.x, z - W.spawn.z) > R + 8) ok++;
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
  const M = MUD, size = R * 2.8, n = Math.ceil(size / M.cs) + 1;
  Object.assign(M, { cx: best.cx, cz: best.cz, R, side: best.sg, n, x0: best.cx - size / 2, z0: best.cz - size / 2, soft: new Float32Array(n * n), depth: new Float32Array(n * n), base: new Float32Array(n * n) });
  const fp = best.p, fc = { cx: fp.x, cz: fp.z, ax: -fp.tz, az: fp.tx, tx: fp.tx, tz: fp.tz };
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
  M.on = true;
}

// Génère l'île complète pour une graine. L'ordre des tirages aléatoires est figé :
// le changer modifierait toutes les îles déjà partagées (#ile-N).
export function generate(sd) {
  W.seed = sd; MUD.on = false; HL.fill(0); const rnd = mulberry(sd * 9301 + 49297);
  const n1 = perlin(rnd), n2 = perlin(rnd), n3 = perlin(rnd);
  const fbm = (x, z) => n1(x, z) * .55 + n2(x * 2.03, z * 2.03) * .28 + n3(x * 4.1, z * 4.1) * .14 + n1(x * 8.3 + 5, z * 8.3) * .06;
  const hFn = (x, z, val = 1, mb = 0) => {
    const wx = x + 30 * n1(x / 70 + 11.3, z / 70 - 4.1), wz = z + 30 * n2(x / 70 - 7.7, z / 70 + 19.2);
    const c = (118 + 14 * n3(x / 45, z / 45)) - Math.hypot(wx, wz);
    const bw = 15 + 13 * (n2(x / 60 + 40, z / 60 - 13) * .5 + .5);
    let b = c < 0 ? Math.max(-9, c * .14) : c < bw ? c / bw * .85 : .85 + (c - bw) * .07;
    const inl = smooth(bw * .55, bw + 42, c);
    const hills = Math.pow(clamp(fbm(x / 92, z / 92) * .5 + .52, 0, 1), 1.7) * 34 + n3(x / 26, z / 26) * 3.2;
    const det = (n3(x / 8.5 + 3, z / 8.5) * .55 + n1(x / 4.3, z / 4.3) * .2) * (.25 + .75 * inl) * smooth(-6, 4, c);
    return b + (hills + mb) * inl * val + det;
  };

  // --- tracé de la rivière en plan : d'un massif intérieur jusqu'à la côte
  WL.fill(-100); FX.fill(0); FZ.fill(0); W.bridge = null; W.river = []; W.ford = null; W.crossings = [];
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
  // --- profil de la rivière : surface toujours descendante
  let sfv = 0;
  RP.forEach((p, i) => { const ht = sample(p.x, p.z); sfv = Math.max(0, Math.min(i ? sfv - .015 : ht - .4, ht - .45)); p.sf = sfv; });
  const RL = RL0 || 1; let Lin = 0; for (const p of RP) if (p.sf > .3) Lin = p.s;
  const sF = Lin * .84;
  RP.forEach((p, i) => {
    const a = RP[Math.max(0, i - 1)], b = RP[Math.min(RP.length - 1, i + 1)], l = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    p.tx = (b.x - a.x) / l; p.tz = (b.z - a.z) / l;
    const fb = Math.exp(-(((p.s - sF) / 7) ** 2)); p.fb = fb;
    p.w = (1.3 + 3.3 * smooth(0, RL * .55, p.s)) * (1 + .8 * fb);
    p.dep = lerp(lerp(.3, 1.45, smooth(RL * .04, RL * .3, p.s)), .4, fb);
    p.bed = p.sf - p.dep; p.bs = lerp(.5, .2, fb);
    p.fl = .9 + clamp((a.sf - b.sf) / l * 25, 0, 2.5);
  });
  W.river = RP;
  // --- creusement du lit, niveau d'eau, courant
  {
    let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9; for (const p of RP) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); z0 = Math.min(z0, p.z); z1 = Math.max(z1, p.z); }
    const i0 = Math.max(0, Math.floor((x0 - 40 + HALF) / CS)), i1 = Math.min(N, Math.ceil((x1 + 40 + HALF) / CS)), j0 = Math.max(0, Math.floor((z0 - 40 + HALF) / CS)), j1 = Math.min(N, Math.ceil((z1 + 40 + HALF) / CS));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const x = -HALF + i * CS, z = -HALF + j * CS; let bd = 1e9, bi = 0, bt = 0;
      for (let k = 0; k < RP.length - 1; k++) { const a = RP[k], b = RP[k + 1], ex = b.x - a.x, ez = b.z - a.z; let t = ((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez || 1); t = t < 0 ? 0 : t > 1 ? 1 : t; const dx = x - a.x - ex * t, dz = z - a.z - ez * t, d = dx * dx + dz * dz; if (d < bd) { bd = d; bi = k; bt = t; } }
      const a = RP[bi], b = RP[bi + 1] || a, d = Math.sqrt(bd), I = f => a[f] + (b[f] - a[f]) * bt;
      const w = I('w'), sf = I('sf'), bed = I('bed'), bs = I('bs'), k = j * NP + i, h0 = H[k];
      if ((sf < .02 && h0 < -.2) || d > w + 50) continue;
      let h; if (d < w) h = Math.min(h0, bed + (sf + .12 - bed) * (d / w) ** 2); else { h = Math.min(h0, sf + .12 + (d - w) * bs); if (d < w + 2.5) h = Math.max(h, sf + .12); }
      H[k] = h;
      if (d < w + .6 && sf > .02) WL[k] = sf;
      if (d < w + 3) { const f = I('fl'); FX[k] = I('tx') * f; FZ[k] = I('tz') * f; }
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
      W.bridge = { cx: p.x, cz: p.z, ax, az, tx: p.tx, tz: p.tz, LA, LB, hw: 2.85, w: p.w, bed: p.bed, y: u => base(u) + arch * Math.sin(PI * clamp((u + LA) / Lt, 0, 1)) };
      W.crossings.push(W.bridge);
    }
  }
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
    pos.set([ax, ay, az_, bx, by, bz, cx, cy, cz], q); nor.set([nx, ny, nz, nx, ny, nz, nx, ny, nz], q); col.set([c.r, c.g, c.b, c.r, c.g, c.b, c.r, c.g, c.b], q); q += 9;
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
  for (let tries = 0; tries < 200; tries++) {
    const a = rnd() * 2 * PI; let r = 165, ok = false;
    while (r > 10) { const x = Math.sin(a) * r, z = Math.cos(a) * r; if (sample(x, z) > .45) { ok = true; break; } r -= 1; }
    if (!ok) continue; r -= 4; const x = Math.sin(a) * r, z = Math.cos(a) * r; const h = sample(x, z);
    if (h < 1.3 && Math.hypot(S.dx, S.dz) < .12 && h - wl(x, z) > .4 && !nearRiver(x, z, 8)) { W.spawn = { x, z, yaw: Math.atan2(-x, -z) }; break; }
  }
  // --- obstacles fixes : poteaux du pont, balises du gué
  W.obstacles = []; W.fordMarks = [];
  const b = W.bridge;
  if (b) {
    let n = 0;
    for (let u = -b.LA - .4; u < b.LB + .4; u += .95, n++) {
      const y = b.y(u);
      if (n % 2 === 0 && u > -b.LA + 1.2 && u < b.LB - 1.2) for (const s2 of [-1, 1])
        W.obstacles.push({ x: b.cx + b.ax * u + b.tx * s2 * 2.85, z: b.cz + b.az * u + b.tz * s2 * 2.85, r: .16, top: y + 3 });
    }
  }
  const fd = W.ford;
  if (fd) {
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
      if (wl(x, z) > h - .4 || nearRiver(x, z, 2.5) || nearCross(x, z)) continue;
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
    if (S.t === 2 && h > .45 && h < 1.4 && wl(x, z) < h - .3 && !nearRiver(x, z, 5)) W.perches.push(new Vector3(x, h, z));
  }
  // --- boue : après tout le reste, avec son propre aléatoire
  createMud(sd);
  if (MUD.on) {
    const inMud = (x, z, m) => { const i = Math.round((x - MUD.x0) / MUD.cs), j = Math.round((z - MUD.z0) / MUD.cs); if (i < 0 || j < 0 || i >= MUD.n || j >= MUD.n) return false; for (let b2 = -m; b2 <= m; b2++) for (let a2 = -m; a2 <= m; a2++) { const q = Math.min(MUD.n - 1, Math.max(0, j + b2)) * MUD.n + Math.min(MUD.n - 1, Math.max(0, i + a2)); if (MUD.soft[q] > .03) return true; } return false; };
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
  placeAnchors(sd);
  return W;
}

// Points d'ancrage du treuil : arbres, rochers, et des souches posées autour de la boue
// pour qu'on puisse toujours se tirer de la zone (aléatoire séparé, comme la boue).
export const WINCH_LEN = 30;
function placeAnchors(sd) {
  W.decor.stump = []; W.anchors = [];
  if (MUD.on) {
    const rs = mulberry(sd * 31 + 11), M = MUD;
    const softAt = (x, z, m) => { const i = Math.round((x - M.x0) / M.cs), j = Math.round((z - M.z0) / M.cs); let mx = 0; for (let b = -m; b <= m; b++) for (let a = -m; a <= m; a++) { const ii = i + a, jj = j + b; if (ii >= 0 && jj >= 0 && ii < M.n && jj < M.n) mx = Math.max(mx, M.soft[jj * M.n + ii]); } return mx; };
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
  const D = W.decor;
  for (const d of D.pine) W.anchors.push({ x: d.x, z: d.z, y: d.y + 1.05, kind: 'Pin', r: .2 * d.sx });
  for (const d of D.oak) W.anchors.push({ x: d.x, z: d.z, y: d.y + 1.05, kind: 'Chêne', r: .22 * d.sx });
  for (const d of D.palm) W.anchors.push({ x: d.x, z: d.z, y: d.y + 1.05, kind: 'Palmier', r: .15 * d.sx });
  for (const d of D.rock) W.anchors.push({ x: d.x, z: d.z, y: d.y + d.sy * .55, kind: 'Rocher', r: .8 * d.sx });
  for (const d of D.stump) W.anchors.push({ x: d.x, z: d.z, y: d.y + .5 * d.sy, kind: 'Souche', r: .3 * d.sx });
}
