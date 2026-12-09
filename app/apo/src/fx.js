import * as THREE from 'three';

// Particules en THREE.Points, deux pools (additif / normal). Aucun objet créé en jeu.
class ParticlePool {
  constructor(scene, max, additive) {
    this.max = max; this.n = 0;
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 4); this.size = new Float32Array(max);
    this.vel = new Float32Array(max * 3); this.life = new Float32Array(max); this.age = new Float32Array(max);
    this.grav = new Float32Array(max); this.grow = new Float32Array(max); this.s0 = new Float32Array(max);
    this.a0 = new Float32Array(max);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('color', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1).setUsage(THREE.DynamicDrawUsage));
    const m = new THREE.ShaderMaterial({
      uniforms: { uScale: { value: 300 } },
      vertexShader: `attribute float size; attribute vec4 color; varying vec4 vC; uniform float uScale;
        void main(){ vC=color; vec4 mv=modelViewMatrix*vec4(position,1.); gl_PointSize=size*uScale/-mv.z; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `varying vec4 vC; void main(){ vec2 d=gl_PointCoord-.5; float r=dot(d,d); if(r>.25) discard; gl_FragColor=vec4(vC.rgb, vC.a*smoothstep(.25,.08,r)); }`,
      transparent: true, depthWrite: false,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.mat = m;
    this.points = new THREE.Points(g, m); this.points.frustumCulled = false;
    scene.add(this.points); this.geo = g;
  }
  emit(p, v, color, size, life, { grav = -9.8, grow = 0, alpha = 1 } = {}) {
    if (this.n >= this.max) return;
    const i = this.n++;
    this.pos.set([p.x, p.y, p.z], i * 3); this.vel.set([v.x, v.y, v.z], i * 3);
    this.col.set([color.r, color.g, color.b, alpha], i * 4);
    this.size[i] = size; this.s0[i] = size; this.life[i] = life; this.age[i] = 0; this.grav[i] = grav; this.grow[i] = grow; this.a0[i] = alpha;
  }
  update(dt, ground) {
    let i = 0;
    while (i < this.n) {
      this.age[i] += dt;
      if (this.age[i] >= this.life[i]) { this._swap(i, --this.n); continue; }
      const k = i * 3;
      this.vel[k + 1] += this.grav[i] * dt;
      this.pos[k] += this.vel[k] * dt; this.pos[k + 1] += this.vel[k + 1] * dt; this.pos[k + 2] += this.vel[k + 2] * dt;
      const gy = ground ? ground(this.pos[k], this.pos[k + 2]) + 0.02 : 0.02;
      if (this.pos[k + 1] < gy) { this.pos[k + 1] = gy; this.vel[k + 1] *= -0.25; this.vel[k] *= 0.6; this.vel[k + 2] *= 0.6; }
      const t = this.age[i] / this.life[i];
      this.size[i] = this.s0[i] * (1 + this.grow[i] * t);
      this.col[i * 4 + 3] = this.a0[i] * (1 - t);
      i++;
    }
    this.geo.setDrawRange(0, this.n);
    for (const a of ['position', 'color', 'size']) this.geo.attributes[a].needsUpdate = true;
  }
  _swap(a, b) {
    if (a === b) return;
    for (const [arr, s] of [[this.pos, 3], [this.vel, 3], [this.col, 4]]) arr.copyWithin(a * s, b * s, b * s + s);
    for (const arr of [this.size, this.life, this.age, this.grav, this.grow, this.s0, this.a0]) arr[a] = arr[b];
  }
  clear() { this.n = 0; this.geo.setDrawRange(0, 0); }
}

const C = (h) => new THREE.Color(h);
const COL = { spark: C(0xffc860), blood: C(0x7a0a0a), bloodHi: C(0xb3140f), dust: C(0x8d8478), fire: C(0xff7a20), smoke: C(0x2c2a28), flare: C(0xb3392c), flareDark: C(0x8a3a30), flareHot: C(0xff5a3a), wood: C(0x7a5a38), flash: C(0xfff0b0) };
const v = new THREE.Vector3(), rnd = (a, b) => a + Math.random() * (b - a);

export class FX {
  constructor(scene) {
    this.add = new ParticlePool(scene, 500, true);
    this.norm = new ParticlePool(scene, 700, false);
    // Traceurs
    this.maxT = 40;
    this.tPos = new Float32Array(this.maxT * 6); this.tAge = new Float32Array(this.maxT).fill(9);
    const tg = new THREE.BufferGeometry();
    tg.setAttribute('position', new THREE.BufferAttribute(this.tPos, 3).setUsage(THREE.DynamicDrawUsage));
    this.tracers = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: 0xffe2a0, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.tracers.frustumCulled = false; scene.add(this.tracers); this.tIdx = 0;
    // Flashs lumineux partagés
    this.flash = new THREE.PointLight(0xffb060, 0, 9, 2); scene.add(this.flash); this.flashT = 0;
    this.boom = new THREE.PointLight(0xff8030, 0, 22, 1.6); scene.add(this.boom); this.boomT = 0;
    this.hit = new THREE.PointLight(0xffd090, 0, 4, 2); scene.add(this.hit); this.hitT = 0;
    // Décalques au sol (sang, brûlures)
    this.maxD = 70;
    const dg = new THREE.CircleGeometry(0.5, 10); dg.rotateX(-Math.PI / 2);
    this.decals = new THREE.InstancedMesh(dg, new THREE.MeshLambertMaterial({ color: 0xffffff, transparent: true, opacity: 0.85, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 }), this.maxD);
    this.decals.count = 0; this.decals.receiveShadow = true; scene.add(this.decals); this.dIdx = 0;
    this.shake = 0;
  }
  tracer(a, b) {
    const i = this.tIdx++ % this.maxT;
    this.tPos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6); this.tAge[i] = 0;
  }
  muzzle(p, dir) {
    this.flash.position.copy(p); this.flash.intensity = 6; this.flashT = 0.06;
    for (let i = 0; i < 4; i++) this.add.emit(p, v.copy(dir).multiplyScalar(rnd(2, 5)).add(new THREE.Vector3(rnd(-1, 1), rnd(-0.5, 1), rnd(-1, 1))), COL.flash, 0.12, 0.06, { grav: 0 });
  }
  impact(p, n, kind) {
    const flesh = kind === 'flesh';
    // éclair d'impact + petite lumière sur le décor
    this.add.emit(p, v.set(0, 0, 0), flesh ? COL.bloodHi : COL.flash, flesh ? 0.5 : 0.6, 0.08, { grav: 0, alpha: flesh ? 0.7 : 1 });
    if (!flesh) { this.hit.position.copy(p).addScaledVector(n, 0.3); this.hit.intensity = 4; this.hitT = 0.05; }
    if (flesh) {
      for (let i = 0; i < 26; i++) this.norm.emit(p, v.set(n.x * rnd(0.8, 4.5) + rnd(-1.5, 1.5), rnd(0.4, 3.2), n.z * rnd(0.8, 4.5) + rnd(-1.5, 1.5)), i % 3 ? COL.blood : COL.bloodHi, rnd(0.06, 0.14), rnd(0.35, 0.9));
      for (let i = 0; i < 5; i++) this.norm.emit(p, v.set(n.x * rnd(0.4, 1.2) + rnd(-0.4, 0.4), rnd(0, 0.6), n.z * rnd(0.4, 1.2) + rnd(-0.4, 0.4)), COL.blood, rnd(0.3, 0.5), rnd(0.3, 0.55), { grav: -0.5, grow: 2.2, alpha: 0.6 });
      this.decal(p.x + n.x * rnd(0.5, 1.6) + rnd(-0.3, 0.3), p.z + n.z * rnd(0.5, 1.6) + rnd(-0.3, 0.3), rnd(0.35, 0.8), 0x520707);
    } else {
      const c = kind === 'wood' ? COL.wood : COL.dust;
      for (let i = 0; i < 16; i++) this.add.emit(p, v.set(n.x * rnd(2, 6) + rnd(-2, 2), n.y * rnd(1, 3) + rnd(0.5, 4), n.z * rnd(2, 6) + rnd(-2, 2)), COL.spark, rnd(0.05, 0.09), rnd(0.15, 0.35));
      for (let i = 0; i < 8; i++) this.norm.emit(p, v.set(n.x * rnd(0.4, 1.5) + rnd(-0.5, 0.5), rnd(0.3, 1.3), n.z * rnd(0.4, 1.5) + rnd(-0.5, 0.5)), c, rnd(0.25, 0.45), rnd(0.6, 1.2), { grav: -0.8, grow: 2.5, alpha: 0.8 });
      for (let i = 0; i < 6; i++) this.norm.emit(p, v.set(n.x * rnd(1, 4) + rnd(-1.5, 1.5), rnd(1, 4), n.z * rnd(1, 4) + rnd(-1.5, 1.5)), c, rnd(0.06, 0.1), rnd(0.5, 1.0));
    }
  }
  kill(p) { // gerbe supplémentaire quand un ennemi tombe
    for (let i = 0; i < 30; i++) this.norm.emit(p, v.set(rnd(-3, 3), rnd(1, 4), rnd(-3, 3)), i % 2 ? COL.blood : COL.bloodHi, rnd(0.07, 0.15), rnd(0.5, 1.0));
    this.decal(p.x + rnd(-0.4, 0.4), p.z + rnd(-0.4, 0.4), rnd(0.8, 1.3), 0x450606);
  }
  explosion(p) {
    this.boom.position.set(p.x, p.y + 1, p.z); this.boom.intensity = 40; this.boomT = 0.35;
    for (let i = 0; i < 40; i++) this.add.emit(p, v.set(rnd(-6, 6), rnd(1, 8), rnd(-6, 6)), COL.fire, rnd(0.25, 0.6), rnd(0.25, 0.6), { grav: -2, grow: 1 });
    for (let i = 0; i < 26; i++) this.norm.emit(new THREE.Vector3(p.x + rnd(-1, 1), p.y + rnd(0, 1), p.z + rnd(-1, 1)), v.set(rnd(-1.5, 1.5), rnd(1, 3.5), rnd(-1.5, 1.5)), COL.smoke, rnd(0.6, 1.1), rnd(1.2, 2.4), { grav: 0.4, grow: 2.5, alpha: 0.75 });
    for (let i = 0; i < 24; i++) this.add.emit(p, v.set(rnd(-10, 10), rnd(2, 10), rnd(-10, 10)), COL.spark, 0.05, rnd(0.4, 1.0));
    this.decal(p.x, p.z, 2.2, 0x141210);
    this.shake = Math.max(this.shake, 0.6);
  }
  fireSmoke(p) { // brasero
    if (Math.random() < 0.5) this.add.emit(p, v.set(rnd(-0.2, 0.2), rnd(1, 2), rnd(-0.2, 0.2)), COL.fire, rnd(0.2, 0.35), rnd(0.3, 0.6), { grav: 0.5, grow: -0.5 });
    if (Math.random() < 0.12) this.norm.emit(p, v.set(rnd(-0.2, 0.2), rnd(0.8, 1.4), rnd(-0.2, 0.2)), COL.smoke, 0.4, 2.2, { grav: 0.2, grow: 3, alpha: 0.4 });
  }
  flareSmoke(p) { // fumigène rouge du point d'extraction, visible de loin
    this.norm.emit(new THREE.Vector3(p.x + rnd(-0.15, 0.15), p.y, p.z + rnd(-0.15, 0.15)), v.set(rnd(-0.45, 0.45) + 0.3, rnd(1.4, 2.4), rnd(-0.45, 0.45) - 0.4), Math.random() < 0.3 ? COL.flareDark : COL.flare, rnd(0.6, 0.9), rnd(4, 5.5), { grav: 0.05, grow: 2.8, alpha: 0.42 });
    if (Math.random() < 0.6) this.add.emit(p, v.set(rnd(-0.2, 0.2), rnd(0.3, 0.8), rnd(-0.2, 0.2)), COL.flareHot, rnd(0.18, 0.3), rnd(0.15, 0.3), { grav: 0, grow: -0.4 });
  }
  decal(x, z, s, color) {
    const i = this.dIdx++ % this.maxD;
    _m.compose(_v.set(x, (this.ground ? this.ground(x, z) : 0) + 0.02 + (i % 7) * 0.001, z), _q.setFromAxisAngle(_up, Math.random() * 6.28), _s.set(s, 1, s * rnd(0.7, 1.1)));
    this.decals.setMatrixAt(i, _m); this.decals.setColorAt(i, _c.set(color));
    this.decals.count = Math.min(this.maxD, Math.max(this.decals.count, i + 1));
    this.decals.instanceMatrix.needsUpdate = true; this.decals.instanceColor.needsUpdate = true;
  }
  update(dt) {
    this.add.update(dt, this.ground); this.norm.update(dt, this.ground);
    for (let i = 0; i < this.maxT; i++) {
      this.tAge[i] += dt;
      if (this.tAge[i] > 0.05) this.tPos.fill(0, i * 6, i * 6 + 6);
    }
    this.tracers.geometry.attributes.position.needsUpdate = true;
    this.flashT -= dt; if (this.flashT <= 0) this.flash.intensity = 0;
    this.hitT -= dt; if (this.hitT <= 0) this.hit.intensity = 0;
    this.boomT -= dt; this.boom.intensity = Math.max(0, this.boomT / 0.35) * 40;
    this.shake = Math.max(0, this.shake - dt * 1.8);
  }
  reset() { this.add.clear(); this.norm.clear(); this.decals.count = 0; this.dIdx = 0; this.tPos.fill(0); }
}
const _m = new THREE.Matrix4(), _v = new THREE.Vector3(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _c = new THREE.Color(), _up = new THREE.Vector3(0, 1, 0);
