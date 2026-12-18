# KILN DEEP

A 3D browser game. You are a ceramic robot climbing down the lava tubes of a cooling volcano.
Gather twelve glaze crystals while heat cracks your shell, shelter in cold vents, grapple over the
wide lava breaks, then outrun the collapsing roof back up to daylight.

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

- **Heat** rises the whole time, faster the deeper you are. A full heat meter cracks the shell.
  Stand in a blue **cold vent** to cool down; each vent holds a limited breath of cold air and
  slowly refills.
- **Lava** breaks the floor. Jump the short breaks. At the wide ones a ring hangs from the roof:
  when it lights up, grapple to swing across. Falling in burns the shell and puts you back on solid
  ground.
- **Slag crawlers** charge when you come near. Dash straight through one to shatter it.
- **Lava spouts** bubble before they erupt from the side channels.
- With **twelve crystals** the roof starts to fall. Run back up to the mouth before the collapse
  catches you; watch for red rings where rocks will land.
- You lose if the shell breaks or the roof catches you. Standing still loses in about 80 seconds.
- Difficulty: **Cooling** (default) or **Molten** (heat builds faster, hits hurt more, the collapse
  is quicker).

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
  - `foes.ts`: crawlers, spouts and the collapse
  - `audio.ts`: synthesised sound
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
- `npm run build`: succeeds; JS bundle 791.8 kB (216.8 kB gzip).
- Game logic, in a Node harness that runs the real `src/game` code with a stubbed kit:
  - Doing nothing loses at 78.5 s (Cooling) and 62.8 s (Molten).
  - A scripted bot won 5 of 6 full runs, collecting 12 crystals and escaping.
  - Progress never went down, and health and progress stayed between 0 and 1.
- **Not performed:** any in-browser check (screenshots, viewport widths, contrast) and the design
  probe. Chromium cannot start on the build machine because a system library (`libglib-2.0`) is
  missing.
