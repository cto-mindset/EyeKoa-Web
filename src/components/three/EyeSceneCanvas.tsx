// Public client eye stage wrapper with SSR fallback, WebGL probe, context-loss guard, and touch/mouse tracking.
"use client";

import dynamic from "next/dynamic";
import {
  Component,
  useCallback,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ErrorInfo,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  type TouchEvent,
} from "react";
import { cn } from "@/lib/cn";
import { useEyeBlinkStore, type BlinkTriggerSource } from "@/store/useEyeBlinkStore";
import { AUTO_BLINK_INTERVAL_MS, normalizePointerNdc } from "./blinkMath";
import {
  detectWebGLSupport,
  getPageVisibilitySnapshot,
  getReducedMotionSnapshot,
  subscribePageVisibility,
  subscribeReducedMotion,
} from "./eyeCapabilities";
import { HeroEyeFallback } from "./HeroEyeFallback";

const EyeSceneInner = dynamic(() => import("./EyeSceneInner"), {
  ssr: false,
  loading: () => null,
});

export interface EyeSceneCanvasProps {
  className?: string;
  ariaLabel?: string;
  onBlink?: () => void;
}

interface BoundaryProps {
  fallback: ReactNode;
  onError?: () => void;
  children: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class SceneErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.warn("EyeSceneCanvas switched to SVG fallback after WebGL error:", error, info.componentStack);
    this.props.onError?.();
  }

  render(): ReactNode {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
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
  const pointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const fallbackBlinkTimerRef = useRef<number | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const pageVisible = useSyncExternalStore(
    subscribePageVisibility,
    getPageVisibilitySnapshot,
    () => true,
  );

  const [webglStatus, setWebglStatus] = useState<"unknown" | "available" | "unavailable">("unknown");
  const [contextLost, setContextLost] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [viewportWidth, setViewportWidth] = useState(1280);
  const [lowPower, setLowPower] = useState(false);

  // Probe WebGL and device budget strictly on the client after hydration.
  useEffect(() => {
    const supported = detectWebGLSupport();
    const width = window.innerWidth || 1280;
    const cores = typeof navigator !== "undefined" ? navigator.hardwareConcurrency || 8 : 8;

    const frameId = window.requestAnimationFrame(() => {
      setViewportWidth(width);
      setLowPower(cores <= 4);
      setWebglStatus(supported ? "available" : "unavailable");
    });

    const handleResize = () => {
      setViewportWidth(window.innerWidth || 1280);
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // Pause WebGL frameloop when scrolled offscreen to save mobile GPU/battery.
  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsVisible(entries[0].isIntersecting);
      },
      { threshold: 0.08 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const canRender3D = webglStatus === "available" && !contextLost && !reducedMotion;

  // Cancel any pending SVG fallback timer whenever the WebGL scene becomes active.
  useEffect(() => {
    if (canRender3D && fallbackBlinkTimerRef.current !== null) {
      window.clearTimeout(fallbackBlinkTimerRef.current);
      fallbackBlinkTimerRef.current = null;
    }
  }, [canRender3D]);

  const fireBlink = useCallback(
    (source: BlinkTriggerSource) => {
      if (useEyeBlinkStore.getState().isBlinking) return;
      triggerBlink(source);
      onBlink?.();
      if (!canRender3D && !reducedMotion) {
        if (fallbackBlinkTimerRef.current !== null) window.clearTimeout(fallbackBlinkTimerRef.current);
        fallbackBlinkTimerRef.current = window.setTimeout(() => {
          fallbackBlinkTimerRef.current = null;
          completeBlink();
        }, 310);
      } else if (!canRender3D && reducedMotion) {
        completeBlink();
      }
    },
    [canRender3D, completeBlink, onBlink, reducedMotion, triggerBlink],
  );

  // Clean up any pending fallback blink timer and wave CSS var on unmount.
  useEffect(() => {
    return () => {
      if (fallbackBlinkTimerRef.current !== null) window.clearTimeout(fallbackBlinkTimerRef.current);
      if (typeof document !== "undefined") document.documentElement.style.setProperty("--ek-blink-wave", "0");
    };
  }, []);

  // Calm automatic blink cadence (~4.8s) only when active, visible, and motion is allowed.
  useEffect(() => {
    if (!canRender3D || !autoBlinkEnabled || !isVisible || !pageVisible || reducedMotion) return;
    const timer = window.setInterval(() => fireBlink("auto"), AUTO_BLINK_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [autoBlinkEnabled, canRender3D, fireBlink, isVisible, pageVisible, reducedMotion]);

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

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => updatePointer(event.clientX, event.clientY);
  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    if (event.touches[0]) updatePointer(event.touches[0].clientX, event.touches[0].clientY);
  };
  const handleContextLost = useCallback(() => {
    if (fallbackBlinkTimerRef.current !== null) {
      window.clearTimeout(fallbackBlinkTimerRef.current);
      fallbackBlinkTimerRef.current = null;
    }
    if (useEyeBlinkStore.getState().isBlinking) {
      useEyeBlinkStore.setState({ isBlinking: false });
    }
    setContextLost(true);
    setSceneReady(false);
    handleWaveChange(0);
  }, [handleWaveChange]);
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

  if (!canRender3D) {
    return (
      <div
        ref={containerRef}
        className={cn("relative h-full w-full overflow-hidden", className)}
        data-eye-renderer="svg-fallback"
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
      data-eye-renderer="webgl"
      data-eye-mode={mode}
      onClick={() => fireBlink("pointer")}
      onKeyDown={handleKeyDown}
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchMove}
      onTouchMove={handleTouchMove}
      onPointerLeave={() => {
        pointerRef.current.x = 0;
        pointerRef.current.y = 0;
      }}
      className={cn(
        "relative h-full w-full cursor-pointer select-none overflow-hidden outline-none",
        "focus-visible:ring-2 focus-visible:ring-[#9ef0c8]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1410]",
        className,
      )}
    >
      {/* Keep crisp SVG fallback visible until the WebGL frame finishes mounting (zero flash / CLS) */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 transition-opacity duration-500",
          sceneReady ? "opacity-0" : "opacity-100",
        )}
        aria-hidden="true"
      >
        <HeroEyeFallback
          mode={mode}
          isBlinking={isBlinking}
          reducedMotion={reducedMotion}
          decorative
        />
      </div>

      <SceneErrorBoundary fallback={fallbackNode} onError={handleContextLost}>
        <EyeSceneInner
          mode={mode}
          isBlinking={isBlinking}
          isVisible={isVisible && pageVisible}
          viewportWidth={viewportWidth}
          lowPower={lowPower}
          pointerRef={pointerRef}
          onBlinkComplete={completeBlink}
          onWaveChange={handleWaveChange}
          onContextLost={handleContextLost}
          onReady={() => setSceneReady(true)}
        />
      </SceneErrorBoundary>
    </div>
  );
}
