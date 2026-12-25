// Tests for locale negotiation, validation, and proxy redirect loop protection.
import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { isLocale } from "@/lib/i18n/config";
import { negotiateLocale, resolveProxyRedirect } from "@/lib/i18n/negotiateLocale";
import { proxy } from "@/proxy";

describe("isLocale", () => {
  it("accepts supported locales only", () => {
    expect(isLocale("en")).toBe(true);
    expect(isLocale("uz")).toBe(true);
    expect(isLocale("ru")).toBe(true);
    expect(isLocale("en-US")).toBe(false);
    expect(isLocale("fr")).toBe(false);
    expect(isLocale("")).toBe(false);
  });
});

describe("negotiateLocale", () => {
  it("selects uz from Uzbek Accept-Language header", () => {
    expect(negotiateLocale("uz-UZ,uz;q=0.9,en;q=0.8")).toBe("uz");
  });

  it("selects ru from Russian Accept-Language header", () => {
    expect(negotiateLocale("ru-RU,ru;q=0.9")).toBe("ru");
  });

  it("handles malformed Accept-Language without throwing and falls back to en", () => {
    expect(negotiateLocale("*;;q=bad,fr-FR;q=0.9")).toBe("en");
  });

  it("prioritizes valid cookie locale over Accept-Language", () => {
    expect(negotiateLocale("en-US", "uz")).toBe("uz");
  });

  it("falls back to en when header is null and cookie is invalid", () => {
    expect(negotiateLocale(null, "invalid")).toBe("en");
  });

  it("respects q-values when multiple supported languages are present", () => {
    expect(negotiateLocale("en;q=0.5,ru;q=0.9,uz;q=0.4")).toBe("ru");
  });

  it("ignores q=0 entries", () => {
    expect(negotiateLocale("uz;q=0,ru;q=0.7")).toBe("ru");
  });
});

describe("resolveProxyRedirect", () => {
  it("redirects root and unlocalized routes to negotiated locale prefix", () => {
    expect(resolveProxyRedirect("/", "en-US,en;q=0.9")).toBe("/en");
    expect(resolveProxyRedirect("/pricing", "en-US,en;q=0.9")).toBe("/en/pricing");
    expect(resolveProxyRedirect("/", "uz-UZ,uz;q=0.9")).toBe("/uz");
    expect(resolveProxyRedirect("/download", "en-US", "ru")).toBe("/ru/download");
  });

  it("redirects unsupported locale segments cleanly without looping", () => {
    const frTarget = resolveProxyRedirect("/fr/pricing", "en-US");
    expect(frTarget).toBe("/en/fr/pricing");
    expect(resolveProxyRedirect(frTarget as string, "en-US")).toBeNull();

    const enUsTarget = resolveProxyRedirect("/en-US", "en-US");
    expect(enUsTarget).toBe("/en/en-US");
    expect(resolveProxyRedirect(enUsTarget as string, "en-US")).toBeNull();
  });

  it("skips localized routes, API routes, static assets, and SEO files", () => {
    expect(resolveProxyRedirect("/en", "uz-UZ")).toBeNull();
    expect(resolveProxyRedirect("/uz/download", "en-US")).toBeNull();
    expect(resolveProxyRedirect("/ru/pricing", "en-US")).toBeNull();
    expect(resolveProxyRedirect("/api/health", "en-US")).toBeNull();
    expect(resolveProxyRedirect("/images/koala/PEEK.webp", "en-US")).toBeNull();
    expect(resolveProxyRedirect("/sitemap.xml", "en-US")).toBeNull();
    expect(resolveProxyRedirect("/robots.txt", "en-US")).toBeNull();
    expect(resolveProxyRedirect("/manifest.webmanifest", "en-US")).toBeNull();
    expect(resolveProxyRedirect("/llms.txt", "en-US")).toBeNull();
    expect(resolveProxyRedirect("/_next/static/chunk.js", "en-US")).toBeNull();
  });
});

describe("proxy handler", () => {
  it("returns 307 redirect preserving query string for unlocalized paths", () => {
    const request = new NextRequest("https://eyekoa.com/pricing?ref=grant&plan=pro", {
      headers: { "accept-language": "ru-RU,ru;q=0.9" },
    });
    const response = proxy(request);

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("https://eyekoa.com/ru/pricing?ref=grant&plan=pro");
  });

  it("passes localized routes through without redirecting", () => {
    const request = new NextRequest("https://eyekoa.com/en/pricing", {
      headers: { "accept-language": "uz-UZ,uz;q=0.9" },
    });
    const response = proxy(request);

    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("x-middleware-next")).toBe("1");
  });
});
