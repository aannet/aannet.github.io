# HOWTODEV — rules learned the hard way

Each rule comes from a real bug or a measured slowdown in this project. Read before touching the matching area.

## Animation

- **Looping clips must end in `_Loop`.** `Model.play()` picks `LoopRepeat` from the name (`/_Loop$/`). A generated clip named `GuardRun` played once and froze after a cycle.
- **Stop what you fade out.** `crossFadeFrom` leaves the old action running at weight 0; `play()` now stops the action before the previous one. Don't bypass `play()` with raw `mixer.clipAction().play()`.
- **Quaternius clips sit ~4.5 cm low** (toe bone at −0.03 m in idle/jab/guard vs +0.016 in bind pose). Characters are lifted once by `FOOT_LIFT` in `character.js`; generated poses (Guard, Kick) are aligned on `Idle_Loop`, never on the bind pose. Measure toe height (`ball_l/ball_r` world Y over several frames) before and after any pose change.
- **Mixing clips from two packs:** UAL2 clips carry constant position/scale tracks that impose UAL2 proportions. They are filtered at load (`assets.js`, `isConst`); keep root and pelvis tracks.
- **Pose a character as soon as it appears.** During intro cards game time is frozen and `update()` doesn't run: a freshly spawned enemy stayed in T-pose until its first clip. `spawn()` plays a clip and calls `mixer.update(0)`.
- **Generated clips = composition of existing tracks** (legs from one clip, arms from another). Freezing the whole upper body made John hunch; freeze only what must stay (arms), keep the spine moving.

## Game state

- **Resetting a state = resetting all of its flags.** `restartZone()` once set `state = 'free'` but left `downSent = true`, so the next death never opened a menu. When adding a flag to the hero or an enemy, add it to `restartZone()` and to the continue path in `main.js`.
- **Two events in the same tick:** the boss can die while John is already falling with hp ≤ 0. Victory wins (`bossDown` revives John at 1 hp). Check every "end" path (stage clear, game over, K.O.) against the others.
- **Pausing must silence ongoing actions** (charge rumble, glow, zoom). Anything started with a loop or an oscillator needs a stop on pause and on stage end.
- **End screens must be reachable from every input**: touch, keyboard (P / Esc / Enter) and gamepad (Start). `togglePause` validates the end screen when it is shown.
- **Records:** compare with `>` and return a boolean; equal scores or a first run at 0 are not records.
- Entering `free` from another state resets `wasMoving`: one-shot effects keyed on "state changed" must not fire on re-entry.

## Input

- **Never use `click` for in-game buttons.** A second finger is a non-primary pointer and fires no `click`; players die while holding the D-pad. Use `tap()` in `main.js` (pointerup for touch, click as fallback for keyboard/mouse).
- CDP touch emulation can release the wrong finger: verify multi-touch logic with synthetic `PointerEvent`s (`isPrimary: false`) as well.

## Performance

Pending work, with measurements and fixes: [`PERF-BACKLOG.md`](PERF-BACKLOG.md).


- **No `updateMatrixWorld(true)` in per-character updates.** `renderer.render` does it; `getWorldPosition()` updates its own parent chain when you need a bone position mid-tick.
- **Physics bodies must be able to sleep.** Rolling cylinders (weapons) kept Rapier awake and tripled `world.step`. Give dynamic props angular/linear damping and skip `translation()`/`rotation()` reads when `isSleeping()`.
- **Only touch physics bodies you read back.** Debris sync only near the camera; an impulse given off-camera moves the body while its instance stays put. Gate impulses on the same range as the sync.
- **A spring beats a joint** for purely visual motion (lanterns): no bodies, no step cost.
- **Rapier is pinned to 0.19.3**: 0.21 remaps soft bodies on every step (~240 wasm↔JS calls, ~1 MB/s garbage) and is twice the download. Re-measure before upgrading.
- **Precompile every shader at load** with `renderer.compileAsync` and temporarily add off-scene objects (inactive enemies, health bars). A plain `render()` only compiles what the frustum sees; first appearances stuttered 20–100 ms on Android.
- **Shared geometry for spawned pieces**; never `new *Geometry` in a hit or break path without disposing it.
- **No per-frame allocations in loops** (`[a, ...b]`, `filter`, object literals, closures). Index loops, reuse module-level vectors.
- **Particle buffers:** upload (`needsUpdate`) and draw only when something is alive.
- **Load in parallel** (Rapier, lil-gui, GLBs) and keep web fonts non-blocking (`media="print"` swap).
- CSS effects: full-screen layers with `mix-blend-mode` or animated children of `filter` parents cost compositor time on phones. Keep them on screens where the game is frozen (title, pause, game over) or behind `display: none`.

## Sound

- Physical sounds = samples (`tools/sfx/build_sprite.py` rebuilds the sprite and `js/sfxmap.js`); synthesis only for energy/UI. Pure oscillator hits sound like 80s beeps whatever the tuning.
- Always vary (random variant, ±8 % pitch/volume) and position (`sfx.at(x).thud()`); the same sample twice in a row is what makes a game sound cheap.
- UI sounds stay quiet; heavy hits duck the music (`onDuck`).

## Decor

- **Decor that looks usable must be usable.** Parked hover bikes read as pickups or rideable vehicles; players tried and nothing happened, so they were removed. Static set dressing stays generic (bins, benches, machines) or gets a real interaction.

- Underground = no rain. Localized effects (leaks over puddles) beat a full-screen shader re-tinted: the metro drips read as rain.

- **Imported vertex colors are sRGB**: convert to linear (`** 2.2`) before merging with `THREE.Color`-tinted geometry, or they come out washed out.
- **meshopt quantization moves scale/offset to the node**: apply `mesh.matrixWorld` to the geometry before merging. `gltf-transform optimize` joins meshes by default: pass `--join false --flatten false` to keep them separate.

- **Many small moving things → vertex shader** (falling leaves, rain): state in instance attributes, motion from uniforms (time, camera, wind, character positions). CPU state only for what reacts individually (ground leaves), recycled around the camera.
- **No outline on geometry deformed in a shader** (swaying crowns): the outline mesh would not follow.
- **Long music = streamed `<audio>`** into WebAudio, never `decodeAudioData` (≈50 MB per 2-min stereo track). AAC for iOS (no Ogg).

## Text

- All player-facing text is English. Never compare `textContent` with a literal; drive UI from state variables.

## Releases

- **Bump `js/version.js` on every push** (semver: PATCH fixes, MINOR features/content, MAJOR 1.0 = full game) and add a line to `CHANGELOG.md`. The title screen shows it, so a tester can tell which build they run.

## Testing

- Regenerate the local page with `bash /home/claude/tools/mktest.sh`, serve `/home/claude/serve` on :8123, run the Playwright scripts in `/home/claude/tools` (`five.py`, `metro.py`).
- A fix is done when its repro scenario passes, not when the code looks right.
