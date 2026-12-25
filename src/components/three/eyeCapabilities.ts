// Browser capability probes and external store subscriptions for WebGL, reduced motion, and page visibility.

export function detectWebGLSupport(): boolean {
  if (typeof window === "undefined" || typeof document === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    if (!gl) return false;
    const loseExt = gl.getExtension?.("WEBGL_lose_context");
    loseExt?.loseContext?.();
    return true;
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
