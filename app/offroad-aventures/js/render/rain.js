// Pluie : traînées fines autour de la caméra, en un seul appel de rendu. Chaque goutte tombe en boucle dans une
// boîte de 44 × 22 × 44 m qui suit la caméra (positions recalculées dans le shader : rien à mettre à jour côté processeur).
import { T, scene, uTime, moodU } from './ctx.js';

const N = 2600, BX = 44, BY = 22;
const geo = new T.InstancedBufferGeometry();
geo.setAttribute('position', new T.Float32BufferAttribute([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 1, 0], 3));   // x : côté, y : 0 bas / 1 haut
geo.setIndex([0, 1, 2, 0, 2, 3]);
const seed = new Float32Array(N * 3); for (let i = 0; i < N * 3; i++) seed[i] = Math.random();
geo.setAttribute('aSeed', new T.InstancedBufferAttribute(seed, 3)); geo.instanceCount = N;
const uCam = { value: new T.Vector3() }, uDens = { value: 1 };
const mat = new T.ShaderMaterial({
  uniforms: { uTime, uCam, uDens, uRain: moodU.uRain }, transparent: true, depthWrite: false,
  vertexShader: `uniform float uTime,uDens,uRain;uniform vec3 uCam;attribute vec3 aSeed;varying float vA;varying float vY;
    void main(){
      float sp = 9. + aSeed.z * 4.;   // vitesse de chute
      vec3 w = vec3(aSeed.x * ${BX}., mod(aSeed.y * ${BY}. - uTime * sp, ${BY}.), aSeed.z * ${BX}.);
      w.xz = uCam.xz + mod(w.xz - uCam.xz + ${BX / 2}., ${BX}.) - ${BX / 2}.; w.y += uCam.y - ${BY * .55};
      w.x += uTime * .6 * 0.;   // pas de vent latéral pour l'instant
      vec4 a = viewMatrix * vec4(w, 1.), b = viewMatrix * vec4(w + vec3(.25, .9, .1) * (.45 + aSeed.z * .3), 1.);   // traînée inclinée
      vec2 d = normalize(b.xy - a.xy + 1e-5), n = vec2(-d.y, d.x);
      vec4 v = mix(a, b, position.y); v.xy += n * position.x * .02;
      float keep = step(fract(aSeed.x * 91.7 + aSeed.y * 13.3), uDens) * uRain;
      vA = keep * smoothstep(1.5, 4., -v.z) * (1. - smoothstep(18., 26., -v.z)); vY = position.y;
      gl_Position = projectionMatrix * v; if (keep < .5) gl_Position = vec4(2., 2., 2., 1.);
    }`,
  fragmentShader: 'varying float vA;varying float vY;void main(){gl_FragColor=vec4(.88,.92,.96,vA*(.22+.4*vY));}',
});
export const rain = new T.Mesh(geo, mat); rain.frustumCulled = false; rain.renderOrder = 3; scene.add(rain);
export function updateRain(cam, density) { rain.visible = moodU.uRain.value > 0; uCam.value.copy(cam.position); uDens.value = density; }
