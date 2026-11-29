import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { toonGradient, toonMesh } from './toon.js';
import { canvas, glowTex, additive, withColor } from './decor.js';
import { S } from './stages.js';

// Mobilier unique par zone + vie de fond. Placé une fois sur toute la longueur du stage (pas dans les tuiles
// recyclées : c'est ce qui casse la répétition). Feintes de budget :
//  - tout le mobilier opaque = 1 mesh toon à couleurs par sommet (+ son contour) ;
//  - écrans, voyants, ampoules = 1 mesh basique ; halos et flaques = 1 mesh additif ;
//  - seuls les éléments animés (pubs qui défilent, feux de détresse, vapeur, drone, chat, gyrophare,
//    éclaboussures, poussière) sont des objets à part, peu nombreux.
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V = new THREE.Vector3(), ONE = new THREE.Vector3(1, 1, 1);
const tint = (geo, hex) => {
  const c = new THREE.Color(hex), n = geo.attributes.position.count, a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { a[i * 3] = c.r; a[i * 3 + 1] = c.g; a[i * 3 + 2] = c.b; }
  geo.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return geo;
};
const place = (geo, x, y, z, rz = 0, ry = 0) => geo.applyMatrix4(M4.compose(V.set(x, y, z), Q.setFromEuler(new THREE.Euler(0, ry, rz)), ONE));
const box = (w, h, d, x, y, z, hex, rz = 0, ry = 0) => tint(place(new THREE.BoxGeometry(w, h, d), x, y, z, rz, ry), hex);
const cyl = (r, h, x, y, z, hex, rx = 0) => tint(new THREE.CylinderGeometry(r, r, h, 10).applyMatrix4(M4.compose(V.set(x, y, z), Q.setFromEuler(new THREE.Euler(rx, 0, 0)), ONE)), hex);
const blob = (r, x, y, z, hex) => tint(new THREE.SphereGeometry(r, 8, 6).scale(1, 0.75, 1).translate(x, y, z), hex);
// Modèle importé (couleurs par sommet) converti au format des boîtes (position, normale, uv, couleur RGB float,
// indexé) pour être fusionné dans le même mesh toon : aucun draw call en plus.
function fromModel(mesh, x, y, z, ry = 0, rz = 0, gain = 1) {
  const src = mesh.geometry, g = new THREE.BufferGeometry(), n = src.attributes.position.count;
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3);
  const sp = src.attributes.position, sn = src.attributes.normal, sc = src.attributes.color;
  for (let i = 0; i < n; i++) {
    P[i * 3] = sp.getX(i); P[i * 3 + 1] = sp.getY(i); P[i * 3 + 2] = sp.getZ(i);
    if (sn) { N[i * 3] = sn.getX(i); N[i * 3 + 1] = sn.getY(i); N[i * 3 + 2] = sn.getZ(i); }
    // couleurs du .ply en sRGB : passage en linéaire comme THREE.Color le fait pour les boîtes (sinon délavées)
    C[i * 3] = sc.getX(i) ** 2.2 * gain; C[i * 3 + 1] = sc.getY(i) ** 2.2 * gain; C[i * 3 + 2] = sc.getZ(i) ** 2.2 * gain;
  }
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  g.setAttribute('color', new THREE.BufferAttribute(C, 3));
  g.setIndex(Array.from(src.index.array));
  g.applyMatrix4(mesh.matrixWorld); // nœud quantifié par meshopt : échelle et décalage portés par le nœud
  if (!sn) g.computeVertexNormals();
  return g.applyMatrix4(M4.compose(V.set(x, y, z), Q.setFromEuler(new THREE.Euler(0, ry, rz)), ONE));
}
const quad = (w, h, x, y, z, hex, k, flat = false) => withColor(new THREE.PlaneGeometry(w, h), hex, k,
  new THREE.Matrix4().makeTranslation(x, y, z).multiply(flat ? new THREE.Matrix4().makeRotationX(-Math.PI / 2) : new THREE.Matrix4()));

// texture de texte qui défile (pubs, tableau des départs)
function scroller(text, fg, bg, font) {
  const t = canvas(512, 64, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.font = font; g.textBaseline = 'middle'; g.fillStyle = fg; g.shadowColor = fg; g.shadowBlur = 8;
    g.fillText(text, 8, h / 2);
  });
  t.wrapS = THREE.RepeatWrapping;
  return t;
}

// silhouettes (chat, rat) dessinées en canvas
function critter(kind) {
  return canvas(64, 32, (g) => {
    g.fillStyle = kind === 'rat' ? '#3a3a40' : '#08080a';
    g.beginPath(); g.ellipse(30, 20, kind === 'rat' ? 12 : 16, kind === 'rat' ? 6 : 7, 0, 0, 7); g.fill(); // corps
    g.beginPath(); g.arc(kind === 'rat' ? 44 : 48, kind === 'rat' ? 18 : 13, kind === 'rat' ? 5 : 6, 0, 7); g.fill(); // tête
    if (kind === 'cat') { g.beginPath(); g.moveTo(44, 9); g.lineTo(46, 2); g.lineTo(49, 8); g.moveTo(50, 8); g.lineTo(53, 2); g.lineTo(54, 10); g.fill(); }
    g.strokeStyle = g.fillStyle; g.lineWidth = kind === 'rat' ? 1.5 : 3;
    g.beginPath(); g.moveTo(15, 18); g.quadraticCurveTo(4, kind === 'rat' ? 26 : 8, 2, kind === 'rat' ? 24 : 4); g.stroke(); // queue
    g.lineWidth = 2.5; for (const x of [22, 38]) { g.beginPath(); g.moveTo(x, 24); g.lineTo(x + 2, 31); g.stroke(); }
  });
}

// ---------------- Atlas d'usure des distributeurs (dessiné une fois en canvas, 5 × 160×336 px)
const WEAR_N = 5;
function wearAtlas() {
  if (wearAtlas.t) return wearAtlas.t;
  let s = 11;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const W = 160, H = 336;
  wearAtlas.t = canvas(W * WEAR_N, H, (g) => {
    for (let v = 0; v < WEAR_N; v++) {
      const x0 = v * W, k = v < 3 ? 0.7 + v * 0.15 : 1.35; // métro (3, 4) : les plus abîmés
      g.save(); g.beginPath(); g.rect(x0, 0, W, H); g.clip();
      // crasse de bas en haut (coups de pied, éclaboussures du trottoir)
      let gr = g.createLinearGradient(0, H, 0, H * 0.55);
      gr.addColorStop(0, `rgba(18,12,8,${0.7 * k})`); gr.addColorStop(1, 'rgba(18,12,8,0)');
      g.fillStyle = gr; g.fillRect(x0, 0, W, H);
      // film gras sur la vitre (zone écran : u 0,07-0,76, v 0,1-0,68)
      // taches floues (dégradés radiaux, pas des pois) et coulures de pluie sale
      for (let i = 0; i < 16 * k; i++) {
        const cx = x0 + W * (0.08 + r() * 0.66), cy = H * (0.1 + r() * 0.58), rr = 10 + r() * 26;
        const rg = g.createRadialGradient(cx, cy, 0, cx, cy, rr);
        rg.addColorStop(0, `rgba(45,36,24,${0.1 + r() * 0.12})`); rg.addColorStop(1, 'rgba(45,36,24,0)');
        g.fillStyle = rg; g.fillRect(cx - rr, cy - rr, rr * 2, rr * 2);
      }
      for (let i = 0; i < 10 * k; i++) {
        const cx = x0 + W * (0.08 + r() * 0.66), cy = H * (0.1 + r() * 0.3), l = 20 + r() * 60;
        const lg = g.createLinearGradient(0, cy, 0, cy + l);
        lg.addColorStop(0, 'rgba(40,34,26,.22)'); lg.addColorStop(1, 'rgba(40,34,26,0)');
        g.fillStyle = lg; g.fillRect(cx, cy, 1 + r() * 2, l);
      }
      // bords et coins plus sales (là où le chiffon ne passe jamais)
      for (const [gx0, gx1] of [[x0, x0 + 16], [x0 + W, x0 + W - 16]]) {
        const eg = g.createLinearGradient(gx0, 0, gx1, 0);
        eg.addColorStop(0, `rgba(10,8,6,${0.45 * k})`); eg.addColorStop(1, 'rgba(10,8,6,0)');
        g.fillStyle = eg; g.fillRect(Math.min(gx0, gx1), 0, 16, H);
      }
      // grain de saleté
      for (let i = 0; i < 260 * k; i++) {
        g.fillStyle = r() < 0.75 ? `rgba(15,10,6,${0.15 + r() * 0.3})` : `rgba(220,210,190,${0.08 + r() * 0.12})`;
        g.fillRect(x0 + r() * W, r() * H, 1 + r() * 2, 1 + r() * 2);
      }
      // traînées de rouille qui coulent des vis et des joints
      for (let i = 0; i < 9 * k; i++) {
        const sx = x0 + r() * W, sy = r() < 0.5 ? r() * H * 0.12 : H * (0.68 + r() * 0.05), len = 20 + r() * 90;
        gr = g.createLinearGradient(0, sy, 0, sy + len);
        gr.addColorStop(0, `rgba(120,58,20,${0.45 + r() * 0.3})`); gr.addColorStop(1, 'rgba(120,58,20,0)');
        g.fillStyle = gr; g.fillRect(sx, sy, 1.5 + r() * 3.5, len);
      }
      // bosses (ombre + reflet)
      for (let i = 0; i < 3 * k; i++) {
        const bx = x0 + r() * W, by = H * (0.7 + r() * 0.28), br = 6 + r() * 12;
        g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(bx, by, br, br * 0.7, 0, 0, 7); g.fill();
        g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 1.5; g.beginPath(); g.arc(bx - 2, by - 2, br * 0.8, 3.6, 5.2); g.stroke();
      }
      // rayures claires
      for (let i = 0; i < 22 * k; i++) {
        const sx = x0 + r() * W, sy = r() * H, a = -0.6 + r() * 1.2, l = 6 + r() * 26;
        g.strokeStyle = `rgba(230,225,215,${0.12 + r() * 0.2})`; g.lineWidth = 0.8;
        g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(a) * l, sy + Math.sin(a) * l); g.stroke();
      }
      // autocollants délavés, déchirés, et traces de colle là où il en manque
      for (let i = 0; i < 2 + (v % 3); i++) {
        const sw = 22 + r() * 34, sh = 14 + r() * 30, sx = x0 + 8 + r() * (W - sw - 16), sy = H * (0.69 + r() * 0.2);
        const torn = r() < 0.5;
        g.fillStyle = torn ? 'rgba(230,225,205,.35)' : ['rgba(250,220,60,.8)', 'rgba(60,200,230,.75)', 'rgba(240,240,235,.8)', 'rgba(255,80,150,.7)'][(r() * 4) | 0];
        g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + sw, sy + r() * 4); g.lineTo(sx + sw - r() * 8, sy + sh);
        g.lineTo(sx + sw * (0.3 + r() * 0.4), sy + sh - r() * 10); g.lineTo(sx, sy + sh); g.fill();
        if (!torn) { g.fillStyle = 'rgba(20,20,24,.6)'; for (let l = 0; l < 3; l++) g.fillRect(sx + 4, sy + 4 + l * 5, sw * (0.4 + r() * 0.4), 2); }
      }
      // tag au marqueur
      if (v !== 0) {
        g.strokeStyle = ['', 'rgba(255,80,160,.75)', 'rgba(90,240,200,.7)', 'rgba(240,240,240,.6)', 'rgba(255,170,40,.7)'][v];
        g.lineWidth = 3 + r() * 2; g.lineCap = 'round'; g.beginPath();
        let tx = x0 + 18 + r() * 30, ty = H * (0.78 + r() * 0.1); g.moveTo(tx, ty);
        for (let i = 0; i < 9; i++) { tx += 6 + r() * 10; ty += (r() - 0.5) * 26; g.quadraticCurveTo(tx - 6, ty - 18 * r(), tx, ty); }
        g.stroke();
      }
      // vitre fêlée
      if (v === 1 || v >= 3) {
        const cx = x0 + W * (0.2 + r() * 0.45), cy = H * (0.2 + r() * 0.35);
        g.strokeStyle = 'rgba(235,240,245,.55)'; g.lineWidth = 1;
        for (let i = 0; i < 9; i++) {
          let px = cx, py = cy; const a = r() * 6.28;
          g.beginPath(); g.moveTo(px, py);
          for (let j = 0; j < 4; j++) { px += Math.cos(a + (r() - 0.5) * 0.6) * (8 + r() * 14); py += Math.sin(a + (r() - 0.5) * 0.6) * (8 + r() * 14); g.lineTo(px, py); }
          g.stroke();
        }
      }
      // bords écaillés (peinture partie, métal sombre)
      for (let i = 0; i < 14 * k; i++) {
        const side = r() < 0.5 ? x0 + r() * 5 : x0 + W - r() * 5;
        g.fillStyle = 'rgba(30,28,30,.7)'; g.fillRect(side - 3, r() * H, 3 + r() * 5, 4 + r() * 14);
      }
      g.restore();
    }
  });
  return wearAtlas.t;
}

export class Dressing {
  constructor(game) {
    this.game = game;
    this.scene = game.scene;
    this.solid = []; this.lit = []; this.glow = []; this.grime = [];
    this.anim = [];
    this.t = 0;
    if (S.theme === 'metro') this.metro(); else if (S.theme === 'park') this.park(); else this.street();
    const mat = new THREE.MeshToonMaterial({ vertexColors: true, gradientMap: toonGradient() });
    if (this.solid.length) toonMesh(mergeGeometries(this.solid), mat, this.scene);
    if (this.lit.length) this.scene.add(new THREE.Mesh(mergeGeometries(this.lit), new THREE.MeshBasicMaterial({ vertexColors: true })));
    if (this.glow.length) { const g = new THREE.Mesh(mergeGeometries(this.glow), additive(glowTex())); g.renderOrder = 5; this.scene.add(g); }
    if (this.grime.length) {
      const m = new THREE.Mesh(mergeGeometries(this.grime), new THREE.MeshToonMaterial({ map: wearAtlas(), gradientMap: toonGradient(), transparent: true, depthWrite: false }));
      m.renderOrder = 2; this.scene.add(m);
    }
  }

  // panneau animé (texture qui défile)
  board(tex, w, h, x, y, z, speed) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex, fog: false }));
    m.position.set(x, y, z);
    this.scene.add(m);
    this.anim.push((dt) => { tex.offset.x = (tex.offset.x + speed * dt) % 1; });
  }

  // ---------------- Rue (stage 1)
  street() {
    const { solid, lit, glow } = this;
    this.bikes([['scooter', -4.6, 0.12], ['tracer', 22.9, Math.PI - 0.1], ['gunbike', 40.9, 0.08]]);
    // distributeurs de boissons éclairés
    for (const x of [-2.2, 19.5, 48.5]) {
      solid.push(box(0.9, 1.9, 0.55, x, 0.95, -1.72, 0xb8202a));
      lit.push(tint(place(new THREE.PlaneGeometry(0.62, 1.1), x - 0.08, 1.15, -1.44), 0xf4f0e0));
      for (let r = 0; r < 4; r++) lit.push(tint(place(new THREE.PlaneGeometry(0.5, 0.06), x - 0.08, 0.75 + r * 0.26, -1.435), [0x3fe0ff, 0xff8a3c, 0x5aff8a, 0xff4fa0][r]));
      glow.push(quad(1.8, 2.2, x, 1.2, -1.42, '#fff2d8', 0.25), quad(1.6, 1.4, x, 0.014, -1.1, '#ffd8b0', 0.18, true));
      this.wornFront(x, [-2.2, 19.5, 48.5].indexOf(x));
    }
    // stand de ramen : comptoir, toit, rideau (noren), lanternes rouges ; la vapeur est animée plus bas
    const sx = 12.5;
    solid.push(box(2.2, 1.0, 0.6, sx, 0.5, -1.7, 0x5a3a26), box(2.5, 0.12, 0.8, sx, 2.2, -1.62, 0x2a1a14));
    for (const dx of [-1.15, 1.15]) solid.push(box(0.08, 2.2, 0.08, sx + dx, 1.1, -1.4, 0x2a1a14));
    const noren = canvas(256, 64, (g, w, h) => {
      g.fillStyle = '#7a1a22'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#0a0606'; for (let x = 51; x < w; x += 51) g.fillRect(x, 10, 3, h);
      g.fillStyle = '#f4e8d8'; g.font = 'bold 34px "Noto Sans JP", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('ラーメン', w / 2, h / 2 + 4);
    });
    const nm = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 0.55), new THREE.MeshToonMaterial({ map: noren, gradientMap: toonGradient() }));
    nm.position.set(sx, 1.85, -1.27);
    this.scene.add(nm);
    for (const dx of [-1.18, 1.18]) this.lantern(sx + dx, 2.16, -1.16); // au bord du toit, devant le rideau
    glow.push(quad(3, 1.8, sx, 0.015, -0.9, '#ff9a60', 0.22, true));
    this.steam(sx, 1.05, -1.6);
    // sacs-poubelle
    for (const x of [1.4, 22.6, 38.4, 56.8]) for (let k = 0; k < 3; k++) solid.push(blob(0.24 + (k % 2) * 0.06, x + k * 0.32 - 0.3, 0.2, -1.72 + (k % 2) * 0.1, k % 2 ? 0x17171c : 0x1f1f26));
    // climatiseurs muraux
    for (const x of [-8, -1, 7, 15, 26, 33, 44, 52, 60]) solid.push(box(0.7, 0.45, 0.3, x, 2.75, -1.85, 0x5c5e66));
    // barrières de chantier basses au bord de la chaussée, lampes orange qui clignotent
    // (rien de haut au premier plan : ça masquerait le couloir de combat avant)
    for (const x of [16, 50]) {
      for (const dx of [-0.8, 0.8]) solid.push(box(0.08, 0.5, 0.08, x + dx, 0.25, 1.62, 0x2a2a2e));
      solid.push(box(1.9, 0.16, 0.05, x, 0.42, 1.62, 0xd8d8d0));
      for (let k = 0; k < 4; k++) solid.push(box(0.22, 0.16, 0.055, x - 0.66 + k * 0.44, 0.42, 1.62, 0xc83a2a));
      for (const dx of [-0.6, 0.6]) solid.push(cyl(0.12, 0.38, x + dx * 2.2, 0.19, 1.7, 0xe06a1a));
    }
    this.hazards([16, 50].flatMap((x) => [[x - 0.8, 0.6, 1.66], [x + 0.8, 0.6, 1.66]]));
    // écrans publicitaires qui défilent
    const ad = scroller('NEO COLA ★ 夜の街 ★ NO PAST NO LIMIT ★ ネオ東京 ★ ', '#ff4fa0', '#12061a', 'bold 34px "Russo One", sans-serif');
    for (const x of [1.9, 37.6]) { this.board(ad, 1.5, 0.75, x, 1.4, -1.97, 0.06); glow.push(quad(2.6, 1.6, x, 1.4, -1.95, '#ff4fa0', 0.3)); }
    // câbles tendus au-dessus de la rue
    const pts = [];
    for (let x = -12; x < 66; x += 5.5) {
      const x2 = x + 5.5, y = 3.7 + Math.sin(x) * 0.15;
      for (let k = 0; k < 8; k++) {
        const a = k / 8, b = (k + 1) / 8;
        pts.push(x + (x2 - x) * a, y - Math.sin(a * Math.PI) * 0.35, -1.6, x + (x2 - x) * b, y - Math.sin(b * Math.PI) * 0.35, -1.6);
      }
    }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.scene.add(new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: 0x050507 })));
    // vie : drone, chat, gyrophare, éclaboussures de pluie
    this.drone();
    this.critter('cat', 1.5, 0.11, 6.5);
    this.police();
    this.splashes();
  }

  // ---------------- Métro (stage 2)
  // Motos à coussin d'air garées le long du mur, en vol stationnaire au-dessus d'un halo cyan. Une dès le premier
  // écran, puis une par zone entre les caisses ; couleurs éclaircies (palette voxel très sombre sous une lumière de
  // nuit) et halo marqué, sinon elles passaient inaperçues. Fusionnées dans le mesh toon : aucun draw call en plus.
  bikes(list) {
    const bikes = this.game.lib?.bikes?.scene;
    if (!bikes) return;
    bikes.updateMatrixWorld(true);
    for (const [name, x, ry] of list) {
      const m = bikes.getObjectByName(name);
      if (!m?.geometry) continue;
      this.solid.push(fromModel(m, x, 0.3, -1.62, ry, 0, 1.5));
      this.glow.push(quad(2.6, 1.3, x, 0.015, -1.55, '#3af4ff', 0.6, true), quad(2.2, 0.7, x, 0.2, -1.5, '#3af4ff', 0.28), quad(3.2, 2.2, x, 0.9, -1.9, '#3af4ff', 0.14));
    }
  }

  // Parc (stage 3) : bancs en bois, corbeilles, un distributeur, un socle de statue, des poteaux indicateurs
  park() {
    const { solid, lit, glow } = this;
    [-3.4, 16.5, 34, 55].forEach((x) => {
      solid.push(box(1.7, 0.07, 0.42, x, 0.46, -1.68, 0x6a4a2a), box(1.7, 0.36, 0.05, x, 0.78, -1.88, 0x6a4a2a, 0.12));
      for (const dx of [-0.7, 0.7]) solid.push(box(0.07, 0.46, 0.44, x + dx, 0.23, -1.68, 0x1e2e26));
    });
    for (const x of [6.2, 23, 41.5, 60]) solid.push(cyl(0.22, 0.7, x, 0.35, -1.6, 0x2a3a30), cyl(0.24, 0.05, x, 0.71, -1.6, 0x1a221c));
    // distributeur (usé, variante rue)
    solid.push(box(0.9, 1.9, 0.55, 29.5, 0.95, -1.72, 0x2a5aa8));
    lit.push(box(0.62, 1.1, 0.02, 29.42, 1.15, -1.44, 0xd8f0ff));
    glow.push(quad(1.8, 2.2, 29.5, 1.2, -1.42, '#d8f0ff', 0.22));
    this.wornFront(29.5, 2);
    // socle de statue et petite lanterne de pierre (tōrō)
    solid.push(box(1.1, 0.9, 0.7, 47, 0.45, -1.7, 0x6a6660), box(0.9, 0.1, 0.55, 47, 0.95, -1.7, 0x7a766e));
    solid.push(box(0.3, 0.7, 0.3, 8.5, 0.35, -1.75, 0x7a766e), box(0.5, 0.08, 0.5, 8.5, 0.74, -1.75, 0x6a6660), box(0.34, 0.3, 0.34, 8.5, 0.93, -1.75, 0x7a766e), box(0.62, 0.1, 0.62, 8.5, 1.12, -1.75, 0x5a5650));
    lit.push(box(0.2, 0.16, 0.36, 8.5, 0.93, -1.75, 0xffc070));
    glow.push(quad(1.2, 1.0, 8.5, 0.95, -1.5, '#ffb860', 0.35));
    // poteaux indicateurs
    this.bikes([['scooter', -0.5, -0.1], ['tracer', 27, Math.PI + 0.12], ['gunbike', 50.5, 0.06]]); // garées le long des allées
    for (const x of [12.5, 38]) solid.push(box(0.08, 1.6, 0.08, x, 0.8, -1.55, 0x3a2a20), box(0.8, 0.18, 0.04, x + 0.3, 1.45, -1.55, 0xd8c8a0, 0, 0.1), box(0.7, 0.18, 0.04, x - 0.25, 1.2, -1.55, 0xd8c8a0, 0, -0.15));
  }

  metro() {
    const { solid, lit, glow } = this;
    // bancs (un cassé)
    [-3.2, 21, 40.5, 58].forEach((x, i) => {
      const r = i === 1 ? 0.25 : 0;
      solid.push(box(1.6, 0.08, 0.42, x, 0.45 + r * 0.6, -1.66, 0x4a3a2c, r), box(1.6, 0.45, 0.06, x, 0.75 + r * 0.6, -1.86, 0x4a3a2c, r));
      for (const dx of [-0.65, 0.65]) solid.push(box(0.06, 0.45, 0.4, x + dx, 0.22, -1.66, 0x2a2a2e));
    });
    // tourniquets hors service
    for (const x of [7.6, 8.4, 9.2]) { solid.push(box(0.22, 1.0, 0.6, x, 0.5, -1.62, 0x6a6c72)); lit.push(tint(place(new THREE.PlaneGeometry(0.12, 0.08), x, 0.98, -1.31), x === 8.4 ? 0x5aff8a : 0xff3a2a)); }
    // distributeurs morts (écran qui grésille, animé)
    for (const x of [15, 52]) { solid.push(box(0.9, 1.9, 0.55, x, 0.95, -1.72, 0x2a3a3c)); this.wornFront(x, x === 15 ? 3 : 4); }
    this.deadScreens = new THREE.Mesh(mergeGeometries([15, 52].map((x) => place(new THREE.PlaneGeometry(0.6, 0.9), x - 0.08, 1.2, -1.44))), new THREE.MeshBasicMaterial({ color: 0x6affd8 }));
    this.scene.add(this.deadScreens);
    // flaques qui reflètent les néons
    const puddles = [[-6, 0.3], [1.5, -0.6], [10, 0.8], [18, -0.2], [26, 0.5], [33, -0.9], [41, 0.2], [48, -0.5], [55, 0.7], [61, -0.2]];
    for (const [x, z] of puddles) glow.push(quad(1.4 + (x % 3) * 0.3, 0.7, x, 0.012, z, (x | 0) % 2 ? '#7affd8' : '#ff4fa0', 0.16, true));
    this.leaks(puddles.filter((_, i) => i % 2 === 0));
    // sacs et gravats
    for (const x of [-1, 12, 29, 45, 60]) for (let k = 0; k < 3; k++) solid.push(blob(0.2 + (k % 2) * 0.07, x + k * 0.3, 0.16, -1.74 + (k % 2) * 0.08, k ? 0x3a3a3e : 0x26262a));
    // tableaux des départs (LED orange qui défilent)
    const led = scroller('回送 · OUT OF SERVICE · 旧新宿 · 運休 · KYŪ-SHINJUKU · 回送 · ', '#ffaa30', '#0a0806', 'bold 30px monospace');
    for (const x of [-6.5, 33.5]) { solid.push(box(2.2, 0.55, 0.12, x, 3.0, -1.92, 0x16161a)); this.board(led, 2.0, 0.42, x, 3.0, -1.855, 0.05); glow.push(quad(3, 1.2, x, 3.0, -1.84, '#ffaa30', 0.18)); }
    // câbles qui pendent du plafond, près des piliers
    const pts = [];
    for (const x of [-11, -2, 7.5, 16, 25, 34.5, 43, 52, 61]) {
      for (let k = 0; k < 6; k++) { const a = k / 6, b = (k + 1) / 6; pts.push(x + a * 1.6, 4.1 - Math.sin(a * Math.PI) * 0.9, -1.8, x + b * 1.6, 4.1 - Math.sin(b * Math.PI) * 0.9, -1.8); }
      pts.push(x + 1.6, 4.1, -1.8, x + 1.75, 3.2, -1.8); // brin arraché
    }
    const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    this.scene.add(new THREE.LineSegments(cg, new THREE.LineBasicMaterial({ color: 0x0a0a0c })));
    this.sparkAt = [-2 + 1.75, 25 + 1.75, 52 + 1.75]; // bouts de câbles arrachés qui crachent des étincelles
    this.sparkT = 1;
    // vie : rats, poussière dans la lumière
    this.critter('rat', 0.9, 0.06, 4);
    this.dust();
  }

  // ---------------- éléments animés
  steam(x, y, z) {
    const tex = glowTex();
    for (let k = 0; k < 3; k++) {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: 0xb8b0a8, transparent: true, depthWrite: false, opacity: 0 }));
      this.scene.add(m);
      const s = { m, t: k * 0.9 };
      this.anim.push((dt) => {
        s.t = (s.t + dt) % 2.7;
        const k2 = s.t / 2.7;
        m.position.set(x + Math.sin(s.t * 1.7) * 0.15, y + k2 * 1.4, z + k2 * 0.3);
        const sc = 0.3 + k2 * 1.1; m.scale.set(sc, sc, 1);
        m.material.opacity = Math.sin(k2 * Math.PI) * 0.22;
      });
    }
  }

  // Lanterne suspendue : pendule amorti (pas de moteur physique, un ressort suffit), poussée par les persos qui
  // passent dessous, les corps projetés et les souffles (chutes, smash). 1 mesh + 1 halo par lanterne.
  lantern(x, y, z) {
    const len = 0.3;
    this.lanternGlow ??= additive(glowTex());
    const geo = mergeGeometries([box(0.015, len, 0.015, 0, -len / 2, 0, 0x18100c), blob(0.15, 0, -len - 0.12, 0, 0xff3a2a),
      box(0.12, 0.03, 0.12, 0, -len + 0.01, 0, 0x2a1a10), box(0.1, 0.03, 0.1, 0, -len - 0.24, 0, 0x2a1a10)]);
    const pivot = new THREE.Group();
    pivot.position.set(x, y, z);
    pivot.add(new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true })));
    const halo = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), this.lanternGlow);
    halo.position.set(0, -len - 0.12, 0.03); halo.renderOrder = 5;
    pivot.add(halo);
    this.scene.add(pivot);
    const L = { x, z, a: 0, w: 0, b: 0, wb: 0 };
    (this.lanterns ??= []).push(L);
    this.anim.push((dt) => {
      // ressort amorti : période ~1,1 s, s'arrête en 3-4 s
      L.w += (-32 * L.a - 1.6 * L.w) * dt; L.a += L.w * dt;
      L.wb += (-32 * L.b - 1.6 * L.wb) * dt; L.b += L.wb * dt;
      pivot.rotation.set(L.b, 0, L.a);
    });
  }

  // Pousse les lanternes proches (souffle de chute, smash)
  poke(x, z, r, k) {
    if (!this.lanterns) return;
    for (const L of this.lanterns) {
      const d = Math.hypot(L.x - x, (L.z - z) * 1.5);
      if (d < r) { const f = (1 - d / r) * k; L.w += Math.sign(L.x - x || 1) * f * 6; L.wb += (Math.random() - 0.5) * f * 2; }
    }
  }

  // Les persos qui passent sous une lanterne la frôlent (plus fort s'ils sont projetés)
  brush(dt) {
    if (!this.lanterns || dt <= 0) return;
    const g = this.game, chars = this._chars ??= [];
    chars.length = 0; chars.push(g.hero); for (let i = 0; i < g.enemies.length; i++) chars.push(g.enemies[i]);
    for (const c of chars) {
      const vx = (c.x - (c._lx ?? c.x)) / dt;
      c._lx = c.x;
      if (Math.abs(vx) < 1) continue;
      for (const L of this.lanterns) {
        if (Math.abs(c.x - L.x) > 0.4 || Math.abs(c.z - L.z) > 0.45) continue;
        const k = c.y > 0.3 ? 2.2 : 0.5; // corps projeté : la lanterne valse
        L.w += Math.sign(vx) * Math.min(Math.abs(vx), 8) * k * dt * 12;
        L.wb += (Math.random() - 0.5) * k * dt * 4;
      }
    }
  }

  // Fuites du plafond du métro : une goutte à la fois par fuite, qui tombe dans sa flaque et éclabousse.
  // Un seul LineSegments (1 draw call) mis à jour à la main ; les éclaboussures passent par le pool de juice.
  leaks(spots) {
    const n = spots.length, pos = new Float32Array(n * 6);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const lines = new THREE.LineSegments(geo, new THREE.LineBasicMaterial({ color: 0x9adfe8, transparent: true, opacity: 0.6 }));
    lines.frustumCulled = false;
    this.scene.add(lines);
    const D = spots.map(([x, z], i) => ({ x, z, y: -1, v: 0, wait: 0.4 + i * 0.37 }));
    const _s = new THREE.Vector3();
    this.anim.push((dt) => {
      for (let i = 0; i < n; i++) {
        const d = D[i], o = i * 6;
        if (d.wait > 0) { d.wait -= dt; if (d.wait <= 0) { d.y = 4.3; d.v = 0; } pos[o + 1] = pos[o + 4] = -10; continue; }
        d.v += 9.8 * dt; d.y -= d.v * dt;
        if (d.y <= 0.02) {
          d.wait = 1.1 + Math.random() * 2.2;
          if (Math.abs(d.x - this.game.camX) < 9) this.game.juice.droplets(_s.set(d.x, 0.17, d.z), Math.random() - 0.5, 3);
          continue;
        }
        pos[o] = pos[o + 3] = d.x; pos[o + 2] = pos[o + 5] = d.z;
        pos[o + 1] = d.y; pos[o + 4] = d.y + Math.min(0.25, 0.04 + d.v * 0.025); // traînée qui s'allonge avec la vitesse
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  // Usure d'un distributeur (0,9 × 1,9 m) : un calque transparent sur la face avant et la vitre, pris dans un
  // atlas de 5 variantes (3 rue, 2 métro plus abîmées). Tous fusionnés : 1 draw call pour tous les distributeurs.
  wornFront(x, v) {
    const g = place(new THREE.PlaneGeometry(0.9, 1.9), x, 0.95, -1.428);
    const uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++) uv.setX(i, (uv.getX(i) + v) / WEAR_N);
    this.grime.push(g);
  }

  hazards(list) {
    const m = new THREE.Mesh(mergeGeometries(list.map(([x, y, z]) => quad(0.5, 0.5, x, y, z, '#ffa020', 0.9))), additive(glowTex()));
    m.renderOrder = 6;
    this.scene.add(m);
    this.anim.push(() => { m.visible = Math.floor(this.t * 1.6) % 2 === 0; });
  }

  drone() {
    const g = new THREE.Group();
    g.add(new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.08, 0.35), new THREE.MeshBasicMaterial({ color: 0x0c0c10 })));
    const red = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xff2a2a, blending: THREE.AdditiveBlending, depthWrite: false }));
    const wht = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex(), color: 0xc8f0ff, blending: THREE.AdditiveBlending, depthWrite: false }));
    red.position.x = -0.2; wht.position.x = 0.2; red.scale.setScalar(0.4); wht.scale.setScalar(0.5);
    g.add(red, wht);
    g.visible = false;
    this.scene.add(g);
    const d = { t: 6 };
    this.anim.push((dt) => {
      d.t -= dt;
      if (d.t <= 0 && !g.visible) { g.visible = true; d.dir = Math.random() < 0.5 ? 1 : -1; d.x = this.game.camX - d.dir * 9; d.y = 3.3 + Math.random() * 0.4; }
      if (!g.visible) return;
      d.x += d.dir * 2.6 * dt;
      g.position.set(d.x, d.y + Math.sin(this.t * 3) * 0.06, -0.8);
      red.visible = Math.floor(this.t * 3) % 2 === 0;
      if (Math.abs(d.x - this.game.camX) > 9.5 && d.t < -1) { g.visible = false; d.t = 14 + Math.random() * 10; }
    });
  }

  // chat ou rat qui traverse le long du mur de temps en temps
  critter(kind, size, y, every) {
    const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: critter(kind), transparent: true, depthWrite: false }));
    m.scale.set(size, size / 2, 1);
    m.visible = false;
    this.scene.add(m);
    const c = { t: every * 0.6 };
    this.anim.push((dt) => {
      c.t -= dt;
      if (c.t <= 0 && !m.visible) { m.visible = true; c.dir = Math.random() < 0.5 ? 1 : -1; c.x = this.game.camX - c.dir * 7; m.scale.x = size * c.dir; }
      if (!m.visible) return;
      c.x += c.dir * (kind === 'rat' ? 4.5 : 3.4) * dt;
      m.position.set(c.x, y + size / 4 + Math.abs(Math.sin(this.t * 14)) * 0.03, -1.55);
      if (Math.abs(c.x - this.game.camX) > 7.5 && c.t < -1) { m.visible = false; c.t = every + Math.random() * every; }
    });
  }

  // gyrophare : la façade clignote rouge / bleu quelques secondes, de temps en temps
  police() {
    const tex = glowTex();
    const mk = (hex) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(9, 4), new THREE.MeshBasicMaterial({ map: tex, color: hex, transparent: true, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: false, fog: false })); m.visible = false; m.renderOrder = 5; this.scene.add(m); return m; };
    const r = mk(0xff2030), b = mk(0x2050ff);
    const p = { t: 12, on: 0 };
    this.anim.push((dt) => {
      p.t -= dt;
      if (p.t <= 0) { p.on = 3.5; p.t = 25 + Math.random() * 15; p.x = this.game.camX + (Math.random() - 0.5) * 4; }
      if (p.on > 0) {
        p.on -= dt;
        const ph = Math.floor(this.t * 5) % 2;
        r.visible = ph === 0 && p.on > 0; b.visible = ph === 1 && p.on > 0;
        r.position.set(p.x - 1.5, 2.2, -1.95); b.position.set(p.x + 1.5, 2.2, -1.95);
      } else { r.visible = b.visible = false; }
    });
  }

  // éclaboussures de pluie au sol autour de la caméra (anneaux plats qui s'élargissent)
  splashes() {
    const ring = canvas(64, 64, (g) => { g.strokeStyle = '#fff'; g.lineWidth = 4; g.beginPath(); g.arc(32, 32, 26, 0, 7); g.stroke(); });
    const geo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const list = [];
    for (let i = 0; i < 12; i++) {
      const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: ring, color: 0x9ab8e8, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.renderOrder = 4;
      this.scene.add(m);
      list.push({ m, t: Math.random() * 0.5 });
    }
    this.anim.push((dt) => {
      for (const s of list) {
        s.t -= dt;
        if (s.t <= 0) { s.t = 0.35 + Math.random() * 0.4; s.dur = s.t; s.m.position.set(this.game.camX + (Math.random() - 0.5) * 11, 0.02, -1.4 + Math.random() * 2.7); }
        const k = 1 - s.t / s.dur, sc = 0.05 + k * 0.28;
        s.m.scale.set(sc, 1, sc * 0.6);
        s.m.material.opacity = (1 - k) * 0.5;
      }
    });
  }

  // poussière en suspension dans la lumière des néons (points qui dérivent autour de la caméra)
  dust() {
    const N = 140, pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) { pos[i * 3] = (Math.random() - 0.5) * 16; pos[i * 3 + 1] = 0.3 + Math.random() * 3.2; pos[i * 3 + 2] = -1.8 + Math.random() * 3; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const pts = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xcfe8d8, size: 0.025, transparent: true, opacity: 0.55, depthWrite: false }));
    pts.frustumCulled = false;
    this.scene.add(pts);
    this.anim.push((dt) => {
      pts.position.x = this.game.camX;
      for (let i = 0; i < N; i++) {
        pos[i * 3] += Math.sin(this.t * 0.3 + i) * 0.05 * dt;
        pos[i * 3 + 1] += (Math.sin(this.t * 0.5 + i * 1.7) * 0.04 - 0.02) * dt;
        if (pos[i * 3 + 1] < 0.2) pos[i * 3 + 1] = 3.5;
      }
      geo.attributes.position.needsUpdate = true;
    });
  }

  update(dt) {
    this.t += dt;
    this.brush(dt);
    for (const f of this.anim) f(dt);
    // métro : écrans morts qui grésillent, câbles arrachés qui crachent des étincelles près de la caméra
    if (this.deadScreens) this.deadScreens.visible = Math.random() > 0.08;
    if (this.sparkAt && (this.sparkT -= dt) <= 0) {
      this.sparkT = 1.5 + Math.random() * 3;
      const x = this.sparkAt.find((sx) => Math.abs(sx - this.game.camX) < 7);
      if (x !== undefined) this.game.juice.sparks(V.set(x, 3.2, -1.8), Math.random() < 0.5 ? 1 : -1, 10, 0.4, [1, 0.85, 0.45]);
    }
  }
}
