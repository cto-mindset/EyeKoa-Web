// Competitive moat section pairing real UI mockup imagery with the live SyncDeviceStage.
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { LandingSyncCopy } from "@/lib/i18n/landingTypes";
import { SyncDeviceStage } from "@/components/interactive/SyncDeviceStage";
import { buttonClasses } from "@/components/ui/Button";

export interface EcosystemSyncSectionProps {
  locale: Locale;
  copy: LandingSyncCopy;
}

export function EcosystemSyncSection({ locale, copy }: EcosystemSyncSectionProps) {
  return (
    <section
      aria-labelledby="sync-heading"
      className="border-b border-[var(--ek-divider)] bg-[var(--ek-void)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl space-y-3">
            <h2
              id="sync-heading"
              className="text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl"
            >
              {copy.title}
            </h2>
            <p className="text-base leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.subtitle}
            </p>
          </div>
          <Link href={`/${locale}/ecosystem`} className={buttonClasses("secondary", "md", "shrink-0 self-start md:self-auto")}>
            <span>{copy.cta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Real desktop mockup frame */}
        <div className="overflow-hidden rounded-3xl border border-[var(--ek-card-border-strong)] bg-[#07100c] shadow-2xl">
          <Image
            src="/images/screens/ui-mockup.webp"
            alt={copy.mockupAlt}
            width={1600}
            height={900}
            sizes="(min-width: 1152px) 1152px, 100vw"
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        {/* Live dual-device local Wi-Fi countdown & app shield simulator */}
        <SyncDeviceStage copy={copy} />
      </div>
    </section>
  );
}
