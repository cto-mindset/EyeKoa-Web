// Full-bleed Obsidian Optical Plate hero pairing a giant unboxed 3D blinking eye with a ruled baseline.
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Eye, Pause, Play } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n/config";
import type { LandingHeroCopy } from "@/lib/i18n/landingTypes";
import { useEyeBlinkStore } from "@/store/useEyeBlinkStore";
import { EyeSceneCanvas } from "@/components/three/EyeSceneCanvas";
import { nextAtmosphereMode } from "@/components/three/blinkMath";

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
      className="ek-plate-obsidian ek-hero-chamber relative flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden lg:h-[min(calc(100svh-4.5rem),828px)] lg:min-h-[680px]"
    >
      {/* Atmospheric caustic wake synchronized to --ek-blink-wave */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[8%] top-[44%] h-[680px] w-[960px] rounded-full transition-colors duration-700"
        style={{
          background: isSanctuary
            ? "radial-gradient(circle, rgba(217,181,116,0.22) 0%, rgba(63,166,124,0.14) 38%, rgba(6,15,12,0) 70%)"
            : isReset
              ? "radial-gradient(circle, rgba(158,240,200,0.24) 0%, rgba(63,166,124,0.15) 42%, rgba(6,15,12,0) 72%)"
              : "radial-gradient(circle, rgba(63,166,124,0.18) 0%, rgba(18,41,32,0.12) 44%, rgba(6,15,12,0) 72%)",
          opacity: "calc(0.7 + var(--ek-blink-wave, 0) * 0.3)",
          transform: "translate(18%, -50%) scale(calc(1 + var(--ek-blink-wave, 0) * 0.08))",
        }}
      />

      {/* Monumental unboxed 3D optical eye bleeding across the right/center desktop field */}
      <div className="relative z-10 mx-auto w-full max-w-[1440px] flex-1 px-5 pt-4 sm:px-8 lg:flex lg:items-center lg:px-14 lg:pt-0">
        <div
          className={cn(
            "relative mx-auto aspect-[3/2] max-h-[210px] w-full max-w-[340px] sm:max-h-[300px] sm:max-w-[500px]",
            "lg:pointer-events-auto lg:absolute lg:-right-[7%] lg:top-1/2 lg:mx-0 lg:max-h-none lg:w-[min(68vw,960px)] lg:max-w-none lg:-translate-y-1/2",
          )}
          style={{
            WebkitMaskImage: "radial-gradient(ellipse 66% 74% at 52% 50%, #000 56%, transparent 100%)",
            maskImage: "radial-gradient(ellipse 66% 74% at 52% 50%, #000 56%, transparent 100%)",
          }}
        >
          <EyeSceneCanvas
            ariaLabel={copy.eyeAriaLabel}
            className="h-full w-full bg-transparent"
          />
          {/* Soft edge vignette melting the optical chamber seamlessly into obsidian ground */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden lg:block"
            style={{
              background:
                "linear-gradient(90deg, #060f0c 0%, rgba(6,15,12,0.68) 16%, rgba(6,15,12,0) 38%)",
            }}
          />
        </div>

        {/* Flush-left monumental sans-serif headline (zero eyebrow pills) */}
        <div className="relative z-20 max-w-[700px] pb-6 pt-3 lg:py-12">
          <h1
            id="hero-heading"
            className="font-display text-[clamp(2.55rem,6vw,5.5rem)] font-medium leading-[0.95] tracking-[-0.04em] text-[#f2f7f4]"
          >
            {copy.title}
          </h1>

          <p className="mt-4 max-w-[490px] text-[15px] leading-[1.55] text-[#a8c4b6] sm:mt-6 sm:text-lg">
            {copy.subtitle}
          </p>

          <div className="mt-5 flex items-center gap-3 text-xs text-[#c3f0d9] sm:mt-7 sm:text-sm">
            <span
              aria-hidden="true"
              className={cn(
                "h-2 w-2 shrink-0 rounded-full transition-colors duration-300",
                isSanctuary ? "bg-[#d9b574]" : isReset ? "bg-[#9ef0c8]" : "bg-[#3fa67c]",
              )}
            />
            <span>
              <strong className="font-semibold text-[#eef4f0]">{activeState.label}</strong>
              <span className="text-[#84a495]"> — </span>
              <span className="text-[#a8c4b6]">{activeState.caption}</span>
            </span>
          </div>

          <span role="status" aria-live="polite" className="sr-only">
            {manualAnnouncement}
          </span>
        </div>
      </div>

      {/* Full-width ruled baseline bar locking actions, blink trigger, and verified specs */}
      <div className="relative z-20 border-t border-[rgba(238,244,240,0.14)] bg-[rgba(5,12,9,0.72)] backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 divide-y divide-[rgba(238,244,240,0.12)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[minmax(0,1fr)_auto_auto_auto_auto] lg:divide-x">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 px-5 py-3.5 sm:px-8 sm:py-5 lg:flex-nowrap lg:pl-14 lg:pr-6">
            <Link
              href={`/${locale}/download`}
              className="inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap bg-[#98e0bc] px-5 text-[14px] font-semibold tracking-[-0.01em] text-[#05100c] transition-colors hover:bg-[#c3f0d9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ef0c8] xl:h-12 xl:px-6 xl:text-[15px]"
            >
              <span>{copy.primaryCta}</span>
            </Link>
            <Link
              href={`/${locale}/ecosystem`}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[rgba(238,244,240,0.42)] pb-1 text-[14px] font-medium text-[#eef4f0] transition-colors hover:border-[#98e0bc] hover:text-[#98e0bc] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ef0c8]"
            >
              <span>{copy.secondaryCta}</span>
              <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </Link>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[rgba(238,244,240,0.12)] px-5 py-4 sm:border-l sm:border-t-0 sm:px-8 lg:gap-5 lg:border-l-0 lg:px-5 xl:px-7">
            <button
              type="button"
              onClick={handleManualBlink}
              aria-label={copy.blinkAria}
              className="inline-flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap text-[14px] font-semibold text-[#d9b574] transition-colors hover:text-[#f0d399] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9b574]"
            >
              <Eye className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.blinkButton}</span>
            </button>

            <div className="flex shrink-0 items-center gap-3">
              <span
                className="tabular-nums text-xs text-[#84a495]"
                aria-label={`${copy.blinksLabel}: ${blinkCount}`}
              >
                {blinkCount}
              </span>
              <button
                type="button"
                aria-pressed={autoBlinkEnabled}
                aria-label={autoBlinkEnabled ? copy.autoBlinkOn : copy.autoBlinkOff}
                onClick={() => setAutoBlinkEnabled(!autoBlinkEnabled)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-[rgba(238,244,240,0.18)] text-[#a8c4b6] transition-colors hover:border-[#98e0bc] hover:text-[#eef4f0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9ef0c8]"
              >
                {autoBlinkEnabled ? (
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <Play className="h-3.5 w-3.5 text-[#d9b574]" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-[rgba(238,244,240,0.12)] px-5 py-3 text-xs text-[#84a495] sm:col-span-2 sm:px-8 lg:hidden">
            <span className="font-display tabular-nums text-sm font-medium text-[#eef4f0]">
              {siteConfig.releases.windows.sizeLabel} <span className="font-sans text-xs font-normal text-[#84a495]">Rust</span>
            </span>
            <span className="font-display tabular-nums text-sm font-medium text-[#eef4f0]">
              {siteConfig.releases.windows.ramLabel} <span className="font-sans text-xs font-normal text-[#84a495]">RAM</span>
            </span>
            <span className="font-display tabular-nums text-sm font-medium text-[#eef4f0]">
              0 <span className="font-sans text-xs font-normal text-[#84a495]">{copy.trackersLabel}</span>
            </span>
          </div>

          <div className="hidden items-center px-5 py-5 lg:flex xl:px-6">
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="font-display tabular-nums text-xl font-medium text-[#eef4f0] xl:text-2xl">
                {siteConfig.releases.windows.sizeLabel}
              </span>
              <span className="text-xs text-[#84a495]">Rust</span>
            </div>
          </div>

          <div className="hidden items-center px-5 py-5 lg:flex xl:px-6">
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="font-display tabular-nums text-xl font-medium text-[#eef4f0] xl:text-2xl">
                {siteConfig.releases.windows.ramLabel}
              </span>
              <span className="text-xs text-[#84a495]">RAM</span>
            </div>
          </div>

          <div className="hidden items-center py-5 pl-5 pr-8 lg:flex xl:pl-6 xl:pr-14">
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span className="font-display tabular-nums text-xl font-medium text-[#eef4f0] xl:text-2xl">
                0
              </span>
              <span className="text-xs text-[#84a495]">{copy.trackersLabel}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
