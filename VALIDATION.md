# KILN DEEP stage 3 (finish): validation record

## Revision (review findings)

Four findings were reported against the accepted stage 3 build. Each one was reproduced from the
source before it was fixed. Only `src/game/overlay.ts` and `src/game/index.ts` changed, plus the
rebuilt `dist/` and these documents.

| Finding | Reproduced | Fix |
| --- | --- | --- |
| [high] Grapple ring drawn on the kit's objective and pause button | Yes. `overlay.ts` stroked the ring at the anchor's raw projected point with no bounds. | The ring centre is clamped into `hudRoom(layout).clear` (the kit's `free` area less a margin), inset by the 20 px radius plus 6 px. When it is clamped, it is drawn at 60% opacity with a notch pointing towards the real anchor. |
| [medium] Composer targets multiplied by the pixel ratio twice | Yes. EffectComposer multiplies `setSize` by the ratio it read at construction (`EffectComposer.js:322`). | `render` passes `drawingBuffer / composedRatio` and rebuilds the composer (disposing the passes) when `renderer.getPixelRatio()` changes. It does not call `setPixelRatio`. |
| [low] overlay.ts described another game; the progress arc never filled; N/E/S/W in a one-way tube | Yes. | Header and comments rewritten for this game. `progress` removed: the state field is now `anchor`, a full ring that pulses (steady under reduced motion). The strip shows "Deeper" at bearing 0 (down the tube, −z) and "Mouth" at bearing π, with ticks between. |
| [low] Distance labels drawn over the robot and over the marked crystal | Yes, by code reading. The labels were drawn under the diamond, with no test against the robot. | Labels go above the diamond (`sy − size − 10`). The robot's screen box comes from its projection: 0.7 × px-per-metre across, 1.15 × px-per-metre tall, centred 1 m up. An in-view label that would touch it is left off and its diamond drops to 35% opacity. On phones the box joins the `placed` list, so edge arrows and their words find a free row. On wide views an edge arrow's words are left off when they would touch it. |

### Revision checks (actual runs)

| Command | Result |
| --- | --- |
| `npx tsc --noEmit -p .` | Exit 0. |
| `npm run build` | Succeeded: JS bundle 816.7 kB (225.7 kB gzip), relative `./assets/` URLs. |
| Node harness: `drawOverlay` with a recording 2D context, 4,000 random camera poses for each of 1280×720, 390×844 (touch) and 844×390 (touch). Pitch −0.25 to 1.2, yaw free, the anchor near s = 77.5, the robot at 60–70 m, one marker ahead and one behind. Kit rects are set approximately from the shell layout. | The ring was drawn in 8,303 frames, and every circle, stroke included, lay inside `layout.free`, so never on the objective or pause button. 0 distance labels fell inside the robot's projected box. Before the label fix, the same harness found 550 labels on it, all edge-arrow words at the bottom of the upright-phone field. |
| Node harness: `EffectComposer` with a stub renderer at ratio 1.317 (buffer 1685×948), 2 (buffer 780×1688) and 1 (1280×720), with the new `setSize` call | Composer targets equal to the drawing buffer in all three cases. |
| Source rule scan (same `grep` as below) | No new hits. `setPixelRatio` does not appear. The only `constructor` hits are the class constructors in `foes.ts`, `frost.ts` and `particles.ts`, unchanged from the accepted build. |
| `taste.mjs` (Playwright 1.x installed in `$TMPDIR`, Chromium headless shell 1260) | `render` failed: `browserType.launch: Target page, context or browser has been closed`. The browser closed at launch in this sandbox. **No probe result.** |

Not performed in this revision: the game was not opened in a browser, so there are no screenshots
and no rendered check of the ring or labels. The kit rects in the harness are approximations from
the shell CSS, not measurements. The frame-rate gain from the composer fix was not measured (no
GPU here).

## Scope

Stage 3 of 3 makes the game look, sound and run like a finished game. It builds on the stage 1
core loop and the stage 2 depth without changing the rules of a run. All game changes are in `src/game`:

| File | Change |
| --- | --- |
| `atmosphere.ts` (new) | **Key light with shadows.** A warm `DirectionalLight` (the kiln's glow from deeper down) follows the robot with a 26 m shadow box (2048² on high, 1024² on medium), snapped to whole texels so edges do not crawl. `castShadows()` makes every solid lit mesh cast and receive, except the tube walls and floor, which only receive. **Ash and embers**: 350 / 800 / 1400 motes (low / medium / high) in a box that wraps around the camera, drifting. 14% are flickering embers that rise. When the roof falls they fall and thicken. **Grade pass**: heat haze low in the view as the shell heats, a cool tint in a vent, a colour split on a hit, light film grain. |
| `world.ts` | 14 per-vent point lights replaced by a pool of 3 (2 on low), moved to the nearest vents each frame, with intensity from each vent's charge. Walls and floor are exposed as `receiveOnly`. |
| `audio.ts` | **Music bed**: bell notes (three partials, into the reverb) drawn from the pad's chord on the title screen and the descent. During the escape: a 148 bpm pulse with kick, off-beat hats and a filtered saw bass line on the chord root, louder as the roof closes in. Scheduled ahead on the audio clock and re-anchored after a pause. **Effects**: footsteps (a glazed clink and a scuff), a crystal song (beating high sines that swell near an untaken crystal), a heartbeat under a third of shell. |
| `index.ts` | Wires the above in. Adds footsteps with grit puffs, molten drips from the roof, a key light that breathes and swells with heat, and the grade uniforms. Tagline shortened to "Twelve crystals down. One way up." and the briefing to three plain sentences. |
| `robot.ts` | The crystal rack was a plain box. It is now a bevelled iron frame with a bisque strap and twelve dark-glass sockets that the lit crystals fill. The blob shadow is lighter (0.22) when real shadows are on. |

`src/game/items.json` is unchanged (`{ "items": [] }`). There is no `kit.owns`, no `resume` and no
`preview`, and nothing is sold, priced or locked. Outside `src/game`, this delivery updates
`dist/` (the rebuilt export), `README.md`, `DESIGN.md` and this file. `index.html` keeps its
stage 1 share tags: title, description, `og:title`, `og:image` and favicon.

## Commands and results (actual runs, final source)

| Command | Result |
| --- | --- |
| `npm ci` | Installed the locked dependencies. |
| `npx tsc --noEmit -p .` | Exit 0, no errors. |
| `npm run build` | Succeeded: `dist/index.html` 2.00 kB, CSS 10.64 kB, `dist/assets/index-*.js` 815.6 kB (225.2 kB gzip). Asset URLs are relative (`./assets/…`). |
| Source rule scan (`grep` over `src/game/*.ts`) | No page globals, no `eval`/`Function`/`Reflect`/`Proxy`/`WebAssembly`, none of the banned member names, no `any`, `as unknown`, `as never`, type guards, `declare`, `JSON.parse`, `Object.keys/values/entries/assign`, `for…in`, `kit.owns`, `resume`, `preview`, `destination`, storage, `setPixelRatio` or web addresses. The only `top` hits are fields of the game's own objects (shadow camera, HUD rects). Imports: `three`, own files, kit types, `three/addons/postprocessing/*` and `three/addons/geometries/RoundedBoxGeometry.js`. |
| Headless Chromium (Playwright 1.66 package in `/tmp`, cached Chromium 1255 headless shell, system libraries and DejaVu fonts extracted to `/tmp`, SwiftShader WebGL, `--disable-audio-output`), own script serving `dist/` | Ran at 1280×720 (keyboard), 390×844 and 844×390 (touch emulation). See below. |
| `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` | Chromium started (with `PLAYWRIGHT_BROWSERS_PATH` pointing at the cached build), but `render` failed: `page.screenshot: Timeout 30000ms exceeded`. Same as stage 2: the software-rendered WebGL loop keeps the page busy. **The probe produced no measurements.** |

### Browser check (headless Chromium, software WebGL)

| Size and input | Title screen | Play |
| --- | --- | --- |
| 1280×720, keyboard | Title, tagline, briefing, Difficulty (Cooling / Molten), Play at x 64, y 533–581. | Click Play, hold W, Space, Shift, E. The HUD read "Find glaze crystals: 0 of 12" at top left, the compass top centre, Shell / Heat / Frost 1/3 bottom left, and Crystals / The Throat / Score bottom right. Crystal markers ("18 m", "69 m") sat between them. Nothing overlapped and nothing was cut off. The frost burst, embers and dust were visible. |
| 390×844, touch | Same, Play at y 520–568, on the first screen. The tagline now fits on one line (it wrapped before it was shortened). | Tap Play, then Jump, Dash and Frost (at 212–374 × 626–748). The objective wraps to two lines under the pause button, and the compass sits under it. Meters and counters run along the bottom above the buttons. Markers keep clear of the button block. |
| 844×390, touch | Same, Play at y 300–344. | The objective is at top left, the compass in the gap before the counters, and the pause button at top right. The buttons (Dash, Jump, Frost, Grapple) are bottom right and the meters bottom left. Nothing overlaps. |

At every size: the page did not scroll (scroll size equal to the view), no page errors, and no
failed or outside requests (the static server logged no 404s). The only console output was Chrome's
note that an AudioContext cannot start before a gesture. The kit resumes audio on Play.

Kit report one second into a run (`window.__gameState()`): **127,144 triangles**, 197 draw calls
(including the shadow pass), `shadows: true`, `audioPeak` 0.067 / 0.050 (sound is playing).

**Frame rate.** Software WebGL ran at 13–17 fps at phone sizes, and minutes per screenshot at
1280×720. That is the CPU renderer on this machine, not a measure of a laptop GPU. The 30 fps target
at 1280×720 on a mid-range laptop **was not measured**. What was done for it: the scene shades 1
directional light with shadows, 1 hemisphere light, 1 spot light, 9 point lights (lamp, flash, 5 lava,
3 vent) instead of 20+, and there is one shadow map, not cube maps. Walls and floor are left out of
the shadow pass. The dust is one draw call with no CPU work per mote, and the particles are one pool.
The kit also lowers the resolution by itself if the frame rate stays under 50.

### Play from start to finish

The rules of a run did not change in this stage, so the stage 2 logic harness results still describe
them. The bot won 5 of 6 Cooling runs (112–134 s) and 2 of 6 Molten runs, and doing nothing loses to
heat in 66–83 s. **The harness was not rerun in this stage**, and a full run start to finish was not
played in the browser, because software rendering is far too slow for a several-minute run.
Keyboard and touch were exercised for start, move, jump, dash and frost. Controller input was not
tested (no device).

## Better Interface review (six domains)

Coverage: source review plus the five screenshots above, taken and viewed by me but not measured. No
contrast ratio was measured. No screen reader was used, and the kit menus were not walked by keyboard
alone.

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked | Reduced motion now also covers the new effects: dust nearly still, no heat haze, static grain, no colour split on hits, no breathing key light. Every new sound has a visual twin (footstep grit, crystal halo and marker, red edges with the heartbeat). |
| Layout | Checked, 3 sizes rendered | HUD canvas drawing is still placed from `kit.hud.layout()` every frame. Nothing collides at 1280×720, 390×844 or 844×390. |
| Writing | Checked | The tagline and briefing were rewritten shorter: three sentences giving the situation, the goal and the way out. |
| Typography | Checked | The game adds only the HUD canvas font (`600 12px system-ui`). Kit sizes and casing are protected. |
| Colors | Checked | The grade pass keeps the one colour rule: warmer as heat rises, cooler in a vent. Embers are orange; dust is a dim neutral. |
| UI | Checked | Every event still answers in light, motion and sound. New: footsteps, a crystal song that grows as the robot gets close, a heartbeat at low shell, and escape music. |

### Findings and fixes

| Severity | Location | Finding | Fix | Recheck |
| --- | --- | --- | --- | --- |
| HIGH | `src/game/world.ts:337` | 14 always-on vent point lights (21 point lights in total) were in every lit material's shader. That is the main cost on a laptop GPU. | A pool of 3 lights (2 on low) follows the nearest vents. | Typecheck, build, rendered: vents still lit blue in the 390 shot. |
| HIGH | `src/game/atmosphere.ts:26`, `:58`, `src/game/index.ts:864` | Nothing cast a shadow: the kit turns shadow maps on, but no light or mesh used them. | A key light with a texel-snapped shadow box, and casters and receivers set over the whole scene. | `shadows: true` in the kit report; shadow pass counted in draw calls. |
| MEDIUM | `src/game/robot.ts:101` | The crystal rack was a flat, featureless box (seen as a white square in the 390 and 844 shots). | A bevelled iron frame, a strap and twelve sockets. | Built and typechecked. Not reshot, for lack of time on the software renderer. |
| MEDIUM | `src/game/index.ts:873` | The tagline wrapped to two lines at 390 wide. | Shortened. The briefing was also cut to three sentences. | Built. Not reshot. |
| LOW | `src/game/robot.ts:130` | The blob shadow doubled up with the new real shadow. | Opacity 0.45 → 0.22 when shadows are on. | Built. |
| Open (protected) | `src/platform/shell.css` | Kit labels use uppercase with wide tracking, and every kit meter uses the accent orange, Frost included. | Protected kit file, not changeable. | None. |

### Remaining limitations

- The design probe could not take its own screenshot, so its checks have no result.
- The frame rate on real hardware was not measured (software WebGL only).
- The last two fixes (rack, tagline) were built and typechecked but not reshot.
- The audio was measured (`audioPeak` above zero) but not heard.
- There was no physical touch or controller test, and no full run played in the browser.
