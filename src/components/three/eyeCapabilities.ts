// Browser capability probes for hardware/software WebGL, Canvas 2D, reduced motion, and visibility.

export type WebGLTier = "hardware" | "software" | "unavailable";

const WEBGL_CONTEXT_NAMES = ["webgl2", "webgl", "experimental-webgl"] as const;
const WEBGL_PROBE_OPTIONS: WebGLContextAttributes = {
  failIfMajorPerformanceCaveat: false,
  powerPreference: "default",
};
const SOFTWARE_RENDERER_RE =
  /swiftshader|llvmpipe|softpipe|software|basic render driver|microsoft basic|\bwarp\b/i;

function readRendererString(gl: WebGLRenderingContext | WebGL2RenderingContext): string {
  try {
    const debugInfo = gl.getExtension?.("WEBGL_debug_renderer_info") as
      | { UNMASKED_RENDERER_WEBGL: number }
      | null;
    if (debugInfo && typeof debugInfo.UNMASKED_RENDERER_WEBGL === "number") {
      const unmasked = gl.getParameter?.(debugInfo.UNMASKED_RENDERER_WEBGL);
      if (typeof unmasked === "string" && unmasked.trim().length > 0) return unmasked;
    }
    const fallback = gl.getParameter?.(gl.RENDERER);
    return typeof fallback === "string" ? fallback : "";
  } catch {
    return "";
  }
}

export function detectWebGLTier(): WebGLTier {
  if (typeof window === "undefined" || typeof document === "undefined") return "unavailable";
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    for (const contextName of WEBGL_CONTEXT_NAMES) {
      const gl = canvas.getContext(contextName, WEBGL_PROBE_OPTIONS) as
        | WebGLRenderingContext
        | WebGL2RenderingContext
        | null;
      if (gl && (typeof gl.isContextLost !== "function" || !gl.isContextLost())) {
        const renderer = readRendererString(gl);
        return SOFTWARE_RENDERER_RE.test(renderer) ? "software" : "hardware";
      }
    }
    return "unavailable";
  } catch (error) {
    console.warn("WebGL capability probe failed; using fallback renderer:", error);
    return "unavailable";
  }
}

export function detectWebGLSupport(): boolean {
  return detectWebGLTier() !== "unavailable";
}

export function detectCanvas2DSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    return Boolean(canvas.getContext("2d"));
  } catch {
    return false;
  }
}

export function subscribeReducedMotion(onChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return () => {};
  }
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener?.("change", onChange);
  return () => media.removeEventListener?.("change", onChange);
}

export function getReducedMotionSnapshot(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function subscribePageVisibility(onChange: () => void): () => void {
  if (typeof document === "undefined") return () => {};
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

export function getPageVisibilitySnapshot(): boolean {
  if (typeof document === "undefined") return true;
  return document.visibilityState === "visible";
}
