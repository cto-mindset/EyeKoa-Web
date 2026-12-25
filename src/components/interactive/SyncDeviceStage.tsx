// Interactive dual-device break simulator sharing one local Wi-Fi countdown and app shield state.
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import {
  Laptop,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  ShieldOff,
  Smartphone,
  Wifi,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { landingEn } from "@/lib/i18n/landing.en";
import type { LandingSyncCopy, SyncAppId } from "@/lib/i18n/landingTypes";
import { Button } from "@/components/ui/Button";

const BREAK_DURATION_SECONDS = 20;
const TICK_INTERVAL_MS = 1000;

const SYNC_APPS: ReadonlyArray<{ id: SyncAppId; label: string }> = [
  { id: "instagram", label: "Instagram" },
  { id: "telegram", label: "Telegram" },
  { id: "tiktok", label: "TikTok" },
  { id: "youtube", label: "YouTube" },
];

const INITIAL_SHIELDED: Readonly<Record<SyncAppId, boolean>> = {
  instagram: true,
  telegram: true,
  tiktok: true,
  youtube: true,
};

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = String(Math.floor(safe / 60)).padStart(2, "0");
  const secs = String(safe % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

export interface SyncDeviceStageProps {
  copy?: LandingSyncCopy;
  className?: string;
}

export function SyncDeviceStage({ copy = landingEn.sync, className }: SyncDeviceStageProps) {
  const [timer, setTimer] = useState({
    secondsLeft: BREAK_DURATION_SECONDS,
    isRunning: false,
  });
  const [shielded, setShielded] = useState<Record<SyncAppId, boolean>>({ ...INITIAL_SHIELDED });

  const { secondsLeft, isRunning } = timer;

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setTimer((prev) => {
        if (!prev.isRunning) return prev;
        if (prev.secondsLeft <= 1) {
          return { secondsLeft: 0, isRunning: false };
        }
        return { secondsLeft: prev.secondsLeft - 1, isRunning: true };
      });
    }, TICK_INTERVAL_MS);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const formatted = formatTimer(secondsLeft);
  const progressRatio = (BREAK_DURATION_SECONDS - secondsLeft) / BREAK_DURATION_SECONDS;
  const shieldedCount = SYNC_APPS.filter((app) => shielded[app.id]).length;
  const isComplete = secondsLeft === 0;
  const statusText = isComplete
    ? copy.breakComplete
    : isRunning
      ? copy.breakActive
      : copy.breakReady;

  const toggleShield = (id: SyncAppId) => {
    setShielded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleRun = () => {
    setTimer((prev) => {
      if (prev.secondsLeft === 0) {
        return { secondsLeft: BREAK_DURATION_SECONDS, isRunning: true };
      }
      return { ...prev, isRunning: !prev.isRunning };
    });
  };

  const handleReset = () => {
    setTimer({ secondsLeft: BREAK_DURATION_SECONDS, isRunning: false });
  };

  return (
    <div className={cn("space-y-6", className)}>
      <div className="ek-glass relative overflow-hidden rounded-3xl p-5 sm:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--ek-card-border-strong)] bg-[var(--ek-forest)] px-3 py-1 text-xs font-medium text-[var(--ek-sprout)]">
            <Wifi className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.localBadge}</span>
          </div>
          <span
            role="status"
            aria-live="polite"
            className="tabular-nums text-xs font-medium text-[var(--ek-text-secondary)]"
          >
            {statusText} · {shieldedCount}/{SYNC_APPS.length} {copy.shieldedAppsCount}
          </span>
        </div>

        <div className="grid items-center gap-6 lg:grid-cols-[minmax(0,1.45fr)_auto_minmax(0,0.85fr)]">
          {/* Simulated Workstation Laptop */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ek-text-muted)]">
              <Laptop className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" />
              <span>{copy.laptopLabel}</span>
            </div>
            <div className="rounded-2xl border border-[rgba(164,210,183,0.28)] bg-[#07100c] p-3 shadow-2xl">
              <div className="flex aspect-[16/10] flex-col items-center justify-center gap-3 rounded-xl border border-[rgba(158,240,200,0.12)] bg-[radial-gradient(circle_at_50%_38%,rgba(63,166,124,0.2),rgba(5,12,9,0.96)_72%)] p-4 text-center">
                <Image
                  src="/images/koala/REST.webp"
                  alt=""
                  width={84}
                  height={84}
                  loading="lazy"
                  className="h-20 w-20 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.55)]"
                />
                <div
                  data-testid="sync-laptop-timer"
                  className="tabular-nums text-4xl font-semibold tracking-tight text-[#def2e7] sm:text-5xl"
                >
                  {formatted}
                </div>
                <p className="text-xs text-[#a2c5b3]">{statusText}</p>
                <div className="h-1.5 w-full max-w-[200px] overflow-hidden rounded-full bg-[rgba(164,210,183,0.16)]">
                  <div
                    className="h-full origin-left bg-[#74b293] transition-transform duration-300"
                    style={{ transform: `scaleX(${progressRatio})` }}
                  />
                </div>
              </div>
            </div>
            <div className="mx-auto h-2 w-4/5 rounded-b-xl bg-[rgba(116,178,147,0.22)]" aria-hidden="true" />
          </div>

          {/* Local Wi-Fi sync bridge connector */}
          <div className="flex items-center justify-center py-1 lg:flex-col lg:px-1" aria-hidden="true">
            <div className="h-px w-10 bg-[var(--ek-card-border-strong)] lg:h-12 lg:w-px" />
            <motion.div
              animate={isRunning ? { scale: [1, 1.08, 1], opacity: [0.85, 1, 0.85] } : { scale: 1, opacity: 0.9 }}
              transition={isRunning ? { duration: 1.8, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }}
              className={cn(
                "mx-2 flex h-10 w-10 items-center justify-center rounded-full border lg:mx-0 lg:my-2",
                isRunning
                  ? "border-[var(--ek-mint)] bg-[var(--ek-forest)] text-[var(--ek-sprout)]"
                  : "border-[var(--ek-card-border-strong)] bg-[var(--ek-card)] text-[var(--ek-text-muted)]",
              )}
            >
              <Wifi className="h-4 w-4" />
            </motion.div>
            <div className="h-px w-10 bg-[var(--ek-card-border-strong)] lg:h-12 lg:w-px" />
          </div>

          {/* Simulated Paired Smartphone */}
          <div className="mx-auto w-full max-w-[260px] space-y-2.5 lg:mx-0">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ek-text-muted)]">
              <Smartphone className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" />
              <span>{copy.phoneLabel}</span>
            </div>
            <div className="rounded-[2rem] border border-[rgba(164,210,183,0.3)] bg-[#060d0a] p-2.5 shadow-2xl">
              <div className="flex flex-col gap-3 rounded-[1.5rem] border border-[rgba(158,240,200,0.12)] bg-[#0a1410] p-4 text-center">
                <div className="mx-auto h-1.5 w-14 rounded-full bg-[rgba(164,210,183,0.2)]" aria-hidden="true" />
                <div className="flex items-center justify-center gap-2.5 pt-1">
                  <Image
                    src="/images/koala/PHONE_REST.webp"
                    alt=""
                    width={48}
                    height={48}
                    loading="lazy"
                    className="h-12 w-12 object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.55)]"
                  />
                  <div className="text-left">
                    <div
                      data-testid="sync-phone-timer"
                      className="tabular-nums text-2xl font-semibold tracking-tight text-[#def2e7]"
                    >
                      {formatted}
                    </div>
                    <p className="text-[11px] text-[#85aa97]">{copy.shieldHeading}</p>
                  </div>
                </div>
                <ul className="space-y-1.5 text-left text-xs">
                  {SYNC_APPS.map((app) => {
                    const isShielded = shielded[app.id];
                    return (
                      <li
                        key={app.id}
                        data-phone-app={app.id}
                        data-shielded={isShielded ? "true" : "false"}
                        className={cn(
                          "flex items-center justify-between rounded-xl border px-2.5 py-1.5 transition-colors",
                          isShielded
                            ? "border-[rgba(116,178,147,0.36)] bg-[rgba(29,58,46,0.68)] text-[#def2e7]"
                            : "border-[rgba(164,210,183,0.12)] bg-[rgba(16,30,24,0.45)] text-[#85aa97]",
                        )}
                      >
                        <span className="font-medium">{app.label}</span>
                        <span className="inline-flex items-center gap-1 text-[11px]">
                          {isShielded ? (
                            <>
                              <ShieldCheck className="h-3 w-3 text-[#9ef0c8]" aria-hidden="true" />
                              {copy.shieldedStatus}
                            </>
                          ) : (
                            <>
                              <ShieldOff className="h-3 w-3" aria-hidden="true" />
                              {copy.allowedStatus}
                            </>
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Controls + Shield Toggle Chips */}
        <div className="mt-7 flex flex-col gap-4 border-t border-[var(--ek-divider)] pt-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="primary" size="sm" onClick={handleToggleRun}>
              {isRunning ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.pauseBreak}</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.startBreak}</span>
                </>
              )}
            </Button>
            <Button variant="secondary" size="sm" onClick={handleReset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{copy.resetBreak}</span>
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label={copy.shieldHeading}>
            {SYNC_APPS.map((app) => {
              const isShielded = shielded[app.id];
              return (
                <button
                  key={app.id}
                  type="button"
                  aria-pressed={isShielded}
                  onClick={() => toggleShield(app.id)}
                  className={cn(
                    "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                    isShielded
                      ? "border-[var(--ek-mint)] bg-[var(--ek-forest)] text-[var(--ek-sprout)]"
                      : "border-[var(--ek-card-border)] bg-[var(--ek-card)] text-[var(--ek-text-secondary)] hover:text-[var(--ek-text)]",
                  )}
                >
                  {isShielded ? (
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" />
                  ) : (
                    <ShieldOff className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{app.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-[var(--ek-text-muted)]">{copy.hint}</p>
    </div>
  );
}
