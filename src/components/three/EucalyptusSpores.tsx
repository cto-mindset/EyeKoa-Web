// Ambient eucalyptus spore particles hard-capped by device budget and pushed softly by blink ripples.
"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { clampParticleCount } from "./blinkMath";
import type { EyeFrameState } from "./OpticalIrisMesh";

interface EucalyptusSporesProps {
  viewportWidth: number;
  lowPower?: boolean;
  frameStateRef: RefObject<EyeFrameState>;
}

const SPORE_VERTEX_SHADER = /* glsl */ `
attribute float aScale;
attribute float aSeed;
attribute float aHueMix;

uniform float uTime;
uniform float uRipplePhase;
uniform float uPixelRatio;

varying float vHueMix;
varying float vAlpha;

void main() {
  vec3 pos = position;
  float radialDist = max(length(pos.xy), 0.001);
  vec2 radialDir = pos.xy / radialDist;

  // Calm botanical drift with gentle orbital breathing.
  float drift = uTime * (0.14 + aSeed * 0.16) + aSeed * 6.28318;
  pos.x += cos(drift) * 0.065;
  pos.y += sin(drift * 0.85) * 0.055 + sin(uTime * 0.18 + aSeed * 9.0) * 0.04;
  pos.z += sin(drift * 0.55) * 0.045;

  // Outward radial pulse when eyelids reopen and emit the optical caustic wave.
  float rippleEnv = sin(uRipplePhase * 3.14159265) * step(0.001, uRipplePhase) * step(uRipplePhase, 0.999);
  pos.xy += radialDir * rippleEnv * (0.24 / (0.65 + radialDist * 0.55));

  vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  gl_PointSize = aScale * uPixelRatio * (18.0 / max(-mvPosition.z, 1.0));

  vHueMix = aHueMix;
  vAlpha = (0.18 + 0.34 * aSeed) * (0.75 + 0.25 * sin(drift * 1.4)) + rippleEnv * 0.18;
}
`;

const SPORE_FRAGMENT_SHADER = /* glsl */ `
varying float vHueMix;
varying float vAlpha;

const vec3 COL_EMERALD = vec3(0.2471, 0.6510, 0.4863); // #3fa67c
const vec3 COL_SEAFOAM = vec3(0.6196, 0.9412, 0.7843); // #9ef0c8
const vec3 COL_AMBER   = vec3(0.8510, 0.7098, 0.4549); // #d9b574

void main() {
  vec2 centered = gl_PointCoord - 0.5;
  float dist = length(centered) * 2.0;
  float softDisc = 1.0 - smoothstep(0.0, 1.0, dist);
  float glow = softDisc * softDisc;

  vec3 baseCol = mix(COL_EMERALD, COL_SEAFOAM, smoothstep(0.0, 0.75, vHueMix));
  vec3 tint = mix(baseCol, COL_AMBER, smoothstep(0.82, 1.0, vHueMix));

  gl_FragColor = vec4(tint, glow * vAlpha);
}
`;

// Deterministic PRNG keeping spore distribution pure across React re-renders.
function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function EucalyptusSpores({
  viewportWidth,
  lowPower = false,
  frameStateRef,
}: EucalyptusSporesProps) {
  const count = clampParticleCount(viewportWidth, lowPower);

  const resources = useMemo(() => {
    const rand = createSeededRandom(20261225);
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const seeds = new Float32Array(count);
    const hueMixes = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      const theta = rand() * Math.PI * 2;
      const radius = 0.95 + Math.pow(rand(), 0.75) * 2.6;
      const x = Math.cos(theta) * radius * 1.28;
      const y = Math.sin(theta) * radius * 0.88;
      const z = (rand() - 0.35) * 1.6;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
      scales[i] = 0.55 + rand() * 1.15;
      seeds[i] = rand();
      hueMixes[i] = rand();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute("aHueMix", new THREE.BufferAttribute(hueMixes, 1));

    const uniforms = {
      uTime: { value: 0 },
      uRipplePhase: { value: 0 },
      uPixelRatio: { value: typeof window === "undefined" ? 1 : Math.min(window.devicePixelRatio || 1, 2) },
    };
    const material = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: SPORE_VERTEX_SHADER,
      fragmentShader: SPORE_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    return { geometry, material, uniforms };
  }, [count]);

  const pointsRef = useRef<THREE.Points | null>(null);

  useEffect(() => {
    return () => {
      resources.geometry.dispose();
      resources.material.dispose();
    };
  }, [resources]);

  useFrame((state) => {
    const mat = pointsRef.current?.material;
    if (!(mat instanceof THREE.ShaderMaterial)) return;
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    mat.uniforms.uRipplePhase.value = frameStateRef.current.ripplePhase;
    mat.uniforms.uPixelRatio.value = state.gl.getPixelRatio();
  });

  if (count <= 0) return null;

  return <points ref={pointsRef} geometry={resources.geometry} material={resources.material} renderOrder={2} />;
}
