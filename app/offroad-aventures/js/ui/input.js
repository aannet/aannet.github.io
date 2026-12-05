// Entrées : joystick flottant (1 doigt), pincer/tourner (2 doigts), molette, clavier.
import { view, frustum, renderer } from '../render/ctx.js';
import { clamp, wrap, PI } from '../util.js';

export const inp = { x: 0, y: 0, mag: 0 };
export const rotateView = d => { view.azT += d * PI / 2; };
const $ = id => document.getElementById(id);
const JR = 56;
const joy = { on: false, id: null, ox: 0, oy: 0 };
const ptrs = new Map(); let gest = null, gLock = false;
const keys = new Set(); let kbOn = false;

export function initInput({ onFirstTouch } = {}) {
  const cv = renderer.domElement, joyB = $('joyB'), joyK = $('joyK');
  const showJoy = (x, y) => { joyB.style.display = joyK.style.display = 'block'; joyB.style.left = x + 'px'; joyB.style.top = y + 'px'; joyK.style.left = x + 'px'; joyK.style.top = y + 'px'; };
  const hideJoy = () => { joyB.style.display = joyK.style.display = 'none'; };
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1 && !gLock) { joy.on = true; joy.id = e.pointerId; joy.ox = e.clientX; joy.oy = e.clientY; inp.x = inp.y = inp.mag = 0; showJoy(e.clientX, e.clientY); onFirstTouch?.(); }
    else if (ptrs.size === 2) {
      joy.on = false; inp.mag = 0; hideJoy(); gLock = true;
      const [a, b] = [...ptrs.values()]; gest = { d: Math.hypot(b.x - a.x, b.y - a.y), ang: Math.atan2(b.y - a.y, b.x - a.x), z: view.zoom, done: false };
    }
  });
  cv.addEventListener('pointermove', e => {
    if (!ptrs.has(e.pointerId)) return; ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (joy.on && e.pointerId === joy.id) {
      let dx = e.clientX - joy.ox, dy = e.clientY - joy.oy, l = Math.hypot(dx, dy);
      if (l > JR * 1.5) { joy.ox += dx * (1 - JR * 1.5 / l); joy.oy += dy * (1 - JR * 1.5 / l); joyB.style.left = joy.ox + 'px'; joyB.style.top = joy.oy + 'px'; dx = e.clientX - joy.ox; dy = e.clientY - joy.oy; l = Math.hypot(dx, dy); }
      const k = l > JR ? JR / l : 1; joyK.style.left = joy.ox + dx * k + 'px'; joyK.style.top = joy.oy + dy * k + 'px';
      inp.x = dx * k / JR; inp.y = dy * k / JR; inp.mag = Math.hypot(inp.x, inp.y);
    }
    if (gest && ptrs.size >= 2) {
      const [a, b] = [...ptrs.values()]; const d = Math.hypot(b.x - a.x, b.y - a.y); view.zoom = clamp(gest.z * d / gest.d, .45, 2.2); frustum();
      const tw = wrap(Math.atan2(b.y - a.y, b.x - a.x) - gest.ang); if (!gest.done && Math.abs(tw) > .5) { rotateView(tw > 0 ? 1 : -1); gest.done = true; }
    }
  });
  const up = e => {
    ptrs.delete(e.pointerId);
    if (e.pointerId === joy.id) { joy.on = false; joy.id = null; inp.mag = 0; inp.x = inp.y = 0; hideJoy(); }
    if (ptrs.size < 2) gest = null; if (ptrs.size === 0) gLock = false;
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => { e.preventDefault(); view.zoom = clamp(view.zoom * Math.exp(-e.deltaY * .0012), .45, 2.2); frustum(); }, { passive: false });
  addEventListener('keydown', e => { const k = e.key.toLowerCase(); keys.add(k); if (k === 'a') rotateView(-1); if (k === 'e') rotateView(1); });
  addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
}

// À appeler à chaque image : le clavier pilote comme le joystick (directions écran).
export function keyInput() {
  if (joy.on) return; let x = 0, y = 0;
  if (keys.has('arrowup') || keys.has('z') || keys.has('w')) y -= 1; if (keys.has('arrowdown') || keys.has('s')) y += 1;
  if (keys.has('arrowleft') || keys.has('q')) x -= 1; if (keys.has('arrowright') || keys.has('d')) x += 1;
  const l = Math.hypot(x, y); if (l) { inp.x = x / l; inp.y = y / l; inp.mag = 1; kbOn = true; } else if (kbOn) { inp.mag = 0; kbOn = false; }
}
