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
