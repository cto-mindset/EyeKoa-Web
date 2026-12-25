// Generates sitemap.xml covering all 18 localized EyeKoa routes with hreflang alternates.
import type { MetadataRoute } from "next";
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { buildLanguageAlternates, buildLocalizedUrl, normalizeSiteUrl } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/siteConfig";

const SITEMAP_ROUTES = [
  "",
  "/ecosystem",
  "/download",
  "/pricing",
  "/privacy",
  "/terms",
] as const;

type SitemapRoutePath = (typeof SITEMAP_ROUTES)[number];

function buildRouteImages(locale: Locale, routePath: SitemapRoutePath, siteUrl: string): string[] | undefined {
  if (routePath === "") {
    return [
      buildLocalizedUrl(locale, "/opengraph-image", siteUrl),
      `${siteUrl}/images/screens/ui-mockup.webp`,
    ];
  }
  if (routePath === "/ecosystem") {
    return [
      `${siteUrl}/images/screens/phone-sync.webp`,
      `${siteUrl}/images/screens/smart-pause.webp`,
    ];
  }
  if (routePath === "/download") {
    return [`${siteUrl}/images/screens/overview.webp`];
  }
  return undefined;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = normalizeSiteUrl(siteConfig.urls.site);
  const lastModified = new Date(siteConfig.legal.effectiveDate);

  return LOCALES.flatMap((locale) =>
    SITEMAP_ROUTES.map((routePath) => {
      const images = buildRouteImages(locale, routePath, siteUrl);
      return {
        url: buildLocalizedUrl(locale, routePath, siteUrl),
        lastModified,
        changeFrequency:
          routePath === "/privacy" || routePath === "/terms" ? "monthly" : "weekly",
        priority:
          routePath === ""
            ? 1.0
            : routePath === "/privacy" || routePath === "/terms"
              ? 0.4
              : 0.8,
        ...(images ? { images } : {}),
        alternates: {
          languages: buildLanguageAlternates(routePath, siteUrl),
        },
      };
    }),
  );
}
