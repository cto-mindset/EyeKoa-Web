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

const SEO_KEYWORDS: Record<Locale, string[]> = {
  en: [
    "EyeKoa",
    "20-20-20 rule",
    "eye rest timer",
    "Windows eye care app",
    "Dynamic Island break reminder",
    "digital eye strain",
    "blink reminder",
    "Phone Sync local Wi-Fi",
    "Rust Tauri desktop app",
    "doomscrolling blocker",
  ],
  uz: [
    "EyeKoa",
    "20-20-20 qoidasi",
    "ko'z dam olish taymeri",
    "Windows ko'z himoyasi",
    "raqamli ko'z charchog'i",
    "ko'z pirpiratish eslatmasi",
    "Dynamic Island tanaffus",
    "Phone Sync lokal Wi-Fi",
    "Rust Tauri ilova",
    "doomscrolling bloklash",
  ],
  ru: [
    "EyeKoa",
    "правило 20-20-20",
    "таймер отдыха для глаз",
    "программа для глаз Windows",
    "усталость глаз за компьютером",
    "напоминание моргать",
    "Dynamic Island перерывы",
    "Phone Sync локальный Wi-Fi",
    "приложение на Rust Tauri",
    "защита от думскроллинга",
  ],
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
  const alternateLocale = LOCALES.filter((loc) => loc !== locale).map((loc) => LOCALE_OG_MAP[loc]);
  const { googleVerification, yandexVerification } = siteConfig.seo;
  const verification: Metadata["verification"] =
    googleVerification || yandexVerification
      ? {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(yandexVerification
            ? { other: { "yandex-verification": yandexVerification } }
            : {}),
        }
      : undefined;

  return {
    metadataBase: new URL(siteUrl),
    applicationName: siteConfig.brand.name,
    title,
    description,
    keywords: SEO_KEYWORDS[locale],
    authors: [{ name: siteConfig.operator.name, url: siteUrl }],
    creator: siteConfig.operator.name,
    publisher: siteConfig.operator.name,
    category: "Health & Wellness",
    formatDetection: {
      telephone: false,
      address: false,
      email: false,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    ...(verification ? { verification } : {}),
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
      alternateLocale,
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
