// Contexte de rendu partagé : moteur WebGL, scène, lumière, caméra isométrique, temps des shaders.
import * as T from 'three';
import { PI } from '../util.js';
export { T };

export const uTime = { value: 0 };
// météo partagée par les shaders : sol mouillé (0..1), pluie (0..1), couleur des flaques (reflet du ciel)
export const moodU = { uWet: { value: 0 }, uRain: { value: 0 }, uPud: { value: new T.Color(0x5a6670) } };
export const renderer = new T.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
export const maxDpr = Math.min(devicePixelRatio || 1, 2);
let dpr = maxDpr;
renderer.setPixelRatio(dpr);
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
renderer.setClearColor(0x1d6a8c);
document.body.prepend(renderer.domElement);

export const scene = new T.Scene();
export const hemi = new T.HemisphereLight(0xdcefff, 0x6a5638, 1.05); scene.add(hemi);
export const sun = new T.DirectionalLight(0xfff0d6, 3.1);
sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
Object.assign(sun.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 1, far: 220 });
sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.05;
scene.add(sun, sun.target);
export const SUN = new T.Vector3(-0.5, 1, 0.38).normalize();

// Deux caméras : 3D perspective derrière le véhicule (« chase ») et isométrique (« iso », vue maquette).
export const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 700);
export const cam3 = new T.PerspectiveCamera(42, innerWidth / innerHeight, .3, 600);
export const EL = 0.6155, VIEW = 27;
export const view = { mode: 'chase', az: PI / 4, azT: PI / 4, zoom: 1, zoom3: 1 };
export const tgt = new T.Vector3();
export const viewDir = new T.Vector3(0, 1, 0);      // direction cible → caméra, pour les reflets
export const pU = { uScale: { value: 20 }, uScaleP: { value: 800 }, uPersp: { value: 1 } }; // taille des particules
export const BG = { sky: new T.Color(0xa9d2e6), sea: new T.Color(0x1d6a8c) }, fog = new T.Fog(0xa9d2e6, 70, 240);   // couleurs modifiées par le moment (render/sky.js)
export const activeCam = () => view.mode === 'iso' ? camera : cam3;
export function applyViewMode() {
  const iso = view.mode === 'iso';
  scene.fog = iso ? null : fog; renderer.setClearColor(iso ? BG.sea : BG.sky); frustum();
}

export function frustum() {
  const a = innerWidth / innerHeight, s = VIEW / view.zoom / 2;
  if (a < 1) { camera.left = -s; camera.right = s; camera.top = s / a; camera.bottom = -s / a; }
  else { camera.top = s; camera.bottom = -s; camera.left = -s * a; camera.right = s * a; }
  camera.updateProjectionMatrix(); pU.uScale.value = renderer.domElement.height / (camera.top - camera.bottom);
  cam3.aspect = a; cam3.fov = a < 1 ? 55 : 45; cam3.updateProjectionMatrix();
  pU.uScaleP.value = renderer.domElement.height / (2 * Math.tan(cam3.fov * PI / 360)); pU.uPersp.value = view.mode === 'iso' ? 0 : 1;
}
export function getDpr() { return dpr; }
export function setDpr(d) { dpr = d; renderer.setPixelRatio(d); renderer.setSize(innerWidth, innerHeight); frustum(); }
addEventListener('resize', () => { renderer.setSize(innerWidth, innerHeight); frustum(); });
frustum();

// Coupe en transparence : le relief entre la caméra et le 4x4 s'efface par trame.
export const cutU = { value: new T.Vector3(0, 0, -1e4) };
export function cutaway(m) {
  m.onBeforeCompile = s => {
    s.uniforms.uCarV = cutU;
    s.fragmentShader = 'uniform vec3 uCarV;\n' + s.fragmentShader.replace('#include <clipping_planes_fragment>',
      'vec3 fp=-vViewPosition;float cut=smoothstep(9.,4.5,length(fp.xy-uCarV.xy))*smoothstep(1.,2.6,fp.z-uCarV.z)*smoothstep(-1.7,-.9,fp.y-uCarV.y);if(cut>0.){float th=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(th<cut*.93)discard;}\n#include <clipping_planes_fragment>');
  };
  return m;
}
