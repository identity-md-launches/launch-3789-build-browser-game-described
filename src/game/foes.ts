// What works against the robot besides the heat: slag crawlers that wake and
// charge, lava spouts that erupt from the side channels, and, once the robot
// carries twelve crystals, the collapse: a front of falling roof that chases it
// up the tube, throwing rocks ahead of itself.
import * as THREE from 'three';
import { CRAWLER_SPOTS, LENGTH, SPOUT_SPOTS, baseY, centerX, halfWidth, roofHeight, spotAt } from './level';
import type { Particles } from './particles';
import type { SoundName } from './audio';

export type Cause = 'crawler' | 'spout' | 'rock' | 'lava';

export interface FoeEvents {
  /** The robot was hit. Returns false if it could not be hurt just now. */
  hurt(amount: number, heat: number, fromX: number, fromZ: number, cause: Cause): boolean;
  sound(name: SoundName): void;
  shake(amount: number): void;
  shattered(x: number, z: number): void;
}

interface Crawler {
  homeX: number; homeZ: number;
  x: number; y: number; z: number;
  heading: number;
  alive: boolean;
  awake: number;
  cooldown: number;
  group: THREE.Group;
  legs: THREE.Mesh[];
}

interface Spout { x: number; y: number; z: number; clock: number; period: number; column: THREE.Mesh; cone: THREE.Mesh; warned: boolean; erupted: boolean }

interface Rock { active: boolean; x: number; y: number; z: number; floor: number; vy: number; warn: number; mesh: THREE.Mesh; ring: THREE.Mesh }

const CRAWLER_RADIUS = 0.8;
const SPOUT_REACH = 2.1;

export class Foes {
  private crawlers: Crawler[] = [];
  private spouts: Spout[] = [];
  private rocks: Rock[] = [];
  private particles: Particles;
  private curtain: THREE.Mesh;
  private curtainMaterial: THREE.MeshBasicMaterial;
  private rockIn = 0;
  /** Depth of the collapse front, or -1 when the roof is holding. */
  front = -1;
  frontSpeed = 0;

  private calm: boolean;

  constructor(scene: THREE.Scene, particles: Particles, glow: THREE.Texture, calm: boolean) {
    this.calm = calm;
    this.particles = particles;
    const slag = new THREE.MeshStandardMaterial({ color: 0x2b2420, roughness: 0.9, emissive: new THREE.Color(1, 0.3, 0.05), emissiveIntensity: 0.35, flatShading: true });
    const core = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1.1, 0.2) });
    const bodyGeometry = new THREE.DodecahedronGeometry(0.62, 1);
    const pos = bodyGeometry.getAttribute('position');
    for (let i = 0; i < pos.count; i += 1) {
      const k = 1 + Math.sin(i * 12.9898) * 0.12;
      pos.setXYZ(i, pos.getX(i) * k, pos.getY(i) * k * 0.7, pos.getZ(i) * k);
    }
    bodyGeometry.computeVertexNormals();
    const legGeometry = new THREE.ConeGeometry(0.08, 0.7, 5).rotateZ(Math.PI / 2).translate(0.35, 0, 0);
    for (const [s, lat] of CRAWLER_SPOTS) {
      const at = spotAt(s, lat);
      const group = new THREE.Group();
      const body = new THREE.Mesh(bodyGeometry, slag);
      body.position.y = 0.5;
      group.add(body);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), core);
      eye.position.set(0, 0.6, 0.5);
      group.add(eye);
      const legs: THREE.Mesh[] = [];
      for (let k = 0; k < 6; k += 1) {
        const leg = new THREE.Mesh(legGeometry, slag);
        const side = k < 3 ? 1 : -1;
        leg.position.set(side * 0.4, 0.35, ((k % 3) - 1) * 0.35);
        leg.rotation.y = side > 0 ? 0 : Math.PI;
        leg.rotation.z = -0.4;
        group.add(leg);
        legs.push(leg);
      }
      scene.add(group);
      this.crawlers.push({ homeX: at.x, homeZ: at.z, x: at.x, y: at.y, z: at.z, heading: 0, alive: true, awake: 0, cooldown: 0, group, legs });
    }

    const columnMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 1, 0.2), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false });
    const coneMaterial = new THREE.MeshStandardMaterial({ color: 0x1d1714, roughness: 0.9, emissive: new THREE.Color(1, 0.35, 0.05), emissiveIntensity: 0.4 });
    SPOUT_SPOTS.forEach(([s, lat], i) => {
      const at = spotAt(s, lat);
      const y = baseY(s) - 1.1;
      const cone = new THREE.Mesh(new THREE.ConeGeometry(1, 1.2, 9, 1, true), coneMaterial);
      cone.position.set(at.x, y + 0.4, at.z);
      const column = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.9, 1, 12, 1, true).translate(0, 0.5, 0), columnMaterial);
      column.position.set(at.x, y + 0.6, at.z);
      column.visible = false;
      scene.add(cone, column);
      this.spouts.push({ x: at.x, y, z: at.z, clock: i * 1.7, period: 5.5 + (i % 3) * 0.9, column, cone, warned: false, erupted: false });
    });

    const rockGeometry = new THREE.DodecahedronGeometry(0.75, 0);
    const rockMaterial = new THREE.MeshStandardMaterial({ color: 0x3a302b, roughness: 0.95, emissive: new THREE.Color(1, 0.35, 0.1), emissiveIntensity: 0.25, flatShading: true });
    const ringMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 0.3, 0.1), transparent: true, opacity: 0.8, depthWrite: false });
    for (let i = 0; i < 14; i += 1) {
      const mesh = new THREE.Mesh(rockGeometry, rockMaterial);
      const ring = new THREE.Mesh(new THREE.RingGeometry(1.15, 1.4, 28).rotateX(-Math.PI / 2), ringMaterial);
      mesh.visible = false;
      ring.visible = false;
      scene.add(mesh, ring);
      this.rocks.push({ active: false, x: 0, y: 0, z: 0, floor: 0, vy: 0, warn: 0, mesh, ring });
    }

    // The front of the collapse: a wall of dust and falling rubble lit from below.
    this.curtainMaterial = new THREE.MeshBasicMaterial({ map: glow, color: new THREE.Color(0.9, 0.45, 0.25), transparent: true, opacity: 0.85, depthWrite: false, side: THREE.DoubleSide });
    this.curtain = new THREE.Mesh(new THREE.PlaneGeometry(30, 22), this.curtainMaterial);
    this.curtain.visible = false;
    scene.add(this.curtain);
  }

  reset(): void {
    for (const c of this.crawlers) {
      c.alive = true; c.x = c.homeX; c.z = c.homeZ; c.awake = 0; c.cooldown = 0; c.group.visible = true;
    }
    for (const r of this.rocks) { r.active = false; r.mesh.visible = false; r.ring.visible = false; }
    this.front = -1;
    this.curtain.visible = false;
  }

  /** Start the collapse at depth `from`, moving towards the mouth at `speed`. */
  collapse(from: number, speed: number): void {
    this.front = Math.min(LENGTH, from);
    this.frontSpeed = speed;
    this.curtain.visible = true;
  }

  /** Spouts and crawlers, for one step. A crawler touched while dashing shatters. */
  update(dt: number, time: number, px: number, py: number, pz: number, dashing: boolean, pace: number, events: FoeEvents): void {
    const ps = -pz;
    for (const c of this.crawlers) {
      if (!c.alive) continue;
      const cs = -c.z;
      if (Math.abs(cs - ps) > 45) { c.group.visible = false; continue; }
      c.group.visible = true;
      const dx = px - c.x;
      const dz = pz - c.z;
      const d = Math.hypot(dx, dz);
      const leash = Math.hypot(c.x - c.homeX, c.z - c.homeZ);
      const near = d < 10 && Math.abs(py - c.y) < 2.5 && leash < 16;
      c.awake = near ? Math.min(1, c.awake + dt * 2) : Math.max(0, c.awake - dt * 0.5);
      c.cooldown = Math.max(0, c.cooldown - dt);
      let vx = 0;
      let vz = 0;
      if (c.awake > 0.5 && c.cooldown <= 0) {
        const speed = (3.2 + c.awake * 1.2) * pace;
        vx = (dx / Math.max(d, 0.01)) * speed;
        vz = (dz / Math.max(d, 0.01)) * speed;
      } else {
        // Wander around home.
        const tx = c.homeX + Math.sin(time * 0.4 + c.homeZ) * 2.5 - c.x;
        const tz = c.homeZ + Math.cos(time * 0.33 + c.homeX) * 2.5 - c.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.3) { vx = (tx / td) * 1.4; vz = (tz / td) * 1.4; }
      }
      c.x += vx * dt;
      c.z += vz * dt;
      // Keep to the tube, away from the lava channels' worst.
      const s = Math.max(1, Math.min(LENGTH - 1, -c.z));
      const w = halfWidth(s) - 1.5;
      const cx = centerX(s);
      c.x = Math.max(cx - w, Math.min(cx + w, c.x));
      c.y = baseY(s);
      const moving = Math.hypot(vx, vz);
      if (moving > 0.1) {
        let turn = Math.atan2(vx, vz) - c.heading;
        while (turn > Math.PI) turn -= Math.PI * 2;
        while (turn < -Math.PI) turn += Math.PI * 2;
        c.heading += turn * Math.min(1, dt * 8);
      }
      c.group.position.set(c.x, c.y, c.z);
      c.group.rotation.y = c.heading;
      for (let k = 0; k < c.legs.length; k += 1) c.legs[k].rotation.x = Math.sin(time * (6 + moving * 3) + k * 1.9) * 0.35 * Math.min(1, moving);
      if (Math.random() < dt * 3) this.particles.emit({ x: c.x, y: c.y + 0.9, z: c.z, vx: 0, vy: 0.7, vz: 0, life: 0.9, size: 0.12, r: 2, g: 0.6, b: 0.1, lift: 0.4 });
      if (d < CRAWLER_RADIUS + 0.5 && Math.abs(py - c.y) < 1.4) {
        if (dashing) {
          c.alive = false;
          c.group.visible = false;
          this.particles.burst(c.x, c.y + 0.5, c.z, 50, 6, 0.9, 0.25, 2.4, 0.8, 0.2, -2);
          events.sound('shatter');
          events.shattered(c.x, c.z);
        } else if (c.cooldown <= 0 && events.hurt(0.13, 0.12, c.x, c.z, 'crawler')) {
          c.cooldown = 1.6;
          events.sound('bite');
        }
      }
    }

    for (const sp of this.spouts) {
      if (Math.abs(-sp.z - ps) > 50) { sp.column.visible = false; continue; }
      sp.clock += dt * pace;
      const phase = sp.clock % sp.period;
      const warnAt = sp.period - 2.6;
      const eruptAt = sp.period - 1.4;
      const material = sp.cone.material;
      if (material instanceof THREE.MeshStandardMaterial) material.emissiveIntensity = phase > warnAt ? 0.4 + (phase - warnAt) * 1.6 : 0.4;
      if (phase > warnAt && phase < eruptAt) {
        if (!sp.warned && Math.abs(-sp.z - ps) < 20) events.sound('gurgle');
        sp.warned = true;
        if (Math.random() < dt * 20) this.particles.emit({ x: sp.x + (Math.random() - 0.5), y: sp.y + 0.8, z: sp.z + (Math.random() - 0.5), vx: 0, vy: 2 + Math.random() * 2, vz: 0, life: 0.6, size: 0.2, r: 3, g: 1, b: 0.2, lift: -6 });
      }
      if (phase >= eruptAt) {
        const t = (phase - eruptAt) / 1.4;
        const height = Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) * 7 * (1 - Math.max(0, t - 0.75) * 4);
        sp.column.visible = height > 0.1;
        sp.column.scale.set(1, Math.max(0.01, height), 1);
        if (!sp.erupted && Math.abs(-sp.z - ps) < 25) { events.sound('spout'); events.shake(0.15); }
        sp.erupted = true;
        if (Math.random() < dt * 40) {
          const a = Math.random() * Math.PI * 2;
          this.particles.emit({ x: sp.x, y: sp.y + height, z: sp.z, vx: Math.cos(a) * 3, vy: 3 + Math.random() * 3, vz: Math.sin(a) * 3, life: 1.1, size: 0.22, r: 3, g: 1.1, b: 0.2, lift: -12 });
        }
        if (Math.hypot(px - sp.x, pz - sp.z) < SPOUT_REACH && py < sp.y + height + 0.5) events.hurt(0.22, 0.25, sp.x, sp.z, 'spout');
      } else {
        sp.column.visible = false;
        if (phase < warnAt) { sp.warned = false; sp.erupted = false; }
      }
    }
  }

  /** The collapse front and its falling rocks. Returns how many metres the front is behind the robot. */
  updateCollapse(dt: number, time: number, px: number, py: number, pz: number, camera: THREE.Camera, events: FoeEvents): number {
    if (this.front < 0) return Infinity;
    const ps = -pz;
    this.front -= this.frontSpeed * dt;
    this.frontSpeed += dt * 0.012;
    const s = Math.max(-10, this.front);
    this.curtain.position.set(centerX(s), baseY(s) + roofHeight(s) * 0.5, -s);
    this.curtain.lookAt(camera.position.x, this.curtain.position.y, camera.position.z);
    this.curtainMaterial.opacity = this.calm ? 0.8 : 0.75 + Math.sin(time * 9) * 0.1;
    // Rubble pouring down at the front.
    for (let k = 0; k < 6; k += 1) {
      if (Math.random() > dt * 30) continue;
      const lat = (Math.random() - 0.5) * halfWidth(s) * 1.8;
      this.particles.emit({ x: centerX(s) + lat, y: baseY(s) + roofHeight(s), z: -s + (Math.random() - 0.5) * 3, vx: 0, vy: -4, vz: 0, life: 1.4, size: 0.45, r: 0.6, g: 0.35, b: 0.25, lift: -14 });
    }
    // Rocks ahead of the front, near the robot.
    this.rockIn -= dt;
    if (this.rockIn <= 0) {
      this.rockIn = 0.9 + Math.random() * 0.7;
      const free = this.rocks.find((r) => !r.active);
      if (free) {
        const rs = Math.max(0, Math.min(LENGTH - 2, ps - 3 - Math.random() * 12));
        const lat = (Math.random() - 0.5) * (halfWidth(rs) - 1.5) * 2;
        free.active = true;
        free.x = centerX(rs) + lat;
        free.z = -rs;
        free.floor = baseY(rs);
        free.y = free.floor + roofHeight(rs) - 0.5;
        free.vy = 0;
        free.warn = 1.1;
        free.ring.position.set(free.x, free.floor + 0.06, free.z);
        free.ring.visible = true;
        free.mesh.visible = false;
      }
    }
    for (const r of this.rocks) {
      if (!r.active) continue;
      if (r.warn > 0) {
        r.warn -= dt;
        r.ring.scale.setScalar(0.6 + (1.1 - r.warn) * 0.4);
        if (r.warn <= 0) { r.mesh.visible = true; r.mesh.position.set(r.x, r.y, r.z); }
        continue;
      }
      r.vy -= 30 * dt;
      r.y += r.vy * dt;
      r.mesh.position.y = r.y;
      r.mesh.rotation.x += dt * 4;
      if (r.y <= r.floor + 0.5) {
        r.active = false;
        r.mesh.visible = false;
        r.ring.visible = false;
        this.particles.burst(r.x, r.floor + 0.4, r.z, 26, 5, 0.8, 0.3, 0.8, 0.5, 0.35, -6);
        events.sound('thud');
        if (Math.abs(-r.z - ps) < 18) events.shake(0.2);
        if (Math.hypot(px - r.x, pz - r.z) < 1.5 && py < r.floor + 2) events.hurt(0.14, 0.05, r.x, r.z, 'rock');
      }
    }
    return this.front - ps;
  }
}
