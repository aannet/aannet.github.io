# Credits

## Libraries

| Library | Version | License | Source |
|---|---|---|---|
| Three.js | 0.187.0 | MIT | https://threejs.org |
| Rapier (`@dimforge/rapier3d-compat`) | 0.19.3 | Apache-2.0 | https://rapier.rs |
| lil-gui | 0.21.0 | MIT | https://lil-gui.georgealways.com |
| Bangers font | — | SIL OFL 1.1 | Google Fonts |

## Assets

| Asset | Source | License |
|---|---|---|
| `assets/title.jpg`, `assets/icon-*.png` (John Max title screen, title set in CSS) | Provided by Alec | Project property |
| Russo One, Oswald fonts | Google Fonts | SIL OFL 1.1 |
| `assets/chars/male.glb`, `female.glb`, `hair_*.glb` | Quaternius, Universal Base Characters (Standard) — https://quaternius.com/packs/universalbasecharacters.html | CC0 |
| `assets/chars/anims_ual1.glb` | Quaternius, Universal Animation Library (Standard) — https://quaternius.com/packs/universalanimationlibrary.html | CC0 |
| `assets/chars/anims_ual2.glb` | Quaternius, Universal Animation Library 2 (Standard) — https://quaternius.com/packs/universalanimationlibrary2.html | CC0 |

GLBs are derived from the originals by `tools/convert-assets.mjs` (downsized textures, selected clips, meshopt compression). Decor, decor textures, effects atlas cut from a provided sheet, music and sounds are generated in code.

Add every new import here with its source and license.
