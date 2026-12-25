// Tests default siteConfig values and environment variable override behavior.
import { describe, expect, it } from "vitest";
import { buildSiteConfig, siteConfig } from "@/lib/siteConfig";

describe("siteConfig", () => {
  it("exposes verified EyeKoa defaults independently of ambient env", () => {
    const defaults = buildSiteConfig({});

    expect(defaults.contactEmail).toBe("hello@eyekoa.com");
    expect(defaults.legal.jurisdiction.length).toBeGreaterThan(0);
    expect(defaults.urls.account).toBe("https://account.eyekoa.com");
    expect(defaults.features.accountPortalLinkEnabled).toBe(false);
    expect(defaults.features.liveCheckoutEnabled).toBe(false);
    expect(defaults.pricing.pro.priceUsd).toBe(15);
    expect(defaults.pricing.pro.billingCycle).toBe("one_time");
    expect(defaults.roadmap).toHaveLength(4);
    expect(siteConfig.contactEmail).toBe("hello@eyekoa.com");
  });

  it("overrides portal, release, and checkout flags from provided env", () => {
    const custom = buildSiteConfig({
      NEXT_PUBLIC_ACCOUNT_PORTAL_ENABLED: "true",
      NEXT_PUBLIC_ACCOUNT_URL: "https://my.eyekoa.com",
      NEXT_PUBLIC_SITE_URL: "https://preview.eyekoa.com/",
      NEXT_PUBLIC_RELEASE_WINDOWS_SHA256: "abc123",
      NEXT_PUBLIC_WINDOWS_CODE_SIGNED: "true",
      NEXT_PUBLIC_PADDLE_CLIENT_TOKEN: "live_tok",
      NEXT_PUBLIC_PADDLE_PRO_PRICE_ID: "pri_123",
    });

    expect(custom.features.accountPortalLinkEnabled).toBe(true);
    expect(custom.urls.account).toBe("https://my.eyekoa.com");
    expect(custom.urls.site).toBe("https://preview.eyekoa.com");
    expect(custom.releases.windows.sha256).toBe("abc123");
    expect(custom.releases.windows.codeSigned).toBe(true);
    expect(custom.features.liveCheckoutEnabled).toBe(true);
  });

  it("keeps safe defaults when env overrides are blank or whitespace", () => {
    const fallback = buildSiteConfig({
      NEXT_PUBLIC_ACCOUNT_URL: "   ",
      NEXT_PUBLIC_RELEASE_WINDOWS_SHA256: "",
      NEXT_PUBLIC_ACCOUNT_PORTAL_ENABLED: "false",
    });

    expect(fallback.urls.account).toBe("https://account.eyekoa.com");
    expect(fallback.releases.windows.sha256).toBeNull();
    expect(fallback.features.accountPortalLinkEnabled).toBe(false);
  });

  it("falls back safely on malformed or non-http(s) URL overrides", () => {
    const safe = buildSiteConfig({
      NEXT_PUBLIC_SITE_URL: "not-a-valid-url",
      NEXT_PUBLIC_ACCOUNT_URL: "javascript:alert(1)",
    });

    expect(safe.urls.site).toBe("https://eyekoa.com");
    expect(safe.urls.account).toBe("https://account.eyekoa.com");
  });
});
