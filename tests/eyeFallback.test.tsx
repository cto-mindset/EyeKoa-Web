// Component tests for HeroEyeFallback accessibility, reduced motion, and EyeSceneCanvas jsdom fallback.
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { HeroEyeFallback } from "@/components/three/HeroEyeFallback";
import { EyeSceneCanvas } from "@/components/three/EyeSceneCanvas";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("HeroEyeFallback", () => {
  it("renders accessible button role, aria-label, and SVG optical iris geometry", () => {
    render(<HeroEyeFallback ariaLabel="Blink the optical iris" mode="sanctuary" />);

    const trigger = screen.getByRole("button", { name: "Blink the optical iris" });
    expect(trigger).toBeInTheDocument();
    expect(trigger.querySelector("svg")).not.toBeNull();
    expect(trigger).toHaveAttribute("data-eye-mode", "sanctuary");
  });

  it("triggers onBlink on click, Enter key, and Space key", () => {
    const onBlink = vi.fn();
    render(<HeroEyeFallback ariaLabel="Optical iris" onBlink={onBlink} />);

    const trigger = screen.getByRole("button", { name: "Optical iris" });
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: "Enter" });
    fireEvent.keyDown(trigger, { key: " " });

    expect(onBlink).toHaveBeenCalledTimes(3);
  });

  it("renders static state without scheduling timers when reducedMotion is true", () => {
    vi.useFakeTimers();
    const setIntervalSpy = vi.spyOn(globalThis, "setInterval");
    const setTimeoutSpy = vi.spyOn(globalThis, "setTimeout");

    render(<HeroEyeFallback ariaLabel="Reduced motion eye" reducedMotion={true} />);

    const trigger = screen.getByRole("button", { name: "Reduced motion eye" });
    expect(trigger).toHaveAttribute("data-reduced-motion", "true");
    expect(setIntervalSpy).not.toHaveBeenCalled();
    expect(setTimeoutSpy).not.toHaveBeenCalled();
  });
});

describe("EyeSceneCanvas", () => {
  it("falls back cleanly to HeroEyeFallback when WebGL is unavailable in jsdom", () => {
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    render(<EyeSceneCanvas ariaLabel="EyeKoa hero eye" />);

    const trigger = screen.getByRole("button", { name: "EyeKoa hero eye" });
    expect(trigger).toBeInTheDocument();
    expect(trigger.querySelector("svg")).not.toBeNull();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });
});
