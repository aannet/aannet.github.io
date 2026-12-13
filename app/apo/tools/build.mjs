import * as esbuild from 'esbuild';
import { inventoryPlugin } from './inventory.mjs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
// racine du dépôt déduite de l'emplacement du script ; modules npm : ceux du dépôt, sinon APO_NODE_MODULES
const R = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const NP = [resolve(R, 'node_modules'), process.env.APO_NODE_MODULES || '/home/claude/tools/node_modules'];
await esbuild.build({
  entryPoints: [R + '/src/main.js'], bundle: true, format: 'iife', minify: true, target: 'es2020',
  outfile: R + '/game.js', nodePaths: NP, legalComments: 'none', logLevel: 'warning',
});
// second bundle : bibliothèque des textures et modèles, chargée à la demande depuis l'accueil (balise script au clic)
await esbuild.build({
  entryPoints: [R + '/src/library.js'], bundle: true, format: 'iife', minify: true, target: 'es2020',
  outfile: R + '/library.js', nodePaths: NP, legalComments: 'none', logLevel: 'warning',
  plugins: [inventoryPlugin(R)],
});
// anti-cache (v0.34.1) : index.html charge game.js?v=<VERSION> ; GitHub Pages garde les fichiers ~10 min, une version publiée
// n'arrivait sur le téléphone qu'avec un rechargement forcé
{
  const { readFileSync, writeFileSync } = await import('node:fs');
  const V = /VERSION = '([^']+)'/.exec(readFileSync(R + '/src/config.js', 'utf8'))[1], f = R + '/index.html';
  const s = readFileSync(f, 'utf8'), t = s.replace(/src="game\.js(\?v=[^"]*)?"/, `src="game.js?v=${V}"`);
  if (t !== s) writeFileSync(f, t);
}
