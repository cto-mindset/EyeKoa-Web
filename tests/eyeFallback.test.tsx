// Component tests for HeroEyeFallback, resilient WebGL probe, and calm reduced-motion 3D mode.
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { detectWebGLSupport } from "@/components/three/eyeCapabilities";
import { HeroEyeFallback } from "@/components/three/HeroEyeFallback";
import { EyeSceneCanvas } from "@/components/three/EyeSceneCanvas";

vi.mock("@/components/three/EyeSceneInner", () => ({
  default: (props: { reducedMotion?: boolean; onReady?: () => void }) => (
    <div
      data-testid="mock-eye-scene-inner"
      data-reduced-motion={props.reducedMotion ? "true" : "false"}
    />
  ),
}));

const originalMatchMedia = window.matchMedia;

afterEach(() => {
  cleanup();
  window.matchMedia = originalMatchMedia;
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("detectWebGLSupport", () => {
  it("succeeds without calling WEBGL_lose_context.loseContext()", () => {
    const loseContext = vi.fn();
    const getExtension = vi.fn(() => ({ loseContext }));
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      getExtension,
      isContextLost: () => false,
    } as unknown as WebGL2RenderingContext);

    expect(detectWebGLSupport()).toBe(true);
    expect(loseContext).not.toHaveBeenCalled();
    expect(getExtension).not.toHaveBeenCalled();
  });

  it("returns false when WebGL context reports isContextLost() === true", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      isContextLost: () => true,
    } as unknown as WebGL2RenderingContext);

    expect(detectWebGLSupport()).toBe(false);
  });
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
  it("falls back cleanly to HeroEyeFallback with reason webgl-unavailable when WebGL is absent", async () => {
    vi.useFakeTimers();
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const { container } = render(<EyeSceneCanvas ariaLabel="EyeKoa hero eye" />);

    await act(async () => {
      vi.advanceTimersByTime(32);
    });

    const stage = container.querySelector('[data-eye-renderer="svg-fallback"]');
    expect(stage).not.toBeNull();
    expect(stage).toHaveAttribute("data-eye-fallback-reason", "webgl-unavailable");
    const trigger = screen.getByRole("button", { name: "EyeKoa hero eye" });
    expect(trigger).toBeInTheDocument();
    expect(trigger.querySelector("svg")).not.toBeNull();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  it("mounts calm 3D WebGL stage without auto-blink timers when prefers-reduced-motion is active", async () => {
    vi.useFakeTimers();
    const setIntervalSpy = vi.spyOn(globalThis, "setInterval");
    window.matchMedia = vi.fn().mockImplementation((query: string) => ({
      matches: query === "(prefers-reduced-motion: reduce)",
      media: query,
      onchange: null,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    const loseContext = vi.fn();
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
      isContextLost: () => false,
      getExtension: () => ({ loseContext }),
    } as unknown as WebGL2RenderingContext);

    const { container } = render(<EyeSceneCanvas ariaLabel="Reduced motion hero eye" />);

    await act(async () => {
      vi.advanceTimersByTime(32);
    });

    const stage = container.querySelector('[data-eye-renderer="webgl"]');
    expect(stage).not.toBeNull();
    expect(stage).toHaveAttribute("data-eye-fallback-reason", "ready");
    expect(stage).toHaveAttribute("data-reduced-motion", "true");
    expect(setIntervalSpy).not.toHaveBeenCalled();
    expect(loseContext).not.toHaveBeenCalled();
  });
});
