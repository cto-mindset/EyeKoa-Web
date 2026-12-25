// Schema.org JSON-LD builders and script-safe serializer backed by siteConfig and dictionaries.
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildLocalizedUrl, normalizeSiteUrl } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/siteConfig";

export interface FaqEntryInput {
  question: string;
  answer: string;
}

export interface OrganizationJsonLd {
  "@context": "https://schema.org";
  "@type": "Organization";
  name: string;
  url: string;
  email: string;
  logo: string;
}

export interface SoftwareAppJsonLd {
  "@context": "https://schema.org";
  "@type": "SoftwareApplication";
  name: string;
  description: string;
  url: string;
  downloadUrl?: string;
  operatingSystem: "Windows";
  applicationCategory: "HealthApplication";
  softwareVersion: string;
  offers: {
    "@type": "Offer";
    price: string;
    priceCurrency: "USD";
  };
  inLanguage: Locale;
}

export interface ProductOfferJsonLd {
  "@context": "https://schema.org";
  "@type": "Product";
  name: string;
  description: string;
  brand: {
    "@type": "Brand";
    name: string;
  };
  offers: {
    "@type": "Offer";
    price: string;
    priceCurrency: "USD";
    availability: "https://schema.org/InStock" | "https://schema.org/PreOrder";
    url: string;
  };
}

export interface FaqPageJsonLd {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  mainEntity: Array<{
    "@type": "Question";
    name: string;
    acceptedAnswer: {
      "@type": "Answer";
      text: string;
    };
  }>;
}

export function buildOrganizationJsonLd(): OrganizationJsonLd {
  const siteUrl = normalizeSiteUrl(siteConfig.urls.site);
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.brand.name,
    url: siteUrl,
    email: siteConfig.contactEmail,
    logo: `${siteUrl}/images/app-icon.png`,
  };
}

export function buildSoftwareAppJsonLd(locale: Locale): SoftwareAppJsonLd {
  const dict = getDictionary(locale);
  const windows = siteConfig.releases.windows;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.brand.name,
    description: dict.meta.defaultDescription,
    url: buildLocalizedUrl(locale, "/download"),
    ...(windows.url ? { downloadUrl: windows.url } : {}),
    operatingSystem: "Windows",
    applicationCategory: "HealthApplication",
    softwareVersion: windows.version,
    offers: {
      "@type": "Offer",
      price: String(siteConfig.pricing.free.priceUsd),
      priceCurrency: "USD",
    },
    inLanguage: locale,
  };
}

export function buildProductOfferJsonLd(locale: Locale): ProductOfferJsonLd {
  const dict = getDictionary(locale);
  const availability = siteConfig.features.liveCheckoutEnabled
    ? "https://schema.org/InStock"
    : "https://schema.org/PreOrder";

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${siteConfig.brand.name} Companion Pro`,
    description: dict.pages.pricing.pro.description,
    brand: {
      "@type": "Brand",
      name: siteConfig.brand.name,
    },
    offers: {
      "@type": "Offer",
      price: String(siteConfig.pricing.pro.priceUsd),
      priceCurrency: "USD",
      availability,
      url: buildLocalizedUrl(locale, "/pricing"),
    },
  };
}

export function buildFaqJsonLd(items: FaqEntryInput[]): FaqPageJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serializeJsonLd(data: unknown): string {
  return (JSON.stringify(data) ?? "null").replace(/</g, "\\u003c");
}
