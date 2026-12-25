// Sculpted matte-obsidian parametric eyelids emerging seamlessly from #0a1410 with rim glints.
"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import type { EyeFrameState } from "./OpticalIrisMesh";

interface EyelidRigProps {
  frameStateRef: RefObject<EyeFrameState>;
}

const EYELID_VERTEX_SHADER = /* glsl */ `
varying vec2 vLocalPos;

void main() {
  vLocalPos = position.xy;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const EYELID_FRAGMENT_SHADER = /* glsl */ `
uniform float uBlinkProgress;
uniform float uRipplePhase;
uniform vec2 uPointer;

varying vec2 vLocalPos;

const vec3 COL_VOID    = vec3(0.0392, 0.0784, 0.0627); // #0a1410
const vec3 COL_OBSIDIAN = vec3(0.0235, 0.0471, 0.0373);
const vec3 COL_EMERALD = vec3(0.2471, 0.6510, 0.4863); // #3fa67c
const vec3 COL_SEAFOAM = vec3(0.6196, 0.9412, 0.7843); // #9ef0c8

void main() {
  vec2 p = vLocalPos;
  // Subtle natural vertical gaze follow so eyelids breathe softly with look direction.
  float gazeShift = uPointer.y * 0.055;
  float blink = clamp(uBlinkProgress, 0.0, 1.0);

  // Normalized almond horizontal aperture span (corners converge around |x| = 1.44).
  float nx = p.x / 1.44;
  float archBase = max(1.0 - nx * nx, 0.0);
  float insideArch = step(0.0001, archBase);
  float upperArch = pow(max(archBase, 0.0001), 0.72) * insideArch;
  float lowerArch = pow(max(archBase, 0.0001), 0.78) * insideArch;

  // Rested human almond contour; gaze shift tapers to zero at corners so lids stay pinned shut.
  float openUpperY = -0.02 + gazeShift * archBase + 0.84 * upperArch;
  float openLowerY = -0.02 + gazeShift * 0.5 * archBase - 0.69 * lowerArch;
  float closedSeamY = -0.055 - 0.05 * upperArch;

  float upperEdge = mix(openUpperY, closedSeamY, blink);
  float lowerEdge = mix(openLowerY, closedSeamY, blink);

  float upperDist = p.y - upperEdge;
  float lowerDist = lowerEdge - p.y;
  float lidDist = max(upperDist, lowerDist);

  // Feather matte-obsidian contact mask onto the sapphire cornea recess.
  float lidMask = smoothstep(-0.014, 0.016, lidDist);

  // Whisper-thin recessed ambient occlusion shadow right beneath the upper/lower lid arches.
  float insideAperture = step(0.001, archBase);
  float innerShadow = smoothstep(-0.24, 0.01, upperDist) * 0.36 * insideAperture;
  float lowerCrease = smoothstep(-0.15, 0.01, lowerDist) * 0.18 * insideAperture;
  float aoAlpha = clamp(innerShadow + lowerCrease, 0.0, 0.48) * (1.0 - lidMask);

  // Sculpted matte-obsidian bevel shading with gentle upward emerald bounce light.
  float edgeGlowZone = exp(-(lidDist * lidDist) / 0.012);
  vec3 lidBase = mix(COL_OBSIDIAN, COL_VOID, smoothstep(0.02, 0.58, lidDist));
  float satinUpper = smoothstep(0.01, 0.09, upperDist) * (1.0 - smoothstep(0.09, 0.28, upperDist));
  lidBase += mix(COL_EMERALD, COL_SEAFOAM, 0.3) * satinUpper * 0.09 * upperArch;

  // Whisper-thin seafoam caustic glint running cleanly along both lid edges during blink/ripple.
  float rimD = lidDist / 0.016;
  float rimLine = exp(-(rimD * rimD)) * (0.28 + 0.72 * archBase) * insideAperture;
  float waveBoost = sin(uRipplePhase * 3.14159265) * 0.48;
  float glintIntensity = 0.24 + blink * 0.46 + waveBoost;
  vec3 rimColor = mix(COL_EMERALD, COL_SEAFOAM, 0.65) * rimLine * glintIntensity;

  // Subtle horizontal seam shimmer when eyelids meet momentarily at blink hold.
  float seamMask = exp(-((p.y - closedSeamY) * (p.y - closedSeamY)) / 0.0007) * smoothstep(0.7, 1.0, blink) * archBase;
  rimColor += COL_SEAFOAM * seamMask * 0.42;

  vec3 surfaceColor = mix(COL_OBSIDIAN * 0.65, lidBase + mix(COL_EMERALD, COL_VOID, 0.85) * edgeGlowZone * 0.05, lidMask);
  vec3 color = surfaceColor + rimColor;
  float alpha = clamp(lidMask + aoAlpha, 0.0, 1.0);

  // Fade outer plane boundaries gently so eyelids emerge seamlessly from #0a1410.
  float outerBlend = (1.0 - smoothstep(1.65, 2.45, abs(p.x))) * (1.0 - smoothstep(1.25, 1.95, abs(p.y)));
  vec3 finalColor = mix(COL_VOID, color, outerBlend);

  gl_FragColor = vec4(finalColor, alpha);
}
`;

export function EyelidRig({ frameStateRef }: EyelidRigProps) {
  const resources = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(5.2, 4.0, 1, 1);
    const uniforms = {
      uBlinkProgress: { value: 0 },
      uRipplePhase: { value: 0 },
      uPointer: { value: new THREE.Vector2(0, 0) },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: EYELID_VERTEX_SHADER,
      fragmentShader: EYELID_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
    });
    return { geometry, material, uniforms };
  }, []);

  const meshRef = useRef<THREE.Mesh | null>(null);
  const smoothedPointerRef = useRef(new THREE.Vector2(0, 0));

  useEffect(() => {
    return () => {
      resources.geometry.dispose();
      resources.material.dispose();
    };
  }, [resources]);

  useFrame((_, rawDelta) => {
    const mat = meshRef.current?.material;
    if (!(mat instanceof THREE.ShaderMaterial)) return;
    const delta = Math.min(rawDelta, 0.05);
    const lerpFactor = 1 - Math.exp(-delta * 6.5);
    const frame = frameStateRef.current;

    smoothedPointerRef.current.x = THREE.MathUtils.lerp(
      smoothedPointerRef.current.x,
      frame.pointerX,
      lerpFactor,
    );
    smoothedPointerRef.current.y = THREE.MathUtils.lerp(
      smoothedPointerRef.current.y,
      frame.pointerY,
      lerpFactor,
    );

    mat.uniforms.uBlinkProgress.value = frame.blinkAmount;
    mat.uniforms.uRipplePhase.value = frame.ripplePhase;
    mat.uniforms.uPointer.value.copy(smoothedPointerRef.current);
  });

  return (
    <mesh
      ref={meshRef}
      geometry={resources.geometry}
      material={resources.material}
      position={[0, 0, 0.34]}
      renderOrder={4}
    />
  );
}
