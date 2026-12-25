// Scalable accessible locale dropdown switcher for desktop navbar and mobile drawer.
"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Check, ChevronDown, Globe } from "lucide-react";
import { cn } from "@/lib/cn";
import {
  LOCALE_COOKIE_NAME,
  LOCALE_LABELS,
  LOCALE_NAMES,
  LOCALES,
  isLocale,
  type Locale,
} from "@/lib/i18n/config";

export interface LocaleSwitcherProps {
  locale: Locale;
  languageLabel: string;
  variant: "desktop" | "mobile";
  onSelect?: () => void;
}

const FOCUS_RING =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#98e0bc]";

export function swapLocaleInPath(pathname: string | null, nextLocale: Locale): string {
  if (!pathname) return `/${nextLocale}`;
  const segments = pathname.split("/");
  if (segments[1] && isLocale(segments[1])) {
    segments[1] = nextLocale;
    return segments.join("/") || `/${nextLocale}`;
  }
  return `/${nextLocale}${pathname.startsWith("/") ? pathname : `/${pathname}`}`;
}

export function persistLocaleCookie(nextLocale: Locale): void {
  if (typeof document === "undefined") return;
  document.cookie = `${LOCALE_COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; samesite=lax`;
}

export function LocaleSwitcher({
  locale,
  languageLabel,
  variant,
  onSelect,
}: LocaleSwitcherProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [lastPathname, setLastPathname] = useState(pathname);
  const menuId = useId();
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  // Close menu whenever the route pathname changes without an effect-triggered re-render cascade.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    if (!open || variant !== "desktop") return;

    const handlePointerDown = (event: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, variant]);

  const handleSelectLocale = (nextLocale: Locale) => {
    persistLocaleCookie(nextLocale);
    setOpen(false);
    onSelect?.();
  };

  const focusItem = (index: number) => {
    const clamped = (index + LOCALES.length) % LOCALES.length;
    itemRefs.current[clamped]?.focus();
  };

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (variant !== "desktop") return;
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      const targetIndex = event.key === "ArrowDown" ? 0 : LOCALES.length - 1;
      requestAnimationFrame(() => focusItem(targetIndex));
    }
  };

  const handleMenuKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    if (variant !== "desktop") return;
    const currentIndex = itemRefs.current.findIndex((el) => el === document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusItem(currentIndex < 0 ? 0 : currentIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusItem(currentIndex < 0 ? LOCALES.length - 1 : currentIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusItem(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusItem(LOCALES.length - 1);
    }
  };

  if (variant === "mobile") {
    return (
      <div className="w-full" ref={containerRef}>
        <button
          ref={triggerRef}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${languageLabel}: ${LOCALE_NAMES[locale]}`}
          onClick={() => setOpen((prev) => !prev)}
          className={cn(
            "flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-sm border border-[var(--ek-divider)] px-3 text-sm font-medium text-[var(--ek-text)] transition-colors hover:border-[var(--ek-card-border-strong)] hover:bg-[var(--ek-forest)]",
            FOCUS_RING,
          )}
        >
          <span className="inline-flex items-center gap-2.5">
            <Globe className="h-4 w-4 shrink-0 text-[var(--ek-text-muted)]" aria-hidden="true" />
            <span>{LOCALE_NAMES[locale]}</span>
          </span>
          <span className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--ek-text-muted)]">
            <span>{LOCALE_LABELS[locale]}</span>
            <ChevronDown
              className={cn("h-4 w-4 transition-transform duration-150", open && "rotate-180")}
              aria-hidden="true"
            />
          </span>
        </button>

        {open ? (
          <div
            id={menuId}
            aria-label={languageLabel}
            className="mt-2 max-h-56 overflow-y-auto rounded-sm border border-[var(--ek-divider)] bg-[var(--ek-window)] p-1"
          >
            {LOCALES.map((loc) => {
              const active = loc === locale;
              return (
                <Link
                  key={loc}
                  href={swapLocaleInPath(pathname, loc)}
                  onClick={() => handleSelectLocale(loc)}
                  hrefLang={loc}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "flex items-center justify-between rounded-sm px-3 py-2.5 text-sm transition-colors",
                    FOCUS_RING,
                    active
                      ? "bg-[var(--ek-forest)] font-semibold text-[var(--ek-mint)]"
                      : "text-[var(--ek-text-secondary)] hover:bg-[var(--ek-forest)] hover:text-[var(--ek-text)]",
                  )}
                >
                  <span>{LOCALE_NAMES[loc]}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase text-[var(--ek-text-muted)]">
                    <span>{LOCALE_LABELS[loc]}</span>
                    {active ? <Check className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" /> : null}
                  </span>
                </Link>
              );
            })}
          </div>
        ) : null}
      </div>
    );
  }

  return (
    <div className="relative" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls={menuId}
        aria-label={`${languageLabel}: ${LOCALE_NAMES[locale]}`}
        onClick={() => setOpen((prev) => !prev)}
        onKeyDown={handleTriggerKeyDown}
        className={cn(
          "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-sm border border-[var(--ek-divider)] px-2.5 text-xs font-semibold tracking-wide text-[var(--ek-text)] transition-colors hover:border-[var(--ek-card-border-strong)] hover:bg-[var(--ek-forest)]",
          FOCUS_RING,
        )}
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-[var(--ek-text-muted)]" aria-hidden="true" />
        <span>{LOCALE_LABELS[locale]}</span>
        <ChevronDown
          className={cn("h-3.5 w-3.5 shrink-0 text-[var(--ek-text-muted)] transition-transform duration-150", open && "rotate-180")}
          aria-hidden="true"
        />
      </button>

      {open ? (
        <div
          id={menuId}
          role="menu"
          aria-label={languageLabel}
          onKeyDown={handleMenuKeyDown}
          className="absolute right-0 top-full z-50 mt-2 max-h-72 min-w-[188px] overflow-y-auto rounded-sm border border-[var(--ek-card-border-strong)] bg-[var(--ek-window)] p-1 shadow-[var(--ek-card-shadow)]"
        >
          {LOCALES.map((loc, index) => {
            const active = loc === locale;
            return (
              <Link
                key={loc}
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                role="menuitem"
                href={swapLocaleInPath(pathname, loc)}
                onClick={() => handleSelectLocale(loc)}
                hrefLang={loc}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex items-center justify-between gap-4 rounded-sm px-3 py-2 text-[13px] transition-colors",
                  FOCUS_RING,
                  active
                    ? "bg-[var(--ek-forest)] font-semibold text-[var(--ek-mint)]"
                    : "text-[var(--ek-text-secondary)] hover:bg-[var(--ek-forest)] hover:text-[var(--ek-text)]",
                )}
              >
                <span className="truncate">{LOCALE_NAMES[loc]}</span>
                <span className="inline-flex shrink-0 items-center gap-1.5 text-[11px] font-medium text-[var(--ek-text-muted)]">
                  <span>{LOCALE_LABELS[loc]}</span>
                  {active ? <Check className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" /> : null}
                </span>
              </Link>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
