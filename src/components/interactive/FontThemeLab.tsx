// Interactive typography and theme lab synced directly to EyeKoa's usePreferencesStore.
"use client";

import { Check, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { landingEn } from "@/lib/i18n/landing.en";
import type { LandingFontLabCopy } from "@/lib/i18n/landingTypes";
import {
  COMFORT_FONTS,
  usePreferencesStore,
  type ComfortFont,
} from "@/store/usePreferencesStore";

const FONT_STACK_MAP: Record<ComfortFont, string> = {
  figtree: '"Figtree Variable", "Figtree", system-ui, sans-serif',
  atkinson: '"Atkinson Hyperlegible Next Variable", "Atkinson Hyperlegible Next", system-ui, sans-serif',
  plex: '"IBM Plex Sans Variable", "IBM Plex Sans", system-ui, sans-serif',
  nunito: '"Nunito Sans Variable", "Nunito Sans", system-ui, sans-serif',
  manrope: '"Manrope Variable", "Manrope", system-ui, sans-serif',
  system: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI Variable", system-ui, sans-serif',
};

export interface FontThemeLabProps {
  copy?: LandingFontLabCopy;
}

export function FontThemeLab({ copy = landingEn.featureLab.fonts }: FontThemeLabProps) {
  const font = usePreferencesStore((state) => state.font);
  const theme = usePreferencesStore((state) => state.theme);
  const setFont = usePreferencesStore((state) => state.setFont);
  const setTheme = usePreferencesStore((state) => state.setTheme);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h3 className="text-xl font-semibold text-[var(--ek-text)]">{copy.title}</h3>
        <p className="max-w-2xl text-sm leading-relaxed text-[var(--ek-text-secondary)]">
          {copy.description}
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)]">
        <div className="space-y-5">
          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[var(--ek-text-muted)]">{copy.fontLabel}</p>
            <div className="grid gap-2 sm:grid-cols-2" role="group" aria-label={copy.fontLabel}>
              {COMFORT_FONTS.map((fontId) => {
                const selected = font === fontId;
                const info = copy.fonts[fontId];
                return (
                  <button
                    key={fontId}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setFont(fontId)}
                    style={{ fontFamily: FONT_STACK_MAP[fontId] }}
                    className={cn(
                      "flex min-h-14 cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                      selected
                        ? "border-[var(--ek-mint)] bg-[var(--ek-forest)] text-[var(--ek-text)]"
                        : "border-[var(--ek-card-border)] bg-[var(--ek-card)] text-[var(--ek-text-secondary)] hover:border-[var(--ek-card-border-strong)] hover:text-[var(--ek-text)]",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-[var(--ek-text)]">
                        {info.label}
                      </span>
                      <span className="block truncate text-xs text-[var(--ek-text-muted)]">
                        {info.note}
                      </span>
                    </span>
                    {selected ? (
                      <Check className="h-4 w-4 shrink-0 text-[var(--ek-mint)]" aria-hidden="true" />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-medium text-[var(--ek-text-muted)]">{copy.themeLabel}</p>
            <div className="flex flex-wrap gap-2" role="group" aria-label={copy.themeLabel}>
              <button
                type="button"
                aria-pressed={theme === "dark"}
                onClick={() => setTheme("dark")}
                className={cn(
                  "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                  theme === "dark"
                    ? "border-[var(--ek-mint)] bg-[var(--ek-mint)] text-[var(--ek-btn-text)]"
                    : "border-[var(--ek-card-border-strong)] bg-[var(--ek-card)] text-[var(--ek-text-secondary)] hover:text-[var(--ek-text)]",
                )}
              >
                <Moon className="h-4 w-4" aria-hidden="true" />
                <span>{copy.darkTheme}</span>
              </button>
              <button
                type="button"
                aria-pressed={theme === "light"}
                onClick={() => setTheme("light")}
                className={cn(
                  "inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                  theme === "light"
                    ? "border-[var(--ek-mint)] bg-[var(--ek-mint)] text-[var(--ek-btn-text)]"
                    : "border-[var(--ek-card-border-strong)] bg-[var(--ek-card)] text-[var(--ek-text-secondary)] hover:text-[var(--ek-text)]",
                )}
              >
                <Sun className="h-4 w-4" aria-hidden="true" />
                <span>{copy.lightTheme}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live calm reading specimen */}
        <div
          className="flex flex-col justify-between gap-6 rounded-2xl border border-[var(--ek-card-border-strong)] bg-[var(--ek-window)] p-6"
          style={{ fontFamily: FONT_STACK_MAP[font] }}
        >
          <div className="space-y-3">
            <p className="text-xs font-medium text-[var(--ek-mint)]">{copy.previewEyebrow}</p>
            <h4 className="text-2xl font-semibold leading-tight tracking-tight text-[var(--ek-text)] sm:text-3xl">
              {copy.previewHeadline}
            </h4>
            <p className="max-w-prose text-sm leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.previewBody}
            </p>
          </div>
          <p className="tabular-nums border-t border-[var(--ek-divider)] pt-4 text-xs text-[var(--ek-text-muted)]">
            {copy.previewMeta}
          </p>
        </div>
      </div>
    </div>
  );
}
