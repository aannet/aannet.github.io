// HUD : vitesse, rapport, sol, inclinomètres, messages, compteur de performance.
import { renderer, getDpr } from '../render/ctx.js';
const $ = id => document.getElementById(id);

let toastT = 0;
export function toast(t, ms = 1800) { const el = $('toast'); el.textContent = t; el.classList.add('on'); toastT = ms / 1000; }
export function tickToast(dt) { if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); } }

export function updateHud({ kmh, gear, pitch, roll, surface }) {
  $('kmh').textContent = kmh; $('gear').textContent = gear;
  $('gPitch').setAttribute('transform', `rotate(${(-pitch).toFixed(1)})`); $('gRoll').setAttribute('transform', `rotate(${roll.toFixed(1)})`);
  $('tPitch').textContent = 'Pente ' + Math.round(Math.abs(pitch)) + '°'; $('tRoll').textContent = 'Dévers ' + Math.round(Math.abs(roll)) + '°';
  $('surf').textContent = surface;
}

// Compteur de perf : fps, temps d'image, temps physique, appels de rendu, triangles, résolution.
export const perf = { frameEma: 16.7, physEma: 0, fpsCount: 0, fpsT: 0, fps: 60, worst: 0, shown: false };
export function perfSample(dtMs, physMs) {
  perf.frameEma += (dtMs - perf.frameEma) * .05; perf.physEma += (physMs - perf.physEma) * .05;
  perf.worst = Math.max(perf.worst, dtMs); perf.fpsCount++;
}
export function perfTick(dt) {
  perf.fpsT += dt; if (perf.fpsT < .5) return;
  perf.fps = perf.fpsCount / perf.fpsT; const worst = perf.worst; perf.fpsT = 0; perf.fpsCount = 0; perf.worst = 0;
  if (!perf.shown) return;
  const r = renderer.info.render;
  $('perf').textContent = `${Math.round(perf.fps)} fps · ${perf.frameEma.toFixed(1)} ms (pire ${worst.toFixed(0)}) · physique ${perf.physEma.toFixed(2)} ms · ${r.calls} appels · ${(r.triangles / 1000).toFixed(0)} k tri · résolution ×${getDpr().toFixed(2)}`;
}
export function togglePerf() { perf.shown = !perf.shown; $('perf').style.display = perf.shown ? 'block' : 'none'; if (perf.shown) perf.fpsT = .5; }
