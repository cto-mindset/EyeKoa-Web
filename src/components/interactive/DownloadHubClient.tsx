// OS-aware Download Hub client panel with SSR-safe OS detection and waitlist slot.
"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Download, Laptop, Mail, Monitor, Smartphone } from "lucide-react";
import { cn } from "@/lib/cn";
import { detectClientOs, type DetectedOs, type PlatformKey } from "@/lib/detectClientOs";
import { siteConfig } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n/config";
import type { DownloadPageCopy } from "@/lib/i18n/pages.types";
import type { WaitlistPlatform } from "@/lib/i18n/waitlist";
import { WaitlistForm } from "@/components/interactive/WaitlistForm";
import { WindowsChecksumNotice } from "@/components/interactive/WindowsChecksumNotice";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export interface DownloadHubClientProps {
  locale: Locale;
  copy: DownloadPageCopy;
}

const PLATFORM_ORDER: PlatformKey[] = ["windows", "macos", "android", "ios"];

const PLATFORM_ICONS: Record<PlatformKey, typeof Monitor> = {
  windows: Monitor,
  macos: Laptop,
  android: Smartphone,
  ios: Smartphone,
};

export function DownloadHubClient({ locale, copy }: DownloadHubClientProps) {
  const [detectedOs, setDetectedOs] = useState<DetectedOs | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<WaitlistPlatform>("macos");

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
    };
  }, []);

  const releases = siteConfig.releases;
  const contactEmail = siteConfig.contactEmail;

  return (
    <div className="space-y-10" data-locale={locale}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                  "flex h-full flex-col transition-colors duration-200",
                  isLive
                    ? "gap-6 border-[var(--ek-card-border-strong)] p-6 sm:p-9"
                    : "gap-5 p-6 hover:border-[var(--ek-card-border-strong)] sm:p-7",
                  (isDetected || isLive) && "border-t-2 border-t-[var(--ek-mint)]",
                )}
              >
                {isLive ? (
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-[var(--ek-card-border)] bg-[var(--ek-forest)] text-[var(--ek-sprout)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ek-text)]">
                          {platformCopy.name}
                        </h2>
                        <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
                          {platformCopy.tagline}
                        </p>
                      </div>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-2">
                      {isDetected ? <Badge tone="accent">{copy.detectedBadge}</Badge> : null}
                      <Badge tone="default">{copy.liveBadge}</Badge>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[var(--ek-card-border)] bg-[var(--ek-forest)] text-[var(--ek-sprout)]">
                          <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                        </span>
                        <h2 className="font-display truncate text-xl font-medium tracking-[-0.02em] text-[var(--ek-text)]">
                          {platformCopy.name}
                        </h2>
                      </div>
                      <div className="flex shrink-0 flex-wrap items-center justify-end gap-1.5">
                        {isDetected ? <Badge tone="accent">{copy.detectedBadge}</Badge> : null}
                        <Badge tone="muted">{copy.upcomingBadge}</Badge>
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
                      {platformCopy.tagline}
                    </p>
                  </div>
                )}

                <dl
                  className={cn(
                    "grid grid-cols-2 gap-6 border-y border-[var(--ek-divider)] py-5 text-sm",
                    release.ramLabel ? "sm:grid-cols-3" : "sm:grid-cols-2",
                  )}
                >
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ek-text-muted)]">
                      {copy.versionLabel}
                    </dt>
                    <dd className="font-display tabular-nums mt-1 text-lg font-medium text-[var(--ek-text)]">
                      {`v${release.version}`}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ek-text-muted)]">
                      {copy.sizeLabel}
                    </dt>
                    <dd className="font-display tabular-nums mt-1 text-lg font-medium text-[var(--ek-text)]">
                      {release.sizeLabel}
                    </dd>
                  </div>
                  {release.ramLabel ? (
                    <div>
                      <dt className="text-[11px] font-medium uppercase tracking-[0.08em] text-[var(--ek-text-muted)]">
                        {copy.ramLabel}
                      </dt>
                      <dd className="font-display tabular-nums mt-1 text-lg font-medium text-[var(--ek-text)]">
                        {release.ramLabel}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                {isLive ? (
                  <div className="mt-auto space-y-5">
                    <div className="flex flex-wrap items-center gap-4">
                      {release.url ? (
                        <a
                          href={release.url}
                          className={buttonClasses(
                            "primary",
                            "lg",
                            "max-w-full whitespace-normal text-center",
                          )}
                        >
                          <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                          <span>{copy.downloadWindowsBtn}</span>
                        </a>
                      ) : (
                        <Button
                          variant="secondary"
                          size="lg"
                          disabled
                          className="max-w-full whitespace-normal text-center"
                        >
                          {copy.unavailableLabel}
                        </Button>
                      )}
                      {release.releasedAt ? (
                        <span className="tabular-nums text-xs text-[var(--ek-text-muted)]">
                          {`${copy.releasedLabel}: ${release.releasedAt}`}
                        </span>
                      ) : null}
                    </div>

                    {platformKey === "windows" ? <WindowsChecksumNotice copy={copy} /> : null}
                  </div>
                ) : (
                  <div className="mt-auto flex flex-col gap-3 pt-1">
                    <span className="tabular-nums text-xs text-[var(--ek-text-muted)]">
                      {platformCopy.etaNote}
                    </span>
                    <a
                      href="#waitlist"
                      onClick={() => setSelectedPlatform(platformKey)}
                      className={buttonClasses(
                        "secondary",
                        "sm",
                        "w-full max-w-full whitespace-normal text-center",
                      )}
                    >
                      {copy.notifyAnchorLabel}
                    </a>
                  </div>
                )}
              </GlassCard>
            </motion.div>
          );
        })}
      </div>

      {/* Dedicated #waitlist section hosting live platform notification WaitlistForm */}
      <section
        id="waitlist"
        aria-labelledby="waitlist-heading"
        className="scroll-mt-24 space-y-6 rounded-sm border border-[var(--ek-card-border-strong)] bg-[var(--ek-card-strong)] p-6 shadow-[var(--ek-card-shadow)] sm:p-10"
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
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
            className={buttonClasses(
              "secondary",
              "md",
              "max-w-full shrink-0 self-start whitespace-normal break-all text-center md:self-auto",
            )}
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{contactEmail}</span>
          </a>
        </div>

        <div className="border-t border-[var(--ek-divider)] pt-6">
          <WaitlistForm
            locale={locale}
            source="download"
            platform={selectedPlatform}
            onPlatformChange={setSelectedPlatform}
            showPlatformSelect={true}
          />
        </div>
      </section>
    </div>
  );
}