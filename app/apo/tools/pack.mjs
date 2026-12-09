// Regroupe les GLB en base64 dans assets/apo-assets.json (l'hôte artifact refuse .glb)
import fs from 'fs';
const A = '/home/claude/apo/assets/';
const out = {}; for (const k of ['male', 'female', 'anims', 'psx']) out[k] = fs.readFileSync(A + k + '.glb').toString('base64');
fs.writeFileSync(A + 'apo-assets.json', JSON.stringify(out));
console.log('apo-assets.json', fs.statSync(A + 'apo-assets.json').size);
