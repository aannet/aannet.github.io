import * as THREE from 'three';
import { rng, canvas, canvasTexture, grain, blotches } from './canvas.js';
import { patchShader } from './shader.js';
export { rng }; // compat

// Textures procédurales du décor fusionné (dessinées au chargement, aucune image livrée).
// Elles portent la luminance (moyenne ~0,87) : la couleur de sommet reste la teinte.
function streaks(x, S, r, n, a, wmin = 4, wmax = 22) { // coulures verticales depuis le haut de la tuile (raccord vertical)
  for (let i = 0; i < n; i++) {
    const sx = r() * S, w = wmin + r() * (wmax - wmin), y0 = r() * S, len = S * (0.2 + r() * 0.5);
    for (const oy of [0, -S]) {
      const g = x.createLinearGradient(0, y0 + oy, 0, y0 + oy + len);
      g.addColorStop(0, `rgba(40,34,26,${a})`); g.addColorStop(1, 'rgba(40,34,26,0)');
      x.fillStyle = g; x.fillRect(sx, y0 + oy, w, len);
    }
  }
}

const tex = (c) => canvasTexture(c, { repeat: true });

export function concreteTex(S = 512) { // 4 m par tuile : banches, trous de serrage, coulures
  const [c, x] = canvas(S), r = rng(11);
  x.fillStyle = '#e2ded7'; x.fillRect(0, 0, S, S);
  blotches(x, S, r, 40, 20, 90, 0.12); blotches(x, S, r, 16, 30, 80, 0.08, false);
  for (let k = 0; k < 4; k++) { x.fillStyle = 'rgba(60,55,48,.22)'; x.fillRect(0, k * S / 4, S, 2); x.fillStyle = 'rgba(255,255,255,.12)'; x.fillRect(0, k * S / 4 + 2, S, 1); }
  for (let k = 0; k < 2; k++) { x.fillStyle = 'rgba(60,55,48,.16)'; x.fillRect(k * S / 2, 0, 2, S); }
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { x.fillStyle = 'rgba(30,28,25,.5)'; x.beginPath(); x.arc(S / 8 + i * S / 4, S / 8 + j * S / 4, 2.4, 0, 7); x.fill(); }
  for (let i = 0; i < 500; i++) { x.fillStyle = `rgba(50,48,44,${0.15 + r() * 0.3})`; x.beginPath(); x.arc(r() * S, r() * S, 0.6 + r() * 1.6, 0, 7); x.fill(); }
  streaks(x, S, r, 10, 0.13);
  grain(x, S, S, r, 0.1, 9000);
  return tex(c);
}

export function brickTex(S = 512) { // 2 m par tuile : 8 briques par rangée, 24 rangées
  const [c, x] = canvas(S), r = rng(23), rows = 24, cols = 8, bh = S / rows, bw = S / cols;
  x.fillStyle = '#ece8e2'; x.fillRect(0, 0, S, S); // joints
  for (let j = 0; j < rows; j++) {
    const off = j % 2 ? bw / 2 : 0;
    for (let i = -1; i <= cols; i++) {
      const l = 150 + r() * 70 | 0, warm = r() * 14 | 0;
      x.fillStyle = `rgb(${l + warm},${l},${l - warm})`;
      x.fillRect(i * bw + off + 1.5, j * bh + 1.5, bw - 3, bh - 3);
      if (r() < 0.35) { x.fillStyle = `rgba(0,0,0,${0.08 + r() * 0.12})`; x.fillRect(i * bw + off + 1.5, j * bh + bh * 0.55, bw - 3, bh * 0.45 - 1.5); }
    }
  }
  blotches(x, S, r, 24, 30, 110, 0.14); streaks(x, S, r, 8, 0.18, 8, 30);
  grain(x, S, S, r, 0.1, 7000);
  return tex(c);
}

export function plasterTex(S = 512) { // 4 m par tuile : enduit taché, fissures, briques à nu par endroits
  const [c, x] = canvas(S), r = rng(37);
  x.fillStyle = '#e6e2dc'; x.fillRect(0, 0, S, S);
  blotches(x, S, r, 50, 20, 120, 0.1); blotches(x, S, r, 20, 20, 70, 0.07, false);
  for (let k = 0; k < 3; k++) { // éclat d'enduit
    const px = r() * (S - 80), py = r() * (S - 50), w = 40 + r() * 40, h = 24 + r() * 24;
    x.fillStyle = 'rgba(120,70,55,.35)'; x.fillRect(px, py, w, h);
    for (let yy = py; yy < py + h; yy += 7) { x.fillStyle = 'rgba(240,230,220,.35)'; x.fillRect(px, yy, w, 1.5); }
    x.strokeStyle = 'rgba(70,60,50,.35)'; x.lineWidth = 1.5; x.strokeRect(px, py, w, h);
  }
  x.strokeStyle = 'rgba(50,45,40,.45)'; x.lineWidth = 1.1;
  for (let k = 0; k < 6; k++) { x.beginPath(); let px = r() * S, py = r() * S; x.moveTo(px, py); for (let s = 0; s < 8; s++) { px += (r() - 0.5) * 30; py += 6 + r() * 14; x.lineTo(px, py); } x.stroke(); }
  streaks(x, S, r, 12, 0.16);
  grain(x, S, S, r, 0.08, 8000);
  return tex(c);
}

export function metalTex(S = 512) { // 2 m par tuile : tôle ondulée, coulures de rouille
  const [c, x] = canvas(S), r = rng(51), rib = S / 16;
  for (let i = 0; i < S; i++) { const k = 0.5 + 0.5 * Math.cos((i / rib) * Math.PI * 2); const l = 170 + k * 60 | 0; x.fillStyle = `rgb(${l},${l},${l})`; x.fillRect(i, 0, 1, S); }
  for (let i = 0; i < 14; i++) { // rouille
    const sx = r() * S, w = 6 + r() * 26, y0 = r() * S, len = S * (0.2 + r() * 0.6);
    for (const oy of [0, -S]) { const g = x.createLinearGradient(0, y0 + oy, 0, y0 + oy + len); g.addColorStop(0, 'rgba(120,60,25,.5)'); g.addColorStop(1, 'rgba(120,60,25,0)'); x.fillStyle = g; x.fillRect(sx, y0 + oy, w, len); }
  }
  blotches(x, S, r, 20, 20, 80, 0.12); for (let k = 0; k < 2; k++) { x.fillStyle = 'rgba(40,40,40,.3)'; x.fillRect(0, k * S / 2, S, 2); }
  grain(x, S, S, r, 0.08, 5000);
  return tex(c);
}

export function roofTex(S = 512) { // 4 m par tuile : gravier, plaques de bitume, flaques séchées
  const [c, x] = canvas(S), r = rng(67);
  x.fillStyle = '#d8d6d0'; x.fillRect(0, 0, S, S);
  for (let i = 0; i < 9000; i++) { const l = 120 + r() * 120 | 0; x.fillStyle = `rgba(${l},${l},${l - 6},.6)`; x.beginPath(); x.arc(r() * S, r() * S, 0.8 + r() * 1.6, 0, 7); x.fill(); }
  blotches(x, S, r, 14, 30, 100, 0.25); blotches(x, S, r, 10, 20, 60, 0.15, false);
  return tex(c);
}

// Matériau du décor fusionné : couleur de sommet × texture choisie par l'attribut aMat,
// projetée en coordonnées monde selon la normale (dessus / faces X / faces Z).
export const MAT = { generic: 0, concrete: 1, brick: 2, plaster: 3, metal: 4, none: 5, roof: 6, stone: 7 };
// textures générées une fois par session (marquées partagées : le nettoyage de partie ne les libère pas)
let SESSION = null;
import { PHOTO, PHOTO_MEAN } from './photo.js';
export function shared(t) { t.userData.shared = true; return t; }
export function decorMaterial() {
  const photo = !!(PHOTO.brick && PHOTO.concrete); // béton et brique photo (CC0), normalisés par leur moyenne : la teinte reste celle du sommet
  const P2 = photo && PHOTO.plaster && PHOTO.rust && PHOTO.stone;
  // tP / tM restent procéduraux (taches, fissures, ondulations, coulures) ; en photo, ils modulent l'enduit, la rouille et la pierre
  const T = SESSION ||= { tC: shared(photo ? PHOTO.concrete : concreteTex()), tB: shared(photo ? PHOTO.brick : brickTex()), tP: shared(plasterTex()), tM: shared(metalTex()), tR: shared(roofTex()),
    tPp: P2 ? PHOTO.plaster : null, tMp: P2 ? PHOTO.rust : null, tS: P2 ? PHOTO.stone : null };
  for (const k of Object.keys(T)) if (!T[k]) delete T[k];
  const u = Object.fromEntries(Object.entries(T).map(([k, t]) => [k, { value: t }]));
  const m = new THREE.MeshLambertMaterial({ vertexColors: true });
  if (photo) { const v = (a) => `vec3(${a.join(',')})`; m.defines = { APO_PHOTO: '', LUMW: 'vec3(.2126, .7152, .0722)', CMEAN: v(PHOTO_MEAN.concrete), BMEAN: v(PHOTO_MEAN.brick) }; if (P2) Object.assign(m.defines, { APO_PHOTO2: '', PMEAN: v(PHOTO_MEAN.plaster), MMEAN: v(PHOTO_MEAN.rust), SMEAN: v(PHOTO_MEAN.stone) }); }
  return patchShader(m, P2 ? 'apo-decor-photo2' : photo ? 'apo-decor-photo' : 'apo-decor', {
    uniforms: u,
    vertex: [
      ['#include <common>', '#include <common>\nattribute float aMat; varying float vMat; varying vec3 vWP; varying vec3 vWN;'],
      ['#include <begin_vertex>', '#include <begin_vertex>\n  vMat = aMat; vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);'],
    ],
    fragment: [
      ['#include <common>', '#include <common>\nuniform sampler2D tC, tB, tP, tM, tR;\n#ifdef APO_PHOTO2\nuniform sampler2D tPp, tMp, tS;\n#endif\nvarying float vMat; varying vec3 vWP; varying vec3 vWN;'],
      ['#include <color_fragment>', `#include <color_fragment>
  {
    vec3 an = abs(normalize(vWN));
    bool top = an.y > 0.7;
    vec2 uv = top ? vWP.xz : (an.x > an.z ? vec2(vWP.z, vWP.y) : vec2(vWP.x, vWP.y));
    float mt = floor(vMat + 0.5);
    vec3 d = vec3(1.0);
#ifdef APO_PHOTO
    // béton tuilé tous les 3 m, brique tous les 2,4 m (32 rangs) ; normalisés par la luminance moyenne, chroma de la photo gardée en partie
    if (mt < 1.5) { vec3 cc = texture2D(tC, uv * 0.33).rgb; cc = mix(vec3(dot(cc, LUMW)), cc, .5) / dot(CMEAN, LUMW) * 0.95; d = mt < 0.5 ? mix(vec3(1.0), cc, 0.5) : cc; }
    else if (mt < 2.5) { if (top) d = texture2D(tR, uv * 0.25).rgb * 1.12; else { vec3 bb = texture2D(tB, uv * 0.42).rgb; d = mix(vec3(dot(bb, LUMW)), bb, .6) / dot(BMEAN, LUMW) * 0.85; } }
#else
    if (mt < 0.5) d = mix(vec3(1.0), texture2D(tC, uv * 0.25).rgb * 1.13, 0.5);
    else if (mt < 1.5) d = texture2D(tC, uv * 0.25).rgb * 1.13;
    else if (mt < 2.5) d = top ? texture2D(tR, uv * 0.25).rgb * 1.12 : texture2D(tB, uv * 0.5).rgb * 1.16;
#endif
#ifdef APO_PHOTO2
    // enduit photo × taches procédurales à moitié ; tôle : rouille photo (chroma à 55 %) × ondulations procédurales ; pierre de taille (rez-de-chaussée)
    else if (mt < 3.5) { if (top) d = texture2D(tR, uv * 0.25).rgb * 1.12; else { vec3 pp = texture2D(tPp, uv * 0.33).rgb; d = mix(vec3(dot(pp, LUMW)), pp, .5) / dot(PMEAN, LUMW) * mix(vec3(1.), texture2D(tP, uv * 0.25).rgb * 1.12, .55); } }
    else if (mt < 4.5) { vec3 mm = texture2D(tMp, uv * 0.5).rgb; d = mix(vec3(dot(mm, LUMW)), mm, .55) / dot(MMEAN, LUMW) * .8 * mix(vec3(1.), texture2D(tM, uv * 0.5).rgb * 1.12, .6); }
    else if (mt > 6.5) { vec3 ss = texture2D(tS, uv * 0.28).rgb; d = mix(vec3(dot(ss, LUMW)), ss, .6) / dot(SMEAN, LUMW); }
#else
    else if (mt < 3.5) d = top ? texture2D(tR, uv * 0.25).rgb * 1.12 : texture2D(tP, uv * 0.25).rgb * 1.12;
    else if (mt < 4.5) d = texture2D(tM, (top ? uv : vec2(uv.x, uv.y)) * 0.5).rgb * 1.12;
    else if (mt > 6.5) d = texture2D(tP, uv * 0.25).rgb * 1.12;
#endif
    else if (mt > 5.5) d = texture2D(tR, uv * 0.25).rgb * 1.12;
    diffuseColor.rgb *= d;
  }`],
    ],
  });
}
