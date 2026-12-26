// Stateless Canvas 2D painter drawing the Optical Atlas eye, caustic ripple, spores, and lids.

export interface SporeMote {
  angle: number;
  radius: number;
  size: number;
  seed: number;
  amber: boolean;
}

export interface Eye2DFrameParams {
  ctx: CanvasRenderingContext2D;
  cssW: number;
  cssH: number;
  elapsedSec: number;
  blink: number;
  ripple: number;
  waveIntensity: number;
  smoothMix: number;
  smoothPupil: number;
  smoothX: number;
  smoothY: number;
  reducedMotion: boolean;
  irisCanvas: HTMLCanvasElement | null;
  koaImg: HTMLImageElement | null;
  spores: readonly SporeMote[];
}

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export function createSporeMotes(count: number): SporeMote[] {
  let state = 20261226 >>> 0;
  const rand = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  return Array.from({ length: count }, () => ({
    angle: rand() * Math.PI * 2,
    radius: 0.72 + Math.pow(rand(), 0.7) * 0.85,
    size: 1.2 + rand() * 2.2,
    seed: rand(),
    amber: rand() > 0.82,
  }));
}

export function drawOpticalEyeFrame2D(p: Eye2DFrameParams): void {
  const { ctx, cssW, cssH, elapsedSec, blink, ripple, waveIntensity, smoothMix, smoothPupil, smoothX, smoothY } = p;
  const resetW = 1 - Math.min(1, Math.abs(smoothMix - 1));
  const sanctuaryW = Math.max(0, Math.min(1, smoothMix - 1));

  const cx = cssW * 0.5;
  const cy = cssH * 0.5;
  const irisR = Math.min(cssW * 0.285, cssH * 0.435);
  const halfSpan = irisR * 1.62;
  const gazeY = smoothY * irisR * 0.055;
  const openUpper = cy - irisR * 0.02 + gazeY - irisR * 0.94;
  const openLower = cy - irisR * 0.02 + gazeY + irisR * 0.78;
  const closedY = cy + irisR * 0.06;
  const upperPeak = lerp(openUpper, closedY, blink);
  const lowerPeak = lerp(openLower, closedY, blink);
  const upperCtrlY = upperPeak * 2 - cy + (cy - upperPeak) * 0.45;
  const lowerCtrlY = lowerPeak * 2 - cy - (lowerPeak - cy) * 0.45;
  const leftX = cx - halfSpan;
  const rightX = cx + halfSpan;

  ctx.clearRect(0, 0, cssW, cssH);

  // 1. Ambient eucalyptus / amber caustic bloom.
  const bloom = ctx.createRadialGradient(cx, cy, irisR * 0.12, cx, cy, halfSpan * 1.25);
  bloom.addColorStop(0, sanctuaryW > 0.4 ? "rgba(217,181,116,0.22)" : `rgba(63,166,124,${0.2 + resetW * 0.1})`);
  bloom.addColorStop(0.55, "rgba(29,58,46,0.12)");
  bloom.addColorStop(1, "rgba(6,15,12,0)");
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, cssW, cssH);

  // 2. Drifting botanical spore motes (disabled under reduced-motion).
  if (!p.reducedMotion) {
    const push = waveIntensity * irisR * 0.18;
    for (const mote of p.spores) {
      const drift = elapsedSec * (0.18 + mote.seed * 0.18) + mote.seed * Math.PI * 2;
      const r = mote.radius * irisR * 1.18 + push * (0.6 / mote.radius);
      const mx = cx + Math.cos(mote.angle) * r * 1.22 + Math.cos(drift) * 6;
      const my = cy + Math.sin(mote.angle) * r * 0.78 + Math.sin(drift * 0.85) * 5;
      const alpha = (0.16 + 0.28 * mote.seed) * (0.7 + 0.3 * Math.sin(drift * 1.3)) + waveIntensity * 0.16;
      ctx.fillStyle = mote.amber ? `rgba(217,181,116,${alpha})` : `rgba(158,240,200,${alpha})`;
      ctx.beginPath();
      ctx.arc(mx, my, mote.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // 3. Clipped almond optical aperture.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(leftX, cy);
  ctx.quadraticCurveTo(cx, upperCtrlY, rightX, cy);
  ctx.quadraticCurveTo(cx, lowerCtrlY, leftX, cy);
  ctx.closePath();
  ctx.clip();

  ctx.fillStyle = "#050c09";
  ctx.fillRect(leftX - 8, cy - irisR * 1.3, halfSpan * 2 + 16, irisR * 2.6);

  const ix = cx + smoothX * irisR * 0.085;
  const iy = cy + smoothY * irisR * 0.065;
  if (p.irisCanvas) {
    ctx.drawImage(p.irisCanvas, ix - irisR, iy - irisR, irisR * 2, irisR * 2);
  }

  if (resetW > 0.01) {
    ctx.fillStyle = `rgba(158,240,200,${resetW * 0.16})`;
    ctx.beginPath();
    ctx.arc(ix, iy, irisR * 0.88, 0, Math.PI * 2);
    ctx.fill();
  }
  if (sanctuaryW > 0.01) {
    const halo = ctx.createRadialGradient(ix, iy, irisR * 0.25, ix, iy, irisR * 0.68);
    halo.addColorStop(0, "rgba(217,181,116,0)");
    halo.addColorStop(0.55, `rgba(217,181,116,${sanctuaryW * 0.28})`);
    halo.addColorStop(1, "rgba(217,181,116,0)");
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(ix, iy, irisR * 0.72, 0, Math.PI * 2);
    ctx.fill();
    if (p.koaImg) {
      ctx.globalAlpha = sanctuaryW * 0.22;
      ctx.drawImage(p.koaImg, ix - irisR * 0.42, iy - irisR * 0.42, irisR * 0.84, irisR * 0.84);
      ctx.globalAlpha = 1;
    }
  }

  if (waveIntensity > 0.01) {
    const rr = lerp(irisR * 0.29, irisR * 0.94, ripple);
    ctx.strokeStyle = `rgba(158,240,200,${waveIntensity * 0.58})`;
    ctx.lineWidth = irisR * 0.065;
    ctx.beginPath();
    ctx.arc(ix, iy, rr, 0, Math.PI * 2);
    ctx.stroke();
  }

  const hippus = p.reducedMotion ? 0 : Math.sin(elapsedSec * 1.15) * 0.006 + Math.sin(elapsedSec * 0.43) * 0.004;
  const pR = irisR * Math.max(0.16, Math.min(0.42, smoothPupil + hippus));
  ctx.fillStyle = "#050c09";
  ctx.beginPath();
  ctx.arc(ix, iy, pR, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = sanctuaryW > 0.3 ? "rgba(217,181,116,0.48)" : "rgba(158,240,200,0.28)";
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(ix, iy, pR + 1.5, 0, Math.PI * 2);
  ctx.stroke();

  // Dual studio softbox corneal highlights shifting with pointer gaze.
  ctx.save();
  ctx.translate(cx - irisR * 0.27 + smoothX * irisR * 0.11, cy - irisR * 0.29 + smoothY * irisR * 0.09);
  ctx.rotate(-0.52);
  ctx.fillStyle = "rgba(222,242,231,0.34)";
  ctx.beginPath();
  ctx.ellipse(0, 0, irisR * 0.17, irisR * 0.085, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "rgba(158,240,200,0.52)";
  ctx.beginPath();
  ctx.arc(cx + irisR * 0.32 + smoothX * irisR * 0.07, cy + irisR * 0.22 + smoothY * irisR * 0.06, irisR * 0.042, 0, Math.PI * 2);
  ctx.fill();

  const lidShadow = ctx.createLinearGradient(0, cy - irisR, 0, cy + irisR);
  lidShadow.addColorStop(0, "rgba(5,12,9,0.72)");
  lidShadow.addColorStop(0.24, "rgba(5,12,9,0)");
  lidShadow.addColorStop(0.78, "rgba(5,12,9,0)");
  lidShadow.addColorStop(1, "rgba(5,12,9,0.52)");
  ctx.fillStyle = lidShadow;
  ctx.fillRect(leftX - 8, cy - irisR * 1.2, halfSpan * 2 + 16, irisR * 2.4);
  ctx.restore();

  // 4. Sculpted seafoam / emerald caustic rim glints along both lid curves.
  const rimAlpha = Math.min(0.88, 0.28 + blink * 0.44 + waveIntensity * 0.42);
  ctx.strokeStyle = `rgba(158,240,200,${rimAlpha})`;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(leftX, cy);
  ctx.quadraticCurveTo(cx, upperCtrlY, rightX, cy);
  ctx.stroke();
  ctx.strokeStyle = `rgba(63,166,124,${rimAlpha * 0.78})`;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(leftX, cy);
  ctx.quadraticCurveTo(cx, lowerCtrlY, rightX, cy);
  ctx.stroke();
}
