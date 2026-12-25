// Localized /terms page rendering Terms of Service and Paddle-compliant 14-day refund policy.
import { notFound } from "next/navigation";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { siteConfig } from "@/lib/siteConfig";
import { LegalDocumentView } from "@/components/sections/LegalDocumentView";

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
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

  const copy = getDictionary(locale).pages.terms;

  return <LegalDocumentView copy={copy} jurisdictionValue={siteConfig.legal.jurisdiction} />;
}