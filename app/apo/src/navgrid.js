// Grille de navigation : obstacles statiques, obstacles dynamiques (couverts), portes étiquetées, BFS depuis le héros.
export class NavGrid {
  constructor(x0, x1, z0, z1, cell) {
    this.x0 = x0; this.z0 = z0; this.cell = cell;
    this.w = Math.ceil((x1 - x0) / cell); this.h = Math.ceil((z1 - z0) / cell);
    this.block = new Uint8Array(this.w * this.h); this.dyn = new Uint8Array(this.w * this.h);
    this.dist = new Int32Array(this.w * this.h); this.queue = new Int32Array(this.w * this.h);
    this.tags = new Map(); // étiquette -> cellules (portes)
  }
  idx(x, z) { const i = Math.floor((x - this.x0) / this.cell), j = Math.floor((z - this.z0) / this.cell); return i < 0 || j < 0 || i >= this.w || j >= this.h ? -1 : j * this.w + i; }
  _rect(x0, z0, x1, z1, fn) {
    const i0 = Math.max(0, Math.floor((x0 - this.x0) / this.cell)), i1 = Math.min(this.w - 1, Math.floor((x1 - this.x0) / this.cell));
    const j0 = Math.max(0, Math.floor((z0 - this.z0) / this.cell)), j1 = Math.min(this.h - 1, Math.floor((z1 - this.z0) / this.cell));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) fn(j * this.w + i);
  }
  blockRect(x0, z0, x1, z1, tag) { const cells = tag ? (this.tags.get(tag) || this.tags.set(tag, []).get(tag)) : null; this._rect(x0, z0, x1, z1, (k) => { this.block[k] = 1; cells?.push(k); }); }
  unblockRect(x0, z0, x1, z1) { this._rect(x0, z0, x1, z1, (k) => { this.block[k] = 0; }); }
  openTag(tag) { for (const k of this.tags.get(tag) || []) this.block[k] = 0; }
  setDynamic(rects) { this.dyn.fill(0); for (const [x0, z0, x1, z1] of rects) this._rect(x0, z0, x1, z1, (k) => { this.dyn[k] = 1; }); }
  // ligne de vue au sol : aucune cellule bloquée entre les deux points (pas de 0,5 m)
  los(x0, z0, x1, z1) {
    const d = Math.hypot(x1 - x0, z1 - z0), n = Math.ceil(d / 0.5);
    for (let i = 1; i < n; i++) { const k = this.idx(x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n); if (k < 0 || this.block[k] || this.dyn[k]) return false; }
    return true;
  }
  // D : tableau de distances (par défaut celui du héros ; un leurre a le sien)
  compute(tx, tz, D = this.dist) {
    D.fill(-1);
    const s = this.idx(tx, tz); if (s < 0) return;
    let head = 0, tail = 0; this.queue[tail++] = s; D[s] = 0;
    while (head < tail) {
      const k = this.queue[head++]; const i = k % this.w, j = (k / this.w) | 0;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        if (!di && !dj) continue;
        const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= this.w || nj >= this.h) continue;
        const nk = nj * this.w + ni;
        if (D[nk] >= 0 || this.block[nk] || this.dyn[nk]) continue;
        if (di && dj && (this.block[j * this.w + ni] || this.block[nj * this.w + i])) continue;
        D[nk] = D[k] + 1; this.queue[tail++] = nk;
      }
    }
  }
  dir(x, z, out, D = this.dist) {
    const k = this.idx(x, z); if (k < 0) return false;
    const i = k % this.w, j = (k / this.w) | 0;
    let best = D[k] < 0 ? 1e9 : D[k], bi = 0, bj = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ni = i + di, nj = j + dj; if (ni < 0 || nj < 0 || ni >= this.w || nj >= this.h) continue;
      const d = D[nj * this.w + ni];
      if (d >= 0 && d < best) { best = d; bi = di; bj = dj; }
    }
    if (!bi && !bj) return false;
    const cx = this.x0 + (i + bi + 0.5) * this.cell, cz = this.z0 + (j + bj + 0.5) * this.cell;
    out.set(cx - x, 0, cz - z).normalize();
    return true;
  }
}
