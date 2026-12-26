// R3F macro optical iris dome mesh with custom GLSL shader, bevel ring, and safe Koa reflection texture.
"use client";

import { useEffect, useMemo, useRef, type RefObject } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { atmosphereModeToMix, type EyeAtmosphereMode } from "./blinkMath";
import {
  createIrisUniforms,
  createPlaceholderTexture,
  IRIS_FRAGMENT_SHADER,
  IRIS_VERTEX_SHADER,
  type IrisUniforms,
} from "./irisShader";

export interface EyeFrameState {
  blinkAmount: number;
  ripplePhase: number;
  pointerX: number;
  pointerY: number;
}

interface OpticalIrisMeshProps {
  mode: EyeAtmosphereMode;
  reducedMotion?: boolean;
  frameStateRef: RefObject<EyeFrameState>;
}

const KOA_SILHOUETTE_PATH = "/brand/koa-silhouette.svg";

function buildDomedIrisGeometry(): THREE.PlaneGeometry {
  const geometry = new THREE.PlaneGeometry(2.24, 2.24, 64, 64);
  const pos = geometry.attributes.position;
  for (let i = 0; i < pos.count; i += 1) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const normR = Math.min(1, Math.hypot(x, y) / 1.12);
    const domeZ = 0.22 * (1 - normR * normR);
    pos.setZ(i, domeZ);
  }
  pos.needsUpdate = true;
  geometry.computeVertexNormals();
  return geometry;
}

function targetPupilDilation(mode: EyeAtmosphereMode): number {
  if (mode === "strain") return 0.215;
  if (mode === "reset") return 0.275;
  return 0.255;
}

export function OpticalIrisMesh({
  mode,
  reducedMotion = false,
  frameStateRef,
}: OpticalIrisMeshProps) {
  const groupRef = useRef<THREE.Group | null>(null);
  const smoothedMixRef = useRef(atmosphereModeToMix(mode));
  const smoothedPupilRef = useRef(targetPupilDilation(mode));
  const smoothedPointerRef = useRef(new THREE.Vector2(0, 0));

  const resources = useMemo(() => {
    const fallbackTex = createPlaceholderTexture();
    const uniforms: IrisUniforms = createIrisUniforms(fallbackTex);
    const irisGeometry = buildDomedIrisGeometry();
    const irisMaterial = new THREE.ShaderMaterial({
      uniforms,
      vertexShader: IRIS_VERTEX_SHADER,
      fragmentShader: IRIS_FRAGMENT_SHADER,
      transparent: true,
      depthWrite: true,
    });
    const barrelGeometry = new THREE.TorusGeometry(1.06, 0.014, 16, 96);
    const barrelMaterial = new THREE.MeshStandardMaterial({
      color: "#11221b",
      metalness: 0.72,
      roughness: 0.34,
    });
    const meniscusGeometry = new THREE.TorusGeometry(0.955, 0.006, 12, 96);
    const meniscusMaterial = new THREE.MeshBasicMaterial({
      color: "#9ef0c8",
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    return {
      fallbackTex,
      uniforms,
      irisGeometry,
      irisMaterial,
      barrelGeometry,
      barrelMaterial,
      meniscusGeometry,
      meniscusMaterial,
    };
  }, []);

  const uniformsRef = useRef<IrisUniforms>(resources.uniforms);

  useEffect(() => {
    let active = true;
    let loadedTexture: THREE.Texture | null = null;
    const loader = new THREE.TextureLoader();

    loader.load(
      KOA_SILHOUETTE_PATH,
      (texture) => {
        if (!active) {
          texture.dispose();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.needsUpdate = true;
        loadedTexture = texture;
        uniformsRef.current.uKoaTexture.value = texture;
        uniformsRef.current.uKoaReady.value = 1;
      },
      undefined,
      (error) => {
        if (active) {
          console.warn("Unable to load Koa silhouette iris reflection texture:", error);
          uniformsRef.current.uKoaReady.value = 0;
        }
      },
    );

    return () => {
      active = false;
      resources.uniforms.uKoaTexture.value = resources.fallbackTex;
      resources.uniforms.uKoaReady.value = 0;
      if (loadedTexture) {
        loadedTexture.dispose();
      }
      resources.fallbackTex.dispose();
      resources.irisGeometry.dispose();
      resources.irisMaterial.dispose();
      resources.barrelGeometry.dispose();
      resources.barrelMaterial.dispose();
      resources.meniscusGeometry.dispose();
      resources.meniscusMaterial.dispose();
    };
  }, [resources]);

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const lerpFactor = 1 - Math.exp(-delta * 4.5);
    const frame = frameStateRef.current;

    smoothedMixRef.current = THREE.MathUtils.lerp(
      smoothedMixRef.current,
      atmosphereModeToMix(mode),
      lerpFactor * 0.65,
    );
    smoothedPupilRef.current = THREE.MathUtils.lerp(
      smoothedPupilRef.current,
      targetPupilDilation(mode),
      lerpFactor,
    );
    smoothedPointerRef.current.x = reducedMotion
      ? 0
      : THREE.MathUtils.lerp(smoothedPointerRef.current.x, frame.pointerX, lerpFactor * 1.4);
    smoothedPointerRef.current.y = reducedMotion
      ? 0
      : THREE.MathUtils.lerp(smoothedPointerRef.current.y, frame.pointerY, lerpFactor * 1.4);

    const uniforms = uniformsRef.current;
    uniforms.uTime.value = reducedMotion ? 0 : state.clock.elapsedTime;
    uniforms.uBlinkProgress.value = frame.blinkAmount;
    uniforms.uRipplePhase.value = frame.ripplePhase;
    uniforms.uAtmosphereMix.value = smoothedMixRef.current;
    uniforms.uPupilDilation.value = smoothedPupilRef.current;
    uniforms.uPointer.value.copy(smoothedPointerRef.current);

    if (groupRef.current) {
      groupRef.current.rotation.y = reducedMotion ? 0 : smoothedPointerRef.current.x * 0.095;
      groupRef.current.rotation.x = reducedMotion ? 0 : -smoothedPointerRef.current.y * 0.075;
    }
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={resources.irisGeometry} material={resources.irisMaterial} />
      <mesh
        geometry={resources.barrelGeometry}
        material={resources.barrelMaterial}
        position={[0, 0, 0.036]}
      />
      <mesh
        geometry={resources.meniscusGeometry}
        material={resources.meniscusMaterial}
        position={[0, 0, 0.072]}
      />
    </group>
  );
}
