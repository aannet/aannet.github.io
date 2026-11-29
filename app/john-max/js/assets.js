import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { makeKick, groundGuard } from './kick.js';

// Course en garde (Streets of Rage) : jambes et bassin du jogging, haut du corps figé sur la garde (poings hauts),
// rebond du bassin divisé par deux. Calculé une fois au chargement.
const UPPER = /^(clavicle|upperarm|lowerarm|hand|thumb|index|middle|ring|pinky)/;
function makeGuardRun(jog, guard) {
  const clip = jog.clone();
  clip.name = 'GuardRun_Loop'; // suffixe _Loop : model.play le joue en boucle
  const g = Object.fromEntries(guard.tracks.map((t) => [t.name, t]));
  clip.tracks = clip.tracks.map((t) => {
    const bone = t.name.split('.')[0], src = g[t.name];
    if (UPPER.test(bone) && src) {
      const n = src.getValueSize(), v = src.values.slice(0, n);
      return new src.constructor(t.name, [0, clip.duration], [...v, ...v]);
    }
    // foulée raccourcie : jambes ramenées de 30 % vers la garde (petits pas rapides, cadence relevée dans hero.js)
    if (/^(thigh|calf|foot|ball)_/.test(bone) && t.name.endsWith('.quaternion') && src) {
      const out = t.clone(), q = new THREE.Quaternion(), r = new THREE.Quaternion().fromArray(src.values, 0);
      for (let i = 0; i < out.values.length; i += 4) q.fromArray(out.values, i).slerp(r, 0.3).toArray(out.values, i);
      return out;
    }
    if (t.name === 'pelvis.position') {
      const v = t.values, m = [0, 0, 0], c = v.length / 3;
      for (let i = 0; i < v.length; i++) m[i % 3] += v[i] / c;
      const out = t.clone();
      for (let i = 0; i < v.length; i++) out.values[i] = m[i % 3] + (v[i] - m[i % 3]) * 0.5;
      return out;
    }
    return t;
  });
  return clip;
}

// Charge les personnages, coiffures et animations (GLB compressés meshopt).
const isConst = (t) => { const v = t.values, s = t.getValueSize(); for (let i = s; i < v.length; i++) if (Math.abs(v[i] - v[i % s]) > 1e-4) return false; return true; };
const FILES = {
  male: 'assets/chars/male.glb',
  female: 'assets/chars/female.glb',
  hair_buzzed: 'assets/chars/hair_buzzed.glb',
  hair_beard: 'assets/chars/hair_beard.glb',
  hair_simpleparted: 'assets/chars/hair_simpleparted.glb',
  hair_long: 'assets/chars/hair_long.glb',
  anims_ual1: 'assets/chars/anims_ual1.glb',
  anims_ual2: 'assets/chars/anims_ual2.glb',
  bikes: 'assets/props/bikes.glb', // motos à coussin d'air (Max Parata), 38 Ko pour les trois
};

export async function loadLibrary(onProgress) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const keys = Object.keys(FILES);
  let done = 0;
  const lib = { clips: {} };
  // Certains hébergeurs ne servent pas .glb : repli sur une copie { glb: base64 } de même nom (.json),
  // décodée en mémoire. Les images passent par <img> (blob:) plutôt que fetch, souvent bloqué par CSP.
  const fromJson = async (url) => {
    const { glb } = await (await fetch(url.replace(/\.glb$/, '.json'))).json();
    const bytes = Uint8Array.from(atob(glb), (c) => c.charCodeAt(0));
    const saved = window.createImageBitmap;
    window.createImageBitmap = undefined; // GLTFLoader choisit alors TextureLoader (le choix se fait à la construction du parseur)
    const p = loader.parseAsync(bytes.buffer, '');
    window.createImageBitmap = saved;
    return p;
  };
  const load = (url) => loader.loadAsync(url).catch(() => fromJson(url));
  await Promise.all(keys.map(async (k) => {
    const gltf = await load(FILES[k]);
    lib[k] = gltf;
    for (const c of gltf.animations) {
      // les clips UAL2 animent T, R et S des 65 os (195 pistes) : 2/3 sont constantes et imposent en plus les
      // proportions du squelette UAL2. On ne garde que les rotations et les pistes qui bougent (root et bassin intacts).
      if (k === 'anims_ual2') c.tracks = c.tracks.filter((t) => t.name.endsWith('.quaternion') || /^(root|pelvis)\./.test(t.name) || !isConst(t));
      lib.clips[c.name] = c;
    }
    onProgress && onProgress(++done / keys.length);
  }));
  // Garde = 1re frame du jab, dans une action à part pour pouvoir fondre jab → garde
  lib.clips.Guard = lib.clips.Punch_Jab.clone();
  lib.clips.Guard.name = 'Guard';
  groundGuard(lib);
  lib.clips.GuardRun_Loop = makeGuardRun(lib.clips.Jog_Fwd_Loop, lib.clips.Guard);
  lib.clips.Kick = makeKick(lib); // coup de pied généré (absent des packs)
  return lib;
}
