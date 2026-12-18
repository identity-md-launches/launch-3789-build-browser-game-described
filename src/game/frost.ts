// Frost: cold air the robot bottles at a vent and lets go all at once. The
// burst cools the shell, freezes crawlers, bursts moths, and lays a crust of
// cooled rock over any lava in reach for a few seconds, which can be walked on.
// This file is the crust patches and the burst's ring of light; the rules of
// when frost is bottled and spent are in index.ts.
import * as THREE from 'three';
import { baseY } from './level';

/** How far under the floor's surface the crust sets. */
const CRUST_DROP = 0.12;

/** How far a frost burst reaches. */
export const FROST_REACH = 6;
/** How long the crust it lays over lava holds. */
export const CRUST_SECONDS = 6.5;

interface Patch { x: number; z: number; r: number; left: number; warned: boolean; mesh: THREE.Mesh; geometry: THREE.BufferGeometry; material: THREE.MeshStandardMaterial }

export class Frost {
  private patches: Patch[] = [];
  private ring: THREE.Mesh;
  private ringMaterial: THREE.MeshBasicMaterial;
  private ringAge = 1;
  private calm: boolean;
  private unit: THREE.BufferGeometry;

  constructor(scene: THREE.Scene, glow: THREE.Texture, calm: boolean) {
    this.calm = calm;
    const disc = new THREE.CircleGeometry(1, 40).rotateX(-Math.PI / 2);
    // A little relief so the crust reads as rock, not a flat decal.
    const pos = disc.getAttribute('position');
    for (let i = 0; i < pos.count; i += 1) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, 0.05 * Math.sin(x * 9.1 + z * 4.3) * Math.sin(z * 7.7 - x * 2.1));
    }
    disc.computeVertexNormals();
    for (let i = 0; i < 4; i += 1) {
      const material = new THREE.MeshStandardMaterial({
        color: 0x9fb4c0, emissive: new THREE.Color(0.25, 0.65, 1), emissiveIntensity: 0.45, roughness: 0.35, metalness: 0.15,
        transparent: true, opacity: 0.95, flatShading: true,
      });
      const geometry = disc.clone();
      const mesh = new THREE.Mesh(geometry, material);
      mesh.visible = false;
      mesh.frustumCulled = false;
      scene.add(mesh);
      this.patches.push({ x: 0, z: 0, r: 0, left: 0, warned: false, mesh, geometry, material });
    }
    this.unit = disc;
    this.ringMaterial = new THREE.MeshBasicMaterial({ map: glow, color: new THREE.Color(0.8, 1.8, 2.6), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
    this.ring = new THREE.Mesh(new THREE.RingGeometry(0.7, 1, 48).rotateX(-Math.PI / 2), this.ringMaterial);
    this.ring.visible = false;
    scene.add(this.ring);
  }

  reset(): void {
    for (const p of this.patches) { p.left = 0; p.mesh.visible = false; }
    this.ring.visible = false;
    this.ringAge = 1;
  }

  /** A burst at (x, y, z). Lays a crust over the lava there. */
  burst(x: number, y: number, z: number): void {
    let slot = this.patches[0];
    for (const p of this.patches) if (p.left < slot.left) slot = p;
    slot.x = x; slot.z = z; slot.r = FROST_REACH; slot.left = CRUST_SECONDS; slot.warned = false;
    // The tube slopes, so the crust follows the floor's height point by point.
    const from = this.unit.getAttribute('position');
    const to = slot.geometry.getAttribute('position');
    for (let i = 0; i < from.count; i += 1) {
      const wz = from.getZ(i) * FROST_REACH;
      to.setXYZ(i, from.getX(i), baseY(-(z + wz)) - CRUST_DROP + from.getY(i), from.getZ(i));
    }
    to.needsUpdate = true;
    slot.geometry.computeVertexNormals();
    slot.mesh.position.set(x, 0, z);
    slot.mesh.scale.set(0.01, 1, 0.01);
    slot.mesh.visible = true;
    this.ring.position.set(x, y + 0.15, z);
    this.ring.visible = true;
    this.ringAge = 0;
  }

  /** True if (x, z) is on crust that still holds. */
  holds(x: number, z: number): boolean {
    for (const p of this.patches) {
      if (p.left <= 0) continue;
      const grown = Math.min(1, (CRUST_SECONDS - p.left) / 0.25);
      if (Math.hypot(x - p.x, z - p.z) < p.r * grown) return true;
    }
    return false;
  }

  /** Height of the crust's top at depth s. */
  height(s: number): number {
    return baseY(s) - CRUST_DROP;
  }

  /** True once, when the crust under (x, z) is about to give way. */
  melting(x: number, z: number): boolean {
    for (const p of this.patches) {
      if (p.left > 0 && p.left < 1.6 && !p.warned && Math.hypot(x - p.x, z - p.z) < p.r) { p.warned = true; return true; }
    }
    return false;
  }

  /** Returns true on the step a patch gives way. */
  update(dt: number, time: number): boolean {
    let gave = false;
    for (const p of this.patches) {
      if (p.left <= 0) continue;
      p.left -= dt;
      const grown = Math.min(1, (CRUST_SECONDS - p.left) / 0.25);
      p.mesh.scale.set(p.r * grown, 1, p.r * grown);
      // It glows cold, then reddens and thins as the lava takes it back.
      const age = 1 - Math.max(0, p.left) / CRUST_SECONDS;
      const warm = Math.max(0, (age - 0.6) / 0.4);
      p.material.emissive.setRGB(0.25 + warm * 1.4, 0.65 - warm * 0.35, 1 - warm * 0.9);
      p.material.emissiveIntensity = 0.6 + warm * 0.8 + (this.calm || p.left > 1.5 ? 0 : Math.sin(time * 18) * 0.3);
      p.material.opacity = 0.95 - warm * 0.35;
      if (p.left <= 0) { p.mesh.visible = false; gave = true; }
    }
    if (this.ring.visible) {
      this.ringAge += dt;
      const t = Math.min(1, this.ringAge / 0.55);
      this.ring.scale.setScalar(0.5 + t * FROST_REACH);
      this.ringMaterial.opacity = (1 - t) * 0.9;
      if (t >= 1) this.ring.visible = false;
    }
    return gave;
  }
}
