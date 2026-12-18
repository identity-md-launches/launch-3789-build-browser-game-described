// The lava tube, built from the numbers in level.ts: rock walls with hot
// seams, a basalt floor, one sheet of moving lava under it that shows wherever
// the floor drops away, stalactites, the crystals, the cold vents, the grapple
// rings and daylight at the mouth. Everything here is made in code.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import {
  ANCHORS, CHAMBERS, CHANNELS, CRYSTAL_SPOTS, GAPS, LAVA_DROP, LEDGES, LENGTH, MOUTH, VENT_SPOTS,
  baseY, centerX, channelAt, halfWidth, inGap, roofHeight, spotAt, type Anchor,
} from './level';
import { basaltTextures, glowTexture, makeRng } from './textures';

export interface Crystal { x: number; y: number; z: number; taken: boolean; group: THREE.Group; glow: THREE.Sprite; hue: number }
export interface Vent { x: number; y: number; z: number; charge: number; core: THREE.Mesh; mist: THREE.Mesh }
export interface AnchorView { anchor: Anchor; ring: THREE.Mesh; material: THREE.MeshStandardMaterial }

export interface World {
  crystals: Crystal[];
  vents: Vent[];
  anchors: AnchorView[];
  /** The robot's own lamp. */
  lamp: THREE.PointLight;
  glow: THREE.Texture;
  /** The tube's walls and floor: they take shadows but never throw them. */
  receiveOnly: Set<THREE.Object3D>;
  /** Put everything back as it was at the start of a run. */
  reset(): void;
  update(dt: number, time: number, focus: THREE.Vector3, heat: number): void;
}

const FOG = new THREE.Color(0x1c0c07);
const VENT_RADIUS = 1.9;
export { VENT_RADIUS };

/** A little bumpiness so walls are not smooth pipes. */
function lump(a: number, b: number): number {
  return Math.sin(a * 1.7 + b * 2.3) * 0.5 + Math.sin(a * 0.43 - b * 3.1) * 0.35 + Math.sin(a * 3.9 + b * 0.7) * 0.15;
}

const LAVA_VERTEX = `
varying vec3 vWorld;
varying float vDepth;
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWorld = world.xyz;
  vec4 mv = viewMatrix * world;
  vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;

const LAVA_FRAGMENT = `
uniform float uTime;
uniform vec3 uFog;
uniform float uFogDensity;
varying vec3 vWorld;
varying float vDepth;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0; float a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}
void main() {
  vec2 p = vWorld.xz * 0.35;
  // The lava runs down the tube, towards the heart, and churns.
  vec2 flow = vec2(0.0, uTime * 0.18);
  float n = fbm(p + flow + fbm(p * 0.7 - flow * 0.5) * 1.6);
  float crust = smoothstep(0.42, 0.62, n);
  float seam = 1.0 - smoothstep(0.0, 0.08, abs(n - 0.5));
  vec3 hot = vec3(3.2, 1.05, 0.18);
  vec3 warm = vec3(1.4, 0.28, 0.04);
  vec3 dark = vec3(0.09, 0.025, 0.015);
  vec3 col = mix(hot, warm, smoothstep(0.2, 0.45, n));
  col = mix(col, dark, crust);
  col += seam * vec3(2.4, 0.9, 0.2) * crust;
  col *= 0.85 + 0.15 * sin(uTime * 2.0 + vWorld.x * 0.7 + vWorld.z * 0.4);
  float fogAmount = 1.0 - exp(-uFogDensity * uFogDensity * vDepth * vDepth * 0.35);
  col = mix(col, uFog * 2.0, fogAmount);
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export function buildWorld(kit: Kit, scene: THREE.Scene): World {
  const rng = makeRng(4242);
  scene.background = FOG.clone();
  scene.fog = new THREE.FogExp2(FOG.getHex(), 0.03);
  const glow = glowTexture(kit);

  // ---- rock ----------------------------------------------------------------
  const rock = basaltTextures(kit, 17);
  const wallMaterial = new THREE.MeshStandardMaterial({
    map: rock.map, bumpMap: rock.bump, bumpScale: 2.2, emissiveMap: rock.glow, emissive: new THREE.Color(1, 0.45, 0.15), emissiveIntensity: 1.3,
    roughness: 0.92, metalness: 0.02, side: THREE.DoubleSide,
  });
  const floorMaterial = new THREE.MeshStandardMaterial({
    map: rock.map, bumpMap: rock.bump, bumpScale: 1.4, emissiveMap: rock.glow, emissive: new THREE.Color(1, 0.4, 0.12), emissiveIntensity: 0.55,
    roughness: 0.85, metalness: 0.04,
  });

  // The walls and roof: rings of points around the tube, joined into one surface.
  const step = 1.2;
  const rings = Math.ceil((LENGTH + 3 - MOUTH) / step);
  const around = 30;
  const wallPos: number[] = [];
  const wallUv: number[] = [];
  const wallIndex: number[] = [];
  for (let i = 0; i <= rings; i += 1) {
    const s = MOUTH + i * step;
    const c = centerX(s);
    const floor = baseY(s);
    const w = halfWidth(s) + 0.9;
    const roof = roofHeight(s);
    for (let j = 0; j <= around; j += 1) {
      const t = j / around;
      const a = -0.22 + t * (Math.PI + 0.44);
      const n = 1 + 0.13 * lump(s * 0.35, a * 2.2) + 0.05 * lump(s * 1.3, a * 6);
      wallPos.push(c + Math.cos(a) * w * n, floor - 0.9 + Math.sin(a) * (roof + 0.9) * n, -s);
      wallUv.push(t * 6, s / 7);
    }
  }
  for (let i = 0; i < rings; i += 1) {
    for (let j = 0; j < around; j += 1) {
      const a = i * (around + 1) + j;
      const b = a + around + 1;
      wallIndex.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const wallGeometry = new THREE.BufferGeometry();
  wallGeometry.setAttribute('position', new THREE.Float32BufferAttribute(wallPos, 3));
  wallGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(wallUv, 2));
  wallGeometry.setIndex(wallIndex);
  wallGeometry.computeVertexNormals();
  const walls = new THREE.Mesh(wallGeometry, wallMaterial);
  scene.add(walls);

  // The floor: drops away where there is lava.
  const fStep = 0.7;
  const fRows = Math.ceil((LENGTH + 2 - MOUTH) / fStep);
  const across = 34;
  const floorPos: number[] = [];
  const floorUv: number[] = [];
  const floorIndex: number[] = [];
  for (let i = 0; i <= fRows; i += 1) {
    const s = MOUTH + i * fStep;
    const c = centerX(s);
    const w = halfWidth(s) + 1;
    const floor = baseY(s);
    const gap = inGap(s) !== null;
    for (let j = 0; j <= across; j += 1) {
      const lat = -w + (j / across) * w * 2;
      let y = floor + 0.06 * lump(s * 0.9, lat * 0.8);
      if (gap || channelAt(s, lat)) y = floor - LAVA_DROP - 0.7;
      // Rubble piles up against the walls.
      y += Math.max(0, Math.abs(lat) - (w - 1.2)) * 0.6;
      floorPos.push(c + lat, y, -s);
      floorUv.push(lat / 5, s / 5);
    }
  }
  for (let i = 0; i < fRows; i += 1) {
    for (let j = 0; j < across; j += 1) {
      const a = i * (across + 1) + j;
      const b = a + across + 1;
      floorIndex.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const floorGeometry = new THREE.BufferGeometry();
  floorGeometry.setAttribute('position', new THREE.Float32BufferAttribute(floorPos, 3));
  floorGeometry.setAttribute('uv', new THREE.Float32BufferAttribute(floorUv, 2));
  floorGeometry.setIndex(floorIndex);
  floorGeometry.computeVertexNormals();
  const floorMesh = new THREE.Mesh(floorGeometry, floorMaterial);
  scene.add(floorMesh);

  // One sheet of lava under the whole floor, seen wherever the floor drops.
  const lavaPos: number[] = [];
  const lavaIndex: number[] = [];
  const lRows = Math.ceil((LENGTH + 2) / 2);
  for (let i = 0; i <= lRows; i += 1) {
    const s = i * 2;
    const c = centerX(s);
    const w = halfWidth(s) + 1.2;
    const y = baseY(s) - LAVA_DROP;
    for (let j = 0; j <= 8; j += 1) lavaPos.push(c - w + (j / 8) * w * 2, y, -s);
  }
  for (let i = 0; i < lRows; i += 1) {
    for (let j = 0; j < 8; j += 1) {
      const a = i * 9 + j;
      const b = a + 9;
      lavaIndex.push(a, a + 1, b, b, a + 1, b + 1);
    }
  }
  const lavaGeometry = new THREE.BufferGeometry();
  lavaGeometry.setAttribute('position', new THREE.Float32BufferAttribute(lavaPos, 3));
  lavaGeometry.setIndex(lavaIndex);
  const lavaUniforms = { uTime: { value: 0 }, uFog: { value: FOG.clone() }, uFogDensity: { value: 0.03 } };
  const lavaMaterial = new THREE.ShaderMaterial({ vertexShader: LAVA_VERTEX, fragmentShader: LAVA_FRAGMENT, uniforms: lavaUniforms });
  scene.add(new THREE.Mesh(lavaGeometry, lavaMaterial));

  // Ledges: squat basalt columns.
  for (const l of LEDGES) {
    const at = spotAt(l.s, l.lat);
    const geometry = new THREE.CylinderGeometry(l.r, l.r * 1.12, l.h + 1, 9, 2);
    const mesh = new THREE.Mesh(geometry, floorMaterial);
    mesh.position.set(at.x, baseY(l.s) + l.h - (l.h + 1) / 2, at.z);
    mesh.rotation.y = rng() * Math.PI;
    scene.add(mesh);
  }

  // Stalactites and fallen boulders.
  const fang = new THREE.ConeGeometry(0.35, 1, 6, 1).translate(0, -0.5, 0);
  const fangCount = Math.round(LENGTH * (kit.quality === 'low' ? 0.6 : 1.2));
  const fangs = new THREE.InstancedMesh(fang, wallMaterial, fangCount);
  const boulder = new THREE.DodecahedronGeometry(1, 0);
  const boulderCount = Math.round(LENGTH * (kit.quality === 'low' ? 0.34 : 0.68));
  const boulders = new THREE.InstancedMesh(boulder, floorMaterial, boulderCount);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const e = new THREE.Euler();
  const v = new THREE.Vector3();
  const sc = new THREE.Vector3();
  for (let i = 0; i < fangCount; i += 1) {
    const s = MOUTH + 4 + rng() * (LENGTH - MOUTH - 4);
    const lat = (rng() - 0.5) * halfWidth(s) * 1.5;
    v.set(centerX(s) + lat, baseY(s) + roofHeight(s) * (0.92 - Math.pow(Math.abs(lat) / halfWidth(s), 2) * 0.35), -s);
    const len = 0.8 + rng() * 2.6;
    sc.set(0.6 + rng() * 0.8, len, 0.6 + rng() * 0.8);
    q.setFromEuler(e.set((rng() - 0.5) * 0.2, rng() * 6, (rng() - 0.5) * 0.2));
    fangs.setMatrixAt(i, m.compose(v, q, sc));
  }
  for (let i = 0; i < boulderCount; i += 1) {
    const s = MOUTH + 2 + rng() * (LENGTH - MOUTH - 2);
    const side = rng() < 0.5 ? -1 : 1;
    const w = halfWidth(s);
    const lat = side * (w - 0.2 + rng() * 0.9);
    const size = 0.4 + rng() * 1.1;
    v.set(centerX(s) + lat, baseY(s) + size * 0.3, -s);
    sc.set(size, size * (0.6 + rng() * 0.5), size);
    q.setFromEuler(e.set(rng() * 6, rng() * 6, rng() * 6));
    boulders.setMatrixAt(i, m.compose(v, q, sc));
  }
  scene.add(fangs, boulders);

  // ---- light ---------------------------------------------------------------
  scene.add(new THREE.HemisphereLight(0x6a4a3a, 0x2a0a04, 0.9));
  const lamp = new THREE.PointLight(0xfff0dc, 22, 16, 1.6);
  scene.add(lamp);
  // Daylight at the mouth, falling in.
  const sky = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.4, 2.1), fog: false }));
  sky.position.set(centerX(MOUTH), baseY(MOUTH) + 4, -MOUTH + 1.5);
  sky.rotation.y = Math.PI;
  scene.add(sky);
  const day = new THREE.SpotLight(0xcfe2ff, 260, 60, 0.7, 0.6, 1.4);
  day.position.set(centerX(MOUTH), baseY(MOUTH) + 6, -MOUTH);
  day.target.position.set(centerX(8), baseY(8), -8);
  scene.add(day, day.target);
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(2.5, 6, 22, 24, 1, true),
    new THREE.MeshBasicMaterial({ map: glow, color: 0x9fb8d8, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false }),
  );
  shaft.position.set(centerX(0), baseY(0) + 4, 6);
  shaft.rotation.x = Math.PI / 2 - 0.25;
  scene.add(shaft);

  // Lava light: a few orange lights moved to the lava nearest the robot.
  const lavaSpots: THREE.Vector3[] = [];
  for (const g of GAPS) { const s = (g.s0 + g.s1) / 2; lavaSpots.push(new THREE.Vector3(centerX(s), baseY(s), -s)); }
  for (const ch of CHANNELS) {
    for (let s = ch.s0 + 3; s < ch.s1; s += 7) lavaSpots.push(new THREE.Vector3(centerX(s) + ch.side * (halfWidth(s) - ch.width / 2), baseY(s), -s));
  }
  // The Kiln Heart glows at the bottom.
  lavaSpots.push(new THREE.Vector3(centerX(LENGTH - 2), baseY(LENGTH) + 2, -LENGTH + 2));
  const lavaLights: THREE.PointLight[] = [];
  const lightCount = kit.quality === 'low' ? 3 : 5;
  for (let i = 0; i < lightCount; i += 1) {
    const light = new THREE.PointLight(0xff6a1c, 70, 22, 1.5);
    scene.add(light);
    lavaLights.push(light);
  }
  const heart = new THREE.Mesh(new THREE.SphereGeometry(3.2, 24, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 0.9, 0.2) }));
  heart.position.set(centerX(LENGTH), baseY(LENGTH) + 3.4, -LENGTH - 1.2);
  scene.add(heart);

  // ---- crystals ------------------------------------------------------------
  const crystalGeometry = new THREE.OctahedronGeometry(0.32, 0).scale(1, 2.1, 1);
  const hues = [0.58, 0.47, 0.02, 0.72];
  const crystals: Crystal[] = CRYSTAL_SPOTS.map(([s, lat, up], index) => {
    const at = spotAt(s, lat);
    const hue = hues[index % hues.length];
    const colour = new THREE.Color().setHSL(hue, 0.8, 0.55);
    const material = new THREE.MeshPhysicalMaterial({
      color: colour, emissive: colour, emissiveIntensity: 0.9, roughness: 0.12, metalness: 0.1,
      clearcoat: 1, clearcoatRoughness: 0.05, iridescence: 0.8, iridescenceIOR: 1.6, transparent: true, opacity: 0.92,
    });
    const group = new THREE.Group();
    for (let k = 0; k < 3; k += 1) {
      const shard = new THREE.Mesh(crystalGeometry, material);
      shard.position.set((k - 1) * 0.22, k === 1 ? 0.12 : -0.05, k === 1 ? 0 : 0.08);
      shard.rotation.z = (k - 1) * 0.42;
      shard.scale.setScalar(k === 1 ? 1 : 0.7);
      group.add(shard);
    }
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: colour, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.scale.setScalar(2.4);
    group.add(halo);
    group.position.set(at.x, at.y + up, at.z);
    scene.add(group);
    return { x: at.x, y: at.y + up, z: at.z, taken: false, group, glow: halo, hue };
  });

  // ---- cold vents ----------------------------------------------------------
  const ventRock = new THREE.TorusGeometry(VENT_RADIUS, 0.35, 8, 20).rotateX(Math.PI / 2);
  const vents: Vent[] = VENT_SPOTS.map(([s, lat]) => {
    const at = spotAt(s, lat);
    const rim = new THREE.Mesh(ventRock, floorMaterial);
    rim.position.set(at.x, at.y + 0.05, at.z);
    const core = new THREE.Mesh(
      new THREE.CircleGeometry(VENT_RADIUS - 0.1, 24).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 1.4, 2.2) }),
    );
    core.position.set(at.x, at.y + 0.04, at.z);
    const mist = new THREE.Mesh(
      new THREE.CylinderGeometry(VENT_RADIUS * 0.9, VENT_RADIUS * 1.2, 5, 20, 1, true),
      new THREE.MeshBasicMaterial({ map: glow, color: 0x7fd4ff, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }),
    );
    mist.position.set(at.x, at.y + 2.5, at.z);
    scene.add(rim, core, mist);
    return { x: at.x, y: at.y, z: at.z, charge: 1, core, mist };
  });
  // A few blue lights, moved to the vents nearest the robot: every lit surface pays for each light in
  // the scene, so the tube keeps a fixed handful instead of one per vent.
  const ventLights: THREE.PointLight[] = [];
  for (let i = 0; i < (kit.quality === 'low' ? 2 : 3); i += 1) {
    const light = new THREE.PointLight(0x6fc8ff, 0, 9, 1.6);
    scene.add(light);
    ventLights.push(light);
  }
  const ventOrder: Array<{ d: number; v: Vent }> = vents.map((vent) => ({ d: 0, v: vent }));

  // ---- grapple rings -------------------------------------------------------
  const ringGeometry = new THREE.TorusGeometry(0.55, 0.11, 10, 28);
  const chainMaterial = new THREE.MeshStandardMaterial({ color: 0x3a3532, roughness: 0.5, metalness: 0.8 });
  const anchors: AnchorView[] = ANCHORS.map((anchor) => {
    const material = new THREE.MeshStandardMaterial({ color: 0x8a7f78, roughness: 0.35, metalness: 0.9, emissive: new THREE.Color(0.2, 0.8, 1), emissiveIntensity: 0.2 });
    const ring = new THREE.Mesh(ringGeometry, material);
    ring.position.set(anchor.x, anchor.y, anchor.z);
    const roof = baseY(anchor.s) + roofHeight(anchor.s);
    const chainLength = Math.max(0.5, roof - anchor.y - 0.5);
    const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, chainLength, 6), chainMaterial);
    chain.position.set(anchor.x, anchor.y + 0.55 + chainLength / 2, anchor.z);
    scene.add(ring, chain);
    return { anchor, ring, material };
  });

  // Chamber floors get a scatter of cooled glass that catches the light.
  const glass = new THREE.InstancedMesh(new THREE.TetrahedronGeometry(0.12, 0), new THREE.MeshStandardMaterial({ color: 0x1a1a22, roughness: 0.1, metalness: 0.6 }), 280);
  for (let i = 0; i < 280; i += 1) {
    const c = CHAMBERS[i % CHAMBERS.length];
    const s = c + (rng() - 0.5) * 24;
    const lat = (rng() - 0.5) * halfWidth(s) * 1.4;
    if (channelAt(s, lat) || inGap(s)) { glass.setMatrixAt(i, m.makeScale(0, 0, 0)); continue; }
    v.set(centerX(s) + lat, baseY(s) + 0.05, -s);
    q.setFromEuler(e.set(rng() * 6, rng() * 6, rng() * 6));
    glass.setMatrixAt(i, m.compose(v, q, sc.setScalar(0.6 + rng())));
  }
  scene.add(glass);

  const byDistance: Array<{ d: number; p: THREE.Vector3 }> = lavaSpots.map((p) => ({ d: 0, p }));

  return {
    crystals,
    vents,
    anchors,
    lamp,
    glow,
    receiveOnly: new Set<THREE.Object3D>([walls, floorMesh]),
    reset() {
      for (const c of crystals) { c.taken = false; c.group.visible = true; c.group.scale.setScalar(1); }
      for (const vent of vents) vent.charge = 1;
    },
    update(dt, time, focus, heat) {
      lavaUniforms.uTime.value = time;
      wallMaterial.emissiveIntensity = 1.1 + heat * 0.9 + Math.sin(time * 0.9) * 0.15;
      for (const c of crystals) {
        if (!c.group.visible) continue;
        c.group.rotation.y = time * 0.9 + c.hue * 10;
        c.group.position.y = c.y + Math.sin(time * 2 + c.hue * 20) * 0.12;
        c.glow.material.opacity = 0.55 + Math.sin(time * 3 + c.hue * 9) * 0.2;
      }
      for (const vent of vents) {
        vent.charge = Math.min(1, vent.charge + dt / 45);
        const strength = 0.15 + vent.charge * 0.85;
        const mist = vent.mist.material;
        if (mist instanceof THREE.MeshBasicMaterial) mist.opacity = 0.06 + 0.2 * vent.charge + Math.sin(time * 4 + vent.x) * 0.02;
        const core = vent.core.material;
        if (core instanceof THREE.MeshBasicMaterial) core.color.setRGB(0.25 + 0.3 * strength, 0.4 + 1.0 * strength, 0.5 + 1.7 * strength);
        vent.mist.rotation.y = time * 0.6;
      }
      for (const a of anchors) a.ring.rotation.y = Math.sin(time * 0.7 + a.anchor.s) * 0.4;
      for (const item of byDistance) item.d = item.p.distanceToSquared(focus);
      byDistance.sort((a, b) => a.d - b.d);
      for (let i = 0; i < lavaLights.length; i += 1) {
        const spot = byDistance[i].p;
        lavaLights[i].position.set(spot.x, spot.y + 0.8, spot.z);
        lavaLights[i].intensity = 70 + Math.sin(time * 5 + i * 2) * 10;
      }
      for (const item of ventOrder) item.d = Math.abs(item.v.z - focus.z) + Math.abs(item.v.x - focus.x);
      ventOrder.sort((a, b) => a.d - b.d);
      for (let i = 0; i < ventLights.length; i += 1) {
        const vent = ventOrder[i].v;
        ventLights[i].position.set(vent.x, vent.y + 1.4, vent.z);
        ventLights[i].intensity = 14 * (0.15 + vent.charge * 0.85) * (0.92 + Math.sin(time * 3 + vent.x) * 0.08);
      }
      heart.scale.setScalar(1 + Math.sin(time * 1.6) * 0.05);
    },
  };
}
