// KILN DEEP: a ceramic robot climbs down the lava tubes of a cooling volcano
// for glaze crystals. Heat builds in its shell and cracks it; cold vents cool
// it down until they run dry. Wide lava breaks are crossed on a grapple. Once
// it carries twelve crystals the roof starts to come down behind it, and it
// has to outrun the collapse back up to the mouth.
//
// Stage two adds depth: a frost charge bottled at a vent once the shell is
// cool (spent to cool off, freeze crawlers, burst moths and crust over lava),
// cinder moths that hunt a hot shell, a glowing shell above 60% heat that
// recharges the dash faster and scores crystals higher, and crystals that hold
// heat, so the shell heats faster the more the robot carries. The tube runs
// through five stretches, each hotter and busier than the last.
//
// Stage three is the finish: a key light that throws real shadows, ash and
// embers in the air, molten drips from the roof, a grade pass with heat haze,
// footsteps, a crystal song, a heartbeat on a failing shell and a music bed
// that turns into a driving pulse once the roof starts to fall
// (atmosphere.ts, audio.ts).
//
// This file is the rules of the run. The tube's layout is in level.ts, what is
// seen in world.ts, the robot in robot.ts, what fights back in foes.ts, sound
// in audio.ts, the HUD overlay in overlay.ts.
//
// The game has no items: src/game/items.json is an empty list, and nothing
// here is sold, locked or held back.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import type { Action, Game, GameDefinition, InputState, Kit, RunOptions } from '../platform/kit/types';
import { GRADE_SHADER, buildDust, buildKeyLight, castShadows } from './atmosphere';
import { createSound } from './audio';
import { Foes, type Cause, type FoeEvents } from './foes';
import { FROST_REACH, Frost } from './frost';
import { ANCHORS, GAPS, HOME, LENGTH, ZONES, zoneAt, baseY, centerX, groundAt, halfWidth, inGap, resolveWalls, roofHeight, type Anchor, type Ground } from './level';
import { clearOverlay, drawOverlay, type Marker } from './overlay';
import { Particles } from './particles';
import { buildRobot } from './robot';
import { buildWorld, VENT_RADIUS } from './world';

type Phase = 'descend' | 'escape';

const NEEDED = 12;
const RADIUS = 0.45;
const SPEED = 6.6;
const AIR_CONTROL = 4;
const GRAVITY = 24;
const JUMP = 9.4;
const DASH_SPEED = 17;
const DASH_TIME = 0.22;
const DASH_RECHARGE = 2.2;
const GRAPPLE_RANGE = 15;
const HEAT_SURFACE = 1 / 55;
const HEAT_DEEP = 1 / 45;
const CRACK_SECONDS = 28;
const VENT_COOL = 0.5;
const VENT_SECONDS = 7;
const START_S = 2;
/** Frost charges the robot can hold, and how long a cool robot takes to bottle one at a vent. */
const MAX_FROST = 3;
const BOTTLE_SECONDS = 2;
const FROST_COOL = 0.35;
/** Above this heat the shell glows: a faster dash and richer crystals, but moths can see it. */
const GLOW_AT = 0.6;
const DASH_RECHARGE_HOT = 1;
/** Each crystal carried makes the shell heat this much faster. */
const CRYSTAL_WEIGHT = 0.02;
/** A crystal taken while the shell glows fires into the glaze and mends this much of the shell. */
const GLOW_MEND = 0.15;
/** During the escape the broken roof lets cold air in: heat builds this much as fast. */
const ESCAPE_DRAUGHT = 0.5;

type Device = InputState['device'];
const KEYS: Record<Device, Record<Action, string>> = {
  keyboard: { primary: 'F or click', secondary: 'G', jump: 'Space', dash: 'Shift', use: 'E' },
  touch: { primary: 'the Grapple button', secondary: '', jump: 'the Jump button', dash: 'the Dash button', use: 'the Frost button' },
  gamepad: { primary: 'the right trigger', secondary: 'the left trigger', jump: 'A', dash: 'B', use: 'X' },
};

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 400);
  kit.renderer.toneMappingExposure = 1.1;
  kit.hud.crosshair(false);

  const world = buildWorld(kit, scene);
  const keyLight = buildKeyLight(kit, scene);
  const dust = buildDust(kit, scene);
  const particles = new Particles(kit.quality === 'low' ? 800 : 2000);
  scene.add(particles.points);
  const foes = new Foes(scene, particles, world.glow, kit.reducedMotion);
  const frostFx = new Frost(scene, world.glow, kit.reducedMotion);
  // One light that answers every action and hit with a pulse of its colour.
  const flash = new THREE.PointLight(0xffffff, 0, 11, 1.8);
  scene.add(flash);
  let flashPower = 0;
  const flashAt = (r: number, g: number, b: number, power: number) => {
    flash.color.setRGB(r, g, b);
    // Tuned against the bloom pass: a pulse lights the robot and the rock near it, never the whole view.
    flashPower = Math.max(flashPower, power * 0.4 * (kit.reducedMotion ? 0.5 : 1));
  };
  const sound = createSound(kit);
  const robot = buildRobot(kit);
  scene.add(robot.group);

  // The grapple cable.
  const cablePositions = new Float32Array(6);
  const cableGeometry = new THREE.BufferGeometry();
  cableGeometry.setAttribute('position', new THREE.BufferAttribute(cablePositions, 3));
  const cable = new THREE.Line(cableGeometry, new THREE.LineBasicMaterial({ color: new THREE.Color(0.6, 2, 2.4) }));
  cable.frustumCulled = false;
  cable.visible = false;
  scene.add(cable);

  // ---- the run -------------------------------------------------------------
  const player = new THREE.Vector3();
  const velocity = new THREE.Vector3();
  const lastSafe = new THREE.Vector3();
  const focus = new THREE.Vector3();
  const scratch = new THREE.Vector3();
  const handAt = new THREE.Vector3();
  const viewSize = new THREE.Vector2();
  const ground: Ground = { y: 0, lava: false };
  const g0 = new THREE.Vector3();
  const g1 = new THREE.Vector3();
  const g2 = new THREE.Vector3();
  let grappleAnchor: Anchor | null = null;
  let grappleT = 0;
  let grappleTime = 1;

  let phase: Phase = 'descend';
  let pace = 1;
  let hurtScale = 1;
  let collapseSpeed = 4.8;
  let time = 0;
  let clock = 0;
  let score = 0;
  let progress = 0;
  let health = 1;
  let heat = 0;
  let carried = 0;
  let found = 0;
  let shattered = 0;
  let burns = 0;
  let deepest = 0;
  let escapeFrom = LENGTH;
  let behind = Infinity;
  let facing = Math.PI;
  let camYaw = 0;
  let camPitch = 0.32;
  let shake = 0;
  let grounded = true;
  let coyote = 0;
  let airTime = 0;
  let dashCharges = 1;
  let dashTimer = 0;
  let dashRefill = 0;
  const dashDir = new THREE.Vector3();
  let invulnerable = 0;
  let hurtFlash = 0;
  let crackIn = 0;
  let ventIndex = -1;
  let warnedHot = false;
  let warnedDry = -1;
  let over = false;
  let started = false;
  let lavaNear = 0;
  let frost = 1;
  let frostFill = 0;
  let frostStart = 1;
  let freezeSeconds = 5.5;
  let sense = 0.45;
  let onCrust = false;
  let glowing = false;
  let zone = 0;
  let mothsDown = 0;
  let frostsUsed = 0;
  let emptyNote = 0;
  let device: Device = 'keyboard';
  let cooling = false;
  let stepDistance = 0;
  let crystalNear = 0;
  const hints = new Set<string>();
  const key = (action: Action): string => KEYS[device][action];
  /** A teaching line, said once a run. */
  const hint = (id: string, text: string, seconds = 4.5) => {
    if (hints.has(id)) return;
    hints.add(id);
    kit.hud.say(text, seconds);
  };

  const fmtTime = (t: number): string => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
  const bestSlot = (): string => (pace > 1 ? 'bestMolten' : 'best');

  const knockFrom = (fromX: number, fromZ: number, push: number) => {
    const d = Math.hypot(player.x - fromX, player.z - fromZ) || 1;
    // A hit never throws the robot into lava: near an edge it only lifts it.
    groundAt(player.x + ((player.x - fromX) / d) * 2.6, player.z + ((player.z - fromZ) / d) * 2.6, player.y, ground);
    const strength = ground.lava ? push * 0.15 : push;
    velocity.x = ((player.x - fromX) / d) * strength;
    velocity.z = ((player.z - fromZ) / d) * strength;
    velocity.y = Math.max(velocity.y, 4);
    grounded = false;
  };

  const events: FoeEvents = {
    hurt(amount: number, extraHeat: number, fromX: number, fromZ: number, cause: Cause) {
      if (over || invulnerable > 0) return false;
      if ((cause === 'crawler' || cause === 'moth') && dashTimer > 0) return false;
      health = Math.max(0, health - amount * hurtScale);
      heat = Math.min(1, heat + extraHeat);
      invulnerable = 1.1;
      hurtFlash = 1;
      knockFrom(fromX, fromZ, 7);
      sound.play('hurt');
      flashAt(3, 0.6, 0.15, cause === 'moth' ? 40 : 60);
      if (cause === 'moth') hint('moth-hit', 'A cinder moth burst on you and poured in heat. Cool the shell and they lose you.');
      if (!kit.reducedMotion) shake = Math.max(shake, 0.35);
      particles.burst(player.x, player.y + 1, player.z, 18, 4, 0.6, 0.2, 1.6, 1.8, 1.7, -8);
      return true;
    },
    sound(name) { sound.play(name); },
    shake(amount) { if (!kit.reducedMotion) shake = Math.max(shake, amount); },
    shattered(x, z) {
      shattered += 1;
      score += Math.round(60 * pace);
      dashCharges = Math.min(1, dashCharges + 1);
      particles.burst(x, player.y + 0.6, z, 20, 3, 0.8, 0.2, 2.6, 1, 0.3, 2);
      flashAt(3, 1.2, 0.3, 50);
      if (!kit.reducedMotion) shake = Math.max(shake, 0.18);
      hint('shattered', 'Crawler shattered. Dash through them, or freeze them with frost and walk into them.', 3.5);
    },
    mothDown(x, y, z) {
      mothsDown += 1;
      score += Math.round(30 * pace);
      sound.play('shatter');
      particles.burst(x, y, z, 14, 3, 0.6, 0.18, 3, 1.4, 0.4, -2);
      flashAt(3, 1.3, 0.3, 30);
    },
  };

  const lavaBurn = () => {
    burns += 1;
    health = Math.max(0, health - 0.16 * hurtScale);
    heat = Math.min(1, heat + 0.35);
    hurtFlash = 1;
    onCrust = false;
    sound.play('sizzle');
    flashAt(3, 0.9, 0.1, 90);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.5);
    particles.burst(player.x, player.y + 0.3, player.z, 60, 6, 1, 0.35, 3, 1.2, 0.2, -4);
    player.copy(lastSafe);
    velocity.set(0, 0, 0);
    grounded = true;
    invulnerable = 1.2;
    grappleAnchor = null;
    kit.hud.say(health > 0 ? 'Lava. The glaze boiled. Jump the short breaks; grapple the wide ones.' : 'Lava.', 4);
  };

  /** The grapple ring the robot can reach now, if any. */
  const reachable = (): Anchor | null => {
    let best: Anchor | null = null;
    let bestD = GRAPPLE_RANGE;
    for (const a of ANCHORS) {
      const d = Math.hypot(a.x - player.x, a.y - (player.y + 1.2), a.z - player.z);
      if (d < bestD) { bestD = d; best = a; }
    }
    return best;
  };

  const startGrapple = (a: Anchor) => {
    const ps = -player.z;
    const beyond = ps < a.s ? a.gap.s1 + 2.6 : a.gap.s0 - 2.6;
    g0.copy(player);
    g2.set(centerX(beyond), baseY(beyond), -beyond);
    // A quadratic curve whose middle passes just under the ring.
    scratch.set(a.x, a.y - 2.1, a.z);
    g1.copy(scratch).multiplyScalar(2).addScaledVector(g0, -0.5).addScaledVector(g2, -0.5);
    grappleTime = THREE.MathUtils.clamp(g0.distanceTo(g2) / 13, 0.8, 1.5);
    grappleT = 0;
    grappleAnchor = a;
    dashTimer = 0;
    sound.play('grapple');
    flashAt(0.6, 2, 2.6, 35);
    particles.burst(a.x, a.y, a.z, 16, 3, 0.5, 0.15, 0.8, 2, 2.6, -4);
  };

  /** Let the bottled cold out: cool the shell, freeze what is near, crust the lava. */
  const castFrost = () => {
    frost -= 1;
    frostsUsed += 1;
    heat = Math.max(0, heat - FROST_COOL);
    frostFx.burst(player.x, player.y, player.z);
    const caught = foes.freeze(player.x, player.y + 0.6, player.z, FROST_REACH, freezeSeconds, events);
    sound.play('frost');
    flashAt(0.7, 1.8, 3, 110);
    if (!kit.reducedMotion) shake = Math.max(shake, 0.2);
    for (let i = 0; i < 70; i += 1) {
      const a = (i / 70) * Math.PI * 2;
      const sp = 7 + Math.random() * 3;
      particles.emit({ x: player.x, y: player.y + 0.4, z: player.z, vx: Math.cos(a) * sp, vy: 0.6 + Math.random(), vz: Math.sin(a) * sp, life: 0.7, size: 0.22, r: 0.8, g: 1.8, b: 2.6, drag: 2.2 });
    }
    let lava = false;
    for (let i = 0; i < 12 && !lava; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      groundAt(player.x + Math.cos(a) * FROST_REACH * 0.7, player.z + Math.sin(a) * FROST_REACH * 0.7, player.y + 5, ground);
      lava = ground.lava;
    }
    if (lava) hint('crust', 'The lava crusted over. Cross before it melts: it holds about six seconds.');
    else if (caught > 0) hint('froze', 'Frozen solid. Walk into a frozen crawler to shatter it.');
    else hint('frost-cool', 'Frost cools the shell at once. Save it for lava or a swarm.');
  };

  const take = (index: number) => {
    const c = world.crystals[index];
    c.taken = true;
    c.group.visible = false;
    found += 1;
    const bonus = (phase === 'escape' ? 160 : 100) * (glowing ? 1.5 : 1);
    score += Math.round(bonus * pace);
    const mended = glowing && health < 1;
    if (glowing) health = Math.min(1, health + GLOW_MEND);
    heat = Math.max(0, heat - 0.1);
    sound.play('crystal');
    const colour = new THREE.Color().setHSL(c.hue, 0.8, 0.6);
    particles.burst(c.x, c.y, c.z, 50, 5, 0.9, 0.25, colour.r * 2.5, colour.g * 2.5, colour.b * 2.5, 1);
    flashAt(colour.r * 2.5, colour.g * 2.5, colour.b * 2.5, 70);
    if (mended) { sound.play('glow'); particles.burst(player.x, player.y + 1, player.z, 30, 2, 0.8, 0.2, 3, 1.6, 0.6, 2); }
    if (phase === 'escape') { kit.hud.say(mended ? 'A spare crystal, fired into the shell. Keep climbing!' : 'A spare crystal. Keep climbing!', 2); return; }
    if (mended) hint('mend', 'Fired glaze: a crystal taken while the shell glows mends it.', 3.5);
    carried += 1;
    if (carried >= NEEDED) {
      phase = 'escape';
      escapeFrom = -player.z;
      foes.collapse(Math.min(LENGTH, escapeFrom + 32), collapseSpeed);
      sound.play('collapse');
      if (!kit.reducedMotion) shake = Math.max(shake, 0.8);
      kit.hud.say('Twelve crystals. The roof is falling: run for the mouth! Cold air leaks through the cracks.', 6);
    } else if (carried === 1) {
      kit.hud.say(`Glaze crystal. ${NEEDED - 1} more. Each one cools the shell a little.`, 4);
    } else if (carried === 3) {
      kit.hud.say('Three. Crystals hold heat: the more you carry, the faster the shell heats.', 4.5);
    } else if (carried === 10) {
      kit.hud.say('Ten. Two more, then the long climb back.', 3.5);
    } else {
      kit.hud.say(`${carried} of ${NEEDED} crystals.`, 2.2);
    }
  };

  const finish = (won: boolean, reason: string, title: string) => {
    over = true;
    cable.visible = false;
    kit.store.set(bestSlot(), Math.max(Math.floor(score), Number(kit.store.get(bestSlot())) || 0));
    kit.end({
      won,
      title,
      reason,
      results: [
        { label: 'Time', value: fmtTime(time) },
        { label: 'Crystals', value: `${carried} of ${NEEDED}${found > carried ? ` (+${found - carried})` : ''}` },
        { label: 'Deepest', value: `${Math.round(deepest)} m` },
        { label: 'Crawlers shattered', value: String(shattered) },
        { label: 'Moths burst', value: String(mothsDown) },
        { label: 'Lava burns', value: String(burns) },
      ],
    });
  };

  const placeCamera = (dt: number, snap: boolean) => {
    scratch.set(player.x, player.y + 1.4, player.z);
    if (snap) focus.copy(scratch); else focus.lerp(scratch, 1 - Math.exp(-dt * 10));
    const distance = 6.4;
    const flat = Math.cos(camPitch) * distance;
    camera.position.set(focus.x + Math.sin(camYaw) * flat, focus.y + Math.sin(camPitch) * distance, focus.z + Math.cos(camYaw) * flat);
    // Keep the camera inside the tube.
    const s = THREE.MathUtils.clamp(-camera.position.z, -14, LENGTH - 0.8);
    camera.position.z = -s;
    const c = centerX(s);
    const w = halfWidth(s) - 0.4;
    camera.position.x = THREE.MathUtils.clamp(camera.position.x, c - w, c + w);
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, baseY(s) + 0.5, baseY(s) + roofHeight(s) - 0.8);
    if (shake > 0.001) {
      camera.position.x += (Math.random() - 0.5) * shake;
      camera.position.y += (Math.random() - 0.5) * shake;
      shake *= Math.max(0, 1 - dt * 6);
    }
    camera.lookAt(focus.x, focus.y + 0.4, focus.z);
  };

  const animate = (dt: number, speed: number) => {
    clock += dt;
    robot.group.position.copy(player);
    robot.group.rotation.y = facing;
    robot.update(dt, { time: clock, speed, airborne: !grounded, grappling: grappleAnchor !== null, dashing: dashTimer > 0, heat, health, hurt: hurtFlash, carried });
    robot.group.visible = !(invulnerable > 0 && !over && !kit.reducedMotion && Math.floor(clock * 14) % 2 === 0 && grappleAnchor === null);
    robot.group.updateMatrixWorld(true);
    world.lamp.position.set(player.x + Math.sin(facing) * 0.8, player.y + 2.2, player.z + Math.cos(facing) * 0.8);
    world.update(dt, clock, focus, heat);
    flash.position.set(player.x, player.y + 1.6, player.z);
    flash.intensity = flashPower;
    flashPower *= Math.exp(-dt * 7);
    frostFx.update(dt, clock);
    keyLight.follow(focus);
    // The key light breathes with the kiln, and swells as the shell heats.
    keyLight.light.intensity = 1.15 + heat * 0.35 + Math.sin(clock * 0.8) * (kit.reducedMotion ? 0 : 0.08);
    // Molten glass drips from the roof near the robot.
    if (Math.random() < dt * (kit.quality === 'low' ? 1.5 : 3.5)) {
      const ds = -player.z + (Math.random() - 0.3) * 20;
      if (ds > 4 && ds < LENGTH) {
        const lat = (Math.random() - 0.5) * halfWidth(ds) * 1.2;
        particles.emit({ x: centerX(ds) + lat, y: baseY(ds) + roofHeight(ds) * 0.86, z: -ds, vx: 0, vy: -0.5, vz: 0, life: 1.6, size: 0.12, r: 3, g: 1.2, b: 0.3, lift: -9, drag: 0.1 });
      }
    }
    // Embers rising from the lava near by, and steam off a hot shell.
    if (Math.random() < dt * 14) {
      const a = Math.random() * Math.PI * 2;
      const r = 2 + Math.random() * 12;
      const ex = player.x + Math.cos(a) * r;
      const ez = player.z + Math.sin(a) * r;
      particles.emit({ x: ex, y: baseY(-ez) - 0.6, z: ez, vx: (Math.random() - 0.5) * 0.5, vy: 1 + Math.random(), vz: -0.3, life: 3, size: 0.07, r: 3, g: 1.1, b: 0.3, lift: 0.3, drag: 0.2 });
    }
    if (heat > 0.6 && Math.random() < dt * 12 * heat) {
      particles.emit({ x: player.x + (Math.random() - 0.5) * 0.6, y: player.y + 1.4, z: player.z + (Math.random() - 0.5) * 0.6, vx: 0, vy: 1.2, vz: 0, life: 1, size: 0.22, r: 0.5, g: 0.45, b: 0.42, lift: 0.5, drag: 0.6 });
    }
    for (const v of world.vents) {
      if (v.charge < 0.1 || Math.abs(v.z - player.z) > 40) continue;
      if (Math.random() < dt * 10 * v.charge) {
        particles.emit({ x: v.x + (Math.random() - 0.5) * 2.4, y: v.y + 0.2, z: v.z + (Math.random() - 0.5) * 2.4, vx: 0, vy: 1.5 + Math.random(), vz: 0, life: 2, size: 0.3, r: 0.5, g: 1.1, b: 1.6, lift: 0.4, drag: 0.4 });
      }
    }
    kit.renderer.getDrawingBufferSize(viewSize);
    particles.update(dt, viewSize.y, camera.fov);
    dust.update(clock, camera.position, viewSize.y, camera.fov, phase === 'escape' && !over ? Math.max(0.35, 1 - behind / 50) : 0);
  };

  const nearestLava = (): number => {
    let best = 0;
    const ps = -player.z;
    for (const g of GAPS) {
      const d = Math.max(0, Math.max(g.s0 - ps, ps - g.s1));
      best = Math.max(best, 1 - d / 14);
    }
    return Math.max(0, best);
  };

  // ---- drawing, with a soft glow on everything bright ----------------------
  let composer: EffectComposer | null = null;
  const sized = new THREE.Vector2();
  let composedAt = '';
  let composedRatio = 1;
  let grade: ShaderPass | null = null;
  let coldNow = 0;
  const render = (renderer: THREE.WebGLRenderer) => {
    if (kit.quality === 'low') { renderer.render(scene, camera); return; }
    renderer.getDrawingBufferSize(sized);
    // The composer multiplies the sizes it is given by the pixel ratio it read when it was built, and the
    // drawing buffer is already in device pixels: give it the size divided by that ratio, and build it again
    // when the kit changes the ratio to hold the frame rate.
    const ratio = renderer.getPixelRatio();
    if (composer && ratio !== composedRatio) {
      for (const pass of composer.passes) pass.dispose();
      composer.dispose();
      composer = null;
      grade = null;
      composedAt = '';
    }
    if (!composer) {
      composedRatio = ratio;
      const target = new THREE.WebGLRenderTarget(sized.x, sized.y, { type: THREE.HalfFloatType, samples: kit.quality === 'high' ? 4 : 0 });
      composer = new EffectComposer(renderer, target);
      composer.addPass(new RenderPass(scene, camera));
      composer.addPass(new UnrealBloomPass(new THREE.Vector2(sized.x / 2, sized.y / 2), 0.65, 0.6, 0.95));
      composer.addPass(new OutputPass());
      grade = new ShaderPass(GRADE_SHADER);
      composer.addPass(grade);
    }
    if (grade) {
      const u = grade.uniforms;
      u.uTime.value = kit.reducedMotion ? 0 : clock;
      u.uHeat.value = over ? 0 : heat;
      u.uHurt.value = kit.reducedMotion ? 0 : hurtFlash;
      coldNow += ((cooling ? 1 : 0) - coldNow) * 0.08;
      u.uCold.value = coldNow;
      u.uHaze.value = kit.reducedMotion ? 0 : 1;
    }
    const key = `${sized.x}x${sized.y}`;
    if (key !== composedAt) { composedAt = key; composer.setSize(sized.x / composedRatio, sized.y / composedRatio); }
    composer.render();
  };

  const resetPlayer = () => {
    player.set(centerX(START_S), baseY(START_S), -START_S);
    lastSafe.copy(player);
    velocity.set(0, 0, 0);
  };

  const game: Game = {
    scene,
    camera,
    render,
    start(options: RunOptions) {
      const molten = options.difficulty === 'molten';
      pace = molten ? 1.25 : 1;
      frostStart = molten ? 0 : 1;
      freezeSeconds = molten ? 4 : 5.5;
      sense = molten ? 0.34 : 0.45;
      hurtScale = molten ? 1.3 : 1;
      collapseSpeed = molten ? 5.4 : 4.8;
      phase = 'descend';
      resetPlayer();
      world.reset();
      foes.reset();
      frostFx.reset();
      particles.clear();
      cooling = false; stepDistance = 0; crystalNear = 0;
      frost = frostStart; frostFill = 0; onCrust = false; glowing = false; zone = 0; mothsDown = 0; frostsUsed = 0; emptyNote = 0;
      hints.clear();
      flashPower = 0;
      facing = Math.PI;
      camYaw = 0;
      camPitch = 0.32;
      time = 0; score = 0; progress = 0; health = 1; heat = 0; carried = 0; found = 0; shattered = 0; burns = 0; deepest = 0;
      behind = Infinity; escapeFrom = LENGTH;
      grounded = true; coyote = 0; airTime = 0; dashCharges = 1; dashTimer = 0; dashRefill = 0;
      invulnerable = 0; hurtFlash = 0; crackIn = 0; ventIndex = -1; warnedHot = false; warnedDry = -1;
      grappleAnchor = null;
      cable.visible = false;
      over = false;
      started = true;
      placeCamera(0, true);
      kit.hud.say(molten ? 'Molten: the heat climbs faster, hits land harder and you start with no frost.' : 'Head down the tube. Twelve glaze crystals, then back up.', 5);
    },
    update(dt: number, input: InputState) {
      if (over) return;
      time += dt;
      device = input.device;
      emptyNote = Math.max(0, emptyNote - dt);
      invulnerable = Math.max(0, invulnerable - dt);
      hurtFlash = Math.max(0, hurtFlash - dt * 2.5);

      // Look.
      camYaw -= input.look.x;
      camPitch = THREE.MathUtils.clamp(camPitch - input.look.y, -0.25, 1.2);

      // Where the stick points, turned by the camera.
      const fx = -Math.sin(camYaw);
      const fz = -Math.cos(camYaw);
      const rx = Math.cos(camYaw);
      const rz = -Math.sin(camYaw);
      let wantX = rx * input.move.x + fx * input.move.y;
      let wantZ = rz * input.move.x + fz * input.move.y;
      const want = Math.hypot(wantX, wantZ);
      if (want > 1) { wantX /= want; wantZ /= want; }

      // Grapple.
      const target = grappleAnchor ? null : reachable();
      for (const view of world.anchors) view.material.emissiveIntensity = view.anchor === target ? 1.6 + Math.sin(clock * 8) * 0.4 : 0.2;
      if (input.pressed('primary')) {
        if (target && !grappleAnchor) startGrapple(target);
        else if (!grappleAnchor) {
          sound.play('empty');
          particles.burst(player.x, player.y + 1.4, player.z, 6, 2, 0.3, 0.1, 0.6, 1.6, 2, 0);
          if (emptyNote <= 0) { emptyNote = 4; kit.hud.say('No ring in reach. Rings hang over the wide lava breaks.', 2.5); }
        }
      }

      // Frost.
      if (input.pressed('use')) {
        if (frost >= 1) castFrost();
        else {
          sound.play('empty');
          if (emptyNote <= 0) { emptyNote = 4; kit.hud.say('No frost bottled. Stand in a vent until the shell is cool, then stay.', 3); }
        }
      }

      // Dash.
      if (dashCharges < 1) {
        dashRefill += dt;
        if (dashRefill >= (glowing ? DASH_RECHARGE_HOT : DASH_RECHARGE)) { dashRefill = 0; dashCharges = 1; }
      }
      if (input.pressed('dash') && dashCharges > 0 && dashTimer <= 0 && !grappleAnchor) {
        dashCharges = 0;
        dashTimer = DASH_TIME;
        if (want > 0.2) dashDir.set(wantX, 0, wantZ).normalize(); else dashDir.set(Math.sin(facing), 0, Math.cos(facing));
        velocity.y = Math.max(velocity.y, 1.5);
        sound.play('dash');
        flashAt(0.6, 1.8, 2.2, 30);
      }

      const wasGrounded = grounded;
      if (grappleAnchor) {
        grappleT = Math.min(1, grappleT + dt / grappleTime);
        const t = grappleT;
        const a = (1 - t) * (1 - t);
        const b = 2 * (1 - t) * t;
        const c = t * t;
        const nx = g0.x * a + g1.x * b + g2.x * c;
        const ny = g0.y * a + g1.y * b + g2.y * c;
        const nz = g0.z * a + g1.z * b + g2.z * c;
        velocity.set((nx - player.x) / Math.max(dt, 0.001), (ny - player.y) / Math.max(dt, 0.001), (nz - player.z) / Math.max(dt, 0.001));
        player.set(nx, ny, nz);
        grounded = false;
        if (grappleT >= 1) {
          grappleAnchor = null;
          velocity.multiplyScalar(0.4);
          velocity.y = Math.max(0, velocity.y);
          sound.play('release');
        }
      } else {
        if (dashTimer > 0) {
          dashTimer -= dt;
          velocity.x = dashDir.x * DASH_SPEED;
          velocity.z = dashDir.z * DASH_SPEED;
          for (let i = 0; i < 3; i += 1) {
            particles.emit({ x: player.x + (Math.random() - 0.5) * 0.5, y: player.y + 0.4 + Math.random(), z: player.z + (Math.random() - 0.5) * 0.5, vx: 0, vy: 0.2, vz: 0, life: 0.4, size: 0.25, r: 0.6, g: 1.8, b: 2.2 });
          }
        } else {
          const ease = Math.min(1, dt * (grounded ? 12 : AIR_CONTROL));
          velocity.x += (wantX * SPEED - velocity.x) * ease;
          velocity.z += (wantZ * SPEED - velocity.z) * ease;
        }
        coyote = grounded ? 0.12 : Math.max(0, coyote - dt);
        if (input.pressed('jump') && (grounded || coyote > 0)) {
          velocity.y = JUMP;
          grounded = false;
          coyote = 0;
          sound.play('jump');
          particles.burst(player.x, player.y + 0.1, player.z, 10, 2.2, 0.4, 0.18, 0.55, 0.45, 0.4, -2);
        }
        velocity.y -= GRAVITY * dt * (dashTimer > 0 ? 0.3 : 1);
        player.x += velocity.x * dt;
        player.z += velocity.z * dt;
        player.y += velocity.y * dt;
      }
      resolveWalls(player, RADIUS);
      groundAt(player.x, player.z, player.y, ground);
      onCrust = false;
      if (ground.lava && frostFx.holds(player.x, player.z)) {
        ground.lava = false;
        ground.y = frostFx.height(-player.z);
        onCrust = player.y - ground.y < 0.6;
        if (onCrust && frostFx.melting(player.x, player.z)) { kit.hud.say('The crust is melting. Get off it!', 2); sound.play('thaw'); }
      }
      if (!grappleAnchor) {
        if (ground.lava) {
          grounded = false;
          if (player.y <= ground.y + 0.1) lavaBurn();
        } else if (player.y <= ground.y || (wasGrounded && velocity.y <= 0 && player.y - ground.y < 0.45)) {
          if (!wasGrounded && airTime > 0.25) { sound.play('land'); particles.burst(player.x, ground.y + 0.1, player.z, 10, 2, 0.4, 0.2, 0.5, 0.4, 0.35); }
          player.y = ground.y;
          velocity.y = 0;
          grounded = true;
        } else {
          grounded = false;
        }
      }
      airTime = grounded ? 0 : airTime + dt;
      if (grounded && !ground.lava && !onCrust && !inGap(-player.z)) lastSafe.copy(player);
      const ps = -player.z;
      deepest = Math.max(deepest, ps);

      const speed = Math.hypot(velocity.x, velocity.z);
      // Footsteps: a clink every stride, a puff of grit every other one.
      if (grounded && !grappleAnchor && speed > 1) {
        stepDistance += speed * dt;
        if (stepDistance > 1.3) {
          stepDistance = 0;
          sound.play('step');
          if (kit.quality !== 'low') particles.burst(player.x, player.y + 0.05, player.z, 3, 0.8, 0.4, 0.14, 0.42, 0.34, 0.3, -1);
        }
      } else if (!grounded) {
        stepDistance = 1;
      }
      if (speed > 0.5) {
        let turn = Math.atan2(velocity.x, velocity.z) - facing;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        facing += turn * Math.min(1, dt * 12);
      }

      // Heat: builds faster the deeper the robot is; a vent takes it away.
      const depth = THREE.MathUtils.clamp(ps / LENGTH, 0, 1);
      // Once the roof breaks, cracks to the surface let a cold draught down the tube.
      const draught = phase === 'escape' ? ESCAPE_DRAUGHT : 1;
      heat += dt * (HEAT_SURFACE + depth * HEAT_DEEP) * pace * (1 + CRYSTAL_WEIGHT * carried) * draught;
      ventIndex = -1;
      for (let i = 0; i < world.vents.length; i += 1) {
        const v = world.vents[i];
        if (Math.hypot(v.x - player.x, v.z - player.z) < VENT_RADIUS && Math.abs(player.y - v.y) < 1.5) ventIndex = i;
      }
      let venting = false;
      if (ventIndex >= 0) {
        const v = world.vents[ventIndex];
        if (v.charge > 0.02 && heat > 0.02) {
          venting = true;
          heat = Math.max(0, heat - dt * VENT_COOL);
          v.charge = Math.max(0, v.charge - dt / VENT_SECONDS);
          if (heat <= 0.02 && frost < MAX_FROST) hint('bottle', 'Cool. Stay in the vent to bottle its cold air as frost.', 3.5);
        } else if (v.charge > 0.02 && frost < MAX_FROST) {
          // A cool shell bottles the vent's air instead.
          venting = true;
          frostFill += dt / BOTTLE_SECONDS;
          heat = Math.max(0, heat - dt * VENT_COOL);
          v.charge = Math.max(0, v.charge - dt / VENT_SECONDS);
          if (Math.random() < dt * 30) particles.emit({ x: v.x + (Math.random() - 0.5) * 3, y: v.y + 0.3, z: v.z + (Math.random() - 0.5) * 3, vx: (player.x - v.x) * 1.5, vy: 1.6, vz: (player.z - v.z) * 1.5, life: 0.6, size: 0.18, r: 0.8, g: 1.8, b: 2.6, drag: 1 });
          if (frostFill >= 1) {
            frostFill = 0;
            frost += 1;
            sound.play('bottle');
            flashAt(0.7, 1.8, 3, 60);
            if (!hints.has('frost')) hint('frost', `Frost bottled. ${key('use')} lets it out: it freezes lava, crawlers and moths around you.`, 5.5);
            else kit.hud.say(`Frost ${frost} of ${MAX_FROST}.`, 1.6);
          }
          if (v.charge <= 0.02 && warnedDry !== ventIndex) { warnedDry = ventIndex; kit.hud.say('This vent has run dry. It will breathe again in time.', 3.5); }
        }
      }
      if (heat > 0.75 && !warnedHot) { warnedHot = true; kit.hud.say(frost >= 1 ? `The shell is overheating. Find a blue vent, or let out frost with ${key('use')}.` : 'The shell is overheating. Find a cold vent, the blue glow.', 4); }
      const nowGlowing = heat >= GLOW_AT;
      if (nowGlowing && !glowing) {
        sound.play('glow');
        flashAt(3, 1.2, 0.3, 50);
        hint('glow', 'Your shell glows: faster dash, and crystals mend it and score more. Moths can see you.', 5);
      }
      glowing = nowGlowing;
      if (heat < 0.5) warnedHot = false;
      if (heat >= 1) {
        heat = 1;
        health = Math.max(0, health - (dt / CRACK_SECONDS) * pace);
        crackIn -= dt;
        if (crackIn <= 0) { crackIn = 0.7; sound.play('crack'); hurtFlash = Math.max(hurtFlash, 0.35); }
      }

      // Crystals.
      crystalNear = 0;
      for (let i = 0; i < world.crystals.length; i += 1) {
        const c = world.crystals[i];
        if (c.taken) continue;
        const d = Math.hypot(c.x - player.x, c.y - (player.y + 0.9), c.z - player.z);
        if (d < 1.6) take(i);
        else crystalNear = Math.max(crystalNear, 1 - d / 14);
      }
      cooling = venting;

      // Foes and the collapse.
      foes.update(dt, clock, player.x, player.y, player.z, dashTimer > 0, pace, events);
      const hunting = foes.updateMoths(dt, clock, player.x, player.y, player.z, heat, sense, dashTimer > 0, pace, events);
      if (hunting > 0) hint('hunt', `Cinder moths are hunting your hot shell. Dash through them (${key('dash')}) or cool down.`);

      // The stretches of the tube, and what each first teaches.
      if (phase === 'descend') {
        const z = zoneAt(ps);
        if (z > zone) { zone = z; kit.hud.say(ZONES[z].line, 4); sound.play('zone'); }
        if (ps > 17) hint('vent', 'A blue vent: stand in it to cool the shell.', 3.5);
        if (ps > 31) hint('jump', `A lava break. Jump it with ${key('jump')}.`, 3.5);
        if (ps > 56) hint('crawler', `A slag crawler. Dash through it with ${key('dash')}.`, 3.5);
        if (ps > 65) hint('grapple', `A wide break. Grapple the lit ring with ${key('primary')}.`, 4);
        if (ps > 128) hint('moths', 'Cinder moths under the roof. They hunt any shell hotter than half.', 4);
      }
      behind = foes.updateCollapse(dt, clock, player.x, player.y, player.z, camera, events);
      if (phase === 'escape' && behind < 30 && !kit.reducedMotion) shake = Math.max(shake, 0.06 * (1 - behind / 30));

      // Progress never goes down.
      let now = (carried / NEEDED) * 0.7;
      if (phase === 'escape') now = 0.7 + THREE.MathUtils.clamp(1 - Math.max(0, ps - HOME) / Math.max(1, escapeFrom - HOME), 0, 1) * 0.29;
      progress = Math.max(progress, now);

      placeCamera(dt, false);
      animate(dt, Math.min(1, speed / SPEED));

      // The cable.
      if (grappleAnchor) {
        robot.hand.getWorldPosition(handAt);
        cablePositions[0] = handAt.x; cablePositions[1] = handAt.y; cablePositions[2] = handAt.z;
        cablePositions[3] = grappleAnchor.x; cablePositions[4] = grappleAnchor.y; cablePositions[5] = grappleAnchor.z;
        cableGeometry.getAttribute('position').needsUpdate = true;
        cable.visible = true;
      } else {
        cable.visible = false;
      }

      lavaNear = nearestLava();
      sound.update(dt, { heat, lava: lavaNear, venting, collapse: phase === 'escape' ? THREE.MathUtils.clamp(1 - behind / 60, 0.25, 1) : 0, depth, crystal: crystalNear, health, playing: true });

      // The HUD.
      const hud = kit.hud;
      if (phase === 'descend') hud.objective(`Find glaze crystals: ${carried} of ${NEEDED}`);
      else hud.objective('Outrun the collapse to the mouth');
      hud.meter('shell', 'Shell', health);
      hud.meter('heat', glowing ? 'Heat: glowing' : 'Heat', heat);
      hud.meter('frost', `Frost ${frost}/${MAX_FROST}`, Math.min(1, (frost + frostFill) / MAX_FROST));
      hud.counter('crystals', 'Crystals', `${carried} / ${NEEDED}`);
      hud.counter('depth', phase === 'escape' ? 'Roof behind' : ZONES[zone].name, phase === 'escape' ? `${Math.max(0, Math.round(behind))} m` : `${Math.round(Math.max(0, ps))} m`);
      hud.counter('score', 'Score', String(Math.floor(score)));

      const markers: Marker[] = [];
      if (phase === 'descend') {
        const left = world.crystals.filter((c) => !c.taken).sort((a, b) => Math.hypot(a.x - player.x, a.z - player.z) - Math.hypot(b.x - player.x, b.z - player.z));
        for (let i = 0; i < Math.min(3, left.length); i += 1) markers.push({ x: left[i].x, y: left[i].y + 0.9, z: left[i].z, color: 'rgba(120, 220, 230, 0.95)' });
      } else {
        markers.push({ x: centerX(HOME), y: baseY(HOME) + 3, z: -HOME, color: 'rgba(235, 240, 255, 0.95)', urgent: true });
      }
      if (heat > 0.6) {
        let best = -1;
        let bestD = Infinity;
        world.vents.forEach((v, i) => {
          const d = Math.hypot(v.x - player.x, v.z - player.z);
          if (v.charge > 0.2 && d < bestD) { bestD = d; best = i; }
        });
        if (best >= 0) { const v = world.vents[best]; markers.push({ x: v.x, y: v.y + 1.5, z: v.z, color: 'rgba(110, 190, 255, 0.95)', urgent: heat > 0.85 }); }
      }
      const ring = target ? { x: target.x, y: target.y, z: target.z } : null;
      drawOverlay(hud.canvas, hud.layout(), { camera, markers, playerX: player.x, playerY: player.y, playerZ: player.z, health: Math.min(health, 1.05 - heat * 0.6), hurt: hurtFlash, anchor: ring, reducedMotion: kit.reducedMotion, time: clock });
      if (target && !grappleAnchor) {
        const word = input.device === 'touch' ? 'Tap Grapple' : input.device === 'gamepad' ? 'Right trigger' : 'F or click';
        hud.counter('grapple', 'Ring in reach', word);
      } else {
        hud.counter('grapple', 'Ring in reach', null);
      }

      // The end.
      if (phase === 'escape' && ps < HOME) {
        progress = 1;
        score += Math.round((500 + health * 400 + Math.max(0, 600 - time) * 2) * pace);
        sound.play('win');
        finish(true, `Back into daylight with ${carried} glaze crystals as the tube sealed itself behind you.`, 'Out of the kiln');
        return;
      }
      if (phase === 'escape' && behind <= 0) {
        health = 0;
        sound.play('lose');
        finish(false, 'The roof came down on you with the crystals still on your back.', 'Buried in the deep');
        return;
      }
      if (health <= 0) {
        sound.play('lose');
        finish(false, heat >= 1 ? 'The heat cracked your shell through. Cold vents keep it whole.' : 'Your shell shattered before you made it out.', 'Shell shattered');
      }
    },
    idle(dt: number) {
      // Title and end screens: the tube stays alive and the camera drifts.
      if (!started || !over) camYaw += dt * 0.08;
      hurtFlash = Math.max(0, hurtFlash - dt * 2.5);
      dashTimer = 0;
      cable.visible = false;
      placeCamera(dt, false);
      animate(dt, 0);
      cooling = false;
      sound.update(dt, { heat: 0, lava: nearestLava(), venting: false, collapse: 0, depth: 0, crystal: 0, health: 1, playing: false });
      clearOverlay(kit.hud.canvas);
    },
    snapshot() {
      return {
        score: Math.max(0, Math.floor(score)),
        progress,
        health,
        stats: {
          moveSpeed: SPEED,
          jumpHeight: Math.round(((JUMP * JUMP) / (2 * GRAVITY)) * 100) / 100,
          dashCharges: 1,
          grappleRange: GRAPPLE_RANGE,
          crystalCapacity: NEEDED,
          crystalsCarried: carried,
          glowMend: GLOW_MEND,
          heat: Math.round(heat * 100),
          hitDamage: Math.round(16 * hurtScale),
          frostCharges: frost,
          frostCapacity: MAX_FROST,
          frostReach: FROST_REACH,
          heatRatePerCrystal: CRYSTAL_WEIGHT,
        },
      };
    },
  };
  // Everything is in the scene now: say who throws shadows.
  castShadows(scene, world.receiveOnly);
  resetPlayer();
  camYaw = 0.6;
  placeCamera(0, true);
  return game;
}

export const gameDefinition: GameDefinition = {
  title: 'KILN DEEP',
  tagline: 'Twelve crystals down. One way up.',
  briefing: 'You are a ceramic robot deep in a cooling volcano, and the heat is cracking your shell. Gather twelve glaze crystals, cool off at the blue vents and grapple over the lava. Then outrun the collapsing roof back to daylight.',
  theme: { accent: '#ff8a3d', ink: '#f6ece4', surface: '#160b07' },
  actions: { primary: 'Grapple', jump: 'Jump', dash: 'Dash', use: 'Frost' },
  options: [
    { id: 'difficulty', label: 'Difficulty', choices: [{ id: 'cooling', label: 'Cooling' }, { id: 'molten', label: 'Molten' }] },
  ],
  setup,
};
