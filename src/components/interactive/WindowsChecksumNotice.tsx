// Windows SHA-256 copy-to-clipboard block and early-build SmartScreen guidance notice.
"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, Check, Copy } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import type { DownloadPageCopy } from "@/lib/i18n/pages.types";
import { Button } from "@/components/ui/Button";

export interface WindowsChecksumNoticeProps {
  copy: DownloadPageCopy;
}

export function WindowsChecksumNotice({ copy }: WindowsChecksumNoticeProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (resetTimerRef.current) {
        clearTimeout(resetTimerRef.current);
      }
    };
  }, []);

  const windowsRelease = siteConfig.releases.windows;
  const hasSha256 = Boolean(windowsRelease.sha256 && windowsRelease.sha256.trim().length > 0);
  const showSmartScreen = windowsRelease.status === "live" && windowsRelease.codeSigned === false;

  if (!hasSha256 && !showSmartScreen) {
    return null;
  }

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
      if (!mountedRef.current) return;
      setCopyState("copied");
      resetTimerRef.current = setTimeout(() => {
        if (mountedRef.current) setCopyState("idle");
      }, 2500);
    } catch (error) {
      console.warn("Unable to copy SHA-256 checksum:", error);
      if (!mountedRef.current) return;
      setCopyState("error");
      resetTimerRef.current = setTimeout(() => {
        if (mountedRef.current) setCopyState("idle");
      }, 3500);
    }
  }

  return (
    <>
      {hasSha256 && windowsRelease.sha256 ? (
        <div
          data-testid="sha256-block"
          className="rounded-sm border border-[var(--ek-divider)] bg-[var(--ek-window)] p-4"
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
              <span>{copyState === "copied" ? copy.copiedSha : copy.copySha}</span>
            </Button>
          </div>
          <code className="tabular-nums mt-2 block break-all rounded-sm border border-[var(--ek-divider)] bg-[var(--ek-void)] px-3 py-2 font-mono text-xs text-[var(--ek-text-secondary)]">
            {windowsRelease.sha256}
          </code>
          {copyState === "error" ? (
            <p role="alert" className="mt-2 text-xs text-[var(--ek-text-secondary)]">
              {copy.copyShaError}
            </p>
          ) : null}
        </div>
      ) : null}

      {showSmartScreen ? (
        <div
          data-testid="smartscreen-note"
          className="flex items-start gap-3.5 rounded-sm border border-[var(--ek-amber-border)] bg-[var(--ek-amber-bg)] p-4 text-sm"
        >
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-[var(--ek-amber-border)] bg-[var(--ek-window)] text-[var(--ek-amber-text)]">
            <AlertTriangle className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="space-y-1">
            <p className="font-semibold text-[var(--ek-text)]">{copy.smartScreenTitle}</p>
            <p className="leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.smartScreenBody}
            </p>
          </div>
        </div>
      ) : null}
    </>
  );
}