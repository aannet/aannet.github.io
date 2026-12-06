// Ciel et lumière selon le moment : dôme dégradé (zénith → horizon, halo autour du soleil), soleil, ciel ambiant,
// brouillard, mer, teinte des eaux sans éclairage. Un seul appel de rendu pour le ciel, rien en plus pour les ombres.
import { T, scene, sun, SUN, hemi, BG, fog, applyViewMode, moodU } from './ctx.js';
import { wMat, moodTint } from './world-view.js';
import { MOOD } from '../world/weather.js';

const U = { uZen: { value: new T.Color() }, uHor: { value: new T.Color() }, uGlow: { value: new T.Color() }, uSun: { value: new T.Vector3() } };
export const sky = new T.Mesh(new T.SphereGeometry(480, 24, 12), new T.ShaderMaterial({
  uniforms: U, side: T.BackSide, depthWrite: false, fog: false,
  vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}',
  fragmentShader: 'uniform vec3 uZen,uHor,uGlow,uSun;varying vec3 vD;void main(){vec3 d=normalize(vD);float h=clamp(d.y,0.,1.),s=max(dot(d,uSun),0.);' +
    'vec3 c=mix(uHor,uZen,smoothstep(.02,.5,h));c+=uGlow*(pow(s,10.)*.45+pow(s,90.)*.6)*(1.-h*.6);c=mix(c,vec3(1.,.97,.9),smoothstep(.9985,.9993,s));gl_FragColor=vec4(c,1.);}',
}));
sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky);

// applique MOOD (après setMood) ; iso : pas de ciel visible, seule la mer de fond prend la teinte
export function applyMood() {
  const M = MOOD;
  SUN.set(...M.sun).normalize(); sun.color.setHex(M.sunC); sun.intensity = M.sunI;
  hemi.color.setHex(M.hemiS); hemi.groundColor.setHex(M.hemiG); hemi.intensity = M.hemiI;
  U.uZen.value.setHex(M.zen); U.uHor.value.setHex(M.hor); U.uGlow.value.setHex(M.glow); U.uSun.value.copy(SUN);
  fog.color.setHex(M.hor); fog.near = M.fogN; fog.far = M.fogF; BG.sky.setHex(M.hor);
  BG.sea.setHex(M.sea).multiplyScalar(.62);
  wMat.color.setHex(M.sea); wMat.specular.setHex(M.seaSpec);
  moodTint.value.set(...M.tint);
  moodU.uWet.value = M.wet; moodU.uRain.value = M.rain; moodU.uPud.value.setHex(M.hor).multiplyScalar(.62);
  applyViewMode();
}
// chaque image : le dôme suit la caméra
export function updateSky(cam, iso) { sky.visible = !iso; sky.position.copy(cam.position); }
