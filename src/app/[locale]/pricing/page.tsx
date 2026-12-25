// Localized /pricing page presenting Free Desktop, Companion Pro, Paddle readiness, and Billing FAQ.
import { notFound } from "next/navigation";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { siteConfig } from "@/lib/siteConfig";
import { PricingCardsClient } from "@/components/interactive/PricingCardsClient";
import { Accordion } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const copy = getDictionary(locale).pages.pricing;

  return (
    <div className="bg-[var(--ek-void)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-6xl space-y-20">
        <div className="space-y-12">
          <header className="max-w-3xl space-y-4">
            <Badge tone="default">{copy.eyebrow}</Badge>
            <h1 className="text-4xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-5xl">
              {copy.title}
            </h1>
            <p className="text-base leading-relaxed text-[var(--ek-text-secondary)] sm:text-lg">
              {copy.subtitle}
            </p>
          </header>

          <PricingCardsClient
            locale={locale}
            copy={copy}
            pricing={siteConfig.pricing}
            liveCheckoutEnabled={siteConfig.features.liveCheckoutEnabled}
            contactEmail={siteConfig.contactEmail}
          />
        </div>

        <section aria-labelledby="billing-faq-heading" className="mx-auto max-w-3xl space-y-8">
          <div className="space-y-2 text-center">
            <h2
              id="billing-faq-heading"
              className="text-3xl font-semibold tracking-tight text-[var(--ek-text)]"
            >
              {copy.faqHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
              {copy.faqSubtitle}
            </p>
          </div>
          <Accordion items={copy.faq} defaultOpenId={copy.faq[0]?.id ?? null} />
        </section>
      </div>
    </div>
  );
}