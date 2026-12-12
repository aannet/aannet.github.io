import * as THREE from 'three';

// Nuages toxiques (lot 3, mort du Gonflé). Un disque au sol (texture radiale partagée, un draw par nuage) et quelques
// particules. Toutes les 0,5 s : dégâts au héros et aux ennemis dans le rayon. byHero : les morts comptent pour le héros.
let _tex = null;
function cloudTex() {
  if (_tex) return _tex;
  const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
  g.addColorStop(0, 'rgba(150,190,60,0.85)'); g.addColorStop(0.6, 'rgba(120,160,40,0.5)'); g.addColorStop(1, 'rgba(90,120,30,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  _tex = new THREE.CanvasTexture(c); _tex.colorSpace = THREE.SRGBColorSpace; return _tex;
}
const _geo = new THREE.PlaneGeometry(2, 2).rotateX(-Math.PI / 2); _geo.userData.shared = true;
const _p = new THREE.Vector3(), _v = new THREE.Vector3(), _d = new THREE.Vector3();

export class Hazards {
  constructor(game) { this.g = game; this.list = []; }
  cloud(x, z, { r, t, dps, zdps }, byHero) {
    const g = this.g, y = g.terrain.heightAt(x, z) + 0.06;
    const mat = new THREE.MeshBasicMaterial({ map: cloudTex(), transparent: true, depthWrite: false, opacity: 0 });
    const m = new THREE.Mesh(_geo, mat); m.position.set(x, y, z); m.scale.setScalar(r * 1.15); m.renderOrder = 2; g.scene.add(m);
    this.list.push({ x, z, y, r, t, t0: t, dps, zdps, byHero, m, tick: 0, puff: 0 });
    g.audio.hiss();
    for (let i = 0; i < 18; i++) g.fx.norm.emit(_p.set(x + (Math.random() - 0.5) * r, y + 0.3 + Math.random(), z + (Math.random() - 0.5) * r), _v.set((Math.random() - 0.5) * 2, 0.4 + Math.random(), (Math.random() - 0.5) * 2), 0x8fae3a, 1.2, 2.5, { grav: -0.05, grow: 1.5, alpha: 0.55 });
  }
  update(dt) {
    const g = this.g, h = g.hero;
    for (let i = this.list.length - 1; i >= 0; i--) {
      const c = this.list[i]; c.t -= dt; c.tick -= dt; c.puff -= dt;
      const life = c.t / c.t0; c.m.material.opacity = Math.min(1, (c.t0 - c.t) * 3) * Math.min(1, life * 3) * 0.8;
      if (c.puff <= 0 && g.inView(_p.set(c.x, c.y, c.z), c.r)) { // brume qui monte du disque
        c.puff = 0.15; const a = Math.random() * 6.283, rr = Math.random() * c.r;
        g.fx.norm.emit(_p.set(c.x + Math.cos(a) * rr, c.y + 0.2, c.z + Math.sin(a) * rr), _v.set(0, 0.35, 0), 0x9ab845, 0.9, 1.8, { grav: -0.05, grow: 1.4, alpha: 0.4 * life });
      }
      if (c.tick <= 0) {
        c.tick = 0.5;
        if (!h.dead && Math.hypot(h.pos.x - c.x, h.pos.z - c.z) < c.r) h.damage(c.dps * 0.5, _p.set(c.x, c.y, c.z));
        for (const e of g.enemies) {
          if (e.dead || Math.hypot(e.pos.x - c.x, e.pos.z - c.z) >= c.r) continue;
          e._byHero = c.byHero; e.damage(c.zdps * 0.5, _d.set(e.pos.x - c.x, 0, e.pos.z - c.z).normalize(), false, 0);
        }
      }
      if (c.t <= 0) { g.scene.remove(c.m); c.m.material.dispose(); this.list.splice(i, 1); }
    }
  }
  dispose() { for (const c of this.list) { this.g.scene.remove(c.m); c.m.material.dispose(); } this.list.length = 0; }
}
