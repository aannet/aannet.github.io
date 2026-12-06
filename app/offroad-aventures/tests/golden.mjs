// Empreinte de la génération : une même graine doit donner exactement la même île (liens #ile-N partagés).
// node tests/golden.mjs          → compare avec tests/golden.json
// node tests/golden.mjs --update → réenregistre (seulement après un changement voulu de la génération)
import { readFileSync, writeFileSync } from 'node:fs';
import { generate, W, H, TT, MUDS, ROCK, CORN } from '../js/world/terrain.js';

const SEEDS = [48213, 99920, 2024, 31337, 12345, 55555, 777, 1, 2, 3, 4, 5, 42, 100, 2026];
const fnv = a => { let h = 2166136261; const u = a instanceof Uint8Array ? a : new Uint8Array(a.buffer, a.byteOffset, a.byteLength); for (let i = 0; i < u.length; i++) { h ^= u[i]; h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
const txt = o => new TextEncoder().encode(JSON.stringify(o, (k, v) => typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v));
const snap = () => ({
  H: fnv(H), TT: fnv(TT), geo: fnv(W.geo.col), pos: fnv(W.geo.pos),
  mud: fnv(txt(MUDS.map(M => [M.cx, M.cz, M.R, fnv(M.soft), fnv(M.depth)]))),
  rock: ROCK.on ? fnv(ROCK.hgt) : '-', corn: CORN.on ? fnv(new Float32Array(CORN.hg.map(v => v === v ? v : -999))) : '-',
  world: fnv(txt({ sp: W.spawn, b: W.bridge && [W.bridge.cx, W.bridge.cz, W.bridge.LA, W.bridge.LB], f: W.ford && [W.ford.x, W.ford.z], pk: W.planks && [W.planks.cx, W.planks.cz] })),
  contract: fnv(txt(W.contract && { d: W.contract.dock, c: W.contract.camp, j: W.contract.jer.map(j => [j.x, j.z]), v: W.contract.views.map(v => [v.x, v.z]) })),
  obst: fnv(txt(W.obstacles.map(o => [o.x, o.z, o.r]))), anchors: fnv(txt(W.anchors.map(a => [a.x, a.z]))), mead: fnv(txt([W.meadows.map(m => [m.x, m.z, m.r]), W.hidden.map(o => [o.x, o.z, o.r, o.h, o.k])])), decor: fnv(txt(Object.values(W.decor).map(l => l.map(d => [d.x, d.z]))))
});
const file = new URL('./golden.json', import.meta.url), cur = {};
const t0 = performance.now();
for (const sd of SEEDS) { generate(sd); cur[sd] = snap(); }
const ms = (performance.now() - t0) / SEEDS.length;
if (process.argv.includes('--update')) { writeFileSync(file, JSON.stringify(cur, null, 1)); console.log(`empreinte enregistrée (${SEEDS.length} îles, ${ms.toFixed(0)} ms/île)`); }
else {
  const ref = JSON.parse(readFileSync(file, 'utf8')); let bad = 0;
  for (const sd of SEEDS) { const d = Object.keys(ref[sd]).filter(k => ref[sd][k] !== cur[sd][k]); if (d.length) { bad++; console.log(`ÉCHEC  île ${sd} : ${d.join(', ')} différent(s)`); } }
  console.log(bad ? `${bad}/${SEEDS.length} îles modifiées` : `${SEEDS.length}/${SEEDS.length} îles identiques (${ms.toFixed(0)} ms/île)`);
  process.exitCode = bad ? 1 : 0;
}
