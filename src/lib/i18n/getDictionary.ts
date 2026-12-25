// Dictionary lookup helper returning the typed localization bundle for a locale.
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { en } from "@/lib/i18n/en";
import { uz } from "@/lib/i18n/uz";
import { ru } from "@/lib/i18n/ru";

const DICTIONARIES: Record<Locale, Dictionary> = {
  en,
  uz,
  ru,
};

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
