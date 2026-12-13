import { VERSION } from './config.js';

// Banc de horde (?bench=1, ?bench=1&level=3) : lâche 30, 60 ou 100 marcheurs autour du héros au point de banc du niveau
// (def.bench, sinon le carrefour du niveau 1) et mesure, sur l'appareil,
// le temps de frame (moyenne, p95, part des frames lentes), le CPU de la logique (pas fixes + physique + visuels) et du rendu,
// le pic d'apparition, les draw calls et les triangles. Héros invulnérable, script du niveau suspendu, qualité figée. Résultat copiable.
const SPOT0 = { x: 0, z: 50 }; // carrefour du niveau 1 : ouvert dans les quatre directions
const WARM = 3, MEASURE = 8; // secondes

export function installBench(game, { restart }) {
  const ui = document.createElement('div');
  ui.id = 'bench';
  ui.style.cssText = 'position:fixed;left:8px;top:28%;z-index:50;background:rgba(10,12,14,.85);color:#e8e2d6;font:12px/1.35 system-ui,sans-serif;padding:8px 10px;border-radius:8px;max-width:min(92vw,420px);pointer-events:auto';
  for (const ev of ['pointerdown', 'touchstart', 'mousedown']) ui.addEventListener(ev, (e) => e.stopPropagation()); // le panneau ne pilote pas le héros
  ui.innerHTML = `<div id="bHead" style="font-weight:600;margin-bottom:4px">Banc de horde ▾</div>
    <div id="bBtns" style="display:flex;gap:6px;flex-wrap:wrap"></div>
    <pre id="bOut" style="white-space:pre-wrap;margin:6px 0 0;font:11px/1.35 ui-monospace,monospace;max-height:40vh;overflow:auto"></pre>`;
  document.body.appendChild(ui);
  const out = ui.querySelector('#bOut'), btns = ui.querySelector('#bBtns');
  ui.querySelector('#bHead').onclick = () => { const hide = btns.style.display !== 'none'; btns.style.display = out.style.display = hide ? 'none' : ''; }; // replier le panneau
  const btn = (label, fn) => { const b = document.createElement('button'); b.textContent = label; b.style.cssText = 'padding:6px 10px;border-radius:6px;border:0;background:#c9a22a;color:#111;font-weight:600'; b.onclick = (e) => { e.stopPropagation(); fn(); }; btns.appendChild(b); return b; };
  const lines = [header()];
  const show = (extra = '') => { out.textContent = lines.join('\n') + (extra ? '\n' + extra : ''); };
  show();
  let busy = false;
  const runSeq = async (ns) => {
    if (busy) return; busy = true;
    for (const n of ns) { lines.push(fmt(await run(game, n, restart, (s) => show(s)))); lines[0] = header(); show(); } // en-tête relu : préchauffe de la dernière passe
    busy = false;
  };
  for (const n of [30, 60, 100]) btn(String(n), () => runSeq([n]));
  btn('Auto', () => runSeq([30, 60, 100]));
  btn('Copier', () => { navigator.clipboard?.writeText(lines.join('\n')).then(() => show('(copié)'), () => show('(copie refusée : sélectionne le texte)')); });
  // mesures par frame : on enveloppe frame() et render() de cette instance
  const f0 = game.frame.bind(game), r0 = game.render.bind(game);
  game.frame = (dt) => { const t = performance.now(); f0(dt); BENCH.logic = performance.now() - t; };
  game.prof = new Prof();
  game.render = () => { const t = performance.now(); r0(); BENCH.render = performance.now() - t; game.prof.seg.rendu = BENCH.render; const i = game.renderer.info.render; BENCH.calls = i.calls; BENCH.tris = i.triangles; BENCH.tick?.(); };
}

const BENCH = { logic: 0, render: 0, calls: 0, tris: 0, tick: null };
// Profileur des à-coups (D-49) : temps par poste dans chaque frame (Game.frame / Game.tick appellent mark) ; le banc compare les frames
// lentes (> 20 ms) aux autres. Si le CPU du jeu ne bouge pas dans les frames lentes, l'à-coup vient d'ailleurs (GC, GPU, compositeur).
class Prof {
  constructor() { this.seg = {}; this.t = 0; }
  start() { this.seg = {}; this.t = performance.now(); }
  mark(k) { const n = performance.now(); this.seg[k] = (this.seg[k] || 0) + n - this.t; this.t = n; }
}

function header() {
  const gl = document.createElement('canvas').getContext('webgl2'), ext = gl?.getExtension('WEBGL_debug_renderer_info');
  const gpu = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : 'GPU inconnu';
  const lv = +new URLSearchParams(location.search).get('level') || 1;
  const pw = window.__apo?.lastPrewarm; // lu au moment du rapport (après la préchauffe de la dernière passe)
  return `APO v${VERSION} · niveau ${lv} · ${gpu} · ${innerWidth}×${innerHeight} dpr ${devicePixelRatio.toFixed(2)} · rendu ×${(window.__apo?.renderer.getPixelRatio() || 0).toFixed(2)}${pw ? ` · préchauffe ${pw.ms} ms (${pw.textures} textures, ${pw.programs} shaders)` : ''}`;
}

const sleepFrames = (pred) => new Promise((res) => { const f = () => (pred() ? res() : requestAnimationFrame(f)); requestAnimationFrame(f); });

async function run(game, n, restart, progress) {
  window.__apoNoAutoQ = true;
  // v0.34.3 : attendre la NOUVELLE partie. Le lancement est asynchrone (deux frames, puis préchauffe) : l'ancien test voyait l'état
  // « play » de la passe précédente, plaçait le héros et les zombies dans l'ancien niveau, puis la reconstruction les effaçait en
  // pleine mesure (héros ramené au départ, « pic d'apparition » de 4 s qui était en fait la reconstruction du niveau).
  const s0 = game.starts || 0;
  restart();
  await sleepFrames(() => (game.starts || 0) > s0 && game.state === 'play');
  game.director.update = () => {}; // script du niveau suspendu : seuls les marcheurs du banc comptent
  const pr = new URLSearchParams(location.search).get('pr'); if (pr) { game.renderer.setPixelRatio(+pr); game.basePR = +pr; } // &pr=1 : résolution réduite, pour isoler la charge GPU
  game.horde.on = false; // pas d'appel de horde pendant la mesure
  const q = new URLSearchParams(location.search), SPOT = q.get('z') ? { x: +(q.get('x') || 0), z: +q.get('z') } : game.def.bench || SPOT0; // &x=…&z=… : point au choix
  const h = game.hero; h.damage = () => {};
  const y = game.terrain.heightAt(SPOT.x, SPOT.z) + h.y0;
  // v0.34.0 : position logique aussi (sans elle, le pas suivant ramenait le héros au départ : tous les bancs tournaient au début du niveau)
  h.body.setTranslation({ x: SPOT.x, y, z: SPOT.z }, true); h.body.setNextKinematicTranslation({ x: SPOT.x, y, z: SPOT.z }); h.pos.set(SPOT.x, y - h.y0, SPOT.z);
  await sleepFrames(() => true); await sleepFrames(() => true);
  const where = `x ${h.pos.x.toFixed(0)} z ${h.pos.z.toFixed(0)}`, sMeasure = game.starts; game.hud.toast(`Banc v${VERSION} : ${where}`); // vérifiable à l'écran
  game.grid.compute(SPOT.x, SPOT.z);
  // positions atteignables sur une couronne de 12 à 26 m
  const grp = game.director.group('bench'), spots = [];
  for (let k = 0; spots.length < n && k < n * 60; k++) {
    const a = Math.random() * Math.PI * 2, r = 12 + Math.random() * 14, x = SPOT.x + Math.cos(a) * r, z = SPOT.z + Math.sin(a) * r;
    const i = game.grid.idx(x, z); if (i >= 0 && game.grid.dist[i] > 0) spots.push([x, z]);
  }
  // apparition : pic de frame mesuré sur les 30 frames qui suivent
  let spike = 0, frames = 0;
  BENCH.tick = () => { frames++; };
  const t0 = performance.now(), prog0 = game.renderer.info.programs?.length || 0;
  spots.forEach(([x, z], i) => game.spawn(['walker', x, z, i % 3 === 0], grp));
  const spawnMs = performance.now() - t0;
  let last = performance.now();
  await new Promise((res) => { BENCH.tick = () => { const now = performance.now(); spike = Math.max(spike, now - last); last = now; if (++frames > 30) res(); }; });
  const newProg = (game.renderer.info.programs?.length || 0) - prog0; // shaders compilés pendant le pic : s'il y en a, c'est lui
  // chauffe puis mesure
  const S = { dt: [], logic: [], render: [], phys: [], calls: [], tris: [], seg: [], casters: [] };
  await new Promise((res) => {
    let tStart = performance.now(), prev = tStart;
    BENCH.tick = () => {
      const now = performance.now(), el = (now - tStart) / 1000;
      if (el > WARM) { S.dt.push(now - prev); S.logic.push(BENCH.logic); S.render.push(BENCH.render); S.phys.push(game.phys?.stepMs || 0); S.calls.push(BENCH.calls); S.tris.push(BENCH.tris); S.seg.push({ ...game.prof.seg }); S.casters.push(game.enemies.reduce((k, e) => k + (e._shadowOn ? 1 : 0), 0)); }
      prev = now;
      if ((frames++ & 15) === 0) progress(`N=${n} : ${el < WARM ? 'chauffe' : 'mesure'} ${Math.max(0, Math.ceil(WARM + MEASURE - el))} s`);
      if (el > WARM + MEASURE) res();
    };
  });
  BENCH.tick = null;
  const alive = game.enemies.filter((e) => e.encounter === grp && !e.dead).length;
  window.__apoNoAutoQ = false;
  if (game.starts !== sMeasure) throw new Error('niveau relancé pendant la mesure'); // garde-fou
  return { n: spots.length, alive, spawnMs, spike, where, newProg, ...summarize(S) };
}

const avg = (a) => a.reduce((s, v) => s + v, 0) / Math.max(1, a.length);
const pct = (a, p) => { const b = [...a].sort((x, y) => x - y); return b[Math.min(b.length - 1, Math.floor(b.length * p))] || 0; };
function summarize(S) {
  // à-coups : postes en hausse dans les frames lentes par rapport aux frames normales
  const slowI = [], fastI = []; S.dt.forEach((d, i) => (d > 20 ? slowI : fastI).push(i));
  const keys = new Set(); S.seg.forEach((o) => Object.keys(o).forEach((k) => keys.add(k)));
  const mean = (I, k) => I.length ? I.reduce((a, i) => a + (S.seg[i][k] || 0), 0) / I.length : 0;
  const cpu = (I) => [...keys].reduce((a, k) => a + mean(I, k), 0);
  const diffs = [...keys].map((k) => [k, mean(slowI, k) - mean(fastI, k)]).sort((a, b) => b[1] - a[1]).filter((d) => d[1] > 0.3).slice(0, 3);
  const hitch = slowI.length ? { n: slowI.length, cpuSlow: cpu(slowI), cpuFast: cpu(fastI), diffs } : null;
  const fps = 1000 / avg(S.dt);
  return { hitch, casters: avg(S.casters), fps, p95: pct(S.dt, 0.95), slow: S.dt.filter((d) => d > 20).length / Math.max(1, S.dt.length), logic: avg(S.logic), render: avg(S.render), phys: avg(S.phys), calls: avg(S.calls), tris: avg(S.tris) };
}
function fmt(r) {
  const f = (v, d = 1) => v.toFixed(d);
  return `N=${r.n} (${r.alive} debout, ${r.where}) : ${f(r.fps)} fps · p95 ${f(r.p95)} ms · >20 ms ${f(r.slow * 100)} % · logique ${f(r.logic)} ms · rendu CPU ${f(r.render)} ms · phys ${f(r.phys)} ms · ${Math.round(r.calls)} draws · ${Math.round(r.tris / 1000)} k tri · apparition ${f(r.spawnMs, 0)} ms (pic ${f(r.spike, 0)} ms, shaders +${r.newProg}) · ombres ${f(r.casters, 0)}`
    + (r.hitch ? `\n   à-coups : ${r.hitch.n} frames > 20 ms, CPU jeu ${f(r.hitch.cpuSlow)} ms contre ${f(r.hitch.cpuFast)} ms` + (r.hitch.diffs.length ? ` ; en hausse : ${r.hitch.diffs.map(([k, d]) => `${k} +${f(d)}`).join(', ')}` : ' ; rien en hausse : hors CPU du jeu (GC, GPU, compositeur)') : '');
}
