// Root localized App Router layout rendering SSR <html lang={locale}>, theme provider, header, and footer.
import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "@/app/globals.css";
import { siteConfig } from "@/lib/siteConfig";
import {
  DEFAULT_LOCALE,
  LOCALE_HTML_LANG,
  LOCALES,
  isLocale,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { JsonLd } from "@/components/ui/JsonLd";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { buildOrganizationJsonLd, buildWebSiteJsonLd } from "@/lib/seo/structuredData";

export const dynamicParams = false;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#060f0c" },
    { media: "(prefers-color-scheme: light)", color: "#edf3ee" },
  ],
};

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

  return {
    metadataBase: new URL(siteConfig.urls.site),
    title: {
      default: dict.meta.defaultTitle,
      template: `%s · ${siteConfig.brand.name}`,
    },
    description: dict.meta.defaultDescription,
    manifest: "/manifest.webmanifest",
    icons: {
      icon: [{ url: "/images/app-icon.png", type: "image/png" }],
      shortcut: "/images/app-icon.png",
      apple: "/images/app-icon.png",
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <html data-scroll-behavior="smooth" lang={LOCALE_HTML_LANG[locale]} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col bg-[var(--ek-void)] text-[var(--ek-text)]">
        <JsonLd data={buildOrganizationJsonLd()} />
        <JsonLd data={buildWebSiteJsonLd(locale)} />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[var(--ek-mint)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[var(--ek-btn-text)]"
          >
            {dict.common.skipToContent}
          </a>
          <SiteHeader locale={locale} dict={dict} />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} dict={dict} />
        </ThemeProvider>
      </body>
    </html>
  );
}
