# Changelog

Semver: PATCH = fixes, MINOR = feature or content, MAJOR = 1.0 when the full game ships. The version shown on the title screen comes from `js/version.js`.

## 0.13.3 — 2026-11-29

- Hover bikes removed from the street and the park: they looked like objects you could take or ride, and you couldn't.

## 0.13.2 — 2026-11-29

- Hover bikes parked in the park too (one in the first screen, one by the vending machine, one by the statue).

## 0.13.1 — 2026-11-29

- Hover bikes easier to spot: one in the very first screen (left of the hero), one per zone between the crates instead of behind props, colors brightened (the voxel palette was too dark under the night lights), stronger cyan underglow with a halo on the wall.

## 0.13.0 — 2026-11-29

- **Stage 3 (test): Shinjuku Gyoen park in autumn**, reachable from the title screen (PARK · TEST) and after stage 2 in an arcade run. Dusk sky and skyline painted in the backdrop (3 variants), hedge and iron fence, real trees whose crowns sway with the wind (vertex shader), park lamps, benches, bins, stone lantern.
- **Wind and maple leaves**: gusts every 4–9 s. Falling leaves (280, all in the vertex shader) drift with the wind and are pushed and swirled by the characters walking or flying through them. Ground leaves (160) fly up when someone runs, rolls, falls or lands a heavy hit, and skitter away in gusts.
- **Music**: DavidKBD, Pink Bloom Synthwave Music Pack (CC BY 4.0). "Pink Bloom" in the street and the park, "Portal to Underworld" in the metro and for bosses, crossfaded. Streamed (AAC, 1.5 MB each), ducked under heavy hits; the procedural music stays as a fallback.
- **New title screen art.**
- **Credits** listed in the HELP screen.
- Skill progression saved in `docs/IDEAS.md`.

## 0.12.0 — 2026-11-29

- Three hover bikes (Max Parata, voxel) parked along the street wall, hovering above a cyan glow. Merged into the decor's toon mesh: no extra draw call, 163 KB for the three. The smooth (marching cubes) versions were tried and dropped: blobby and noisy under the outline.

## 0.11.2 — 2026-11-29

- No more rain in the metro: the ceiling drips used the rain shader over the whole screen. Now 5 leaks drip one drop at a time into their puddles, with a small splash.
- Removed the slow-motion on the last KO of a stage and on the boss KO (it broke the rhythm). Slow-mo stays on the full Charged Punch and the smash.
- Fixed: enemies could appear in T-pose for a moment when they spawned during an intro card.

## 0.11.1 — 2026-11-29

- **Grab triggers on contact**: walk into an enemy and John grabs him, even slightly off-lane or walking diagonally. Works on enemies approaching, stunned, at the start of their wind-up or recovering from a whiffed attack. Waiting enemies no longer back away when John rushes them. Before, the enemy you walked to was usually the one already attacking, so grabs fired about 1 time in 10; scripted test: 6/6.

## 0.11.0 — 2026-11-29

- Worn vending machines: greasy glass with dirty drips, rust streaks from screws and joints, kick grime at the bottom, dents, scratches, faded or torn stickers, marker tags, cracked glass, chipped edges. 5 variants (the 2 dead metro machines are the most damaged), one canvas atlas, one draw call for all machines.

## 0.10.1 — 2026-11-29

- The red telegraph no longer sounds like a gun being cocked: it is now a low swish rising (the enemy winding up). Gauge-ready, refusal and pickup sounds lose their metal click / knife draw.

## 0.10.0 — 2026-11-29

- **Sound effects reworked** (hybrid): CC0 Kenney samples for everything physical (punches, kicks, falls, swishes, wood, glass, metal, trash cans), synthesis kept for energy (charge, smash) and toned down for UI (gauge ready, refusal, red telegraph is now a dry metal click instead of a beep).
- 3–5 variants per sound, pitch and volume vary, never the same variant twice in a row.
- Stereo by on-screen position, reverb per location (dry street, tunnel echo in the metro), music ducks briefly under heavy hits.
- One 206 KB sprite (`assets/sfx/sfx.mp3`), downloaded in parallel at load.

## 0.9.0 — 2026-11-29

First numbered version. Summary of what exists:

- 2 stages (Neo-Tokyo street, abandoned Kyū-Shinjuku metro), 4 zones each, bosses ONI and KAGE, arcade run.
- Combat: jab/cross/hook combo, kick, Charged Punch, smash, jump attacks, roll, weapons, throwable trash cans.
- Fixed: **grabs now work in real fights**. Push into any enemy that is not attacking (instant when stunned, a short push when standing). Before, only stunned enemies within 0.78 m could be grabbed, and the jab pushback plus the short stun meant it almost never triggered.
- Fixed: **trash cans are easier to lift**: wider reach, and an enemy only blocks the lift when right in front of you. A glint and a first-time tip show a can is in reach.
- Guard run, CRT/glitch effects, physics debris, swinging lanterns, 11 bug fixes and a perf pass (see `docs/HOWTODEV.md`).
