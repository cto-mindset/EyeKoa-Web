// Accessible waitlist submission form with honeypot, inline validation, and honest API feedback.
"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n/config";
import { getWaitlistCopy, type WaitlistCopy, type WaitlistPlatform } from "@/lib/i18n/waitlist";
import { Button } from "@/components/ui/Button";

export interface WaitlistFormProps {
  locale: Locale;
  source: "hero" | "pricing_modal" | "download" | "footer";
  defaultPlatform?: WaitlistPlatform;
  platform?: WaitlistPlatform;
  onPlatformChange?: (platform: WaitlistPlatform) => void;
  earlyBird?: boolean;
  showPlatformSelect?: boolean;
  copy?: WaitlistCopy;
  onSuccess?: () => void;
  className?: string;
}

const PLATFORM_OPTIONS: WaitlistPlatform[] = ["all", "macos", "android", "ios", "windows"];
const BASIC_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormFeedback {
  kind: "validation" | "rate_limit" | "unavailable";
  message: string;
}

function resolveWaitlistError(
  status: number,
  errorCode: string | undefined,
  retryAfterHeader: string | null,
  strings: WaitlistCopy,
): FormFeedback {
  if (status === 400) {
    return {
      kind: errorCode === "invalid_json" ? "unavailable" : "validation",
      message: errorCode === "invalid_json" ? strings.errors.invalidJson : strings.errors.invalidEmail,
    };
  }
  if (status === 429) {
    const retrySec = Number.parseInt(retryAfterHeader ?? "", 10);
    return {
      kind: "rate_limit",
      message:
        Number.isFinite(retrySec) && retrySec > 0
          ? strings.errors.rateLimitedWait.replace("{seconds}", String(retrySec))
          : strings.errors.rateLimited,
    };
  }
  if (status === 503) {
    return { kind: "unavailable", message: strings.errors.notConfigured };
  }
  return { kind: "unavailable", message: strings.errors.upstreamUnavailable };
}

export function WaitlistForm({
  locale,
  source,
  defaultPlatform = "all",
  platform,
  onPlatformChange,
  earlyBird = false,
  showPlatformSelect = true,
  copy,
  onSuccess,
  className,
}: WaitlistFormProps) {
  const strings = copy ?? getWaitlistCopy(locale);
  const emailId = useId();
  const platformId = useId();
  const errorId = useId();
  const isMountedRef = useRef(true);

  const [email, setEmail] = useState("");
  const [internalPlatform, setInternalPlatform] = useState<WaitlistPlatform>(defaultPlatform);
  const [website, setWebsite] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [feedback, setFeedback] = useState<FormFeedback | null>(null);

  const activePlatform = platform ?? internalPlatform;

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  function updatePlatform(next: WaitlistPlatform): void {
    if (onPlatformChange) {
      onPlatformChange(next);
    } else {
      setInternalPlatform(next);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>): Promise<void> {
    event.preventDefault();
    if (isSubmitting) return;

    const trimmedEmail = email.trim();
    if (!trimmedEmail || trimmedEmail.length > 254 || !BASIC_EMAIL_REGEX.test(trimmedEmail)) {
      setSubmitted(false);
      setFeedback({ kind: "validation", message: strings.errors.invalidEmail });
      return;
    }

    setIsSubmitting(true);
    setSubmitted(false);
    setFeedback(null);

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmedEmail,
          locale,
          platformInterest: activePlatform,
          earlyBird,
          source,
          website,
        }),
      });
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!isMountedRef.current) return;

      if (response.ok) {
        setSubmitted(true);
        setEmail("");
        setWebsite("");
        onSuccess?.();
        return;
      }

      setFeedback(
        resolveWaitlistError(response.status, payload?.error, response.headers.get("Retry-After"), strings),
      );
    } catch {
      if (!isMountedRef.current) return;
      setFeedback({ kind: "unavailable", message: strings.errors.networkError });
    } finally {
      if (isMountedRef.current) setIsSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={cn("space-y-4 text-left", className)}
      data-testid="waitlist-form"
    >
      {/* Hidden honeypot input ignored by assistive technologies and keyboard navigation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden opacity-0"
      >
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(event) => setWebsite(event.target.value)}
        />
      </div>

      <div
        className={cn(
          "grid gap-3",
          showPlatformSelect ? "sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]" : "grid-cols-1",
        )}
      >
        <div className="space-y-1.5">
          <label htmlFor={emailId} className="block text-xs font-medium text-[var(--ek-text-secondary)]">
            {strings.emailLabel}
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder={strings.emailPlaceholder}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (feedback) setFeedback(null);
            }}
            aria-invalid={feedback?.kind === "validation"}
            aria-describedby={feedback ? errorId : undefined}
            className={cn(
              "min-h-11 w-full rounded-none border bg-[var(--ek-window)] px-3.5 text-sm text-[var(--ek-text)] placeholder:text-[var(--ek-text-muted)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
              feedback?.kind === "validation" ? "border-amber-400/70" : "border-[var(--ek-card-border-strong)]",
            )}
          />
        </div>

        {showPlatformSelect ? (
          <div className="space-y-1.5">
            <label htmlFor={platformId} className="block text-xs font-medium text-[var(--ek-text-secondary)]">
              {strings.platformLabel}
            </label>
            <select
              id={platformId}
              name="platformInterest"
              value={activePlatform}
              onChange={(event) => updatePlatform(event.target.value as WaitlistPlatform)}
              className="min-h-11 w-full rounded-none border border-[var(--ek-card-border-strong)] bg-[var(--ek-window)] px-3 text-sm text-[var(--ek-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]"
            >
              {PLATFORM_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {strings.platforms[option]}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>

      {feedback ? (
        <div
          id={errorId}
          role="alert"
          className="space-y-2 rounded-sm border border-amber-400/40 bg-amber-500/10 p-3 text-xs leading-relaxed text-[var(--ek-text)]"
        >
          <p className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
            <span>{feedback.message}</span>
          </p>
          {feedback.kind === "unavailable" ? (
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--ek-sprout)] underline-offset-4 hover:underline"
            >
              <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{strings.contactLinkLabel}</span>
            </a>
          ) : null}
        </div>
      ) : null}

      {submitted ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-2.5 rounded-sm border border-[var(--ek-mint)]/50 bg-[var(--ek-forest)]/60 p-3 text-xs leading-relaxed text-[var(--ek-text)]"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ek-mint)]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[var(--ek-text)]">{strings.successTitle}</p>
            <p className="mt-0.5 text-[var(--ek-text-secondary)]">{strings.successBody}</p>
          </div>
        </div>
      ) : null}

      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[var(--ek-text-muted)]">{strings.privacyNote}</p>
        <Button
          type="submit"
          variant="primary"
          size="md"
          disabled={isSubmitting}
          className="w-full max-w-full shrink-0 whitespace-normal text-center sm:w-auto"
        >
          {isSubmitting ? (
            <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
          ) : (
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{isSubmitting ? strings.submittingLabel : strings.submitLabel}</span>
        </Button>
      </div>
    </form>
  );
}
