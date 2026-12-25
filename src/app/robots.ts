// Generates robots.txt allowing public pages, blocking /api/, and referencing sitemap.xml.
import type { MetadataRoute } from "next";
import { normalizeSiteUrl } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = normalizeSiteUrl(siteConfig.urls.site);
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}
