import * as esbuild from 'esbuild';
await esbuild.build({
  entryPoints: ['/home/claude/apo/src/main.js'], bundle: true, format: 'iife', minify: true, target: 'es2020',
  outfile: '/home/claude/apo/game.js', nodePaths: ['/home/claude/tools/node_modules'], legalComments: 'none', logLevel: 'warning',
});
