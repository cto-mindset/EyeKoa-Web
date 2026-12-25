// Mineral Eucalyptus Daylight FAQ plate with open hairline-ruled Accordion.
import type { LandingFaqCopy } from "@/lib/i18n/landingTypes";
import { Accordion } from "@/components/ui/Accordion";

export interface FaqSectionProps {
  copy: LandingFaqCopy;
}

export function FaqSection({ copy }: FaqSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="ek-plate-paper border-b border-[var(--ek-divider)] py-24 lg:py-32"
    >
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] lg:gap-16 lg:px-14">
        <div className="space-y-4">
          <h2
            id="faq-heading"
            className="font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-[var(--ek-text)] sm:text-5xl"
          >
            {copy.title}
          </h2>
          <p className="max-w-[38ch] text-base leading-relaxed text-[var(--ek-text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        <Accordion items={copy.items} defaultOpenId={copy.items[0]?.id ?? null} />
      </div>
    </section>
  );
}
