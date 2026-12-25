// Canonical URL normalization and Next.js Metadata builder for EyeKoa localized routes.
import type { Metadata } from "next";
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { siteConfig } from "@/lib/siteConfig";

const OG_IMAGE_WIDTH = 1200;
const OG_IMAGE_HEIGHT = 630;

const LOCALE_OG_MAP: Record<Locale, string> = {
  en: "en_US",
  uz: "uz_UZ",
  ru: "ru_RU",
};

export function normalizeSiteUrl(url: string = siteConfig.urls.site): string {
  return url.trim().replace(/\/+$/, "");
}

export function normalizeRoutePath(routePath: string): string {
  const trimmed = routePath.trim().replace(/^\/+|\/+$/g, "");
  return trimmed.length > 0 ? `/${trimmed}` : "";
}

export function buildLocalizedUrl(
  locale: Locale,
  routePath: string,
  baseUrl: string = siteConfig.urls.site,
): string {
  return `${normalizeSiteUrl(baseUrl)}/${locale}${normalizeRoutePath(routePath)}`;
}

export function buildLanguageAlternates(
  routePath: string,
  baseUrl: string = siteConfig.urls.site,
): Record<string, string> {
  const alternates: Record<string, string> = {};
  for (const loc of LOCALES) {
    alternates[loc] = buildLocalizedUrl(loc, routePath, baseUrl);
  }
  alternates["x-default"] = buildLocalizedUrl("en", routePath, baseUrl);
  return alternates;
}

export function buildPageMetadata(
  locale: Locale,
  routePath: string,
  title: string,
  description: string,
): Metadata {
  const siteUrl = normalizeSiteUrl(siteConfig.urls.site);
  const canonicalUrl = buildLocalizedUrl(locale, routePath, siteUrl);
  const ogImageUrl = buildLocalizedUrl(locale, "/opengraph-image", siteUrl);
  const ogImageAlt = getDictionary(locale).meta.defaultTitle;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
      languages: buildLanguageAlternates(routePath, siteUrl),
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.brand.name,
      locale: LOCALE_OG_MAP[locale],
      type: "website",
      images: [
        {
          url: ogImageUrl,
          width: OG_IMAGE_WIDTH,
          height: OG_IMAGE_HEIGHT,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}
