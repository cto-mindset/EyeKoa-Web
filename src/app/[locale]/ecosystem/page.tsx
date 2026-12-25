// Localized /ecosystem deep dive: Wi-Fi sync architecture, competitor matrix, science, and gallery.
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, BookOpenCheck, Check, Minus } from "lucide-react";
import { DEFAULT_LOCALE, LOCALES, isLocale, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { buildBreadcrumbJsonLd } from "@/lib/seo/structuredData";
import { siteConfig } from "@/lib/siteConfig";
import { SyncArchitectureDiagram } from "@/components/sections/SyncArchitectureDiagram";
import { buttonClasses } from "@/components/ui/Button";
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
  const copy = getDictionary(resolvedLocale).pages.ecosystem;
  return buildPageMetadata(resolvedLocale, "/ecosystem", copy.title, copy.subtitle);
}

export default async function EcosystemPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);
  const copy = dict.pages.ecosystem;
  const scienceSources = [
    { label: copy.sources.aao, href: siteConfig.urls.aao202020 },
    { label: copy.sources.blinkRate, href: siteConfig.urls.blinkRateStudy },
    { label: copy.sources.incompleteBlinks, href: siteConfig.urls.incompleteBlinksStudy },
  ];

  return (
    <div>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dict.nav.homeLabel, routePath: "/" },
          { name: dict.nav.ecosystem, routePath: "/ecosystem" },
        ])}
      />
      <section className="ek-plate-obsidian border-b border-[var(--ek-divider)] pb-20 pt-20 lg:pb-24 lg:pt-28">
        <div className="mx-auto max-w-[1440px] space-y-12 px-5 sm:px-8 lg:px-14">
          <div className="max-w-3xl space-y-5">
            <h1 className="font-display text-4xl font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ek-text)] sm:text-5xl lg:text-6xl">
              {copy.title}
            </h1>
            <p className="max-w-[56ch] text-lg leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.subtitle}
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--ek-text)]">
                {copy.archHeading}
              </h2>
              <p className="max-w-2xl text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
                {copy.archSubtitle}
              </p>
            </div>
            <SyncArchitectureDiagram copy={copy} />
          </div>
        </div>
      </section>

      <section
        aria-labelledby="comparison-heading"
        className="ek-plate-paper border-b border-[var(--ek-divider)] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1440px] space-y-8 px-5 sm:px-8 lg:px-14">
          <div className="max-w-2xl space-y-2">
            <h2
              id="comparison-heading"
              className="text-3xl font-semibold tracking-tight text-[var(--ek-text)]"
            >
              {copy.comparisonHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
              {copy.comparisonSubtitle}
            </p>
          </div>

          {/* Mobile stacked comparison cards */}
          <div className="space-y-4 md:hidden">
            {copy.comparisonRows.map((row) => (
              <GlassCard key={row.criterion} variant="soft" className="space-y-3 p-5">
                <h3 className="text-base font-semibold text-[var(--ek-text)]">{row.criterion}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-start gap-2 text-[var(--ek-text-muted)]">
                    <Minus className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>
                      <span className="font-medium">{copy.colDesktopTimers}: </span>
                      {row.desktopTimers}
                    </span>
                  </div>
                  <div className="flex items-start gap-2 text-[var(--ek-text-secondary)]">
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ek-mint)]"
                      aria-hidden="true"
                    />
                    <span>
                      <span className="font-semibold text-[var(--ek-sprout)]">
                        {copy.colEyeKoa}:{" "}
                      </span>
                      {row.eyekoa}
                    </span>
                  </div>
                </div>
              </GlassCard>
            ))}
          </div>

          {/* Tablet/Desktop structured comparison table */}
          <div className="hidden overflow-x-auto rounded-sm border border-[var(--ek-card-border)] bg-[var(--ek-card)] md:block">
            <table className="w-full border-collapse text-left text-sm">
              <thead className="border-b border-[var(--ek-divider)] bg-[var(--ek-forest)] text-xs uppercase tracking-wider text-[var(--ek-sprout)]">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    {copy.colCriterion}
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    {copy.colDesktopTimers}
                  </th>
                  <th scope="col" className="px-6 py-4 font-semibold">
                    {copy.colEyeKoa}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--ek-divider)]">
                {copy.comparisonRows.map((row) => (
                  <tr key={row.criterion}>
                    <th scope="row" className="px-6 py-4 font-semibold text-[var(--ek-text)]">
                      {row.criterion}
                    </th>
                    <td className="px-6 py-4 text-[var(--ek-text-muted)]">{row.desktopTimers}</td>
                    <td className="px-6 py-4 text-[var(--ek-text-secondary)]">
                      <span className="inline-flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--ek-mint)]"
                          aria-hidden="true"
                        />
                        <span>{row.eyekoa}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="science-heading"
        className="border-b border-[var(--ek-divider)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start">
          <div className="space-y-4">
            <h2
              id="science-heading"
              className="flex items-center gap-2.5 text-3xl font-semibold tracking-tight text-[var(--ek-text)]"
            >
              <BookOpenCheck className="h-6 w-6 shrink-0 text-[var(--ek-mint)]" aria-hidden="true" />
              <span>{copy.scienceHeading}</span>
            </h2>
            <p className="max-w-prose text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
              {copy.scienceBody}
            </p>
            <p className="max-w-prose text-xs leading-relaxed text-[var(--ek-text-muted)] sm:text-sm">
              {copy.scienceDisclaimer}
            </p>
          </div>

          <ul className="divide-y divide-[var(--ek-divider)] rounded-sm border border-[var(--ek-card-border)] bg-[var(--ek-card)]">
            {scienceSources.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-5 py-4 text-sm text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]"
                >
                  <span>{source.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ek-mint)]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        aria-labelledby="gallery-heading"
        className="border-b border-[var(--ek-divider)] bg-[var(--ek-window)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-2xl space-y-2">
            <h2
              id="gallery-heading"
              className="text-3xl font-semibold tracking-tight text-[var(--ek-text)]"
            >
              {copy.galleryHeading}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
              {copy.gallerySubtitle}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {copy.galleryItems.map((item) => (
              <GlassCard key={item.id} variant="soft" className="overflow-hidden">
                <div className="overflow-hidden border-b border-[var(--ek-divider)] bg-[#07100c]">
                  <Image
                    src={`/images/screens/${item.id}.webp`}
                    alt={item.alt}
                    width={1600}
                    height={900}
                    sizes="(min-width: 1152px) 560px, (min-width: 640px) 50vw, 100vw"
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>
                <div className="space-y-1.5 p-5">
                  <h3 className="text-lg font-semibold text-[var(--ek-text)]">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
                    {item.caption}
                  </p>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 rounded-sm border border-[var(--ek-card-border-strong)] bg-[var(--ek-forest)] p-8 md:flex-row md:items-center">
          <div className="max-w-xl space-y-2">
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-3xl">
              {copy.ctaTitle}
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
              {copy.ctaSubtitle}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href={`/${locale}/download`} className={buttonClasses("primary", "lg")}>
              <span>{copy.ctaPrimary}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={`/${locale}/pricing`} className={buttonClasses("secondary", "lg")}>
              {copy.ctaSecondary}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}