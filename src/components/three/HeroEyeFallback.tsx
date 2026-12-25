// SSR-safe layered SVG optical eye fallback respecting reduced-motion and full keyboard access.
"use client";

import { useId, type KeyboardEvent } from "react";
import { cn } from "@/lib/cn";
import type { EyeAtmosphereMode } from "./blinkMath";

export interface HeroEyeFallbackProps {
  className?: string;
  mode?: EyeAtmosphereMode;
  isBlinking?: boolean;
  reducedMotion?: boolean;
  ariaLabel?: string;
  decorative?: boolean;
  onBlink?: () => void;
}

interface StromaRay {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  opacity: number;
  width: number;
}

const FIBER_COUNT = 72;
const CENTER_X = 240;
const CENTER_Y = 160;

const round2 = (value: number): number => Math.round(value * 100) / 100;

// Deterministic rounded radial stroma fiber geometry so SSR and client hydration match byte-for-byte.
const STROMA_RAYS: readonly StromaRay[] = Array.from({ length: FIBER_COUNT }, (_, index) => {
  const angle = (index / FIBER_COUNT) * Math.PI * 2;
  const wave = Math.sin(index * 1.7) * 0.5 + 0.5;
  const innerR = 34 + (index % 3) * 4 + wave * 6;
  const outerR = 84 + Math.cos(index * 2.3) * 8 + wave * 7;
  const isAmber = index % 5 === 0;
  const isSeafoam = index % 4 === 1;
  return {
    x1: round2(CENTER_X + Math.cos(angle) * innerR),
    y1: round2(CENTER_Y + Math.sin(angle) * innerR),
    x2: round2(CENTER_X + Math.cos(angle + Math.sin(index) * 0.03) * outerR),
    y2: round2(CENTER_Y + Math.sin(angle + Math.sin(index) * 0.03) * outerR),
    color: isAmber ? "#d9b574" : isSeafoam ? "#9ef0c8" : "#3fa67c",
    opacity: round2(isAmber ? 0.36 : isSeafoam ? 0.3 + wave * 0.2 : 0.28 + wave * 0.24),
    width: round2(isAmber ? 1.15 : 0.85 + wave * 0.6),
  };
});

export function HeroEyeFallback({
  className,
  mode = "strain",
  isBlinking = false,
  reducedMotion = false,
  ariaLabel = "Interactive optical eye — activate to blink",
  decorative = false,
  onBlink,
}: HeroEyeFallbackProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const ids = {
    bloom: `ek-bloom-${uid}`,
    iris: `ek-iris-${uid}`,
    collarette: `ek-col-${uid}`,
    lidTop: `ek-lid-t-${uid}`,
    lidBot: `ek-lid-b-${uid}`,
    aperture: `ek-ap-${uid}`,
    irisClip: `ek-ic-${uid}`,
  };

  const isReset = mode === "reset";
  const isSanctuary = mode === "sanctuary";
  const pupilRadius = mode === "strain" ? 27 : isReset ? 34 : 31;
  const transitionClass = reducedMotion ? "transition-none" : "transition-all duration-300 ease-out";

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (decorative) return;
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onBlink?.();
    }
  };

  return (
    <div
      role={decorative ? undefined : "button"}
      tabIndex={decorative ? undefined : 0}
      aria-label={decorative ? undefined : ariaLabel}
      aria-pressed={decorative ? undefined : isBlinking}
      data-eye-mode={mode}
      data-reduced-motion={reducedMotion ? "true" : "false"}
      onClick={decorative ? undefined : () => onBlink?.()}
      onKeyDown={decorative ? undefined : handleKeyDown}
      className={cn(
        "group relative flex h-full w-full select-none items-center justify-center overflow-hidden bg-transparent outline-none",
        !decorative &&
          "cursor-pointer focus-visible:ring-2 focus-visible:ring-[#9ef0c8]/80 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1410]",
        className,
      )}
    >
      <svg
        viewBox="0 0 480 320"
        className="h-full w-full"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <radialGradient id={ids.bloom} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isSanctuary ? "#d9b574" : "#3fa67c"} stopOpacity={isReset ? "0.28" : "0.18"} />
            <stop offset="52%" stopColor="#3fa67c" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#060f0c" stopOpacity="0" />
          </radialGradient>
          <radialGradient id={ids.iris} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#050c09" />
            <stop offset="30%" stopColor="#050c09" />
            <stop offset="44%" stopColor={isSanctuary ? "#d9b574" : "#2e7559"} stopOpacity={isSanctuary ? "0.78" : "0.62"} />
            <stop offset="68%" stopColor={mode === "strain" ? "#214b3e" : "#3fa67c"} stopOpacity="0.92" />
            <stop offset="88%" stopColor="#10251c" />
            <stop offset="100%" stopColor="#050c09" />
          </radialGradient>
          <radialGradient id={ids.collarette} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#d9b574" stopOpacity="0" />
            <stop offset="64%" stopColor="#d9b574" stopOpacity={isSanctuary ? "0.65" : "0.4"} />
            <stop offset="82%" stopColor="#9ef0c8" stopOpacity={isReset ? "0.4" : "0.14"} />
            <stop offset="100%" stopColor="#050c09" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={ids.lidTop} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="164">
            <stop offset="0%" stopColor="#060f0c" stopOpacity="0" />
            <stop offset="48%" stopColor="#060f0c" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#050c09" />
          </linearGradient>
          <linearGradient id={ids.lidBot} gradientUnits="userSpaceOnUse" x1="0" y1="320" x2="0" y2="164">
            <stop offset="0%" stopColor="#060f0c" stopOpacity="0" />
            <stop offset="48%" stopColor="#060f0c" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#050c09" />
          </linearGradient>
          <clipPath id={ids.aperture}>
            <path d="M 64 160 C 130 56, 350 56, 416 160 C 350 252, 130 252, 64 160 Z" />
          </clipPath>
          <clipPath id={ids.irisClip}>
            <circle cx={CENTER_X} cy={CENTER_Y} r="102" />
          </clipPath>
        </defs>

        <ellipse cx={CENTER_X} cy={CENTER_Y} rx="212" ry="132" fill={`url(#${ids.bloom})`} />
        <circle cx={CENTER_X} cy={CENTER_Y} r="116" fill="none" stroke="#1d3a2e" strokeWidth="1.25" strokeOpacity="0.65" />

        <g clipPath={`url(#${ids.aperture})`}>
          <circle cx={CENTER_X} cy={CENTER_Y} r="110" fill="#050c09" />
          <g clipPath={`url(#${ids.irisClip})`}>
            <circle cx={CENTER_X} cy={CENTER_Y} r="102" fill={`url(#${ids.iris})`} />
            <g className={transitionClass} opacity={mode === "strain" ? 0.72 : isReset ? 0.96 : 0.86}>
              {STROMA_RAYS.map((ray, idx) => (
                <line
                  key={idx}
                  x1={ray.x1}
                  y1={ray.y1}
                  x2={ray.x2}
                  y2={ray.y2}
                  stroke={ray.color}
                  strokeOpacity={ray.opacity}
                  strokeWidth={ray.width}
                  strokeLinecap="round"
                />
              ))}
            </g>
            <circle cx={CENTER_X} cy={CENTER_Y} r="58" fill={`url(#${ids.collarette})`} className={transitionClass} />
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={isReset ? 76 : 62}
              fill="none"
              stroke="#9ef0c8"
              strokeWidth={isReset ? 2.4 : 0.8}
              strokeOpacity={isReset ? 0.56 : 0.14}
              className={transitionClass}
            />
            <circle cx={CENTER_X} cy={CENTER_Y} r={pupilRadius} fill="#050c09" className={transitionClass} />
            <circle
              cx={CENTER_X}
              cy={CENTER_Y}
              r={pupilRadius + 2}
              fill="none"
              stroke="#d9b574"
              strokeOpacity={isSanctuary ? 0.52 : 0.24}
              strokeWidth="1.2"
              className={transitionClass}
            />
            <image
              href="/brand/koa-silhouette.svg"
              x={CENTER_X - 42}
              y={CENTER_Y - 42}
              width="84"
              height="84"
              opacity={isSanctuary ? 0.24 : 0}
              className={transitionClass}
            />
            <ellipse
              cx={CENTER_X - 31}
              cy={CENTER_Y - 34}
              rx="18"
              ry="9"
              transform={`rotate(-28 ${CENTER_X - 31} ${CENTER_Y - 34})`}
              fill="#def2e7"
              fillOpacity="0.3"
            />
            <circle cx={CENTER_X + 36} cy={CENTER_Y + 24} r="4.5" fill="#9ef0c8" fillOpacity="0.46" />
          </g>
          <circle cx={CENTER_X} cy={CENTER_Y} r="101" fill="none" stroke="#050c09" strokeWidth="8" strokeOpacity="0.88" />
          <circle cx={CENTER_X} cy={CENTER_Y} r="98" fill="none" stroke="#9ef0c8" strokeWidth="1" strokeOpacity={isReset ? 0.42 : 0.2} />
        </g>

        <g
          className={transitionClass}
          style={{
            transformOrigin: "240px 58px",
            transform: isBlinking ? "translateY(76px) scaleY(1.18)" : "translateY(0px) scaleY(1)",
          }}
        >
          <path d="M -20 -180 L 500 -180 L 500 164 L 416 160 C 350 56, 130 56, 64 160 L -20 164 Z" fill={`url(#${ids.lidTop})`} />
          <path d="M 64 160 C 130 56, 350 56, 416 160" fill="none" stroke="#9ef0c8" strokeWidth="1.4" strokeOpacity={isBlinking ? 0.62 : 0.3} />
        </g>
        <g
          className={transitionClass}
          style={{
            transformOrigin: "240px 258px",
            transform: isBlinking ? "translateY(-62px) scaleY(1.16)" : "translateY(0px) scaleY(1)",
          }}
        >
          <path d="M -20 500 L 500 500 L 500 164 L 416 160 C 350 252, 130 252, 64 160 L -20 164 Z" fill={`url(#${ids.lidBot})`} />
          <path d="M 64 160 C 130 252, 350 252, 416 160" fill="none" stroke="#3fa67c" strokeWidth="1.2" strokeOpacity={isBlinking ? 0.52 : 0.24} />
        </g>
      </svg>
    </div>
  );
}
