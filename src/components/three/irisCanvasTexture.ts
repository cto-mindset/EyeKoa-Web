// Pure CPU offscreen baker producing the seamless domain-warped Optical Atlas iris bitmap.

const COL_ABYSS: readonly [number, number, number] = [5, 12, 9];
const COL_FOREST: readonly [number, number, number] = [29, 58, 46];
const COL_EMERALD: readonly [number, number, number] = [63, 166, 124];
const COL_SEAFOAM: readonly [number, number, number] = [158, 240, 200];
const COL_AMBER: readonly [number, number, number] = [217, 181, 116];

function clamp(v: number, min: number, max: number): number {
  return v < min ? min : v > max ? max : v;
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function fract(x: number): number {
  return x - Math.floor(x);
}

function mix(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function hash21(x: number, y: number): number {
  let px = fract(x * 123.34);
  let py = fract(y * 456.21);
  const d = px * (px + 45.32) + py * (py + 45.32);
  px += d;
  py += d;
  return fract(px * py);
}

function valueNoise(x: number, y: number): number {
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3 - 2 * fx);
  const uy = fy * fy * (3 - 2 * fy);
  const a = hash21(ix, iy);
  const b = hash21(ix + 1, iy);
  const c = hash21(ix, iy + 1);
  const d = hash21(ix + 1, iy + 1);
  return mix(mix(a, b, ux), mix(c, d, ux), uy);
}

function fbm(x: number, y: number): number {
  let value = 0;
  let amp = 0.5;
  let px = x;
  let py = y;
  for (let i = 0; i < 4; i += 1) {
    value += amp * valueNoise(px, py);
    const nx = (0.8 * px - 0.6 * py) * 2.04 + 11.3;
    const ny = (0.6 * px + 0.8 * py) * 2.04 + 7.1;
    px = nx;
    py = ny;
    amp *= 0.5;
  }
  return value;
}

function polarFbm(angle: number, radius: number, freq: number, seed: number): number {
  return fbm(Math.cos(angle) * freq + radius * 2.35, Math.sin(angle) * freq + seed);
}

/** Bakes a seamless procedural iris onto an offscreen canvas once (no GPU / WebGL required). */
export function bakeOpticalIrisCanvas(size = 320): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const img = ctx.createImageData(size, size);
  const data = img.data;
  const half = size * 0.5;
  const pupilBase = 0.25;

  for (let py = 0; py < size; py += 1) {
    const uvY = (py + 0.5 - half) / half;
    for (let px = 0; px < size; px += 1) {
      const uvX = (px + 0.5 - half) / half;
      const r = Math.hypot(uvX, uvY);
      const offset = (py * size + px) * 4;

      if (r >= 0.995) {
        data[offset + 3] = 0;
        continue;
      }

      const angle = r > 0.0001 ? Math.atan2(uvY, uvX) : 0;
      const warp = polarFbm(angle, r, 3.2, 0.0) * 0.42 - 0.21;
      const warpedAngle = angle + warp * 0.34;
      const fiberCoarse = polarFbm(warpedAngle, r * 0.65, 9.5, 0.2);
      const fiberFine = polarFbm(warpedAngle + fiberCoarse * 0.12, r * 0.28, 24.0, 1.3);
      const fiberMicro = polarFbm(warpedAngle, r * 0.15, 42.0, 1.7);

      const furrow = 0.5 + 0.5 * Math.sin(r * 34.0 + fiberCoarse * 4.2);
      const furrowMask = smoothstep(0.46, 0.84, r) * (1 - smoothstep(0.72, 0.89, r));
      const cryptNoise = polarFbm(angle - warp * 0.2, r * 1.4, 7.2, 4.1);
      const crypts = smoothstep(0.62, 0.82, cryptNoise) * smoothstep(pupilBase + 0.06, 0.64, r);

      const collaretteCenter = pupilBase + 0.165 + (fiberCoarse - 0.5) * 0.055;
      const collaretteRing = 1 - smoothstep(0, 0.115, Math.abs(r - collaretteCenter));
      const innerZoneMask = 1 - smoothstep(collaretteCenter - 0.04, collaretteCenter + 0.06, r);

      const fiberHeight = fiberCoarse * 0.46 + fiberFine * 0.38 + fiberMicro * 0.16;
      const bodyT = smoothstep(0.22, 0.78, fiberHeight);
      const fleck = smoothstep(0.6, 0.92, fiberFine * 0.65 + fiberCoarse * 0.35) * 0.36;

      let cr = mix(COL_FOREST[0] * 0.72, COL_EMERALD[0], bodyT) + COL_SEAFOAM[0] * fleck;
      let cg = mix(COL_FOREST[1] * 0.72, COL_EMERALD[1], bodyT) + COL_SEAFOAM[1] * fleck;
      let cb = mix(COL_FOREST[2] * 0.72, COL_EMERALD[2], bodyT) + COL_SEAFOAM[2] * fleck;

      // Inner pupillary depth shadow and warm organic amber collarette ring.
      const innerShadowT = innerZoneMask * 0.52;
      cr = mix(cr, mix(COL_ABYSS[0], COL_FOREST[0], 0.42), innerShadowT);
      cg = mix(cg, mix(COL_ABYSS[1], COL_FOREST[1], 0.42), innerShadowT);
      cb = mix(cb, mix(COL_ABYSS[2], COL_FOREST[2], 0.42), innerShadowT);

      const amberWeight = collaretteRing * 0.4;
      const amberGain = 0.55 + 0.65 * fiberFine;
      cr = mix(cr, COL_AMBER[0] * amberGain, amberWeight);
      cg = mix(cg, COL_AMBER[1] * amberGain, amberWeight);
      cb = mix(cb, COL_AMBER[2] * amberGain, amberWeight);

      const relief = (1 - crypts * 0.58) * (1 - furrowMask * furrow * 0.22);
      cr *= relief;
      cg *= relief;
      cb *= relief;

      // Matte-obsidian limbal ring framing the outer iris crystal.
      const limbal = smoothstep(0.735, 0.875, r) * 0.88;
      cr = mix(cr, COL_ABYSS[0] * 0.85, limbal);
      cg = mix(cg, COL_ABYSS[1] * 0.85, limbal);
      cb = mix(cb, COL_ABYSS[2] * 0.85, limbal);

      // Subtle emerald rim refraction along the limbal bevel.
      const rimDist = (r - 0.86) / 0.036;
      const lensRim = Math.exp(-(rimDist * rimDist)) * 0.34;
      cr += mix(COL_EMERALD[0], COL_SEAFOAM[0], 0.4) * lensRim;
      cg += mix(COL_EMERALD[1], COL_SEAFOAM[1], 0.4) * lensRim;
      cb += mix(COL_EMERALD[2], COL_SEAFOAM[2], 0.4) * lensRim;

      const alpha = 1 - smoothstep(0.86, 0.99, r);
      data[offset] = clamp(Math.round(cr), 0, 255);
      data[offset + 1] = clamp(Math.round(cg), 0, 255);
      data[offset + 2] = clamp(Math.round(cb), 0, 255);
      data[offset + 3] = clamp(Math.round(alpha * 255), 0, 255);
    }
  }

  ctx.putImageData(img, 0, 0);
  return canvas;
}
