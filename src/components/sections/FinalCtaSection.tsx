// Obsidian closing invitation featuring unboxed transparent Koa PEEK and live #waitlist form.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { LandingFinalCtaCopy } from "@/lib/i18n/landingTypes";
import { WaitlistForm } from "@/components/interactive/WaitlistForm";

export interface FinalCtaSectionProps {
  locale: Locale;
  copy: LandingFinalCtaCopy;
}

export function FinalCtaSection({ locale, copy }: FinalCtaSectionProps) {
  return (
    <section
      id="waitlist"
      aria-labelledby="final-cta-heading"
      className="ek-plate-obsidian relative overflow-hidden pt-20 pb-24 lg:pt-28 lg:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-20 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(63,166,124,0.18)_0%,transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="grid items-end gap-12 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16">
          {/* Transparent unboxed Koa PEEK rising from the obsidian floor */}
          <div className="mx-auto w-full max-w-[300px] lg:mx-0 lg:max-w-[360px]">
            <Image
              src="/images/koala/PEEK.webp"
              alt={copy.koaAlt}
              width={1024}
              height={1024}
              loading="lazy"
              sizes="(min-width: 1024px) 360px, 300px"
              className="aspect-square w-full object-contain drop-shadow-[0_28px_46px_rgba(0,0,0,0.65)]"
            />
          </div>

          <div className="space-y-8 border-t border-[var(--ek-divider)] pt-10 lg:border-t-0 lg:pt-0">
            <div className="space-y-4">
              <h2
                id="final-cta-heading"
                className="font-display text-4xl font-medium leading-[1.02] tracking-[-0.035em] text-[var(--ek-text)] sm:text-5xl lg:text-6xl"
              >
                {copy.title}
              </h2>
              <p className="max-w-[52ch] text-lg leading-relaxed text-[var(--ek-text-secondary)]">
                {copy.subtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <Link
                href={`/${locale}/download`}
                className="inline-flex h-12 items-center gap-2 bg-[var(--ek-mint)] px-7 text-[15px] font-semibold text-[var(--ek-btn-text)] transition-colors hover:bg-[var(--ek-sprout)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{copy.primaryCta}</span>
              </Link>
              <Link
                href={`/${locale}/pricing`}
                className="inline-flex items-center gap-1.5 border-b border-[var(--ek-card-border-strong)] pb-1 text-[15px] font-medium text-[var(--ek-text)] transition-colors hover:border-[var(--ek-mint)] hover:text-[var(--ek-mint)]"
              >
                <span>{copy.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Live Early Bird & release notification form mounted in the #waitlist slot */}
            <div
              data-waitlist-slot="true"
              className="max-w-xl space-y-3 border-t border-[var(--ek-divider)] pt-8"
            >
              <p className="text-xs leading-relaxed text-[var(--ek-text-muted)]">{copy.waitlistNote}</p>
              <WaitlistForm
                locale={locale}
                source="footer"
                defaultPlatform="all"
                earlyBird={true}
                showPlatformSelect={true}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
