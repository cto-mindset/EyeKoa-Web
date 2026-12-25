// Localized /pricing page presenting Free Desktop, Companion Pro, Paddle readiness, and Billing FAQ.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildProductOfferJsonLd,
} from "@/lib/seo/structuredData";
import { PricingCardsClient } from "@/components/interactive/PricingCardsClient";
import { Accordion } from "@/components/ui/Accordion";
import { JsonLd } from "@/components/ui/JsonLd";

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const resolvedLocale = isLocale(locale) ? locale : DEFAULT_LOCALE;
  const copy = getDictionary(resolvedLocale).pages.pricing;
  return buildPageMetadata(resolvedLocale, "/pricing", copy.title, copy.subtitle);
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

  const dict = getDictionary(locale);
  const copy = dict.pages.pricing;

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dict.nav.homeLabel, routePath: "/" },
          { name: dict.nav.pricing, routePath: "/pricing" },
        ])}
      />
      <JsonLd data={buildProductOfferJsonLd(locale)} />
      <JsonLd data={buildFaqJsonLd(copy.faq)} />
      <section className="ek-plate-obsidian border-b border-[var(--ek-divider)] py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <header className="max-w-3xl space-y-5">
            <h1 className="font-display text-4xl font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ek-text)] sm:text-5xl lg:text-6xl">
              {copy.title}
            </h1>
            <p className="max-w-[56ch] text-lg leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.subtitle}
            </p>
          </header>
        </div>
      </section>

      <div className="ek-plate-paper py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] space-y-24 px-5 sm:px-8 lg:px-14">
          <PricingCardsClient locale={locale} copy={copy} />

          <section aria-labelledby="billing-faq-heading" className="mx-auto max-w-3xl space-y-8 border-t border-[var(--ek-divider)] pt-16">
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
    </div>
  );
}