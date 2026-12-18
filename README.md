# KILN DEEP

A 3D browser game. You are a ceramic robot climbing down the lava tubes of a cooling volcano.
Gather twelve glaze crystals while heat cracks your shell, shelter in cold vents and bottle their
air as frost, grapple over the wide lava breaks, then outrun the collapsing roof back up to daylight.
A full run goes 460 m down through five stretches (The Throat, Ember Galleries, Glass Halls, The
Crucible, Kiln Heart) and back.

Built on the Tokies game template: Vite, TypeScript and Three.js. Everything the game shows and
plays is generated in code. There are no image, model, font or audio files, and nothing is
downloaded.

## How to play

| | Keyboard and mouse | Touch | Controller |
| --- | --- | --- | --- |
| Move | W A S D or arrows | On-screen stick | Left stick |
| Look | Mouse, or I J K L | Drag the view | Right stick |
| Grapple | F or left click | Grapple button | Right trigger |
| Jump | Space | Jump button | A |
| Dash | Shift | Dash button | B |
| Frost | E | Frost button | X |

- **Heat** rises the whole time, faster the deeper you are. A full heat meter cracks the shell.
  Stand in a blue **cold vent** to cool down; each vent holds a limited breath of cold air and
  slowly refills.
- **Lava** breaks the floor. Jump the short breaks. At the wide ones a ring hangs from the roof:
  when it lights up, grapple to swing across. Falling in burns the shell and puts you back on solid
  ground.
- **Frost.** Stand in a vent until the shell is cool, then stay: the vent's air is bottled as frost
  (one charge every 2 s, up to 3, and it drains the vent). Press Frost to let one out. It cools the
  shell by 35%, freezes crawlers within 6 m (walk into a frozen one to shatter it), bursts cinder
  moths, and crusts any lava in reach for about 6.5 s so you can walk across it. You start with
  one charge on Cooling and none on Molten.
- **Slag crawlers** charge when you come near. Dash straight through one to shatter it, or freeze it.
- **Cinder moths** circle their nests under the roof from 140 m down. They ignore a cool robot,
  but once the shell is hotter than 45% (34% on Molten) they dive at it. A touch bursts the moth
  and pours 16% heat into the shell. Dash through them, freeze them, or stay cool.
- **Glowing shell.** At 60% heat and above the shell glows: the dash recharges in 1 s (not 2.2 s),
  and a crystal taken while glowing scores half again and mends 15% of the shell. The moths can see
  you, though.
- **Crystals hold heat.** Each crystal carried makes the shell heat 2% faster. Each crystal taken
  also cools the shell by 10%.
- **Lava spouts** bubble before they erupt from the side channels.
- Only eight of the twenty crystals lie above The Crucible (290 m), so the twelfth is always deep.
- With **twelve crystals** the roof starts to fall. Run back up to the mouth before the collapse
  catches you; watch for red rings where rocks will land. Cracks in the roof let cold air in, so
  heat builds at half the rate during the escape.
- You lose if the shell breaks or the roof catches you. Standing still loses in about 80 seconds.
- Difficulty: **Cooling** (default) or **Molten** (heat builds 25% faster, hits hurt 30% more, no
  starting frost, moths hunt sooner and fly faster, frost freezes for 4 s instead of 5.5 s, and the
  collapse moves at 5.4 m/s instead of 4.8 m/s).

## Install, preview, rebuild

Requires Node 18 or later.

```bash
npm ci            # install the locked dependencies
npm run dev       # development server with hot reload
npm run build     # production build into dist/
npx vite preview  # serve the built dist/ locally
npx tsc --noEmit -p .   # typecheck
```

`dist/` is committed so the site can be served as it is from any static host or gateway subpath.
Asset URLs are relative (`./assets/…`, Vite `base: './'`). The template's `.gitignore` excludes
`dist/`, so after rebuilding, stage it with `git add -f dist`.

## How the code is split

- `src/game` is the game, the only folder a game build changes:
  - `index.ts`: the rules of a run and the `GameDefinition`
  - `level.ts`: the tube's layout as numbers, plus collision
  - `world.ts`: the cave, lava shader, crystals, vents and grapple rings
  - `robot.ts`: the player model
  - `foes.ts`: crawlers, cinder moths, spouts and the collapse
  - `frost.ts`: the frost burst ring and the lava crust it lays
  - `atmosphere.ts`: the shadow-casting key light, ash and ember motes, and the grade pass
  - `audio.ts`: synthesised sound and music
  - `textures.ts`: canvas-painted textures
  - `overlay.ts` and `hudroom.ts`: HUD canvas markers, laid out from `kit.hud.layout()`
  - `particles.ts`: one pooled point system
  - `items.json`: empty; the game has no items
- `src/platform` is the protected platform kit: renderer, frame loop, input, menus, HUD, audio
  output and saved settings. `src/platform/kit/types.ts` is the contract.
- [TEMPLATE_RULES.md](TEMPLATE_RULES.md) lists the rules a game must follow.

## Validation

Full record: [VALIDATION.md](VALIDATION.md). Design record: [DESIGN.md](DESIGN.md).

- `npx tsc --noEmit -p .`: no errors.
- `npm run build`: succeeds; JS bundle 815.6 kB (225.2 kB gzip).
- In headless Chromium (Playwright, software WebGL), the export loads and Play starts a run at
  1280×720 (keyboard: move, jump, dash, frost) and at 390×844 and 844×390 (touch: Jump, Dash, Frost).
  No scrolling, no page errors, no failed requests. The HUD overlaps none of the kit's pieces at any
  of the three sizes. The kit reported 127,144 triangles, 197 draw calls, shadows on, and audio playing.
- The frame rate on real hardware was not measured: software WebGL is far slower than a laptop GPU.
- The game rules are unchanged since stage 2, whose Node harness had a bot win 5 of 6 Cooling runs.
  It was not rerun for this stage.
- The design probe (`taste.mjs`) has no result. In stage 3 it timed out on its screenshot. In the
  revision its Chromium closed at launch in this sandbox. See VALIDATION.md.
- Revision (review findings): the grapple ring is kept inside the free HUD area, marker distances no
  longer land on the robot, the bearing strip shows Deeper / Mouth, and the post-processing targets
  match the drawing buffer. Checked by Node harnesses (no browser), recorded in VALIDATION.md.
