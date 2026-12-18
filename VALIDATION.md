# KILN DEEP stage 2 (depth): validation record

## Scope

Stage 2 of 3 adds depth to the stage 1 core loop (heat, vents, grapple, crawlers, spouts, collapse).
All game changes are in `src/game`:

| File | Change |
| --- | --- |
| `level.ts` | The tube is 460 m long (was 268). It adds three chambers, six gaps (three need the grapple), six lava channels, three ledges, 14 vents, 20 crystals (only 8 above 290 m), 20 spouts, 19 crawlers, 10 moth nests and five named `ZONES`. |
| `frost.ts` (new) | The frost burst ring and the lava crust patches, which follow the sloped floor and warm to orange as they melt. |
| `foes.ts` | Cinder moths (`updateMoths`), `freeze()` for crawlers and moths, frozen crawlers that shatter at a touch. Spout timers reset on every new run. The collapse accelerates more gently (0.008 m/s² instead of 0.012). |
| `index.ts` | Frost charges: bottled at a vent, spent with `use`. Glowing shell (faster dash, crystals mend and score more). Crystal weight. A cold draught during the escape. Zones and teaching hints that name each control for the device in use. Frost meter, the zone name on the depth counter, an action light pulse, jump dust. Knockback damped near lava. Retuning: speed 6.6 m/s, jump 9.4, crack 28 s, lava burn 16%, collapse 4.8 / 5.4 m/s. |
| `audio.ts` | Sounds for moth, frost, bottle, zone, glow, thaw. |
| `world.ts` | Decoration counts scale with the tube's length. |

`src/game/items.json` is unchanged (`{ "items": [] }`). There is no `kit.owns`, `resume` or `preview`.
Outside `src/game`, this delivery updates `dist/` (the rebuilt export), `README.md`, `DESIGN.md` and this
file. `index.html` keeps its stage 1 share tags (title, description, `og:title`, `og:image`, favicon).

## The three-plus mechanics and how they interact (each checked in the harness or the browser)

1. **Heat and vents** (stage 1). Heat builds with depth. A vent cools the shell but runs dry.
2. **Frost.** A cool robot standing in a vent bottles its air instead, which competes for the
   vent's limited charge. Frost cools heat, freezes crawlers, bursts moths and crusts lava, which
   gives a way across a break without the jump or the grapple. Crust crossing was tested: with frost
   the robot walked over the break at 33–39.6 m (lowest point 0.12 m under the floor, health 1.00).
   Without frost it burned twice (health 0.68).
3. **Cinder moths**, a second kind of opponent that behaves unlike the crawlers. Moths fly, and they
   hunt only a shell hotter than 45%, so heat management decides whether they are a threat. Contact
   adds heat. Dash or frost bursts them.
4. **Glowing shell**, a risk for a reward. At 60% heat and above the dash recharges in 1 s and
   crystals mend 15% and score ×1.5, but the moths are hunting by then.
5. **Crystal weight.** Each crystal carried makes the shell heat 2% faster, so pressure rises with
   progress as well as with depth.

The two kinds of opponent and hazard that behave differently: crawlers (ground, charge, bite),
moths (air, heat-seeking), spouts (timed eruptions), falling rocks (telegraphed rings) and the
collapse front (a chasing wall).

## Commands and results (actual runs, final source)

| Command | Result |
| --- | --- |
| `npm ci` | Installed the locked dependencies. |
| `npx tsc --noEmit -p .` | Exit 0, no errors. |
| `npm run build` | Succeeded: `dist/index.html` 2.00 kB, `dist/assets/index-Cx0t5pXG.css` 10.64 kB, `dist/assets/index-*.js` 805.3 kB (221.6 kB gzip). Asset URLs in `dist/index.html` are relative (`./assets/…`). |
| Source rule scan (`grep` over `src/game/*.ts`) | No page globals, `eval`/`Function`/`Reflect`/`Proxy`, `addEventListener`/`innerHTML`/`createElement` etc., `any`, `as unknown`, type guards, `declare`, `JSON.parse`, `Object.keys/values/entries/assign`, `for…in`, `kit.owns`, `resume`, `preview`, `destination` or storage. The only hits are class `constructor` declarations in `foes.ts` and `frost.ts`, the same form as the template's own `particles.ts`. The one spread (`level.ts` `SPOUT_SPOTS`) is over the game's own typed array. Run-time keyed lookups are only `KEYS[device][action]`, a fixed-key record of the game's own. |
| Node logic harness (`test/scratch`, esbuild bundle of the real `src/game` with a stubbed kit) | See below. |
| Headless Chromium (Playwright 1.x installed in `$TMPDIR`, SwiftShader WebGL), own script `test/scratch/shoot.mjs` serving `dist/` | Loaded and played at 390×844, 320×640, 844×390 and 1440×900. See below. |
| `node .imd/reads/skills/design-critic/scripts/taste.mjs --out test/scratch/taste` | First run: Playwright not found. With `IMD_PLAYWRIGHT` pointing at the `$TMPDIR` install, Chromium started, but `render` failed: `page.screenshot: Timeout 30000ms exceeded … waiting for fonts to load`. The WebGL frame loop keeps the software-rendered page busy. **No probe measurements exist.** |

### Logic harness: final runs

The bot follows the next crystal, jumps short breaks at the edge, grapples at wide ones, vents when
hot (bottling frost), dashes at near crawlers and hunting moths, dodges rock rings and steers off
side channels. "Cautious" moves at 75% stick away from breaks and vents earlier.

| Run | Outcome |
| --- | --- |
| Idle, Cooling | Lost at 82.7 s: heat cracked the shell ("Shell shattered"). |
| Idle, Molten | Lost at 66.2 s, same cause. |
| Bot, Cooling ×3 | Won all three: 112.4 s, 113.5 s, 114.8 s. Escape began at 58–60 s from 374 m. Lowest shell 0.32–0.43. |
| Cautious bot, Cooling ×3 | Won two (130.3 s, 133.6 s). Lost one at 117.0 s (lava twice plus heat). |
| Bot, Molten ×3 | Won two (111.4 s, 113.4 s). Lost one at 69.9 s (three lava burns). |
| Cautious bot, Molten ×3 | Lost all three (76–109 s), mostly to crawler bites and lava. Molten is the hard setting. |

Every run: progress never went down, and health and progress stayed within 0 to 1. Every run that
reached twelve crystals did so at 374–390 m, so the descent always reaches The Crucible or the Kiln
Heart. Each run used every rule: crystals, vents, frost bottling and bursts, moths, crawlers,
spouts, grapple, the collapse, rocks and both kinds of ending.

Tuning steps taken from these runs: crystals moved deeper. Then the robot was slowed (7.4 → 6.6 m/s)
along with the collapse (5.4 → 4.8). Jump rose 8.6 → 9.4 after upward short breaks proved nearly
impossible on the escape. Knockback no longer throws the robot into lava. Escape heat was halved by
the draught, crack time rose 24 → 28 s and the lava burn fell 20% → 16%.

**Run length.** The bot, which never hesitates and knows the map, takes 112–134 s. A person reads
hints, looks for crystals, waits at vents and misses jumps; a full run for a good player is
expected at roughly 3 to 5 minutes, but **this was not measured with a human player**.

### Browser check (headless Chromium, software WebGL)

| Size | Title screen | Play |
| --- | --- | --- |
| 390×844 | Title, tagline, briefing, difficulty (Cooling/Molten), Play at y 500–548: on the first screen. | Run started. HUD shows "Find glaze crystals: 0 of 12", Shell/Heat/Frost 1/3 meters, Crystals / The Throat 2 m / Score, touch buttons Grapple, Jump, Dash, Frost. |
| 320×640 | Same, Play at y 418–466. | Same HUD. |
| 844×390 | Same, Play at y 301–344. | Same HUD. |
| 1440×900 | Same, Play at y 581–629. | Pressing E with W held fired a frost burst; the notice "Frost cools the shell at once…" appeared. |

At all four sizes: no horizontal overflow, no page errors, no failed requests. The only console
output was Chrome's warning that an AudioContext cannot start before a user gesture; the kit
resumes audio on the first gesture.

## Better Interface review (six domains)

Coverage: source review plus the screenshots above (taken by me, viewed, not measured). No contrast
ratio was measured. There was no keyboard-only walk of the kit menus and no screen reader.

| Domain | Status | Notes |
| --- | --- | --- |
| Accessibility | Checked | Every action works from keyboard, touch and controller through the kit. Hints name the control for the device in use. Reduced motion: no shake, no flicker on frozen crawlers or melting crust, half-strength light pulses. Colour cues have words (meter labels, notices, "Heat: glowing"). |
| Layout | Checked, 4 sizes rendered | HUD canvas drawing is placed from `kit.hud.layout()` every frame. The objective was shortened after the 390 screenshot showed it wrapping. |
| Writing | Checked | Sentence case, one instruction per notice, consistent terms (shell, heat, frost, vent, crust, crawler, moth). Actions that cannot happen now explain why. |
| Typography | Checked | The game adds only the HUD canvas font (`600 12px system-ui`). Kit sizes and casing are protected. |
| Colors | Checked | Orange is heat and danger, blue is cold and safety; the new frost, crust and frozen-crawler visuals are blue, and moths are orange. Contrast not measured. |
| UI | Checked | Every action answers in motion, light and sound. Frost has its own meter and button. |

### Findings and fixes

| Severity | Location | Finding | Fix | Recheck |
| --- | --- | --- | --- | --- |
| HIGH | `src/game/index.ts` `flashAt` | The 1440 screenshot of a frost burst showed the whole view washed out blue-white (point light 110 plus bloom). | Pulses scaled ×0.4, light range 16 → 11 m, crust emissive 0.6 → 0.45. | Reshot at 1440: a local burst, cave readable. |
| MEDIUM | `src/game/index.ts` HUD objective | On the 390 screenshot the objective with the zone name wrapped to two lines. | Objective back to "Find glaze crystals: n of 12"; the zone name moved to the depth counter's label. | Reshot at 390 and 320. |
| MEDIUM | `src/game/index.ts` `knockFrom` | A crawler hit could throw the robot into a lava channel (burns at 97 m and 249 m right after bites). | Knockback toward lava is cut to 15%. | Harness lava burns fell. |
| MEDIUM | `src/game/index.ts` `JUMP` | Short breaks on the way up were nearly impossible because the floor rises. | Jump 8.6 → 9.4. | Harness escape burns fell. |
| LOW | `src/game/foes.ts` `reset` | Spout timers carried over between runs. | Reset on every `start`. | Typecheck and harness. |
| Open (protected) | `src/platform/shell.css` | Kit labels use uppercase with wide tracking; kit meters all use the accent orange, Frost included. | Protected kit file, not changeable. | None. |

### Remaining limitations

- The design probe could not take its own screenshot, so its checks have no result.
- The run length for a human player has not been measured.
- Rendering used software WebGL; frame rate on real hardware was not measured.
- Audio was built but not heard.
- No physical touch or controller test.
