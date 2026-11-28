import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { toonGradient, toonMesh } from './toon.js';
import { canvas, glowTex, additive, withColor, rain, wearLayer } from './decor.js';
import { sfx } from './audio.js';

// Stage 2 : quai de métro désaffecté. Mêmes feintes que la rue : un mur peint dans une texture canvas,
// halos et flaques de lumière en quads additifs fusionnés, gouttes du plafond dans le shader de pluie.
// Piliers en vrai relief (fusionnés, 1 mesh). Une rame fantôme traverse la voie à chaque fin de zone.
const W = 30, H = 4.6;
const rnd = (() => { let s = 11; return () => ((s = (s * 16807) % 2147483647) / 2147483647); })();
const pick = (a) => a[Math.floor(rnd() * a.length)];
const toon = (o) => new THREE.MeshToonMaterial({ gradientMap: toonGradient(), ...o });
const FIX = [-13.5, -10.5, -7.5, -4.5, -1.5, 1.5, 4.5, 7.5, 10.5, 13.5]; // néons, entre les piliers
const DEAD = [-7.5, 10.5], FLICK = [-1.5, 13.5]; // néons morts / qui clignotent
const PILLARS = [-12, -6, 0, 6, 12];

// Mur carrelé : carreaux crème salis, bande de ligne, soubassement crasseux, panneaux de station, affiches, tags
function wallTexture(wear = 0) {
  return canvas(2048, 320, (g, w, h) => {
    const ppm = w / W, py = (m) => h - m * (h / H); // mètres depuis le sol -> pixels
    g.fillStyle = '#8f8a7c'; g.fillRect(0, 0, w, h);
    g.strokeStyle = '#6a665b'; g.lineWidth = 1;
    for (let y = 0; y < h; y += 10) { g.beginPath(); g.moveTo(0, y + 0.5); g.lineTo(w, y + 0.5); g.stroke(); }
    for (let y = 0, r = 0; y < h; y += 10, r++) for (let x = (r % 2) * 10; x < w; x += 20) { g.beginPath(); g.moveTo(x + 0.5, y); g.lineTo(x + 0.5, y + 10); g.stroke(); }
    // bande de couleur de la ligne
    g.fillStyle = '#1f5f5e'; g.fillRect(0, py(1.55), w, py(1.3) - py(1.55));
    g.fillStyle = '#2b7a78'; g.fillRect(0, py(1.55), w, 3);
    // soubassement et crasse
    const gr = g.createLinearGradient(0, py(0.9), 0, h);
    gr.addColorStop(0, 'rgba(30,24,18,0)'); gr.addColorStop(1, 'rgba(25,20,15,.85)');
    g.fillStyle = gr; g.fillRect(0, py(0.9), w, h - py(0.9));
    for (let i = 0; i < 260; i++) { // coulures d'eau
      const x = rnd() * w, y0 = rnd() * h * 0.4, len = 30 + rnd() * 180;
      g.fillStyle = `rgba(20,22,18,${0.08 + rnd() * 0.2})`; g.fillRect(x, y0, 1 + rnd() * 3, len);
    }
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(35,30,20,${rnd() * 0.25})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 30, 4 + rnd() * 18, 0, 0, 7); g.fill(); }
    // panneaux de station (2 par tuile)
    for (const xm of [-7.5, 7.5]) {
      const x = (xm + W / 2 - 1.2) * ppm, y = py(2.55), pw = 2.4 * ppm, ph = py(1.95) - py(2.55);
      g.fillStyle = '#16233d'; g.fillRect(x, y, pw, ph);
      g.strokeStyle = '#d8dde6'; g.lineWidth = 3; g.strokeRect(x + 4, y + 4, pw - 8, ph - 8);
      g.fillStyle = '#eef2f8'; g.font = 'bold 26px "Noto Sans JP", "Hiragino Sans", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText('旧新宿', x + pw / 2, y + ph * 0.4);
      g.font = 'bold 11px sans-serif'; g.fillText('KYŪ-SHINJUKU', x + pw / 2, y + ph * 0.78);
      g.fillStyle = 'rgba(10,10,10,.35)'; g.fillRect(x + pw * 0.6, y, pw * 0.4, ph * 0.5); // salissure
    }
    // affiches déchirées
    for (let i = 0; i < 9; i++) {
      const x = rnd() * (w - 60), y = py(1.95 + rnd() * 0.3), pw = 0.7 * ppm, ph = py(0.85) - y;
      g.fillStyle = pick(['#6a3b45', '#3d4a6a', '#6a5a33', '#2f5a52']); g.globalAlpha = 0.75;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + pw, y + rnd() * 10); g.lineTo(x + pw - rnd() * 14, y + ph); g.lineTo(x, y + ph - rnd() * 20); g.fill();
      g.fillStyle = 'rgba(230,220,200,.5)'; g.font = 'bold 16px sans-serif'; g.fillText(pick(['鬼', '夜', 'NO EXIT', '危']), x + pw / 2, y + ph * 0.4);
      g.globalAlpha = 1;
    }
    // tags
    g.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      const x = rnd() * w, y = py(0.5 + rnd() * 1.1);
      g.strokeStyle = pick(['#ff3d8a', '#5affc8', '#ffd23a', '#9a6aff']); g.globalAlpha = 0.55; g.lineWidth = 3 + rnd() * 4;
      g.beginPath(); g.moveTo(x, y);
      for (let k = 0; k < 4; k++) g.quadraticCurveTo(x + (k + 0.5) * 22, y - 20 + rnd() * 40, x + (k + 1) * 22, y - 8 + rnd() * 16);
      g.stroke(); g.globalAlpha = 1;
    }
    // jonction du plafond : tuyaux et câbles
    g.fillStyle = '#17171b'; g.fillRect(0, 0, w, py(4.25));
    g.strokeStyle = '#26262c'; g.lineWidth = 6;
    for (const y of [py(4.4), py(4.33)]) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    // carreaux tombés (béton nu) et usure
    for (let i = 0; i < 60 * wear; i++) {
      const x = Math.floor(rnd() * w / 20) * 20, y = Math.floor((py(3.9) + rnd() * (py(0.7) - py(3.9))) / 10) * 10;
      g.fillStyle = `rgb(${52 + rnd() * 14},${50 + rnd() * 12},${46 + rnd() * 10})`;
      g.fillRect(x, y, 20 * (1 + Math.floor(rnd() * 3)), 10 * (1 + Math.floor(rnd() * 2)));
    }
    wearLayer(g, w, h, wear);
  });
}

function floorTexture() {
  const t = canvas(128, 128, (g, w, h) => {
    g.fillStyle = '#3a3a3e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(${rnd() < 0.5 ? '0,0,0' : '120,120,130'},${rnd() * 0.12})`; g.fillRect(rnd() * w, rnd() * h, 2, 2); }
    for (let i = 0; i < 10; i++) { g.fillStyle = `rgba(80,120,120,${rnd() * 0.15})`; g.beginPath(); g.ellipse(rnd() * w, rnd() * h, 6 + rnd() * 16, 3 + rnd() * 6, 0, 0, 7); g.fill(); }
    g.strokeStyle = '#2a2a2e'; g.lineWidth = 2; g.strokeRect(0, 0, w, h);
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(30, 3.4);
  return t;
}

function trackTexture() {
  const t = canvas(256, 256, (g, w, h) => {
    g.fillStyle = '#18181b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${90 + rnd() * 60},${90 + rnd() * 50},${80 + rnd() * 40},${rnd() * 0.35})`; g.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 3, 2 + rnd() * 3); }
    for (let x = 6; x < w; x += 64) { g.fillStyle = '#2a211b'; g.fillRect(x, h * 0.18, 26, h * 0.62); } // traverses
    for (const y of [0.32, 0.62]) { g.fillStyle = '#5d626b'; g.fillRect(0, h * y, w, 7); g.fillStyle = '#a7adb8'; g.fillRect(0, h * y, w, 2); } // rails
  });
  t.wrapS = THREE.RepeatWrapping; t.repeat.set(W / 4, 1);
  return t;
}

function windowsTexture() {
  const t = canvas(256, 64, (g, w, h) => {
    g.fillStyle = '#0d0e12'; g.fillRect(0, 0, w, h);
    for (let x = 8; x < w; x += 64) {
      const lit = g.createLinearGradient(0, 8, 0, h - 8);
      lit.addColorStop(0, '#fff6d8'); lit.addColorStop(1, '#c9b98a');
      g.fillStyle = lit; g.fillRect(x, 10, 48, h - 22);
    }
  });
  t.wrapS = THREE.RepeatWrapping; t.repeat.set(10, 1);
  return t;
}

export class Metro {
  constructor(scene, tile) {
    scene.background = new THREE.Color(0x050607);
    scene.fog = new THREE.Fog(0x080b0b, 8, 28);
    scene.add(new THREE.HemisphereLight(0x7a9a90, 0x0a0a0c, 0.95));
    const key = new THREE.DirectionalLight(0xc8ffe8, 1.35); key.position.set(2, 9, 5);
    const red = new THREE.DirectionalLight(0xff3a30, 0.55); red.position.set(-4, 2, -5); // éclairage de secours
    scene.add(key, red);

    const M = new THREE.Matrix4();
    // mur
    this.variants = [wallTexture(0), wallTexture(1), wallTexture(2)];
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(W, H), toon({ map: this.variants[0] }));
    wall.name = 'facade';
    wall.position.set(0, H / 2, -2.0);
    // quai, bande d'éveil, bord du quai, fosse avec la voie
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, 3.4).rotateX(-Math.PI / 2), toon({ map: floorTexture() }));
    floor.position.set(0, 0, -0.35);
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(W, 0.24).rotateX(-Math.PI / 2), toon({ color: 0xb8952a }));
    strip.position.set(0, 0.004, 1.2);
    const edge = new THREE.Mesh(mergeGeometries([
      new THREE.PlaneGeometry(W, 1.1).applyMatrix4(M.makeTranslation(0, -0.55, 1.42)),
      new THREE.BoxGeometry(W, 0.06, 0.14).applyMatrix4(M.makeTranslation(0, 0, 1.38)),
    ]), toon({ color: 0x2c2c31 }));
    const track = new THREE.Mesh(new THREE.PlaneGeometry(W, 5).rotateX(-Math.PI / 2), toon({ map: trackTexture() }));
    track.position.set(0, -1.1, 3.9);
    // piliers (relief réel, fusionnés)
    const pillars = toonMesh(mergeGeometries(PILLARS.map((x) => new THREE.BoxGeometry(0.55, H, 0.45).applyMatrix4(M.makeTranslation(x, H / 2, -1.72)))), toon({ color: 0x55575c }), tile);
    tile.add(wall, floor, strip, edge, track);
    void pillars;

    // néons : allumés, morts, et deux qui clignotent (mesh à part)
    const tube = (x) => new THREE.BoxGeometry(1.3, 0.07, 0.12).applyMatrix4(M.makeTranslation(x, 3.35, -1.88));
    const lit = FIX.filter((x) => !DEAD.includes(x) && !FLICK.includes(x));
    tile.add(new THREE.Mesh(mergeGeometries(lit.map(tube)), new THREE.MeshBasicMaterial({ color: 0xe6fff2 })));
    tile.add(new THREE.Mesh(mergeGeometries(DEAD.map(tube)), new THREE.MeshBasicMaterial({ color: 0x3a3f3d })));
    this.flickMat = new THREE.MeshBasicMaterial({ color: 0xe6fff2 });
    tile.add(new THREE.Mesh(mergeGeometries(FLICK.map(tube)), this.flickMat));

    const flat = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
    const glow = (list, k) => {
      const geos = [];
      for (const x of list) {
        geos.push(withColor(new THREE.PlaneGeometry(2.8, 1.3), '#9fffe0', 0.33 * k, new THREE.Matrix4().makeTranslation(x, 3.3, -1.86)));
        geos.push(withColor(new THREE.PlaneGeometry(3.2, 2.4), '#86ffd0', 0.2 * k, new THREE.Matrix4().makeTranslation(x, 0.015, -0.5).multiply(flat)));
      }
      return geos;
    };
    // lampes de secours rouges près des panneaux
    const reds = [-9.6, 5.4].flatMap((x) => [
      withColor(new THREE.PlaneGeometry(0.9, 0.9), '#ff2a20', 0.55, new THREE.Matrix4().makeTranslation(x, 2.75, -1.86)),
      withColor(new THREE.PlaneGeometry(2.2, 1.6), '#ff2a20', 0.12, new THREE.Matrix4().makeTranslation(x, 0.016, -0.9).multiply(flat)),
    ]);
    const tex = glowTex();
    const glowMesh = new THREE.Mesh(mergeGeometries([...glow(lit, 1), ...reds]), additive(tex));
    glowMesh.renderOrder = 5;
    this.flickGlow = new THREE.Mesh(mergeGeometries(glow(FLICK, 1)), additive(tex));
    this.flickGlow.renderOrder = 5;
    tile.add(glowMesh, this.flickGlow);
    tile.add(new THREE.Mesh(mergeGeometries([-9.6, 5.4].map((x) => new THREE.BoxGeometry(0.16, 0.1, 0.06).applyMatrix4(M.makeTranslation(x, 2.75, -1.95)))), new THREE.MeshBasicMaterial({ color: 0xff3a2a })));

    // gouttes du plafond (shader de la pluie, rares et courtes)
    this.rainU = rain(scene, { n: 110, speed: 6, spread: 2, len: 0.14, color: '0.55, 0.78, 0.85, 0.35' });
    this.flickT = 0;
    this.flickOn = true;

    // rame fantôme : caisse sombre, fenêtres éclairées, phare ; hors tuile (se déplace seule)
    const train = new THREE.Group();
    toonMesh(new THREE.BoxGeometry(34, 3.5, 2.3), toon({ color: 0x24272d }), train).position.y = 0.65; // rail à -1,1 m, toit à 2,4 m
    const win = new THREE.Mesh(new THREE.PlaneGeometry(34, 0.75), new THREE.MeshBasicMaterial({ map: windowsTexture(), transparent: true, opacity: 0.9, fog: false }));
    win.position.set(0, 1.35, 1.16);
    const band = new THREE.Mesh(new THREE.PlaneGeometry(34, 0.12), new THREE.MeshBasicMaterial({ color: 0x8a1a1a }));
    band.position.set(0, 0.7, 1.16);
    const head = new THREE.Mesh(new THREE.PlaneGeometry(5, 3), additive(tex));
    withColor(head.geometry, '#fff2c8', 0.9, new THREE.Matrix4());
    head.position.set(17.5, 0.9, 1.2);
    train.add(win, band, head);
    train.position.set(0, 0, 2.8);
    train.visible = false;
    scene.add(train);
    this.train = train;
    this.trainWin = win.material;
  }

  // Une rame traverse le champ (fin de zone) : grondement, secousse, fenêtres qui papillotent
  pass(camX, juice) {
    this.trainX = camX - 40;
    this.trainCam = camX;
    this.train.visible = true;
    this.juice = juice;
    sfx.train();
  }

  update(t, camX, dt) {
    this.rainU.uTime.value = t;
    this.rainU.uCamX.value = camX;
    // néons défaillants : allumé longtemps, éteint par à-coups
    if ((this.flickT -= dt) <= 0) {
      this.flickOn = !this.flickOn;
      this.flickT = this.flickOn ? 0.2 + Math.random() * 2.2 : 0.03 + Math.random() * 0.12;
      this.flickMat.color.setHex(this.flickOn ? 0xe6fff2 : 0x3a3f3d);
      this.flickGlow.visible = this.flickOn;
    }
    if (this.train.visible) {
      this.trainX += 55 * dt;
      this.train.position.x = this.trainX;
      this.trainWin.opacity = 0.65 + Math.random() * 0.35;
      if (Math.abs(this.trainX - this.trainCam) < 20) this.juice?.shake(0.06);
      if (this.trainX > this.trainCam + 40) this.train.visible = false;
    }
  }
}
