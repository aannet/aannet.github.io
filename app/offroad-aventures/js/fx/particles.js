// Traces de pneus (décalques instanciés qui s'effacent) et particules (poussière, gerbes, gouttes).
import { T, scene, uTime, pU } from '../render/ctx.js';
import { lerp, PI } from '../util.js';

// --- traces de pneus
const MARKS = 1800;
const mGeo = new T.PlaneGeometry(1, 1); mGeo.rotateX(-PI / 2);
const mBirth = new Float32Array(MARKS).fill(-1e4), mTone = new Float32Array(MARKS);
mGeo.setAttribute('aBirth', new T.InstancedBufferAttribute(mBirth, 1));
mGeo.setAttribute('aTone', new T.InstancedBufferAttribute(mTone, 1));
const mMat = new T.ShaderMaterial({ uniforms: { uTime }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
  vertexShader: 'attribute float aBirth;attribute float aTone;uniform float uTime;varying float vA;varying float vT;varying vec2 vUv;void main(){vUv=uv;vT=aTone;vA=clamp(1.-(uTime-aBirth)/32.,0.,1.);gl_Position=vA<=0.?vec4(2.,2.,2.,1.):projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
  fragmentShader: 'varying float vA;varying float vT;varying vec2 vUv;void main(){float tr=.62+.38*step(.5,fract(vUv.y*3.));float e=smoothstep(0.,.18,vUv.x)*smoothstep(1.,.82,vUv.x);vec3 c=mix(vec3(.45,.36,.22),vec3(.22,.3,.13),vT);gl_FragColor=vec4(c,vA*.5*tr*e*mix(1.,.6,vT));}' });
const marks = new T.InstancedMesh(mGeo, mMat, MARKS); marks.frustumCulled = false; marks.renderOrder = 1;
{ const z = new T.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < MARKS; i++) marks.setMatrixAt(i, z); }
scene.add(marks); let mIdx = 0;
const _m = new T.Matrix4(), _s = new T.Vector3(), _fw = new T.Vector3(), _sc = new T.Vector3(.3, 1, .52);
export function addMark(cp, n, wf, tone) {
  _fw.copy(wf).addScaledVector(n, -wf.dot(n)).normalize(); _s.crossVectors(n, _fw).normalize();
  _m.makeBasis(_s, n, _fw).scale(_sc).setPosition(cp.x + n.x * .04, cp.y + n.y * .04, cp.z + n.z * .04);
  marks.setMatrixAt(mIdx, _m); mBirth[mIdx] = uTime.value; mTone[mIdx] = tone; mIdx = (mIdx + 1) % MARKS;
  marks.instanceMatrix.needsUpdate = true; mGeo.attributes.aBirth.needsUpdate = true; mGeo.attributes.aTone.needsUpdate = true;
}
export function clearMarks() { mBirth.fill(-1e4); mGeo.attributes.aBirth.needsUpdate = true; }

// --- particules (points à taille réelle en mètres)
const PMAX = 900, pPos = new Float32Array(PMAX * 3), pCol = new Float32Array(PMAX * 3), pA = new Float32Array(PMAX), pSz = new Float32Array(PMAX);
const pV = new Float32Array(PMAX * 3), pL = new Float32Array(PMAX), pML = new Float32Array(PMAX), pS0 = new Float32Array(PMAX), pS1 = new Float32Array(PMAX), pA0 = new Float32Array(PMAX), pG = new Float32Array(PMAX), pD = new Float32Array(PMAX);
const pGeo = new T.BufferGeometry();
pGeo.setAttribute('position', new T.BufferAttribute(pPos, 3)); pGeo.setAttribute('aColor', new T.BufferAttribute(pCol, 3)); pGeo.setAttribute('aAlpha', new T.BufferAttribute(pA, 1)); pGeo.setAttribute('aSize', new T.BufferAttribute(pSz, 1));
const pMat = new T.ShaderMaterial({ uniforms: pU, transparent: true, depthWrite: false,
  vertexShader: 'attribute vec3 aColor;attribute float aAlpha;attribute float aSize;uniform float uScale;uniform float uScaleP;uniform float uPersp;varying vec3 vC;varying float vA;void main(){vC=aColor;vA=aAlpha;vec4 mv=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mv;gl_PointSize=aAlpha<=0.?0.:min(256.,uPersp>.5?aSize*uScaleP/max(-mv.z,.3):aSize*uScale);if(aAlpha<=0.)gl_Position=vec4(2.,2.,2.,1.);}',
  fragmentShader: 'varying vec3 vC;varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(vC,vA*smoothstep(.5,.15,d));}' });
const pts = new T.Points(pGeo, pMat); pts.frustumCulled = false; pts.renderOrder = 3; scene.add(pts);
let pNext = 0, cDirty = false;
export function emit(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a, grav, drag) {
  const i = pNext; pNext = (pNext + 1) % PMAX;
  pPos[i * 3] = x; pPos[i * 3 + 1] = y; pPos[i * 3 + 2] = z; pV[i * 3] = vx; pV[i * 3 + 1] = vy; pV[i * 3 + 2] = vz;
  pL[i] = life; pML[i] = life; pS0[i] = s0; pS1[i] = s1; pCol[i * 3] = r; pCol[i * 3 + 1] = g; pCol[i * 3 + 2] = b; cDirty = true; pA0[i] = a; pG[i] = grav; pD[i] = drag;
}
export function updParticles(dt) {
  for (let i = 0; i < PMAX; i++) {
    if (pL[i] <= 0) { if (pA[i]) { pA[i] = 0; pSz[i] = 0; } continue; }
    pL[i] -= dt; const k = 1 - pL[i] / pML[i], dr = Math.exp(-pD[i] * dt);
    pV[i * 3] *= dr; pV[i * 3 + 2] *= dr; pV[i * 3 + 1] = pV[i * 3 + 1] * dr - pG[i] * dt;
    pPos[i * 3] += pV[i * 3] * dt; pPos[i * 3 + 1] += pV[i * 3 + 1] * dt; pPos[i * 3 + 2] += pV[i * 3 + 2] * dt;
    pSz[i] = lerp(pS0[i], pS1[i], k); pA[i] = pA0[i] * (1 - k) * Math.min(1, k * 8 + .2);
  }
  pGeo.attributes.position.needsUpdate = true; pGeo.attributes.aAlpha.needsUpdate = true; pGeo.attributes.aSize.needsUpdate = true;
  if (cDirty) { pGeo.attributes.aColor.needsUpdate = true; cDirty = false; }   // couleurs : seulement après une émission
}
