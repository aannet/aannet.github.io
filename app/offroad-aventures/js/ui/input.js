// Entrées tactiles et clavier.
// Mode « pilote » : volant au pouce gauche, pédale au pouce droit, glisser ailleurs = orbite caméra.
// Mode « balade » : joystick flottant absolu (un doigt), deux doigts = zoom / rotation de vue.
import { view, frustum, renderer } from '../render/ctx.js';
import { clamp, wrap, PI } from '../util.js';

export const inp = { x: 0, y: 0, mag: 0 };            // joystick (balade), coordonnées écran
export const pad = { steer: 0, pedal: 0 };            // pilote : volant -1..1 (droite +), pédale -1..1 (gaz +)
export const camIn = { dyaw: 0, dpitch: 0, lastDrag: -1e9 };
export const settings = { ctl: 'pilote' };
export const rotateView = d => { view.azT += d * PI / 2; };

const $ = id => document.getElementById(id);
const JR = 56, STEER_R = 72, PEDAL_R = 88;
const ptrs = new Map();                               // id → {x, y, ox, oy, role}
let gest = null;
const keys = new Set(); let kbOn = false;
addEventListener('blur', () => keys.clear());   // onglet quitté touche enfoncée : rien ne reste appuyé
let ui = {}, tapCb = null;

const inControls = (x, y) => y > innerHeight - Math.max(200, innerHeight * .4);
function roleFor(x, y) {
  if (settings.ctl === 'pilote' && inControls(x, y)) {
    if (x < innerWidth * .5) return [...ptrs.values()].some(p => p.role === 'steer') ? 'cam' : 'steer';
    return [...ptrs.values()].some(p => p.role === 'pedal') ? 'cam' : 'pedal';
  }
  if (settings.ctl === 'balade' && ![...ptrs.values()].some(p => p.role === 'joy' || p.role === 'cam')) return 'joy';
  return 'cam';
}
function drawSteer() { ui.steerK.style.transform = `translate(calc(-50% + ${pad.steer * STEER_R}px),-50%)`; }
function drawPedal() {
  ui.pedK.style.transform = `translate(-50%,calc(-50% + ${-pad.pedal * PEDAL_R}px))`;
  ui.pedK.classList.toggle('gas', pad.pedal > .05); ui.pedK.classList.toggle('brk', pad.pedal < -.05);
}
const camPtrs = () => [...ptrs.values()].filter(p => p.role === 'cam');
function startGesture() {
  const c = camPtrs(); if (c.length < 2) { gest = null; return; }
  const [a, b] = c; gest = { d: Math.hypot(b.x - a.x, b.y - a.y), ang: Math.atan2(b.y - a.y, b.x - a.x), z: view.mode === 'iso' ? view.zoom : view.zoom3, done: false };
}

export function setControlMode(m) {
  settings.ctl = m; pad.steer = pad.pedal = 0; inp.mag = 0;
  document.body.classList.toggle('pilote', m === 'pilote');
  if (ui.steerK) { drawSteer(); drawPedal(); }
}

export function initInput({ onFirstTouch, onTap } = {}) {
  tapCb = onTap;
  const cv = renderer.domElement;
  ui = { joyB: $('joyB'), joyK: $('joyK'), steerK: $('steerK'), pedK: $('pedK') };
  const showJoy = (x, y) => { ui.joyB.style.display = ui.joyK.style.display = 'block'; ui.joyB.style.left = x + 'px'; ui.joyB.style.top = y + 'px'; ui.joyK.style.left = x + 'px'; ui.joyK.style.top = y + 'px'; };
  const hideJoy = () => { ui.joyB.style.display = ui.joyK.style.display = 'none'; };
  cv.addEventListener('pointerdown', e => {
    e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (_) {}
    let role = roleFor(e.clientX, e.clientY);
    // balade : un deuxième doigt transforme le joystick en geste à deux doigts (comme avant)
    if (settings.ctl === 'balade' && role === 'cam') for (const p of ptrs.values()) if (p.role === 'joy') { p.role = 'cam'; inp.mag = 0; hideJoy(); }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY, ox: e.clientX, oy: e.clientY, role, t: performance.now() });
    if (role === 'joy') { inp.x = inp.y = inp.mag = 0; showJoy(e.clientX, e.clientY); }
    if (role === 'cam') startGesture();
    onFirstTouch?.();
  });
  cv.addEventListener('pointermove', e => {
    const p = ptrs.get(e.pointerId); if (!p) return;
    const px = p.x, py = p.y; p.x = e.clientX; p.y = e.clientY;
    if (p.role === 'steer') { pad.steer = clamp((p.x - p.ox) / STEER_R, -1, 1); drawSteer(); }
    else if (p.role === 'pedal') { pad.pedal = clamp((p.oy - p.y) / PEDAL_R, -1, 1); drawPedal(); }
    else if (p.role === 'joy') {
      let dx = p.x - p.ox, dy = p.y - p.oy, l = Math.hypot(dx, dy);
      if (l > JR * 1.5) { p.ox += dx * (1 - JR * 1.5 / l); p.oy += dy * (1 - JR * 1.5 / l); ui.joyB.style.left = p.ox + 'px'; ui.joyB.style.top = p.oy + 'px'; dx = p.x - p.ox; dy = p.y - p.oy; l = Math.hypot(dx, dy); }
      const k = l > JR ? JR / l : 1; ui.joyK.style.left = p.ox + dx * k + 'px'; ui.joyK.style.top = p.oy + dy * k + 'px';
      inp.x = dx * k / JR; inp.y = dy * k / JR; inp.mag = Math.hypot(inp.x, inp.y);
    } else if (p.role === 'cam') {
      const c = camPtrs();
      if (c.length >= 2 && gest) {
        const [a, b] = c, d = Math.hypot(b.x - a.x, b.y - a.y), z = clamp(gest.z * d / gest.d, .45, 2.2);
        if (view.mode === 'iso') { view.zoom = z; frustum(); } else view.zoom3 = z;
        const ang = Math.atan2(b.y - a.y, b.x - a.x), tw = wrap(ang - gest.ang);
        if (view.mode === 'iso') { if (!gest.done && Math.abs(tw) > .5) { rotateView(tw > 0 ? 1 : -1); gest.done = true; } }
        else { camIn.dyaw -= tw; gest.ang = ang; camIn.lastDrag = performance.now(); }
      } else if (c.length === 1 && view.mode !== 'iso') {
        camIn.dyaw -= (p.x - px) * .008; camIn.dpitch += (p.y - py) * .005; camIn.lastDrag = performance.now();
      }
    }
  });
  const up = e => {
    const p = ptrs.get(e.pointerId); if (!p) return; ptrs.delete(e.pointerId);
    if (p.role === 'steer') { pad.steer = 0; drawSteer(); }
    if (p.role === 'pedal') { pad.pedal = 0; drawPedal(); }
    if (p.role === 'joy') { inp.mag = 0; inp.x = inp.y = 0; hideJoy(); if (Math.hypot(p.x - p.ox, p.y - p.oy) < 12 && performance.now() - p.t < 400) tapCb?.(p.x, p.y); }
    if (p.role === 'cam') { startGesture(); if (Math.hypot(p.x - p.ox, p.y - p.oy) < 12 && performance.now() - p.t < 400) tapCb?.(p.x, p.y); }
  };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('wheel', e => {
    e.preventDefault(); const k = Math.exp(-e.deltaY * .0012);
    if (view.mode === 'iso') { view.zoom = clamp(view.zoom * k, .45, 2.2); frustum(); } else view.zoom3 = clamp(view.zoom3 * k, .45, 2.2);
  }, { passive: false });
  addEventListener('keydown', e => { const k = e.key.toLowerCase(); keys.add(k); if (k === 'a') rotateView(-1); if (k === 'e') rotateView(1); });
  addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
  setControlMode(settings.ctl);
}

// À chaque image : le clavier pilote selon le mode (pilote : gaz/frein/volant ; balade : directions écran).
export function keyInput() {
  const U = keys.has('arrowup') || keys.has('z') || keys.has('w'), D = keys.has('arrowdown') || keys.has('s');
  const L = keys.has('arrowleft') || keys.has('q'), R = keys.has('arrowright') || keys.has('d');
  const any = U || D || L || R;
  if (settings.ctl === 'pilote') {
    if (any) { pad.pedal = U ? 1 : D ? -1 : 0; pad.steer = R ? 1 : L ? -1 : 0; kbOn = true; drawSteer(); drawPedal(); }
    else if (kbOn) { pad.pedal = pad.steer = 0; kbOn = false; drawSteer(); drawPedal(); }
    return;
  }
  if ([...ptrs.values()].some(p => p.role === 'joy')) return;
  const x = (R ? 1 : 0) - (L ? 1 : 0), y = (D ? 1 : 0) - (U ? 1 : 0), l = Math.hypot(x, y);
  if (l) { inp.x = x / l; inp.y = y / l; inp.mag = 1; kbOn = true; } else if (kbOn) { inp.mag = 0; kbOn = false; }
}
