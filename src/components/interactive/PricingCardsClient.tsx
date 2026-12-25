// Transparent pricing cards wired to Paddle Express Checkout adapter and Early Bird modal.
"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Check,
  CreditCard,
  Download,
  Loader2,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { getPaymentAdapter } from "@/lib/payments/getPaymentAdapter";
import type { Locale } from "@/lib/i18n/config";
import type { PricingPageCopy } from "@/lib/i18n/pages.types";
import { EarlyBirdModal } from "@/components/interactive/EarlyBirdModal";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClasses } from "@/components/ui/Button";
import { GlassCard } from "@/components/ui/GlassCard";

export interface PricingCardsClientProps {
  locale: Locale;
  copy: PricingPageCopy;
}

export function PricingCardsClient({ locale, copy }: PricingCardsClientProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLaunchingCheckout, setIsLaunchingCheckout] = useState(false);
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const earlyBirdModalId = useId();
  const isMountedRef = useRef(true);

  const pricing = siteConfig.pricing;
  const liveCheckoutEnabled = siteConfig.features.liveCheckoutEnabled;

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  async function handleProAction(): Promise<void> {
    if (isLaunchingCheckout) return;
    setCheckoutError(null);
    setIsLaunchingCheckout(true);

    try {
      const adapter = getPaymentAdapter();
      const result = await adapter.openCheckout({
        planId: pricing.pro.id,
        locale,
      });

      if (!isMountedRef.current) return;

      if (result.status === "preview_modal") {
        setIsModalOpen(true);
        return;
      }

      if (result.status === "error") {
        setCheckoutError(result.message ?? copy.previewNoticeBody);
      }
    } catch {
      if (!isMountedRef.current) return;
      setCheckoutError(copy.previewNoticeBody);
    } finally {
      if (isMountedRef.current) {
        setIsLaunchingCheckout(false);
      }
    }
  }

  return (
    <div className="space-y-8">
      <div className="grid items-stretch gap-6 lg:grid-cols-2 lg:gap-8">
        {/* EyeKoa Desktop Free Tier */}
        <GlassCard variant="soft" className="flex h-full flex-col gap-7 bg-[var(--ek-card-strong)] p-7 sm:p-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ek-text)]">
                {copy.free.name}
              </h2>
              <Badge tone="default">{copy.free.badge}</Badge>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-display tabular-nums text-5xl font-medium tracking-[-0.04em] text-[var(--ek-text)] sm:text-6xl">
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

          <div className="mt-auto pt-4">
            <Link
              href={`/${locale}/download`}
              className={buttonClasses(
                "secondary",
                "lg",
                "w-full max-w-full whitespace-normal text-center",
              )}
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{copy.free.cta}</span>
            </Link>
          </div>
        </GlassCard>

        {/* Companion Pro Early Bird Tier */}
        <GlassCard className="flex h-full flex-col gap-7 border-[var(--ek-mint)]/55 border-t-2 border-t-[var(--ek-mint)] p-7 sm:p-10">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ek-text)]">
                {copy.pro.name}
              </h2>
              <Badge tone="accent">{copy.pro.badge}</Badge>
            </div>
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="font-display tabular-nums text-5xl font-medium tracking-[-0.04em] text-[var(--ek-text)] sm:text-6xl">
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

          {/* Paddle Billing Express Checkout readiness strip */}
          <div className="rounded-sm border border-[var(--ek-divider)] bg-[var(--ek-window)] p-5">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[var(--ek-text)]">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--ek-mint)]" aria-hidden="true" />
              <span>{copy.expressBadgeTitle}</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge tone="muted">
                <Smartphone className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{copy.paymentMethods.googlePay}</span>
              </Badge>
              <Badge tone="muted">
                <Smartphone className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{copy.paymentMethods.applePay}</span>
              </Badge>
              <Badge tone="muted">
                <CreditCard className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{copy.paymentMethods.cards}</span>
              </Badge>
              <Badge tone="default">{copy.paymentMethods.mor}</Badge>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--ek-text-muted)]">
              {liveCheckoutEnabled ? copy.liveCheckoutHint : copy.expressBadgeNote}
            </p>
          </div>

          <div className="mt-auto space-y-3 pt-4">
            <Button
              variant="primary"
              size="lg"
              disabled={isLaunchingCheckout}
              className="w-full max-w-full whitespace-normal text-center"
              aria-haspopup="dialog"
              aria-expanded={isModalOpen}
              aria-controls={earlyBirdModalId}
              onClick={handleProAction}
            >
              {isLaunchingCheckout ? (
                <Loader2 className="h-4 w-4 shrink-0 animate-spin" aria-hidden="true" />
              ) : null}
              <span>{copy.pro.cta}</span>
            </Button>

            {checkoutError ? (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-sm border border-[var(--ek-amber-border)] bg-[var(--ek-amber-bg)] p-3 text-xs leading-relaxed text-[var(--ek-text)]"
              >
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ek-amber-text)]"
                  aria-hidden="true"
                />
                <span>{checkoutError}</span>
              </div>
            ) : null}
          </div>
        </GlassCard>
      </div>

      <EarlyBirdModal
        id={earlyBirdModalId}
        open={isModalOpen}
        locale={locale}
        onClose={handleCloseModal}
      />
    </div>
  );
}
