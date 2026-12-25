// Deep Obsidian return plate showcasing the synchronized desktop+mobile mockup and live stage.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { LandingSyncCopy } from "@/lib/i18n/landingTypes";
import { SyncDeviceStage } from "@/components/interactive/SyncDeviceStage";

export interface EcosystemSyncSectionProps {
  locale: Locale;
  copy: LandingSyncCopy;
}

export function EcosystemSyncSection({ locale, copy }: EcosystemSyncSectionProps) {
  return (
    <section
      aria-labelledby="sync-heading"
      className="ek-plate-obsidian border-b border-[var(--ek-divider)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] space-y-14 px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-4">
            <h2
              id="sync-heading"
              className="font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-[var(--ek-text)] sm:text-5xl"
            >
              {copy.title}
            </h2>
            <p className="max-w-[58ch] text-lg leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.subtitle}
            </p>
          </div>
          <Link
            href={`/${locale}/ecosystem`}
            className="inline-flex shrink-0 items-center gap-2 self-start border-b border-[var(--ek-mint)] pb-1 text-sm font-semibold text-[var(--ek-mint)] transition-colors hover:border-[var(--ek-text)] hover:text-[var(--ek-text)] md:self-auto"
          >
            <span>{copy.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Full-width cinema desktop + phone visual frame */}
        <div className="overflow-hidden rounded-sm border border-[var(--ek-card-border)] shadow-[var(--ek-card-shadow)]">
          <Image
            src="/images/screens/ui-mockup.webp"
            alt={copy.mockupAlt}
            width={1600}
            height={900}
            loading="lazy"
            sizes="(min-width: 1440px) 1328px, 100vw"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Live dual-device local Wi-Fi countdown & app shield simulator */}
        <SyncDeviceStage copy={copy} />
      </div>
    </section>
  );
}
