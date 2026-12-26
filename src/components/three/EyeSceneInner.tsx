// Internal client-only R3F v9 Canvas scene hosting the optical iris, eyelid rig, and spores.
"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import {
  BLINK_REOPEN_END_MS,
  computeBlinkAmount,
  computeRipplePhase,
  RIPPLE_END_MS,
  type EyeAtmosphereMode,
} from "./blinkMath";
import { OpticalIrisMesh, type EyeFrameState } from "./OpticalIrisMesh";
import { EyelidRig } from "./EyelidRig";
import { EucalyptusSpores } from "./EucalyptusSpores";

interface EyeSceneInnerProps {
  mode: EyeAtmosphereMode;
  isBlinking: boolean;
  isVisible: boolean;
  reducedMotion: boolean;
  viewportWidth: number;
  lowPower: boolean;
  pointerRef: RefObject<{ x: number; y: number }>;
  onBlinkComplete: () => void;
  onWaveChange?: (intensity: number) => void;
  onContextLost: () => void;
  onContextRestored: () => void;
  onReady?: () => void;
}

interface EyeRigControllerProps {
  mode: EyeAtmosphereMode;
  isBlinking: boolean;
  reducedMotion: boolean;
  viewportWidth: number;
  lowPower: boolean;
  pointerRef: RefObject<{ x: number; y: number }>;
  onBlinkComplete: () => void;
  onWaveChange?: (intensity: number) => void;
}

function createResilientRenderer(defaults: { canvas: EventTarget }): THREE.WebGLRenderer {
  const baseParams: THREE.WebGLRendererParameters = {
    canvas: defaults.canvas as HTMLCanvasElement,
    alpha: true,
    powerPreference: "default",
    failIfMajorPerformanceCaveat: false,
    stencil: false,
  };
  try {
    return new THREE.WebGLRenderer({ ...baseParams, antialias: true });
  } catch (error) {
    console.warn("WebGL antialias init failed; retrying without MSAA:", error);
    return new THREE.WebGLRenderer({ ...baseParams, antialias: false });
  }
}

function EyeRigController({
  mode,
  isBlinking,
  reducedMotion,
  viewportWidth,
  lowPower,
  pointerRef,
  onBlinkComplete,
  onWaveChange,
}: EyeRigControllerProps) {
  const frameStateRef = useRef<EyeFrameState>({
    blinkAmount: 0,
    ripplePhase: 0,
    pointerX: 0,
    pointerY: 0,
  });
  const blinkActiveRef = useRef(false);
  const blinkElapsedRef = useRef(0);
  const waveActiveRef = useRef(false);
  const waveElapsedRef = useRef(0);
  const lastReportedWaveRef = useRef(0);
  const prevIsBlinkingRef = useRef(false);

  useFrame((_, rawDelta) => {
    const deltaMs = Math.min(rawDelta, 0.05) * 1000;

    if (isBlinking && !prevIsBlinkingRef.current) {
      blinkActiveRef.current = true;
      blinkElapsedRef.current = 0;
      waveActiveRef.current = !reducedMotion;
      waveElapsedRef.current = 0;
    }
    prevIsBlinkingRef.current = isBlinking;

    let blinkAmount = 0;
    if (blinkActiveRef.current) {
      blinkElapsedRef.current += deltaMs;
      blinkAmount = computeBlinkAmount(blinkElapsedRef.current);
      if (blinkElapsedRef.current >= BLINK_REOPEN_END_MS) {
        blinkActiveRef.current = false;
        blinkAmount = 0;
        onBlinkComplete();
      }
    }

    let ripplePhase = 0;
    if (!reducedMotion && waveActiveRef.current) {
      waveElapsedRef.current += deltaMs;
      ripplePhase = computeRipplePhase(waveElapsedRef.current);
      if (waveElapsedRef.current >= RIPPLE_END_MS) {
        waveActiveRef.current = false;
        ripplePhase = 0;
      }
    }

    const waveIntensity = ripplePhase > 0 ? Math.sin(ripplePhase * Math.PI) : 0;
    if (
      onWaveChange &&
      (Math.abs(waveIntensity - lastReportedWaveRef.current) > 0.015 ||
        (waveIntensity === 0 && lastReportedWaveRef.current !== 0))
    ) {
      lastReportedWaveRef.current = waveIntensity;
      onWaveChange(waveIntensity);
    }

    frameStateRef.current.blinkAmount = blinkAmount;
    frameStateRef.current.ripplePhase = ripplePhase;
    frameStateRef.current.pointerX = reducedMotion ? 0 : pointerRef.current.x;
    frameStateRef.current.pointerY = reducedMotion ? 0 : pointerRef.current.y;
  });

  return (
    <group>
      <ambientLight intensity={0.42} color="#74b293" />
      <directionalLight position={[-2.4, 2.2, 3.2]} intensity={1.15} color="#def2e7" />
      <pointLight position={[2.1, -1.6, 2.4]} intensity={0.65} color="#3fa67c" distance={8} />
      <OpticalIrisMesh mode={mode} reducedMotion={reducedMotion} frameStateRef={frameStateRef} />
      {!reducedMotion ? (
        <EucalyptusSpores
          viewportWidth={viewportWidth}
          lowPower={lowPower}
          frameStateRef={frameStateRef}
        />
      ) : null}
      <EyelidRig frameStateRef={frameStateRef} />
    </group>
  );
}

export default function EyeSceneInner({
  mode,
  isBlinking,
  isVisible,
  reducedMotion,
  viewportWidth,
  lowPower,
  pointerRef,
  onBlinkComplete,
  onWaveChange,
  onContextLost,
  onContextRestored,
  onReady,
}: EyeSceneInnerProps) {
  const [canvasEl, setCanvasEl] = useState<HTMLCanvasElement | null>(null);
  const onContextLostRef = useRef(onContextLost);
  const onContextRestoredRef = useRef(onContextRestored);

  useEffect(() => {
    onContextLostRef.current = onContextLost;
    onContextRestoredRef.current = onContextRestored;
  }, [onContextLost, onContextRestored]);

  // Attach/detach symmetrically so React 19 StrictMode remounts recover transient context losses.
  useEffect(() => {
    if (!canvasEl) return;
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      onContextLostRef.current();
    };
    const handleContextRestored = () => onContextRestoredRef.current();
    canvasEl.addEventListener("webglcontextlost", handleContextLost, false);
    canvasEl.addEventListener("webglcontextrestored", handleContextRestored, false);
    return () => {
      canvasEl.removeEventListener("webglcontextlost", handleContextLost, false);
      canvasEl.removeEventListener("webglcontextrestored", handleContextRestored, false);
    };
  }, [canvasEl]);

  return (
    <Canvas
      dpr={[1, 2]}
      frameloop={isVisible ? "always" : "never"}
      camera={{ position: [0, 0, 3.65], fov: 36, near: 0.1, far: 25 }}
      gl={createResilientRenderer}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.06;
        setCanvasEl(gl.domElement);
        onReady?.();
      }}
      className="h-full w-full"
    >
      <EyeRigController
        mode={mode}
        isBlinking={isBlinking}
        reducedMotion={reducedMotion}
        viewportWidth={viewportWidth}
        lowPower={lowPower}
        pointerRef={pointerRef}
        onBlinkComplete={onBlinkComplete}
        onWaveChange={onWaveChange}
      />
    </Canvas>
  );
}
