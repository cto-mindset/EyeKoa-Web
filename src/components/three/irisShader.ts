// Custom GLSL shaders and typed uniform factory for the sculptural optical human iris lens.
import * as THREE from "three";

export interface IrisUniforms {
  [uniform: string]: THREE.IUniform<unknown>;
  uTime: THREE.IUniform<number>;
  uBlinkProgress: THREE.IUniform<number>;
  uPupilDilation: THREE.IUniform<number>;
  uAtmosphereMix: THREE.IUniform<number>;
  uPointer: THREE.IUniform<THREE.Vector2>;
  uRipplePhase: THREE.IUniform<number>;
  uKoaTexture: THREE.IUniform<THREE.Texture>;
  uKoaReady: THREE.IUniform<number>;
}

export function createPlaceholderTexture(): THREE.DataTexture {
  const data = new Uint8Array([0, 0, 0, 0]);
  const texture = new THREE.DataTexture(data, 1, 1, THREE.RGBAFormat);
  texture.needsUpdate = true;
  return texture;
}

export function createIrisUniforms(fallbackTexture: THREE.Texture): IrisUniforms {
  return {
    uTime: { value: 0 },
    uBlinkProgress: { value: 0 },
    uPupilDilation: { value: 0.25 },
    uAtmosphereMix: { value: 0 },
    uPointer: { value: new THREE.Vector2(0, 0) },
    uRipplePhase: { value: 0 },
    uKoaTexture: { value: fallbackTexture },
    uKoaReady: { value: 0 },
  };
}

export const IRIS_VERTEX_SHADER = /* glsl */ `
varying vec2 vUv;
varying vec3 vNormalDir;
varying vec3 vViewPos;

void main() {
  vUv = uv;
  vec4 worldViewPos = modelViewMatrix * vec4(position, 1.0);
  vViewPos = -worldViewPos.xyz;
  vNormalDir = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * worldViewPos;
}
`;

export const IRIS_FRAGMENT_SHADER = /* glsl */ `
uniform float uTime;
uniform float uBlinkProgress;
uniform float uPupilDilation;
uniform float uAtmosphereMix;
uniform vec2 uPointer;
uniform float uRipplePhase;
uniform sampler2D uKoaTexture;
uniform float uKoaReady;

varying vec2 vUv;
varying vec3 vNormalDir;
varying vec3 vViewPos;

const vec3 COL_VOID      = vec3(0.0392, 0.0784, 0.0627); // #0a1410
const vec3 COL_ABYSS     = vec3(0.0196, 0.0471, 0.0353); // #050c09
const vec3 COL_SLATE     = vec3(0.1180, 0.2550, 0.2120); // cooled strain slate-emerald
const vec3 COL_FOREST    = vec3(0.1137, 0.2275, 0.1804); // #1d3a2e
const vec3 COL_EMERALD   = vec3(0.2471, 0.6510, 0.4863); // #3fa67c
const vec3 COL_SEAFOAM   = vec3(0.6196, 0.9412, 0.7843); // #9ef0c8
const vec3 COL_AMBER     = vec3(0.8510, 0.7098, 0.4549); // #d9b574

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float valueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amp = 0.5;
  mat2 rot = mat2(0.80, 0.60, -0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    value += amp * valueNoise(p);
    p = rot * p * 2.04 + vec2(11.3, 7.1);
    amp *= 0.5;
  }
  return value;
}

// Seamless angular noise sampled on unit circle coordinates to eliminate the -PI/+PI seam.
float polarFbm(float angle, float radius, float freq, float timeDrift) {
  vec2 circle = vec2(cos(angle), sin(angle));
  return fbm(circle * freq + vec2(radius * 2.35, timeDrift));
}

void main() {
  vec2 uv = vUv * 2.0 - 1.0;
  float baseR = length(uv);

  // Subtle refractive cornea dome parallax shifting the iris beneath the sapphire glass.
  float domeCurve = sqrt(max(1.0 - min(baseR * baseR, 0.999), 0.0));
  vec2 refractOffset = uPointer * 0.072 * (0.35 + 0.65 * domeCurve);
  vec2 irisPos = uv - refractOffset * 0.85;
  float r = length(irisPos);
  float angle = r > 0.0001 ? atan(irisPos.y, irisPos.x) : 0.0;

  // Narrative state weights from uAtmosphereMix (0 = strain, 1 = reset, 2 = sanctuary).
  float resetWeight = 1.0 - clamp(abs(uAtmosphereMix - 1.0), 0.0, 1.0);
  float sanctuaryWeight = smoothstep(1.0, 2.0, uAtmosphereMix);
  float strainWeight = clamp(1.0 - uAtmosphereMix, 0.0, 1.0);

  // Organic micro-hippus breathing on pupil radius.
  float hippus = sin(uTime * 1.15) * 0.006 + sin(uTime * 0.43) * 0.004;
  float pupilRadius = clamp(uPupilDilation + hippus, 0.16, 0.42);
  float irisOuter = 0.885;

  // Seamless domain-warped radial stroma fibers.
  float warp = polarFbm(angle, r, 3.2, uTime * 0.035) * 0.42 - 0.21;
  float warpedAngle = angle + warp * 0.34;
  float fiberCoarse = polarFbm(warpedAngle, r * 0.65, 9.5, 0.2);
  float fiberFine = polarFbm(warpedAngle + fiberCoarse * 0.12, r * 0.28, 24.0, -uTime * 0.015);
  float fiberMicro = polarFbm(warpedAngle, r * 0.15, 42.0, 1.7);

  // Subtle concentric contraction furrows and organic stroma crypts.
  float furrow = 0.5 + 0.5 * sin(r * 34.0 + fiberCoarse * 4.2);
  float furrowMask = smoothstep(0.46, 0.84, r) * (1.0 - smoothstep(0.72, 0.89, r));
  float cryptNoise = polarFbm(angle - warp * 0.2, r * 1.4, 7.2, 4.1);
  float crypts = smoothstep(0.62, 0.82, cryptNoise) * smoothstep(pupilRadius + 0.06, 0.64, r);

  // Scalloped collarette dividing inner pupillary zone and outer ciliary zone.
  float collaretteCenter = pupilRadius + 0.165 + (fiberCoarse - 0.5) * 0.055;
  float collaretteDist = abs(r - collaretteCenter);
  float collaretteRing = 1.0 - smoothstep(0.0, 0.115, collaretteDist);
  float innerZoneMask = 1.0 - smoothstep(collaretteCenter - 0.04, collaretteCenter + 0.06, r);

  // Blend pigment layers matching calibrated optical iris palette.
  float fiberHeight = fiberCoarse * 0.46 + fiberFine * 0.38 + fiberMicro * 0.16;
  vec3 outerBase = mix(COL_FOREST * 0.78, COL_SLATE, strainWeight * 0.68);
  vec3 emeraldBody = mix(outerBase, COL_EMERALD, smoothstep(0.24, 0.78, fiberHeight));
  vec3 seafoamFleck = COL_SEAFOAM * smoothstep(0.63, 0.92, fiberFine * 0.65 + fiberCoarse * 0.35);

  vec3 irisColor = emeraldBody + seafoamFleck * (0.28 + resetWeight * 0.34);

  // Inner pupillary depth shadow + warm organic amber collarette halo.
  irisColor = mix(irisColor, mix(COL_ABYSS, COL_FOREST, 0.42), innerZoneMask * 0.52);
  float amberBoost = 0.52 + sanctuaryWeight * 0.55 - strainWeight * 0.18;
  vec3 amberFilament = COL_AMBER * (0.55 + 0.65 * fiberFine);
  irisColor = mix(irisColor, amberFilament, collaretteRing * clamp(amberBoost, 0.25, 0.92) * 0.62);

  // Carve delicate organic crypts & contraction furrow shadows for deep glass relief.
  irisColor *= (1.0 - crypts * 0.58);
  irisColor *= (1.0 - furrowMask * furrow * 0.22);

  // Expanding concentric optical caustic wave when eyelids reopen.
  float rippleFront = mix(pupilRadius + 0.04, irisOuter + 0.06, uRipplePhase);
  float rippleWidth = mix(0.055, 0.11, uRipplePhase);
  float rippleDist = (r - rippleFront) / max(rippleWidth, 0.001);
  float rippleBand = exp(-(rippleDist * rippleDist));
  float rippleEnvelope = sin(uRipplePhase * 3.14159265) * step(0.001, uRipplePhase) * step(uRipplePhase, 0.999);
  vec3 rippleGlow = mix(COL_SEAFOAM, COL_EMERALD, 0.35) * rippleBand * rippleEnvelope * (0.62 + fiberFine * 0.65);
  irisColor += rippleGlow;

  // Inner pupillary ruff accent and deep velvet pupil cavity.
  float pupilEdge = smoothstep(pupilRadius - 0.018, pupilRadius + 0.022, r);
  float ruffDist = (r - pupilRadius - 0.014) / 0.022;
  float ruffHalo = exp(-(ruffDist * ruffDist));
  irisColor += mix(COL_AMBER, COL_SEAFOAM, resetWeight * 0.5) * ruffHalo * 0.24;
  vec3 color = mix(COL_ABYSS * 0.72, irisColor, pupilEdge);

  // Deep matte-obsidian limbal ring framing the outer sapphire crystal edge.
  float limbalInner = smoothstep(0.735, 0.875, r);
  float limbalOuterCut = 1.0 - smoothstep(0.865, 0.955, r);
  color = mix(color, COL_ABYSS * 0.85, limbalInner * 0.86);

  // Subtle internal emerald rim refraction along the limbal glass bevel.
  float rimDist = (baseR - 0.86) / 0.036;
  float lensRim = exp(-(rimDist * rimDist));
  vec3 rimTint = mix(COL_EMERALD, COL_SEAFOAM, 0.35 + resetWeight * 0.35);
  color += rimTint * lensRim * (0.28 + sanctuaryWeight * 0.14);

  // Subtle Koa silhouette reflection inside anterior iris depth during sanctuary mode.
  vec2 koaUv = (uv - uPointer * 0.04) * vec2(1.55, 1.55) + 0.5;
  float koaBounds = step(0.02, koaUv.x) * step(koaUv.x, 0.98) * step(0.02, koaUv.y) * step(koaUv.y, 0.98);
  vec4 koaSample = texture2D(uKoaTexture, clamp(koaUv, 0.0, 1.0));
  float koaMask = koaSample.a * koaBounds * uKoaReady * sanctuaryWeight * (1.0 - smoothstep(0.45, 0.78, baseR));
  color += mix(COL_SEAFOAM, COL_AMBER, 0.35) * koaMask * 0.24;

  // Curved dual studio softbox corneal highlights shifting naturally with pointer gaze.
  vec2 light1Pos = vec2(-0.27, 0.29) + uPointer * 0.11;
  float softboxDist = length((uv - light1Pos) * vec2(0.88, 1.48));
  float softbox = (1.0 - smoothstep(0.04, 0.24, softboxDist)) * (1.0 - smoothstep(0.45, 0.9, baseR));
  vec2 glintPos = vec2(0.32, -0.22) + uPointer * 0.07;
  float glint = exp(-dot(uv - glintPos, uv - glintPos) * 68.0);
  color += vec3(0.86, 0.98, 0.93) * (softbox * 0.28 + glint * 0.48);

  // Delicate curved Fresnel sheen across the sapphire dome periphery.
  vec3 viewDir = normalize(vViewPos);
  float ndv = clamp(dot(normalize(vNormalDir), viewDir), 0.0, 1.0);
  float fresnel = pow(max(1.0 - ndv, 0.0001), 3.4);
  color += mix(COL_EMERALD, COL_SEAFOAM, 0.5) * fresnel * 0.26 * limbalOuterCut;

  // Soft obsidian lid occlusion shadow descending smoothly as eyelids blink shut.
  float lidShadow = 1.0 - uBlinkProgress * 0.65;
  float verticalVignette = 1.0 - smoothstep(0.18, max(0.95 - uBlinkProgress * 0.55, 0.22), abs(uv.y));
  color *= mix(0.22, 1.0, verticalVignette) * lidShadow;

  // Seamless vignette into the #0a1410 obsidian chamber (no hard floating sphere border).
  float alpha = (1.0 - smoothstep(0.84, 0.99, baseR));
  if (alpha < 0.004) discard;
  vec3 finalColor = mix(COL_VOID, color, alpha);

  gl_FragColor = vec4(finalColor, alpha * 0.98);
}
`;
