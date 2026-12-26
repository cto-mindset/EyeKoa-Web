// Unit tests for 3-tier optical eye routing (hardware WebGL, software/non-GPU Canvas 2D, SVG).
import "@testing-library/jest-dom/vitest";
import { afterEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { detectWebGLSupport, detectWebGLTier } from "@/components/three/eyeCapabilities";
import { HeroEyeFallback } from "@/components/three/HeroEyeFallback";
import { EyeSceneCanvas } from "@/components/three/EyeSceneCanvas";

vi.mock("@/components/three/EyeSceneInner", () => ({
  default: (props: { reducedMotion?: boolean }) => (
    <div
      data-testid="mock-eye-scene-inner"
      data-reduced-motion={props.reducedMotion ? "true" : "false"}
    />
  ),
}));

vi.mock("@/components/three/HeroEyeCanvas2D", () => ({
  default: (props: { reducedMotion?: boolean }) => (
    <canvas
      data-testid="mock-eye-canvas2d"
      data-reduced-motion={props.reducedMotion ? "true" : "false"}
    />
  ),
}));

const originalMatchMedia = window.matchMedia;

function mockCanvasContexts(handlers: {
  webgl?: unknown;
  canvas2d?: boolean;
}) {
  return vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(((id: string) => {
    if (id === "2d") return handlers.canvas2d ? ({} as CanvasRenderingContext2D) : null;
    if (id === "webgl2" || id === "webgl" || id === "experimental-webgl") {
      return (handlers.webgl ?? null) as unknown as WebGL2RenderingContext;
    }
    return null;
  }) as typeof HTMLCanvasElement.prototype.getContext);
}

function makeFakeGl(rendererName: string, lost = false) {
  const loseContext = vi.fn();
  const gl = {
    RENDERER: 0x1f01,
    isContextLost: () => lost,
    getExtension: (name: string) =>
      name === "WEBGL_debug_renderer_info"
        ? { UNMASKED_RENDERER_WEBGL: 0x9246 }
        : name === "WEBGL_lose_context"
          ? { loseContext }
          : null,
    getParameter: (param: number) =>
      param === 0x9246 || param === 0x1f01 ? rendererName : "",
  };
  return { gl, loseContext };
}

afterEach(() => {
  cleanup();
  window.matchMedia = originalMatchMedia;
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe("detectWebGLTier & detectWebGLSupport", () => {
  it("detects hardware GPU without calling loseContext()", () => {
    const { gl, loseContext } = makeFakeGl("NVIDIA GeForce RTX 4070");
    mockCanvasContexts({ webgl: gl });

    expect(detectWebGLTier()).toBe("hardware");
    expect(detectWebGLSupport()).toBe(true);
    expect(loseContext).not.toHaveBeenCalled();
  });

  it("classifies SwiftShader and software renderers as software tier", () => {
    const { gl } = makeFakeGl("ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)))");
    mockCanvasContexts({ webgl: gl });

    expect(detectWebGLTier()).toBe("software");
    expect(detectWebGLSupport()).toBe(true);
  });

  it("returns unavailable when context is missing or already lost", () => {
    const { gl } = makeFakeGl("NVIDIA GeForce RTX 4070", true);
    mockCanvasContexts({ webgl: gl });
    expect(detectWebGLTier()).toBe("unavailable");
    expect(detectWebGLSupport()).toBe(false);

    mockCanvasContexts({ webgl: null });
    expect(detectWebGLTier()).toBe("unavailable");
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

describe("EyeSceneCanvas 3-tier routing", () => {
  it("falls back to HeroEyeFallback when neither WebGL nor Canvas 2D is available", async () => {
    vi.useFakeTimers();
    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    mockCanvasContexts({ webgl: null, canvas2d: false });

    const { container } = render(<EyeSceneCanvas ariaLabel="EyeKoa hero eye" />);
    await act(async () => { vi.advanceTimersByTime(32); });

    const stage = container.querySelector('[data-eye-renderer="svg-fallback"]');
    expect(stage).not.toBeNull();
    expect(stage).toHaveAttribute("data-eye-fallback-reason", "webgl-unavailable");
    expect(screen.getByRole("button", { name: "EyeKoa hero eye" })).toBeInTheDocument();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  it("upgrades to 60fps Canvas 2D when WebGL is disabled (Hardware Acceleration OFF)", async () => {
    vi.useFakeTimers();
    mockCanvasContexts({ webgl: null, canvas2d: true });

    const { container } = render(<EyeSceneCanvas ariaLabel="EyeKoa canvas2d eye" />);
    await act(async () => { vi.advanceTimersByTime(32); });

    const stage = container.querySelector('[data-eye-renderer="canvas2d"]');
    expect(stage).not.toBeNull();
    expect(stage).toHaveAttribute("data-eye-fallback-reason", "webgl-unavailable");
  });

  it("upgrades to 60fps Canvas 2D when WebGL reports software SwiftShader renderer", async () => {
    vi.useFakeTimers();
    const { gl } = makeFakeGl("Google SwiftShader");
    mockCanvasContexts({ webgl: gl, canvas2d: true });

    const { container } = render(<EyeSceneCanvas ariaLabel="EyeKoa software eye" />);
    await act(async () => { vi.advanceTimersByTime(32); });

    const stage = container.querySelector('[data-eye-renderer="canvas2d"]');
    expect(stage).not.toBeNull();
    expect(stage).toHaveAttribute("data-eye-fallback-reason", "software-webgl");
  });

  it("mounts calm WebGL stage without auto-blink timers on hardware GPU with reduced motion", async () => {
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
    const { gl, loseContext } = makeFakeGl("NVIDIA GeForce RTX 4070");
    mockCanvasContexts({ webgl: gl, canvas2d: true });

    const { container } = render(<EyeSceneCanvas ariaLabel="Reduced motion hero eye" />);
    await act(async () => { vi.advanceTimersByTime(32); });

    const stage = container.querySelector('[data-eye-renderer="webgl"]');
    expect(stage).not.toBeNull();
    expect(stage).toHaveAttribute("data-eye-fallback-reason", "ready");
    expect(stage).toHaveAttribute("data-reduced-motion", "true");
    expect(setIntervalSpy).not.toHaveBeenCalled();
    expect(loseContext).not.toHaveBeenCalled();
  });
});
