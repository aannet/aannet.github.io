// extract | inject car textures (pour upscale)
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import fs from 'fs';
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const [mode] = process.argv.slice(2);
const SRC = '/home/claude/psx/glb/', OUT = '/home/claude/psx/glb_hd/', TEX = '/home/claude/work/sr/tex/';
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(TEX, { recursive: true });
for (const f of fs.readdirSync(SRC).filter((f) => f.endsWith('.glb') && f !== 'wheel.glb')) {
  const d = await io.read(SRC + f);
  const texs = d.getRoot().listTextures();
  texs.forEach((t, i) => {
    const p = TEX + f.replace('.glb', '') + '_' + i;
    if (mode === 'extract') fs.writeFileSync(p + '.png', t.getImage());
    else { t.setImage(fs.readFileSync(p + '_hd.png')); t.setMimeType('image/png'); }
  });
  if (mode !== 'extract') await io.write(OUT + f, d);
  console.log(f, texs.length);
}
