// Carte plein écran : relief de l'île, brouillard levé là où l'on passe, repères du contrat.
import { W, H, TT, N, NP, CS, HALF, MUDS, BRIDGE_LIMIT } from '../world/terrain.js';

const FOG = 128, base = document.createElement('canvas'), fog = document.createElement('canvas');
base.width = base.height = N; fog.width = fog.height = FOG;
const fg = fog.getContext('2d', { willReadFrequently: true });
const toPx = (x, z, S) => [(x + HALF) / (2 * HALF) * S, (z + HALF) / (2 * HALF) * S];

export function buildMap() {
  const g = base.getContext('2d'), img = g.createImageData(N, N), col = W.geo.col;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const q = (j * N + i) * 18, k = j * NP + i, shade = 1 + Math.max(-.35, Math.min(.35, (H[k] - H[k + 1] + H[k] - H[k + NP]) * .18)), o = (j * N + i) * 4;
    img.data[o] = Math.min(255, col[q] * 255 * shade); img.data[o + 1] = Math.min(255, col[q + 1] * 255 * shade); img.data[o + 2] = Math.min(255, col[q + 2] * 255 * shade); img.data[o + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  g.fillStyle = 'rgba(70,46,26,.85)';
  for (const M of MUDS) { const [x, z] = toPx(M.cx, M.cz, N); g.beginPath(); g.arc(x, z, M.R * .8 / CS, 0, 7); g.fill(); }
  fg.globalCompositeOperation = 'source-over'; fg.fillStyle = '#000'; fg.fillRect(0, 0, FOG, FOG);
}
export function reveal(x, z, r) {
  const [px, pz] = toPx(x, z, FOG), pr = r / (2 * HALF) * FOG;
  fg.globalCompositeOperation = 'destination-out';
  const gr = fg.createRadialGradient(px, pz, pr * .55, px, pz, pr); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
  fg.fillStyle = gr; fg.beginPath(); fg.arc(px, pz, pr, 0, 7); fg.fill();
}
const seen = (x, z) => { const [px, pz] = toPx(x, z, FOG); return fg.getImageData(Math.max(0, Math.min(FOG - 1, px | 0)), Math.max(0, Math.min(FOG - 1, pz | 0)), 1, 1).data[3] < 140; };
export function revealedFraction() { const d = fg.getImageData(0, 0, FOG, FOG).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] < 140) n++; return n / (FOG * FOG); }

// car : {x, z, yaw} ; target : {x, z} ; time pour l'animation
export function drawMap(cv, car, target, time) {
  const g = cv.getContext('2d'), S = cv.width; g.imageSmoothingEnabled = true;
  g.fillStyle = '#16303a'; g.fillRect(0, 0, S, S);
  g.drawImage(base, 0, 0, S, S);
  g.save(); g.globalAlpha = .78; g.drawImage(fog, 0, 0, S, S); g.restore();
  const P = (x, z) => toPx(x, z, S), k = W.contract;
  const dot = (x, z, c, r = 7, ring) => { const [a, b] = P(x, z); g.beginPath(); g.arc(a, b, r, 0, 7); g.fillStyle = c; g.fill(); g.lineWidth = 2; g.strokeStyle = ring || '#1d1a12'; g.stroke(); };
  const label = (x, z, t, dy = -12) => { const [a, b] = P(x, z); g.font = '600 13px Barlow, system-ui, sans-serif'; g.textAlign = 'center'; g.lineWidth = 3; g.strokeStyle = 'rgba(0,0,0,.75)'; g.strokeText(t, a, b + dy); g.fillStyle = '#f4edd9'; g.fillText(t, a, b + dy); };
  const b = W.bridge;
  if (b && seen(b.cx, b.cz)) { const [a1, b1] = P(b.cx - b.ax * b.LA, b.cz - b.az * b.LA), [a2, b2] = P(b.cx + b.ax * b.LB, b.cz + b.az * b.LB); g.lineWidth = 5; g.strokeStyle = '#7a5b3a'; g.beginPath(); g.moveTo(a1, b1); g.lineTo(a2, b2); g.stroke(); label(b.cx, b.cz, 'pont ' + (BRIDGE_LIMIT / 1000).toFixed(1).replace('.', ',') + ' t', -10); }
  if (W.ford && seen(W.ford.x, W.ford.z)) label(W.ford.x, W.ford.z, 'gué', 4);
  const pk = W.planks; if (pk && seen(pk.cx, pk.cz)) { const [a1, b1] = P(pk.cx - pk.ax * pk.L, pk.cz - pk.az * pk.L), [a2, b2] = P(pk.cx + pk.ax * pk.L, pk.cz + pk.az * pk.L); g.lineWidth = 3; g.strokeStyle = '#c9a26b'; g.beginPath(); g.moveTo(a1, b1); g.lineTo(a2, b2); g.stroke(); label(pk.cx, pk.cz, 'planches', -8); }
  const co = W.corniche; if (co && seen(co.pts[co.pts.length >> 1].x, co.pts[co.pts.length >> 1].z)) { g.lineWidth = 3; g.strokeStyle = '#c9a26b'; g.setLineDash([5, 4]); g.beginPath(); co.pts.forEach((p, i) => { const [a, c] = P(p.x, p.z); i ? g.lineTo(a, c) : g.moveTo(a, c); }); g.stroke(); g.setLineDash([]); const pm = co.pts[co.pts.length >> 1]; label(pm.x, pm.z, 'corniche', -8); }
  if (W.rock && seen(W.rock.cx, W.rock.cz)) label(W.rock.cx, W.rock.cz, 'rochers', 4);
  if (k) {
    for (const v of k.views) { const [a, c] = P(v.x, v.z); g.beginPath(); g.moveTo(a, c - 8); g.lineTo(a + 7, c + 5); g.lineTo(a - 7, c + 5); g.closePath(); g.fillStyle = v.seen ? '#9a9488' : '#f4edd9'; g.fill(); g.strokeStyle = '#1d1a12'; g.lineWidth = 1.5; g.stroke(); }
    for (const j of k.jer) if (!j.taken && seen(j.x, j.z)) dot(j.x, j.z, '#e4694f', 5);
    dot(k.dock.x, k.dock.z, '#f2a33a', 8); label(k.dock.x, k.dock.z, 'dépôt', -13);
    dot(k.camp.x, k.camp.z, '#8fd16a', 8); label(k.camp.x, k.camp.z, 'camp', -13);
  }
  if (target) { const [a, c] = P(target.x, target.z); g.beginPath(); g.arc(a, c, 12 + 5 * Math.sin(time * 5), 0, 7); g.strokeStyle = '#fff'; g.lineWidth = 2; g.stroke(); }
  // le 4x4 : flèche orientée
  const [cx, cz] = P(car.x, car.z); g.save(); g.translate(cx, cz); g.rotate(-car.yaw + Math.PI);
  g.beginPath(); g.moveTo(0, -11); g.lineTo(7, 8); g.lineTo(0, 4); g.lineTo(-7, 8); g.closePath(); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#1d1a12'; g.lineWidth = 2; g.stroke(); g.restore();
}
