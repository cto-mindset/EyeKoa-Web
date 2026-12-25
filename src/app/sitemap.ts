// Generates sitemap.xml covering all 18 localized EyeKoa routes with hreflang alternates.
import type { MetadataRoute } from "next";
import { LOCALES } from "@/lib/i18n/config";
import { buildLanguageAlternates, buildLocalizedUrl } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/siteConfig";

const SITEMAP_ROUTES = [
  "",
  "/ecosystem",
  "/download",
  "/pricing",
  "/privacy",
  "/terms",
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(siteConfig.legal.effectiveDate);

  return LOCALES.flatMap((locale) =>
    SITEMAP_ROUTES.map((routePath) => ({
      url: buildLocalizedUrl(locale, routePath),
      lastModified,
      changeFrequency:
        routePath === "/privacy" || routePath === "/terms" ? "monthly" : "weekly",
      priority:
        routePath === ""
          ? 1.0
          : routePath === "/privacy" || routePath === "/terms"
            ? 0.4
            : 0.8,
      alternates: {
        languages: buildLanguageAlternates(routePath),
      },
    })),
  );
}
