import * as THREE from 'three';
import { toonGradient } from './toon.js';

// Feuilles d'érable du parc (stage 3), en deux couches :
//  - feuilles qui tombent : 1 InstancedBufferGeometry, tout le mouvement dans le vertex shader (chute, papillonnement,
//    dérive du vent, bouclage autour de la caméra). Les personnages repoussent et soulèvent les feuilles proches :
//    leurs positions passent en uniforms (6 max). Zéro CPU par feuille.
//  - feuilles au sol : 4 InstancedMesh (une couleur chacun), état CPU léger. Elles s'envolent quand quelqu'un passe
//    vite, tombe, roule ou frappe fort, glissent sous les rafales, et se recyclent d'un bord à l'autre de l'écran.
const FALL_N = 280, GROUND_PER = 40, KINDS = 4, SPAN = 22, TOP = 5.6, MAX_CH = 6;
const COLORS = ['#c8301a', '#e8741e', '#e8b02a', '#8a4a22'];

// feuille d'érable : 5 lobes pointus, nervures, queue
function leafCanvas(col) {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  g.translate(32, 34);
  g.fillStyle = col; g.beginPath();
  for (let i = 0; i <= 120; i++) {
    const a = (i / 120) * Math.PI * 2 - Math.PI / 2;
    const lobe = Math.abs(Math.cos(a * 2.5 + Math.PI / 4));
    const spike = Math.abs(Math.cos(a * 10)) ** 6 * 0.12;
    const bottom = Math.sin(a) > 0.55 ? 0.55 : 1; // creux au pied de la feuille
    const r = 27 * (0.42 + 0.58 * lobe ** 0.7 + spike) * bottom;
    i ? g.lineTo(Math.cos(a) * r, Math.sin(a) * r) : g.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  g.fill();
  g.strokeStyle = 'rgba(60,20,10,.45)'; g.lineWidth = 1.4;
  for (const a of [-90, -30, -150, 20, 160]) { g.beginPath(); g.moveTo(0, 4); g.lineTo(Math.cos(a * Math.PI / 180) * 22, Math.sin(a * Math.PI / 180) * 22); g.stroke(); }
  g.strokeStyle = 'rgba(70,30,15,.9)'; g.lineWidth = 2; g.beginPath(); g.moveTo(0, 4); g.lineTo(2, 28); g.stroke();
  return c;
}
function atlas() {
  const c = document.createElement('canvas');
  c.width = 64 * KINDS; c.height = 64;
  const g = c.getContext('2d');
  COLORS.forEach((col, i) => g.drawImage(leafCanvas(col), i * 64, 0));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const FALL_VS = `
uniform float uTime, uCamX, uWindOff, uWind;
uniform vec4 uDist[${MAX_CH}];
attribute vec4 aSeed;  // x0, phase, vitesse, z
attribute vec4 aSeed2; // rotation, variante, taille, -
varying vec2 vUv; varying float vShade;
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
void main() {
  float fall = 0.45 + 0.45 * aSeed.z;
  float tt = uTime * fall + aSeed.y * ${TOP.toFixed(1)};
  float loopH = ${(TOP + 0.4).toFixed(1)};
  float cyc = floor(tt / loopH);
  float y = ${TOP.toFixed(1)} - mod(tt, loopH);
  float bx = fract(aSeed.x + cyc * 0.37) * ${SPAN.toFixed(1)} + uWindOff * (0.7 + 0.6 * aSeed.z);
  float wx = uCamX - ${(SPAN / 2).toFixed(1)} + mod(bx - uCamX + ${(SPAN / 2).toFixed(1)}, ${SPAN.toFixed(1)});
  float ph = aSeed.y * 6.2831 + uTime * (1.1 + aSeed2.x);
  vec3 p = vec3(wx + sin(ph) * 0.35, y + sin(ph * 2.0) * 0.06, mix(-1.9, 2.2, fract(aSeed.w + cyc * 0.61)) + cos(ph * 0.8) * 0.18);
  // les personnages repoussent les feuilles et les font tourbillonner
  float stir = 0.0;
  for (int i = 0; i < ${MAX_CH}; i++) {
    vec3 d = p - uDist[i].xyz;
    float dist = length(d * vec3(1.0, 0.55, 1.4));
    float f = uDist[i].w * smoothstep(1.2, 0.0, dist);
    p += normalize(d + vec3(0.0, 0.25, 0.0)) * f * 0.9 + vec3(-d.z, 0.45, d.x) * f * 0.35;
    stir += f;
  }
  float sz = 0.75 + aSeed2.z * 0.6;
  float a = uTime * (2.0 + aSeed2.x * 3.0) * (1.0 + stir * 3.0) + aSeed.y * 9.0;
  vec3 local = rotY(a * 0.7 + aSeed.x * 6.0) * rotX(a) * (position * sz);
  vShade = 0.65 + 0.35 * abs((rotY(a * 0.7) * rotX(a) * vec3(0., 0., 1.)).z);
  vUv = vec2((uv.x + aSeed2.y) / ${KINDS.toFixed(1)}, uv.y);
  gl_Position = projectionMatrix * viewMatrix * vec4(p + local, 1.0);
}`;
const FALL_FS = `
uniform sampler2D uMap; uniform vec3 uLight;
varying vec2 vUv; varying float vShade;
void main() {
  vec4 c = texture2D(uMap, vUv);
  if (c.a < 0.5) discard;
  gl_FragColor = vec4(c.rgb * uLight * vShade, 1.0);
  #include <colorspace_fragment>
}`;

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _p = new THREE.Vector3(), _s = new THREE.Vector3(1, 1, 1);

export class Leaves {
  constructor(game) {
    this.game = game;
    const tex = atlas();
    // --- feuilles qui tombent
    const base = new THREE.PlaneGeometry(0.17, 0.17);
    const geo = new THREE.InstancedBufferGeometry();
    geo.index = base.index; geo.attributes.position = base.attributes.position; geo.attributes.uv = base.attributes.uv;
    const s1 = new Float32Array(FALL_N * 4), s2 = new Float32Array(FALL_N * 4);
    for (let i = 0; i < FALL_N; i++) {
      s1.set([Math.random(), Math.random(), Math.random(), Math.random()], i * 4);
      s2.set([Math.random(), (Math.random() * KINDS) | 0, Math.random(), 0], i * 4);
    }
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(s1, 4));
    geo.setAttribute('aSeed2', new THREE.InstancedBufferAttribute(s2, 4));
    geo.instanceCount = FALL_N;
    this.dist = Array.from({ length: MAX_CH }, () => new THREE.Vector4(0, -50, 0, 0));
    this.u = {
      uTime: { value: 0 }, uCamX: { value: 0 }, uWindOff: { value: 0 }, uWind: { value: 0.5 },
      uDist: { value: this.dist }, uMap: { value: tex }, uLight: { value: new THREE.Color(1.05, 0.82, 0.7) },
    };
    const fall = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: FALL_VS, fragmentShader: FALL_FS, side: THREE.DoubleSide }));
    fall.frustumCulled = false;
    game.scene.add(fall);

    // --- feuilles au sol
    this.ground = [];
    this.meshes = [];
    const lg = new THREE.PlaneGeometry(0.18, 0.18).rotateX(-Math.PI / 2);
    for (let k = 0; k < KINDS; k++) {
      const t = tex.clone(); t.repeat.set(1 / KINDS, 1); t.offset.set(k / KINDS, 0); t.needsUpdate = true;
      const mesh = new THREE.InstancedMesh(lg, new THREE.MeshToonMaterial({ map: t, gradientMap: toonGradient(), alphaTest: 0.5, side: THREE.DoubleSide }), GROUND_PER);
      mesh.frustumCulled = false;
      game.scene.add(mesh);
      this.meshes.push(mesh);
      for (let i = 0; i < GROUND_PER; i++) {
        const L = { mesh, i, x: game.camX + (Math.random() - 0.5) * SPAN, z: -1.7 + Math.random() * 3.6, y: 0.004, vx: 0, vy: 0, vz: 0, ax: 0, ay: Math.random() * 6.28, spin: 0, air: false };
        this.ground.push(L);
        this.place(L);
      }
      mesh.instanceMatrix.needsUpdate = true;
    }
    this.windOff = 0;
    this.chars = [];
  }

  place(L) {
    _q.setFromEuler(_e.set(L.ax, L.ay, L.air ? L.ax * 0.6 : 0));
    L.mesh.setMatrixAt(L.i, _m.compose(_p.set(L.x, L.y, L.z), _q, _s));
  }

  // souffle radial (chute, smash, onde de choc) : soulève les feuilles au sol
  blast(x, z, r, k) {
    for (const L of this.ground) {
      const d = Math.hypot(L.x - x, (L.z - z) * 1.2);
      if (d > r) continue;
      const f = (1 - d / r) * k;
      L.air = true; L.vy = 1.2 + f * 2.5 * Math.random(); L.vx += Math.sign(L.x - x || 1) * f * 2; L.vz += (L.z - z) * f; L.spin = 4 + Math.random() * 8;
    }
  }

  update(dt) {
    this.t = (this.t || 0) + dt; // temps de jeu : figé pendant le hitstop et la pause
    const t = this.t;
    const g = this.game, decor = g.level.decor, wind = decor.wind ?? 0.5;
    this.windOff += wind * dt;
    const u = this.u;
    u.uTime.value = t; u.uCamX.value = g.camX; u.uWindOff.value = this.windOff; u.uWind.value = wind;
    // personnages -> uniforms (force selon la vitesse, plus forte pour un corps projeté)
    const ch = this.chars; ch.length = 0; ch.push(g.hero);
    for (let i = 0; i < g.enemies.length && ch.length < MAX_CH; i++) ch.push(g.enemies[i]);
    for (let i = 0; i < MAX_CH; i++) {
      const c = ch[i], D = this.dist[i];
      if (!c || c.active === false || dt <= 0) { D.set(0, -50, 0, 0); continue; }
      const v = Math.abs(c.x - (c._lxL ?? c.x)) / dt; c._lxL = c.x;
      c._spd = v;
      D.set(c.x, 0.9 + c.y, c.z, Math.min(1.2, 0.3 + v * 0.12 + (c.y > 0.3 ? 0.6 : 0)));
    }
    if (dt <= 0) return;
    // feuilles au sol
    let dirty = false;
    for (const L of this.ground) {
      if (!L.air) {
        // recyclage d'un bord à l'autre : la densité reste constante quand on avance
        if (L.x < g.camX - SPAN / 2) { L.x += SPAN; this.place(L); dirty = true; }
        else if (L.x > g.camX + SPAN / 2) { L.x -= SPAN; this.place(L); dirty = true; }
        // rafale : quelques feuilles décollent et filent
        if (wind > 1.6 && Math.random() < 0.004 * wind) { L.air = true; L.vy = 0.6 + Math.random(); L.vx = wind * 0.8; L.spin = 6; }
        // personnages qui passent vite ou tombent dessus
        for (const c of ch) {
          if (!c || c.active === false) continue;
          if (Math.abs(c.x - L.x) < 0.42 && Math.abs(c.z - L.z) < 0.4 && ((c._spd || 0) > 1.8 || c.y > 0.2 || c.state === 'dodge')) {
            L.air = true; L.vy = 1 + Math.random() * 1.8; L.vx = Math.sign(L.x - c.x || 1) * (0.5 + Math.random()) + (c._spd || 0) * 0.25 * Math.sign(c.facing || 1); L.vz = (Math.random() - 0.5) * 1.5; L.spin = 5 + Math.random() * 8;
            break;
          }
        }
        if (!L.air) continue;
      }
      // en l'air : chute freinée, dérive vers le vent, papillonnement
      L.vy -= 3.2 * dt; L.vy = Math.max(L.vy, -1.1);
      L.vx += (wind * 0.9 - L.vx) * dt * 1.4; L.vz *= 1 - dt * 1.5;
      L.x += L.vx * dt + Math.sin(t * 5 + L.i) * 0.3 * dt; L.y += L.vy * dt; L.z = Math.max(-1.9, Math.min(2.2, L.z + L.vz * dt));
      L.ax += L.spin * dt; L.ay += L.spin * 0.6 * dt;
      if (L.y <= 0.004) { L.y = 0.004; L.air = false; L.ax = 0; L.vx = L.vy = L.vz = 0; }
      this.place(L);
      dirty = true;
    }
    if (dirty) for (const m of this.meshes) m.instanceMatrix.needsUpdate = true;
  }
}
