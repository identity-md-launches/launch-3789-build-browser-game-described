# KILN DEEP stage 1: validation record

## Scope and assumptions

- Stage 1 of 3: the world and the core loop. The game is in `src/game` (`index.ts`, `level.ts`,
  `world.ts`, `robot.ts`, `foes.ts`, `audio.ts`, `textures.ts`, `overlay.ts`, `hudroom.ts`,
  `particles.ts`). The template's sample game was removed (`wisps.ts` deleted, the other files
  rewritten). `src/game/items.json` is unchanged (`{ "items": [] }`).
- Outside `src/game`, this delivery adds `dist/` (the committed static export), `README.md`,
  `DESIGN.md`, this file, and the share metadata in `index.html`. The game brief says only
  `src/game` may change; the delivery checklist requires the export, the docs and share tags. Both
  were followed: the extra files are documentation and output, and the publisher rebuilds the game
  from `src/game` with its own platform files.
- `og:image` and the favicon are inline SVG `data:` URLs, because the brief forbids adding image
  files. Some link-preview services do not fetch `data:` images, so a shared link may unfurl
  without a picture.

## Commands and results (actual runs)

| Command | Result |
| --- | --- |
| `npm ci` | Installed the locked dependencies. |
| `npx tsc --noEmit -p .` | Exit 0, no type errors (final source). |
| `npm run build` | Succeeded: `dist/index.html` 2.00 kB, `dist/assets/index-*.css` 10.64 kB, `dist/assets/index-*.js` 791.8 kB (216.8 kB gzip). |
| Static export check (Node script in `test/scratch`) | `dist/index.html` references `./assets/…` only (relative); both files exist; `<title>`, description, `og:title`, `og:image`, favicon present; bundle contains "KILN DEEP" and nothing of the old sample. |
| Source rule scan (`grep` over `src/game/*.ts`) | No page globals, no `addEventListener`/`innerHTML`/`createElement`/etc., no `any`, no `Object.keys/values/entries/assign`, no `kit.owns`, `resume` or `preview`. The local variable `top` in `level.ts` was renamed `ledgeTop` after this scan flagged it. |
| `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` (with `IMD_PLAYWRIGHT` set) | **Did not run**: exit 2. Chromium cannot start on this machine (`libglib-2.0.so.0: cannot open shared object file`) and there is no root access to install system libraries. No probe result exists. |

## Interaction validation (game logic in Node)

No browser could start on this machine, so the real `src/game` code was bundled with esbuild into a
Node harness (`test/scratch/harness.ts`). It runs against a stand-in kit: canvases, 2D contexts
and the audio context are no-op stubs, and nothing is rendered. The harness calls
`setup`, `idle`, `start`, `update(1/60, input)` and `snapshot` exactly as the kit does, with
scripted `InputState` (move, look, pressed/held actions).

Final run, on the final source:

| Run | Outcome |
| --- | --- |
| Idle, Cooling | Lost at 78.5 s: heat filled the meter, then cracked the shell (`kit.end({ won: false, title: 'Shell shattered' })`). |
| Idle, Molten | Lost at 62.8 s, same cause. |
| Bot, Cooling ×3 | Won all three, in 48–54 s: 12 crystals, then the escape (`won: true, title: 'Out of the kiln'`). |
| Bot, Molten ×3 | Won two, in 54–59 s. Lost one at 49.6 s: shell broken by crawler and rock hits. An earlier run also hit the collapse loss ("Buried in the deep"). |

All runs: progress never decreased; health and progress stayed between 0 and 1; `snapshot().stats`
contained only numbers (`moveSpeed`, `jumpHeight`, `dashCharges`, `grappleRange`,
`crystalCapacity`, `crystalsCarried`, `heat`, `hitDamage`). The bot walks with `input.move` and
uses Jump, Dash (through crawlers) and Grapple (over the three wide lava breaks). It stops at vents
when hot. The runs exercise every rule of a run: crystal pickup, the collapse starting at 12,
outrunning it, lava burns sending the robot back to the last safe ground, crawler hits, and both
loss endings.

Tuning changes made from these runs: falling rocks during the escape every 0.9–1.6 s (was
0.55–1.05) for 14% damage (was 20%); crawler hits 13% (was 16%); crawlers are tied to within 16 m of
their home and chase at most 4.4 m/s (was 5).

The bot is quicker than a player (about 50 s for a full run). A person managing heat, vents and
crawlers will take longer. Expected run length for a player has not been measured.

## Better Interface review (six domains)

Coverage is from source only. **No rendered check was performed**: no screenshot, no measured
contrast, no keyboard walk in a browser, no 320/390/1440 viewport inspection. The browser could not
start (see above).

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked (source) | Every action works from keyboard, touch and controller through the kit's input. `kit.reducedMotion` turns off camera shake, the hurt flash, the robot's flicker, and (after a fix) the collapse front's flicker. Colour cues come with words: labelled meters, notices, the named grapple control. Focus, contrast and screen-reader behaviour of the kit's screens are owned by protected kit code and were not reviewed in a browser. |
| Layout | Checked (source) | Everything the game draws on the HUD canvas is placed from `kit.hud.layout()` every frame (`overlay.ts` via `hudroom.ts`), for the wide, upright and short layouts. The camera is clamped inside the tube. Not inspected at 320/390/1440. |
| Writing | Checked (source) | Sentence-case notices with one instruction each; the same terms throughout (shell, heat, crystals, vent, grapple ring, collapse). The grapple prompt now names its control per device. |
| Typography | Checked (source) | The game adds one canvas font (`600 12px system-ui`). Kit type sizes, uppercase and tracking are protected kit CSS. |
| Colors | Checked (source) | One rule: orange means heat and danger, blue means cold, safety and the way out. Theme tokens are in `gameDefinition.theme`. Contrast not measured. |
| UI | Checked (source) | Meters, counters, markers and the grapple ring each have one job. Motion is restrained under reduced motion. |

### Findings and fixes

| Severity | Location | Finding | Fix | Recheck |
| --- | --- | --- | --- | --- |
| MEDIUM | `src/game/index.ts` grapple prompt (`const word = …`) | On keyboard the prompt said "Click", but F also grapples (`src/platform/kit/input.ts`, `primary: 'Left mouse button or F'`). Gamepad said "RT". | Now "F or click", "Right trigger" or "Tap Grapple". | `tsc` and build pass. |
| LOW | `src/game/foes.ts` `updateCollapse` | The collapse front's opacity flickered even under reduced motion. | `Foes` takes `kit.reducedMotion` (`calm`) and holds the opacity steady. | `tsc` and build pass. |
| HIGH (share) | `index.html` | The template page had title "Game" and no description, Open Graph tags or favicon. | Title, description, `og:title`, `og:description`, `og:image`, favicon, `theme-color`. | Present in `dist/index.html`. |
| Open (protected) | `src/platform/shell.css` | Kit labels use uppercase with 0.12–0.14em tracking, which the design probe's casing and tracking checks would likely flag. | Not changeable: protected kit file. | None. |

### Remaining limitations

- No browser render of the export at any width; the first screen at 390 wide (the kit's title screen,
  with the game title and the Play button) has not been seen.
- The design probe did not run.
- Audio, shaders and textures were built but never heard or seen; the Node harness stubs them.
- No physical touch or controller test.

## Completion

**Incomplete** for the required rendered checks (browser inspection and design probe), because
Chromium cannot start on this machine. The game itself is complete for stage 1: it builds,
typechecks, and plays from Play to a won or lost end screen in the logic harness.
