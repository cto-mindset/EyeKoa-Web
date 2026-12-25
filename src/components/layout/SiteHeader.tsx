// Sticky frosted navigation header with locale switcher, theme toggle, and mobile drawer.
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/siteConfig";
import {
  LOCALE_COOKIE_NAME,
  LOCALE_LABELS,
  LOCALES,
  isLocale,
  type Locale,
} from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";
import { usePreferencesStore } from "@/store/usePreferencesStore";
import { buttonClasses } from "@/components/ui/Button";

export interface SiteHeaderProps {
  locale: Locale;
  dict: Dictionary;
}

function swapLocaleInPath(pathname: string | null, nextLocale: Locale): string {
  if (!pathname) return `/${nextLocale}`;
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) {
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }
  return `/${nextLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

function persistLocaleCookie(nextLocale: Locale): void {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
}

export function SiteHeader({ locale, dict }: SiteHeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const theme = usePreferencesStore((state) => state.theme);
  const setTheme = usePreferencesStore((state) => state.setTheme);

  const navLinks = [
    { href: `/${locale}/ecosystem`, label: dict.nav.ecosystem },
    { href: `/${locale}/download`, label: dict.nav.download },
    { href: `/${locale}/pricing`, label: dict.nav.pricing },
  ];

  const showAccount = siteConfig.features.accountPortalLinkEnabled;
  const isLight = theme === "light";

  useEffect(() => {
    if (!menuOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const focusRing =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]";

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--ek-divider)] bg-[var(--ek-nav-bg)] backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${locale}`}
          aria-label={dict.nav.homeLabel}
          className={cn("flex shrink-0 items-center gap-2.5 rounded-lg text-[var(--ek-text)]", focusRing)}
        >
          <Image
            src="/images/app-icon.png"
            alt=""
            width={30}
            height={30}
            loading="eager"
            className="h-[30px] w-[30px] rounded-lg border border-[var(--ek-card-border)]"
          />
          <span className="text-base font-semibold tracking-tight">{siteConfig.brand.name}</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-150",
                  focusRing,
                  active
                    ? "bg-[var(--ek-forest)] text-[var(--ek-sprout)]"
                    : "text-[var(--ek-text-secondary)] hover:bg-[var(--ek-card)] hover:text-[var(--ek-text)]",
                )}
              >
                {item.label}
              </Link>
            );
          })}
          {showAccount ? (
            <a
              href={siteConfig.urls.account}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-[var(--ek-text-secondary)] transition-colors hover:bg-[var(--ek-card)] hover:text-[var(--ek-text)]",
                focusRing,
              )}
            >
              <span>{dict.nav.account}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <div
            role="group"
            aria-label={dict.nav.languageLabel}
            className="flex items-center rounded-full border border-[var(--ek-card-border)] bg-[var(--ek-card)] p-0.5"
          >
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={swapLocaleInPath(pathname, loc)}
                onClick={() => persistLocaleCookie(loc)}
                hrefLang={loc}
                aria-current={loc === locale ? "true" : undefined}
                className={cn(
                  "rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
                  focusRing,
                  loc === locale
                    ? "bg-[var(--ek-mint)] text-[var(--ek-btn-text)]"
                    : "text-[var(--ek-text-secondary)] hover:text-[var(--ek-text)]",
                )}
              >
                {LOCALE_LABELS[loc]}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            aria-label={isLight ? dict.nav.themeToDark : dict.nav.themeToLight}
            className={cn(
              "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--ek-card-border)] bg-[var(--ek-card)] text-[var(--ek-text-secondary)] transition-colors hover:border-[var(--ek-mint)] hover:text-[var(--ek-text)]",
              focusRing,
            )}
          >
            {isLight ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link href={`/${locale}/download`} className={buttonClasses("primary", "sm")}>
            {dict.nav.downloadCta}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            aria-label={isLight ? dict.nav.themeToDark : dict.nav.themeToLight}
            className={cn(
              "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--ek-card-border)] bg-[var(--ek-card)] text-[var(--ek-text-secondary)]",
              focusRing,
            )}
          >
            {isLight ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? dict.nav.closeMenu : dict.nav.openMenu}
            onClick={() => setMenuOpen((prev) => !prev)}
            className={cn(
              "flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--ek-card-border)] bg-[var(--ek-card)] text-[var(--ek-text)]",
              focusRing,
            )}
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[var(--ek-divider)] bg-[var(--ek-window)] px-4 pb-5 pt-3 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--ek-text)] hover:bg-[var(--ek-card)]",
                      active && "bg-[var(--ek-forest)] text-[var(--ek-sprout)]",
                      focusRing,
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}
              {showAccount ? (
                <a
                  href={siteConfig.urls.account}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "inline-flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--ek-text)] hover:bg-[var(--ek-card)]",
                    focusRing,
                  )}
                >
                  <span>{dict.nav.account}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </nav>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--ek-divider)] pt-4">
              <div
                role="group"
                aria-label={dict.nav.languageLabel}
                className="flex items-center rounded-full border border-[var(--ek-card-border)] bg-[var(--ek-card)] p-0.5"
              >
                {LOCALES.map((loc) => (
                  <Link
                    key={loc}
                    href={swapLocaleInPath(pathname, loc)}
                    onClick={() => {
                      persistLocaleCookie(loc);
                      setMenuOpen(false);
                    }}
                    hrefLang={loc}
                    aria-current={loc === locale ? "true" : undefined}
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-semibold",
                      focusRing,
                      loc === locale
                        ? "bg-[var(--ek-mint)] text-[var(--ek-btn-text)]"
                        : "text-[var(--ek-text-secondary)]",
                    )}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                ))}
              </div>
              <Link
                href={`/${locale}/download`}
                onClick={() => setMenuOpen(false)}
                className={buttonClasses("primary", "sm")}
              >
                {dict.nav.downloadCta}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
