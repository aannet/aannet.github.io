import * as esbuild from 'esbuild';
import { inventoryPlugin } from './inventory.mjs';
await esbuild.build({
  entryPoints: ['/home/claude/apo/src/main.js'], bundle: true, format: 'iife', minify: true, target: 'es2020',
  outfile: '/home/claude/apo/game.js', nodePaths: ['/home/claude/tools/node_modules'], legalComments: 'none', logLevel: 'warning',
});
// second bundle : bibliothèque des textures et modèles, chargée à la demande depuis l'accueil (balise script au clic)
await esbuild.build({
  entryPoints: ['/home/claude/apo/src/library.js'], bundle: true, format: 'iife', minify: true, target: 'es2020',
  outfile: '/home/claude/apo/library.js', nodePaths: ['/home/claude/tools/node_modules'], legalComments: 'none', logLevel: 'warning',
  plugins: [inventoryPlugin('/home/claude/apo')],
});
