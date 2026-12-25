// Interactive sandbox contrasting Dynamic Island coding pills against Silent Pause during calls.
"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Code2, Eye, Layers, TerminalSquare, Video, VideoOff } from "lucide-react";
import { cn } from "@/lib/cn";
import { landingEn } from "@/lib/i18n/landing.en";
import type { LabAppId, LandingIslandLabCopy } from "@/lib/i18n/landingTypes";
import { Badge } from "@/components/ui/Badge";

const LAB_APPS: ReadonlyArray<{ id: LabAppId; icon: typeof Code2 }> = [
  { id: "vscode", icon: Code2 },
  { id: "cursor", icon: TerminalSquare },
  { id: "figma", icon: Layers },
  { id: "zoom", icon: Video },
  { id: "meet", icon: Video },
];

export interface DynamicIslandLabProps {
  copy?: LandingIslandLabCopy;
}

export function DynamicIslandLab({ copy = landingEn.featureLab.island }: DynamicIslandLabProps) {
  const [activeApp, setActiveApp] = useState<LabAppId>("vscode");
  const current = copy.apps[activeApp];
  const isSilent = current.isCall;

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-[var(--ek-text)]">{copy.title}</h3>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--ek-text-secondary)]">
          {copy.description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label={copy.selectLabel}>
        {LAB_APPS.map(({ id, icon: Icon }) => {
          const selected = activeApp === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={selected}
              onClick={() => setActiveApp(id)}
              className={cn(
                "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                selected
                  ? "border-[var(--ek-mint)] bg-[var(--ek-mint)] text-[var(--ek-btn-text)]"
                  : "border-[var(--ek-card-border-strong)] bg-[var(--ek-card)] text-[var(--ek-text-secondary)] hover:bg-[var(--ek-forest)] hover:text-[var(--ek-text)]",
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
              <span>{copy.apps[id].name}</span>
            </button>
          );
        })}
      </div>

      {/* Simulated desktop workspace frame */}
      <div className="relative overflow-hidden rounded-2xl border border-[rgba(164,210,183,0.24)] bg-[#07100c] p-4 sm:p-6">
        <div className="flex min-h-[210px] flex-col justify-between rounded-xl border border-[rgba(158,240,200,0.12)] bg-[#0b1712] p-4 sm:min-h-[230px]">
          {/* Top-center overlay zone */}
          <div className="flex min-h-[54px] items-center justify-center">
            <AnimatePresence mode="wait">
              {!isSilent ? (
                <motion.div
                  key="pill"
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex flex-wrap items-center gap-3 rounded-full border border-[rgba(158,240,200,0.34)] bg-[#0f221a] px-4 py-2 shadow-xl"
                >
                  <Image
                    src="/images/koala/PEEK.webp"
                    alt=""
                    width={28}
                    height={28}
                    loading="lazy"
                    className="h-7 w-7 rounded-full border border-[rgba(158,240,200,0.26)] object-cover"
                  />
                  <div className="flex items-center gap-2 text-xs text-[#def2e7]">
                    <Eye className="h-3.5 w-3.5 text-[#9ef0c8]" aria-hidden="true" />
                    <span className="font-medium">{copy.islandCountdownLabel}</span>
                    <span className="tabular-nums rounded-full bg-[#1d3a2e] px-2 py-0.5 font-semibold text-[#a7d5bc]">
                      00:42
                    </span>
                  </div>
                  <span className="hidden text-[11px] text-[#85aa97] sm:inline">
                    {copy.islandCountdownHint}
                  </span>
                </motion.div>
              ) : (
                <motion.div
                  key="silent"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[rgba(217,181,116,0.36)] bg-[#1f1c14] px-4 py-2 text-xs font-medium text-[#f0d399]"
                >
                  <VideoOff className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copy.silentBadge}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Foreground workspace context */}
          <div className="flex flex-wrap items-end justify-between gap-4 border-t border-[rgba(164,210,183,0.1)] pt-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#def2e7]">{current.name}</p>
              <p className="text-xs text-[#a2c5b3]">{current.context}</p>
            </div>
            <div className="flex items-center gap-2">
              {isSilent ? (
                <Image
                  src="/images/koala/PAUSE.webp"
                  alt=""
                  width={36}
                  height={36}
                  loading="lazy"
                  className="h-9 w-9 rounded-xl border border-[rgba(217,181,116,0.3)] object-cover"
                />
              ) : (
                <Badge tone="default" className="border-[rgba(158,240,200,0.28)] bg-[#1d3a2e] text-[#a7d5bc]">
                  {copy.focusSafeNote}
                </Badge>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Live accessible status readout */}
      <div
        role="status"
        aria-live="polite"
        data-island-mode={isSilent ? "silent" : "pill"}
        className={cn(
          "flex flex-col gap-1 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between",
          isSilent
            ? "border-[rgba(185,127,52,0.38)] bg-[#fbf5e8] text-[#3a290b]"
            : "border-[var(--ek-card-border-strong)] bg-[var(--ek-window)] text-[var(--ek-text)]",
        )}
      >
        <span className="text-sm font-semibold">
          {isSilent ? copy.silentModeLabel : copy.pillModeLabel}
        </span>
        <span className={cn("text-xs sm:text-right", isSilent ? "text-[#5c4318]" : "text-[var(--ek-text-secondary)]")}>
          {isSilent ? copy.silentModeSummary : copy.pillModeSummary}
        </span>
      </div>
    </div>
  );
}
