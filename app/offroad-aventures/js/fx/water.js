// Effets d'eau autour du véhicule : ondes éclairées (sillage en V), écume sur la coque, remous, gouttes.
import { T, scene, uTime, SUN, EL, view } from '../render/ctx.js';
import { NOISE } from '../render/geom.js';
import { clamp, lerp, PI } from '../util.js';
import { current } from '../world/terrain.js';
import { car, wheels } from '../vehicle/physics.js';
import { emit } from './particles.js';

// Décalques d'écume qui dérivent avec le courant.
const DMAX = 360, dGeo = new T.PlaneGeometry(1, 1); dGeo.rotateX(-PI / 2);
const dB = new Float32Array(DMAX).fill(-1e4), dLf = new Float32Array(DMAX).fill(1), dK = new Float32Array(DMAX), dS0 = new Float32Array(DMAX), dS1 = new Float32Array(DMAX), dVx = new Float32Array(DMAX), dVz = new Float32Array(DMAX);
const DATTR = [['aBirth', dB], ['aLife', dLf], ['aKind', dK], ['aS0', dS0], ['aS1', dS1], ['aVx', dVx], ['aVz', dVz]];
DATTR.forEach(([n, a]) => dGeo.setAttribute(n, new T.InstancedBufferAttribute(a, 1)));
const dMat = new T.ShaderMaterial({ uniforms: { uTime }, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
  vertexShader: 'attribute float aBirth;attribute float aLife;attribute float aKind;attribute float aS0;attribute float aS1;attribute float aVx;attribute float aVz;uniform float uTime;varying vec2 vUv;varying float vAge;varying float vK;varying float vSeed;void main(){vUv=uv;vK=aKind;vSeed=fract(aBirth*7.31);float age=uTime-aBirth,a=clamp(age/aLife,0.,1.);vAge=a;float s=abs(aKind-1.)<.5?mix(aS0,aS1,1.-(1.-a)*(1.-a)):mix(aS0,aS1,a);vec4 wp=instanceMatrix*vec4(position*s,1.);wp.xz+=vec2(aVx,aVz)*min(age,aLife);gl_Position=projectionMatrix*modelViewMatrix*wp;}',
  fragmentShader: NOISE + 'varying vec2 vUv;varying float vAge;varying float vK;varying float vSeed;void main(){float r=length(vUv-.5)*2.;float al;if(vK<.5){al=smoothstep(.8,.92,r)*smoothstep(1.,.94,r)*(1.-vAge)*.55;}else if(vK>1.5){float an=atan(vUv.y-.5,vUv.x-.5);float n=vn(vec2(an*4.+vSeed*30.,vAge*3.));al=(smoothstep(.82,.93,r)*smoothstep(1.,.95,r)*.95+smoothstep(.6,.86,r)*smoothstep(.93,.86,r)*.2)*(1.-vAge)*(1.-vAge)*(.4+.6*n);}else{float n=vn(vUv*5.+vSeed*20.)*.6+vn(vUv*11.+vSeed*7.)*.4;al=smoothstep(1.,.3,r)*smoothstep(.36+vAge*.3,.6+vAge*.3,n)*pow(1.-vAge,1.3)*.92;}if(al<.01)discard;gl_FragColor=vec4(.95,.98,1.,al);}' });
const decals = new T.InstancedMesh(dGeo, dMat, DMAX); decals.frustumCulled = false; decals.renderOrder = 4;
{ const z = new T.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < DMAX; i++) decals.setMatrixAt(i, z); }
scene.add(decals);
let dI = 0, dDirty = false; const _dm = new T.Matrix4(), _dq = new T.Quaternion(), _dv = new T.Vector3(), _ds = new T.Vector3(), _Y = new T.Vector3(0, 1, 0);
function decal(x, y, z, k, s0, s1, life, rot = Math.random() * 6.28, sx = 1, sz = 1, vx = 0, vz = 0) {
  _dq.setFromAxisAngle(_Y, rot); _dm.compose(_dv.set(x, y, z), _dq, _ds.set(sx, 1, sz)); decals.setMatrixAt(dI, _dm);
  dB[dI] = uTime.value; dLf[dI] = life; dK[dI] = k; dS0[dI] = s0; dS1[dI] = s1; dVx[dI] = vx; dVz[dI] = vz; dI = (dI + 1) % DMAX; dDirty = true;
}

// Couche d'ondes : anneaux qui se propagent depuis l'étrave, éclairés comme une vraie surface.
const NS = 32, srcV = [...Array(NS)].map(() => new T.Vector4(0, 0, -99, 0));
const colU = { uTime, uA: { value: 0 }, uRel: { value: new T.Vector2() }, uOff: { value: new T.Vector2() }, uSrc: { value: srcV }, uCur: { value: new T.Vector2() }, uCar: { value: new T.Vector3() }, uL: { value: new T.Vector3() }, uV: { value: new T.Vector3() } };
const layer = new T.Mesh(new T.PlaneGeometry(20, 20).rotateX(-PI / 2), new T.ShaderMaterial({ uniforms: colU, transparent: true, depthWrite: false,
  vertexShader: 'varying vec2 vW;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
  fragmentShader: NOISE + 'uniform float uTime;uniform float uA;uniform vec2 uRel;uniform vec2 uOff;uniform vec4 uSrc[' + NS + '];uniform vec2 uCur;uniform vec3 uCar;uniform vec3 uL;uniform vec3 uV;varying vec2 vW;' +
    'void main(){vec2 g=vec2(0.);float crest=0.;' +
    'for(int i=0;i<' + NS + ';i++){vec4 S=uSrc[i];float age=uTime-S.z;if(S.w<=0.||age<0.||age>2.4)continue;vec2 d=vW-(S.xy+uCur*age);float r=length(d)+.001;float ph=r-2.2*age-.25;if(abs(ph)>2.2)continue;' +
    'float env=exp(-ph*ph*1.1),amp=S.w*(1.-age/2.4)/sqrt(1.+r*.7),k=5.2;g+=d/r*amp*env*(-k*sin(k*ph)-2.2*ph*cos(k*ph));crest+=amp*env*max(cos(k*ph),0.);}' +
    'vec3 n=normalize(vec3(-g.x*.3,1.,-g.y*.3));float sh=dot(n,uL)-uL.y;float sp=pow(max(dot(reflect(-uL,n),uV),0.),50.);' +
    'vec2 lp=vW-uCar.xy;float cy=cos(uCar.z),sy=sin(uCar.z);vec2 pl=vec2(lp.x*cy-lp.y*sy,lp.x*sy+lp.y*cy);' +
    'vec2 q=abs(pl)-vec2(.55,1.85);float dd=length(max(q,0.))+min(max(q.x,q.y),0.)-.5;float rl=length(uRel);vec2 rd=rl>.05?uRel/rl:vec2(0.);' +
    'float face=dot(normalize(pl+.0001),rd)*clamp(rl/3.,0.,1.);float bow=max(face,0.),stern=max(-face,0.);float w=.5+bow*1.1;' +
    'vec2 fp=pl-uOff;float nz=vn(fp*2.3+uTime*.2)*.6+vn(fp*5.1+3.)*.4;' +
    'float foam=(smoothstep(-.2,.05,dd)*smoothstep(w,0.,dd)*(1.-stern*.6)*smoothstep(.35,.7,nz+.35*(1.-clamp(dd/w,0.,1.))))*uA+smoothstep(.35,.9,crest)*.5*nz;' +
    'vec3 col=sh>0.?vec3(1.):vec3(.03,.2,.3);float a=clamp(abs(sh)*4.5,0.,.6)+sp*.7;col=mix(col,vec3(.96,.98,1.),clamp(foam,0.,1.));a=max(a,clamp(foam,0.,1.)*.95);' +
    'a*=smoothstep(9.8,7.,length(lp));if(a<.01)discard;gl_FragColor=vec4(col,a);}' }));
layer.renderOrder = 4; layer.visible = false; layer.frustumCulled = false; scene.add(layer);
let sI = 0, lastSrc = -99;
function wave(x, z, amp) { srcV[sI].set(x, z, uTime.value, amp); sI = (sI + 1) % NS; lastSrc = uTime.value; }

export function clearWaterFX() {
  for (const v of srcV) v.set(0, 0, -99, 0);
  dB.fill(-1e4); dGeo.attributes.aBirth.needsUpdate = true;
}

let dripT = 0, wasIn = false, bowD = 0, sternD = 0, stillT = 0, bowSide = 1;
const _wp = new T.Vector3(), _rv = new T.Vector3(), _f = new T.Vector3(), _r = new T.Vector3(), _cw = { x: 0, z: 0 };
export function waterFX(dt, wlc, depth, stalled) {
  const inW = depth > .12 && car.p.y - .95 < wlc + .35 && !stalled;
  current(car.p.x, car.p.z, _cw); const cx = _cw.x * 1.3, cz = _cw.z * 1.3;
  _rv.set(car.v.x - cx, 0, car.v.z - cz); const rs = _rv.length();          // vitesse par rapport à l'eau
  _f.set(0, 0, 1).applyQuaternion(car.q); _r.set(1, 0, 0).applyQuaternion(car.q);
  const yaw = Math.atan2(_f.x, _f.z), rl = _rv.x * _r.x + _rv.z * _r.z, rf = _rv.x * _f.x + _rv.z * _f.z;
  const tA = inW ? clamp(depth * 2.5, 0, 1) * (.45 + Math.min(1, rs * .22)) : 0;
  colU.uA.value = lerp(colU.uA.value, tA, Math.min(1, dt * 5));
  colU.uRel.value.lerp(_dv.set(rl, rf, 0), Math.min(1, dt * 6));
  colU.uOff.value.x = (colU.uOff.value.x + rl * dt * .9) % 100; colU.uOff.value.y = (colU.uOff.value.y + rf * dt * .9) % 100;
  layer.visible = colU.uA.value > .02 || uTime.value - lastSrc < 2.5;
  if (layer.visible) {
    layer.position.set(car.p.x, wlc + .06, car.p.z); colU.uCar.value.set(car.p.x, car.p.z, yaw); colU.uCur.value.set(cx, cz);
    colU.uL.value.copy(SUN); colU.uV.value.set(Math.sin(view.az) * Math.cos(EL), Math.sin(EL), Math.cos(view.az) * Math.cos(EL));
  }
  if (inW && !wasIn) wave(car.p.x, car.p.z, .7);
  if (inW) {
    if (rs > .7) {
      // étrave = point de la coque qui fend l'eau (l'avant en marche avant, l'amont si le courant pousse)
      const lx = rl / rs, lz = rf / rs, k = Math.min(1.05 / Math.max(Math.abs(lx), 1e-3), 2.3 / Math.max(Math.abs(lz), 1e-3));
      bowD += rs * dt;
      if (bowD > Math.max(.55, rs * .09)) {
        bowD = 0; bowSide = -bowSide;
        _wp.set(clamp(lx * k - lz * .7 * bowSide, -1.1, 1.1), 0, clamp(lz * k + lx * .7 * bowSide, -2.35, 2.35)).applyQuaternion(car.q).add(car.p);
        wave(_wp.x, _wp.z, clamp(.16 + rs * .06, .16, .55));
      }
      sternD += rs * dt;
      if (sternD > .3) {
        sternD = 0; const ra = Math.atan2(_rv.x, _rv.z);
        for (const sd of [-.7, .7]) { _wp.set(clamp(-lx * k - lz * sd, -1.1, 1.1), 0, clamp(-lz * k + lx * sd, -2.4, 2.4)).applyQuaternion(car.q).add(car.p); decal(_wp.x, wlc + .05, _wp.z, 1, .7, 1.6 + rs * .2, 2.2 + Math.random(), ra, .7, 1.8, cx * .9, cz * .9); }
      }
      if (rs > 2.2) {
        const n = Math.random() < rs * dt * 7 ? 2 : 0;
        for (let i = 0; i < n; i++) {
          const sd = Math.random() < .5 ? -1 : 1, px = -_rv.z / rs * sd, pz = _rv.x / rs * sd;
          _wp.set(clamp(lx * k, -1.1, 1.1), 0, clamp(lz * k, -2.35, 2.35)).applyQuaternion(car.q).add(car.p);
          emit(_wp.x + px * .8, wlc + .1, _wp.z + pz * .8, px * (1.5 + rs * .25) + car.v.x * .5, 2 + Math.random() * 1.5 + rs * .2, pz * (1.5 + rs * .25) + car.v.z * .5, .7, .3, .6, .94, .98, 1, .85, 9.8, .5);
        }
      }
      stillT = Math.min(stillT, .3);
    } else {
      stillT -= dt;
      if (stillT <= 0) { stillT = .9 + Math.random() * .4; const wh = wheels[Math.floor(Math.random() * 4)], useW = Math.random() < .5; wave(useW ? wh.cp.x : car.p.x, useW ? wh.cp.z : car.p.z, .13); }
    }
  }
  if (wasIn && !inW && !stalled) dripT = 2.6; wasIn = inW;
  if (dripT > 0) {
    dripT -= dt; let n = dripT / 2.6 * 45 * dt;
    while (n > 0) { if (Math.random() < n) { _wp.set((Math.random() - .5) * 1.8, -.42, (Math.random() - .5) * 4.2).applyQuaternion(car.q).add(car.p); emit(_wp.x, _wp.y, _wp.z, car.v.x * .3, -.5, car.v.z * .3, .5, .13, .08, .82, .92, 1, .9, 9.8, .2); } n -= 1; }
  }
  if (dDirty) { dDirty = false; decals.instanceMatrix.needsUpdate = true; for (const [k] of DATTR) dGeo.attributes[k].needsUpdate = true; }
}
