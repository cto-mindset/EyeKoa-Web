// Localized /download hub page with OS-aware installer cards and structured release notes.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildSoftwareAppJsonLd } from "@/lib/seo/structuredData";
import { DownloadHubClient } from "@/components/interactive/DownloadHubClient";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";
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
  const copy = getDictionary(resolvedLocale).pages.download;
  return buildPageMetadata(resolvedLocale, "/download", copy.title, copy.subtitle);
}

export default async function DownloadPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const copy = getDictionary(locale).pages.download;

  return (
    <div className="bg-[var(--ek-void)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <JsonLd data={buildSoftwareAppJsonLd(locale)} />
      <div className="mx-auto max-w-6xl space-y-16">
        <header className="max-w-3xl space-y-4">
          <Badge tone="default">{copy.eyebrow}</Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-5xl">
            {copy.title}
          </h1>
          <p className="text-base leading-relaxed text-[var(--ek-text-secondary)] sm:text-lg">
            {copy.subtitle}
          </p>
        </header>

        <DownloadHubClient locale={locale} copy={copy} />

        <section aria-labelledby="changelog-heading" className="space-y-6">
          <div className="space-y-2">
            <h2
              id="changelog-heading"
              className="text-3xl font-semibold tracking-tight text-[var(--ek-text)]"
            >
              {copy.changelogHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
              {copy.changelogSubtitle}
            </p>
          </div>

          <div className="space-y-4">
            {copy.changelog.map((entry) => (
              <GlassCard key={entry.version} variant="soft" className="space-y-4 p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--ek-divider)] pb-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="tabular-nums text-xl font-semibold text-[var(--ek-text)]">
                      {entry.version}
                    </span>
                    <Badge tone="default">{entry.badge}</Badge>
                  </div>
                  <time className="tabular-nums text-xs font-medium text-[var(--ek-text-muted)]">
                    {entry.date}
                  </time>
                </div>

                <ul className="space-y-2.5 text-sm text-[var(--ek-text-secondary)] sm:text-base">
                  {entry.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ek-mint)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}