// Tests recursive key parity and non-empty copy across en, uz, and ru dictionaries.
import { describe, expect, it } from "vitest";
import { LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";

function collectLeafEntries(value: unknown, prefix = ""): Array<[string, string]> {
  if (typeof value === "string") {
    return [[prefix, value]];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, idx) => collectLeafEntries(item, `${prefix}[${idx}]`));
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
      collectLeafEntries(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [];
}

describe("i18n dictionaries", () => {
  const baselineEntries = collectLeafEntries(getDictionary("en"));
  const baselineKeys = baselineEntries.map(([key]) => key).sort();

  for (const locale of LOCALES) {
    it(`has full key parity and clean non-empty leaves for ${locale}`, () => {
      const entries = collectLeafEntries(getDictionary(locale));
      const keys = entries.map(([key]) => key).sort();

      expect(keys).toEqual(baselineKeys);

      for (const [key, text] of entries) {
        expect(text.trim().length, `Empty leaf at ${locale}:${key}`).toBeGreaterThan(0);
        expect(text, `Placeholder TBD found at ${locale}:${key}`).not.toContain("TBD");
      }
    });
  }
});
