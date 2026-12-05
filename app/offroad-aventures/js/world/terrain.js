// Monde procédural : hauteurs, rivière, pont, gué, décor (données seulement).
// Aucun rendu ici : ce module tourne aussi sous Node pour les tests physiques.
import { Color, Vector3 } from 'three';
import { PI, clamp, lerp, smooth, mulberry, perlin } from '../util.js';

export const WORLD = 360, N = 224, CS = WORLD / N, HALF = WORLD / 2, NP = N + 1;
export const H = new Float32Array(NP * NP), TT = new Uint8Array(N * N * 2);
export const WL = new Float32Array(NP * NP), FX = new Float32Array(NP * NP), FZ = new Float32Array(NP * NP);
// 0 fond marin, 1 sable mouillé, 2 sable, 3 herbe, 4 terre, 5 roche, 6 gravier, 7 pont
export const MU = [0.5, 0.72, 0.6, 0.86, 0.8, 0.95, 0.72, 0.9];
export const CRR = [0.12, 0.05, 0.09, 0.035, 0.045, 0.02, 0.06, 0.02];
export const SURF = ['Fond marin', 'Sable mouillé', 'Sable', 'Herbe', 'Terre', 'Roche', 'Gravier', 'Pont'];

// État du monde courant, partagé par la physique, le rendu et le jeu.
export const W = {
  seed: 0, river: [], bridge: null, ford: null, crossings: [], perches: [],
  spawn: { x: 0, z: 0, yaw: 0 }, obstacles: [], fordMarks: [],
  decor: { pine: [], oak: [], palm: [], rock: [] }, geo: null,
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

// Génère l'île complète pour une graine. L'ordre des tirages aléatoires est figé :
// le changer modifierait toutes les îles déjà partagées (#ile-N).
export function generate(sd) {
  W.seed = sd; const rnd = mulberry(sd * 9301 + 49297);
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
      const hA = sample(p.x - ax * ends[0], p.z - az * ends[0]), hB = sample(p.x + ax * ends[1], p.z + az * ends[1]), cost = Math.abs(hA - hB) + .3 * (ends[0] + ends[1]) + .05 * Math.abs(p.s - Lin * .45);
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
      W.obstacles.push({ x, z, r: rad * s, top: h + (rock ? sy * .75 : 6) });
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
  return W;
}
