import * as THREE from 'three';

// Textures photo CC0 (Poly Haven), WebP 1K dans assets/tex/ ; chargées au démarrage par main.js (D-22, D-23).
// mean : couleur moyenne linéaire, pour normaliser les textures du décor (la teinte vient de la couleur de sommet).
export const PHOTO = { asphalt: null, grass: null, concrete: null, slabs: null, brick: null, plaster: null, rust: null, stone: null, leaves: null, mud: null };
export const PHOTO_MEAN = { concrete: [0.1394, 0.1173, 0.094], brick: [0.282, 0.1386, 0.0839], plaster: [0.4442, 0.4, 0.3418], rust: [0.1052, 0.0723, 0.0549], stone: [0.4141, 0.3888, 0.3642] };

export async function loadPhotoTextures(renderer) {
  const L = new THREE.TextureLoader(), an = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const get = async (k) => { const t = await L.loadAsync(`assets/tex/${k}.webp`); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = an; t.userData.shared = true; PHOTO[k] = t; };
  try { await Promise.all(Object.keys(PHOTO).map(get)); } catch (e) { for (const k of Object.keys(PHOTO)) PHOTO[k] = null; console.warn('textures photo indisponibles', e); }
}
