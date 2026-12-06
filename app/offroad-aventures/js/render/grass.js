// Herbe au vent : touffes instanciées dans une fenêtre qui suit le 4x4, seulement sur l'herbe.
// Elles ondulent avec le vent, se couchent sous la voiture, et s'estompent au bord de la fenêtre.
import { T, scene, uTime } from './ctx.js';
import { sample, S, wl } from '../world/terrain.js';

const SP = .85, HALFN = 24, SIDE = HALFN * 2 + 1, MAX = SIDE * SIDE;
const geo = (() => {
  const pos = [], col = [], base = new T.Color(0x6a9a44), tip = new T.Color(0xd3df8a), tipF = new T.Color(0xf3e07a);
  for (let b = 0; b < 5; b++) {
    const a = b / 5 * Math.PI * 2 + .3, ca = Math.cos(a), sa = Math.sin(a), lean = .16, w = .09, h = .42 + (b % 3) * .11;
    const bx = ca * .07, bz = sa * .07;
    pos.push(bx - sa * w, 0, bz + ca * w, bx + sa * w, 0, bz - ca * w, bx + ca * lean, h, bz + sa * lean);
    for (const c of [base, base, b === 0 ? tipF : tip]) col.push(c.r, c.g, c.b);
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(new Array(pos.length / 3).fill(0).flatMap(() => [0, 1, 0]), 3));   // normales vers le haut : éclairage uniforme des deux faces
  return g;
})();
export const uCarG = { value: new T.Vector3() }, uDens = { value: 1 };
const mat = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
mat.onBeforeCompile = s => {
  s.uniforms.uTime = uTime; s.uniforms.uCarG = uCarG; s.uniforms.uDens = uDens;
  s.vertexShader = 'uniform float uTime;uniform vec3 uCarG;uniform float uDens;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    { vec3 ip = instanceMatrix[3].xyz; float hf = position.y * 2.;
      float g = sin(uTime * 2.1 + ip.x * .35 + ip.z * .22) * .6 + sin(uTime * 3.7 + ip.x * .9) * .25 + .25;
      transformed.x += g * .09 * hf; transformed.z += sin(uTime * 1.7 + ip.z * .4) * .05 * hf;
      vec2 d = ip.xz - uCarG.xz; float dl = length(d), push = smoothstep(2.6, .6, dl);
      vec3 pushW = vec3(d / max(dl, .001), 0.).xzy * push * .45 * hf;
      vec3 c0 = instanceMatrix[0].xyz, c2 = instanceMatrix[2].xyz;   // rotation Y + échelle : inverse analytique (pas d'inverse() en WebGL1, pas de NaN à échelle nulle)
      transformed.x += dot(pushW, c0) / max(dot(c0, c0), 1e-6); transformed.z += dot(pushW, c2) / max(dot(c2, c2), 1e-6); transformed.y -= push * .32 * hf;
      float keep = step(fract(sin(dot(ip.xz, vec2(12.9898, 78.233))) * 43758.5453), uDens);   // densité réduite : touffes retirées uniformément
      transformed *= keep * (1. - smoothstep(19., 26., dl)); }`);   // fondu au bord de la fenêtre
};
export const grass = new T.InstancedMesh(geo, mat, MAX);
grass.frustumCulled = false; grass.receiveShadow = false; grass.instanceMatrix.setUsage(T.DynamicDrawUsage); scene.add(grass);
const hash = (i, j, k) => { const s = Math.sin(i * 127.1 + j * 311.7 + k * 74.7) * 43758.5453; return s - Math.floor(s); };
const _m = new T.Matrix4(), _q = new T.Quaternion(), _v = new T.Vector3(), _s = new T.Vector3(), Y = new T.Vector3(0, 1, 0);
let ci = 1e9, cj = 1e9, density = 1;
export function setGrassDensity(d) { density = d; uDens.value = d; }
export function getGrassDensity() { return density; }
export function resetGrass() { ci = cj = 1e9; }
// à appeler chaque image avec la position du 4x4
// fenêtre torique : la case (gi, gj) occupe toujours le même emplacement ; on ne recalcule que les bandes qui entrent
const mod = (a, n) => ((a % n) + n) % n;
export function updateGrass(car) {
  uCarG.value.copy(car);
  const i0 = Math.round(car.x / SP), j0 = Math.round(car.z / SP);
  if (Math.abs(i0 - ci) < 2 && Math.abs(j0 - cj) < 2) return;
  const pi = ci, pj = cj; ci = i0; cj = j0;
  for (let gj = j0 - HALFN; gj <= j0 + HALFN; gj++) for (let gi = i0 - HALFN; gi <= i0 + HALFN; gi++) {
    if (Math.abs(gi - pi) <= HALFN && Math.abs(gj - pj) <= HALFN) continue;   // déjà en place
    const x = (gi + hash(gi, gj, 1) - .5) * SP, z = (gj + hash(gi, gj, 2) - .5) * SP, h = sample(x, z);
    const ok = S.t === 3 && Math.hypot(S.dx, S.dz) < .7 && wl(x, z) < h - .1 && hash(gi, gj, 3) > .18, sc = ok ? .7 + hash(gi, gj, 4) * .6 : 0;
    _m.compose(_v.set(x, h - .02, z), _q.setFromAxisAngle(Y, hash(gi, gj, 5) * 6.28), _s.set(sc, sc * (.8 + hash(gi, gj, 6) * .5), sc));
    grass.setMatrixAt(mod(gi, SIDE) + SIDE * mod(gj, SIDE), _m);
  }
  grass.instanceMatrix.needsUpdate = true;
}
