// Architectural full-width hairline navigation bar with locale switcher, theme toggle, and mobile drawer.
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
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#98e0bc]";

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--ek-divider)] bg-[var(--ek-nav-bg)] text-[var(--ek-text)] backdrop-blur-xl transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[72px] lg:px-14">
        <Link
          href={`/${locale}`}
          aria-label={dict.nav.homeLabel}
          className={cn("flex shrink-0 items-center gap-2.5 rounded-sm text-[var(--ek-text)]", focusRing)}
        >
          <Image
            src="/images/app-icon.png"
            alt=""
            width={28}
            height={28}
            loading="eager"
            className="h-7 w-7 rounded-md"
          />
          <span className="font-display text-lg font-semibold tracking-[-0.03em]">
            {siteConfig.brand.name}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
          {navLinks.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative py-1 text-[14px] font-medium transition-colors duration-150",
                  focusRing,
                  active
                    ? "text-[var(--ek-mint)] after:absolute after:inset-x-0 after:-bottom-[2px] after:h-[1.5px] after:bg-[var(--ek-mint)]"
                    : "text-[var(--ek-text-secondary)] hover:text-[var(--ek-text)]",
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
                "inline-flex items-center gap-1 py-1 text-[14px] font-medium text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]",
                focusRing,
              )}
            >
              <span>{dict.nav.account}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <div
            role="group"
            aria-label={dict.nav.languageLabel}
            className="flex items-center gap-2.5 text-xs font-medium tracking-wide"
          >
            {LOCALES.map((loc) => (
              <Link
                key={loc}
                href={swapLocaleInPath(pathname, loc)}
                onClick={() => persistLocaleCookie(loc)}
                hrefLang={loc}
                aria-current={loc === locale ? "true" : undefined}
                className={cn(
                  "rounded-sm px-1 py-0.5 transition-colors",
                  focusRing,
                  loc === locale
                    ? "font-semibold text-[var(--ek-text)] underline decoration-[var(--ek-mint)] underline-offset-4"
                    : "text-[var(--ek-text-muted)] hover:text-[var(--ek-text)]",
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
              "flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]",
              focusRing,
            )}
          >
            {isLight ? (
              <Moon className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Sun className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <Link
            href={`/${locale}/download`}
            className={cn(
              "inline-flex h-9 items-center bg-[var(--ek-mint)] px-4 text-[13px] font-semibold tracking-[-0.01em] text-[var(--ek-btn-text)] transition-colors hover:opacity-90",
              focusRing,
            )}
          >
            {dict.nav.downloadCta}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => setTheme(isLight ? "dark" : "light")}
            aria-label={isLight ? dict.nav.themeToDark : dict.nav.themeToLight}
            className={cn(
              "flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm text-[var(--ek-text-secondary)] hover:text-[var(--ek-text)]",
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
              "flex h-9 w-9 cursor-pointer items-center justify-center rounded-sm text-[var(--ek-text)]",
              focusRing,
            )}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="border-t border-[var(--ek-divider)] bg-[var(--ek-void)] px-5 pb-6 pt-4 lg:hidden"
          >
            <nav aria-label="Mobile" className="flex flex-col divide-y divide-[var(--ek-divider)]">
              {navLinks.map((item) => {
                const active = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "py-3.5 text-base font-medium",
                      active ? "text-[var(--ek-mint)]" : "text-[var(--ek-text)]",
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
                    "inline-flex items-center justify-between py-3.5 text-base font-medium text-[var(--ek-text)]",
                    focusRing,
                  )}
                >
                  <span>{dict.nav.account}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}
            </nav>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ek-divider)] pt-5">
              <div
                role="group"
                aria-label={dict.nav.languageLabel}
                className="flex items-center gap-4 text-xs font-semibold"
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
                      "py-1",
                      focusRing,
                      loc === locale
                        ? "text-[var(--ek-mint)] underline decoration-[var(--ek-mint)] underline-offset-4"
                        : "text-[var(--ek-text-muted)]",
                    )}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                ))}
              </div>
              <Link
                href={`/${locale}/download`}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "inline-flex h-10 items-center bg-[var(--ek-mint)] px-5 text-sm font-semibold text-[var(--ek-btn-text)]",
                  focusRing,
                )}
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
