// 60 FPS CPU-safe procedural Canvas 2D optical eye for non-GPU and software-WebGL browsers.
"use client";

import { useEffect, useRef, type RefObject } from "react";
import {
  atmosphereModeToMix,
  BLINK_REOPEN_END_MS,
  computeBlinkAmount,
  computeRipplePhase,
  RIPPLE_END_MS,
  type EyeAtmosphereMode,
} from "./blinkMath";
import { createSporeMotes, drawOpticalEyeFrame2D } from "./canvas2dPainter";
import { bakeOpticalIrisCanvas } from "./irisCanvasTexture";

export interface HeroEyeCanvas2DProps {
  mode: EyeAtmosphereMode;
  isBlinking: boolean;
  isVisible: boolean;
  reducedMotion: boolean;
  pointerRef: RefObject<{ x: number; y: number }>;
  onBlinkComplete: () => void;
  onWaveChange?: (intensity: number) => void;
  onReady?: () => void;
}

const SPORE_MOTES = createSporeMotes(24);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const targetPupil = (mode: EyeAtmosphereMode) => (mode === "strain" ? 0.215 : mode === "reset" ? 0.275 : 0.255);

export default function HeroEyeCanvas2D({
  mode,
  isBlinking,
  isVisible,
  reducedMotion,
  pointerRef,
  onBlinkComplete,
  onWaveChange,
  onReady,
}: HeroEyeCanvas2DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const irisRef = useRef<HTMLCanvasElement | null>(null);
  const koaImgRef = useRef<HTMLImageElement | null>(null);
  const stateRef = useRef({ mode, isBlinking, reducedMotion, onBlinkComplete, onWaveChange, onReady });

  useEffect(() => {
    stateRef.current = { mode, isBlinking, reducedMotion, onBlinkComplete, onWaveChange, onReady };
  }, [mode, isBlinking, reducedMotion, onBlinkComplete, onWaveChange, onReady]);

  useEffect(() => {
    irisRef.current = bakeOpticalIrisCanvas(320);
    const img = new window.Image();
    img.src = "/brand/koa-silhouette.svg";
    img.onload = () => { koaImgRef.current = img; };
    return () => { koaImgRef.current = null; };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number | null = null;
    let lastTime = performance.now();
    let elapsedSec = 0;
    let blinkActive = false;
    let blinkMs = 0;
    let waveActive = false;
    let waveMs = 0;
    let lastWave = 0;
    let prevBlinking = stateRef.current.isBlinking;
    let smoothMix = atmosphereModeToMix(stateRef.current.mode);
    let smoothPupil = targetPupil(stateRef.current.mode);
    let smoothX = 0;
    let smoothY = 0;
    let notifiedReady = false;
    let cssW = 480;
    let cssH = 320;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      cssW = rect.width;
      cssH = rect.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssW * dpr);
      canvas.height = Math.round(cssH * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    ro?.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });

    const drawFrame = (now: number) => {
      const s = stateRef.current;
      const rawDt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      if (!s.reducedMotion) elapsedSec += rawDt;

      if (s.isBlinking && !prevBlinking) {
        blinkActive = true;
        blinkMs = 0;
        waveActive = !s.reducedMotion;
        waveMs = 0;
      }
      prevBlinking = s.isBlinking;

      let blink = 0;
      if (blinkActive) {
        blinkMs += rawDt * 1000;
        blink = computeBlinkAmount(blinkMs);
        if (blinkMs >= BLINK_REOPEN_END_MS) {
          blinkActive = false;
          blink = 0;
          s.onBlinkComplete();
        }
      }

      let ripple = 0;
      if (!s.reducedMotion && waveActive) {
        waveMs += rawDt * 1000;
        ripple = computeRipplePhase(waveMs);
        if (waveMs >= RIPPLE_END_MS) {
          waveActive = false;
          ripple = 0;
        }
      }

      const waveIntensity = ripple > 0 ? Math.sin(ripple * Math.PI) : 0;
      if (s.onWaveChange && (Math.abs(waveIntensity - lastWave) > 0.015 || (waveIntensity === 0 && lastWave !== 0))) {
        lastWave = waveIntensity;
        s.onWaveChange(waveIntensity);
      }

      const k = 1 - Math.exp(-rawDt * 5.2);
      smoothMix = lerp(smoothMix, atmosphereModeToMix(s.mode), k * 0.7);
      smoothPupil = lerp(smoothPupil, targetPupil(s.mode), k);
      smoothX = s.reducedMotion ? 0 : lerp(smoothX, pointerRef.current.x, k * 1.4);
      smoothY = s.reducedMotion ? 0 : lerp(smoothY, pointerRef.current.y, k * 1.4);

      drawOpticalEyeFrame2D({
        ctx,
        cssW,
        cssH,
        elapsedSec,
        blink,
        ripple,
        waveIntensity,
        smoothMix,
        smoothPupil,
        smoothX,
        smoothY,
        reducedMotion: s.reducedMotion,
        irisCanvas: irisRef.current,
        koaImg: koaImgRef.current,
        spores: SPORE_MOTES,
      });

      if (!notifiedReady) {
        notifiedReady = true;
        s.onReady?.();
      }
      if (isVisible) rafId = window.requestAnimationFrame(drawFrame);
    };

    if (isVisible) {
      rafId = window.requestAnimationFrame(drawFrame);
    } else {
      drawFrame(performance.now());
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [isVisible, pointerRef]);

  return <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />;
}
