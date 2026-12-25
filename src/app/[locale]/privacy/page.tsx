// Localized /privacy page rendering EyeKoa's Paddle-compliant local-first Privacy Charter.
import { notFound } from "next/navigation";
import { LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { siteConfig } from "@/lib/siteConfig";
import { LegalDocumentView } from "@/components/sections/LegalDocumentView";

export function generateStaticParams(): Array<{ locale: Locale }> {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const copy = getDictionary(locale).pages.privacy;

  return <LegalDocumentView copy={copy} jurisdictionValue={siteConfig.operator.country} />;
}