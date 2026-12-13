import * as THREE from 'three';
import { decorMaterial } from './proctex.js';
import { hash2 } from './noise.js';
import { Builder, building, KIT } from './kit.js';
import { NavGrid } from './navgrid.js';
import { STRUCT, buildShades } from './structures.js';
import { coverFoot } from './covers.js';
import { FIR, firMeshes } from './fir.js';
import { propMeshes } from './props.js';
import { buildPickups } from './pickups.js';

// Chargeur générique : construit un niveau à partir de sa définition (données + build() optionnel).
// Ordre : décor (code du niveau puis données) → terrain (les empreintes nourrissent les ombres de contact)
// → couverts, barils, accessoires → fusion du décor → portes → ramassables → grille de navigation.
export function buildLevel(def, { scene, phys, dest, terrain, psx }) {
  psx.wrecks = []; // la bibliothèque PSX survit aux niveaux, pas la liste des épaves
  const b = new Builder(), root = new THREE.Group(); scene.add(root);
  const ctx = levelContext(def, { b, root, phys, dest, terrain, psx });
  const { foot, firs, bushes, lights } = ctx, night = def.ambiance?.night;
  placeDecor(def, ctx);

  // terrain : peinture du niveau + ombres de contact automatiques (empreintes, couverts, barils)
  const T = def.terrain;
  if (T.autoContact) {
    const marks = T.paintMarks;
    terrain.spec.paintMarks = (x, P) => { marks?.(x, P); paintContact(x, P, contactList(def, foot)); };
  }
  // herbe repoussée : touffes 3D + tache d'herbe au sol (canal B de la couche de reprise), sinon les brins fins ne se lisent pas de la caméra haute
  // l'herbe évite aussi ce qui sera posé ensuite : couverts, barils, portes, props photo solides
  const later = () => [
    ...(def.covers || []).map(coverFoot).filter(Boolean).map((f) => [f.x, 0, f.z, f.hl, 1, f.hw, f.yaw]),
    ...(def.barrels || []).map(([x, z]) => [x, 0, z, 0.55, 1, 0.55, 0]),
    ...Object.values(def.doors || {}).map((d) => [d.x, 0, d.z, d.hx, 1, d.hz, 0]),
    ...(def.scenery || []).filter((d) => d.solid).map((d) => [d.x, 0, d.z, 0.8, 1, 0.8, 0]),
  ];
  const grass = def.grass ? grassPatches(def.grass, def.nav, [...b.colliders, ...later()]) : [];
  if (grass.patches?.length) {
    const growth = T.paintGrowth;
    terrain.spec.paintGrowth = (x, P) => {
      growth?.(x, P);
      x.filter = `blur(${P.s(0.5)}px)`; x.globalCompositeOperation = 'lighten';
      for (const g of grass.patches) for (let l = 0; l < (g.m ? 3 : 1); l++) { // prairie : trois lobes décalés, contour irrégulier
        const ox = l ? (hash2(g.x, l) - 0.5) * g.R : 0, oz = l ? (hash2(l, g.z) - 0.5) * g.R : 0;
        x.fillStyle = `rgba(0,0,255,${0.55 + 0.4 * hash2(g.x + l, g.z)})`; x.beginPath(); x.ellipse(P.x(g.x + ox), P.z(g.z + oz), P.s(g.R * (g.m ? 0.95 : 1.25)), P.s(g.R * (g.m ? 0.6 : 0.8) + g.R * 0.5 * hash2(g.z, g.x + l)), hash2(g.x, 3 + l) * 3, 0, 6.28); x.fill();
      }
      x.filter = 'none'; x.globalCompositeOperation = 'source-over';
    };
  }
  if (night) terrain.spec.glow = lights.map((l) => ({ x: l.x, z: l.z, r: night.poolRadius ?? 5, color: night.lamp ?? [1, 0.78, 0.48], a: night.poolStrength ?? 0.9 }));
  root.add(terrain.build(scene, phys));

  for (const c of def.covers || []) dest.addCover(c);
  for (const [x, z] of def.barrels || []) dest.addProp('barrel', x, z);
  for (const [k, x, z] of def.props || []) dest.addProp(k, x, z, hash2(x, z) * 3);
  dest.finalize();
  const fires = (def.fires || []).map(([x, z]) => ({ p: new THREE.Vector3(x, ctx.hAt(x, z) + 0.95, z) }));
  for (const f of fires) b.cyl(f.p.x, f.p.y - 0.5, f.p.z, 0.3, 0.9, 0x3a2a22, { collide: true });
  psx.build(root);
  const decorMat = decorMaterial();
  for (const m of b.meshes(decorMat)) { m.castShadow = true; m.receiveShadow = true; root.add(m); } // tranches de 16 m, cullées
  for (const m of firMeshes(firs)) root.add(m);
  const scenery = [...(def.scenery || []), ...grass];
  if (scenery.length) { const P = propMeshes(scenery, ctx.hAt); for (const m of P.meshes) root.add(m); b.colliders.push(...P.colliders); } // props photo CC0
  for (const m of firMeshes(bushes, FIR.bushes)) root.add(m);
  const litMesh = b.mesh(new THREE.MeshBasicMaterial({ vertexColors: true }), b.lit); if (litMesh) root.add(litMesh); // lampes, fumigène
  for (const [x, y, z, hx, hy, hz, ry] of b.colliders) phys.addStaticBox(x, y, z, hx, hy, hz, ry);

  // portes : maillage à part (il coulisse), collider retiré à l'ouverture, cellules de grille étiquetées
  const doors = {};
  for (const [id, d] of Object.entries(def.doors || {})) {
    const gb = new Builder();
    KIT[d.kit || 'slidingGate'].make(gb, d.x, d.y, d.z, d);
    const mesh = gb.mesh(decorMaterial()); mesh.castShadow = true; root.add(mesh);
    doors[id] = { mesh, col: phys.addStaticBox(d.x, d.y + d.h / 2, d.z, d.hx, d.h / 2, d.hz), slide: d.slide, rect: [d.x - d.hx, d.z - d.hz, d.x + d.hx, d.z + d.hz] };
  }

  const pickups = buildPickups(def.pickups || [], root, ctx.hAt);

  // grille : tout bloqué, on ouvre les zones praticables, on referme sur les colliders statiques et les portes
  const N = def.nav, grid = new NavGrid(...N.bounds, N.cell || 1);
  grid.block.fill(1);
  for (const r of N.walkable) grid.unblockRect(...r);
  for (const [x, , z, hx0, , hz0, ry] of b.colliders) {
    const c = Math.abs(Math.cos(ry || 0)), sn = Math.abs(Math.sin(ry || 0)), hx = hx0 * c + hz0 * sn, hz = hx0 * sn + hz0 * c;
    grid.blockRect(x - hx, z - hz, x + hx, z + hz);
  }
  for (const r of N.blocked || []) grid.blockRect(...r);
  for (const [id, d] of Object.entries(doors)) grid.blockRect(...d.rect, id);

  return { root, pickups, fires, doors, grid, lights };
}

// Décor d'un niveau dans l'ordre du chargeur : build() du niveau, structures, decor, épaves, runs PSX, rangées de façades.
// La bibliothèque (src/library.js) le rejoue à blanc pour savoir ce que chaque niveau utilise.
export function placeDecor(def, ctx) {
  const { b, gAt } = ctx;
  def.build?.(ctx);
  ctx.shades = def.ambiance?.roofShadow === 'map' ? null : [];
  for (const st of def.structures || []) STRUCT[st.k](b, st, ctx);
  if (ctx.shades?.length && ctx.root && ctx.terrain) ctx.root.add(buildShades(ctx.shades, ctx.hAt, def.ambiance?.sun?.offset, def.ambiance?.roofShade ?? 0.5));
  for (const d of def.decor || []) ctx.decor(d);
  for (const w of def.wrecks || []) ctx.wreck(w);
  for (const [names, x0, z0, x1, z1, o] of def.runs || []) ctx.run(names, x0, z0, x1, z1, o);
  for (const r of def.streetRows || []) streetRow(b, gAt, r);
}

// Contexte de construction passé au build() du niveau et aux structures. fir : sapins et buissons photo chargés ;
// onKit(k) : appelé pour chaque objet du kit procédural posé (traçage de la bibliothèque).
export function levelContext(def, { b, root, phys, dest, terrain, psx, fir = FIR.ready, onKit = null }) {
  const hAt = (x, z) => terrain.heightAt(x, z), gAt = (x, z) => terrain.groundAt(x, z);
  const foot = []; // empreintes au sol {x, z, yaw, hl, hw, a} : ombres de contact, dégagement de la végétation
  const firs = [], bushes = []; // arbres et buissons du kit remplacés par des sapins et des genévriers instanciés
  const night = def.ambiance?.night, lights = []; // nuit : lampadaires allumés (lumière peinte au sol + halos, sans vraie lumière)
  const ctx = {
    b, root, phys, dest, terrain, psx, hAt, gAt, foot, def, firs, bushes, lights,
    // point bas du sol sous un objet de rayon r (aucun coin ne flotte)
    low: (f, x, z, r) => Math.min(f(x - r, z - r), f(x + r, z - r), f(x - r, z + r), f(x + r, z + r), f(x, z)) - 0.04,
    clear: (x, z, r) => foot.every((o) => Math.hypot(o.x - x, o.z - z) > r + 1.0),
    put(name, x, z, opts = {}) { const c = psx.place(name, x, (opts.y ?? gAt(x, z)) - (opts.sink || 0), z, opts); if (c) b.colliders.push(c); },
    // pièces PSX le long d'un segment : suit la pente (ou redans si step), trous, casse, petits écarts d'angle
    run(names, x0, z0, x1, z1, { seg, skip = 0, jitter = 0, post = null, y = null, broken = null, brokenP = 0, seed = 0, step = false } = {}) {
      const L2 = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(L2 / seg)), yaw = Math.atan2(-(z1 - z0), x1 - x0);
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n, ax = x0 + (x1 - x0) * t0, az = z0 + (z1 - z0) * t0, bx = x0 + (x1 - x0) * t1, bz = z0 + (z1 - z0) * t1;
        const mx = (ax + bx) / 2, mz = (az + bz) / 2, r = hash2(i + seed, seed * 3 + 1);
        if (post) ctx.put(post, ax, az, { y: y ?? gAt(ax, az), rotY: yaw });
        if (r < skip) continue;
        const ya = y ?? gAt(ax, az), yb = y ?? gAt(bx, bz), slope = Math.atan2(yb - ya, L2 / n);
        const name = broken && r < skip + brokenP ? broken : names[(i + seed) % names.length];
        ctx.put(name, mx, mz, step ? { y: Math.min(ya, yb) - 0.08, rotY: yaw + (hash2(seed, i) - 0.5) * jitter } : { y: (ya + yb) / 2, rotY: yaw + (hash2(seed, i) - 0.5) * jitter, tiltZ: slope });
      }
    },
    // épave PSX statique posée sur le sol (tangage, roulis), froissable par les explosions
    wreck({ model, x, z, yaw = 0, sink = 0, roll = 0, tint, shadow = true }) {
      b.colliders.push(psx.carStatic(root, model, x, 0, z, { rotY: yaw, sink, roll, tint, ground: gAt }));
      if (shadow) foot.push({ x, z, yaw, hl: 2.9, hw: 1.35, a: 0.68 });
    },
    // objet du kit procédural : { k: 'lamp', x, z, yaw, ... } ; y = sol (ou point bas avec low: r)
    // ou pièce PSX : { psx: 'wood_pile', x, z, yaw }. foot: empreinte (a: 0 = dégagement sans ombre), then: posé seulement si celui-ci l'est
    decor(d) {
      if (d.clear && !ctx.clear(d.x, d.z, d.clear)) return;
      const k = d.psx ? null : KIT[d.k], f = d.walk ? hAt : gAt, y = d.y ?? (d.low ? ctx.low(f, d.x, d.z, d.low) : f(d.x, d.z));
      if (d.psx) ctx.put(d.psx, d.x, d.z, { rotY: d.yaw || 0, y });
      else if (d.k === 'tree' && fir) {
        const sc = d.scale ?? 1, seed = d.seed ?? 0;
        firs.push({ x: d.x, y, z: d.z, h: 6.2 * sc * (0.85 + 0.3 * hash2(seed, 9)), rot: hash2(seed, 4) * 6.28, v: seed });
        b.colliders.push([d.x, y + 1.3 * sc, d.z, 0.16 * sc, 1.3 * sc, 0.16 * sc, 0]);
      } else if (d.k === 'bush' && fir) {
        const seed = d.seed ?? 0; bushes.push({ x: d.x, y, z: d.z, h: (d.scale ?? 1) * (0.8 + 0.4 * hash2(seed, 5)), rot: hash2(seed, 6) * 6.28, v: seed });
      } else {
        if (d.k === 'lamp' && night) { d = { ...d, lit: true }; lights.push({ x: d.x + (d.dir ?? 1) * 1.35, y: y + 5.15, z: d.z }); }
        k.make(b, d.x, y, d.z, d); onKit?.(d.k);
      }
      const fp = d.foot ?? k?.foot;
      if (fp) foot.push({ x: d.x, z: d.z, yaw: d.yaw || 0, ...fp });
      if (d.then) ctx.decor(d.then);
    },
  };

  return ctx;
}

// Rangée de façades le long d'une rue (côté side, façade en x), modules de largeur tirée au sort.
function streetRow(b, gAt, { side, x, depth = 7, z0, z1, w = [5, 4], h = [7, 7], shop = 0.5, escape = 0.4, seed = 1 }) {
  let z = z0;
  while (z < z1) {
    let wd = Math.min(z1 - z, w[0] + hash2(seed, side) * w[1]); if (z1 - z - wd < 3) wd = z1 - z;
    const ya = gAt(side * x, z), yb = gAt(side * x, z + wd);
    building(b, { x0: side > 0 ? x : -x - depth, x1: side > 0 ? x + depth : -x, z0: z, z1: z + wd, y0: Math.min(ya, yb) - 0.3, h: h[0] + hash2(side, seed) * h[1], side, seed: seed++, shop: Math.abs(yb - ya) < 0.8 && hash2(seed, 5) < shop, escape: hash2(seed, 2) < escape });
    z += wd;
  }
}

function contactList(def, foot) {
  const out = [...foot];
  for (const c of def.covers || []) { const f = coverFoot(c); if (f) out.push(f); }
  for (const [x, z] of def.barrels || []) out.push({ x, z, yaw: 0, hl: 0.55, hw: 0.55, a: 0.4 });
  return out;
}
// ombre de contact : ellipse douce peinte dans la carte de marquages (tient lieu d'ombre en qualité économie)
function paintContact(x, P, list) {
  for (const { x: cx, z: cz, yaw, hl, hw, a } of list) {
    if (!(a > 0)) continue;
    x.save(); x.translate(P.x(cx), P.z(cz)); x.rotate(-yaw); x.scale(P.s(hl), P.s(hw));
    const g = x.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, `rgba(12,11,10,${a})`); g.addColorStop(0.55, `rgba(12,11,10,${a * 0.8})`); g.addColorStop(1, 'rgba(12,11,10,0)');
    x.fillStyle = g; x.beginPath(); x.arc(0, 0, 1, 0, 7); x.fill(); x.restore();
  }
}

// Herbe qui a repoussé ici et là : touffes groupées (fraîches ou sèches), surtout le long des bords des zones praticables
// (bordures, pieds de murs), jamais dans un collider, et en prairies dans les endroits dégagés.
// def.grass = { count, seed, dry (part sèche), areas? [x0, z0, x1, z1][], open (part des points dégagés en prairie, 0-1), dens (touffes/m² en prairie) }
export function grassPatches({ count = 120, seed = 1, dry = 0.4, areas, open = 0, dens = 1.6 }, nav, colliders) {
  const rects = areas || nav?.walkable || [], out = [];
  out.patches = [];
  if (!rects.length) return out;
  const blocked = (x, z) => colliders.some(([cx, , cz, hx, , hz, ry]) => {
    const c = Math.cos(ry || 0), s = Math.sin(ry || 0), dx = x - cx, dz = z - cz;
    return Math.abs(dx * c - dz * s) < hx + 0.25 && Math.abs(dx * s + dz * c) < hz + 0.25;
  });
  for (let i = 0; i < count; i++) {
    const [x0, z0, x1, z1] = rects[Math.floor(hash2(i, seed) * rects.length) % rects.length];
    let x = x0 + hash2(seed, i) * (x1 - x0), z = z0 + hash2(i, seed + 7) * (z1 - z0);
    if (hash2(i, seed + 1) < 0.55) { // le long d'un bord : l'herbe pousse là où personne ne marche
      const e = Math.floor(hash2(i, seed + 2) * 4), m = 0.2 + hash2(i, seed + 3) * 0.7;
      if (e === 0) x = x0 + m; else if (e === 1) x = x1 - m; else if (e === 2) z = z0 + m; else z = z1 - m;
    }
    if (blocked(x, z)) continue;
    const k = 6 + Math.floor(hash2(i, seed + 4) * 7), R = 0.45 + hash2(i, seed + 5) * 0.8, p = hash2(i, seed + 6) < dry ? 'grass_dry' : 'grass_medium_02';
    out.patches.push({ x, z, R });
    for (let j = 0; j < k; j++) {
      const a = hash2(j, i + seed) * 6.283, d = R * Math.sqrt(hash2(i + seed, j)), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
      if (blocked(px, pz)) continue;
      out.push({ p, x: px, z: pz, v: [3, 4, 0][j % 3], h: (0.8 + hash2(i, j + 9) * 0.5) * (1.15 - 0.4 * d / R), yaw: a * 3, shadow: false }); // variantes légères (200-300 tris) ; la tache au sol fait la lecture de loin
    }
  }
  // prairies dans les endroits dégagés : grille de 3 m, on garde les points loin de tout obstacle et des bords
  if (open > 0) {
    const clear = (x, z) => { let m = 1e9; for (const [cx, , cz, hx, , hz, ry] of colliders) {
      const c = Math.cos(ry || 0), s = Math.sin(ry || 0), dx = x - cx, dz = z - cz;
      const qx = Math.max(Math.abs(dx * c - dz * s) - hx, 0), qz = Math.max(Math.abs(dx * s + dz * c) - hz, 0); m = Math.min(m, Math.hypot(qx, qz));
    } return m; };
    const edge = (x, z) => { let m = 0; for (const [x0, z0, x1, z1] of rects) if (x > x0 && x < x1 && z > z0 && z < z1) m = Math.max(m, Math.min(x - x0, x1 - x, z - z0, z1 - z)); return m; };
    const seen = new Set();
    for (const [x0, z0, x1, z1] of rects) for (let gx = Math.ceil(x0 / 3) * 3; gx < x1; gx += 3) for (let gz = Math.ceil(z0 / 3) * 3; gz < z1; gz += 3) {
      const key = gx + ',' + gz; if (seen.has(key)) continue; seen.add(key);
      if (hash2(gx * 1.7 + seed, gz) > open) continue;
      const x = gx + (hash2(gz, gx + seed) - 0.5) * 2.4, z = gz + (hash2(gx + seed, gz * 1.3) - 0.5) * 2.4;
      const o = Math.min(clear(x, z), edge(x, z) + 0.8);
      if (o < 2.2) continue;
      const R = Math.min(o - 0.6, 1.3 + hash2(x, z + seed) * 1.6), dryM = hash2(z, x + seed) < dry, n = Math.round(R * R * dens);
      out.patches.push({ x, z, R, m: 1 });
      for (let j = 0; j < n; j++) {
        const a = hash2(j, x * 3 + z) * 6.283, d = R * Math.sqrt(hash2(x * 3 + z, j)), px = x + Math.cos(a) * d, pz = z + Math.sin(a) * d;
        out.push({ p: (hash2(j, z) < 0.25) !== dryM ? 'grass_dry' : 'grass_medium_02', x: px, z: pz, v: [4, 1, 3][j % 3], h: (0.85 + hash2(z, j + 9) * 0.55) * (1.15 - 0.35 * d / R), yaw: a * 3, shadow: false });
      }
    }
  }
  return out;
}
