// Flagship Hero section inside the permanent Obsidian Optical Chamber with blink-reactive aura.
"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, Pause, Play, Sparkles } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/i18n/config";
import type { LandingHeroCopy } from "@/lib/i18n/landingTypes";
import { useEyeBlinkStore } from "@/store/useEyeBlinkStore";
import { EyeSceneCanvas } from "@/components/three/EyeSceneCanvas";
import { nextAtmosphereMode, type EyeAtmosphereMode } from "@/components/three/blinkMath";
import { Badge } from "@/components/ui/Badge";
import { buttonClasses } from "@/components/ui/Button";

const STATE_ORDER: readonly EyeAtmosphereMode[] = ["strain", "reset", "sanctuary"];

export interface HeroSectionProps {
  locale: Locale;
  copy: LandingHeroCopy;
}

export function HeroSection({ locale, copy }: HeroSectionProps) {
  const mode = useEyeBlinkStore((state) => state.mode);
  const blinkCount = useEyeBlinkStore((state) => state.blinkCount);
  const autoBlinkEnabled = useEyeBlinkStore((state) => state.autoBlinkEnabled);
  const triggerBlink = useEyeBlinkStore((state) => state.triggerBlink);
  const setAutoBlinkEnabled = useEyeBlinkStore((state) => state.setAutoBlinkEnabled);
  const [manualAnnouncement, setManualAnnouncement] = useState("");

  const activeState = copy.states[mode];
  const isSanctuary = mode === "sanctuary";
  const isReset = mode === "reset";

  const handleManualBlink = () => {
    const nextState = copy.states[nextAtmosphereMode(mode)];
    setManualAnnouncement(`${nextState.label}: ${nextState.caption}`);
    triggerBlink("button");
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="ek-hero-chamber relative overflow-hidden border-b border-[rgba(158,240,200,0.14)] px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 lg:pb-24"
    >
      {/* Ambient optical caustic halo synchronized to CSS --ek-blink-wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[34%] h-[560px] w-[820px] rounded-full transition-colors duration-700"
        style={{
          background: isSanctuary
            ? "radial-gradient(circle, rgba(217,181,116,0.22) 0%, rgba(63,166,124,0.14) 38%, rgba(10,20,16,0) 70%)"
            : isReset
              ? "radial-gradient(circle, rgba(158,240,200,0.24) 0%, rgba(63,166,124,0.16) 42%, rgba(10,20,16,0) 72%)"
              : "radial-gradient(circle, rgba(63,166,124,0.18) 0%, rgba(29,58,46,0.12) 44%, rgba(10,20,16,0) 72%)",
          opacity: "calc(0.68 + var(--ek-blink-wave, 0) * 0.32)",
          transform: "translate(-50%, -50%) scale(calc(1 + var(--ek-blink-wave, 0) * 0.08))",
        }}
      />

      <div className="relative mx-auto flex max-w-5xl flex-col items-center text-center">
        <Badge
          tone="default"
          className="border-[rgba(158,240,200,0.28)] bg-[rgba(29,58,46,0.72)] text-[#a7d5bc]"
        >
          {copy.badge}
        </Badge>

        {/* Sculptural 3D optical eye stage (single WebGLRenderer lifecycle) */}
        <div
          className="relative mt-5 aspect-[3/2] w-full max-w-[620px] overflow-hidden rounded-[2rem] border border-[rgba(158,240,200,0.14)] bg-[#050c09]"
          style={{
            boxShadow:
              "0 0 0 1px rgba(158,240,200,0.06), 0 28px 90px rgba(0,0,0,0.55), 0 0 calc(24px + var(--ek-blink-wave, 0) * 56px) rgba(63,166,124,calc(0.14 + var(--ek-blink-wave, 0) * 0.28))",
          }}
        >
          <EyeSceneCanvas ariaLabel={copy.eyeAriaLabel} className="h-full w-full" />
        </div>

        {/* Live 3-state blink narrative strip */}
        <div className="mt-6 flex flex-col items-center gap-3">
          <div
            className="flex flex-wrap items-center justify-center gap-2"
            role="list"
            aria-label={copy.statesAriaLabel}
          >
            {STATE_ORDER.map((stateKey) => {
              const isCurrent = mode === stateKey;
              return (
                <span
                  key={stateKey}
                  role="listitem"
                  data-active={isCurrent ? "true" : "false"}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-colors duration-300",
                    isCurrent
                      ? stateKey === "sanctuary"
                        ? "border-[rgba(217,181,116,0.52)] bg-[rgba(42,34,20,0.68)] text-[#f0d399]"
                        : "border-[rgba(158,240,200,0.46)] bg-[rgba(29,58,46,0.82)] text-[#def2e7]"
                      : "border-[rgba(164,210,183,0.14)] bg-[rgba(16,30,24,0.45)] text-[#85aa97]",
                  )}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "h-1.5 w-1.5 rounded-full transition-colors",
                      isCurrent
                        ? stateKey === "sanctuary"
                          ? "bg-[#d9b574]"
                          : "bg-[#9ef0c8]"
                        : "bg-[#447c62]",
                    )}
                  />
                  <span>{copy.states[stateKey].label}</span>
                </span>
              );
            })}
          </div>

          <p className="min-h-[1.5rem] max-w-xl text-sm text-[#a2c5b3]">
            {activeState.caption}
          </p>
          {/* Announces only explicit manual blinks so auto-rotation never interrupts screen readers */}
          <span role="status" aria-live="polite" className="sr-only">
            {manualAnnouncement}
          </span>
        </div>

        {/* Crisp SSR H1 headline + subtitle */}
        <h1
          id="hero-heading"
          className="mt-5 max-w-4xl text-4xl font-semibold leading-[1.08] tracking-[-0.03em] text-[#def2e7] sm:text-5xl lg:text-6xl"
        >
          {copy.title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#a2c5b3] sm:text-lg">
          {copy.subtitle}
        </p>

        {/* Primary & Secondary CTAs + Blink Controls */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href={`/${locale}/download`}
            className={buttonClasses(
              "primary",
              "lg",
              "bg-[#74b293] text-[#08120e] hover:bg-[#a7d5bc] focus-visible:ring-[#9ef0c8] focus-visible:ring-offset-[#0a1410]",
            )}
          >
            {copy.primaryCta}
          </Link>
          <Link
            href={`/${locale}/ecosystem`}
            className={buttonClasses(
              "secondary",
              "lg",
              "border-[rgba(164,210,183,0.34)] bg-[rgba(25,52,41,0.56)] text-[#def2e7] hover:bg-[#1d3a2e] focus-visible:ring-[#9ef0c8] focus-visible:ring-offset-[#0a1410]",
            )}
          >
            {copy.secondaryCta}
          </Link>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 text-xs">
          <button
            type="button"
            onClick={handleManualBlink}
            aria-label={copy.blinkAria}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[rgba(158,240,200,0.38)] bg-[rgba(29,58,46,0.72)] px-4 py-1.5 font-medium text-[#def2e7] transition-colors hover:border-[#9ef0c8] hover:bg-[#2d5846] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ef0c8]"
          >
            <Eye className="h-3.5 w-3.5 text-[#9ef0c8]" aria-hidden="true" />
            <span>{copy.blinkButton}</span>
          </button>

          <button
            type="button"
            aria-pressed={autoBlinkEnabled}
            onClick={() => setAutoBlinkEnabled(!autoBlinkEnabled)}
            className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[rgba(164,210,183,0.22)] bg-[rgba(16,30,24,0.68)] px-3.5 py-1.5 font-medium text-[#a2c5b3] transition-colors hover:border-[rgba(158,240,200,0.4)] hover:text-[#def2e7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ef0c8]"
          >
            {autoBlinkEnabled ? (
              <Pause className="h-3.5 w-3.5 text-[#74b293]" aria-hidden="true" />
            ) : (
              <Play className="h-3.5 w-3.5 text-[#d9b574]" aria-hidden="true" />
            )}
            <span>{autoBlinkEnabled ? copy.autoBlinkOn : copy.autoBlinkOff}</span>
          </button>

          <span className="tabular-nums inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[rgba(164,210,183,0.14)] bg-[rgba(5,12,9,0.55)] px-3.5 py-1.5 text-[#85aa97]">
            <Sparkles className="h-3 w-3 text-[#d9b574]" aria-hidden="true" />
            <span>
              {copy.blinksLabel}: {blinkCount}
            </span>
          </span>
        </div>

        {/* Compact verified specs strip */}
        <p className="tabular-nums mt-7 text-xs tracking-wide text-[#85aa97]">{copy.meta}</p>
      </div>
    </section>
  );
}
