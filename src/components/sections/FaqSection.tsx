// Accessible FAQ section backed by structured dictionary items ready for FAQPage JSON-LD.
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
      className="border-b border-[var(--ek-divider)] bg-[var(--ek-window)] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-3xl space-y-10">
        <div className="space-y-3 text-center">
          <h2
            id="faq-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--ek-text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        <Accordion items={copy.items} defaultOpenId={copy.items[0]?.id ?? null} />
      </div>
    </section>
  );
}
