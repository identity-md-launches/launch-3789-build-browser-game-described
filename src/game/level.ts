// The shape of the lava tube, as numbers: where its floor is, how wide it is,
// where the lava runs, and where the crystals, vents, grapple rings, spouts and
// crawlers are. world.ts builds what is seen from this; index.ts plays on it.
//
// The tube runs from the mouth of the volcano (s = 0, at z = 0) down to the
// Kiln Heart (s = LENGTH). A point's depth along the tube is s = -z, so the
// tube never folds back over itself and every question is cheap to answer.

export const LENGTH = 460;
/** Where the tube opens to the sky, behind the start. */
export const MOUTH = -16;
/** The robot is home once it climbs back past this. */
export const HOME = -5;

/** Sideways middle of the tube at depth s. */
export function centerX(s: number): number {
  return 8.5 * Math.sin(s * 0.021) + 4 * Math.sin(s * 0.057 + 1.3) - 3.86;
}

/** Floor height along the middle of the tube. It falls about 78 m from mouth to heart. */
export function baseY(s: number): number {
  const c = Math.max(MOUTH, Math.min(LENGTH, s));
  return -c * 0.17 + 0.7 * Math.sin(c * 0.08);
}

/** The chambers: where the tube opens out. */
export const CHAMBERS: number[] = [58, 128, 192, 254, 318, 384, 446];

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
  { s0: 272, s1: 275.8, grapple: false },
  { s0: 292, s1: 304, grapple: true },
  { s0: 336, s1: 339.8, grapple: false },
  { s0: 358, s1: 371, grapple: true },
  { s0: 398, s1: 401.8, grapple: false },
  { s0: 418, s1: 430, grapple: true },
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
  { s0: 278, s1: 290, side: 1, width: 3 },
  { s0: 308, s1: 332, side: -1, width: 3.8 },
  { s0: 342, s1: 356, side: 1, width: 3.4 },
  { s0: 374, s1: 396, side: -1, width: 4 },
  { s0: 404, s1: 416, side: 1, width: 3.2 },
  { s0: 434, s1: 458, side: 1, width: 4.4 },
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
  { s: 322, lat: 4.4, r: 2, h: 1.2 },
  { s: 390, lat: 4.6, r: 2.2, h: 1.25 },
  { s: 450, lat: -4.2, r: 2.4, h: 1.3 },
];

/** A grapple ring hanging over a wide gap. */
export interface Anchor { s: number; x: number; y: number; z: number; gap: Gap }
export const ANCHORS: Anchor[] = GAPS.filter((g) => g.grapple).map((g) => {
  const s = (g.s0 + g.s1) / 2;
  return { s, x: centerX(s), y: baseY(s) + 5.6, z: -s, gap: g };
});

/**
 * Glaze crystals: [s, lat, height above the floor]. Twenty in the tube, twelve
 * needed. Only eight lie above The Crucible, so every run has to go deep, and
 * most runs reach the Kiln Heart before the twelfth.
 */
export const CRYSTAL_SPOTS: Array<[number, number, number]> = [
  // The Throat and the Ember Galleries: one in the open, one on a ledge, one on a grapple swing.
  [14, 2.5, 0.9], [26, -3.6, 2.1], [77.5, 0, 3.4], [113, -1, 0.9],
  // The Glass Halls.
  [147, 0, 3.4], [186, -4.4, 2.2], [212.5, 0, 3.4], [250, 3.6, 2.25],
  // The Crucible.
  [298, 0, 3.4], [322, 4.4, 2.25], [346, -3, 0.9], [364.5, 0, 3.4], [376, 2, 0.9],
  // The Kiln Heart.
  [390, 4.6, 2.3], [410, -2.5, 0.9], [424, 0, 3.4], [432, 2.5, 0.9], [440, -3, 0.9], [450, -4.2, 2.35], [456, 1, 0.9],
];

/** Cold vents: [s, lat]. Each holds a limited breath of cold air. */
export const VENT_SPOTS: Array<[number, number]> = [
  [20, -1.8], [54, -3], [90, 2.2], [122, 2.6], [164, -1.5], [196, -3.5], [230, 2], [258, -2.5],
  [286, -2.4], [316, 2.5], [348, -2.5], [382, 2.4], [412, -2], [442, -2.5],
];

/** Lava spouts: [s, lat]. They sit in the side channels and erupt in turn. */
export const SPOUT_SPOTS: Array<[number, number]> = [
  [52, 7.2], [64, 7.6], [94, -5.2], [124, -6.6], [134, -8.4], [166, 5.4], [190, 7.6], [198, 6], [228, -5.6], [250, -8.4], [260, -6.4],
  ...[284, 312, 326, 350, 380, 392, 410, 440, 452].map((s): [number, number] => {
    const ch = CHANNELS.find((c) => s >= c.s0 && s <= c.s1);
    const side = ch ? ch.side : 1;
    const width = ch ? ch.width : 3;
    return [s, side * (halfWidth(s) - width / 2 + 0.6)];
  }),
];

/** Where slag crawlers wait: [s, lat]. */
export const CRAWLER_SPOTS: Array<[number, number]> = [
  [64, 1], [100, -1], [126, -2], [136, 2], [168, 0], [192, -2], [226, 1], [252, -3], [260, 3],
  [282, 0], [312, 1], [326, -1], [350, -2], [378, 1], [388, -1], [408, 0], [438, -1], [448, 2], [454, -2],
];

/** Cinder moth nests: [s, how many]. Moths hang under the roof and hunt a hot shell. */
export const MOTH_NESTS: Array<[number, number]> = [
  [140, 2], [172, 2], [204, 3], [244, 3], [280, 3], [320, 3], [352, 4], [386, 4], [420, 4], [448, 5],
];

/** The tube's stretches, by the depth where each begins. */
export interface Zone { s: number; name: string; line: string }
export const ZONES: Zone[] = [
  { s: -20, name: 'The Throat', line: 'The Throat. Cool air still reaches this far.' },
  { s: 100, name: 'Ember Galleries', line: 'Ember Galleries. The heat climbs faster from here.' },
  { s: 200, name: 'Glass Halls', line: 'Glass Halls. Cinder moths nest in the roof.' },
  { s: 290, name: 'The Crucible', line: 'The Crucible. The last crystals lie here and in the Kiln Heart.' },
  { s: 380, name: 'Kiln Heart', line: 'Kiln Heart. The hottest rock in the volcano.' },
];

export function zoneAt(s: number): number {
  let index = 0;
  for (let i = 0; i < ZONES.length; i += 1) if (s >= ZONES[i].s) index = i;
  return index;
}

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
