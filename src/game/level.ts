// The shape of the lava tube, as numbers: where its floor is, how wide it is,
// where the lava runs, and where the crystals, vents, grapple rings, spouts and
// crawlers are. world.ts builds what is seen from this; index.ts plays on it.
//
// The tube runs from the mouth of the volcano (s = 0, at z = 0) down to the
// Kiln Heart (s = LENGTH). A point's depth along the tube is s = -z, so the
// tube never folds back over itself and every question is cheap to answer.

export const LENGTH = 268;
/** Where the tube opens to the sky, behind the start. */
export const MOUTH = -16;
/** The robot is home once it climbs back past this. */
export const HOME = -5;

/** Sideways middle of the tube at depth s. */
export function centerX(s: number): number {
  return 8.5 * Math.sin(s * 0.021) + 4 * Math.sin(s * 0.057 + 1.3) - 3.86;
}

/** Floor height along the middle of the tube. It falls about 45 m from mouth to heart. */
export function baseY(s: number): number {
  const c = Math.max(MOUTH, Math.min(LENGTH, s));
  return -c * 0.17 + 0.7 * Math.sin(c * 0.08);
}

/** The chambers: where the tube opens out. */
export const CHAMBERS: number[] = [58, 128, 192, 254];

export function halfWidth(s: number): number {
  let w = 6;
  for (const c of CHAMBERS) w += 4.2 * Math.exp(-Math.pow((s - c) / 13, 2));
  if (s < 4) w += Math.max(0, (4 - s) * 0.12);
  return w;
}

/** Height of the ceiling over the floor. */
export function roofHeight(s: number): number {
  let h = 7.2 + 1.2 * Math.sin(s * 0.05 + 0.4);
  for (const c of CHAMBERS) h += 4 * Math.exp(-Math.pow((s - c) / 14, 2));
  return h;
}

/** A break in the floor where the tube is full of lava from wall to wall. */
export interface Gap { s0: number; s1: number; grapple: boolean }
export const GAPS: Gap[] = [
  { s0: 36, s1: 39.6, grapple: false },
  { s0: 72, s1: 83, grapple: true },
  { s0: 104, s1: 107.8, grapple: false },
  { s0: 141, s1: 153, grapple: true },
  { s0: 174, s1: 177.8, grapple: false },
  { s0: 206, s1: 219, grapple: true },
  { s0: 236, s1: 239.8, grapple: false },
];

/** Lava running along one wall: the outer `width` metres on `side` (-1 left, 1 right). */
export interface Channel { s0: number; s1: number; side: number; width: number }
export const CHANNELS: Channel[] = [
  { s0: 46, s1: 68, side: 1, width: 3.2 },
  { s0: 88, s1: 100, side: -1, width: 2.4 },
  { s0: 116, s1: 138, side: -1, width: 3.6 },
  { s0: 158, s1: 170, side: 1, width: 2.6 },
  { s0: 182, s1: 202, side: 1, width: 3.8 },
  { s0: 222, s1: 234, side: -1, width: 2.8 },
  { s0: 244, s1: 266, side: -1, width: 4.2 },
];

/** A raised slab of basalt to jump onto. lat is sideways from the middle. */
export interface Ledge { s: number; lat: number; r: number; h: number }
export const LEDGES: Ledge[] = [
  { s: 26, lat: -3.6, r: 1.6, h: 1.1 },
  { s: 62, lat: -6.2, r: 2, h: 1.2 },
  { s: 96, lat: 3.4, r: 1.5, h: 1.1 },
  { s: 132, lat: 4.2, r: 2.2, h: 1.25 },
  { s: 186, lat: -4.4, r: 1.8, h: 1.2 },
  { s: 250, lat: 3.6, r: 2.4, h: 1.25 },
];

/** A grapple ring hanging over a wide gap. */
export interface Anchor { s: number; x: number; y: number; z: number; gap: Gap }
export const ANCHORS: Anchor[] = GAPS.filter((g) => g.grapple).map((g) => {
  const s = (g.s0 + g.s1) / 2;
  return { s, x: centerX(s), y: baseY(s) + 5.6, z: -s, gap: g };
});

/** Glaze crystals: [s, lat, height above the floor]. Nineteen in the tube, twelve needed. */
export const CRYSTAL_SPOTS: Array<[number, number, number]> = [
  [14, 2.5, 0.9], [26, -3.6, 2.1], [48, -2, 0.9], [62, -6.2, 2.2], [77.5, 0, 3.4],
  [92, 1.5, 0.9], [96, 3.4, 2.1], [113, -1, 0.9], [132, 4.2, 2.25], [147, 0, 3.4],
  [160, -3, 0.9], [176, 0, 1.9], [186, -4.4, 2.2], [198, -4, 0.9], [212.5, 0, 3.4],
  [228, 3.5, 0.9], [246, 2.4, 0.9], [250, 3.6, 2.25], [262, 0, 0.9],
];

/** Cold vents: [s, lat]. Each holds a limited breath of cold air. */
export const VENT_SPOTS: Array<[number, number]> = [
  [20, -1.8], [54, -3], [90, 2.2], [122, 2.6], [164, -1.5], [196, -3.5], [230, 2], [258, -2.5],
];

/** Lava spouts: [s, lat]. They sit in the side channels and erupt in turn. */
export const SPOUT_SPOTS: Array<[number, number]> = [
  [52, 7.2], [64, 7.6], [94, -5.2], [124, -6.6], [134, -8.4], [166, 5.4], [190, 7.6], [198, 6], [228, -5.6], [250, -8.4], [260, -6.4],
];

/** Where slag crawlers wait: [s, lat]. */
export const CRAWLER_SPOTS: Array<[number, number]> = [
  [64, 1], [100, -1], [126, -2], [136, 2], [168, 0], [192, -2], [226, 1], [252, -3], [260, 3],
];

export interface Ground {
  /** Height of whatever is underfoot: floor, ledge top or lava surface. */
  y: number;
  /** True when it is lava. */
  lava: boolean;
}

/** How far below the floor the lava surface sits. */
export const LAVA_DROP = 1.1;

export function inGap(s: number): Gap | null {
  for (const g of GAPS) if (s > g.s0 && s < g.s1) return g;
  return null;
}

export function channelAt(s: number, lat: number): boolean {
  const w = halfWidth(s);
  for (const c of CHANNELS) {
    if (s < c.s0 || s > c.s1) continue;
    if (lat * c.side > w - c.width) return true;
  }
  return false;
}

/** What is underfoot at (x, z), for something standing at height y (so a ledge only counts from above). */
export function groundAt(x: number, z: number, y: number, out: Ground): Ground {
  const s = -z;
  const floor = baseY(s);
  const lat = x - centerX(s);
  if (inGap(s) || channelAt(s, lat)) {
    out.y = floor - LAVA_DROP;
    out.lava = true;
    return out;
  }
  out.y = floor;
  out.lava = false;
  for (const l of LEDGES) {
    if (Math.abs(s - l.s) > l.r + 1) continue;
    const ledgeTop = baseY(l.s) + l.h;
    const d = Math.hypot(lat - l.lat, s - l.s);
    if (d < l.r && y >= ledgeTop - 0.35) { out.y = Math.max(out.y, ledgeTop); }
  }
  return out;
}

/**
 * Keeps a body of radius r inside the tube walls and out of the sides of the
 * ledges it is below the top of. Moves p in place.
 */
export function resolveWalls(p: { x: number; y: number; z: number }, r: number): void {
  const s = Math.max(MOUTH + 1, Math.min(LENGTH - 1, -p.z));
  p.z = -s;
  const c = centerX(s);
  const w = halfWidth(s) - r;
  if (p.x - c > w) p.x = c + w;
  if (p.x - c < -w) p.x = c - w;
  for (const l of LEDGES) {
    if (Math.abs(s - l.s) > l.r + r + 0.5) continue;
    const ledgeTop = baseY(l.s) + l.h;
    if (p.y >= ledgeTop - 0.35) continue;
    const lx = c + l.lat;
    const lz = -l.s;
    const dx = p.x - lx;
    const dz = p.z - lz;
    const d = Math.hypot(dx, dz);
    const min = l.r + r;
    if (d < min && d > 0.0001) {
      p.x = lx + (dx / d) * min;
      p.z = lz + (dz / d) * min;
    }
  }
}

/** World position of a spot given as [s, lat], on the floor. */
export function spotAt(s: number, lat: number): { x: number; y: number; z: number } {
  return { x: centerX(s) + lat, y: baseY(s), z: -s };
}
