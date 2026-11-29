import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { toonGradient, toonMesh } from './toon.js';
import { canvas, glowTex, additive, withColor } from './decor.js';

// Stage 3 : parc en automne, fin d'après-midi, vent. Mêmes feintes que la rue et le métro :
//  - fond (ciel, ligne d'immeubles, cimes lointaines, haie et grille) peint dans une texture canvas, 3 variantes ;
//  - arbres en vrai relief (troncs + houppiers fusionnés), houppiers balancés par le vent dans le vertex shader ;
//  - halos des lampadaires en quads additifs fusionnés.
// Le vent (this.wind) est lu par les feuilles (leaves.js) et le balancement des arbres.
const W = 30, H = 6.4;
const TREES = [-12.5, -5, 2.5, 10]; // un arbre tous les 7,5 m, contre la haie
const LAMPS = [-8.75, 6.25];
const rndF = (seed) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };
const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: toonGradient(), ...o });

// Fond : ciel du soir, immeubles en silhouette avec quelques fenêtres, cimes rousses, haie taillée, grille en fer
function backdrop(v) {
  const r = rndF(5 + v * 13);
  return canvas(2048, 448, (g, w, h) => {
    const ppm = w / W, py = (m) => h - m * (h / H);
    let gr = g.createLinearGradient(0, 0, 0, py(1.6));
    gr.addColorStop(0, '#3a2a5a'); gr.addColorStop(0.45, '#c8603a'); gr.addColorStop(0.8, '#f2a050'); gr.addColorStop(1, '#f6c27a');
    g.fillStyle = gr; g.fillRect(0, 0, w, h);
    // nuages étirés
    for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(255,${150 + r() * 60},${110 + r() * 50},${0.12 + r() * 0.15})`; g.beginPath(); g.ellipse(r() * w, py(4.6 + r() * 1.6), 80 + r() * 200, 6 + r() * 10, 0, 0, 7); g.fill(); }
    // immeubles lointains
    for (let x = 0; x < w;) {
      const bw = 30 + r() * 90, bh = py(2.4 + r() * 2.8);
      g.fillStyle = `rgb(${50 + r() * 20},${36 + r() * 14},${62 + r() * 20})`; g.fillRect(x, bh, bw, h - bh);
      for (let wy = bh + 8; wy < py(2); wy += 10) for (let wx = x + 5; wx < x + bw - 6; wx += 9) if (r() < 0.18) { g.fillStyle = r() < 0.7 ? '#ffd890' : '#9fe8ff'; g.fillRect(wx, wy, 4, 5); }
      x += bw + r() * 12;
    }
    // cimes d'arbres lointains (rousses, assombries par la distance)
    for (let i = 0; i < 70; i++) {
      const cx = r() * w, cy = py(1.9 + r() * 0.9), rr = 28 + r() * 46;
      g.fillStyle = ['#7a3a22', '#8e4a1e', '#6a2c22', '#9a6a26'][(r() * 4) | 0];
      g.beginPath(); g.ellipse(cx, cy, rr, rr * 0.7, 0, 0, 7); g.fill();
    }
    // haie taillée
    gr = g.createLinearGradient(0, py(1.3), 0, h);
    gr.addColorStop(0, '#3d5a2a'); gr.addColorStop(1, '#1e2e16');
    g.fillStyle = gr; g.fillRect(0, py(1.3), w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(90,120,50,.5)' : 'rgba(20,30,14,.5)'; g.fillRect(r() * w, py(1.3) + r() * (h - py(1.3)), 3, 3); }
    // feuilles mortes prises dans la haie
    for (let i = 0; i < 160; i++) { g.fillStyle = ['#d0502a', '#e8902a', '#b8381e'][(r() * 3) | 0]; g.fillRect(r() * w, py(1.3) + r() * (h - py(1.3)), 3, 2); }
    // grille en fer forgé devant la haie
    g.strokeStyle = '#141018'; g.lineWidth = 3;
    g.beginPath(); g.moveTo(0, py(1.05)); g.lineTo(w, py(1.05)); g.moveTo(0, py(0.25)); g.lineTo(w, py(0.25)); g.stroke();
    g.lineWidth = 2.5;
    for (let x = 4; x < w; x += 11) { g.beginPath(); g.moveTo(x, h); g.lineTo(x, py(1.15)); g.stroke(); g.fillStyle = '#141018'; g.beginPath(); g.moveTo(x - 4, py(1.12)); g.lineTo(x, py(1.25)); g.lineTo(x + 4, py(1.12)); g.fill(); }
    // variantes : un panneau du parc, un kiosque, des affiches municipales
    if (v === 0) { g.fillStyle = '#2a3a2a'; g.fillRect(ppm * 4, py(1.6), ppm * 2.4, py(0.9) - py(1.6)); g.fillStyle = '#e8dcc0'; g.font = 'bold 26px sans-serif'; g.fillText('新宿御苑', ppm * 4.25, py(1.18)); g.font = '13px sans-serif'; g.fillText('SHINJUKU GYOEN', ppm * 4.3, py(0.98)); }
    if (v === 1) { g.fillStyle = '#5a2a20'; g.beginPath(); g.moveTo(ppm * 17, py(2.6)); g.lineTo(ppm * 19.5, py(3.3)); g.lineTo(ppm * 22, py(2.6)); g.fill(); g.fillStyle = '#3a2418'; g.fillRect(ppm * 17.4, py(2.6), ppm * 4.2, py(1.3) - py(2.6)); g.fillStyle = '#ffcf80'; g.fillRect(ppm * 18.2, py(2.3), ppm * 2.6, 10); }
    if (v === 2) for (let i = 0; i < 3; i++) { g.fillStyle = ['#e8e0c8', '#c84a3a', '#3a6a9a'][i]; g.fillRect(ppm * (9 + i * 0.9), py(1.0), ppm * 0.7, py(0.4) - py(1.0)); }
  });
}

function pathTexture() {
  const t = canvas(256, 128, (g, w, h) => {
    g.fillStyle = '#8a7258'; g.fillRect(0, 0, w, h);
    const r = rndF(9);
    for (let i = 0; i < 1400; i++) { const k = r(); g.fillStyle = k < 0.5 ? 'rgba(60,46,34,.5)' : k < 0.85 ? 'rgba(170,148,118,.5)' : 'rgba(210,190,160,.6)'; g.fillRect(r() * w, r() * h, 2, 2); }
    // feuilles écrasées, flaques sèches
    for (let i = 0; i < 40; i++) { g.fillStyle = ['rgba(180,70,30,.55)', 'rgba(210,130,40,.5)', 'rgba(110,50,30,.55)'][(r() * 3) | 0]; g.beginPath(); g.ellipse(r() * w, r() * h, 3 + r() * 3, 2 + r() * 2, r() * 3, 0, 7); g.fill(); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(12, 1.4);
  return t;
}

function grassTexture() {
  const t = canvas(128, 128, (g, w, h) => {
    g.fillStyle = '#4a5a2a'; g.fillRect(0, 0, w, h);
    const r = rndF(21);
    for (let i = 0; i < 900; i++) { g.fillStyle = r() < 0.5 ? 'rgba(110,130,50,.55)' : 'rgba(40,50,22,.55)'; g.fillRect(r() * w, r() * h, 1, 3); }
    for (let i = 0; i < 60; i++) { g.fillStyle = ['#c04a24', '#e08a2a', '#a8301c', '#d8b040'][(r() * 4) | 0]; g.fillRect(r() * w, r() * h, 3, 2); }
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(20, 2);
  return t;
}

export class Park {
  constructor(scene, tile) {
    scene.background = new THREE.Color(0x2a1e3a);
    scene.fog = new THREE.Fog(0x8a5a5a, 12, 36);
    // soleil bas et chaud de côté, ciel violet-orangé
    scene.add(new THREE.HemisphereLight(0xffb070, 0x2a2440, 0.95));
    const sun = new THREE.DirectionalLight(0xffa860, 1.6); sun.position.set(-8, 4, 5);
    const sky = new THREE.DirectionalLight(0x8a7ad8, 0.5); sky.position.set(4, 6, -4);
    scene.add(sun, sky);

    const M = new THREE.Matrix4();
    this.variants = [backdrop(0), backdrop(1), backdrop(2)];
    const back = new THREE.Mesh(new THREE.PlaneGeometry(W, H), toon({ map: this.variants[0] }));
    back.name = 'facade';
    back.position.set(0, H / 2, -2.0);
    const path = new THREE.Mesh(new THREE.PlaneGeometry(W, 2.9).rotateX(-Math.PI / 2), toon({ map: pathTexture() }));
    path.position.set(0, 0, -0.2);
    const grass = toon({ map: grassTexture() });
    const front = new THREE.Mesh(new THREE.PlaneGeometry(W, 4).rotateX(-Math.PI / 2), grass);
    front.position.set(0, -0.01, 3.2);
    const backGrass = new THREE.Mesh(new THREE.PlaneGeometry(W, 0.5).rotateX(-Math.PI / 2), grass);
    backGrass.position.set(0, 0.002, -1.8);
    // bordures du chemin
    const curbs = new THREE.Mesh(mergeGeometries([
      new THREE.BoxGeometry(W, 0.06, 0.08).applyMatrix4(M.makeTranslation(0, 0.03, 1.25)),
      new THREE.BoxGeometry(W, 0.06, 0.08).applyMatrix4(M.makeTranslation(0, 0.03, -1.62)),
    ]), toon({ color: 0x6a645a }));
    tile.add(back, path, front, backGrass, curbs);

    // arbres : troncs et branches maîtresses, houppiers en grappes de boules aplaties
    const r = rndF(31);
    const trunks = [], crowns = [];
    const leafCols = [0xb8381c, 0xd06a22, 0xc89028, 0x8a2618, 0xe05a1e, 0x6a2a18, 0xa04a1a];
    for (const x of TREES) {
      trunks.push(new THREE.CylinderGeometry(0.13, 0.2, 3.1, 8).applyMatrix4(M.makeTranslation(x, 1.55, -1.85)));
      for (const s of [-1, 1]) trunks.push(new THREE.CylinderGeometry(0.05, 0.08, 1.2, 6).applyMatrix4(new THREE.Matrix4().makeTranslation(x + s * 0.35, 2.9, -1.85).multiply(new THREE.Matrix4().makeRotationZ(-s * 0.7))));
      for (let i = 0; i < 8; i++) {
        const rr = 0.45 + r() * 0.45;
        const geo = new THREE.IcosahedronGeometry(rr, 1).scale(1, 0.75, 0.8).translate(x + (r() - 0.5) * 2.6, 3.2 + r() * 1.3, -1.9 + (r() - 0.5) * 0.5);
        crowns.push(withColor(geo, leafCols[(r() * leafCols.length) | 0], 1, new THREE.Matrix4()));
      }
    }
    toonMesh(mergeGeometries(trunks), toon({ color: 0x3a2a22 }), tile);
    // balancement des houppiers : déplacement en x proportionnel à la hauteur, piloté par le vent (uniforms partagés)
    this.windU = { uTime: { value: 0 }, uWind: { value: 0.5 } };
    const crownMat = toon({ vertexColors: true });
    crownMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.windU);
      sh.vertexShader = 'uniform float uTime; uniform float uWind;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
        float hk = max(0.0, position.y - 2.4);
        transformed.x += hk * (0.05 * uWind + 0.04 * sin(uTime * 1.7 + position.x * 0.9) * (0.4 + uWind));
        transformed.z += hk * 0.025 * sin(uTime * 2.3 + position.x * 1.3) * uWind;`);
    };
    tile.add(new THREE.Mesh(mergeGeometries(crowns), crownMat)); // sans contour : il ne suivrait pas le balancement

    // lampadaires de parc (fonte verte, globe chaud)
    const poles = [], globes = [], glows = [];
    const flat = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
    for (const x of LAMPS) {
      poles.push(new THREE.CylinderGeometry(0.06, 0.09, 3.2, 8).applyMatrix4(M.makeTranslation(x, 1.6, -1.7)), new THREE.CylinderGeometry(0.16, 0.12, 0.12, 8).applyMatrix4(M.makeTranslation(x, 3.2, -1.7)));
      globes.push(new THREE.SphereGeometry(0.2, 10, 8).applyMatrix4(M.makeTranslation(x, 3.42, -1.7)));
      glows.push(withColor(new THREE.PlaneGeometry(1.8, 1.8), '#ffcf80', 0.45, new THREE.Matrix4().makeTranslation(x, 3.42, -1.6)));
      glows.push(withColor(new THREE.PlaneGeometry(3.4, 2.2), '#ffb860', 0.16, new THREE.Matrix4().makeTranslation(x, 0.016, -0.8).multiply(flat)));
    }
    toonMesh(mergeGeometries(poles), toon({ color: 0x1e2e26 }), tile);
    tile.add(new THREE.Mesh(mergeGeometries(globes), new THREE.MeshBasicMaterial({ color: 0xffe0a8 })));
    const glowMesh = new THREE.Mesh(mergeGeometries(glows), additive(glowTex()));
    glowMesh.renderOrder = 5;
    tile.add(glowMesh);

    // vent : brise de fond + rafales lissées (lu par leaves.js et le shader des arbres)
    this.wind = 0.5;
    this.windT = 0;
    this.gust = 0;
    this.gustTarget = 0;
  }

  update(t, camX, dt) {
    // une rafale toutes les 4 à 9 s, qui monte et retombe doucement
    if ((this.windT -= dt) <= 0) { this.windT = 4 + Math.random() * 5; this.gustTarget = 1.6 + Math.random() * 1.6; }
    if (this.gustTarget > 0 && this.gust >= this.gustTarget - 0.05) this.gustTarget = 0;
    this.gust += (this.gustTarget - this.gust) * (1 - Math.exp(-(this.gustTarget ? 1.4 : 0.7) * dt));
    this.wind = 0.45 + 0.15 * Math.sin(t * 0.4) + this.gust;
    this.windU.uTime.value = t;
    this.windU.uWind.value = this.wind;
  }
}
