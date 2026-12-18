// The air of the tube and the light that throws shadows.
//
// - A key light: the kiln's glow, falling up the tube from the heart. It
//   follows the robot with a small shadow box, so the robot, the crawlers, the
//   boulders and the stalactites throw real shadows on the floor near by.
// - Ash and dust: a field of motes that hangs around the camera and wraps as
//   the camera moves, so it costs the same anywhere in the tube. Embers glow
//   in it. When the roof is coming down the dust falls and thickens.
// - A grade pass after the bloom: heat haze that grows with the shell's heat,
//   a cool tint in a vent, a split of colour when the robot is hit, and a
//   little film grain. Reduced motion stops the haze and the moving grain.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

// ---- the key light ----------------------------------------------------------

export interface KeyLight {
  light: THREE.DirectionalLight;
  /** Move the light and its shadow box to follow `focus`. */
  follow(focus: THREE.Vector3): void;
}

const KEY_OFFSET = new THREE.Vector3(2.2, 10, -6);
const SHADOW_HALF = 13;

export function buildKeyLight(kit: Kit, scene: THREE.Scene): KeyLight {
  const light = new THREE.DirectionalLight(0xffa868, 1.25);
  light.castShadow = true;
  const size = kit.quality === 'high' ? 2048 : 1024;
  light.shadow.mapSize.set(size, size);
  const cam = light.shadow.camera;
  cam.left = -SHADOW_HALF; cam.right = SHADOW_HALF; cam.top = SHADOW_HALF; cam.bottom = -SHADOW_HALF;
  cam.near = 0.5; cam.far = 34;
  cam.updateProjectionMatrix();
  light.shadow.bias = -0.0006;
  light.shadow.normalBias = 0.04;
  light.shadow.radius = 3;
  scene.add(light, light.target);
  // Snap the box to whole shadow texels so edges do not crawl as the robot walks.
  const texel = (SHADOW_HALF * 2) / size;
  const snapped = new THREE.Vector3();
  return {
    light,
    follow(focus) {
      snapped.set(Math.round(focus.x / texel) * texel, Math.round(focus.y / texel) * texel, Math.round(focus.z / texel) * texel);
      light.target.position.copy(snapped);
      light.position.copy(snapped).add(KEY_OFFSET);
      light.target.updateMatrixWorld();
    },
  };
}

/**
 * Who throws and who takes shadows. The tube's walls and floor take them but
 * never throw them (the roof would black out the key light, and the floor is
 * too big to draw twice). Every other solid, lit thing does both.
 */
export function castShadows(scene: THREE.Scene, receiveOnly: Set<THREE.Object3D>): void {
  scene.traverse((node) => {
    if (!(node instanceof THREE.Mesh)) return;
    const material = node.material;
    if (!(material instanceof THREE.MeshStandardMaterial)) return;
    node.receiveShadow = true;
    node.castShadow = !receiveOnly.has(node) && !material.transparent;
  });
}

// ---- ash and dust -------------------------------------------------------------

const DUST_VERTEX = `
attribute float aSeed;
uniform float uTime;
uniform float uScale;
uniform float uFall;
uniform vec3 uCenter;
uniform vec3 uBox;
varying float vSeed;
varying float vFade;
void main() {
  vSeed = aSeed;
  // Drift: a slow wander, a slow rise for the embers, a fall when the roof breaks.
  vec3 drift = vec3(sin(uTime * 0.21 + aSeed * 40.0) * 0.8, 0.0, cos(uTime * 0.17 + aSeed * 23.0) * 0.8);
  float ember = step(0.86, aSeed);
  drift.y = uTime * mix(-0.12 - uFall * 2.4, 0.35, ember);
  vec3 p = position * uBox + drift - uCenter + uBox * 0.5;
  p = mod(p, uBox) - uBox * 0.5 + uCenter;
  // Fade out towards the edges of the box so the wrap is never seen.
  vec3 edge = abs(p - uCenter) / (uBox * 0.5);
  vFade = 1.0 - smoothstep(0.65, 1.0, max(max(edge.x, edge.y), edge.z));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  float size = mix(0.035, 0.07, fract(aSeed * 7.31)) * (1.0 + ember * 0.6);
  gl_PointSize = clamp(size * uScale / -mv.z, 1.0, 24.0);
  vFade *= smoothstep(0.4, 1.6, -mv.z);
  gl_Position = projectionMatrix * mv;
}`;

const DUST_FRAGMENT = `
uniform float uTime;
uniform float uFall;
varying float vSeed;
varying float vFade;
void main() {
  vec2 d = gl_PointCoord - 0.5;
  float r = dot(d, d);
  if (r > 0.25) discard;
  float soft = 1.0 - r * 4.0;
  float ember = step(0.86, vSeed);
  float flicker = 0.65 + 0.35 * sin(uTime * 6.0 + vSeed * 90.0);
  vec3 ash = vec3(0.55, 0.42, 0.36) * (0.35 + uFall * 0.5);
  vec3 hot = vec3(2.6, 0.9, 0.25) * flicker;
  vec3 col = mix(ash, hot, ember);
  gl_FragColor = vec4(col * soft * vFade, 1.0);
}`;

export interface Dust {
  points: THREE.Points;
  update(time: number, center: THREE.Vector3, viewHeight: number, fov: number, fall: number): void;
}

export function buildDust(kit: Kit, scene: THREE.Scene): Dust {
  const count = kit.quality === 'low' ? 350 : kit.quality === 'medium' ? 800 : 1400;
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i += 1) {
    positions[i * 3] = Math.random();
    positions[i * 3 + 1] = Math.random();
    positions[i * 3 + 2] = Math.random();
    seeds[i] = Math.random();
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
  const uniforms = {
    uTime: { value: 0 },
    uScale: { value: 600 },
    uFall: { value: 0 },
    uCenter: { value: new THREE.Vector3() },
    uBox: { value: new THREE.Vector3(26, 14, 26) },
  };
  const material = new THREE.ShaderMaterial({
    vertexShader: DUST_VERTEX, fragmentShader: DUST_FRAGMENT, uniforms,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
  });
  const points = new THREE.Points(geometry, material);
  points.frustumCulled = false;
  scene.add(points);
  let fallNow = 0;
  return {
    points,
    update(time, center, viewHeight, fov, fall) {
      // Reduced motion: the motes hang almost still.
      uniforms.uTime.value = kit.reducedMotion ? time * 0.15 : time;
      uniforms.uCenter.value.copy(center);
      uniforms.uScale.value = viewHeight / (2 * Math.tan(THREE.MathUtils.degToRad(fov) / 2));
      fallNow += (fall - fallNow) * 0.05;
      uniforms.uFall.value = fallNow;
    },
  };
}

// ---- the grade pass -------------------------------------------------------------

export const GRADE_SHADER = {
  name: 'KilnGrade',
  uniforms: {
    tDiffuse: { value: null },
    uTime: { value: 0 },
    uHeat: { value: 0 },
    uHurt: { value: 0 },
    uCold: { value: 0 },
    uHaze: { value: 1 },
    uGrain: { value: 0.03 },
  },
  vertexShader: `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,
  fragmentShader: `
uniform sampler2D tDiffuse;
uniform float uTime;
uniform float uHeat;
uniform float uHurt;
uniform float uCold;
uniform float uHaze;
uniform float uGrain;
varying vec2 vUv;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 uv = vUv;
  // Heat haze: a shimmer that rises, strongest low in the view where the floor and lava are.
  float haze = uHaze * smoothstep(0.35, 1.0, uHeat) * (1.0 - smoothstep(0.2, 0.85, uv.y));
  uv += vec2(sin(uv.y * 55.0 - uTime * 4.0) * 0.0022, cos(uv.x * 37.0 - uTime * 3.1) * 0.0016) * haze;
  // A hit splits the colours a little towards the edges.
  vec2 off = (uv - 0.5) * 0.009 * uHurt;
  vec3 col;
  col.r = texture2D(tDiffuse, uv + off).r;
  col.g = texture2D(tDiffuse, uv).g;
  col.b = texture2D(tDiffuse, uv - off).b;
  // Warmer as the shell heats; cooler in a vent's breath.
  col *= mix(vec3(1.0), vec3(1.07, 0.97, 0.88), uHeat * 0.6);
  col *= mix(vec3(1.0), vec3(0.9, 1.0, 1.12), uCold * 0.5);
  col += (hash(vUv * 731.0 + fract(uTime) * 17.0) - 0.5) * uGrain;
  gl_FragColor = vec4(col, 1.0);
}`,
};
