// Rendu du treuil : câble (ruban face caméra, avec flèche quand il est mou) et repères des ancrages en visée.
import { T, scene, activeCam } from './ctx.js';
import { sample } from '../world/terrain.js';

const SEG = 18, WID = .05;
const pos = new Float32Array((SEG + 1) * 2 * 3), idx = [];
for (let i = 0; i < SEG; i++) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.BufferAttribute(pos, 3)); geo.setIndex(idx);
const cMat = new T.MeshBasicMaterial({ color: 0x2a2724, side: T.DoubleSide, transparent: true });
const cable = new T.Mesh(geo, cMat); cable.frustumCulled = false; cable.visible = false; cable.renderOrder = 3; scene.add(cable);
const STEEL = new T.Color(0x2a2724), HOT = new T.Color(0xf2a33a), _c = new T.Color();

// repères : anneau au sol + losange flottant
const ringG = new T.RingGeometry(.7, 1.05, 24).rotateX(-Math.PI / 2), gemG = new T.OctahedronGeometry(.45, 0);
const marks = [];
for (let i = 0; i < 8; i++) {
  const mr = new T.MeshBasicMaterial({ color: 0xe9d6a0, transparent: true, opacity: .75, depthWrite: false, depthTest: false });
  const mg = new T.MeshBasicMaterial({ color: 0xe9d6a0, transparent: true, opacity: .9, depthTest: false });
  const ring = new T.Mesh(ringG, mr), gem = new T.Mesh(gemG, mg); ring.renderOrder = gem.renderOrder = 9; ring.visible = gem.visible = false;
  scene.add(ring, gem); marks.push({ ring, gem });
}

const _p = new T.Vector3(), _q = new T.Vector3(), _t = new T.Vector3(), _s = new T.Vector3(), _v = new T.Vector3(), _a = new T.Vector3(), _b = new T.Vector3();
const pts = Array.from({ length: SEG + 1 }, () => new T.Vector3());

// hook, anchor : points monde ; L : longueur déroulée ; load : 0..1 ; ghost : aperçu en visée
export function drawCable(hook, anchor, L, load, ghost) {
  if (!hook) { cable.visible = false; return; }
  const d = hook.distanceTo(anchor), sag = Math.min(1.6, Math.sqrt(Math.max(0, L * L - d * d)) * .5);
  for (let i = 0; i <= SEG; i++) {
    const t = i / SEG; pts[i].lerpVectors(hook, anchor, t); pts[i].y -= sag * 4 * t * (1 - t);
    const g = sample(pts[i].x, pts[i].z) + .04; if (pts[i].y < g) pts[i].y = g;
  }
  const cam = activeCam(); cam.getWorldPosition(_v);
  for (let i = 0; i <= SEG; i++) {
    _t.subVectors(pts[Math.min(SEG, i + 1)], pts[Math.max(0, i - 1)]).normalize();
    _s.subVectors(_v, pts[i]).cross(_t).normalize().multiplyScalar(WID * (ghost ? .7 : 1));
    _a.copy(pts[i]).add(_s); _b.copy(pts[i]).sub(_s);
    pos.set([_a.x, _a.y, _a.z, _b.x, _b.y, _b.z], i * 6);
  }
  geo.attributes.position.needsUpdate = true;
  cMat.color.copy(_c.copy(STEEL).lerp(HOT, Math.min(1, load))); cMat.opacity = ghost ? .55 : 1;
  cable.visible = true;
}

// cands : [{a}] ; sel : index choisi ; time : pour l'animation
export function drawMarks(cands, sel, time) {
  marks.forEach((m, i) => {
    const c = cands && cands[i]; m.ring.visible = m.gem.visible = !!c; if (!c) return;
    const a = c.a, on = i === sel, s = on ? 1.5 + Math.sin(time * 6) * .15 : 1;
    m.ring.position.set(a.x, sample(a.x, a.z) + .08, a.z); m.ring.scale.setScalar(s * Math.max(1, a.r * 1.6));
    m.gem.position.set(a.x, a.y + 1.8 + Math.sin(time * 3 + i) * .15, a.z); m.gem.scale.setScalar(on ? 1.5 : .9); m.gem.rotation.y = time * 2;
    const col = on ? 0xf2a33a : 0xe9d6a0; m.ring.material.color.setHex(col); m.gem.material.color.setHex(col);
    m.ring.material.opacity = on ? .95 : .55;
  });
}

// Projection écran d'un ancrage, pour la sélection au doigt.
export function screenOf(a, out) {
  const cam = activeCam(); _p.set(a.x, a.y + .8, a.z).project(cam);
  out.x = (_p.x + 1) / 2 * innerWidth; out.y = (1 - _p.y) / 2 * innerHeight; out.front = _p.z < 1; return out;
}
