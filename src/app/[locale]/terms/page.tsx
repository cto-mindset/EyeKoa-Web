// Localized /terms page rendering Terms of Service and Paddle-compliant 14-day refund policy.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/siteConfig";
import { LegalDocumentView } from "@/components/sections/LegalDocumentView";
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
  const copy = getDictionary(resolvedLocale).pages.terms;
  return buildPageMetadata(resolvedLocale, "/terms", copy.title, copy.subtitle);
}

export default async function TermsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const copy = dict.pages.terms;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dict.nav.homeLabel, routePath: "/" },
          { name: dict.footer.terms, routePath: "/terms" },
        ])}
      />
      <LegalDocumentView copy={copy} jurisdictionValue={siteConfig.legal.jurisdiction} />
    </>
  );
}