// Browser capability probes and external store subscriptions for WebGL, reduced motion, and page visibility.

const WEBGL_CONTEXT_NAMES = ["webgl2", "webgl", "experimental-webgl"] as const;
const WEBGL_PROBE_OPTIONS: WebGLContextAttributes = {
  failIfMajorPerformanceCaveat: false,
  powerPreference: "default",
};

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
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
        return true;
      }
    }
    return false;
  } catch (error) {
    console.warn("WebGL capability probe failed; using SVG fallback:", error);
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
