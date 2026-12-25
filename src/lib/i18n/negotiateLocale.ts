// Resilient Accept-Language negotiator and loop-safe proxy redirect resolver.
import { DEFAULT_LOCALE, isLocale, type Locale } from "@/lib/i18n/config";

interface LanguageCandidate {
  primary: string;
  quality: number;
  order: number;
}

const SKIP_PREFIXES = ["/api", "/_next", "/images", "/brand"];
const SKIP_EXACT = new Set(["/favicon.ico", "/robots.txt", "/sitemap.xml", "/manifest.webmanifest"]);
const STATIC_EXTENSION_RE =
  /\.(png|jpg|jpeg|webp|avif|gif|svg|ico|css|js|mjs|map|woff|woff2|ttf|otf|json|xml|txt)$/i;
const LANG_TAG_RE = /^[a-z]{2,3}(-[a-z0-9]{2,8})*$/i;

function parseQuality(rawParams: string[]): number | null {
  for (const param of rawParams) {
    const trimmed = param.trim().toLowerCase();
    if (!trimmed) continue;
    if (!trimmed.startsWith("q=")) continue;
    const rawValue = trimmed.slice(2).trim();
    if (!rawValue || !/^(?:0(?:\.\d+)?|1(?:\.0+)?)$/.test(rawValue)) {
      return null;
    }
    const parsed = Number.parseFloat(rawValue);
    if (!Number.isFinite(parsed) || parsed < 0 || parsed > 1) return null;
    return parsed;
  }
  return 1;
}

function parseAcceptLanguage(header: string): LanguageCandidate[] {
  const candidates: LanguageCandidate[] = [];
  const entries = header.split(",");

  for (let i = 0; i < entries.length; i += 1) {
    const entry = entries[i]?.trim();
    if (!entry) continue;

    const parts = entry.split(";");
    const rawTag = parts[0]?.trim().toLowerCase() ?? "";
    if (!rawTag || rawTag === "*" || !LANG_TAG_RE.test(rawTag)) continue;

    const quality = parseQuality(parts.slice(1));
    if (quality === null || quality === 0) continue;

    const primary = rawTag.split("-")[0] ?? "";
    if (!primary) continue;

    candidates.push({ primary, quality, order: i });
  }

  candidates.sort((a, b) => (b.quality !== a.quality ? b.quality - a.quality : a.order - b.order));
  return candidates;
}

export function negotiateLocale(
  acceptLanguage: string | null,
  cookieLocale?: string | null,
): Locale {
  if (typeof cookieLocale === "string") {
    const normalizedCookie = cookieLocale.trim().toLowerCase();
    if (isLocale(normalizedCookie)) {
      return normalizedCookie;
    }
  }

  if (!acceptLanguage || typeof acceptLanguage !== "string") {
    return DEFAULT_LOCALE;
  }

  const candidates = parseAcceptLanguage(acceptLanguage);
  for (const candidate of candidates) {
    if (isLocale(candidate.primary)) {
      return candidate.primary;
    }
  }

  return DEFAULT_LOCALE;
}

export function shouldSkipLocaleRedirect(pathname: string): boolean {
  if (!pathname.startsWith("/")) return true;
  if (SKIP_EXACT.has(pathname)) return true;
  if (SKIP_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return true;
  }
  if (STATIC_EXTENSION_RE.test(pathname)) return true;
  return false;
}

export function resolveProxyRedirect(
  pathname: string,
  acceptLanguage: string | null,
  cookieLocale?: string | null,
): string | null {
  const normalizedPath = pathname || "/";
  if (shouldSkipLocaleRedirect(normalizedPath)) {
    return null;
  }

  const firstSegment = normalizedPath.split("/")[1] ?? "";
  if (isLocale(firstSegment)) {
    return null;
  }

  const locale = negotiateLocale(acceptLanguage, cookieLocale);
  return normalizedPath === "/" ? `/${locale}` : `/${locale}${normalizedPath}`;
}
