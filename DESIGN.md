# KILN DEEP: design

KILN DEEP is a real-time 3D browser game. A glazed ceramic robot climbs down the lava tubes of a
cooling volcano, gathers twelve glaze crystals while heat cracks its shell, then outruns a
collapsing roof back to daylight. This document records what the final source implements, so a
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
in `src/game/index.ts` `render`) makes everything above 1.0 in linear colour glow. On the `low`
quality setting the bloom is skipped and the scene is drawn directly.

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

HUD canvas colours (`src/game/index.ts` markers, drawn by `src/game/overlay.ts`):
crystal markers `rgba(120, 220, 230, 0.95)`, vent marker `rgba(110, 190, 255, 0.95)`, the way out
`rgba(235, 240, 255, 0.95)`, damage edges `rgba(190, 30, 20, …)`, dark corner vignette
`rgba(0, 0, 0, 0.5)`. No contrast ratio has been measured; see `VALIDATION.md`.

## Typography

- Kit screens and HUD text: `500 15px/1.45 ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif`
  (`src/platform/shell.css`, `#toki-shell`). No web font is loaded; the system face is used.
  Sizes, weights, uppercase and tracking of kit labels belong to the kit CSS and are not set by the game.
- HUD canvas text (compass letters, marker distances): `600 12px system-ui, -apple-system, Segoe UI, sans-serif`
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
- `src/game/overlay.ts` reads the layout every frame and places the compass strip and the
  off-screen marker arrows inside those boxes, so nothing the game draws sits under the objective,
  meters, counters, pause button or touch buttons.
- Render targets come from `renderer.getDrawingBufferSize()`; the pixel ratio is the kit's.

In the world, the camera follows 6.4 m behind and above the robot (pitch −0.25 to 1.2 rad) and is
clamped inside the tube's walls and roof (`index.ts` `placeCamera`), so the robot stays in view on
every aspect ratio.

## Elevation & Depth

The kit's panels are flat surfaces with a 1 px ink outline at 35% (kit CSS). In the game, depth
comes from light, not from shadows: there are no shadow maps. A dark blob under the robot grounds it,
lava point lights (3 on low, 5 otherwise) are moved each frame to the lava nearest the robot, the
robot carries its own warm lamp, and exponential fog fades the tube into dark red. The HUD canvas
adds a constant dark vignette and red edges when the shell is failing or was just hit.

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
| Meters | `kit.hud.meter('shell' / 'heat')` | Shell (health) and Heat, 0 to 1 |
| Counters | `kit.hud.counter` | Crystals, Depth (or Roof behind during the escape), Score, and "Ring in reach" with the control to press (F or click / Right trigger / Tap Grapple), shown only while a ring is reachable |
| Notices | `kit.hud.say` | One-line teaching and event messages (first crystal, overheating, dry vent, lava burn, collapse) |
| Markers | `overlay.ts` `Marker` | Nearest three crystals; nearest charged vent when heat > 60% (pulses when > 85%); the mouth during the escape |
| Grapple ring | `overlay.ts` `channel` | A ring around the reachable anchor; the anchor itself also glows |
| Touch buttons | kit, named by `gameDefinition.actions` | Grapple (primary), Jump, Dash |
| Difficulty | kit title screen, `gameDefinition.options` | Cooling (default) and Molten |

## Do's and Don'ts

- Do keep orange for heat and danger, and blue for cold, safety and home. A new hazard glows orange;
  a new refuge glows blue.
- Do place anything drawn on the HUD canvas through `hudRoom(layout)` and `keepClear`; never by
  fixed screen coordinates.
- Do pair every colour cue with words or a shape: the heat meter is labelled, vents get a marker and
  a notice, the grapple prompt names its control.
- Do respect `kit.reducedMotion`: no camera shake, no hurt flash, no blinking robot, a steady collapse
  front.
- Don't add image, font, model or audio files; textures are painted with `kit.canvas2d` in
  `src/game/textures.ts` and sounds are synthesised in `src/game/audio.ts`.
- Don't restyle the kit's screens; they are themed only through `gameDefinition.theme`.
- To add a new area: extend the numbers in `src/game/level.ts` (gaps, channels, ledges, spots),
  let `world.ts` build it, and add any new foe to `foes.ts` with the same `FoeEvents` callbacks.
