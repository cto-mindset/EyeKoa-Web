// Schema.org JSON-LD builders and script-safe serializer backed by siteConfig and dictionaries.
import { LOCALES, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { buildLocalizedUrl, normalizeSiteUrl } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/siteConfig";

export interface FaqEntryInput {
  question: string;
  answer: string;
}

export interface BreadcrumbItemInput {
  name: string;
  routePath: string;
}

export interface OrganizationJsonLd {
  "@context": "https://schema.org";
  "@type": "Organization";
  "@id": string;
  name: string;
  url: string;
  email: string;
  logo: string;
  contactPoint: {
    "@type": "ContactPoint";
    contactType: "customer support";
    email: string;
    availableLanguage: Locale[];
  };
  sameAs?: string[];
}

export interface WebSiteJsonLd {
  "@context": "https://schema.org";
  "@type": "WebSite";
  "@id": string;
  name: string;
  url: string;
  description: string;
  inLanguage: Locale;
  publisher: {
    "@id": string;
  };
}

export interface BreadcrumbListJsonLd {
  "@context": "https://schema.org";
  "@type": "BreadcrumbList";
  itemListElement: Array<{
    "@type": "ListItem";
    position: number;
    name: string;
    item: string;
  }>;
}

export interface SoftwareAppJsonLd {
  "@context": "https://schema.org";
  "@type": "SoftwareApplication";
  name: string;
  description: string;
  url: string;
  downloadUrl?: string;
  fileSize: string;
  screenshot: string;
  softwareRequirements: string;
  datePublished?: string;
  operatingSystem: "Windows";
  applicationCategory: "HealthApplication";
  softwareVersion: string;
  publisher: {
    "@id": string;
  };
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
  image: string;
  url: string;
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
    hasMerchantReturnPolicy: {
      "@type": "MerchantReturnPolicy";
      applicableCountry: "UZ";
      returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow";
      merchantReturnDays: number;
      returnFees: "https://schema.org/FreeReturn";
    };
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
  const sameAs = [siteConfig.urls.github, siteConfig.urls.twitter, siteConfig.urls.telegram].filter(
    (url): url is string => Boolean(url),
  );

  return {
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
      availableLanguage: [...LOCALES],
    },
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteJsonLd(locale: Locale): WebSiteJsonLd {
  const siteUrl = normalizeSiteUrl(siteConfig.urls.site);
  const localizedUrl = buildLocalizedUrl(locale, "/", siteUrl);
  const dict = getDictionary(locale);

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${localizedUrl}/#website`,
    name: siteConfig.brand.name,
    url: localizedUrl,
    description: dict.meta.defaultDescription,
    inLanguage: locale,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}

export function buildBreadcrumbJsonLd(
  locale: Locale,
  items: BreadcrumbItemInput[],
): BreadcrumbListJsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: buildLocalizedUrl(locale, entry.routePath),
    })),
  };
}

export function buildSoftwareAppJsonLd(locale: Locale): SoftwareAppJsonLd {
  const siteUrl = normalizeSiteUrl(siteConfig.urls.site);
  const dict = getDictionary(locale);
  const windows = siteConfig.releases.windows;

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.brand.name,
    description: dict.meta.defaultDescription,
    url: buildLocalizedUrl(locale, "/download", siteUrl),
    ...(windows.url ? { downloadUrl: windows.url } : {}),
    fileSize: windows.sizeLabel,
    screenshot: `${siteUrl}/images/screens/ui-mockup.webp`,
    softwareRequirements: "Windows 10/11 (64-bit)",
    ...(windows.releasedAt ? { datePublished: windows.releasedAt } : {}),
    operatingSystem: "Windows",
    applicationCategory: "HealthApplication",
    softwareVersion: windows.version,
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
    offers: {
      "@type": "Offer",
      price: String(siteConfig.pricing.free.priceUsd),
      priceCurrency: "USD",
    },
    inLanguage: locale,
  };
}

export function buildProductOfferJsonLd(locale: Locale): ProductOfferJsonLd {
  const siteUrl = normalizeSiteUrl(siteConfig.urls.site);
  const dict = getDictionary(locale);
  const pricingUrl = buildLocalizedUrl(locale, "/pricing", siteUrl);
  const availability = siteConfig.features.liveCheckoutEnabled
    ? "https://schema.org/InStock"
    : "https://schema.org/PreOrder";

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${siteConfig.brand.name} Companion Pro`,
    description: dict.pages.pricing.pro.description,
    image: `${siteUrl}/images/screens/phone-sync.webp`,
    url: pricingUrl,
    brand: {
      "@type": "Brand",
      name: siteConfig.brand.name,
    },
    offers: {
      "@type": "Offer",
      price: String(siteConfig.pricing.pro.priceUsd),
      priceCurrency: "USD",
      availability,
      url: pricingUrl,
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "UZ",
        returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
        merchantReturnDays: siteConfig.legal.refundDays,
        returnFees: "https://schema.org/FreeReturn",
      },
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
