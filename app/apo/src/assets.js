import * as THREE from 'three';
import { patchShader } from './shader.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { clone as skClone } from 'three/addons/utils/SkeletonUtils.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

// Chargement avec progression réelle (octets reçus).
export async function loadAssets(onProgress) {
  // Les 3 GLB sont livrés en base64 dans un seul JSON (types servis partout, progression réelle).
  const res = await fetch('assets/apo-assets.json');
  if (!res.ok) throw new Error('assets ' + res.status);
  const total = +res.headers.get('content-length') || 2620000;
  const reader = res.body.getReader(); const chunks = []; let got = 0;
  for (;;) {
    const { done, value } = await reader.read(); if (done) break;
    chunks.push(value); got += value.length; onProgress(Math.min(1, got / total));
  }
  const text = new TextDecoder().decode(await new Blob(chunks).arrayBuffer());
  const data = JSON.parse(text);
  const b64 = (s) => { const bin = atob(s); const u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i); return u.buffer; };
  const bufs = [b64(data.male), b64(data.female), b64(data.anims), b64(data.psx)];
  const loader = new GLTFLoader();
  const parse = (b) => new Promise((ok, ko) => loader.parse(b, './', ok, ko));
  const [male, female, anims, psx] = await Promise.all(bufs.map(parse));
  mergeEyes(male.scene); mergeEyes(female.scene);
  const clips = {};
  for (const c of anims.animations) clips[c.name] = c;
  return { male, female, clips: buildClipSets(clips), psx: psx.scene };
}

// Yeux fondus dans le maillage du corps (revue optimisations v0.24.0, G3) : un draw de moins par personnage.
// Les sommets des yeux portent aEye = 1 ; le shader des vêtements leur donne la couleur uEye.
function mergeEyes(scene) {
  const sk = []; scene.updateMatrixWorld(true); scene.traverse((o) => { if (o.isSkinnedMesh) sk.push(o); });
  const body = sk.find((o) => !/Eye/i.test(o.material.name)), eyes = sk.filter((o) => /Eye/i.test(o.material.name));
  if (!body || !eyes.length) return;
  const same = (o) => o.skeleton.bones.length === body.skeleton.bones.length && o.skeleton.bones.every((b, i) => b === body.skeleton.bones[i]) && o.bindMatrix.equals(body.bindMatrix);
  const ok = eyes.filter(same); if (!ok.length) return;
  const names = Object.keys(body.geometry.attributes).filter((n) => ok.every((o) => o.geometry.attributes[n]));
  const prep = (g, flag) => {
    const c = new THREE.BufferGeometry(); for (const n of names) c.setAttribute(n, g.attributes[n]); if (g.index) c.setIndex(g.index);
    c.setAttribute('aEye', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count).fill(flag), 1)); return c;
  };
  const merged = mergeGeometries([prep(body.geometry, 0), ...ok.map((o) => prep(o.geometry, 1))]);
  if (!merged) return;
  body.geometry = merged; for (const o of ok) o.parent.remove(o);
}

// Découpe haut/bas du corps pour superposer visée (haut) et locomotion (bas).
const UPPER = /spine|neck|Head|clavicle|upperarm|lowerarm|hand|index|middle|pinky|ring|thumb/;
function split(clip, upper) {
  const tracks = clip.tracks.filter((t) => UPPER.test(t.name.split('.')[0]) === upper);
  return new THREE.AnimationClip(clip.name + (upper ? '_U' : '_L'), clip.duration, tracks);
}
const FINGERS = /index|middle|pinky|ring|thumb/;
function buildClipSets(c) {
  // clips propres aux zombies : pistes des doigts retirées (invisibles à cette distance, moitié du coût du mixer)
  for (const k of Object.keys(c)) if (/^z[A-Z]/.test(k)) c[k] = new THREE.AnimationClip(k, c[k].duration, c[k].tracks.filter((t) => !FINGERS.test(t.name)));
  const full = c, U = {}, L = {};
  for (const k of Object.keys(c)) { U[k] = split(c[k], true); L[k] = split(c[k], false); }
  return { full, U, L };
}

// ---- Vêtements par shader : régions calculées sur la pose de liaison (T-pose, Y-up, mètres)
const OUTFITS = {
  hero: { pants: 0x2a2f36, boots: 0x1b1916, shirt: 0x4b5435, vest: 0x22262a, sleeve: 0.8, skin: [1, 1, 1], mask: -1, zombie: 0, hat: 0x2b2b2e },
  raider: { pants: 0x4a3a2b, boots: 0x231c16, shirt: 0x6e231c, vest: 0x3b2f25, sleeve: 0.5, skin: [1, 0.96, 0.92], mask: 0x1d1d1d, zombie: 0, hat: 0x5a1612 },
};
const ZSHIRTS = [0x6b6f5a, 0x7a5f4a, 0x4f5d6e, 0x8a8170, 0x5e4a52, 0x9a9488];
const ZPANTS = [0x3b4656, 0x4b4033, 0x2f3237, 0x55524a];

function clothingMaterial(base, o) {
  const m = new THREE.MeshLambertMaterial({ map: base.map });
  const u = {
    uPants: { value: new THREE.Color(o.pants) }, uBoots: { value: new THREE.Color(o.boots) },
    uShirt: { value: new THREE.Color(o.shirt) }, uVest: { value: new THREE.Color(o.vest) },
    uSkin: { value: new THREE.Vector3(...o.skin) }, uSleeve: { value: o.sleeve },
    uMask: { value: new THREE.Color(o.mask < 0 ? 0 : o.mask) }, uHasMask: { value: o.mask < 0 ? 0 : 1 },
    uZombie: { value: o.zombie }, uHat: { value: new THREE.Color(o.hat || 0) }, uHasHat: { value: o.hat ? 1 : 0 }, uSeed: { value: Math.random() * 10 }, uFlash: { value: 0 },
    uEye: { value: new THREE.Color(o.zombie > 0.5 ? 0xd8d2a0 : 0x1c1410) },
  };
  return patchShader(m, 'apo-cloth', {
    uniforms: u,
    vertex: [['#include <common>', '#include <common>\nvarying vec3 vBind; attribute float aEye; varying float vEye;'], ['#include <begin_vertex>', '#include <begin_vertex>\nvBind = position; vEye = aEye;']],
    fragment: [['#include <common>', `#include <common>
varying vec3 vBind; varying float vEye; uniform vec3 uEye;
uniform vec3 uPants,uBoots,uShirt,uVest,uMask,uHat; uniform float uHasHat; uniform vec3 uSkin; uniform float uSleeve,uHasMask,uZombie,uSeed,uFlash;
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}`], ['#include <map_fragment>', `#include <map_fragment>
{
  vec3 b=vBind; float ax=abs(b.x);
  vec3 skin=diffuseColor.rgb*uSkin;
  if(uZombie>0.5){ float g=dot(skin,vec3(.33)); skin=mix(skin,vec3(g*.78,g*.92,g*.74),.75*clamp((uZombie-.5)*2.5,.0,1.)); skin*=.85+.3*vn(b*14.+uSeed); }
  vec3 col=skin; float cloth=0.;
  float fold=.82+.3*vn(b*vec3(10.,26.,10.)+uSeed);
  if(b.y<.12){col=uBoots;cloth=1.;}
  else if(b.y<1.0 && ax<.32){col=uPants*fold;cloth=1.;}
  else if(b.y<1.52 && (ax<.235 || (b.y>1.3 && ax<uSleeve))){
    col=uShirt*fold; cloth=1.;
    if((uZombie<.5 || dot(uVest,vec3(1.))>.01) && ax<.2 && b.y>1.04 && b.y<1.44) col=uVest*(.9+.2*vn(b*30.)); // gilet : humains, et Blindé
  }
  if(uHasHat>.5 && b.y>1.69 + .03*sin(b.x*9.)) col=uHat*(.85+.25*vn(b*40.));
  if(uHasMask>.5 && b.y>1.575 && b.y<1.66 && b.z>.0) col=uMask;
  if(uZombie>.5){
    float n=vn(b*7.+uSeed*3.);
    if(cloth>.5 && n>.68+.2*(1.-uZombie)) col=skin*.9; // Coureur (uZombie 0,6) : vêtements moins déchirés
    float bl=vn(b*5.+uSeed*7.+11.);
    col=mix(col,vec3(.22,.03,.02),smoothstep(.74,.84,bl)*.8);
  }
  if(vEye>.5) col=uEye; // yeux fondus dans le corps
  diffuseColor.rgb=mix(col,vec3(1.,.35,.25),uFlash);
}`]],
  });
}

const gunGeo = (() => {
  // pistolet : culasse le long de +Y local, crosse vers -Z local (vers le bas une fois en main)
  const slide = new THREE.BoxGeometry(0.04, 0.2, 0.05); slide.translate(0, 0.07, 0);
  const grip = new THREE.BoxGeometry(0.036, 0.055, 0.11); grip.rotateX(-0.25); grip.translate(0, -0.005, -0.06);
  return mergeGeometries([slide, grip]);
})();
const gunMat = new THREE.MeshLambertMaterial({ color: 0x1a1a1c });
// fusil à canon scié : deux canons le long de +Y local, crosse en bois vers -Z (même tenue que le pistolet)
export const shotgunParts = (() => {
  const steel = [], wood = [];
  for (const x of [-0.021, 0.021]) { const b = new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8); b.translate(x, 0.2, 0.012); steel.push(b); }
  const rec = new THREE.BoxGeometry(0.075, 0.1, 0.06); rec.translate(0, -0.02, 0.004); steel.push(rec);
  const fore = new THREE.BoxGeometry(0.07, 0.16, 0.035); fore.translate(0, 0.13, -0.02); wood.push(fore);
  const grip = new THREE.BoxGeometry(0.045, 0.06, 0.15); grip.rotateX(-0.35); grip.translate(0, -0.05, -0.07); wood.push(grip);
  return { steel: mergeGeometries(steel), wood: mergeGeometries(wood) };
})();
const woodMat = new THREE.MeshLambertMaterial({ color: 0x5a3a22 });
// fusil d'assaut (v0.33.0) : boîtier, canon, chargeur courbe, crosse ; même axe que le pistolet (+Y local = canon)
export const rifleParts = (() => {
  const steel = [], poly = [];
  const rec = new THREE.BoxGeometry(0.06, 0.34, 0.08); rec.translate(0, 0.1, 0.01); steel.push(rec);
  const bar = new THREE.CylinderGeometry(0.014, 0.014, 0.3, 8); bar.translate(0, 0.42, 0.03); steel.push(bar);
  const mag = new THREE.BoxGeometry(0.04, 0.07, 0.15); mag.rotateX(0.3); mag.translate(0, 0.12, -0.09); steel.push(mag);
  const hand = new THREE.BoxGeometry(0.07, 0.18, 0.07); hand.translate(0, 0.3, 0.01); poly.push(hand);
  const grip = new THREE.BoxGeometry(0.04, 0.05, 0.11); grip.rotateX(-0.3); grip.translate(0, -0.02, -0.06); poly.push(grip);
  const stock = new THREE.BoxGeometry(0.05, 0.22, 0.09); stock.translate(0, -0.17, -0.01); poly.push(stock);
  return { steel: mergeGeometries(steel), poly: mergeGeometries(poly) };
})();
// lance-roquettes : tube sur l'épaule (le long de +Y local), ogive à l'avant, poignée
export const rpgParts = (() => {
  const tube = [], head = [];
  const t = new THREE.CylinderGeometry(0.05, 0.05, 0.95, 10); t.translate(0, 0.18, 0.09); tube.push(t);
  const gr = new THREE.BoxGeometry(0.04, 0.05, 0.12); gr.rotateX(-0.3); gr.translate(0, -0.01, -0.02); tube.push(gr);
  const w = new THREE.ConeGeometry(0.075, 0.2, 10); w.translate(0, 0.75, 0.09); head.push(w);
  const w2 = new THREE.CylinderGeometry(0.075, 0.05, 0.08, 10); w2.translate(0, 0.62, 0.09); head.push(w2);
  return { tube: mergeGeometries(tube), head: mergeGeometries(head) };
})();
const oliveMat = new THREE.MeshLambertMaterial({ color: 0x4a5236 }), headMat = new THREE.MeshLambertMaterial({ color: 0x6b6e5a });

// Fabrique de personnage. kind: 'hero' | 'raider' | 'zombie'
function zombieOutfit(look) {
  const o = {
    pants: ZPANTS[(Math.random() * ZPANTS.length) | 0], boots: 0x2a2520, shirt: ZSHIRTS[(Math.random() * ZSHIRTS.length) | 0],
    vest: 0, sleeve: Math.random() < 0.5 ? 0.34 : 0.62, skin: [1, 1, 1], mask: -1, zombie: 1,
  };
  if (look) { const { fresh, ...r } = look; Object.assign(o, r); if (fresh) o.zombie = 0.6; } // Coureur : chair moins décomposée
  return o;
}
// tenue d'un personnage recyclé : mêmes matériaux, nouvelles couleurs
function setOutfit(mats, o) {
  for (const m of mats) {
    const u = m.userData.u;
    u.uPants.value.set(o.pants); u.uBoots.value.set(o.boots); u.uShirt.value.set(o.shirt); u.uVest.value.set(o.vest || 0);
    u.uSkin.value.set(...o.skin); u.uSleeve.value = o.sleeve; u.uZombie.value = o.zombie;
    u.uHat.value.set(o.hat || 0); u.uHasHat.value = o.hat ? 1 : 0; u.uSeed.value = Math.random() * 10; u.uFlash.value = 0;
  }
}

// Réserve de zombies (revue optimisations v0.24.0, C3) : un personnage mort rend son maillage, ses matériaux et son mixer,
// le suivant les reprend. Plus de clonage de squelette ni de création de matériau en pleine vague.
// D-50 : un squelette marqué _hold (animation sautée cette frame, ennemi lointain) garde ses matrices d'os de la frame précédente.
// Les squelettes figés des cadavres remplacent update par une propriété propre et ne passent pas par ici.
{ const up = THREE.Skeleton.prototype.update; THREE.Skeleton.prototype.update = function () { if (!this._hold) up.call(this); }; }
export class CharPool {
  constructor(assets, max = 40) { this.assets = assets; this.max = max; this.free = { m: [], f: [] }; }
  take(female, look) {
    const ch = this.free[female ? 'f' : 'm'].pop(); if (!ch) return null;
    setOutfit(ch.mats, zombieOutfit(look)); return ch;
  }
  // rend un personnage : os remis à l'échelle, moignons retirés, ombres et culling rétablis
  give(ch, female) {
    const list = this.free[female ? 'f' : 'm'];
    if (list.length >= this.max) return false;
    ch.root.parent?.remove(ch.root); ch.root.position.set(0, 0, 0); ch.root.rotation.set(0, 0, 0); ch.root.scale.setScalar(1); ch.root.visible = true;
    const stumps = []; ch.root.traverse((o) => { if (o.userData.stump) stumps.push(o); if (o.isBone) o.scale.setScalar(1); if (o.isSkinnedMesh) { o.frustumCulled = true; o.castShadow = !!o.material.isMeshLambertMaterial; if (o.userData.sph0) o.boundingSphere.copy(o.userData.sph0); if (o.skeleton._frozen) { delete o.skeleton.update; o.skeleton._frozen = false; } o.skeleton._hold = false; } }); // squelette figé du cadavre : rendu à l'animation
    for (const s of stumps) s.parent.remove(s);
    ch.frozenRagdoll = false; ch.mixer.stopAllAction();
    list.push(ch); return true;
  }
  prewarm(n) { for (let i = 0; i < n; i++) this.give(makeCharacter(this.assets, 'zombie', i % 2 === 1), i % 2 === 1); }
  dispose() {
    for (const list of Object.values(this.free)) for (const ch of list) { ch.root.traverse((o) => { if (o.isSkinnedMesh) { o.skeleton.dispose(); o.material.dispose(); } }); ch.mixer.uncacheRoot(ch.root); }
    this.free = { m: [], f: [] };
  }
}

export function makeCharacter(assets, kind, female = false, look = null, pool = null) {
  if (pool && kind === 'zombie') { const ch = pool.take(female, look); if (ch) return ch; }
  let guns = null;
  const src = female ? assets.female : assets.male;
  const root = skClone(src.scene);
  let outfit = OUTFITS[kind];
  if (kind === 'zombie') outfit = zombieOutfit(look);
  const mats = [];
  const bones = {};
  root.traverse((o) => {
    if (o.isBone) bones[o.name] = o;
    if (o.isSkinnedMesh) {
      o.frustumCulled = true; // sphère englobante calculée plus bas, élargie pour couvrir les poses animées
      o.castShadow = true;
      if (/Eye/i.test(o.material.name)) {
        o.material = new THREE.MeshBasicMaterial({ color: kind === 'zombie' ? 0xd8d2a0 : 0x1c1410 });
        o.castShadow = false;
      } else {
        o.material = clothingMaterial(o.material, outfit);
        mats.push(o.material);
      }
    }
  });
  if (kind !== 'zombie' && bones.hand_r) {
    const gun = new THREE.Mesh(gunGeo, gunMat);
    gun.position.set(-0.01, 0.05, 0.04);
    gun.rotation.set(-0.22, -0.025, -0.031); // calculé pour la pose de visée : canon vers l'avant, crosse vers le bas
    gun.castShadow = true;
    bones.hand_r.add(gun);
    if (kind === 'hero') { // second arme, masquée tant qu'elle n'est pas en main
      const sg = new THREE.Group(); sg.add(new THREE.Mesh(shotgunParts.steel, gunMat), new THREE.Mesh(shotgunParts.wood, woodMat));
      sg.position.copy(gun.position); sg.rotation.copy(gun.rotation); sg.visible = false; sg.traverse((o) => { o.castShadow = true; });
      bones.hand_r.add(sg);
      const mk = (parts) => { const gr = new THREE.Group(); for (const [geo, mat] of parts) gr.add(new THREE.Mesh(geo, mat)); gr.position.copy(gun.position); gr.rotation.copy(gun.rotation); gr.visible = false; gr.traverse((o) => { o.castShadow = true; }); bones.hand_r.add(gr); return gr; };
      guns = { pistol: gun, shotgun: sg, rifle: mk([[rifleParts.steel, gunMat], [rifleParts.poly, gunMat]]), rpg: mk([[rpgParts.tube, oliveMat], [rpgParts.head, headMat]]) };
    }
  }
  root.updateMatrixWorld(true);
  root.traverse((o) => { if (o.isSkinnedMesh) { o.computeBoundingSphere(); o.boundingSphere.radius *= 1.7; o.userData.sph0 = o.boundingSphere.clone(); } }); // culling des personnages
  // les yeux partagent le squelette du corps (mêmes os, même ordre) : un seul calcul et un seul envoi d'os par personnage
  const skinned = []; root.traverse((o) => { if (o.isSkinnedMesh) skinned.push(o); });
  const body = skinned.find((o) => o.material.isMeshLambertMaterial);
  for (const o of skinned) {
    if (!body || o === body) continue;
    const a = o.skeleton, b = body.skeleton;
    if (a.bones.length === b.bones.length && a.bones.every((bn, i) => bn === b.bones[i] && a.boneInverses[i].equals(b.boneInverses[i]))) { a.dispose(); o.skeleton = b; }
  }
  const mixer = new THREE.AnimationMixer(root);
  return { root, mixer, bones, mats, guns };
}

// Animateur à deux couches (bas du corps / haut du corps) ou corps entier.
export class Animator {
  constructor(char, clips, layered) {
    this.mixer = char.mixer; this.clips = clips;
    this.cur = { L: null, U: null, F: null };
    this.actions = new Map();
  }
  _act(set, name) {
    const key = set + name;
    let a = this.actions.get(key);
    if (!a) {
      const clip = set === 'F' ? this.clips.full[name] : this.clips[set][name];
      a = this.mixer.clipAction(clip); this.actions.set(key, a);
    }
    return a;
  }
  play(layer, name, { fade = 0.18, once = false, speed = 1, restart = false } = {}) {
    const prev = this.cur[layer];
    if (prev && prev._name === name && !restart) { prev.timeScale = speed; return prev; }
    const a = this._act(layer, name);
    a._name = name;
    a.reset(); a.timeScale = speed; a.enabled = true;
    a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity);
    a.clampWhenFinished = once;
    a.setEffectiveWeight(1);
    if (prev && prev !== a) a.crossFadeFrom(prev, fade, false);
    a.play();
    this.cur[layer] = a;
    return a;
  }
  stopAll() { this.mixer.stopAllAction(); this.cur = { L: null, U: null, F: null }; }
  update(dt) { this.mixer.update(dt); }
}
