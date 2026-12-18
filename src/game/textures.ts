// Every texture in the game is painted here, in code, when the game starts.
// Nothing is downloaded.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

/** Small repeatable random number generator, so the tube is the same every descent. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling fractal noise, size x size values from 0 to 1. */
export function fbmField(size: number, basePeriod: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let period = basePeriod;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(period * period);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    const cell = size / period;
    for (let y = 0; y < size; y += 1) {
      const fy = y / cell;
      const y0 = Math.floor(fy) % period;
      const y1 = (y0 + 1) % period;
      let ty = fy - Math.floor(fy);
      ty = ty * ty * (3 - 2 * ty);
      for (let x = 0; x < size; x += 1) {
        const fx = x / cell;
        const x0 = Math.floor(fx) % period;
        const x1 = (x0 + 1) % period;
        let tx = fx - Math.floor(fx);
        tx = tx * tx * (3 - 2 * tx);
        const a = lattice[y0 * period + x0];
        const b = lattice[y0 * period + x1];
        const c = lattice[y1 * period + x0];
        const d = lattice[y1 * period + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
    period *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

function finish(canvas: HTMLCanvasElement, repeat: boolean, colour: boolean): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  texture.needsUpdate = true;
  return texture;
}

function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}
/** Soft round glow, white to clear. */
export function glowTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255, 255, 255, 1)');
  gradient.addColorStop(0.25, 'rgba(255, 255, 255, 0.55)');
  gradient.addColorStop(0.6, 'rgba(255, 255, 255, 0.12)');
  gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  return finish(canvas, false, true);
}


/** Cooled basalt: dark grey rock with a colour map, a bump map and a glow map of hot seams. */
export function basaltTextures(kit: Kit, seed: number): { map: THREE.CanvasTexture; bump: THREE.CanvasTexture; glow: THREE.CanvasTexture } {
  const size = 512;
  const rng = makeRng(seed);
  const field = fbmField(size, 128, 5, seed);
  const fine = fbmField(size, 16, 3, seed + 7);
  const colour = kit.canvas2d(size, size);
  const bump = kit.canvas2d(size, size);
  const glow = kit.canvas2d(size, size);
  const cc = context(colour);
  const bc = context(bump);
  const gc = context(glow);
  const ci = cc.createImageData(size, size);
  const bi = bc.createImageData(size, size);
  for (let i = 0; i < size * size; i += 1) {
    const v = field[i] * 0.7 + fine[i] * 0.3;
    const grey = 26 + v * 46;
    ci.data[i * 4] = grey * 1.08;
    ci.data[i * 4 + 1] = grey * 0.95;
    ci.data[i * 4 + 2] = grey * 0.9;
    ci.data[i * 4 + 3] = 255;
    const b = 40 + v * 200;
    bi.data[i * 4] = b; bi.data[i * 4 + 1] = b; bi.data[i * 4 + 2] = b; bi.data[i * 4 + 3] = 255;
  }
  cc.putImageData(ci, 0, 0);
  bc.putImageData(bi, 0, 0);
  gc.fillStyle = '#000';
  gc.fillRect(0, 0, size, size);
  // Hot seams: wandering cracks drawn on all three maps, wrapped so the texture tiles.
  for (let crack = 0; crack < 26; crack += 1) {
    let x = rng() * size;
    let y = rng() * size;
    let a = rng() * Math.PI * 2;
    const steps = 18 + Math.floor(rng() * 30);
    const hot = rng() < 0.55;
    for (let step = 0; step < steps; step += 1) {
      a += (rng() - 0.5) * 1.1;
      const nx = x + Math.cos(a) * 7;
      const ny = y + Math.sin(a) * 7;
      for (const ox of [-size, 0, size]) {
        for (const oy of [-size, 0, size]) {
          cc.strokeStyle = 'rgba(8, 6, 6, 0.85)';
          cc.lineWidth = 2.2;
          cc.beginPath(); cc.moveTo(x + ox, y + oy); cc.lineTo(nx + ox, ny + oy); cc.stroke();
          bc.strokeStyle = 'rgba(0, 0, 0, 0.9)';
          bc.lineWidth = 3;
          bc.beginPath(); bc.moveTo(x + ox, y + oy); bc.lineTo(nx + ox, ny + oy); bc.stroke();
          if (hot) {
            gc.strokeStyle = `rgba(255, ${90 + Math.floor(rng() * 60)}, 20, 0.95)`;
            gc.lineWidth = 1.6;
            gc.beginPath(); gc.moveTo(x + ox, y + oy); gc.lineTo(nx + ox, ny + oy); gc.stroke();
          }
        }
      }
      x = (nx + size) % size;
      y = (ny + size) % size;
    }
  }
  return { map: finish(colour, true, true), bump: finish(bump, true, false), glow: finish(glow, true, true) };
}

/**
 * The robot's glazed ceramic shell: a celadon glaze with a fine craze, and
 * cracks that are drawn in as the shell takes heat. Call `paint` again with
 * a higher `wear` to add cracks; the same canvas is reused.
 */
export interface GlazeSkin { map: THREE.CanvasTexture; glow: THREE.CanvasTexture; paint(wear: number): void }

export function glazeSkin(kit: Kit): GlazeSkin {
  const size = 256;
  const colour = kit.canvas2d(size, size);
  const glow = kit.canvas2d(size, size);
  const cc = context(colour);
  const gc = context(glow);
  const map = finish(colour, true, true);
  const glowMap = finish(glow, true, true);
  const paint = (wear: number) => {
    const rng = makeRng(911);
    const base = cc.createLinearGradient(0, 0, 0, size);
    base.addColorStop(0, '#d9eee6');
    base.addColorStop(0.55, '#9fcfc2');
    base.addColorStop(1, '#5f9c95');
    cc.fillStyle = base;
    cc.fillRect(0, 0, size, size);
    // Pooled glaze: darker drips.
    for (let i = 0; i < 40; i += 1) {
      cc.fillStyle = `rgba(40, 110, 105, ${0.08 + rng() * 0.12})`;
      const x = rng() * size;
      cc.beginPath();
      cc.ellipse(x, size * (0.55 + rng() * 0.45), 4 + rng() * 10, 10 + rng() * 26, 0, 0, Math.PI * 2);
      cc.fill();
    }
    // A fine craze in the glaze, always there.
    cc.strokeStyle = 'rgba(60, 80, 75, 0.25)';
    cc.lineWidth = 0.6;
    for (let i = 0; i < 70; i += 1) {
      const x = rng() * size;
      const y = rng() * size;
      cc.beginPath(); cc.moveTo(x, y); cc.lineTo(x + (rng() - 0.5) * 30, y + (rng() - 0.5) * 30); cc.stroke();
    }
    gc.fillStyle = '#000';
    gc.fillRect(0, 0, size, size);
    // Heat cracks: more of them, longer and glowing, the more worn the shell is.
    const cracks = Math.floor(wear * 22);
    for (let i = 0; i < cracks; i += 1) {
      let x = rng() * size;
      let y = rng() * size;
      let a = rng() * Math.PI * 2;
      const steps = 4 + Math.floor(rng() * 10 * (0.5 + wear));
      for (let step = 0; step < steps; step += 1) {
        a += (rng() - 0.5) * 1.4;
        const nx = x + Math.cos(a) * 9;
        const ny = y + Math.sin(a) * 9;
        cc.strokeStyle = 'rgba(25, 18, 14, 0.95)';
        cc.lineWidth = 2;
        cc.beginPath(); cc.moveTo(x, y); cc.lineTo(nx, ny); cc.stroke();
        gc.strokeStyle = 'rgba(255, 120, 30, 1)';
        gc.lineWidth = 1.4;
        gc.beginPath(); gc.moveTo(x, y); gc.lineTo(nx, ny); gc.stroke();
        x = nx; y = ny;
      }
    }
    map.needsUpdate = true;
    glowMap.needsUpdate = true;
  };
  paint(0);
  return { map, glow: glowMap, paint };
}
