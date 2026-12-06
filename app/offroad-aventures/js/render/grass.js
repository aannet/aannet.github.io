// Herbe : champ de brins calculé par la carte graphique, autour du 4x4.
// Le CPU tient seulement une petite carte du sol (128 × 128 cases de 40 cm) qui suit la voiture :
// hauteur, présence d'herbe, prairie haute, herbe couchée (instant et direction du passage).
// Chaque brin trouve sa place, sa taille et sa courbure dans le shader à partir de sa case du monde :
// un même endroit garde toujours les mêmes brins. Deux niveaux de détail : brins fins jusqu'à 11 m,
// brins larges d'un seul triangle jusqu'à 23 m. En prairie haute : brins de 0,75 à 1,2 m, 4 à 6 fois plus serrés.
import { T, scene, uTime, moodU } from './ctx.js';
import { sample, S, wl, meadowAt } from '../world/terrain.js';

const RES = 128, TS = .4, data = new Float32Array(RES * RES * 4);
const ground = new T.DataTexture(data, RES, RES, T.RGBAFormat, T.FloatType);
ground.minFilter = ground.magFilter = T.NearestFilter; ground.generateMipmaps = false; ground.needsUpdate = true;

export const uCarG = { value: new T.Vector3() }, uDens = { value: 1 };
const uWind = { value: new T.Vector2(1, .35).normalize() };
const uBase = { value: new T.Color(0x5f8c3c) }, uTipN = { value: new T.Color(0xcfdc86) }, uTipM = { value: new T.Color(0xe2d687) };

const VS = `
uniform float uTime, uDens, uCell, uBN, uLod, uWet; uniform vec3 uCarG, uBase, uTipN, uTipM; uniform vec2 uOrigin, uWind; uniform sampler2D uGround;
attribute vec3 aCell;
float hs(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec4 gt(vec2 I) { return texture2D(uGround, (mod(I, ${RES}.) + .5) / ${RES}.); }
`;
const BODY = `
  vec3 transformed;
  {
    vec2 wc = uOrigin + aCell.xy; vec3 key = vec3(wc, aCell.z * 1.37);
    float h1 = hs(key), h2 = hs(key + 11.3), h3 = hs(key + 23.7), h4 = hs(key + 37.1), h5 = hs(key + 51.9), h6 = hs(key + 67.3), h7 = hs(key + 83.5);
    vec2 bp = (wc + vec2(h1, h2)) * uCell, g = bp / ${TS}, i0 = floor(g), f = g - i0;
    vec4 a = gt(i0), b = gt(i0 + vec2(1., 0.)), c = gt(i0 + vec2(0., 1.)), d = gt(i0 + vec2(1., 1.));
    vec2 hg = mix(mix(a.xy, b.xy, f.x), mix(c.xy, d.xy, f.x), f.y);
    vec4 tn = f.x < .5 ? (f.y < .5 ? a : c) : (f.y < .5 ? b : d);
    float m = clamp(hg.y - 1., 0., 1.), dc = length(bp - uCarG.xz);
    // densité : prairie normale ~6 brins/m² ; prairie haute 40 (près) ou 12 (loin) ; fondu entre les deux niveaux
    float kf = (uLod < .5 ? mix(.15, 1., m) : mix(.5, 1., m)) * uDens, rank = (aCell.z + h3) / uBN;
    float ring = uLod < .5 ? 1. - smoothstep(9., 11., dc) : smoothstep(9., 11., dc) * (1. - smoothstep(20., 23., dc));
    float H = mix(mix(.26, .44, h5), mix(.75, 1.2, h5), m);
    H *= smoothstep(1.2, 3.2, distance(vec3(bp.x, hg.x, bp.y), cameraPosition));   // pas d'herbe collée à la caméra
    float alive = step(rank, kf) * step(.6, hg.y) * step(h4, ring) * step(.03, H);
    float Wd = (uLod < .5 ? mix(.045, .06, m) : mix(.1, .14, m)) * (1. + h6 * .4);
    vec2 fd = vec2(cos(h6 * 6.283), sin(h6 * 6.283));
    // courbure : pente propre + vent en rafales qui traversent le champ + poussée du 4x4 + trace couchée
    vec2 wp = vec2(-uWind.y, uWind.x);
    float gust = .5 + .5 * sin(dot(bp, uWind) * .13 - uTime * 1.7 + sin(dot(bp, wp) * .05) * 2.); gust *= gust;
    vec2 bend = vec2(cos(h7 * 6.283), sin(h7 * 6.283)) * .22 + uWind * (.1 + .75 * gust * (.35 + .65 * m)) + wp * sin(uTime * 3.3 + h1 * 6.283) * .07;
    vec2 dv = bp - uCarG.xz; float dl = length(dv);
    bend += dv / max(dl, .001) * smoothstep(3., 1., dl) * 1.4;
    float age = uTime - tn.z; bend += vec2(cos(tn.w), sin(tn.w)) * (1. - smoothstep(3., 20., age)) * step(0., age) * 1.5;
    float bl = length(bend), phi = min(bl, 1.45), t = position.y, an = phi * t;
    vec2 bd = bend / max(bl, 1e-4);
    float hz = phi > 1e-3 ? (1. - cos(an)) / phi : 0., vt = phi > 1e-3 ? sin(an) / phi : t;   // arc de longueur H : le brin plie sans s'allonger
    vec3 P = vec3(bp.x + bd.x * hz * H + fd.x * position.x * Wd, hg.x - .03 + vt * H, bp.y + bd.y * hz * H + fd.y * position.x * Wd);
    transformed = alive > .5 ? P : vec3(bp.x, hg.x - 2., bp.y);   // brin retiré : tous ses sommets confondus
    vColor = mix(uBase, mix(uTipN, uTipM, m), pow(t, 1.2)) * (.85 + .3 * h2) * (1. - .22 * uWet);   // herbe mouillée plus sombre
  }`;

function bladeMat(lod, cell, bn) {
  const m = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
  const u = { uOrigin: { value: new T.Vector2() } };
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uWet: moodU.uWet, uTime, uDens, uCarG: uCarG, uWind, uBase, uTipN, uTipM, uGround: { value: ground }, uCell: { value: cell }, uBN: { value: bn }, uLod: { value: lod }, uOrigin: u.uOrigin });
    s.vertexShader = VS + s.vertexShader.replace('#include <begin_vertex>', BODY);
    s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n  normal = normalize(vNormal);');   // les deux faces éclairées comme le dessus (sinon le revers est noir)
  };
  m.customProgramCacheKey = () => 'blade' + lod;
  return { m, u };
}
// brin fin : 3 segments qui s'affinent ; brin lointain : un triangle
function bladeGeo(near, side, bn) {
  const g = new T.InstancedBufferGeometry();
  const P = near ? [-.5, 0, .5, 0, -.42, .3, .42, .3, -.28, .62, .28, .62, 0, 1] : [-.5, 0, .5, 0, 0, 1], n = P.length / 2;
  g.setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: n }, (_, i) => [P[i * 2], P[i * 2 + 1], 0]).flat(), 3));
  g.setAttribute('normal', new T.Float32BufferAttribute(new Array(n).fill(0).flatMap(() => [0, 1, 0]), 3));
  g.setAttribute('color', new T.Float32BufferAttribute(new Array(n * 3).fill(1), 3));
  g.setIndex(near ? [0, 1, 2, 1, 3, 2, 2, 3, 4, 3, 5, 4, 4, 5, 6] : [0, 1, 2]);
  const cells = side * side, a = new Float32Array(cells * bn * 3);
  for (let s = 0; s < bn; s++) for (let c = 0; c < cells; c++) { const q = (s * cells + c) * 3; a[q] = c % side; a[q + 1] = (c / side) | 0; a[q + 2] = s; }   // couche par couche : baisser la densité retire des couches entières
  g.setAttribute('aCell', new T.InstancedBufferAttribute(a, 3));
  g.instanceCount = cells * bn;
  return g;
}
const LODS = [{ near: true, cell: .5, side: 44, bn: 10 }, { near: false, cell: 1, side: 44, bn: 12 }].map((L, i) => {
  const { m, u } = bladeMat(i, L.cell, L.bn), mesh = new T.Mesh(bladeGeo(L.near, L.side, L.bn), m);
  mesh.frustumCulled = false; return { ...L, mesh, u };
});
export const grass = new T.Group(); for (const L of LODS) grass.add(L.mesh); scene.add(grass);

let ti = 1e9, tj = 1e9, density = 1, dirty = false, upT = 0;
export function setGrassDensity(d) { density = d; uDens.value = d; for (const L of LODS) L.mesh.geometry.instanceCount = Math.ceil(d * L.bn) * L.side * L.side; }
export function getGrassDensity() { return density; }
export function resetGrass() { ti = tj = 1e9; }

const mod = (a, n) => ((a % n) + n) % n;
function fill(I, J) {
  const x = I * TS, z = J * TS, h = sample(x, z), q = (mod(I, RES) + RES * mod(J, RES)) * 4;
  const ok = S.t === 3 && Math.hypot(S.dx, S.dz) < .7 && wl(x, z) < h - .1;
  data[q] = h; data[q + 1] = ok ? 1 + meadowAt(x, z) : 0; data[q + 2] = -1e4; data[q + 3] = 0;
}
// à appeler chaque image avec la position du 4x4 : la carte du sol glisse avec lui (seules les bandes qui entrent sont calculées)
export function updateGrass(car) {
  uCarG.value.copy(car);
  for (const L of LODS) L.u.uOrigin.value.set(Math.floor(car.x / L.cell) - L.side / 2, Math.floor(car.z / L.cell) - L.side / 2);
  const ni = Math.round(car.x / TS) - RES / 2, nj = Math.round(car.z / TS) - RES / 2;
  if (Math.abs(ni - ti) >= 3 || Math.abs(nj - tj) >= 3) {
    const pi = ti, pj = tj; ti = ni; tj = nj;
    for (let J = nj; J < nj + RES; J++) for (let I = ni; I < ni + RES; I++) if (I < pi || I >= pi + RES || J < pj || J >= pj + RES) fill(I, J);
    ground.needsUpdate = true; dirty = false; upT = uTime.value;
  } else if (dirty && uTime.value - upT > .1) { ground.needsUpdate = true; dirty = false; upT = uTime.value; }   // traces : 10 envois par seconde suffisent
}
// une roue passe : l'herbe sous elle se couche dans le sens de la marche et se relève en ~20 s
export function trampleGrass(x, z, dir) {
  const R = .45, now = uTime.value;
  for (let J = Math.round((z - R) / TS); J <= Math.round((z + R) / TS); J++) for (let I = Math.round((x - R) / TS); I <= Math.round((x + R) / TS); I++) {
    if (I < ti || I >= ti + RES || J < tj || J >= tj + RES || (I * TS - x) ** 2 + (J * TS - z) ** 2 > R * R) continue;
    const q = (mod(I, RES) + RES * mod(J, RES)) * 4; if (!data[q + 1] || now - data[q + 2] < .25) continue;
    data[q + 2] = now; data[q + 3] = dir; dirty = true;
  }
}
