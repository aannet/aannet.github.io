import * as THREE from 'three';
import { HORDE } from './config.js';

// Lot 1 « La horde répond » (D-33, inspiré de Dying Light et State of Decay).
// Bruit : chaque tir ou explosion réveille les dormants proches et remplit une jauge qui se vide seule ;
// jauge pleine, la horde envoie des Coureurs depuis les bords hors champ. Un délai de grâce sépare deux appels.
// Leurres : un pétard lancé attire les zombies proches pendant quelques secondes (champ de flux propre).
const rnd = (a, b) => a + Math.random() * (b - a);

export class Horde {
  constructor(game) {
    this.g = game; this.heat = 0; this.calls = 0; this.lure = null; this.lureD = null;
    const o = game.def.horde; this.on = o !== false && !game.benchMode;
    this.C = { ...HORDE, ...game.D.horde, ...(o || {}) }; this.cd = this.C.firstGrace; // constantes < difficulté < niveau
  }
  // loud : 1 = un tir de pistolet. heat:false pour un bruit qui réveille sans compter (tirs des pillards)
  noise(x, z, loud, { heat = true } = {}) {
    if (!this.on) return;
    const r = this.C.wakeBase + loud * this.C.wakePer;
    for (const e of this.g.enemies) if (!e.dead && e.state === 'dormant' && Math.hypot(e.pos.x - x, e.pos.z - z) < r) e.wake();
    if (heat) this.heat = Math.min(this.C.threshold * 1.3, this.heat + loud);
  }
  get meter() { return this.on ? Math.min(1, this.heat / this.C.threshold) : 0; }
  update(dt) {
    const L = this.lure; // le pétard s'éteint même quand la horde est coupée (banc, def.horde = false)
    if (this.on) {
      this.heat = Math.max(0, this.heat - this.C.decay * dt); this.cd -= dt;
      if (this.heat >= this.C.threshold && this.cd <= 0 && this._busy() < this.C.busy) this.call(this.C.runners, 'tirs');
    }
    if (L) {
      L.t -= dt; L.acc = (L.acc || 0) + dt;
      if (L.landed && L.mesh && L.acc > 0.12) { L.acc = 0; this.g.fx.impact(L.p.clone().setY(L.p.y + 0.1), _up, 'metal'); if (Math.random() < 0.6) this.g.audio.pop(); }
      if (L.t <= 0) this._endLure();
    }
  }
  _busy() { let n = 0; for (const e of this.g.enemies) if (!e.dead && e.state !== 'dormant') n++; return n; } // déjà assez de monde à l'écran : on attend
  // Appel : n Coureurs (intervalle [a, b]) sur des cellules praticables à 16-34 m de chemin du héros, hors champ.
  call([a, b], why, force = false) {
    const g = this.g;
    if (!this.on || (!force && this.cd > 0)) return false;
    let alive = 0; for (const e of g.enemies) if (!e.dead) alive++;
    const n = Math.min(Math.round(rnd(a, b)), this.C.maxAlive - alive - g.spawnQ.length);
    this.heat = 0; this.cd = this.C.grace;
    if (n <= 0) return false;
    const grid = g.grid, h = g.hero, spots = [];
    for (let i = 0; i < 500 && spots.length < n; i++) {
      const an = Math.random() * 6.283, r = rnd(16, 30), x = h.pos.x + Math.sin(an) * r, z = h.pos.z + Math.cos(an) * r, k = grid.idx(x, z);
      if (k < 0 || grid.block[k] || grid.dyn[k]) continue;
      const d = grid.dist[k]; if (d < 16 || d > 34) continue; // atteignable, ni trop près ni à l'autre bout du niveau
      if (g.inView(_p.set(x, g.terrain.heightAt(x, z), z))) continue;
      spots.push([x, z]);
    }
    if (!spots.length) return false;
    const grp = g.director.group('horde'); grp.started = true;
    for (let i = 0; i < n; i++) { const [x, z] = spots[i % spots.length]; g.queueSpawn(['runner', x + rnd(-0.2, 0.2), z + rnd(-0.2, 0.2), Math.random() < 0.4], grp); }
    this.calls++;
    g.audio.howl(); g.fx.shake = Math.max(g.fx.shake, 0.12);
    g.toast(why === 'hurleur' ? 'Un hurleur ameute la horde' : 'Le bruit attire des coureurs');
    return true;
  }
  // Pétard : arc de 0,55 s vers la cible, puis 5 s de crépitement. Un seul leurre actif à la fois.
  throwLure(from, to) {
    const g = this.g; this._endLure();
    const m = new THREE.Mesh(_lureGeo(), _lureMat()); m.position.copy(from); g.scene.add(m);
    const p = to.clone(); p.y = g.terrain.heightAt(p.x, p.z) + 0.06;
    this.lure = { from: from.clone(), p, mesh: m, fly: 0, landed: false, t: this.C.lureTime + 0.55 };
    g.audio.click();
  }
  _land() {
    const L = this.lure, g = this.g; L.landed = true; L.mesh?.position.copy(L.p);
    (this.lureD ||= new Int32Array(g.grid.dist.length));
    g.grid.compute(L.p.x, L.p.z, this.lureD);
    const maxPath = this.C.lureRadius * 1.6 / g.grid.cell; // attirés seulement s'il existe un chemin pas trop long jusqu'au leurre
    for (const e of g.enemies) {
      if (e.dead || e.kind !== 'zombie') continue;
      const d = Math.hypot(e.pos.x - L.p.x, e.pos.z - L.p.z), k = g.grid.idx(e.pos.x, e.pos.z), pd = k < 0 ? -1 : this.lureD[k];
      if (d < this.C.lureRadius && pd >= 0 && pd < maxPath) { e.wake(); e.lure = L; }
    }
  }
  // leurre posé d'emblée, sans pétard (bris de bouteille, lot 2)
  lureAt(p, t) { this._endLure(); this.lure = { p, mesh: null, fly: 1, landed: false, t }; this._land(); }
  flyStep(dt) { // appelé à la fréquence d'affichage : vol du pétard
    const L = this.lure; if (!L || L.landed) return;
    L.fly += dt / 0.55; const k = Math.min(1, L.fly);
    L.mesh.position.lerpVectors(L.from, L.p, k); L.mesh.position.y += Math.sin(k * Math.PI) * 2.2; L.mesh.rotation.x += dt * 14;
    if (k >= 1) this._land();
  }
  _endLure() {
    const L = this.lure; if (!L) return;
    if (L.mesh) this.g.scene.remove(L.mesh); this.lure = null;
    for (const e of this.g.enemies) if (e.lure === L) e.lure = null;
  }
  dispose() { this._endLure(); }
}

const _up = new THREE.Vector3(0, 1, 0), _p = new THREE.Vector3();
let _geo = null, _mat = null;
const _lureGeo = () => (_geo ||= Object.assign(new THREE.CylinderGeometry(0.06, 0.06, 0.26, 8).rotateZ(Math.PI / 2), { userData: { shared: true } }));
const _lureMat = () => (_mat ||= new THREE.MeshBasicMaterial({ color: 0xd8301c }));
