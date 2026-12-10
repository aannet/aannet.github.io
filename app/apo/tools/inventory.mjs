// Inventaire des assets livrés (assets/), calculé au build pour la bibliothèque (src/library.js, module virtuel « apo:inventory »).
// Rien n'est écrit en dur : on liste les fichiers et on lit le JSON des GLB (nœuds, variantes, triangles).
import fs from 'node:fs';
import path from 'node:path';

const glbJson = (buf) => JSON.parse(buf.subarray(20, 20 + buf.readUInt32LE(12)).toString('utf8'));
// triangles d'un nœud et de ses enfants (primitives en triangles)
function tris(j, ni) {
  const n = j.nodes[ni]; let t = 0;
  if (n.mesh != null) for (const p of j.meshes[n.mesh].primitives) {
    if ((p.mode ?? 4) !== 4) continue;
    t += (p.indices != null ? j.accessors[p.indices].count : j.accessors[p.attributes.POSITION].count) / 3;
  }
  for (const c of n.children || []) t += tris(j, c);
  return t;
}
const roots = (j) => j.scenes[j.scene || 0].nodes;
const ko = (f) => fs.statSync(f).size;

export function inventory(root) {
  const A = (p) => path.join(root, 'assets', p), rel = (p) => 'assets/' + p;
  const out = { tex: [], props: [], fir: null, pack: null };
  for (const f of fs.readdirSync(A('tex')).filter((f) => /\.(webp|png|jpe?g)$/i.test(f)).sort())
    out.tex.push({ id: f.replace(/\.\w+$/, ''), file: rel('tex/' + f), bytes: ko(A('tex/' + f)) });
  for (const f of fs.readdirSync(A('props')).filter((f) => f.endsWith('.glb')).sort((a, b) => a.toLowerCase().localeCompare(b.toLowerCase()))) {
    const j = glbJson(fs.readFileSync(A('props/' + f))), id = f.slice(0, -4), vars = [];
    const walk = (ni) => { const m = /__(\d+)$/.exec(j.nodes[ni].name || ''); if (m) vars.push({ n: +m[1], tris: tris(j, ni) }); else for (const c of j.nodes[ni].children || []) walk(c); };
    roots(j).forEach(walk); vars.sort((a, b) => a.n - b.n);
    out.props.push({ id, file: rel('props/' + f), bytes: ko(A('props/' + f)), variants: vars });
  }
  if (fs.existsSync(A('fir/fir.json'))) {
    const d = JSON.parse(fs.readFileSync(A('fir/fir.json'), 'utf8')), variants = [];
    for (const [k, v] of Object.entries(d)) {
      let t = 0; for (const g of ['twig', 'trunk', 'bark']) if (v[g]) t += Buffer.from(v[g].idx, 'base64').length / (v[g].u32 ? 4 : 2) / 3;
      variants.push({ id: k, tris: t });
    }
    const tex = fs.readdirSync(A('fir')).filter((f) => f.endsWith('.webp')).sort().map((f) => ({ id: f.slice(0, -5), file: rel('fir/' + f), bytes: ko(A('fir/' + f)) }));
    out.fir = { file: rel('fir/fir.json'), bytes: ko(A('fir/fir.json')), variants, tex };
  }
  if (fs.existsSync(A('apo-assets.json'))) {
    const d = JSON.parse(fs.readFileSync(A('apo-assets.json'), 'utf8')), P = { file: rel('apo-assets.json'), bytes: ko(A('apo-assets.json')) };
    for (const k of ['male', 'female']) { const b = Buffer.from(d[k], 'base64'), j = glbJson(b); P[k] = { bytes: b.length, tris: roots(j).reduce((s, n) => s + tris(j, n), 0) }; }
    { const b = Buffer.from(d.anims, 'base64'), j = glbJson(b); P.anims = { bytes: b.length, clips: (j.animations || []).map((a) => a.name) }; }
    { const b = Buffer.from(d.psx, 'base64'), j = glbJson(b); P.psx = { bytes: b.length, pieces: roots(j).map((n) => ({ name: j.nodes[n].name, tris: tris(j, n) })) }; }
    out.pack = P;
  }
  return out;
}

// plugin esbuild : import INV from 'apo:inventory'
export const inventoryPlugin = (root) => ({
  name: 'apo-inventory',
  setup(b) {
    b.onResolve({ filter: /^apo:inventory$/ }, () => ({ path: 'inventory', namespace: 'apo-inv' }));
    b.onLoad({ filter: /.*/, namespace: 'apo-inv' }, () => ({ contents: 'export default ' + JSON.stringify(inventory(root)), loader: 'js' }));
  },
});
