// Generates robots.txt allowing public pages, blocking /api/, and referencing sitemap.xml.
import type { MetadataRoute } from "next";
import { normalizeSiteUrl } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/siteConfig";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/",
    },
    sitemap: `${normalizeSiteUrl(siteConfig.urls.site)}/sitemap.xml`,
  };
}
