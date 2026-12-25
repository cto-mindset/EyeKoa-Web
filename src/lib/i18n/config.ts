// Supported locale constants, types, and runtime locale guard kept free of dictionary bundles.

export const LOCALES = ["en", "uz", "ru"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE_NAME = "eyekoa_locale";

export const LOCALE_LABELS: Record<Locale, string> = {
  en: "EN",
  uz: "UZ",
  ru: "RU",
};

export const LOCALE_NAMES: Record<Locale, string> = {
  en: "English",
  uz: "O'zbekcha",
  ru: "Русский",
};

export const LOCALE_HTML_LANG: Record<Locale, string> = {
  en: "en",
  uz: "uz",
  ru: "ru",
};

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}
