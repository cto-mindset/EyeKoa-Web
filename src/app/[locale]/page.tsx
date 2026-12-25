// Flagship 8-section localized landing page composing EyeKoa's optical hero and interactive labs.
import { notFound } from "next/navigation";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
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
