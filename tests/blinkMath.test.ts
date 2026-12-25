// Unit tests for natural asymmetric blink curve, ripple phase, atmosphere cycling, and particle caps.
import { describe, expect, it } from "vitest";
import {
  clampParticleCount,
  computeBlinkAmount,
  computeRipplePhase,
  nextAtmosphereMode,
  normalizePointerNdc,
} from "@/components/three/blinkMath";
import { useEyeBlinkStore } from "@/store/useEyeBlinkStore";

describe("blinkMath", () => {
  it("computes the asymmetric natural blink curve", () => {
    expect(computeBlinkAmount(-10)).toBe(0);
    expect(computeBlinkAmount(0)).toBe(0);
    expect(computeBlinkAmount(42)).toBeGreaterThan(0.2);
    expect(computeBlinkAmount(42)).toBeLessThan(0.95);
    expect(computeBlinkAmount(85)).toBeGreaterThan(0.95);
    expect(computeBlinkAmount(105)).toBe(1);
    expect(computeBlinkAmount(200)).toBeGreaterThan(0);
    expect(computeBlinkAmount(200)).toBeLessThan(1);
    expect(computeBlinkAmount(310)).toBe(0);
    expect(computeBlinkAmount(99999)).toBe(0);
    expect(computeBlinkAmount(Number.NaN)).toBe(0);
  });

  it("computes the caustic ripple phase only during eyelid reopen", () => {
    expect(computeRipplePhase(-5)).toBe(0);
    expect(computeRipplePhase(0)).toBe(0);
    expect(computeRipplePhase(85)).toBe(0);
    expect(computeRipplePhase(119)).toBe(0);
    expect(computeRipplePhase(120)).toBe(0);

    const midEarly = computeRipplePhase(300);
    const midLate = computeRipplePhase(900);
    expect(midEarly).toBeGreaterThan(0);
    expect(midEarly).toBeLessThanOrEqual(1);
    expect(midLate).toBeGreaterThan(midEarly);
    expect(midLate).toBeLessThanOrEqual(1);

    expect(computeRipplePhase(1200)).toBe(0);
    expect(computeRipplePhase(2500)).toBe(0);
    expect(computeRipplePhase(Number.POSITIVE_INFINITY)).toBe(0);
  });

  it("cycles atmosphere modes in canonical narrative order", () => {
    expect(nextAtmosphereMode("strain")).toBe("reset");
    expect(nextAtmosphereMode("reset")).toBe("sanctuary");
    expect(nextAtmosphereMode("sanctuary")).toBe("strain");
  });

  it("enforces desktop, mobile, and low-power particle budget ceilings", () => {
    expect(clampParticleCount(1440)).toBeLessThanOrEqual(1200);
    expect(clampParticleCount(1440)).toBeGreaterThan(300);
    expect(clampParticleCount(768)).toBeLessThanOrEqual(1200);
    expect(clampParticleCount(767)).toBeLessThanOrEqual(300);
    expect(clampParticleCount(375)).toBeLessThanOrEqual(300);
    expect(clampParticleCount(375)).toBeGreaterThanOrEqual(0);
    expect(clampParticleCount(1440, true)).toBeLessThanOrEqual(300);
    expect(clampParticleCount(-100)).toBeGreaterThanOrEqual(0);
    expect(clampParticleCount(-100)).toBeLessThanOrEqual(300);
  });

  it("normalizes mouse and touch coordinates safely into clamped NDC [-1, 1]", () => {
    const rect = { left: 100, top: 50, width: 400, height: 200 };
    expect(normalizePointerNdc(300, 150, rect)).toEqual([0, 0]);
    expect(normalizePointerNdc(100, 50, rect)).toEqual([-1, 1]);
    expect(normalizePointerNdc(500, 250, rect)).toEqual([1, -1]);
    expect(normalizePointerNdc(9999, -9999, rect)).toEqual([1, 1]);
    expect(normalizePointerNdc(10, 10, { left: 0, top: 0, width: 0, height: 0 })).toEqual([0, 0]);
  });
});

describe("useEyeBlinkStore", () => {
  it("initializes with SSR-safe zero timestamp and advances mode on blink completion", () => {
    const initial = useEyeBlinkStore.getState();
    expect(initial.mode).toBe("strain");
    expect(initial.blinkCount).toBe(0);
    expect(initial.isBlinking).toBe(false);
    expect(initial.autoBlinkEnabled).toBe(true);
    expect(initial.lastBlinkAt).toBe(0);

    initial.triggerBlink("button");
    expect(useEyeBlinkStore.getState().isBlinking).toBe(true);
    expect(useEyeBlinkStore.getState().lastBlinkAt).toBeGreaterThan(0);

    useEyeBlinkStore.getState().completeBlink();
    const afterOne = useEyeBlinkStore.getState();
    expect(afterOne.isBlinking).toBe(false);
    expect(afterOne.blinkCount).toBe(1);
    expect(afterOne.mode).toBe("reset");

    useEyeBlinkStore.getState().setAutoBlinkEnabled(false);
    expect(useEyeBlinkStore.getState().autoBlinkEnabled).toBe(false);

    // Reset global store cleanly for subsequent tests.
    useEyeBlinkStore.setState({
      mode: "strain",
      blinkCount: 0,
      isBlinking: false,
      autoBlinkEnabled: true,
      lastBlinkAt: 0,
    });
  });
});
