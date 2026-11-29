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
| `assets/sfx/sfx.mp3` (punches, falls, wood, glass, metal, tin) | Kenney, Impact Sounds — https://kenney.nl/assets/impact-sounds (via the GitHub mirror Boyquotes/kenney-impact-sounds-for-godot) | CC0 |
| `assets/sfx/sfx.mp3` (cloth swishes, knife, click) | Kenney, RPG Audio — https://kenney.nl/assets/rpg-audio (via Boyquotes/kenney-rpg-audio-for-godot) | CC0 |
| `assets/music/pink-bloom.m4a`, `portal-to-underworld.m4a` | DavidKBD, Pink Bloom Synthwave Music Pack (01 Pink Bloom, 02 Portal to Underworld) — https://davidkbd.itch.io/pink-bloom-synthwave-music-pack (re-encoded to AAC 80 kb/s) | CC BY 4.0 |
| `assets/props/bikes.glb` (Scooter, Tracer, Gun Bike) | Max Parata, Hover Bike Asset Pack — https://maxparata.itch.io/hover-bike (voxel versions, converted by `tools/bikes/convert_vox.py`) | Free for any project, commercial or not; not to be resold as assets; credit appreciated |
| `assets/chars/anims_ual2.glb` | Quaternius, Universal Animation Library 2 (Standard) — https://quaternius.com/packs/universalanimationlibrary2.html | CC0 |

GLBs are derived from the originals by `tools/convert-assets.mjs` (downsized textures, selected clips, meshopt compression). Decor, decor textures, effects atlas cut from a provided sheet, energy/UI sounds are generated in code (the procedural music in `js/music.js` remains as a fallback for stages without a track). `assets/sfx/sfx.mp3` is built by `tools/sfx/build_sprite.py` (mono, trimmed, normalized, one sprite).

Add every new import here with its source and license, and to the in-game credits (HELP screen, `index.html` `.credits`).
