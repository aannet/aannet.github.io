// Repères du contrat dans le monde : dépôt (caisses + cercle), camp (tentes, mât, cercle), jerricans, cairns, panneaux du pont.
import { T, scene, uTime } from './ctx.js';
import { mergeParts, mt } from './geom.js';
import { W, sample, BRIDGE_LIMIT } from '../world/terrain.js';

let parts = [], rings = {}, jerM = [], viewM = [], smoke = [], person = null, fire = null;
const add = m => { scene.add(m); parts.push(m); return m; };
const vc = () => new T.MeshLambertMaterial({ vertexColors: true, flatShading: true });
function ringMesh(color) {
  const m = new T.Mesh(new T.RingGeometry(3.9, 4.5, 40).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color, transparent: true, opacity: .8, depthWrite: false }));
  m.renderOrder = 4; return add(m);
}
function fillMesh(color) {
  const g = new T.CircleGeometry(3.9, 40, 0, Math.PI * 2).rotateX(-Math.PI / 2);
  const m = new T.Mesh(g, new T.MeshBasicMaterial({ color, transparent: true, opacity: .32, depthWrite: false })); m.renderOrder = 4; return add(m);
}
function signTex(txt) {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128; const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.lineWidth = 14; g.strokeStyle = '#c0392b'; g.stroke();
  g.fillStyle = '#111'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 64, 66);
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t;
}
// drapeau : plan découpé qui ondule (ombre portée comprise)
function flag(x, y, z, color) {
  const g = new T.PlaneGeometry(1.1, .65, 8, 2); g.translate(.55, 0, 0);
  const m = new T.MeshLambertMaterial({ color, side: T.DoubleSide });
  m.onBeforeCompile = s => { s.uniforms.uTime = uTime; s.vertexShader = 'uniform float uTime;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat k = position.x / 1.1; transformed.z += sin(position.x * 5. - uTime * 7.) * .12 * k; transformed.y -= k * k * .08;'); };
  const f = add(new T.Mesh(g, m)); f.position.set(x, y, z); f.rotation.y = .6; f.castShadow = true; return f;
}
// silhouette du campeur : fait signe quand on approche
function makePerson() {
  const g = new T.Group(), skin = new T.MeshLambertMaterial({ color: 0xc89a74, flatShading: true }), cl = new T.MeshLambertMaterial({ color: 0x3d5a6e, flatShading: true }), pa = new T.MeshLambertMaterial({ color: 0x5b4a36, flatShading: true });
  const leg = (x) => { const m = new T.Mesh(new T.BoxGeometry(.16, .8, .18), pa); m.position.set(x, .4, 0); g.add(m); }; leg(-.11); leg(.11);
  const torso = new T.Mesh(new T.BoxGeometry(.48, .62, .26), cl); torso.position.y = 1.12; g.add(torso);
  const head = new T.Mesh(new T.IcosahedronGeometry(.16, 0), skin); head.position.y = 1.6; g.add(head);
  const hat = new T.Mesh(new T.CylinderGeometry(.24, .24, .04, 8), pa); hat.position.y = 1.72; g.add(hat);
  const armL = new T.Mesh(new T.BoxGeometry(.13, .6, .14), cl); armL.position.set(-.31, 1.1, 0); g.add(armL);
  const armR = new T.Group(); armR.position.set(.31, 1.4, 0); const ar = new T.Mesh(new T.BoxGeometry(.13, .6, .14), cl); ar.position.y = -.28; armR.add(ar); g.add(armR);
  g.userData.arm = armR; g.traverse(o => { if (o.isMesh) o.castShadow = true; }); return g;
}
export function buildContractView() {
  for (const m of parts) { scene.remove(m); m.traverse(o => { o.geometry?.dispose(); for (const mt2 of [].concat(o.material || [])) { mt2.map?.dispose(); mt2.dispose(); } }); } parts = []; jerM = []; viewM = []; smoke = []; person = null; fire = null;
  const k = W.contract; if (!k) return;
  const { dock, camp } = k;
  // dépôt : palettes de caisses et un mât
  // chaque pièce est posée sur le sol sous elle (gy : hauteur du terrain relative au centre)
  { const h = sample(dock.x, dock.z), p = [], gy = (x, z) => sample(dock.x + x, dock.z + z) - h, pal = gy(6.1, .4);
    for (const [x, z, s] of [[5.6, 1, 1], [5.6, -.2, 1], [6.8, .4, 1], [6.2, .4, 2]]) p.push([new T.BoxGeometry(1.05, .8, 1.05), s === 2 ? 0x8a6c42 : 0x9a7a4c, mt(x, pal + .12 + (s === 2 ? .8 : 0) + .4, z, 0, .2 * x)]);
    p.push([new T.BoxGeometry(2.4, .14, 2.2), 0x5f4630, mt(6.1, pal + .05, .4)], [new T.CylinderGeometry(.06, .06, 4.6, 6), 0x3a3a36, mt(-5.3, gy(-5.3, 0) + 2.1, 0)]);
    flag(dock.x - 5.3, h + gy(-5.3, 0) + 4.25, dock.z, 0xf2a33a);
    const m = add(new T.Mesh(mergeParts(p), vc())); m.position.set(dock.x, h, dock.z); m.castShadow = true; }
  // camp : deux tentes, feu, mât
  { const h = sample(camp.x, camp.z), p = [], gy = (x, z) => sample(camp.x + x, camp.z + z) - h;
    for (const [x, z, c] of [[6.5, 3, 0xd9b26b], [-6, 4.5, 0x7d935f]]) {
      // tente : on prend le point le plus bas sous son emprise, et une jupe descend jusqu'au sol
      let lo = 1e9; for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5], [0, 0]]) lo = Math.min(lo, gy(x + a, z + b));
      const y0 = lo - .05, y1 = gy(x, z);
      p.push([new T.ConeGeometry(2.1, 2.2, 4), c, mt(x, y1 + 1.0, z, 0, .785)], [new T.CylinderGeometry(1.49, 1.49, Math.max(.1, y1 - y0 + .1), 4, 1, true), c, mt(x, (y0 + y1) / 2 - .05, z, 0, .785)]);
      p.push([new T.BoxGeometry(.5, .9, .05), 0x2a2722, mt(x, y1 + .4, z + 1.45)]);
    }
    const fy = gy(-1, -5.5); p.push([new T.CylinderGeometry(.06, .06, 4.6, 6), 0x3a3a36, mt(-1, fy + 2.3, -5.5)]); flag(camp.x - 1, h + fy + 4.35, camp.z - 5.5, 0x2c9fc6);
    const ffy = gy(1, -6); p.push([new T.CylinderGeometry(.05, .05, .7, 5), 0x4a3524, mt(1.1, ffy + .12, -6, 0, 0, 1.5)], [new T.CylinderGeometry(.05, .05, .7, 5), 0x4a3524, mt(.9, ffy + .12, -6, 1.5, 0, .3)]);
    fire = add(new T.Mesh(new T.ConeGeometry(.28, .7, 5), new T.MeshBasicMaterial({ color: 0xff8a2a, transparent: true, opacity: .9 }))); fire.position.set(camp.x + 1, h + ffy + .35, camp.z - 6);
    for (let i = 0; i < 9; i++) { const sm = add(new T.Mesh(new T.IcosahedronGeometry(.3, 0), new T.MeshLambertMaterial({ color: 0xcfc8bc, transparent: true, opacity: .5, depthWrite: false }))); sm.userData.o = i / 9; smoke.push(sm); }
    smoke.base = new T.Vector3(camp.x + 1, h + ffy + .6, camp.z - 6);
    person = makePerson(); person.position.set(camp.x + 3.2, h + gy(3.2, -3.6), camp.z - 3.6); add(person);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28, x = Math.cos(a) * .6 + 1, z = Math.sin(a) * .6 - 6; p.push([new T.DodecahedronGeometry(.22, 0), 0x77736c, mt(x, gy(x, z) + .1, z)]); }
    const m = add(new T.Mesh(mergeParts(p), vc())); m.position.set(camp.x, h, camp.z); m.castShadow = true; }
  rings.dock = { ring: ringMesh(0xf2a33a), fill: fillMesh(0xf2a33a), at: dock };
  rings.camp = { ring: ringMesh(0x8fd16a), fill: fillMesh(0x8fd16a), at: camp };
  for (const r of Object.values(rings)) { const h = sample(r.at.x, r.at.z) + .07; r.ring.position.set(r.at.x, h, r.at.z); r.fill.position.set(r.at.x, h + .01, r.at.z); r.fill.scale.setScalar(.001); }
  // jerricans rouges
  const jg = mergeParts([[new T.BoxGeometry(.38, .5, .2), 0xc0392b, mt(0, .25, 0)], [new T.BoxGeometry(.2, .08, .06), 0x6d1f17, mt(-.05, .54, 0)], [new T.CylinderGeometry(.04, .04, .1, 6), 0x2a2722, mt(.13, .55, 0)]]);
  for (const j of k.jer) { const m = add(new T.Mesh(jg, vc())); m.position.set(j.x, sample(j.x, j.z), j.z); m.castShadow = true; m.scale.setScalar(1.5); jerM.push({ m, j }); }
  // cairns des points de vue
  for (const v of k.views) {
    const p = []; for (let i = 0; i < 5; i++) p.push([new T.DodecahedronGeometry(.42 - i * .06, 0), 0x8e8a83, mt((i % 2) * .08, .3 + i * .32, 0, i, i)]);
    p.push([new T.CylinderGeometry(.03, .03, 1.2, 5), 0x3a3a36, mt(0, 2.1, 0)], [new T.BoxGeometry(.5, .3, .02), 0xf2a33a, mt(.25, 2.55, 0)]);
    const m = add(new T.Mesh(mergeParts(p), vc())); m.position.set(v.x, v.h, v.z); m.castShadow = true; viewM.push({ m, v });
  }
  // panneaux « 2,6 t » aux deux entrées du pont
  const b = W.bridge;
  if (b) { const tex = signTex((BRIDGE_LIMIT / 1000).toFixed(1).replace('.', ',') + ' t');
    for (const [u, sg] of [[-b.LA - 2.2, -1], [b.LB + 2.2, 1]]) {
      const x = b.cx + b.ax * u + b.tx * (b.hw + 1.2), z = b.cz + b.az * u + b.tz * (b.hw + 1.2), h = sample(x, z);
      const post = add(new T.Mesh(new T.CylinderGeometry(.05, .05, 1.9, 6), new T.MeshLambertMaterial({ color: 0x5a5a55 }))); post.position.set(x, h + .95, z);
      const sg2 = add(new T.Mesh(new T.CircleGeometry(.42, 24), new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }))); sg2.position.set(x, h + 1.9, z); sg2.rotation.y = Math.atan2(-b.ax * sg, -b.az * sg);
    }
  }
}
// state : 'load' | 'deliver' | 'end' ; prog : 0..1 du chargement en cours
export function updateContractView(state, prog, time, carPos) {
  if (!rings.dock) return;
  // fumée du feu de camp : boules qui montent, gonflent et s'effacent, poussées par le vent
  if (smoke.base) for (const sm of smoke) { const a = (time * .25 + sm.userData.o) % 1; sm.position.set(smoke.base.x + a * 1.4 + Math.sin(time + a * 6) * .15, smoke.base.y + a * 3.2, smoke.base.z + a * .6); sm.scale.setScalar(.5 + a * 1.8); sm.material.opacity = .45 * (1 - a) * Math.min(1, a * 6); }
  if (fire) { fire.scale.set(1, .8 + .35 * Math.abs(Math.sin(time * 9) + Math.sin(time * 13.7) * .5), 1); }
  if (person && carPos) {
    const dx = carPos.x - person.position.x, dz = carPos.z - person.position.z, d = Math.hypot(dx, dz);
    person.rotation.y = Math.atan2(dx, dz);
    const wave = d < 30; person.userData.arm.rotation.z = wave ? 2.6 + Math.sin(time * 8) * .45 : .1;
  }
  const act = state === 'load' ? rings.dock : state === 'deliver' ? rings.camp : null;
  for (const r of Object.values(rings)) { const on = r === act; r.ring.visible = on; r.fill.visible = on && prog > 0; if (on) { r.ring.material.opacity = .55 + .35 * Math.sin(time * 4) ** 2; r.fill.scale.setScalar(Math.max(.001, prog)); } }
  for (const { m, j } of jerM) { m.visible = !j.taken; m.rotation.y = time * 1.2; }
}
