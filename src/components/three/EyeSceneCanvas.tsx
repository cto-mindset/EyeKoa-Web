// Public eye stage with 3-tier fallback: Hardware WebGL -> 60fps Canvas 2D -> accessible SVG.
"use client";

import dynamic from "next/dynamic";
import {
  Component, useCallback, useEffect, useRef, useState, useSyncExternalStore,
  type ErrorInfo, type KeyboardEvent, type PointerEvent, type ReactNode, type TouchEvent,
} from "react";
import { cn } from "@/lib/cn";
import { useEyeBlinkStore, type BlinkTriggerSource } from "@/store/useEyeBlinkStore";
import { AUTO_BLINK_INTERVAL_MS, normalizePointerNdc } from "./blinkMath";
import {
  detectCanvas2DSupport, detectWebGLTier, getPageVisibilitySnapshot, getReducedMotionSnapshot,
  subscribePageVisibility, subscribeReducedMotion, type WebGLTier,
} from "./eyeCapabilities";
import { HeroEyeFallback } from "./HeroEyeFallback";

const CONTEXT_RECOVERY_TIMEOUT_MS = 4000;
const EyeSceneInner = dynamic(() => import("./EyeSceneInner"), { ssr: false, loading: () => null });
const HeroEyeCanvas2D = dynamic(() => import("./HeroEyeCanvas2D"), { ssr: false, loading: () => null });

export interface EyeSceneCanvasProps {
  className?: string;
  ariaLabel?: string;
  onBlink?: () => void;
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; onError?: () => void; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.warn("EyeSceneCanvas switched renderer after WebGL error:", error, info.componentStack);
    this.props.onError?.();
  }
  render(): ReactNode { return this.state.hasError ? this.props.fallback : this.props.children; }
}

export function EyeSceneCanvas({
  className,
  ariaLabel = "Interactive optical eye — activate to blink",
  onBlink,
}: EyeSceneCanvasProps) {
  const mode = useEyeBlinkStore((state) => state.mode);
  const isBlinking = useEyeBlinkStore((state) => state.isBlinking);
  const autoBlinkEnabled = useEyeBlinkStore((state) => state.autoBlinkEnabled);
  const triggerBlink = useEyeBlinkStore((state) => state.triggerBlink);
  const completeBlink = useEyeBlinkStore((state) => state.completeBlink);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const fallbackBlinkTimerRef = useRef<number | null>(null);
  const contextRecoveryTimerRef = useRef<number | null>(null);

  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, getReducedMotionSnapshot, () => false);
  const pageVisible = useSyncExternalStore(subscribePageVisibility, getPageVisibilitySnapshot, () => true);

  const [webglTier, setWebglTier] = useState<"unknown" | WebGLTier>("unknown");
  const [canvas2dSupported, setCanvas2dSupported] = useState(false);
  const [contextLostPermanent, setContextLostPermanent] = useState(false);
  const [renderError, setRenderError] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [lowPower, setLowPower] = useState(false);

  const clearRecoveryTimer = useCallback(() => {
    if (contextRecoveryTimerRef.current !== null) {
      window.clearTimeout(contextRecoveryTimerRef.current);
      contextRecoveryTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const tier = detectWebGLTier();
    const has2d = detectCanvas2DSupport();
    const width = window.innerWidth || 1280;
    const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 8 : 8;
    const frameId = window.requestAnimationFrame(() => {
      setViewportWidth(width);
      setLowPower(cores <= 4);
      setCanvas2dSupported(has2d);
      setWebglTier(tier);
    });
    const handleResize = () => setViewportWidth(window.innerWidth || 1280);
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => { if (entries[0]) setIsVisible(entries[0].isIntersecting); },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const canUseWebGL = webglTier === "hardware" && !contextLostPermanent && !renderError;
  const rendererTier = canUseWebGL
    ? "webgl"
    : webglTier !== "unknown" && canvas2dSupported
      ? "canvas2d"
      : "svg-fallback";
  const isAnimatedCanvas = rendererTier === "webgl" || rendererTier === "canvas2d";
  const fallbackReason = renderError
    ? "render-error"
    : contextLostPermanent
      ? "context-lost"
      : webglTier === "software"
        ? "software-webgl"
        : webglTier === "unavailable"
          ? "webgl-unavailable"
          : webglTier === "unknown" ? "probing" : "ready";

  useEffect(() => {
    if (isAnimatedCanvas && fallbackBlinkTimerRef.current !== null) {
      window.clearTimeout(fallbackBlinkTimerRef.current);
      fallbackBlinkTimerRef.current = null;
    }
  }, [isAnimatedCanvas]);

  const fireBlink = useCallback(
    (source: BlinkTriggerSource) => {
      if (useEyeBlinkStore.getState().isBlinking) return;
      triggerBlink(source);
      onBlink?.();
      if (!isAnimatedCanvas && !reducedMotion) {
        if (fallbackBlinkTimerRef.current !== null) window.clearTimeout(fallbackBlinkTimerRef.current);
        fallbackBlinkTimerRef.current = window.setTimeout(() => {
          fallbackBlinkTimerRef.current = null;
          completeBlink();
        }, 310);
      } else if (!isAnimatedCanvas && reducedMotion) {
        completeBlink();
      }
    },
    [completeBlink, isAnimatedCanvas, onBlink, reducedMotion, triggerBlink],
  );

  useEffect(() => {
    return () => {
      clearRecoveryTimer();
      if (fallbackBlinkTimerRef.current !== null) window.clearTimeout(fallbackBlinkTimerRef.current);
      if (typeof document !== "undefined") document.documentElement.style.setProperty("--ek-blink-wave", "0");
    };
  }, [clearRecoveryTimer]);

  // Auto-blink stays active for both WebGL and Canvas 2D unless reduced-motion or tab hidden.
  useEffect(() => {
    if (!isAnimatedCanvas || !autoBlinkEnabled || !isVisible || !pageVisible || reducedMotion) return;
    const timer = window.setInterval(() => fireBlink("auto"), AUTO_BLINK_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [autoBlinkEnabled, fireBlink, isAnimatedCanvas, isVisible, pageVisible, reducedMotion]);

  const handleWaveChange = useCallback((intensity: number) => {
    const formatted = intensity.toFixed(3);
    containerRef.current?.style.setProperty("--ek-blink-wave", formatted);
    if (typeof document !== "undefined") document.documentElement.style.setProperty("--ek-blink-wave", formatted);
  }, []);

  const updatePointer = useCallback((clientX: number, clientY: number) => {
    const node = containerRef.current;
    if (!node) return;
    const [ndcX, ndcY] = normalizePointerNdc(clientX, clientY, node.getBoundingClientRect());
    pointerRef.current.x = ndcX;
    pointerRef.current.y = ndcY;
  }, []);

  const handleContextLost = useCallback(() => {
    if (fallbackBlinkTimerRef.current !== null) {
      window.clearTimeout(fallbackBlinkTimerRef.current);
      fallbackBlinkTimerRef.current = null;
    }
    if (useEyeBlinkStore.getState().isBlinking) useEyeBlinkStore.setState({ isBlinking: false });
    setSceneReady(false);
    handleWaveChange(0);
    clearRecoveryTimer();
    contextRecoveryTimerRef.current = window.setTimeout(() => {
      contextRecoveryTimerRef.current = null;
      setContextLostPermanent(true);
    }, CONTEXT_RECOVERY_TIMEOUT_MS);
  }, [clearRecoveryTimer, handleWaveChange]);

  const handleContextRestored = useCallback(() => {
    clearRecoveryTimer();
    setContextLostPermanent(false);
    setSceneReady(true);
  }, [clearRecoveryTimer]);

  const handleRenderError = useCallback(() => {
    clearRecoveryTimer();
    setRenderError(true);
    setSceneReady(false);
    handleWaveChange(0);
  }, [clearRecoveryTimer, handleWaveChange]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      fireBlink("keyboard");
    }
  };

  const fallbackNode = (
    <HeroEyeFallback
      mode={mode}
      isBlinking={isBlinking}
      reducedMotion={reducedMotion}
      ariaLabel={ariaLabel}
      onBlink={() => fireBlink("pointer")}
    />
  );

  if (rendererTier === "svg-fallback") {
    return (
      <div
        ref={containerRef}
        className={cn("relative h-full w-full overflow-hidden", className)}
        data-eye-renderer="svg-fallback"
        data-eye-fallback-reason={fallbackReason}
        data-reduced-motion={reducedMotion ? "true" : "false"}
      >
        {fallbackNode}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      role="button"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-pressed={isBlinking}
      data-eye-renderer={rendererTier}
      data-eye-fallback-reason={fallbackReason}
      data-reduced-motion={reducedMotion ? "true" : "false"}
      data-eye-mode={mode}
      onClick={() => fireBlink("pointer")}
      onKeyDown={handleKeyDown}
      onPointerMove={(e: PointerEvent<HTMLDivElement>) => updatePointer(e.clientX, e.clientY)}
      onTouchStart={(e: TouchEvent<HTMLDivElement>) => { if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY); }}
      onTouchMove={(e: TouchEvent<HTMLDivElement>) => { if (e.touches[0]) updatePointer(e.touches[0].clientX, e.touches[0].clientY); }}
      onPointerLeave={() => { pointerRef.current.x = 0; pointerRef.current.y = 0; }}
      className={cn(
        "relative h-full w-full cursor-pointer select-none overflow-hidden outline-none",
        "focus-visible:ring-2 focus-visible:ring-[#9ef0c8]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1410]",
        className,
      )}
    >
      <div
        className={cn("pointer-events-none absolute inset-0 transition-opacity duration-500", sceneReady ? "opacity-0" : "opacity-100")}
        aria-hidden="true"
      >
        <HeroEyeFallback mode={mode} isBlinking={isBlinking} reducedMotion={reducedMotion} decorative />
      </div>

      {rendererTier === "webgl" ? (
        <SceneErrorBoundary fallback={fallbackNode} onError={handleRenderError}>
          <EyeSceneInner
            mode={mode}
            isBlinking={isBlinking}
            isVisible={isVisible && pageVisible}
            reducedMotion={reducedMotion}
            viewportWidth={viewportWidth}
            lowPower={lowPower}
            pointerRef={pointerRef}
            onBlinkComplete={completeBlink}
            onWaveChange={handleWaveChange}
            onContextLost={handleContextLost}
            onContextRestored={handleContextRestored}
            onReady={() => setSceneReady(true)}
          />
        </SceneErrorBoundary>
      ) : (
        <HeroEyeCanvas2D
          mode={mode}
          isBlinking={isBlinking}
          isVisible={isVisible && pageVisible}
          reducedMotion={reducedMotion}
          pointerRef={pointerRef}
          onBlinkComplete={completeBlink}
          onWaveChange={handleWaveChange}
          onReady={() => setSceneReady(true)}
        />
      )}
    </div>
  );
}
