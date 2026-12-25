// Flagship 8-section localized landing page composing EyeKoa's optical hero and interactive labs.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildFaqJsonLd, buildSoftwareAppJsonLd } from "@/lib/seo/structuredData";
import { JsonLd } from "@/components/ui/JsonLd";
import { HeroSection } from "@/components/sections/HeroSection";
import { DualProblemSection } from "@/components/sections/DualProblemSection";
import { EyeKoaBridgeSection } from "@/components/sections/EyeKoaBridgeSection";
import { EcosystemSyncSection } from "@/components/sections/EcosystemSyncSection";
import { FeatureLabSection } from "@/components/sections/FeatureLabSection";
import { CredibilityRoadmapSection } from "@/components/sections/CredibilityRoadmapSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";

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
  const dict = getDictionary(resolvedLocale);
  const metadata = buildPageMetadata(
    resolvedLocale,
    "/",
    dict.meta.defaultTitle,
    dict.meta.defaultDescription,
  );

  return {
    ...metadata,
    title: { absolute: dict.meta.defaultTitle },
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <>
      <JsonLd data={buildSoftwareAppJsonLd(locale)} />
      <JsonLd data={buildFaqJsonLd(dict.landing.faq.items)} />
      <HeroSection locale={locale} copy={dict.landing.hero} />
      <DualProblemSection copy={dict.landing.problem} />
      <EyeKoaBridgeSection copy={dict.landing.bridge} />
      <EcosystemSyncSection locale={locale} copy={dict.landing.sync} />
      <FeatureLabSection copy={dict.landing.featureLab} />
      <CredibilityRoadmapSection
        copy={dict.landing.credibility}
        roadmapCopy={dict.roadmap}
      />
      <FaqSection copy={dict.landing.faq} />
      <FinalCtaSection locale={locale} copy={dict.landing.finalCta} />
    </>
  );
}
