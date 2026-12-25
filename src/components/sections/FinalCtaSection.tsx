// Final conversion band featuring Koa PEEK above a luminous frosted card and #waitlist anchor.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { LandingFinalCtaCopy } from "@/lib/i18n/landingTypes";
import { WaitlistForm } from "@/components/interactive/WaitlistForm";
import { buttonClasses } from "@/components/ui/Button";

export interface FinalCtaSectionProps {
  locale: Locale;
  copy: LandingFinalCtaCopy;
}

export function FinalCtaSection({ locale, copy }: FinalCtaSectionProps) {
  return (
    <section
      id="waitlist"
      aria-labelledby="final-cta-heading"
      className="bg-[var(--ek-void)] px-4 pb-24 pt-24 sm:px-6 lg:px-8 lg:pb-28 lg:pt-32"
    >
      <div className="relative mx-auto max-w-4xl">
        {/* Koa peeking peacefully above the frosted card border */}
        <div className="pointer-events-none relative z-10 mx-auto -mb-10 flex w-32 justify-center sm:-mb-12 sm:w-36">
          <div className="overflow-hidden rounded-3xl border border-[var(--ek-card-border-strong)] bg-[#0c1914] p-1.5 shadow-2xl">
            <Image
              src="/images/koala/PEEK.webp"
              alt={copy.koaAlt}
              width={1024}
              height={1024}
              sizes="144px"
              className="aspect-square w-full rounded-2xl object-cover"
            />
          </div>
        </div>

        <div className="ek-glass relative overflow-hidden rounded-[2rem] px-6 pb-10 pt-16 text-center sm:px-12 sm:pb-12 sm:pt-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 h-56 w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,var(--ek-ambient-glow),transparent_70%)]"
          />

          <div className="relative mx-auto max-w-2xl space-y-5">
            <h2
              id="final-cta-heading"
              className="text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl"
            >
              {copy.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.subtitle}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href={`/${locale}/download`} className={buttonClasses("primary", "lg")}>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{copy.primaryCta}</span>
              </Link>
              <Link href={`/${locale}/pricing`} className={buttonClasses("secondary", "lg")}>
                <span>{copy.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Live Early Bird & release notification form mounted in the #waitlist slot */}
            <div data-waitlist-slot="true" className="mx-auto max-w-xl space-y-3 pt-4">
              <p className="text-xs leading-relaxed text-[var(--ek-text-muted)]">
                {copy.waitlistNote}
              </p>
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
