// Obsidian architectural footer with oversized sign-off wordmark, legal links, and scientific references.
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/types";

export interface SiteFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SiteFooter({ locale, dict }: SiteFooterProps) {
  const showAccount = siteConfig.features.accountPortalLinkEnabled;
  const socialLinks = [
    siteConfig.urls.github ? { label: "GitHub", href: siteConfig.urls.github } : null,
    siteConfig.urls.twitter ? { label: "X", href: siteConfig.urls.twitter } : null,
    siteConfig.urls.telegram ? { label: "Telegram", href: siteConfig.urls.telegram } : null,
  ].filter((item): item is { label: string; href: string } => item !== null);

  return (
    <footer className="ek-plate-obsidian border-t border-[var(--ek-divider)]">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div className="space-y-4">
            <Link href={`/${locale}`} className="inline-flex items-center gap-3 text-[var(--ek-text)]">
              <Image
                src="/images/app-icon.png"
                alt=""
                width={32}
                height={32}
                loading="eager"
                className="h-8 w-8 rounded-md"
              />
              <span className="font-display text-2xl font-semibold tracking-[-0.03em]">
                {siteConfig.brand.name}
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-[var(--ek-text-secondary)]">
              {dict.footer.tagline}
            </p>
            <p className="text-xs text-[var(--ek-text-muted)]">{dict.footer.operatorLine}</p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ek-text-muted)]">
              {dict.footer.productHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${locale}/ecosystem`}
                  className="text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]"
                >
                  {dict.footer.ecosystem}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/download`}
                  className="text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]"
                >
                  {dict.footer.download}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/pricing`}
                  className="text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]"
                >
                  {dict.footer.pricing}
                </Link>
              </li>
              {showAccount ? (
                <li>
                  <a
                    href={siteConfig.urls.account}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]"
                  >
                    <span>{dict.footer.account}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </li>
              ) : null}
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ek-text-muted)]">
              {dict.footer.legalHeading}
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href={`/${locale}/privacy`}
                  className="text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]"
                >
                  {dict.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/terms`}
                  className="text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]"
                >
                  {dict.footer.terms}
                </Link>
              </li>
            </ul>
            <p className="text-xs leading-relaxed text-[var(--ek-text-muted)]">
              {dict.footer.refundSummary}
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--ek-text-muted)]">
              {dict.footer.contactHeading}
            </h2>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="inline-flex items-center gap-2 text-sm text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)]"
            >
              <Mail className="h-4 w-4 text-[var(--ek-mint)]" aria-hidden="true" />
              <span>{siteConfig.contactEmail}</span>
            </a>
            {socialLinks.length > 0 ? (
              <ul className="flex flex-wrap gap-3 pt-1 text-xs">
                {socialLinks.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[var(--ek-text-muted)] transition-colors hover:text-[var(--ek-text)]"
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="flex flex-wrap gap-x-4 gap-y-1.5 pt-2 text-xs text-[var(--ek-text-muted)]">
              <a
                href={siteConfig.urls.aao202020}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--ek-card-border-strong)] underline-offset-4 hover:text-[var(--ek-text-secondary)]"
              >
                AAO 20-20-20
              </a>
              <a
                href={siteConfig.urls.blinkRateStudy}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--ek-card-border-strong)] underline-offset-4 hover:text-[var(--ek-text-secondary)]"
              >
                Patel et al. (1991)
              </a>
              <a
                href={siteConfig.urls.incompleteBlinksStudy}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-[var(--ek-card-border-strong)] underline-offset-4 hover:text-[var(--ek-text-secondary)]"
              >
                Portello et al. (2013)
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--ek-divider)] pt-6 text-xs text-[var(--ek-text-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.footer.rights}</p>
          <p>{dict.footer.scienceNote}</p>
        </div>
      </div>
    </footer>
  );
}
