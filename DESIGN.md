# KILN DEEP: design

KILN DEEP is a real-time 3D browser game. A glazed ceramic robot climbs down the lava tubes of a
cooling volcano, gathers twelve glaze crystals while heat cracks its shell, then outruns a
collapsing roof back to daylight. Stage 2 adds frost (bottled at vents, spent to cool off, freeze
foes and crust over lava), cinder moths that hunt a hot shell, a glowing-shell risk and reward,
crystal weight, and five named stretches of tube. Stage 3 (finish) adds a shadow-casting key light,
ash and ember motes, molten drips, a grade pass with heat haze, and a full sound bed with escape
music. This document describes the final source.

A run has a shape. **The Throat** (0–100 m) teaches by play: one notice per new thing, said as the
robot reaches it (vent, jump, crawler, grapple), naming the control for the device in use. **Ember
Galleries** (100–200 m) bring the first moth nest and hotter rock. **Glass Halls** (200–290 m) and
**The Crucible** (290–380 m) add more crawlers, spouts and moths. **Kiln Heart** (380–460 m) is the
hottest stretch. Only eight of the twenty crystals lie above The Crucible, so the twelfth is always
deep. The peak is the escape: the roof falls behind the robot all the way back to the mouth. This document records what the final source implements, so a
later stage can add to it without breaking its look.

The game is split in two and the split decides where a design change can go:

- `src/platform/**` (protected, not edited) owns the page chrome: title, pause, settings, controls
  and end screens, the HUD text pieces (objective, meters, counters, notices), touch buttons and
  their CSS in `src/platform/shell.css`.
- `src/game/**` owns the world, the play, the sound, the theme colours handed to the kit, and
  everything drawn on the HUD canvas (`src/game/overlay.ts`).

## Overview

The look is a dark, warm cave lit almost entirely by what glows in it: moving lava, hot seams in
the basalt, the cyan eye of the robot, blue cold vents and iridescent crystals. Daylight only
appears at the mouth of the tube, as a cool white disc and a light shaft. That contrast (hot orange
deep down, cool blue for safety and home) is the game's one colour rule: **orange is danger and
heat, blue is cold, safety and the way out.** A soft bloom pass (`UnrealBloomPass`, strength 0.65,
in `src/game/index.ts` `render`) makes everything above 1.0 in linear colour glow. After the bloom
and the output pass, a grade pass (`GRADE_SHADER` in `src/game/atmosphere.ts`) adds heat haze low in
the view once the shell passes 35% heat, multiplies the colour towards `(1.07, 0.97, 0.88)` with heat
and towards `(0.9, 1.0, 1.12)` in a vent, splits the colour channels by up to 0.9% on a hit, and adds
±1.5% grain. On the `low` quality setting the bloom and grade are skipped and the scene is drawn directly.

Title copy (`gameDefinition` in `src/game/index.ts`): title **KILN DEEP**, tagline "Twelve crystals
down. One way up.", and a three-sentence briefing giving the situation, the goal and the way out.

## Colors

Kit screen theme, set in `src/game/index.ts` `gameDefinition.theme` and applied by the kit as
CSS custom properties on `#toki-shell` (`src/platform/kit/kit.ts`, `setProperty('--accent', …)`):

| Token | Value | Used for |
| --- | --- | --- |
| `--accent` | `#ff8a3d` | Kit tagline, objective rule, meter fill, primary button (kit CSS) |
| `--ink` | `#f6ece4` | All kit text and button outlines |
| `--surface` | `#160b07` | Kit panel and button backgrounds |
| page `theme-color` | `#160b07` | Browser chrome on phones (`index.html`) |

In-world palette (code constants, linear colour where values exceed 1, which the bloom reads):

| Role | Value | Source |
| --- | --- | --- |
| Fog and background | `#1c0c07`, `FogExp2` density 0.03 | `src/game/world.ts` `FOG` |
| Lava ramp | hot `(3.2, 1.05, 0.18)` → warm `(1.4, 0.28, 0.04)` → crust `(0.09, 0.025, 0.015)` | `world.ts` `LAVA_FRAGMENT` |
| Basalt and hot seams | greys 26–72 with `rgba(255, 90–150, 20)` seams as an emissive map | `src/game/textures.ts` `basaltTextures` |
| Robot glaze (celadon) | `#d9eee6` → `#9fcfc2` → `#5f9c95`, cracks glow `rgba(255,120,30)` | `textures.ts` `glazeSkin` |
| Robot eye | `(0.6, 2.2, 2.6)`, shifting to orange with heat | `src/game/robot.ts` |
| Cold vents | core `(0.5, 1.4, 2.2)`, mist `#7fd4ff`, light `#6fc8ff` | `world.ts` vents |
| Crystals | HSL hues 0.58, 0.47, 0.02, 0.72 (cobalt, celadon, copper red, violet) | `world.ts` `hues` |
| Grapple cable and ring highlight | `(0.6, 2, 2.4)` / emissive `(0.2, 0.8, 1)` | `index.ts`, `world.ts` |
| Rock-fall warning ring | `(2.4, 0.3, 0.1)` | `src/game/foes.ts` |
| Cinder moths | body `(3, 1.2, 0.3)`, glow sprite `(1, 0.55, 0.15)`, wings `#2a1a14` with orange emissive | `foes.ts` |
| Frozen crawler shell | `#bfeaff`, emissive `(0.3, 0.8, 1.4)`, 55% opacity | `foes.ts` `iceMaterial` |
| Frost crust and burst ring | crust `#9fb4c0`, emissive `(0.25, 0.65, 1)` warming to orange as it melts; ring `(0.8, 1.8, 2.6)` | `src/game/frost.ts` |
| Action light pulse | one point light (range 11 m) set to the colour of what happened: blue for frost and bottling, orange-red for hits and lava, the crystal's own hue, cyan for grapple and dash; strength × 0.4, halved under reduced motion | `index.ts` `flashAt` |

HUD canvas colours (`src/game/index.ts` markers, drawn by `src/game/overlay.ts`):
crystal markers `rgba(120, 220, 230, 0.95)`, vent marker `rgba(110, 190, 255, 0.95)`, the way out
`rgba(235, 240, 255, 0.95)`, damage edges `rgba(190, 30, 20, …)`, dark corner vignette
`rgba(0, 0, 0, 0.5)`. No contrast ratio has been measured; see `VALIDATION.md`.

## Typography

- Kit screens and HUD text: `500 15px/1.45 ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`
  (`src/platform/shell.css`, `#toki-shell`). No web font is loaded; the system face is used.
  Sizes, weights, uppercase and tracking of kit labels belong to the kit CSS and are not set by the game.
- HUD canvas text (bearing strip words "Deeper" and "Mouth", marker distances): `600 12px system-ui, -apple-system, Segoe UI, sans-serif`
  (`src/game/overlay.ts` `FONT`).
- Game words: the title `KILN DEEP` is the game's name and is set in capitals by the creator. Every other
  string the game supplies is in sentence case: notices from `kit.hud.say`, the objective, end-screen
  headings ("Out of the kiln", "Buried in the deep", "Shell shattered") and result labels.
- Numbers on counters (`Crystals 3 / 12`, `Depth 84 m`, `Roof behind 22 m`, `Score`) use the kit's
  tabular figures, so they do not jitter as they change.

## Layout

The kit chooses one of three layouts and reports it through `kit.hud.layout()`: `wide` (desktop,
tablet), `upright` (phone, 600 wide or less, portrait) and `short` (phone on its side, 500 tall or
less). The game never positions anything by fixed pixel numbers of its own:

- `src/game/hudroom.ts` turns the layout into boxes: `clear` (free area minus a margin of 12–20 px)
  and `slot` (the gap in the top row). `keepClear` clips drawing to them.
- `src/game/overlay.ts` reads the layout every frame and places the bearing strip, the
  off-screen marker arrows and the grapple ring inside those boxes, so nothing the game draws sits
  under the objective, meters, counters, pause button or touch buttons. The grapple ring (radius
  20 px) is held inside `clear` less 26 px. When the anchor projects outside that area, the ring
  waits at the nearest edge at 60% opacity, with a notch pointing towards the anchor.
- A marker's distance is drawn above its diamond, so it does not cover the thing it marks. The
  overlay projects the robot's box (2 m tall, 1.2 m across, centred 1 m up). A marker label that
  would land on the robot is left off and its diamond drops to 35% opacity. On a phone the edge
  arrows look for a free row clear of that box, and on a wide view an edge arrow's distance is left
  off when it would land on the robot.
- Render targets come from `renderer.getDrawingBufferSize()`; the pixel ratio is the kit's. The
  post-processing composer is given that size divided by the ratio it was built with, because it
  multiplies by that ratio itself. It is rebuilt when the kit changes the ratio, so its targets
  always match the drawing buffer.

In the world, the camera follows 6.4 m behind and above the robot (pitch −0.25 to 1.2 rad) and is
clamped inside the tube's walls and roof (`index.ts` `placeCamera`), so the robot stays in view on
every aspect ratio.

## Elevation & Depth

The kit's panels are flat surfaces with a 1 px ink outline at 35% (kit CSS). In the world, depth
comes from light and shadow:

| Token | Value | Source |
| --- | --- | --- |
| Key light | `DirectionalLight` `#ffa868`, 1.15 + 0.35 × heat, breathing ±0.08. Offset (2.2, 10, −6) from the robot, so shadows fall up the tube towards the camera | `atmosphere.ts` `buildKeyLight` |
| Shadow map | One, 2048² (high) or 1024² (medium), off on low (kit). Box ±13 m, texel-snapped, bias −0.0006, normal bias 0.04 | same |
| Casters | Every opaque `MeshStandardMaterial` mesh: robot, crawlers, boulders, stalactites, ledges, vent rims, chains and rings, spout cones, falling rock. Walls and floor only receive | `atmosphere.ts` `castShadows` |
| Fill | Hemisphere `#6a4a3a` / `#2a0a04` 0.9; robot lamp `#fff0dc` 22; 5 lava lights `#ff6a1c` 70 (3 on low); 3 vent lights `#6fc8ff` up to 14 (2 on low), moved to the nearest lava and vents each frame | `world.ts` |
| Fog | `FogExp2` `#1c0c07`, density 0.03 | `world.ts` |
| Air | 350 / 800 / 1400 motes (low / medium / high) in a 26 × 14 × 26 m box around the camera, additive. Ash `rgb(0.55, 0.42, 0.36)`, embers `rgb(2.6, 0.9, 0.25)` flickering. They fall during the escape | `atmosphere.ts` `buildDust` |
| Contact | A blob under the robot, opacity 0.22 with shadows on, 0.45 on low | `robot.ts` |

The HUD canvas adds a constant dark vignette, and red edges when the shell is failing or was just hit.

## Motion

Everything alive moves: the robot strides, bobs, blinks and leans into a dash; crawlers walk on six
legs; moths flap; crystals spin and bob; the lava flows (shader); vents breathe mist; rings sway;
the Kiln Heart pulses; embers rise and molten drips fall from the roof (3.5 a second near the
robot, 1.5 on low). The key light breathes. With `kit.reducedMotion` on there is no camera shake,
no hurt flash or colour split, no heat haze, no moving grain, the motes drift at 15% speed, and
light pulses are halved.

## Sound

All of it is synthesised in `src/game/audio.ts` and connected to `kit.audio.out`.

| Layer | What |
| --- | --- |
| Bed | Low rumble (filtered noise, louder deeper and in the collapse), a four-chord pad (A minor family, 7 s per chord), and bell notes from the current chord every 1.8–5 s, all into a 3.2 s generated reverb |
| Escape music | 148 bpm: kick on beats, off-beat hats, a 16-step saw bass on the chord root, gain 0.5–1 with how close the roof is |
| Near things | Lava hiss and bubbles by distance, vent hiss while venting, a heat drone that rises with heat, a crystal song when one is within 14 m, a heartbeat under a third of shell |
| Events | step, jump, land, dash, grapple, release, hurt, crack, sizzle, shatter, bite, gurgle, spout, thud, collapse, empty, moth, frost, bottle, zone, glow, thaw, crystal, win, lose |

## Shapes

Kit buttons are rectangular; touch buttons have 12 px radius and the pause button 8 px (kit CSS).
In the world the form language is: rounded, glazed capsules for the robot (friendly, fragile);
faceted dodecahedra for basalt, boulders, slag crawlers and falling rock (hostile, heavy);
elongated octahedra for crystals (precious); torus rings for vents and grapple anchors (places
you can use).

## Components

| Component | Source | Use and states |
| --- | --- | --- |
| Objective line | `kit.hud.objective` from `index.ts` | "Find glaze crystals: n of 12" while descending, "Outrun the collapse to the mouth" after |
| Meters | `kit.hud.meter('shell' / 'heat' / 'frost')` | Shell (health), Heat (label becomes "Heat: glowing" at 60% and above), and "Frost n/3" whose bar also fills while a charge is being bottled |
| Counters | `kit.hud.counter` | Crystals, depth labelled with the current stretch's name ("The Throat 84 m"; "Roof behind 22 m" during the escape), Score, and "Ring in reach" with the control to press (F or click / Right trigger / Tap Grapple), shown only while a ring is reachable |
| Notices | `kit.hud.say` | One-line teaching and event messages: each stretch's name and line, one teaching hint per new thing (vent, jump, crawler, grapple, frost, moths, glowing, fired glaze, crust), event lines (overheating, dry vent, lava burn, crust melting, collapse) and the answer to an action that cannot be done now ("No ring in reach…", "No frost bottled…") |
| Markers | `overlay.ts` `Marker` | Nearest three crystals; nearest charged vent when heat > 60% (pulses when > 85%); the mouth during the escape |
| Grapple ring | `overlay.ts` `anchor` | A pulsing amber ring around the reachable anchor, kept inside the free area (see Responsive behaviour); the anchor itself also glows |
| Bearing strip | `overlay.ts` | Top strip showing "Deeper" (down the tube) and "Mouth" (the way back up), with ticks between and a pip for each marker |
| Touch buttons | kit, named by `gameDefinition.actions` | Grapple (primary), Jump, Dash, Frost (use: E, controller X) |
| Difficulty | kit title screen, `gameDefinition.options` | Cooling (default) and Molten. Molten: heat ×1.25, hits ×1.3, no starting frost, moths hunt from 34% heat (not 45%) and fly faster, frost freezes 4 s (not 5.5 s), collapse 5.4 m/s (not 4.8) |

## Do's and Don'ts

- Do keep orange for heat and danger, and blue for cold, safety and home. A new hazard glows orange;
  a new refuge glows blue.
- Do place anything drawn on the HUD canvas through `hudRoom(layout)` and `keepClear`; never by
  fixed screen coordinates.
- Do pair every colour cue with words or a shape: the heat meter is labelled, vents get a marker and
  a notice, the grapple prompt names its control.
- Do respect `kit.reducedMotion`: no camera shake, no hurt flash, no blinking robot, a steady collapse
  front, no flicker on frozen crawlers or melting crust, light pulses at half strength, no heat haze,
  no colour split, still grain and nearly still motes.
- Do keep the light count fixed. Add to the pools in `world.ts` and don't give each new object its own
  point light, because every lit material pays for every light.
- Do answer every action in motion and light: jump throws dust, dash streaks cyan, grapple sparks at
  the ring, frost rings out and crusts the lava, a crystal pulses its own colour, every hit knocks
  back (never into lava) and pulses orange-red.
- Don't add image, font, model or audio files; textures are painted with `kit.canvas2d` in
  `src/game/textures.ts` and sounds are synthesised in `src/game/audio.ts`.
- Don't restyle the kit's screens; they are themed only through `gameDefinition.theme`.
- To add a new area: extend the numbers in `src/game/level.ts` (gaps, channels, ledges, spots),
  let `world.ts` build it, and add any new foe to `foes.ts` with the same `FoeEvents` callbacks.
