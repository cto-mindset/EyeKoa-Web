// Unit tests for scalable LocaleSwitcher dropdown, path helper, and localized Hero baseline metrics.
import "@testing-library/jest-dom/vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LOCALE_COOKIE_NAME, LOCALE_NAMES, LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { LocaleSwitcher, swapLocaleInPath } from "@/components/layout/LocaleSwitcher";
import { HeroSection } from "@/components/sections/HeroSection";

vi.mock("next/navigation", () => ({
  usePathname: () => "/uz/pricing",
}));

afterEach(() => {
  cleanup();
  document.cookie = `${LOCALE_COOKIE_NAME}=; path=/; max-age=0`;
});

describe("swapLocaleInPath", () => {
  it("replaces or prepends the locale segment cleanly across edge cases", () => {
    expect(swapLocaleInPath(null, "ru")).toBe("/ru");
    expect(swapLocaleInPath("/uz/pricing", "en")).toBe("/en/pricing");
    expect(swapLocaleInPath("/en", "uz")).toBe("/uz");
    expect(swapLocaleInPath("/pricing", "ru")).toBe("/ru/pricing");
  });
});

describe("LocaleSwitcher (desktop)", () => {
  it("starts closed, opens dropdown with all locales, and marks the active locale", () => {
    render(<LocaleSwitcher locale="uz" languageLabel="Language" variant="desktop" />);

    const trigger = screen.getByRole("button", { name: "Language: O'zbekcha" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    fireEvent.click(trigger);

    expect(trigger).toHaveAttribute("aria-expanded", "true");
    const menu = screen.getByRole("menu", { name: "Language" });
    const items = within(menu).getAllByRole("menuitem");
    expect(items).toHaveLength(LOCALES.length);

    for (const loc of LOCALES) {
      const link = within(menu).getByRole("menuitem", { name: new RegExp(LOCALE_NAMES[loc]) });
      expect(link).toHaveAttribute("href", `/${loc}/pricing`);
      expect(link).toHaveAttribute("hreflang", loc);
      if (loc === "uz") {
        expect(link).toHaveAttribute("aria-current", "true");
      } else {
        expect(link).not.toHaveAttribute("aria-current");
      }
    }
  });

  it("closes on Escape and restores focus to the trigger button", () => {
    render(<LocaleSwitcher locale="uz" languageLabel="Language" variant="desktop" />);

    const trigger = screen.getByRole("button", { name: "Language: O'zbekcha" });
    fireEvent.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();

    fireEvent.keyDown(document, { key: "Escape" });

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("closes on outside pointerdown and persists locale cookie on selection", () => {
    const { container } = render(
      <div>
        <button type="button">Outside</button>
        <LocaleSwitcher locale="uz" languageLabel="Language" variant="desktop" />
      </div>,
    );

    const trigger = screen.getByRole("button", { name: "Language: O'zbekcha" });
    fireEvent.click(trigger);
    expect(screen.getByRole("menu")).toBeInTheDocument();

    fireEvent.pointerDown(screen.getByRole("button", { name: "Outside" }));
    expect(screen.queryByRole("menu")).not.toBeInTheDocument();

    fireEvent.click(trigger);
    const ruLink = screen.getByRole("menuitem", { name: new RegExp(LOCALE_NAMES.ru) });
    fireEvent.click(ruLink);

    expect(document.cookie).toContain(`${LOCALE_COOKIE_NAME}=ru`);
    expect(container.querySelector('[role="menu"]')).toBeNull();
  });
});

describe("LocaleSwitcher (mobile)", () => {
  it("toggles inline scrollable list and invokes onSelect when choosing a locale", () => {
    const onSelect = vi.fn();
    render(
      <LocaleSwitcher
        locale="uz"
        languageLabel="Til"
        variant="mobile"
        onSelect={onSelect}
      />,
    );

    const trigger = screen.getByRole("button", { name: "Til: O'zbekcha" });
    expect(trigger).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute("aria-expanded", "true");

    const enLink = screen.getByRole("link", { name: new RegExp(LOCALE_NAMES.en) });
    expect(enLink).toHaveAttribute("href", "/en/pricing");
    fireEvent.click(enLink);

    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(document.cookie).toContain(`${LOCALE_COOKIE_NAME}=en`);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
  });
});

describe("HeroSection localized metrics", () => {
  it.each([
    ["uz", "trekerlar"],
    ["ru", "трекеров"],
    ["en", "trackers"],
  ] as const)("renders localized trackersLabel (%s -> %s)", (locale, expectedLabel) => {
    const dict = getDictionary(locale);
    render(<HeroSection locale={locale} copy={dict.landing.hero} />);

    const matches = screen.getAllByText(expectedLabel);
    expect(matches.length).toBeGreaterThanOrEqual(1);
  });
});
