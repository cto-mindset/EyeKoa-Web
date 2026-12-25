// Transparent pricing cards with Paddle Express Checkout readiness and honest Early Bird preview state.
"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Check, CreditCard, Download, Mail, ShieldCheck, Smartphone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n/config";
import type { PricingPageCopy } from "@/lib/i18n/pages.types";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export interface PricingCardsClientProps {
  locale: Locale;
  copy: PricingPageCopy;
}

export function PricingCardsClient({ locale, copy }: PricingCardsClientProps) {
  const [showPreviewNotice, setShowPreviewNotice] = useState(false);
  const previewNoticeId = useId();
  const pricing = siteConfig.pricing;
  const liveCheckoutEnabled = siteConfig.features.liveCheckoutEnabled;
  const contactEmail = siteConfig.contactEmail;

  return (
    <div className="space-y-8">
      <div className="grid gap-6 lg:grid-cols-2">
        {/* EyeKoa Desktop Free Tier */}
        <GlassCard variant="soft" className="flex h-full flex-col gap-6 p-6 sm:p-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-semibold text-[var(--ek-text)]">{copy.free.name}</h2>
              <Badge tone="default">{copy.free.badge}</Badge>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="tabular-nums text-5xl font-semibold tracking-tight text-[var(--ek-text)]">
                {`$${pricing.free.priceUsd}`}
              </span>
              <span className="text-sm text-[var(--ek-text-muted)]">{copy.free.billingLabel}</span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.free.description}
            </p>
          </div>

          <ul className="space-y-3 border-t border-[var(--ek-divider)] pt-6 text-sm text-[var(--ek-text-secondary)]">
            {copy.free.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ek-mint)]"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-2">
            <Link
              href={`/${locale}/download`}
              className={buttonClasses(
                "secondary",
                "lg",
                "w-full max-w-full whitespace-normal text-center",
              )}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{copy.free.cta}</span>
            </Link>
          </div>
        </GlassCard>

        {/* Companion Pro Early Bird Tier */}
        <GlassCard className="flex h-full flex-col gap-6 border-[var(--ek-mint)] p-6 ring-1 ring-[var(--ek-mint)] sm:p-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-2xl font-semibold text-[var(--ek-text)]">{copy.pro.name}</h2>
              <Badge tone="accent">{copy.pro.badge}</Badge>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="tabular-nums text-5xl font-semibold tracking-tight text-[var(--ek-text)]">
                {`$${pricing.pro.priceUsd}`}
              </span>
              <span className="text-sm text-[var(--ek-text-muted)]">{copy.pro.billingLabel}</span>
            </div>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.pro.description}
            </p>
          </div>

          <ul className="space-y-3 border-t border-[var(--ek-divider)] pt-6 text-sm text-[var(--ek-text-secondary)]">
            {copy.pro.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2.5">
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ek-mint)]"
                  aria-hidden="true"
                />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* Paddle Billing Express Checkout readiness strip (Task 5 wires getPaymentAdapter + EarlyBirdModal) */}
          <div className="rounded-2xl border border-[var(--ek-card-border)] bg-[var(--ek-window)] p-4">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--ek-text)]">
              <ShieldCheck className="h-4 w-4 text-[var(--ek-mint)]" aria-hidden="true" />
              <span>{copy.expressBadgeTitle}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="muted">
                <Smartphone className="h-3 w-3" aria-hidden="true" />
                <span>{copy.paymentMethods.googlePay}</span>
              </Badge>
              <Badge tone="muted">
                <Smartphone className="h-3 w-3" aria-hidden="true" />
                <span>{copy.paymentMethods.applePay}</span>
              </Badge>
              <Badge tone="muted">
                <CreditCard className="h-3 w-3" aria-hidden="true" />
                <span>{copy.paymentMethods.cards}</span>
              </Badge>
              <Badge tone="default">{copy.paymentMethods.mor}</Badge>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--ek-text-muted)]">
              {liveCheckoutEnabled ? copy.liveCheckoutHint : copy.expressBadgeNote}
            </p>
          </div>

          <div className="mt-auto space-y-3 pt-2">
            <Button
              variant="primary"
              size="lg"
              className="w-full max-w-full whitespace-normal text-center"
              aria-expanded={showPreviewNotice}
              aria-controls={previewNoticeId}
              onClick={() => setShowPreviewNotice((prev) => !prev)}
            >
              <span>{copy.pro.cta}</span>
            </Button>

            <AnimatePresence initial={false}>
              {showPreviewNotice ? (
                <motion.div
                  id={previewNoticeId}
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-3 rounded-2xl border border-[var(--ek-card-border-strong)] bg-[var(--ek-window)] p-4 text-sm"
                >
                  <p className="font-semibold text-[var(--ek-text)]">{copy.previewNoticeTitle}</p>
                  <p className="leading-relaxed text-[var(--ek-text-secondary)]">
                    {copy.previewNoticeBody}
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <Link
                      href={`/${locale}/download#waitlist`}
                      className={buttonClasses(
                        "secondary",
                        "sm",
                        "max-w-full whitespace-normal text-center",
                      )}
                    >
                      {copy.previewNoticeCta}
                    </Link>
                    <a
                      href={`mailto:${contactEmail}`}
                      className={buttonClasses(
                        "ghost",
                        "sm",
                        "max-w-full whitespace-normal break-all text-center",
                      )}
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{copy.previewNoticeContactLabel}</span>
                    </a>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}