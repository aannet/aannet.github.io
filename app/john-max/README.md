# John Max

*NO PAST. NO LIMIT.* A 2.5D beat'em up playable in a mobile browser. Art direction inspired by *Replaced* (pixel art, rainy night, neon). Hero sheet: [`docs/john-max.md`](docs/john-max.md). Three.js + Rapier, native ES modules, no build step.

**Before changing code, read [`docs/HOWTODEV.md`](docs/HOWTODEV.md)**: rules learned from past bugs and measured slowdowns. Pending optimizations: [`docs/PERF-BACKLOG.md`](docs/PERF-BACKLOG.md). Parked ideas: [`docs/IDEAS.md`](docs/IDEAS.md). Versions: [`CHANGELOG.md`](CHANGELOG.md) (current version in `js/version.js`, shown on the title screen).

## Running

- Start with the PLAY button (or Enter). Fullscreen on first tap. For instant fullscreen, browser menu → "Add to Home screen" (manifest `display: fullscreen`, landscape).
- Online: push the folder to `aannet.github.io/app/<name>/` and open the URL on the phone.
- Locally: `npx serve .` (or `python3 -m http.server`), then open `http://localhost:3000`. `file://` does not work (ES modules).
- `?stage=2` opens the metro stage directly.

## Controls

The HELP button on the title screen lists everything.

- **Touch:** fixed D-pad bottom left (a touch anywhere on the left half is read relative to its center), PUNCH (hold: Charged Punch), KICK, JUMP, DODGE (invincible roll), UP (smash, full gauge), ❚❚ pause.
- **Gamepad:** left stick or D-pad, X punch (hold: charge), LB / RT kick, A jump, B / RB roll, Y smash, Start pause, Select settings.
- **Keyboard:** arrows or WASD / ZQSD, J punch (hold: charge), H / B kick, Space jump, L / Shift roll, K smash, P / Esc pause, G settings.

## Combat

- **Combo:** jab, cross, hook (the hook knocks down). KICK after a jab or cross is a finisher that knocks down; a standalone kick staggers and breaks through an attacking enemy's armor. With the bat: 2 heavy swings.
- **Telegraphs:** every enemy glows red (with a beep) before striking, for a minimum time per type (thug ~0.38 s, knife 0.28 s, brute 0.45 s, bosses 0.28-0.32 s). Light hits do not interrupt an enemy mid-attack, but a whiffed attack (recovery) can be punished with a jab.
- **Charged Punch:** hold PUNCH (0.35 s), John freezes shoulder back while orange energy builds, the cross fires on release. Damage, knockback and a ranged shockwave scale with the charge; slow-mo at full charge.
- **Smash:** full special gauge → UP. Invincible windup, 40 damage, cyan/violet lightning on impact, breaks every breakable within 3 m and launches nearby enemies; it even floors bosses. The gauge fills twice as slowly as before: one smash every couple of waves.
- **Grab:** walk into an enemy and John grabs him on contact (approaching, stunned, early wind-up or whiffed attack). PUNCH throws forward, UP throws behind; a thrown enemy bowls over others.
- **Air:** reduced air control, one air strike per jump (knocks down, catches airborne enemies — juggle).
- **Roll:** stick direction, invincible for 75 % of its duration, cancels the end of an attack or a charge.
- **Knockdown:** three hits taken within 4 s (or a heavy hit) floors John; he drops his weapon and gets up with 1 s of invincibility.
- **Weapons:** walk over them: bat (heavy), iron pipe (fast), road sign (wide, slow). They break with use and respawn later. **Trash can:** PUNCH next to one lifts it, PUNCH throws it forward, UP behind.
- Input buffer runs in game time: presses during hitstop or slow-mo are not lost.

## Enemies

Data-driven in `js/enemy.js` (`TYPES`), each role with its own rim color; an intro card shows the first time a type appears.

- **Thug:** telegraphed punch.
- **Rusher** (yellow): lines up, glows, charges and knocks John down. Roll or jump; stunned ~0.9 s afterwards.
- **Brute:** bigger, iron pipe, immune to light hits, cannot be grabbed, his swing knocks down. Use the hook, a weapon, a charge or the smash (a kick only staggers him).
- **Thrower** (green): keeps her distance, changes lanes, throws bottles at where John is.
- **Knife punk** (magenta, metro): fast, two slashes chained half the time, does not knock down.
- **Bosses ONI and KAGE:** 3-hit combo, charge, jump with a ground shockwave (jump over the ring). While shrugging off hits they only take 30 % damage: strike when they are stunned (after each of their attacks, 5 hits max). Grabbable only when stunned. At half health they enrage and call in two adds. KAGE (metro) is faster and tougher than ONI.
- Attack tokens: 1 in melee, 2 from 3 enemies on.

## Game loop

- **Score:** damage × 10 × combo multiplier (+10 % per hit, ×3 max); KO 300, flashy KO (airborne, thrown, bowled) 600, boss 5000, bowling and trash-can hits give style bonuses. End of stage: time, HP and remaining-lives bonuses, ×0.5 per GAME OVER; S/A/B/C grade (thresholds in `stages.js`), per-stage and arcade records on the title screen.
- **Lives:** 3 per stage. At 0: GAME OVER, score reset, the zone restarts.
- **Arcade run:** STAGE CLEAR → STAGE 2 carries score, lives and HP over.
- **Food:** one crate per zone hides a ramen bowl (+30 HP).
- **Tips:** five contextual tips the first time (combo, red = about to strike, smash, charge, grab), with the relevant button pulsing.

## Stages

Each stage is data in `js/stages.js` (theme, zones, waves, pool, props, glass, weapons, music, grades, zone moods). 4 zones of 18 m: the camera locks on a zone until its waves are beaten, then GO opens the next one.

- **Stage 1 — Neo-Tokyo street:** night, rain, neon. Boss ONI.
- **Stage 3 — Shinjuku Gyoen park (test):** autumn dusk, wind gusts, swaying trees, falling maple leaves pushed by the fighters, ground leaves kicked up (`js/park.js`, `js/leaves.js`). Boss ONI.
- **Stage 2 — abandoned Kyū-Shinjuku metro:** grimy tiled walls (line stripe, 旧新宿 signs, torn posters, tags), 3D pillars, failing fluorescent tubes, red emergency lights, sunken track, dripping ceiling. A ghost train rushes past at each GO. Boss KAGE. Music transposed to E minor at 112 BPM.

## Living decor

- **No repetition:** 3 facade (street) / wall (metro) variants with increasing wear (cracks, rust, soot, peeling plaster, fallen tiles) rotate every 30 m; a front accent light changes hue each zone.
- **Unique props per zone** (`js/dressing.js`): street — glowing vending machines, ramen stall with curtain, lanterns and steam, trash bags, AC units, blinking roadwork barriers, scrolling ad screens, overhead cables; metro — benches (one broken), turnstiles, dead flickering vending machines, puddles reflecting the neon, LED departure boards, torn cables spitting sparks.
- **Physics debris** (`js/debris.js`): cans, papers and cardboard boxes (3 instanced meshes, Rapier bodies created asleep and damped) fly up when someone falls, rolls or smashes nearby, and the ghost train sweeps the metro platform. At most 8 woken by one blast; only bodies near the camera are read back.
- **Hover bikes** (Max Parata, voxel) parked along the street wall, merged into the decor mesh.
- **Swinging lanterns** at the ramen stall: a damped spring (no physics engine), pushed by characters passing under them, thrown bodies and blasts.
- **Background life:** a drone with blinking lights, a cat (street) or rats (metro) crossing, red/blue police lights sweeping the facade, rain splashes, floating dust.

## Kick

No free pack has one: `js/kick.js` generates the clip at load time from the guard pose — the whole body works (pelvis shifts back and down, torso leans back across 3 vertebrae with the neck compensating, arms counterbalance, and the support leg bends with its foot kept planted by two-bone IK).

## Impact effects

Atlas `assets/fx/fx.webp` (130 KB) cut from the provided "normal attack" sheet (`tools/fx/sheet.jpg`, script `tools/fx/make_atlas.py`), sprites in pools (`juice.js`, `FxPool`). Light hits: blue electric X, sparks, glow, dissolving pixels, fist trail. Heavy hits: orange star and flame, smoke; full charge scorches the ground; fire rings around the fist while charging. Weapons: cyan crescent arc, 4-point star, "circuit" dissolve. Roll and rusher charge: speed streak. Defeated enemies dissolve digitally. Size and duration adjustable in settings.

## Music

Recorded tracks by DavidKBD (*Pink Bloom Synthwave Music Pack*, CC BY 4.0), streamed through WebAudio (`<audio>` → gain → master, ducking on heavy hits), stage track and boss track crossfaded (`stages.js` `music.track` / `music.boss`). `js/music.js` keeps the original procedural soundtrack as a fallback for stages without a track.

## Sound effects

`js/audio.js`: hybrid. Physical sounds are CC0 Kenney samples packed in one sprite (`assets/sfx/sfx.mp3`, built by `tools/sfx/build_sprite.py`, map in `js/sfxmap.js`), with random variants, pitch/volume variation, stereo by screen position, per-location reverb and music ducking on heavy hits. Charge, smash, train and TV sounds stay synthesized.

## Settings

Pause › OPTIONS: sound, music, vibration, quality (360/540/720 lines), FPS counter. ADVANCED SETTINGS (or G / Select) opens the live game-feel panel (animation speed, hitstop, shake, knockback, buffer, effects…); "save settings" keeps them in the browser, "copy" exports JSON to paste into `js/config.js`.

## Architecture

| Module | Role |
|---|---|
| `config.js` | All game-feel parameters, collision groups |
| `time.js` | Fixed 60 Hz step, global `timeScale` (hitstop = 0, slow-mo) |
| `input.js` | Action layer: touch, gamepad, keyboard |
| `assets.js` / `kick.js` | GLB loading (meshopt), clips, generated kick |
| `model.js` | Quaternius rigged character: toon, skinned outline, rim, per-vertex outfit by dominant bone, AnimationMixer |
| `character.js` | Hero/enemy base: model, clips, kinematic capsule |
| `hero.js` / `enemy.js` | Combo + buffer; enemy types, token AI, telegraphs, bosses, bottles and shockwave (`Hazards`) |
| `combat.js` | Moves timed on clips, hit resolution, armor, score |
| `stage.js` / `stages.js` | Zones, waves, camera lock, GO, enemy pool, bosses, food, stage end; per-stage data |
| `level.js` / `decor.js` / `metro.js` / `dressing.js` | Playable street, physics, decor themes, unique props and background life |
| `juice.js` / `audio.js` / `music.js` | Shake, flash, impact effects; synthesized SFX; generated music |
| `breakables.js` / `weapons.js` | Crates, cans, glass panels; pickup weapons, throwable trash can |
| `ui.js` / `blobs.js` | DOM HUD, tips, cards, debug panel; instanced blob shadows |

## Optimization choices (deliberate tricks)

- Endless street at fixed cost: the decor is 30 m; two copies (same geometry and materials) leapfrog around the camera.
- Unique props merged into 1 vertex-colored toon mesh + 1 screen mesh + 1 additive glow mesh.
- Fixed enemy pool loaded at startup (≤4 on screen), inactive ones removed from the scene; characters culled on a fixed sphere.
- Rendered at 540 lines with MSAA, upscaled (2-3× fewer pixels than native); `pixelated` look at ≤360 lines.
- No shadow map (instanced blob shadows), no post-process (neon, glows, reflections are merged additive quads), rain fully in the vertex shader, facades painted in canvas textures.
- Double-sided transparent materials in a single pass (`forceSinglePass`), HUD portrait rendered once at load in a corner of the main canvas.
- Rapier 0.19.3 (0.21 allocates on every step), only read for awake bodies, damped weapons so they fall asleep, shared geometries, CCD only on thrown objects.
- All shaders precompiled at load (`compileAsync`, off-scene objects included); Rapier, lil-gui and models downloaded in parallel; non-blocking web fonts.
- Faded-out animation actions are stopped; constant UAL2 tracks are stripped at load (195 → ~66 tracks per clip).
- HUD bars use `scaleX`, pulses use opacity, glow filters limited to the buttons, title screen set to `display:none` after fading.

## Characters and animations

Quaternius models and clips (CC0), shared 65-bone skeleton with Unreal naming. To add clips:

```
npm i @gltf-transform/core@4 @gltf-transform/extensions@4 @gltf-transform/functions@4 meshoptimizer sharp fbx2gltf
npx FBX2glTF --binary --input "Animation Library[Standard]/Unreal Engine/AL_Standard.fbx" --output ual1_ue
node tools/convert-assets.mjs <UBC folder> ual1_ue.glb <UAL2_Standard.glb> assets/chars
```

Library 1 needs the "Unreal Engine" FBX (the Godot GLB uses an incompatible Rigify rig). The script bakes the FBX `Rig` node's ×100 scale and rotation onto the `root` bone. The `KEEP1` / `KEEP` lists pick the clips.
