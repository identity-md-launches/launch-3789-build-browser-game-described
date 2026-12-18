// The player: a small glazed ceramic robot with a celadon shell, a cyan eye,
// two stubby legs, a grapple arm and a rack on its back that fills with the
// crystals it carries. Its shell cracks, and the cracks glow, as it takes heat.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import type { Kit } from '../platform/kit/types';
import { glazeSkin } from './textures';

export interface RobotPose {
  time: number;
  /** 0 to 1 of top running speed. */
  speed: number;
  airborne: boolean;
  grappling: boolean;
  dashing: boolean;
  /** 0 to 1. */
  heat: number;
  /** 0 to 1, 1 is whole. */
  health: number;
  /** 1 right after a hit. */
  hurt: number;
  carried: number;
}

export interface Robot {
  group: THREE.Group;
  /** The tip of the grapple arm, for the cable. */
  hand: THREE.Object3D;
  update(dt: number, pose: RobotPose): void;
}

export function buildRobot(kit: Kit): Robot {
  const skin = glazeSkin(kit);
  const shell = new THREE.MeshPhysicalMaterial({
    map: skin.map, emissiveMap: skin.glow, emissive: new THREE.Color(1, 0.5, 0.2), emissiveIntensity: 0,
    roughness: 0.25, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08, sheen: 0.3,
  });
  const bisque = new THREE.MeshStandardMaterial({ color: 0xc9a88a, roughness: 0.8 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x24201f, roughness: 0.45, metalness: 0.6 });
  const eyeMaterial = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.6, 2.2, 2.6) });

  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.42, 8, 20), shell);
  torso.position.y = 0.95;
  torso.scale.set(1, 1, 0.9);
  body.add(torso);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.05, 8, 28).rotateX(Math.PI / 2), bisque);
  belt.position.y = 0.82;
  body.add(belt);

  const head = new THREE.Group();
  head.position.y = 1.62;
  body.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.3, 24, 16), shell);
  skull.scale.set(1.08, 0.88, 1);
  head.add(skull);
  const visor = new THREE.Mesh(new THREE.CapsuleGeometry(0.07, 0.24, 4, 12).rotateZ(Math.PI / 2), eyeMaterial);
  visor.position.set(0, 0.02, 0.27);
  head.add(visor);
  const lid = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.08, 16), bisque);
  lid.position.y = 0.27;
  head.add(lid);
  const knob = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), dark);
  knob.position.y = 0.34;
  head.add(knob);

  const legs: THREE.Group[] = [];
  for (const side of [-1, 1]) {
    const leg = new THREE.Group();
    leg.position.set(side * 0.2, 0.55, 0);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.42, 10), shell);
    shin.position.y = -0.24;
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.3), dark);
    foot.position.set(0, -0.48, 0.05);
    leg.add(shin, foot);
    body.add(leg);
    legs.push(leg);
  }

  const arms: THREE.Group[] = [];
  const hand = new THREE.Object3D();
  for (const side of [-1, 1]) {
    const arm = new THREE.Group();
    arm.position.set(side * 0.5, 1.18, 0);
    const upper = new THREE.Mesh(new THREE.CapsuleGeometry(0.08, 0.36, 4, 10), shell);
    upper.position.y = -0.24;
    arm.add(upper);
    const claw = new THREE.Mesh(side > 0 ? new THREE.TorusGeometry(0.1, 0.035, 6, 14, Math.PI * 1.4) : new THREE.SphereGeometry(0.1, 10, 8), dark);
    claw.position.y = -0.5;
    arm.add(claw);
    if (side > 0) { hand.position.y = -0.55; arm.add(hand); }
    body.add(arm);
    arms.push(arm);
  }

  // The crystal rack on the back: twelve slots that light as crystals are carried.
  // A dark iron frame with bevelled edges and a bisque strap, so the lit slots stand out against it.
  const rack = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.5, 0.16, 3, 0.05), dark);
  rack.position.set(0, 1.05, -0.42);
  const strap = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.035, 6, 20, Math.PI).rotateZ(Math.PI), bisque);
  strap.position.set(0, 1.32, -0.3);
  strap.rotation.x = -0.25;
  body.add(strap);
  // Empty sockets: twelve dark-glass pits waiting to be filled.
  const socketMaterial = new THREE.MeshStandardMaterial({ color: 0x0d1418, roughness: 0.2, metalness: 0.4, emissive: new THREE.Color(0.1, 0.3, 0.35), emissiveIntensity: 0.6 });
  for (let i = 0; i < 12; i += 1) {
    const socket = new THREE.Mesh(new THREE.CircleGeometry(0.045, 10), socketMaterial);
    socket.position.set(-0.21 + (i % 4) * 0.14, 1.2 - Math.floor(i / 4) * 0.15, -0.505);
    socket.rotation.y = Math.PI;
    body.add(socket);
  }
  body.add(rack);
  const slots: THREE.Mesh[] = [];
  const slotGeometry = new THREE.OctahedronGeometry(0.06, 0).scale(1, 1.8, 1);
  for (let i = 0; i < 12; i += 1) {
    const slot = new THREE.Mesh(slotGeometry, new THREE.MeshBasicMaterial({ color: new THREE.Color().setHSL([0.58, 0.47, 0.02, 0.72][i % 4], 0.85, 0.6).multiplyScalar(2) }));
    slot.position.set(-0.21 + (i % 4) * 0.14, 1.2 - Math.floor(i / 4) * 0.15, -0.52);
    slot.visible = false;
    body.add(slot);
    slots.push(slot);
  }

  // A soft shadow under the feet.
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(0.6, 24).rotateX(-Math.PI / 2),
    // With real shadows on, this is only a contact darkening under the feet.
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: kit.quality === 'low' ? 0.45 : 0.22, depthWrite: false }),
  );
  shadow.position.y = 0.03;
  group.add(shadow);

  let wear = 0;
  let stride = 0;
  return {
    group,
    hand,
    update(dt, pose) {
      // Redraw the shell's cracks only when it has worn noticeably further (or been repaired).
      const target = Math.round((1 - pose.health) * 10) / 10;
      if (target !== wear) { wear = target; skin.paint(wear); }
      shell.emissiveIntensity = 0.4 + pose.heat * 2.2 + pose.hurt * 2;
      shell.color.setRGB(1, 1 - pose.heat * 0.25, 1 - pose.heat * 0.4);
      stride += dt * (4 + pose.speed * 10) * (pose.airborne ? 0 : 1);
      const swing = Math.sin(stride) * 0.7 * pose.speed;
      legs[0].rotation.x = pose.airborne ? -0.5 : swing;
      legs[1].rotation.x = pose.airborne ? 0.3 : -swing;
      arms[0].rotation.x = pose.grappling ? -2.6 : -swing * 0.8;
      arms[1].rotation.x = pose.grappling ? -2.9 : swing * 0.8;
      arms[0].rotation.z = pose.grappling ? 0.3 : -0.08;
      arms[1].rotation.z = pose.grappling ? -0.3 : 0.08;
      body.position.y = pose.airborne ? 0 : Math.abs(Math.sin(stride)) * 0.06 * pose.speed;
      body.rotation.x = pose.dashing ? 0.45 : pose.speed * 0.12;
      head.rotation.y = Math.sin(pose.time * 0.7) * 0.15 * (1 - pose.speed);
      const blink = Math.sin(pose.time * 1.3) > 0.985 ? 0.15 : 1;
      visor.scale.y = blink;
      eyeMaterial.color.setRGB(0.6 + pose.heat * 2, 2.2 - pose.heat * 1.4, 2.6 - pose.heat * 2.2);
      for (let i = 0; i < slots.length; i += 1) slots[i].visible = i < pose.carried;
      shadow.visible = !pose.airborne;
    },
  };
}
