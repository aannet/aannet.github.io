import * as THREE from 'three';
import { rng, grain, cellNoise, vignette, atlasCanvas, canvasTexture } from './canvas.js';
import { patchShader, tileUv } from './shader.js';

// Atlas 512² de 4 tuiles pour les blocs de couverts (un seul InstancedMesh) :
// 0 = sac de sable en toile de jute, 1 = caisse en planches, 2 = bloc de béton, 3 = carton / neutre.
// Les tuiles portent surtout la luminance : la couleur d'instance reste la teinte (et l'usure).
export const TILE = { sandbag: 0, crate: 1, concrete: 2, plain: 3 };
let ATLAS = null;
const T = 256;

function sandbag(x, r) {
  x.fillStyle = '#e6dcc4'; x.fillRect(0, 0, T, T);
  // trame de jute
  for (let i = 0; i < T; i += 3) {
    x.fillStyle = `rgba(70,55,30,${0.10 + r() * 0.08})`; x.fillRect(0, i, T, 1);
    x.fillStyle = `rgba(70,55,30,${0.08 + r() * 0.08})`; x.fillRect(i + 1, 0, 1, T);
  }
  cellNoise(x, T, T, r, 0.12, 32);
  // bombé : bords sombres, centre clair, plis
  vignette(x, T, T, 0.18, 0.62);
  const hl = x.createRadialGradient(T * 0.45, T * 0.4, 0, T * 0.45, T * 0.4, T * 0.45);
  hl.addColorStop(0, 'rgba(255,250,235,.22)'); hl.addColorStop(1, 'rgba(255,250,235,0)'); x.fillStyle = hl; x.fillRect(0, 0, T, T);
  x.strokeStyle = 'rgba(40,30,15,.35)'; x.lineWidth = 2;
  for (let i = 0; i < 5; i++) { x.beginPath(); const y0 = 30 + r() * 196; x.moveTo(8, y0); x.quadraticCurveTo(T / 2, y0 + (r() - 0.5) * 40, T - 8, y0 + (r() - 0.5) * 30); x.globalAlpha = 0.4; x.stroke(); x.globalAlpha = 1; }
  // couture et lien en bout de sac
  x.strokeStyle = 'rgba(50,38,20,.55)'; x.setLineDash([5, 4]); x.lineWidth = 2; x.beginPath(); x.moveTo(T - 22, 10); x.lineTo(T - 22, T - 10); x.stroke(); x.setLineDash([]);
  x.fillStyle = 'rgba(40,30,15,.45)'; x.fillRect(T - 30, T / 2 - 18, 10, 36);
  // terre, taches
  for (let i = 0; i < 7; i++) { x.fillStyle = `rgba(60,45,25,${0.12 + r() * 0.15})`; x.beginPath(); x.ellipse(r() * T, T * 0.55 + r() * T * 0.45, 8 + r() * 26, 5 + r() * 14, r() * 3, 0, 7); x.fill(); }
  grain(x, T, T, r, 0.12, 2500);
}

function crate(x, r) {
  x.fillStyle = '#d8b48a'; x.fillRect(0, 0, T, T);
  const plank = (y, hgt) => {
    const base = 200 + r() * 40;
    x.fillStyle = `rgb(${base},${base * 0.8 | 0},${base * 0.58 | 0})`; x.fillRect(0, y, T, hgt);
    for (let i = 0; i < 14; i++) { // veines
      x.strokeStyle = `rgba(90,55,25,${0.12 + r() * 0.2})`; x.lineWidth = 1 + r();
      const yy = y + r() * hgt; x.beginPath(); x.moveTo(0, yy); x.bezierCurveTo(T * 0.3, yy + (r() - 0.5) * 6, T * 0.7, yy + (r() - 0.5) * 6, T, yy + (r() - 0.5) * 4); x.stroke();
    }
    if (r() < 0.6) { x.fillStyle = 'rgba(70,40,18,.45)'; x.beginPath(); x.ellipse(30 + r() * 190, y + hgt / 2, 4 + r() * 4, 3, 0, 0, 7); x.fill(); } // nœud
    x.fillStyle = 'rgba(30,18,8,.75)'; x.fillRect(0, y + hgt - 3, T, 3); // jour entre planches
  };
  for (let y = 0; y < T; y += 52) plank(y, 52);
  // cadre et écharpe
  x.fillStyle = 'rgba(150,105,60,.95)';
  for (const [a, b, c, d] of [[0, 0, T, 22], [0, T - 22, T, 22], [0, 0, 22, T], [T - 22, 0, 22, T]]) x.fillRect(a, b, c, d);
  x.save(); x.translate(T / 2, T / 2); x.rotate(-Math.PI / 4); x.fillRect(-T * 0.7, -11, T * 1.4, 22); x.restore();
  x.strokeStyle = 'rgba(40,24,10,.55)'; x.lineWidth = 2; x.strokeRect(1, 1, T - 2, T - 2); x.strokeRect(22, 22, T - 44, T - 44);
  for (const [px, py] of [[11, 11], [T - 11, 11], [11, T - 11], [T - 11, T - 11], [T / 2, 11], [T / 2, T - 11]]) { x.fillStyle = 'rgba(35,35,35,.8)'; x.fillRect(px - 2, py - 2, 4, 4); }
  cellNoise(x, T, T, r, 0.1, 24); vignette(x, T, T, 0.3, 0.35); grain(x, T, T, r, 0.1, 1800);
}

function concrete(x, r) {
  x.fillStyle = '#d2cfc8'; x.fillRect(0, 0, T, T);
  cellNoise(x, T, T, r, 0.16, 40);
  for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(60,58,54,${0.2 + r() * 0.35})`; x.beginPath(); x.arc(r() * T, r() * T, 0.8 + r() * 2.2, 0, 7); x.fill(); } // bulles
  for (let i = 0; i < 9; i++) { // coulures verticales
    const sx = r() * T, w = 6 + r() * 18, g = x.createLinearGradient(0, 0, 0, T);
    g.addColorStop(0, 'rgba(70,62,50,.28)'); g.addColorStop(1, 'rgba(70,62,50,0)'); x.fillStyle = g; x.fillRect(sx, 0, w, T * (0.4 + r() * 0.6));
  }
  // arêtes écornées et salissure en pied
  x.strokeStyle = 'rgba(40,38,34,.5)'; x.lineWidth = 3; x.strokeRect(1.5, 1.5, T - 3, T - 3);
  for (let i = 0; i < 10; i++) { x.fillStyle = 'rgba(95,92,86,.7)'; const e = r() * 4 | 0, p = r() * T, s = 6 + r() * 14; x.beginPath(); if (e === 0) x.ellipse(p, 0, s, s * 0.5, 0, 0, 7); else if (e === 1) x.ellipse(p, T, s, s * 0.5, 0, 0, 7); else if (e === 2) x.ellipse(0, p, s * 0.5, s, 0, 0, 7); else x.ellipse(T, p, s * 0.5, s, 0, 0, 7); x.fill(); }
  const foot = x.createLinearGradient(0, T, 0, T * 0.6); foot.addColorStop(0, 'rgba(45,40,32,.5)'); foot.addColorStop(1, 'rgba(45,40,32,0)'); x.fillStyle = foot; x.fillRect(0, T * 0.6, T, T * 0.4);
  // fissure
  x.strokeStyle = 'rgba(30,28,25,.6)'; x.lineWidth = 1.2; x.beginPath(); let px = r() * T, py = 0; x.moveTo(px, py); while (py < T * 0.7) { px += (r() - 0.5) * 22; py += 8 + r() * 14; x.lineTo(px, py); } x.stroke();
  grain(x, T, T, r, 0.14, 3000);
}

function plain(x, r) {
  x.fillStyle = '#e8e4dc'; x.fillRect(0, 0, T, T);
  cellNoise(x, T, T, r, 0.08, 32); vignette(x, T, T, 0.35, 0.3); grain(x, T, T, r, 0.08, 1500);
  x.strokeStyle = 'rgba(60,50,35,.3)'; x.lineWidth = 6; x.beginPath(); x.moveTo(0, T / 2); x.lineTo(T, T / 2); x.stroke(); // ruban adhésif / pli
}

export function coverAtlas() {
  if (ATLAS) return ATLAS;
  const c = atlasCanvas(2, 2, T, (x, t) => [sandbag, crate, concrete, plain][t](x, rng(1234 + t * 77)));
  return (ATLAS = canvasTexture(c, { shared: true }));
}

// Matériau Lambert dont l'UV est recadré dans la tuile de l'instance (attribut aTile)
export function atlasMaterial(map) {
  return patchShader(new THREE.MeshLambertMaterial({ color: 0xffffff, map }), 'apo-cover-atlas', { vertex: tileUv(2, 2, 0.015) });
}
