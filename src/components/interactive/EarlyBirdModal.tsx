// Accessible Early Bird Companion Pro reservation dialog embedding WaitlistForm.
"use client";

import { useEffect, useId, useRef } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Mail, ShieldCheck, X } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n/config";
import { getWaitlistCopy, type WaitlistCopy } from "@/lib/i18n/waitlist";
import { WaitlistForm } from "@/components/interactive/WaitlistForm";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export interface EarlyBirdModalProps {
  id: string;
  open: boolean;
  locale: Locale;
  onClose: () => void;
  copy?: WaitlistCopy;
}

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([tabindex='-1'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export function EarlyBirdModal({ id, open, locale, onClose, copy }: EarlyBirdModalProps) {
  const strings = copy ?? getWaitlistCopy(locale);
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const frameId = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    function handleKeyDown(event: KeyboardEvent): void {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => el.offsetParent !== null || el === document.activeElement);

        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(frameId);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocusRef.current?.focus();
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            ref={dialogRef}
            id={id}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descriptionId}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-xl max-h-[90vh] overflow-y-auto"
          >
            <GlassCard className="space-y-5 border-[var(--ek-card-border-strong)] p-6 shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <Badge tone="accent">{strings.modal.badge}</Badge>
                  <h2
                    id={titleId}
                    className="text-2xl font-semibold tracking-tight text-[var(--ek-text)]"
                  >
                    {strings.modal.title}
                  </h2>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label={strings.modal.closeLabel}
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--ek-card-border-strong)] bg-[var(--ek-window)] text-[var(--ek-text-secondary)] transition-colors hover:border-[var(--ek-mint)] hover:text-[var(--ek-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]"
                >
                  <X className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>

              <div className="space-y-2.5 text-sm leading-relaxed text-[var(--ek-text-secondary)]">
                <p id={descriptionId}>{strings.modal.description}</p>
                <p className="tabular-nums font-semibold text-[var(--ek-sprout)]">
                  {strings.modal.priceLabel}
                </p>
              </div>

              <div className="flex items-start gap-2.5 rounded-xl border border-[var(--ek-divider)] bg-[var(--ek-window)] p-3.5 text-xs leading-relaxed text-[var(--ek-text-muted)]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ek-mint)]"
                  aria-hidden="true"
                />
                <span>{strings.modal.paymentNote}</span>
              </div>

              <WaitlistForm
                locale={locale}
                source="pricing_modal"
                defaultPlatform="all"
                earlyBird={true}
                showPlatformSelect={true}
                copy={strings}
              />

              <div className="border-t border-[var(--ek-divider)] pt-4">
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-sprout)]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{strings.modal.directContactLabel}</span>
                </a>
              </div>
            </GlassCard>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
