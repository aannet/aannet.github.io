// HUD : vitesse, rapport, sol, inclinomètres, messages, compteur de performance.
import { renderer, getDpr } from '../render/ctx.js';
const $ = id => document.getElementById(id);

let toastT = 0;
export function toast(t, ms = 1800) { const el = $('toast'); el.textContent = t; el.classList.add('on'); toastT = ms / 1000; }
export function tickToast(dt) { if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); } }

let tiltOn = false;
// n'écrit dans le DOM que si la valeur a changé : évite un recalcul de mise en page à chaque image
const last = {}, put = (id, v) => { if (last[id] !== v) { last[id] = v; $(id).textContent = v; } }, attr = (id, v) => { if (last[id] !== v) { last[id] = v; $(id).setAttribute('transform', v); } };
export function updateHud({ kmh, gear, pitch, roll, surface }) {
  put('kmh', kmh); put('gear', gear);
  // inclinomètres : apparaissent au-delà de 12°, disparaissent sous 8° (pas de clignotement)
  const ap = Math.abs(pitch), ar = Math.abs(roll), m = Math.max(ap, ar);
  if (m > 12) tiltOn = true; else if (m < 8) tiltOn = false;
  $('hud').classList.toggle('tilt', tiltOn);
  if (tiltOn) {
    attr('gPitch', `rotate(${(-pitch).toFixed(0)})`); attr('gRoll', `rotate(${roll.toFixed(0)})`);
    put('tPitch', Math.round(ap) + '°'); put('tRoll', Math.round(ar) + '°');
    $('iPitch').classList.toggle('warn', ap > 25); $('iRoll').classList.toggle('warn', ar > 22);
  }
  put('surf', surface);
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
