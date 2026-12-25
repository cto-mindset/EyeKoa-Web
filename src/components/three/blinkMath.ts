// Pure math helpers for EyeKoa's asymmetric blink curve, ripple phase, atmosphere cycling, and GPU caps.

export type EyeAtmosphereMode = "strain" | "reset" | "sanctuary";

export const BLINK_CLOSE_END_MS = 85;
export const BLINK_HOLD_END_MS = 120;
export const BLINK_REOPEN_END_MS = 310;
export const RIPPLE_START_MS = 120;
export const RIPPLE_END_MS = 1200;
export const AUTO_BLINK_INTERVAL_MS = 4800;

export const DESKTOP_PARTICLE_MAX = 1200;
export const MOBILE_PARTICLE_MAX = 300;
export const MOBILE_BREAKPOINT_PX = 768;

function clampUnit(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function smoothstepUnit(t: number): number {
  const x = clampUnit(t);
  return x * x * (3 - 2 * x);
}

/**
 * Asymmetric natural eyelid blink curve returning 0 (open) to 1 (closed):
 * rapid smooth close (0..85ms), brief hold (85..120ms), cushioned reopen (120..310ms).
 */
export function computeBlinkAmount(elapsedMs: number): number {
  if (!Number.isFinite(elapsedMs) || elapsedMs <= 0) return 0;
  if (elapsedMs < BLINK_CLOSE_END_MS) {
    const closeProgress = elapsedMs / BLINK_CLOSE_END_MS;
    return smoothstepUnit(closeProgress);
  }
  if (elapsedMs <= BLINK_HOLD_END_MS) return 1;
  if (elapsedMs < BLINK_REOPEN_END_MS) {
    const reopenProgress = (elapsedMs - BLINK_HOLD_END_MS) / (BLINK_REOPEN_END_MS - BLINK_HOLD_END_MS);
    return 1 - smoothstepUnit(reopenProgress);
  }
  return 0;
}

/**
 * Normalized 0..1 optical caustic ripple progress triggered on eyelid reopen (120..1200ms).
 */
export function computeRipplePhase(elapsedMs: number): number {
  if (!Number.isFinite(elapsedMs) || elapsedMs <= RIPPLE_START_MS || elapsedMs >= RIPPLE_END_MS) {
    return 0;
  }
  return clampUnit((elapsedMs - RIPPLE_START_MS) / (RIPPLE_END_MS - RIPPLE_START_MS));
}

/**
 * Cycles the hero optical narrative across strain, reset, and Koa sanctuary states.
 */
export function nextAtmosphereMode(current: EyeAtmosphereMode): EyeAtmosphereMode {
  if (current === "strain") return "reset";
  if (current === "reset") return "sanctuary";
  return "strain";
}

export function atmosphereModeToMix(mode: EyeAtmosphereMode): number {
  if (mode === "strain") return 0;
  if (mode === "reset") return 1;
  return 2;
}

/**
 * Enforces hard ambient particle limits: <= 1,200 on desktop (>= 768px), <= 300 on mobile or low power.
 */
export function clampParticleCount(viewportWidth: number, lowPower = false): number {
  if (lowPower || !Number.isFinite(viewportWidth) || viewportWidth < MOBILE_BREAKPOINT_PX) {
    return MOBILE_PARTICLE_MAX;
  }
  return DESKTOP_PARTICLE_MAX;
}

export interface PointerRectLike {
  left: number;
  top: number;
  width: number;
  height: number;
}

/**
 * Normalizes mouse or touch client coordinates into clamped WebGL NDC space [-1, 1].
 */
export function normalizePointerNdc(
  clientX: number,
  clientY: number,
  rect: PointerRectLike,
): [number, number] {
  if (
    !Number.isFinite(clientX) ||
    !Number.isFinite(clientY) ||
    !Number.isFinite(rect.width) ||
    !Number.isFinite(rect.height) ||
    rect.width <= 0 ||
    rect.height <= 0
  ) {
    return [0, 0];
  }

  const rawX = ((clientX - rect.left) / rect.width) * 2 - 1;
  const rawY = -(((clientY - rect.top) / rect.height) * 2 - 1);
  return [
    Math.max(-1, Math.min(1, rawX)) || 0,
    Math.max(-1, Math.min(1, rawY)) || 0,
  ];
}
