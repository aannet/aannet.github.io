# Performance backlog

Not done yet, from the perf audit of 2026-11-29 (quick wins already shipped, see `HOWTODEV.md`). Figures were measured on a desktop with swiftshader; expect ×5–6 on a mid-range Android. Re-measure before starting: the numbers may have moved.

## Bigger items

### 1. Instanced props and debris — ~0.5–1 ms CPU on mobile, 30–45 min
- **Where:** `js/level.js:152/155` (toonMesh + outline), `js/breakables.js:94`.
- **Problem:** each crate or trash can costs 2 draw calls (toon + outline): 22 of the 73 calls in zone 1. A broken crate spawns 6 plank meshes, so a smash on 5 crates adds 30 calls for 3–4 s.
- **Fix:** one `InstancedMesh` per type (crate, can, plank) for toon and outline, `frustumCulled = false`. Outline shader: `vec4 p = vec4(position + normal * t, 1.); #ifdef USE_INSTANCING p = instanceMatrix * p; #endif`. Keep an off-scene `Object3D` per prop for position (blobs, hits), then `compose` + `setMatrixAt` in `sync()`.
- **Expected:** ~73 → ~56 calls steady, no spike after a smash. Confidence 65 %.

### 2. Smash / Charged Punch frame spike — confidence 50 %
- **Where:** `js/hero.js:85`, `js/juice.js:240-252`, `index.html` (`#flash`, `#tear`).
- **Problem:** `electricBurst(p, 2.6)` grows boltRings to 9.9 m and rays to 7.8 m for a ~5.1 m tall view: 4 full-screen additive quads, mostly transparent fragments still blended. At the same time `#flash` and `#tear` are full-screen `mix-blend-mode: screen` at native resolution.
- **Fix:** rings as camera-facing `Mesh(RingGeometry)` instead of square sprites (only the ring is rasterized, ~−80 % fill). Drop `mix-blend-mode` on `#flash` / `#tear`, plain alpha looks close on a night scene.
- Part of the spike lands during hitstop, so the gain may be invisible.

### 3. Permanent CSS layers over the canvas — ~0.3–1 ms GPU (estimate), confidence 45 %
- **Where:** in-game `.vignette` (`index.html`) with infinite `vflicker`; `upReady`, `hint`, `spPulse`, `lowSig`, `lowHp` animating children of `filter: drop-shadow` parents (`.hexwrap.o` 292×245 px, `#status`).
- **Problem:** the vignette is a full-screen blended layer at native resolution (2.6 Mpx on a 2400×1080 screen vs 0.63 Mpx for the canvas). Animated children force the drop-shadow to be recomputed every frame.
- **Fix:** hide the in-game vignette and draw it in WebGL (full-screen quad, vertex colors, no texture, at 540p). Move `#btn-upper` into its own `.hexwrap.o` so the filtered surface is 70×62 px.
- Not measurable headless: test on a real phone (Chrome remote devtools, Rendering > Paint flashing / Layer borders).

## Small leftovers

- **Offline track stripping:** do the UAL2 constant-track filter in `tools/convert-assets.mjs` (gltf-transform) instead of at load: ~−0.8 MB on the 1.66 MB `anims_ual2.glb` (1.13 MB of it is accessor JSON).
- **Per-frame allocations still there:** `js/input.js:199` and `:228` (object + `filter` each frame), `js/enemy.js:189` (`filter` per tick while waiting for a token), `js/breakables.js:125/154/171/187` (`[...props]` + 32 `body.translation()` wasm calls per active attack tick → reverse index loops, read `p.mesh.position`).
- **Reverb:** the 3.2 s stereo convolver in `music.js` is costly on the audio thread. Watch for crackles on low-end phones; shorten the impulse to ~1.5 s if needed.
- **Facade textures:** 3 × 2048×288 ≈ 9 MB GPU. Fine for now; halve the width if memory becomes an issue.
