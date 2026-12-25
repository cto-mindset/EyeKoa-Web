// Unit tests for SEO metadata, JSON-LD safety, sitemap, robots, and localized FAQ parity.
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { siteConfig } from "@/lib/siteConfig";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOrganizationJsonLd,
  buildProductOfferJsonLd,
  buildSoftwareAppJsonLd,
  buildWebSiteJsonLd,
  serializeJsonLd,
} from "@/lib/seo/structuredData";
import { JsonLd } from "@/components/ui/JsonLd";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import manifest from "@/app/manifest";
import { GET as getLlmsTxt } from "@/app/llms.txt/route";

describe("buildPageMetadata", () => {
  const siteUrl = siteConfig.urls.site.replace(/\/+$/, "");

  it("normalizes route paths and builds canonical, Open Graph, and Twitter metadata", () => {
    const pricing = buildPageMetadata("en", "/pricing", "Pricing", "Desc");
    expect(pricing.metadataBase?.toString()).toBe(`${siteUrl}/`);
    expect(pricing.title).toBe("Pricing");
    expect(pricing.description).toBe("Desc");
    expect(pricing.alternates?.canonical).toBe(`${siteUrl}/en/pricing`);
    expect(pricing.openGraph?.url).toBe(`${siteUrl}/en/pricing`);
    expect(pricing.openGraph?.siteName).toBe(siteConfig.brand.name);
    expect(pricing.openGraph?.locale).toBe("en_US");
    expect(pricing.openGraph?.alternateLocale).toEqual(["uz_UZ", "ru_RU"]);
    expect(pricing.applicationName).toBe(siteConfig.brand.name);
    expect(pricing.category).toBe("Health & Wellness");
    expect(Array.isArray(pricing.keywords) && pricing.keywords.length).toBeGreaterThan(5);
    expect(pricing.robots).toEqual({
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    });
    expect(pricing.openGraph?.title).toBe("Pricing");
    expect(pricing.openGraph?.description).toBe("Desc");
    expect((pricing.openGraph as { type?: string } | undefined)?.type).toBe("website");
    expect(pricing.openGraph?.images).toEqual([
      {
        url: `${siteUrl}/en/opengraph-image`,
        width: 1200,
        height: 630,
        alt: getDictionary("en").meta.defaultTitle,
      },
    ]);
    expect((pricing.twitter as { card?: string } | undefined)?.card).toBe("summary_large_image");
    expect(pricing.twitter?.title).toBe("Pricing");
    expect(pricing.twitter?.description).toBe("Desc");
    expect(pricing.twitter?.images).toEqual([`${siteUrl}/en/opengraph-image`]);

    const uzHome = buildPageMetadata("uz", "/", "Bosh sahifa", "Tavsif");
    expect(uzHome.alternates?.canonical).toBe(`${siteUrl}/uz`);
    expect(uzHome.openGraph?.locale).toBe("uz_UZ");

    expect(buildPageMetadata("en", "", "Home", "Desc").alternates?.canonical).toBe(`${siteUrl}/en`);
    expect(buildPageMetadata("ru", "pricing/", "Цены", "Описание").alternates?.canonical).toBe(
      `${siteUrl}/ru/pricing`,
    );
    expect(buildPageMetadata("ru", "//ecosystem//", "Эко", "Опис").alternates?.canonical).toBe(
      `${siteUrl}/ru/ecosystem`,
    );
    expect(buildPageMetadata("ru", "///", "Главная", "Опис").openGraph?.locale).toBe("ru_RU");
  });

  it("populates en, uz, ru, and x-default hreflang alternates pointing x-default to English", () => {
    const meta = buildPageMetadata("uz", "/download", "Download", "Install EyeKoa");
    const languages = meta.alternates?.languages as Record<string, string> | undefined;

    expect(languages).toEqual({
      en: `${siteUrl}/en/download`,
      uz: `${siteUrl}/uz/download`,
      ru: `${siteUrl}/ru/download`,
      "x-default": `${siteUrl}/en/download`,
    });
  });
});

describe("structuredData helpers and JsonLd component", () => {
  const siteUrl = siteConfig.urls.site.replace(/\/+$/, "");

  it("builds Organization JSON-LD with @id and contactPoint from siteConfig", () => {
    const org = buildOrganizationJsonLd();

    expect(org).toEqual({
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: siteConfig.brand.name,
      url: siteUrl,
      email: siteConfig.contactEmail,
      logo: `${siteUrl}/images/app-icon.png`,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: siteConfig.contactEmail,
        availableLanguage: ["en", "uz", "ru"],
      },
    });
  });

  it("builds WebSite and BreadcrumbList JSON-LD accurately", () => {
    const site = buildWebSiteJsonLd("uz");
    expect(site["@type"]).toBe("WebSite");
    expect(site["@id"]).toBe(`${siteUrl}/uz/#website`);
    expect(site.url).toBe(`${siteUrl}/uz`);
    expect(site.inLanguage).toBe("uz");
    expect(site.publisher).toEqual({ "@id": `${siteUrl}/#organization` });

    const crumbs = buildBreadcrumbJsonLd("uz", [
      { name: "Home", routePath: "/" },
      { name: "Narxlar", routePath: "/pricing" },
    ]);
    expect(crumbs).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/uz` },
        { "@type": "ListItem", position: 2, name: "Narxlar", item: `${siteUrl}/uz/pricing` },
      ],
    });
  });

  it("builds SoftwareApplication JSON-LD for Windows free desktop release", () => {
    const app = buildSoftwareAppJsonLd("en");

    expect(app["@context"]).toBe("https://schema.org");
    expect(app["@type"]).toBe("SoftwareApplication");
    expect(app.operatingSystem).toBe("Windows");
    expect(app.applicationCategory).toBe("HealthApplication");
    expect(app.softwareVersion).toBe(siteConfig.releases.windows.version);
    expect(app.fileSize).toBe(siteConfig.releases.windows.sizeLabel);
    expect(app.screenshot).toBe(`${siteUrl}/images/screens/ui-mockup.webp`);
    expect(app.softwareRequirements).toBe("Windows 10/11 (64-bit)");
    expect(app.publisher).toEqual({ "@id": `${siteUrl}/#organization` });
    expect(app.offers).toEqual({
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    });
    expect(app.inLanguage).toBe("en");
  });

  it("builds Product JSON-LD with MerchantReturnPolicy, image, and availability", () => {
    const preorder = buildProductOfferJsonLd("en");

    expect(preorder["@context"]).toBe("https://schema.org");
    expect(preorder["@type"]).toBe("Product");
    expect(preorder.name).toBe("EyeKoa Companion Pro");
    expect(preorder.image).toBe(`${siteUrl}/images/screens/phone-sync.webp`);
    expect(preorder.url).toBe(`${siteUrl}/en/pricing`);
    expect(preorder.offers.price).toBe("15");
    expect(preorder.offers.priceCurrency).toBe("USD");
    expect(preorder.offers.availability).toBe("https://schema.org/PreOrder");
    expect(preorder.offers.url).toBe(`${siteUrl}/en/pricing`);
    expect(preorder.offers.hasMerchantReturnPolicy).toEqual({
      "@type": "MerchantReturnPolicy",
      applicableCountry: "UZ",
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
      merchantReturnDays: siteConfig.legal.refundDays,
      returnFees: "https://schema.org/FreeReturn",
    });

    const featureSpy = vi
      .spyOn(siteConfig.features, "liveCheckoutEnabled", "get")
      .mockReturnValue(true);
    try {
      const live = buildProductOfferJsonLd("uz");
      expect(live.offers.availability).toBe("https://schema.org/InStock");
      expect(live.offers.url).toBe(`${siteUrl}/uz/pricing`);
    } finally {
      featureSpy.mockRestore();
    }
  });

  it("escapes < as \\u003c in serializeJsonLd and prevents literal </script> breakout", () => {
    const faq = buildFaqJsonLd([
      { question: "</script><script>alert(1)</script>", answer: "Safe" },
    ]);
    const serialized = serializeJsonLd(faq);

    expect(serialized).not.toContain("</script>");
    expect(serialized).toContain("\\u003c/script>");
    expect(serialized).toContain("\\u003cscript>");
    expect(JSON.parse(serialized)).toEqual(faq);

    const html = renderToString(createElement(JsonLd, { data: faq }));
    expect(html).toContain('type="application/ld+json"');
    expect(html).toContain("\\u003c/script>");
    expect(html.toLowerCase().split("</script>").length - 1).toBe(1);
    expect(serializeJsonLd(undefined)).toBe("null");
  });

  it("mirrors localized dictionary FAQ copy verbatim in FAQPage JSON-LD", () => {
    for (const locale of ["en", "uz", "ru"] as const) {
      const dict = getDictionary(locale);
      const homeFaq = buildFaqJsonLd(dict.landing.faq.items);
      expect(homeFaq["@type"]).toBe("FAQPage");
      expect(homeFaq.mainEntity).toHaveLength(dict.landing.faq.items.length);
      expect(homeFaq.mainEntity[0]).toEqual({
        "@type": "Question",
        name: dict.landing.faq.items[0].question,
        acceptedAnswer: {
          "@type": "Answer",
          text: dict.landing.faq.items[0].answer,
        },
      });
    }
  });
});

describe("sitemap and robots routes", () => {
  const siteUrl = siteConfig.urls.site.replace(/\/+$/, "");

  it("returns 18 localized sitemap entries with hreflang alternates and lastModified", () => {
    const entries = sitemap();

    expect(entries).toHaveLength(18);
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(18);

    const enHome = entries.find((entry) => entry.url === `${siteUrl}/en`);
    expect(enHome?.images).toEqual([
      `${siteUrl}/en/opengraph-image`,
      `${siteUrl}/images/screens/ui-mockup.webp`,
    ]);
    const uzEcosystem = entries.find((entry) => entry.url === `${siteUrl}/uz/ecosystem`);
    expect(uzEcosystem?.images).toEqual([
      `${siteUrl}/images/screens/phone-sync.webp`,
      `${siteUrl}/images/screens/smart-pause.webp`,
    ]);

    for (const entry of entries) {
      expect(entry.url.startsWith(`${siteUrl}/`)).toBe(true);
      expect(entry.lastModified).toBeInstanceOf(Date);
      const langs = entry.alternates?.languages as Record<string, string> | undefined;
      expect(langs?.en).toBeTruthy();
      expect(langs?.uz).toBeTruthy();
      expect(langs?.ru).toBeTruthy();
      expect(langs?.["x-default"]).toBe(langs?.en);
    }
  });

  it("allows crawling public pages, disallows /api/, and advertises sitemap.xml and host", () => {
    const config = robots();
    const rules = Array.isArray(config.rules) ? config.rules[0] : config.rules;

    expect(rules?.allow).toBe("/");
    expect(rules?.disallow).toBe("/api/");
    expect(config.sitemap).toBe(`${siteUrl}/sitemap.xml`);
    expect(config.host).toBe(siteUrl);
  });

  it("exposes valid web manifest and factual static /llms.txt for AI crawlers", async () => {
    const webManifest = manifest();
    expect(webManifest.name).toBe(siteConfig.brand.name);
    expect(webManifest.start_url).toBe("/en");
    expect(webManifest.background_color).toBe("#060f0c");
    expect(webManifest.icons?.[0]?.src).toBe("/images/app-icon.png");

    const response = getLlmsTxt();
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toContain("text/plain");
    const body = await response.text();
    expect(body).toContain("# EyeKoa");
    expect(body).toContain("5.2 MB");
    expect(body).toContain("~15 MB");
    expect(body).toContain(`${siteUrl}/uz`);
    expect(body).toContain(siteConfig.urls.aao202020);
  });
});
