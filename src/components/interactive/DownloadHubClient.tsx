// OS-aware Download Hub client panel with SSR-safe OS detection, SHA-256 copy, and SmartScreen note.
"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  AlertTriangle,
  Check,
  Copy,
  Download,
  Laptop,
  Mail,
  Monitor,
  Smartphone,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { detectClientOs, type DetectedOs, type PlatformKey } from "@/lib/detectClientOs";
import { siteConfig, type ReleaseInfo, type SiteConfig } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n/config";
import type { DownloadPageCopy } from "@/lib/i18n/pages.types";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export interface DownloadHubClientProps {
  locale: Locale;
  copy: DownloadPageCopy;
  releases?: SiteConfig["releases"];
  contactEmail?: string;
}

const PLATFORM_ORDER: PlatformKey[] = ["windows", "macos", "android", "ios"];

const PLATFORM_ICONS: Record<PlatformKey, typeof Monitor> = {
  windows: Monitor,
  macos: Laptop,
  android: Smartphone,
  ios: Smartphone,
};

export function DownloadHubClient({
  locale,
  copy,
  releases = siteConfig.releases,
  contactEmail = siteConfig.contactEmail,
}: DownloadHubClientProps) {
  const [detectedOs, setDetectedOs] = useState<DetectedOs | null>(null);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const os = detectClientOs(
      window.navigator.userAgent,
      window.navigator.platform,
      window.navigator.maxTouchPoints ?? 0,
    );
    const frameId = window.requestAnimationFrame(() => {
      setDetectedOs(os);
    });
    return () => {
      window.cancelAnimationFrame(frameId);
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const windowsRelease: ReleaseInfo = releases.windows;
  const hasSha256 = Boolean(windowsRelease.sha256 && windowsRelease.sha256.trim().length > 0);
  const showSmartScreen = windowsRelease.status === "live" && windowsRelease.codeSigned === false;

  async function handleCopySha(): Promise<void> {
    if (!windowsRelease.sha256) return;
    if (resetTimerRef.current) {
      clearTimeout(resetTimerRef.current);
    }

    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error("Clipboard API unavailable");
      }
      await navigator.clipboard.writeText(windowsRelease.sha256);
      setCopyState("copied");
      resetTimerRef.current = setTimeout(() => setCopyState("idle"), 2500);
    } catch (error) {
      console.warn("Unable to copy SHA-256 checksum:", error);
      setCopyState("error");
      resetTimerRef.current = setTimeout(() => setCopyState("idle"), 3500);
    }
  }

  return (
    <div className="space-y-10" data-locale={locale}>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {PLATFORM_ORDER.map((platformKey) => {
          const release = releases[platformKey];
          const platformCopy = copy.platforms[platformKey];
          const Icon = PLATFORM_ICONS[platformKey];
          const isDetected = detectedOs === platformKey;
          const isLive = release.status === "live";

          return (
            <motion.div
              key={platformKey}
              initial={false}
              animate={{ y: isDetected ? -2 : 0 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={cn(isLive && "md:col-span-2 lg:col-span-3")}
            >
              <GlassCard
                data-testid={`platform-card-${platformKey}`}
                data-detected-os={isDetected ? "true" : "false"}
                className={cn(
                  "flex h-full flex-col gap-5 p-6",
                  isDetected && "border-[var(--ek-mint)] ring-1 ring-[var(--ek-mint)]",
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--ek-card-border-strong)] bg-[var(--ek-forest)] text-[var(--ek-sprout)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-xl font-semibold text-[var(--ek-text)]">
                        {platformCopy.name}
                      </h2>
                      <p className="text-sm text-[var(--ek-text-secondary)]">
                        {platformCopy.tagline}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {isDetected ? <Badge tone="accent">{copy.detectedBadge}</Badge> : null}
                    <Badge tone={isLive ? "default" : "muted"}>
                      {isLive ? copy.liveBadge : copy.upcomingBadge}
                    </Badge>
                  </div>
                </div>

                <dl className="grid grid-cols-2 gap-4 rounded-xl border border-[var(--ek-divider)] bg-[var(--ek-window)] p-4 text-sm sm:grid-cols-3">
                  <div>
                    <dt className="text-xs text-[var(--ek-text-muted)]">{copy.versionLabel}</dt>
                    <dd className="tabular-nums mt-0.5 font-semibold text-[var(--ek-text)]">
                      {`v${release.version}`}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[var(--ek-text-muted)]">{copy.sizeLabel}</dt>
                    <dd className="tabular-nums mt-0.5 font-semibold text-[var(--ek-text)]">
                      {release.sizeLabel}
                    </dd>
                  </div>
                  {release.ramLabel ? (
                    <div>
                      <dt className="text-xs text-[var(--ek-text-muted)]">{copy.ramLabel}</dt>
                      <dd className="tabular-nums mt-0.5 font-semibold text-[var(--ek-text)]">
                        {release.ramLabel}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                {isLive ? (
                  <div className="mt-auto space-y-4">
                    <div className="flex flex-wrap items-center gap-3">
                      {release.url ? (
                        <a href={release.url} className={buttonClasses("primary", "lg")}>
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>{copy.downloadWindowsBtn}</span>
                        </a>
                      ) : (
                        <Button variant="secondary" size="lg" disabled>
                          {copy.unavailableLabel}
                        </Button>
                      )}
                      {release.releasedAt ? (
                        <span className="tabular-nums text-xs text-[var(--ek-text-muted)]">
                          {`${copy.releasedLabel}: ${release.releasedAt}`}
                        </span>
                      ) : null}
                    </div>

                    {platformKey === "windows" && hasSha256 && windowsRelease.sha256 ? (
                      <div
                        data-testid="sha256-block"
                        className="rounded-xl border border-[var(--ek-card-border)] bg-[var(--ek-window)] p-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wide text-[var(--ek-text-muted)]">
                            {copy.shaLabel}
                          </span>
                          <Button variant="ghost" size="sm" onClick={handleCopySha}>
                            {copyState === "copied" ? (
                              <Check className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" />
                            ) : (
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                            <span>
                              {copyState === "copied" ? copy.copiedSha : copy.copySha}
                            </span>
                          </Button>
                        </div>
                        <code className="tabular-nums mt-2 block break-all rounded-lg bg-[var(--ek-card)] px-3 py-2 font-mono text-xs text-[var(--ek-text-secondary)]">
                          {windowsRelease.sha256}
                        </code>
                        {copyState === "error" ? (
                          <p role="alert" className="mt-2 text-xs text-[var(--ek-text-secondary)]">
                            {copy.copyShaError}
                          </p>
                        ) : null}
                      </div>
                    ) : null}

                    {platformKey === "windows" && showSmartScreen ? (
                      <div
                        data-testid="smartscreen-note"
                        className="flex items-start gap-3 rounded-xl border border-[rgba(217,181,116,0.45)] bg-[var(--ek-window)] p-4 text-sm"
                      >
                        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-[rgba(217,181,116,0.42)] bg-[#2a2214] text-[#f0d399]">
                          <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="space-y-1">
                          <p className="font-semibold text-[var(--ek-text)]">
                            {copy.smartScreenTitle}
                          </p>
                          <p className="leading-relaxed text-[var(--ek-text-secondary)]">
                            {copy.smartScreenBody}
                          </p>
                        </div>
                      </div>
                    ) : null}
                  </div>
                ) : (
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-1">
                    <span className="tabular-nums text-xs text-[var(--ek-text-muted)]">
                      {platformCopy.etaNote}
                    </span>
                    <a href="#waitlist" className={buttonClasses("secondary", "sm")}>
                      {copy.notifyAnchorLabel}
                    </a>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Dedicated #waitlist anchor slot ready for Task 5's WaitlistForm */}
      <section
        id="waitlist"
        aria-labelledby="waitlist-heading"
        className="scroll-mt-24 rounded-3xl border border-[var(--ek-card-border-strong)] bg-[var(--ek-window)] p-6 sm:p-8"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl space-y-2">
            <h2
              id="waitlist-heading"
              className="text-2xl font-semibold tracking-tight text-[var(--ek-text)]"
            >
              {copy.waitlistHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
              {copy.waitlistSubtitle}
            </p>
            <p className="text-xs leading-relaxed text-[var(--ek-text-muted)]">
              {copy.waitlistSlotNote}
            </p>
          </div>
          <a
            href={`mailto:${contactEmail}`}
            className={buttonClasses("secondary", "md", "shrink-0 self-start md:self-auto")}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>{contactEmail}</span>
          </a>
        </div>
      </section>
    </div>
  );
}