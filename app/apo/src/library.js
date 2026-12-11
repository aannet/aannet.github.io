// Bibliothèque des textures et modèles 3D, ouverte depuis l'accueil (bouton « Bibliothèque »).
// Bundle à part (library.js, second point d'entrée de tools/build.mjs), chargé au clic par main.js : rien au démarrage du jeu.
// Inventaire : fichiers de assets/ listés au build (module virtuel apo:inventory, tools/inventory.mjs).
// Marqueur « utilisé » : chaque niveau de LEVELS est rejoué à blanc avec le vrai chargeur (levelContext + placeDecor),
// couverts, herbe, props, script (personnages) et peinture du terrain ; rien n'est listé en dur.
// Rendu : un renderer et un canvas à elle, vignettes 3D rendues une par une, tout est libéré en sortant.
import * as THREE from 'three';
import { ENEMY_TYPES } from './types.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import INV from 'apo:inventory';
import { LEVELS } from './levels/index.js';
import { Builder, KIT } from './kit.js';
import { levelContext, placeDecor, grassPatches } from './levelkit.js';
import { COVERS } from './covers.js';
import { TILE, coverAtlas } from './coverTex.js';
import { PHOTO } from './photo.js';
import { concreteTex, brickTex, plasterTex, metalTex, roofTex, MAT } from './proctex.js';
import { PROPS, loadProps, disposeProps } from './props.js';
import { FIR, loadFir } from './fir.js';
import { PSXKit } from './psxkit.js';
import { loadAssets, makeCharacter } from './assets.js';

const INVP = new Map(INV.props.map((p) => [p.id, p]));
const inc = (m, k, n = 1) => m.set(k, (m.get(k) || 0) + n);

// ------------------------------------------------------------------ Usage par niveau (rejeu à blanc du chargeur)
// canaux peints par une fonction de peinture du terrain (R, G, B) : nombre de pixels allumés à 1 px/m
function channels(fn, T) {
  if (!fn) return [0, 0, 0];
  const W = Math.ceil(T.x1 - T.x0), D = Math.ceil(T.z1 - T.z0), c = document.createElement('canvas'); c.width = W; c.height = D;
  const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#000'; x.fillRect(0, 0, W, D);
  fn(x, { x: (v) => v - T.x0, z: (v) => v - T.z0, s: (m) => m });
  const px = x.getImageData(0, 0, W, D).data, r = [0, 0, 0];
  for (let i = 0; i < px.length; i += 4) for (let k = 0; k < 3; k++) if (px[i + k] > 24) r[k]++;
  return r;
}

function traceLevel(def) {
  const U = { mats: new Set(), psx: new Map(), kit: new Map(), kitProc: new Map(), props: new Map(), firs: 0, firV: new Map(), bushes: new Map(), tiles: new Map(), chars: new Map() };
  const T = def.terrain, ground = (x, z) => T.ground(x, z);
  const terrain = { groundAt: ground, heightAt: (x, z) => ground(x, z) + (T.sidewalk?.(x, z) ? T.curb : 0) };
  const run = (fir, onKit, rec) => { // b : Builder qui ne garde que les numéros de matière ; psx : ne garde que les noms
    const b = new Builder();
    b.push = (g, color, { lit = false, mat = 0 } = {}) => { if (rec && !lit) U.mats.add(mat); g.dispose(); return g; };
    const psx = {
      place: (name) => { if (rec) inc(U.psx, name); return null; },
      carStatic: (root, name, x, y, z, { rotY = 0 } = {}) => { if (rec) inc(U.psx, name); return [x, 0.6, z, 2.2, 0.6, 1, rotY]; },
    };
    const ctx = levelContext(def, { b, root: new THREE.Group(), terrain, psx, fir, onKit });
    placeDecor(def, ctx);
    for (const d of Object.values(def.doors || {})) { const k = d.kit || 'slidingGate'; KIT[k].make(b, d.x, d.y, d.z, d); onKit(k); }
    return { b, ctx };
  };
  const { b, ctx } = run(true, (k) => inc(U.kit, k), true);
  run(false, (k) => inc(U.kitProc, k), false); // rendu procédural (?assets=proc) : arbres et buissons du kit
  U.firs = ctx.firs.length; for (const t of ctx.firs) inc(U.firV, t.v);
  for (const t of ctx.bushes) inc(U.bushes, t.v);
  const grass = def.grass ? grassPatches(def.grass, def.nav, b.colliders) : [];
  for (const d of [...(def.scenery || []), ...grass]) inc(U.props, d.p + ':' + ((d.v ?? 0) % (INVP.get(d.p)?.variants.length || 1)));
  // couverts : construction rejouée avec des blocs comptés (tuile d'atlas) et des voitures PSX nommées
  const dest = { psx: { carPieces: (name) => { inc(U.psx, name); return { pieces: [], whole: () => new THREE.Group() }; } }, root: new THREE.Group() };
  for (const c of def.covers || []) {
    const C = COVERS[c.type]; if (!C) continue; let n = 0;
    C.build({ add: () => n++, jit: (col) => col, spec: c, dest, cover: {}, baseY: 0, quat: new THREE.Quaternion(), toWorld: (x, z) => [x, z], register: () => {}, hp: C.hp });
    if (n) inc(U.tiles, C.tile, n);
  }
  // tuile neutre aussi portée par les tôles arrachées des voitures froissées par une explosion (destruction.js, _panel)
  const cars = (def.covers || []).filter((c) => c.type === 'car').length + (def.wrecks || []).length;
  if (cars && (def.barrels || []).length) inc(U.tiles, TILE.plain, cars);
  // personnages : héros, puis les apparitions du script ([kind, x, z, femme])
  inc(U.chars, 'male:hero');
  const model = (kind) => ENEMY_TYPES[kind]?.model || 'zombie';
  for (const e of def.script || []) for (const a of e.do || []) for (const [kind, , , f] of a.spawn || []) inc(U.chars, (model(kind) === 'zombie' && f ? 'female:' : 'male:') + model(kind));
  if (def.horde !== false) for (const [k, T] of Object.entries(ENEMY_TYPES)) if (T.horde) { inc(U.chars, 'male:' + T.model); inc(U.chars, 'female:' + T.model); } // Coureurs appelés par la horde (homme ou femme)
  U.mat = channels(T.paintMaterials, T); U.grow = channels(T.paintGrowth, T);
  return U;
}

// où chaque texture est échantillonnée en rendu photo (miroir de terrain.js et de decorMaterial dans proctex.js)
const PHOTO_USE = {
  asphalt: (U) => U.mat[0] > 0,
  grass: (U, def) => U.mat[2] > 0 || !!def.grass,
  concrete: (U) => U.mat[1] > 0 || U.mats.has(MAT.generic) || U.mats.has(MAT.concrete),
  slabs: (U, def) => (def.terrain.sidewalks || []).length > 0,
  leaves: (U) => U.grow[0] > 0, mud: (U) => U.grow[1] > 0,
  brick: (U) => U.mats.has(MAT.brick), plaster: (U) => U.mats.has(MAT.plaster), rust: (U) => U.mats.has(MAT.metal), stone: (U) => U.mats.has(MAT.stone),
};
// textures procédurales du décor : en rendu photo, béton et brique sont remplacés ; enduit et tôle modulent la photo ; toits
const PROC = [
  ['roof', 'Toit (gravier, bitume)', roofTex, (U) => [MAT.brick, MAT.plaster, MAT.roof].some((m) => U.mats.has(m))],
  ['plaster', 'Enduit (taches, fissures)', plasterTex, (U) => U.mats.has(MAT.plaster)],
  ['metal', 'Tôle ondulée', metalTex, (U) => U.mats.has(MAT.metal)],
  ['concrete', 'Béton procédural', concreteTex, () => false, 'Remplacé par la photo concrete en rendu par défaut (?assets=proc seulement)'],
  ['brick', 'Brique procédurale', brickTex, () => false, 'Remplacée par la photo brick en rendu par défaut (?assets=proc seulement)'],
];
const TILE_NAMES = { sandbag: 'Sacs de sable', crate: 'Caisse en planches', concrete: 'Bloc de béton', plain: 'Carton / neutre' };
const CHAR_VARS = { male: [['hero', 'Héros'], ['raider', 'Pillard'], ['zombie', 'Zombie']], female: [['zombie', 'Zombie']] };
const isCar = (n) => /^(car\d+|police|taxi)$/.test(n);

// ------------------------------------------------------------------ Format
const nf = new Intl.NumberFormat('fr-FR');
const fmtB = (b) => (b >= 1e6 ? (b / 1048576).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' Mo' : Math.max(1, Math.round(b / 1024)) + ' Ko');
const fmtT = (t) => (t >= 1000 ? (t / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 }) + ' k tris' : t + ' tris');
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

// ------------------------------------------------------------------ Session
let S = null; // { root, R, scene, cam, ... } ; null quand la bibliothèque est fermée

const CSS = `
#lib{position:fixed;inset:0;z-index:40;background:#121113;color:#ece5d8;display:flex;flex-direction:column;font:14px/1.35 Barlow,system-ui,sans-serif;padding:env(safe-area-inset-top) env(safe-area-inset-right) 0 env(safe-area-inset-left)}
#lib button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
#lib button:focus-visible{outline:2px solid #ece5d8;outline-offset:2px}
.lb-head{display:flex;align-items:center;gap:8px;padding:8px 10px 6px;flex-wrap:wrap}
.lb-back{min-height:40px;padding:6px 14px 6px 10px;background:transparent;border:1px solid rgba(236,229,216,.35);font-weight:600!important}
.lb-title{font:800 24px/1 'Saira Extra Condensed',Impact,sans-serif;letter-spacing:.05em;margin:0 4px}
.lb-seg{display:flex;border:1px solid rgba(236,229,216,.3)}
.lb-seg button{border:0;background:transparent;color:rgba(236,229,216,.7)!important;min-height:38px;padding:4px 12px;font-weight:600!important;white-space:nowrap}
.lb-seg button.on{background:#e0592a;color:#140c08!important}
.lb-sum{margin-left:auto;font-size:12px;color:rgba(236,229,216,.6);white-space:nowrap}
.lb-chips{display:flex;gap:6px;overflow-x:auto;padding:0 10px 8px;touch-action:pan-x;scrollbar-width:none;flex:none}
.lb-chips::-webkit-scrollbar{display:none}
.lb-chip{flex:none;white-space:nowrap;border:1px solid rgba(236,229,216,.25);border-radius:16px;padding:3px 12px;min-height:34px;background:transparent;color:rgba(236,229,216,.7)!important;font-size:13px!important}
.lb-chip.on{border-color:#e0592a;color:#fff!important;background:rgba(224,89,42,.15)}
.lb-grid{flex:1;overflow-y:auto;touch-action:pan-y;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(auto-fill,minmax(124px,1fr));gap:8px;padding:2px 10px calc(16px + env(safe-area-inset-bottom));align-content:start}
.lb-card{position:relative;display:flex;flex-direction:column;background:#1c1a1d;border:1px solid rgba(236,229,216,.12);padding:0;text-align:left;min-width:0}
.lb-th{aspect-ratio:1;background:#2a272d center/cover no-repeat;display:flex;align-items:center;justify-content:center;font-size:11px;color:rgba(236,229,216,.45);text-align:center;padding:6px}
.lb-card.off .lb-th{filter:grayscale(.75);opacity:.72}
.lb-mark{position:absolute;top:5px;left:5px;font:700 11px/1 Barlow,sans-serif;padding:3px 6px;background:#e0592a;color:#140c08}
.lb-card.off .lb-mark{background:rgba(18,17,19,.85);color:rgba(236,229,216,.75);border:1px dashed rgba(236,229,216,.4)}
.lb-nm{font-weight:600;font-size:12.5px;padding:5px 6px 0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lb-mt{font-size:11px;color:rgba(236,229,216,.55);padding:0 6px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lb-lv{display:flex;gap:3px;padding:4px 6px 6px;min-height:24px}
.lb-n{font:700 12px/1 'Saira Extra Condensed',sans-serif;padding:2px 5px;background:rgba(224,89,42,.85);color:#140c08}
.lb-empty{grid-column:1/-1;text-align:center;color:rgba(236,229,216,.5);padding:30px}
.lb-load{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:rgba(236,229,216,.6);background:#121113}
.lb-pv{position:absolute;inset:0;background:#121113;display:none;grid-template-columns:minmax(0,1fr) 300px}
.lb-pv.show{display:grid}
.lb-view{position:relative;min-height:0;background:#2a272d;overflow:hidden;touch-action:none}
.lb-view canvas{position:absolute;inset:0;width:100%!important;height:100%!important;display:block}
.lb-tex{position:absolute;inset:0;background:#1c1a1d center/contain no-repeat;image-rendering:auto}
.lb-msg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;color:rgba(236,229,216,.7);font-size:14px}
.lb-pvback{position:absolute;top:calc(8px + env(safe-area-inset-top));left:8px;min-height:42px;padding:6px 14px 6px 10px;background:rgba(18,17,19,.75);border:1px solid rgba(236,229,216,.35);font-weight:600!important;z-index:2}
.lb-tools{position:absolute;left:0;right:0;bottom:calc(10px + env(safe-area-inset-bottom));display:flex;justify-content:center;gap:8px;z-index:2;pointer-events:none}
.lb-tools button{pointer-events:auto;min-height:44px;min-width:44px;padding:4px 12px;background:rgba(18,17,19,.8);border:1px solid rgba(236,229,216,.35);font-weight:600!important}
.lb-tools .lb-vn{pointer-events:none;align-self:center;padding:0 6px;font-weight:600;text-shadow:0 1px 2px #000}
.lb-info{overflow-y:auto;touch-action:pan-y;padding:12px 14px calc(14px + env(safe-area-inset-bottom));font-size:13px;border-left:1px solid rgba(236,229,216,.1)}
.lb-info h2{margin:0 0 2px;font:800 26px/1 'Saira Extra Condensed',sans-serif;letter-spacing:.03em;word-break:break-word}
.lb-info .lb-cat{color:#e0592a;font-size:12px;margin-bottom:8px}
.lb-info dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:8px 0}
.lb-info dt{color:rgba(236,229,216,.55)}.lb-info dd{margin:0;word-break:break-word}
.lb-info h3{margin:12px 0 4px;font:700 15px 'Saira Extra Condensed',sans-serif;letter-spacing:.04em;color:rgba(236,229,216,.8)}
.lb-info ul{margin:0;padding:0 0 0 16px}.lb-info li{margin:2px 0}
.lb-note{margin-top:10px;padding:6px 8px;border-left:3px solid #e0592a;background:rgba(224,89,42,.08);color:rgba(236,229,216,.8)}
.lb-dim{color:rgba(236,229,216,.5)}
@media (orientation:portrait){.lb-pv{grid-template-columns:none;grid-template-rows:minmax(0,56%) minmax(0,1fr)}.lb-info{border-left:0;border-top:1px solid rgba(236,229,216,.1)}.lb-sum{margin-left:0;width:100%}.lb-grid{grid-template-columns:repeat(auto-fill,minmax(112px,1fr))}}
@media (max-height:440px) and (orientation:landscape){.lb-head{padding:6px 10px 4px}.lb-title{font-size:20px}.lb-chips{padding-bottom:6px}.lb-pv{grid-template-columns:minmax(0,1fr) 280px}}
`;

// ------------------------------------------------------------------ Chargements à la demande (libérés en sortant)
const ensureFir = () => (S.fir ||= FIR.ready ? Promise.resolve() : loadFir(S.R));
const ensurePack = () => (S.pack ||= loadAssets(() => {}).then((a) => { a.kit = new PSXKit(a.psx); return a; }));

function disposeTree(o) {
  o.traverse((c) => {
    if (c.geometry) c.geometry.dispose();
    for (const m of [].concat(c.material || [])) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); }
    if (c.skeleton) c.skeleton.dispose();
  });
}
function disposeFir() {
  const done = new Set();
  for (const V of [...FIR.variants, ...(FIR.bushes || [])]) for (const { geo, mat } of V.parts) {
    geo.dispose(); if (!done.has(mat)) { done.add(mat); mat.map?.dispose(); mat.dispose(); }
  }
  FIR.variants = []; FIR.bushes = undefined; FIR.ready = false;
}

const groupOf = (parts) => { const g = new THREE.Group(); for (const p of parts) { const m = new THREE.Mesh(p.geo, p.mat); if (p.local) m.applyMatrix4(p.local); g.add(m); } return g; };

// ------------------------------------------------------------------ Inventaire (éléments de la grille)
function buildItems(use) {
  const levelsOf = (fn) => LEVELS.map((L, i) => ({ i, n: +fn(use[i], L) || 0 })).filter((u) => u.n > 0);
  const items = [];
  const add = (it) => { it.use ||= []; it.used = it.use.length > 0; items.push(it); return it; };

  // Textures photo (assets/tex) : chargées par photo.js si leur nom est une clé de PHOTO
  for (const t of INV.tex) {
    const loaded = t.id in PHOTO, rule = PHOTO_USE[t.id];
    add({ tab: 'tex', cat: 'Photo', name: t.id, file: t.file, bytes: t.bytes, url: t.file,
      use: loaded && rule ? levelsOf((U, L) => rule(U, L)) : [],
      note: !loaded ? 'Présente dans assets/tex mais non chargée par photo.js.' : !rule ? 'Chargée au démarrage, usage non tracé par la bibliothèque.' : '',
      info: [['Chargée', loaded ? 'oui (photo.js)' : 'non']] });
  }
  // Textures du sapin : usage lu sur les matériaux réellement construits par fir.js (arbres, buissons)
  const srcOf = (m) => (m?.map?.image?.src || '').split('/').pop().replace(/\.\w+$/, '');
  const treeTex = new Set(FIR.variants.flatMap((V) => V.parts.map((p) => srcOf(p.mat))));
  const bushTex = new Set((FIR.bushes || []).flatMap((V) => V.parts.map((p) => srcOf(p.mat))));
  for (const t of INV.fir?.tex || []) {
    add({ tab: 'tex', cat: 'Sapin', name: t.id, file: t.file, bytes: t.bytes, url: t.file,
      use: levelsOf((U) => (treeTex.has(t.id) ? U.firs : 0) + (bushTex.has(t.id) ? [...U.bushes.values()].reduce((a, b) => a + b, 0) : 0)),
      note: FIR.ready ? (treeTex.has(t.id) || bushTex.has(t.id) ? '' : 'Livrée mais portée par aucune variante chargée par fir.js.') : 'Sapin non chargé : usage inconnu.' });
  }
  // Textures procédurales (dessinées au chargement, aucune image livrée)
  for (const [id, label, make, rule, note] of PROC)
    add({ tab: 'tex', cat: 'Procédurale', name: label, sub: id + 'Tex()', proc: () => make(512), use: levelsOf((U) => rule(U)), note: note || '', info: [['Source', 'src/proctex.js, ' + id + 'Tex()']] });
  for (const [k, t] of Object.entries(TILE))
    add({ tab: 'tex', cat: 'Couverts', name: TILE_NAMES[k] || k, sub: 'atlas ' + k, proc: () => tileCanvas(t), use: levelsOf((U) => U.tiles.get(t) || 0), countLabel: 'blocs',
      note: t === TILE.plain ? 'Compte aussi les voitures qui peuvent perdre une tôle quand un baril explose (niveaux avec barils).' : '',
      info: [['Source', 'src/coverTex.js, tuile ' + t + ' de l’atlas']] });

  // Props photo Poly Haven, une variante par nœud
  for (const p of INV.props) {
    const vars = p.variants.map((v, vi) => ({ label: 'Variante ' + v.n, tris: v.tris, use: levelsOf((U) => U.props.get(p.id + ':' + vi) || 0) }));
    const it = add({ tab: 'model', cat: 'Props photo', name: p.id, file: p.file, bytes: p.bytes, tris: p.variants[0]?.tris || 0, variants: vars, use: mergeUse(vars),
      build: async (vi) => { await loadProps([p.id], S.R); const V = PROPS.get(p.id)?.[vi]; if (!V) throw new Error('glb'); return { obj: groupOf(V.parts) }; } });
    it.vi0 = Math.max(0, vars.findIndex((v) => v.use.length));
  }
  // Sapin (variantes du fir.json : celles que fir.js charge servent aux arbres du kit)
  if (INV.fir) {
    const loadedIds = FIR.variants.map((V) => V.id);
    const vars = INV.fir.variants.map((v) => ({ label: 'Variante ' + v.id, tris: v.tris, id: v.id,
      use: levelsOf((U) => [...U.firV].filter(([s]) => loadedIds[s % loadedIds.length] === v.id).reduce((a, [, n]) => a + n, 0)), loaded: loadedIds.includes(v.id) }));
    const it = add({ tab: 'model', cat: 'Végétation', name: 'fir_tree_01', sub: 'Sapin Poly Haven', file: INV.fir.file, bytes: INV.fir.bytes, tris: vars.find((v) => v.loaded)?.tris || vars[0]?.tris, variants: vars, use: mergeUse(vars),
      note: vars.filter((v) => !v.loaded).map((v) => `Variante ${v.id} (${nf.format(v.tris)} tris) livrée mais non chargée par fir.js.`).join(' '),
      build: async (vi) => { await ensureFir(); const V = FIR.variants.find((f) => f.id === vars[vi].id); if (!V) throw new Error('fir'); return { obj: groupOf(V.parts) }; } });
    it.vi0 = Math.max(0, vars.findIndex((v) => v.loaded));
    const nb = FIR.bushes?.length || 0;
    const bv = Array.from({ length: nb }, (_, k) => ({ label: 'Variante ' + k, tris: FIR.bushes[k].parts[0].geo.index.count / 3, use: levelsOf((U) => [...U.bushes].filter(([v]) => v % nb === k).reduce((a, [, n]) => a + n, 0)) }));
    if (nb) add({ tab: 'model', cat: 'Végétation', name: 'Genévrier', sub: 'cartes de rameaux du sapin (fir.js)', tris: bv[0].tris, variants: bv, use: mergeUse(bv), proc: true,
      build: async (vi) => { await ensureFir(); return { obj: groupOf(FIR.bushes[vi].parts) }; } });
  }
  // Personnages (pack apo-assets.json) : apparences du jeu (makeCharacter), animation de repos
  if (INV.pack) for (const sex of ['male', 'female']) {
    const vars = CHAR_VARS[sex].map(([kind, label]) => ({ label, kind, tris: INV.pack[sex].tris, use: levelsOf((U) => U.chars.get(sex + ':' + kind) || 0) }));
    add({ tab: 'model', cat: 'Personnages', name: sex === 'male' ? 'Personnage homme' : 'Personnage femme', sub: sex + '.glb (Quaternius)', file: INV.pack.file, bytes: INV.pack[sex].bytes, tris: INV.pack[sex].tris, variants: vars, use: mergeUse(vars), countLabel: 'apparitions',
      info: [['Animations', INV.pack.anims.clips.length + ' clips (anims.glb, ' + fmtB(INV.pack.anims.bytes) + ')']],
      build: async (vi) => {
        const A = await ensurePack(), kind = vars[vi].kind, ch = makeCharacter(A, kind, sex === 'female');
        ch.root.traverse((o) => { if (o.isSkinnedMesh) o.frustumCulled = false; });
        const dispose = () => { ch.mixer.stopAllAction(); ch.root.traverse((o) => { if (o.material) o.material.dispose(); if (o.isSkinnedMesh) o.skeleton.dispose(); }); };
        return { obj: ch.root, mixer: ch.mixer, clips: A.clips.full, clip: kind === 'zombie' ? 'zIdle' : 'idle', dispose };
      } });
  }
  // Pièces PSX : murs, clôtures, voitures
  if (INV.pack) for (const pc of INV.pack.psx.pieces)
    add({ tab: 'model', cat: isCar(pc.name) ? 'Voitures PSX' : 'Kit PSX', name: pc.name, sub: 'psx.glb', file: INV.pack.file, tris: pc.tris, use: levelsOf((U) => U.psx.get(pc.name) || 0),
      info: [['Fichier', 'psx.glb dans apo-assets.json (' + fmtB(INV.pack.psx.bytes) + ')']],
      build: async () => { const A = await ensurePack(), P = A.kit.lib[pc.name]; if (!P) throw new Error('psx'); return { obj: groupOf(P.parts) }; } });
  // Kit procédural (kit.js) : géométrie en couleurs de sommets
  for (const k of Object.keys(KIT)) {
    const seeds = ['tree', 'deadTree', 'bush', 'trashBags'].includes(k) ? 4 : 1;
    const t = kitTris(k);
    const proc = LEVELS.map((L, i) => use[i].kitProc.get(k) ? 'N' + (i + 1) : '').filter(Boolean);
    const vars = seeds > 1 ? Array.from({ length: seeds }, (_, s) => ({ label: 'Graine ' + s, tris: kitTris(k, s), use: [] })) : null;
    add({ tab: 'model', cat: 'Kit procédural', name: k, sub: 'KIT.' + k + ' (kit.js)', tris: t, variants: vars, use: levelsOf((U) => U.kit.get(k) || 0), proc: true,
      note: !LEVELS.some((L, i) => use[i].kit.get(k)) && proc.length ? 'Remplacé dans le rendu par défaut ; posé seulement avec ?assets=proc (' + proc.join(', ') + ').' : '',
      build: async (vi) => kitObject(k, vi) });
  }
  return items;
}
function mergeUse(vars) { const m = new Map(); for (const v of vars) for (const u of v.use) inc(m, u.i, u.n); return [...m].sort((a, b) => a[0] - b[0]).map(([i, n]) => ({ i, n })); }

function tileCanvas(t) {
  const a = coverAtlas().image, T = a.width / 2, c = document.createElement('canvas'); c.width = c.height = T;
  c.getContext('2d').drawImage(a, (t % 2) * T, (1 - Math.floor(t / 2)) * T, T, T, 0, 0, T, T); // rangée 0 des UV en bas (atlasCanvas)
  return c;
}
const KIT_D = (s = 0) => ({ x: 0, z: 0, y: 0, dir: 1, seed: s, yaw: 0, scale: 1, hx: 2, hz: 0.08, h: 2.4 });
function kitTris(k, s = 0) { const b = new Builder(); KIT[k].make(b, 0, 0, 0, KIT_D(s)); let t = 0; for (const g of [...b.geos, ...b.lit]) { t += (g.index ? g.index.count : g.attributes.position.count) / 3; g.dispose(); } return t; }
function kitObject(k, s = 0) {
  const b = new Builder(); KIT[k].make(b, 0, 0, 0, KIT_D(s));
  const obj = new THREE.Group();
  S.kitMat ||= new THREE.MeshLambertMaterial({ vertexColors: true }); S.litMat ||= new THREE.MeshBasicMaterial({ vertexColors: true });
  const m = b.mesh(S.kitMat); if (m) obj.add(m);
  const l = b.mesh(S.litMat, b.lit); if (l) obj.add(l);
  for (const g of [...b.geos, ...b.lit]) g.dispose();
  return { obj, dispose: () => obj.traverse((o) => o.geometry?.dispose()) };
}

// ------------------------------------------------------------------ Rendu (vignettes et aperçu)
function frameObject(obj) {
  obj.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(obj), c = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
  obj.position.x -= c.x; obj.position.z -= c.z; obj.position.y -= box.min.y; // posé au sol, centré
  const r = Math.max(0.05, size.length() / 2), cam = S.cam, d = r / Math.sin(THREE.MathUtils.degToRad(cam.fov / 2)) * 1.18;
  const tgt = new THREE.Vector3(0, size.y / 2, 0);
  cam.near = d / 100; cam.far = d * 20; cam.position.copy(tgt).addScaledVector(new THREE.Vector3(0.9, 0.55, 1.1).normalize(), d); cam.lookAt(tgt); cam.updateProjectionMatrix();
  return { tgt, d };
}
const errText = (e, it) => (e?.message === 'glb' ? 'Modèle indisponible ici : les fichiers .glb ne sont pas servis (artefact claude.ai ?). Ouvre la version GitHub Pages.'
  : e?.message === 'fir' ? 'Variante non chargée par le jeu (écartée dans fir.js).'
  : /assets/.test(e?.message || '') ? 'Pack d’assets indisponible (apo-assets.json).' : 'Aperçu indisponible' + (it ? ' : ' + (e?.message || e) : ''));

const TH = 192;
async function thumbOf(it) {
  if (it.url) return it.url;
  const out = document.createElement('canvas'); out.width = out.height = TH;
  const x = out.getContext('2d');
  if (it.proc && !it.build) { const src = it.canvas ||= toCanvas(it.proc()); x.drawImage(src, 0, 0, TH, TH); }
  else {
    const B = await it.build(it.vi0 || 0);
    await gate(); if (!S) { B.dispose?.(); return null; }
    if (B.mixer && B.clips?.[B.clip]) { B.mixer.clipAction(B.clips[B.clip]).play(); B.mixer.update(0.6); }
    frameObject(B.obj); S.scene.add(B.obj);
    S.R.setPixelRatio(1); S.R.setSize(TH, TH, false); S.cam.aspect = 1; S.cam.updateProjectionMatrix();
    S.R.render(S.scene, S.cam); x.drawImage(S.R.domElement, 0, 0, TH, TH); // copie dans la même tâche que le rendu
    S.scene.remove(B.obj); B.dispose?.();
  }
  const blob = await new Promise((ok) => out.toBlob(ok, 'image/webp', 0.85));
  if (!S || !blob) return null;
  const u = URL.createObjectURL(blob); S.urls.push(u); return u;
}
function toCanvas(t) { const c = t.image; t.dispose(); return c; } // la CanvasTexture n'est jamais envoyée au GPU : on garde son canvas
const gate = () => (S?.pv ? new Promise((ok) => S.waiters.push(ok)) : Promise.resolve()); // vignettes en pause pendant l'aperçu

async function pump() {
  if (!S || S.pumping) return; S.pumping = true;
  const me = S;
  while (S === me && me.queue.length) {
    await gate(); if (S !== me) break;
    const it = me.queue.shift();
    try { it.thumb = await thumbOf(it); } catch (e) { it.thumbErr = errText(e); }
    if (S !== me) break;
    paintThumb(it);
    await new Promise((ok) => setTimeout(ok, 0));
  }
  me.pumping = false;
}
function paintThumb(it) {
  const th = it.el?.querySelector('.lb-th'); if (!th) return;
  const u = it.thumb || it.url;
  if (u) { th.style.backgroundImage = `url("${u}")`; th.textContent = ''; }
  else if (it.thumbErr) th.textContent = it.thumbErr.length > 60 ? 'Indisponible ici' : it.thumbErr;
}

// ------------------------------------------------------------------ Interface
const lvTags = (use) => use.map((u) => `<span class="lb-n" title="${esc(LEVELS[u.i].name)}">N${u.i + 1}</span>`).join('');
function cardHTML(it) {
  const meta = it.tab === 'tex' ? (it.bytes ? fmtB(it.bytes) : 'procédurale')
    : [it.tris ? fmtT(it.tris) : '', it.variants?.length > 1 ? it.variants.length + ' var.' : '', it.bytes ? fmtB(it.bytes) : it.proc ? 'procédural' : ''].filter(Boolean).join(' · ');
  return `<div class="lb-th">${it.url ? '' : '…'}</div><span class="lb-mark">${it.used ? 'Utilisé' : 'Non utilisé'}</span>
    <div class="lb-nm">${esc(it.name)}</div><div class="lb-mt">${esc(meta)}</div><div class="lb-lv">${lvTags(it.use)}</div>`;
}

function render() {
  const { items, tab, filter, cat } = S;
  const inTab = items.filter((it) => it.tab === tab);
  const cats = [...new Set(inTab.map((it) => it.cat))];
  if (cat && !cats.includes(cat)) S.cat = null;
  S.$chips.innerHTML = ['', ...cats].map((c) => `<button class="lb-chip${(S.cat || '') === c ? ' on' : ''}" data-cat="${esc(c)}">${c ? esc(c) + ' ' + inTab.filter((it) => it.cat === c).length : 'Tout ' + inTab.length}</button>`).join('');
  const shown = inTab.filter((it) => (!S.cat || it.cat === S.cat) && (filter === 'all' || (filter === 'used') === it.used));
  const pool = inTab.filter((it) => !S.cat || it.cat === S.cat), nu = pool.filter((it) => it.used).length;
  S.$sum.textContent = `${pool.length} ${tab === 'tex' ? 'textures' : 'modèles'} · ${nu} utilisés · ${pool.length - nu} non utilisés`;
  for (const b of S.root.querySelectorAll('[data-tab]')) b.classList.toggle('on', b.dataset.tab === tab);
  for (const b of S.root.querySelectorAll('[data-filter]')) b.classList.toggle('on', b.dataset.filter === filter);
  S.io.disconnect();
  S.$grid.replaceChildren();
  for (const it of shown) {
    if (!it.el) { it.el = document.createElement('button'); it.el.className = 'lb-card' + (it.used ? '' : ' off'); it.el.innerHTML = cardHTML(it); it.el.onclick = () => openPreview(it); }
    S.$grid.appendChild(it.el);
    paintThumb(it);
    if (!it.url && !it.thumb && !it.thumbErr) S.io.observe(it.el);
  }
  if (!shown.length) S.$grid.innerHTML = '<div class="lb-empty">Rien dans cette sélection.</div>';
  S.$grid.scrollTop = 0;
}

function infoHTML(it, vi) {
  const rows = [['Catégorie', it.cat]];
  if (it.file) rows.push(['Fichier', it.file]); else if (it.sub) rows.push(['Source', it.sub]);
  if (it.bytes) rows.push(['Poids', fmtB(it.bytes)]);
  if (it.tab === 'model') { const t = it.variants?.[vi]?.tris ?? it.tris; if (t) rows.push(['Triangles', nf.format(t) + (it.variants?.length > 1 ? ' (variante affichée)' : '')]); }
  if (it.dims) rows.push(['Dimensions', it.dims]);
  for (const r of it.info || []) rows.push(r);
  const cl = it.countLabel || 'instances';
  const useLine = (u) => `<li>N${u.i + 1} ${esc(LEVELS[u.i].name)}${u.n > 1 || it.tab === 'model' ? ` <span class="lb-dim">×${nf.format(u.n)} ${it.tab === 'tex' && !it.countLabel ? 'px de sol' : cl}</span>` : ''}</li>`;
  let h = `<h2>${esc(it.name)}</h2><div class="lb-cat">${it.used ? 'Utilisé' : 'Non utilisé'}${it.sub && it.file ? ' · ' + esc(it.sub) : ''}</div><dl>${rows.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${esc(b)}</dd>`).join('')}</dl>`;
  h += `<h3>Niveaux</h3>` + (it.use.length ? `<ul>${it.use.map(useLine).join('')}</ul>` : '<div class="lb-dim">Utilisé dans aucun niveau.</div>');
  if (it.variants?.length > 1) h += `<h3>Variantes</h3><ul>${it.variants.map((v, k) => `<li${k === vi ? ' style="color:#fff"' : ''}>${esc(v.label)} · ${fmtT(v.tris)} · ${v.use.length ? v.use.map((u) => 'N' + (u.i + 1) + ' ×' + u.n).join(', ') : '<span class="lb-dim">non utilisée</span>'}</li>`).join('')}</ul>`;
  if (it.note) h += `<div class="lb-note">${esc(it.note)}</div>`;
  return h;
}

async function openPreview(it) {
  if (!S) return;
  S.pv = { it, vi: it.vi0 || 0, token: {} };
  S.$pv.classList.add('show');
  await showVariant();
}
async function showVariant() {
  const pv = S.pv, it = pv.it, tok = (pv.token = {});
  clearView();
  S.$info.innerHTML = infoHTML(it, pv.vi);
  const tools = [];
  // variantes navigables
  if (it.variants?.length > 1) {
    const n = it.variants.length;
    tools.push(['‹', () => { pv.vi = (pv.vi + n - 1) % n; showVariant(); }, 'Variante précédente'], [`${pv.vi + 1} / ${n}`, null], ['›', () => { pv.vi = (pv.vi + 1) % n; showVariant(); }, 'Variante suivante']);
  }
  setTools(tools);
  if (it.tab === 'tex') {
    const url = it.url || (it.full ||= await fullUrl(it));
    if (S?.pv?.token !== tok) return;
    const d = document.createElement('div'); d.className = 'lb-tex'; d.style.backgroundImage = `url("${url}")`; S.$view.appendChild(d); pv.tex = d;
    const img = new Image(); img.onload = () => { if (S?.pv?.token !== tok) return; it.dims = img.naturalWidth + ' × ' + img.naturalHeight + ' px'; S.$info.innerHTML = infoHTML(it, pv.vi); };
    img.onerror = () => { if (S?.pv?.token === tok) msg('Texture indisponible ici.'); }; img.src = url;
    tools.push(['Tuiler 3×3', (b) => { const t = d.dataset.tile !== '1'; d.dataset.tile = t ? '1' : ''; d.style.backgroundSize = t ? '33.34% 33.34%' : 'contain'; d.style.backgroundRepeat = t ? 'repeat' : 'no-repeat'; b.textContent = t ? 'Taille réelle' : 'Tuiler 3×3'; }]);
  } else {
    msg('Chargement…');
    let B;
    try { B = await it.build(pv.vi); } catch (e) { if (S?.pv?.token === tok) msg(errText(e, it)); return; }
    if (S?.pv?.token !== tok) { B.dispose?.(); return; }
    clearView();
    pv.B = B;
    const { tgt, d } = frameObject(B.obj); S.scene.add(B.obj);
    S.$view.appendChild(S.R.domElement); sizeView();
    const c = (S.controls ||= new OrbitControls(S.cam, S.R.domElement));
    c.enablePan = false; c.enableDamping = true; c.autoRotate = true; c.autoRotateSpeed = 1.6; c.target.copy(tgt); c.minDistance = d * 0.25; c.maxDistance = d * 3; c.enabled = true; c.update();
    if (B.mixer && B.clips) {
      const names = Object.keys(B.clips); pv.clip = B.clip;
      const play = () => { B.mixer.stopAllAction(); B.mixer.clipAction(B.clips[pv.clip]).reset().play(); };
      play();
      tools.push(['Anim : ' + pv.clip, (b) => { pv.clip = names[(names.indexOf(pv.clip) + 1) % names.length]; play(); b.textContent = 'Anim : ' + pv.clip; }]);
    }
    loop();
  }
  setTools(tools);
}
function setTools(tools) {
  S.$tools.replaceChildren(...tools.map(([t, fn, aria]) => {
    if (!fn) { const s = document.createElement('span'); s.className = 'lb-vn'; s.textContent = t; return s; }
    const b = document.createElement('button'); b.textContent = t; if (aria) b.setAttribute('aria-label', aria); b.onclick = () => fn(b); return b;
  }));
}
async function fullUrl(it) {
  const c = it.canvas ||= toCanvas(it.proc());
  const blob = await new Promise((ok) => c.toBlob(ok, 'image/webp', 0.92));
  const u = URL.createObjectURL(blob); S?.urls.push(u); return u;
}
function msg(t) { clearView(); const m = document.createElement('div'); m.className = 'lb-msg'; m.textContent = t; S.$view.appendChild(m); }
function clearView() {
  const pv = S.pv; cancelAnimationFrame(S.raf); S.raf = 0;
  if (pv?.B) { S.scene.remove(pv.B.obj); pv.B.dispose?.(); pv.B = null; }
  if (S.controls) S.controls.enabled = false;
  for (const c of [...S.$view.children]) if (c !== S.$pvback && c !== S.$tools) c.remove();
}
function sizeView() {
  const r = S.$view.getBoundingClientRect();
  S.R.setPixelRatio(Math.min(devicePixelRatio, 2)); S.R.setSize(Math.max(1, r.width), Math.max(1, r.height), false);
  S.cam.aspect = r.width / Math.max(1, r.height); S.cam.updateProjectionMatrix();
}
function loop() {
  const clock = new THREE.Clock();
  const f = () => {
    if (!S?.pv?.B) return;
    S.raf = requestAnimationFrame(f);
    const dt = Math.min(0.05, clock.getDelta());
    S.pv.B.mixer?.update(dt); S.controls.update(dt); S.R.render(S.scene, S.cam);
  };
  f();
}
function closePreview() {
  if (!S?.pv) return;
  clearView(); S.pv = null; S.$pv.classList.remove('show');
  for (const w of S.waiters.splice(0)) w(); // reprise des vignettes
}

// ------------------------------------------------------------------ Ouverture et fermeture
async function open({ onClose } = {}) {
  if (S) return;
  const root = document.createElement('div'); root.id = 'lib';
  root.innerHTML = `<style>${CSS}</style>
    <div class="lb-head"><button class="lb-back" data-close>‹ Accueil</button><span class="lb-title">Bibliothèque</span>
      <div class="lb-seg" role="tablist"><button data-tab="tex">Textures</button><button data-tab="model">Modèles 3D</button></div>
      <div class="lb-seg"><button data-filter="all">Tous</button><button data-filter="used">Utilisés</button><button data-filter="unused">Non utilisés</button></div>
      <span class="lb-sum"></span></div>
    <div class="lb-chips"></div><div class="lb-grid"></div>
    <div class="lb-pv"><div class="lb-view"><button class="lb-pvback">‹ Retour</button><div class="lb-tools"></div></div><div class="lb-info"></div></div>
    <div class="lb-load">Inventaire en cours…</div>`;
  document.body.appendChild(root);
  const $ = (s) => root.querySelector(s);
  const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'low-power' });
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x2a272d);
  scene.add(new THREE.HemisphereLight(0xe6eaf0, 0x4a443e, 2.6));
  const sun = new THREE.DirectionalLight(0xffffff, 2.4); sun.position.set(3, 6, 4); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xc8d4ff, 0.9); fill.position.set(-4, 2, -3); scene.add(fill); // contre-jour : feuillage et faces arrière lisibles
  S = { root, R, scene, cam: new THREE.PerspectiveCamera(35, 1, 0.01, 100), urls: [], queue: [], waiters: [], tab: 'tex', filter: 'all', cat: null, pv: null, onClose,
    $grid: $('.lb-grid'), $chips: $('.lb-chips'), $sum: $('.lb-sum'), $pv: $('.lb-pv'), $view: $('.lb-view'), $info: $('.lb-info'), $tools: $('.lb-tools'), $pvback: $('.lb-pvback') };
  const me = S;
  S.io = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) { S.io.unobserve(e.target); const it = S.items.find((i) => i.el === e.target); if (it && !S.queue.includes(it)) S.queue.push(it); } pump(); }, { root: S.$grid, rootMargin: '120px' });
  root.addEventListener('click', (e) => {
    const t = e.target.closest('button'); if (!t || !S) return;
    if (t.dataset.close !== undefined) return leave();
    if (t === S.$pvback) return closePreview();
    if (t.dataset.tab) { S.tab = t.dataset.tab; S.cat = null; render(); }
    else if (t.dataset.filter) { S.filter = t.dataset.filter; render(); }
    else if (t.dataset.cat !== undefined) { S.cat = t.dataset.cat || null; render(); }
  });
  S.onKey = (e) => { if (e.key === 'Escape') { e.preventDefault(); S.pv ? closePreview() : leave(); } };
  S.onPop = () => { if (S) close(); };
  S.onResize = () => { if (S?.pv?.B) sizeView(); };
  addEventListener('keydown', S.onKey); addEventListener('popstate', S.onPop); addEventListener('resize', S.onResize);
  try { history.pushState({ apoLib: 1 }, ''); S.hist = true; } catch { /* historique indisponible */ }
  // usage : rejeu à blanc des niveaux (le sapin d'abord : ses matériaux disent quelles textures il porte)
  await ensureFir().catch((e) => console.warn('sapin indisponible pour la bibliothèque', e));
  if (S !== me) return;
  const use = LEVELS.map(traceLevel);
  S.items = buildItems(use);
  $('.lb-load').remove();
  render();
}
function leave() { if (S?.hist && history.state?.apoLib) history.back(); else close(); } // le retour Android ferme aussi (popstate)
function close() {
  if (!S) return;
  const s = S; closePreview(); S = null;
  removeEventListener('keydown', s.onKey); removeEventListener('popstate', s.onPop); removeEventListener('resize', s.onResize);
  s.io.disconnect();
  for (const u of s.urls) URL.revokeObjectURL(u);
  s.controls?.dispose();
  disposeProps(); disposeFir();
  s.pack?.then((A) => { for (const m of A.kit.mats.values()) m.dispose(); disposeTree(A.psx); disposeTree(A.male.scene); disposeTree(A.female.scene); }).catch(() => {});
  s.kitMat?.dispose(); s.litMat?.dispose();
  s.R.dispose(); s.R.forceContextLoss();
  s.root.remove();
  s.onClose?.();
}

window.APO_LIBRARY = { open, close: () => leave(), get state() { return S; } }; // state : inspection par les tests
