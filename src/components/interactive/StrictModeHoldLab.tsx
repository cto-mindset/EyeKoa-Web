// Interactive Strict Mode lab with real 5-second press-and-hold SVG progress ring.
"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Lock, RotateCcw, Shield, ShieldAlert } from "lucide-react";
import { cn } from "@/lib/cn";
import { landingEn } from "@/lib/i18n/landing.en";
import type { LandingStrictLabCopy, StrictLevel } from "@/lib/i18n/landingTypes";
import { Button } from "@/components/ui/Button";

const HOLD_DURATION_MS = 5000;
const HOLD_TICK_MS = 50;
const RING_RADIUS = 38;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const STRICT_LEVELS: readonly StrictLevel[] = ["mild", "strict", "uncompromising"];

export interface StrictModeHoldLabProps {
  copy?: LandingStrictLabCopy;
}

export function StrictModeHoldLab({ copy = landingEn.featureLab.strict }: StrictModeHoldLabProps) {
  const [level, setLevel] = useState<StrictLevel>("strict");
  const [breakState, setBreakState] = useState<"active" | "skipped">("active");
  const [holdElapsedMs, setHoldElapsedMs] = useState(0);
  const [isHolding, setIsHolding] = useState(false);

  const timerRef = useRef<number | null>(null);
  const elapsedRef = useRef(0);

  const clearHoldTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const cancelHold = useCallback(() => {
    clearHoldTimer();
    elapsedRef.current = 0;
    setIsHolding(false);
    setHoldElapsedMs(0);
  }, [clearHoldTimer]);

  const startHold = useCallback(() => {
    if (level !== "strict" || breakState === "skipped" || timerRef.current !== null) return;
    elapsedRef.current = 0;
    setIsHolding(true);
    setHoldElapsedMs(0);

    timerRef.current = window.setInterval(() => {
      const next = elapsedRef.current + HOLD_TICK_MS;
      elapsedRef.current = next;
      if (next >= HOLD_DURATION_MS) {
        clearHoldTimer();
        setHoldElapsedMs(HOLD_DURATION_MS);
        setIsHolding(false);
        setBreakState("skipped");
      } else {
        setHoldElapsedMs(next);
      }
    }, HOLD_TICK_MS);
  }, [breakState, clearHoldTimer, level]);

  useEffect(() => clearHoldTimer, [clearHoldTimer]);

  const selectLevel = (nextLevel: StrictLevel) => {
    cancelHold();
    setLevel(nextLevel);
    setBreakState("active");
  };

  const resetPreview = () => {
    cancelHold();
    setBreakState("active");
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.repeat) return;
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      startHold();
    }
  };

  const handleKeyUp = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === " " || event.key === "Enter") {
      event.preventDefault();
      if (breakState !== "skipped") cancelHold();
    }
  };

  const progressPercent = Math.min(100, Math.round((holdElapsedMs / HOLD_DURATION_MS) * 100));
  const strokeOffset = RING_CIRCUMFERENCE * (1 - progressPercent / 100);
  const secondsRemaining = Math.max(0, (HOLD_DURATION_MS - holdElapsedMs) / 1000).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-[var(--ek-text)]">{copy.title}</h3>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--ek-text-secondary)]">
          {copy.description}
        </p>
      </div>

      {/* Mode segmented selector */}
      <div className="flex flex-wrap gap-2" role="group" aria-label={copy.modeSelectorLabel}>
        {STRICT_LEVELS.map((modeId) => {
          const active = level === modeId;
          return (
            <button
              key={modeId}
              type="button"
              aria-pressed={active}
              onClick={() => selectLevel(modeId)}
              className={cn(
                "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                active
                  ? "border-[var(--ek-mint)] bg-[var(--ek-mint)] text-[var(--ek-btn-text)]"
                  : "border-[var(--ek-card-border-strong)] bg-[var(--ek-card)] text-[var(--ek-text-secondary)] hover:bg-[var(--ek-forest)] hover:text-[var(--ek-text)]",
              )}
            >
              {modeId === "mild" ? (
                <Shield className="h-4 w-4" aria-hidden="true" />
              ) : modeId === "strict" ? (
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Lock className="h-4 w-4" aria-hidden="true" />
              )}
              <span>{copy.modes[modeId].label}</span>
            </button>
          );
        })}
      </div>

      {/* Simulated break protection stage */}
      <div className="grid items-center gap-6 rounded-2xl border border-[var(--ek-card-border-strong)] bg-[var(--ek-window)] p-6 md:grid-cols-[minmax(0,1fr)_auto]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Image
              src={breakState === "skipped" ? "/images/koala/PAUSE.webp" : "/images/koala/STRICT_BLOCK.webp"}
              alt=""
              width={56}
              height={56}
              loading="lazy"
              className="h-14 w-14 shrink-0 object-contain drop-shadow-[0_8px_14px_rgba(13,31,24,0.18)]"
            />
            <div className="space-y-1">
              <div
                data-testid="strict-break-state"
                data-break-state={breakState}
                role="status"
                aria-live="polite"
                className={cn(
                  "text-base font-semibold",
                  breakState === "skipped" ? "text-[var(--ek-sprout)]" : "text-[var(--ek-text)]",
                )}
              >
                {breakState === "skipped" ? copy.skippedStateLabel : copy.activeStateLabel}
              </div>
              <p className="text-xs leading-relaxed text-[var(--ek-text-secondary)]">
                {copy.modes[level].summary}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            {breakState === "skipped" ? (
              <Button variant="secondary" size="sm" onClick={resetPreview}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{copy.resetBtn}</span>
              </Button>
            ) : level === "mild" ? (
              <Button variant="primary" size="md" onClick={() => setBreakState("skipped")}>
                {copy.mildSkipBtn}
              </Button>
            ) : level === "strict" ? (
              <button
                type="button"
                onPointerDown={(event) => {
                  if (event.button > 0) return;
                  startHold();
                }}
                onPointerUp={cancelHold}
                onPointerLeave={() => {
                  if (isHolding) cancelHold();
                }}
                onPointerCancel={cancelHold}
                onKeyDown={handleKeyDown}
                onKeyUp={handleKeyUp}
                onBlur={cancelHold}
                className={cn(
                  "inline-flex min-h-12 cursor-pointer touch-none select-none items-center gap-2 rounded-full border border-[var(--ek-mint)] px-6 py-3 text-sm font-semibold transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                  isHolding
                    ? "bg-[var(--ek-mint)] text-[var(--ek-btn-text)] hover:bg-[var(--ek-mint)]"
                    : "bg-[var(--ek-forest)] text-[var(--ek-sprout)] hover:bg-[var(--ek-sage)]",
                )}
              >
                <ShieldAlert className="h-4 w-4" aria-hidden="true" />
                <span>{isHolding ? copy.strictHoldingBtn : copy.strictHoldBtn}</span>
              </button>
            ) : (
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ek-card-border)] bg-[var(--ek-card)] px-5 py-2.5 text-sm font-medium text-[var(--ek-text-muted)]">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{copy.uncompromisingBtn}</span>
              </div>
            )}
          </div>

          {level === "strict" ? (
            <p className="text-xs text-[var(--ek-text-muted)]">{copy.strictHint}</p>
          ) : level === "uncompromising" ? (
            <p className="text-xs text-[var(--ek-text-muted)]">{copy.lockedNotice}</p>
          ) : null}
        </div>

        {/* SVG Hold Progress Ring */}
        <div
          data-testid="strict-hold-progress"
          data-progress={String(progressPercent)}
          className="relative mx-auto flex h-24 w-24 items-center justify-center"
        >
          <svg viewBox="0 0 96 96" className="h-24 w-24 -rotate-90" aria-hidden="true">
            <circle
              cx="48"
              cy="48"
              r={RING_RADIUS}
              fill="none"
              stroke="var(--ek-divider)"
              strokeWidth="6"
            />
            <circle
              cx="48"
              cy="48"
              r={RING_RADIUS}
              fill="none"
              stroke="var(--ek-mint)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={RING_CIRCUMFERENCE}
              strokeDashoffset={strokeOffset}
            />
          </svg>
          <div className="tabular-nums absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-sm font-semibold text-[var(--ek-text)]">{progressPercent}%</span>
            {level === "strict" && breakState === "active" ? (
              <span className="text-[10px] text-[var(--ek-text-muted)]">{secondsRemaining}s</span>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
