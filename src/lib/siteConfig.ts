// Centralized editable EyeKoa operator, legal, release, pricing, and feature-flag config.

export type EnvMap = Record<string, string | undefined>;

export interface ReleaseInfo {
  version: string;
  platform: "windows" | "macos" | "android" | "ios";
  status: "live" | "coming_soon" | "beta";
  sizeLabel: string;
  ramLabel: string | null;
  url: string | null;
  sha256: string | null;
  codeSigned: boolean;
  releasedAt: string | null;
}

export interface RoadmapPhase {
  phase: string;
  status: "live" | "next" | "planned" | "future";
  titleKey: string;
  target: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    tagline: string;
    domain: string;
  };
  operator: {
    name: string;
    country: string;
    city: string;
  };
  legal: {
    jurisdiction: string;
    refundDays: number;
    effectiveDate: string;
  };
  contactEmail: string;
  urls: {
    site: string;
    account: string;
    releases: string;
    github: string | null;
    twitter: string | null;
    telegram: string | null;
    aao202020: string;
    blinkRateStudy: string;
    incompleteBlinksStudy: string;
  };
  features: {
    accountPortalLinkEnabled: boolean;
    liveCheckoutEnabled: boolean;
  };
  seo: {
    googleVerification: string | null;
    yandexVerification: string | null;
  };
  releases: {
    windows: ReleaseInfo;
    macos: ReleaseInfo;
    android: ReleaseInfo;
    ios: ReleaseInfo;
  };
  pricing: {
    free: {
      id: "desktop_free";
      priceUsd: 0;
      billingCycle: "free";
    };
    pro: {
      id: "companion_pro";
      priceUsd: 15;
      billingCycle: "one_time";
    };
  };
  roadmap: RoadmapPhase[];
}

export const DEFAULT_SITE_URL = "https://eyekoa.com";
const DEFAULT_ACCOUNT_URL = "https://account.eyekoa.com";
const DEFAULT_RELEASES_BASE = "https://releases.eyekoa.com";
const DEFAULT_WINDOWS_URL = `${DEFAULT_RELEASES_BASE}/EyeKoa_0.1.0_x64-setup.exe`;

function readString(env: EnvMap, key: string): string | null {
  const value = env[key];
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function readOptionalUrl(raw: string | undefined, name: string): string | null {
  if (typeof raw !== "string") return null;
  const trimmed = raw.trim();
  if (trimmed.length === 0) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      console.warn(`Invalid URL protocol for ${name}; ignoring value.`);
      return null;
    }
    return trimmed.replace(/\/+$/, "");
  } catch {
    console.warn(`Malformed URL for ${name}; ignoring value.`);
    return null;
  }
}

function readUrl(env: EnvMap, key: string, fallback: string): string {
  return readOptionalUrl(env[key], key) ?? fallback;
}

function readBoolean(env: EnvMap, key: string, fallback: boolean): boolean {
  const raw = readString(env, key)?.toLowerCase();
  if (raw === "true" || raw === "1") return true;
  if (raw === "false" || raw === "0") return false;
  return fallback;
}

export function buildSiteConfig(env: EnvMap = {}): SiteConfig {
  const paddleClientToken = readString(env, "NEXT_PUBLIC_PADDLE_CLIENT_TOKEN");
  const paddleProPriceId = readString(env, "NEXT_PUBLIC_PADDLE_PRO_PRICE_ID");

  return {
    brand: {
      name: "EyeKoa",
      tagline: "Calm eye-rest & 20-20-20 companion across desktop and mobile",
      domain: "eyekoa.com",
    },
    operator: {
      name: "EyeKoa",
      country: "Uzbekistan",
      city: "Tashkent",
    },
    legal: {
      jurisdiction: "Republic of Uzbekistan",
      refundDays: 14,
      effectiveDate: "2026-12-25",
    },
    contactEmail: "hello@eyekoa.com",
    urls: {
      site: readUrl(env, "NEXT_PUBLIC_SITE_URL", DEFAULT_SITE_URL),
      account: readUrl(env, "NEXT_PUBLIC_ACCOUNT_URL", DEFAULT_ACCOUNT_URL),
      releases: DEFAULT_RELEASES_BASE,
      github: readOptionalUrl(env.NEXT_PUBLIC_GITHUB_URL, "NEXT_PUBLIC_GITHUB_URL"),
      twitter: readOptionalUrl(env.NEXT_PUBLIC_TWITTER_URL, "NEXT_PUBLIC_TWITTER_URL"),
      telegram: readOptionalUrl(env.NEXT_PUBLIC_TELEGRAM_URL, "NEXT_PUBLIC_TELEGRAM_URL"),
      aao202020: "https://www.aao.org/eye-health/tips-prevention/computer-usage",
      blinkRateStudy: "https://pubmed.ncbi.nlm.nih.gov/1766652/",
      incompleteBlinksStudy: "https://pubmed.ncbi.nlm.nih.gov/23538437/",
    },
    features: {
      accountPortalLinkEnabled: readBoolean(env, "NEXT_PUBLIC_ACCOUNT_PORTAL_ENABLED", false),
      liveCheckoutEnabled: Boolean(paddleClientToken && paddleProPriceId),
    },
    seo: {
      googleVerification: readString(env, "NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION"),
      yandexVerification: readString(env, "NEXT_PUBLIC_YANDEX_VERIFICATION"),
    },
    releases: {
      windows: {
        version: "0.1.0",
        platform: "windows",
        status: "live",
        sizeLabel: "5.2 MB",
        ramLabel: "~15 MB",
        url: readUrl(env, "NEXT_PUBLIC_RELEASE_WINDOWS_URL", DEFAULT_WINDOWS_URL),
        sha256: readString(env, "NEXT_PUBLIC_RELEASE_WINDOWS_SHA256"),
        codeSigned: readBoolean(env, "NEXT_PUBLIC_WINDOWS_CODE_SIGNED", false),
        releasedAt: "2026-12-25",
      },
      macos: {
        version: "0.2.0",
        platform: "macos",
        status: "coming_soon",
        sizeLabel: "Planned",
        ramLabel: "~18 MB",
        url: null,
        sha256: null,
        codeSigned: false,
        releasedAt: null,
      },
      android: {
        version: "2.0.0",
        platform: "android",
        status: "coming_soon",
        sizeLabel: "Planned",
        ramLabel: null,
        url: null,
        sha256: null,
        codeSigned: false,
        releasedAt: null,
      },
      ios: {
        version: "2.0.0",
        platform: "ios",
        status: "coming_soon",
        sizeLabel: "Planned",
        ramLabel: null,
        url: null,
        sha256: null,
        codeSigned: false,
        releasedAt: null,
      },
    },
    pricing: {
      free: {
        id: "desktop_free",
        priceUsd: 0,
        billingCycle: "free",
      },
      pro: {
        id: "companion_pro",
        priceUsd: 15,
        billingCycle: "one_time",
      },
    },
    roadmap: [
      { phase: "01", status: "live", titleKey: "windows", target: "v0.1.0" },
      { phase: "02", status: "next", titleKey: "macos", target: "2027 Q1" },
      { phase: "03", status: "planned", titleKey: "mobile", target: "2027 Q2" },
      { phase: "04", status: "future", titleKey: "enterprise", target: "2027 Q4" },
    ],
  };
}

export const siteConfig: SiteConfig = buildSiteConfig({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_ACCOUNT_URL: process.env.NEXT_PUBLIC_ACCOUNT_URL,
  NEXT_PUBLIC_ACCOUNT_PORTAL_ENABLED: process.env.NEXT_PUBLIC_ACCOUNT_PORTAL_ENABLED,
  NEXT_PUBLIC_RELEASE_WINDOWS_URL: process.env.NEXT_PUBLIC_RELEASE_WINDOWS_URL,
  NEXT_PUBLIC_RELEASE_WINDOWS_SHA256: process.env.NEXT_PUBLIC_RELEASE_WINDOWS_SHA256,
  NEXT_PUBLIC_WINDOWS_CODE_SIGNED: process.env.NEXT_PUBLIC_WINDOWS_CODE_SIGNED,
  NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: process.env.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
  NEXT_PUBLIC_PADDLE_PRO_PRICE_ID: process.env.NEXT_PUBLIC_PADDLE_PRO_PRICE_ID,
  NEXT_PUBLIC_GITHUB_URL: process.env.NEXT_PUBLIC_GITHUB_URL,
  NEXT_PUBLIC_TWITTER_URL: process.env.NEXT_PUBLIC_TWITTER_URL,
  NEXT_PUBLIC_TELEGRAM_URL: process.env.NEXT_PUBLIC_TELEGRAM_URL,
  NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  NEXT_PUBLIC_YANDEX_VERIFICATION: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
});
