// Shared semantic renderer for localized Paddle-compliant legal pages (/privacy and /terms).
import { CalendarDays, Globe, Mail, Shield } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import type { LegalDocumentCopy } from "@/lib/i18n/pages.types";
import { Badge } from "@/components/ui/Badge";

export interface LegalDocumentViewProps {
  copy: LegalDocumentCopy;
  jurisdictionValue: string;
}

export function LegalDocumentView({ copy, jurisdictionValue }: LegalDocumentViewProps) {
  return (
    <div>
      <section className="ek-plate-obsidian border-b border-[var(--ek-divider)] py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <header className="max-w-4xl space-y-6">
            {copy.refundBadgeLabel ? (
              <Badge tone="accent" className="border-[var(--ek-mint)]/40 bg-[var(--ek-forest)] text-[var(--ek-mint)]">
                {copy.refundBadgeLabel}
              </Badge>
            ) : null}
            <h1 className="font-display text-4xl font-medium leading-[0.98] tracking-[-0.035em] text-[var(--ek-text)] sm:text-5xl">
              {copy.title}
            </h1>
            <p className="max-w-[60ch] text-lg leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.subtitle}
            </p>

            <dl className="grid gap-6 border-t border-[var(--ek-divider)] pt-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs text-[var(--ek-text-muted)]">
                  <Shield className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" />
                  <span>{copy.operatorLabel}</span>
                </dt>
                <dd className="font-semibold text-[var(--ek-text)]">{siteConfig.operator.name}</dd>
              </div>
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs text-[var(--ek-text-muted)]">
                  <Globe className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" />
                  <span>{copy.jurisdictionLabel}</span>
                </dt>
                <dd className="font-semibold text-[var(--ek-text)]">{jurisdictionValue}</dd>
              </div>
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs text-[var(--ek-text-muted)]">
                  <CalendarDays className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" />
                  <span>{copy.effectiveLabel}</span>
                </dt>
                <dd className="tabular-nums font-semibold text-[var(--ek-text)]">
                  {siteConfig.legal.effectiveDate}
                </dd>
              </div>
              <div className="space-y-1">
                <dt className="flex items-center gap-1.5 text-xs text-[var(--ek-text-muted)]">
                  <Mail className="h-3.5 w-3.5 text-[var(--ek-mint)]" aria-hidden="true" />
                  <span>{copy.contactLabel}</span>
                </dt>
                <dd className="font-semibold text-[var(--ek-mint)]">
                  <a
                    href={`mailto:${siteConfig.contactEmail}`}
                    className="break-all underline decoration-[var(--ek-mint)]/40 underline-offset-4 hover:text-[var(--ek-text)]"
                  >
                    {siteConfig.contactEmail}
                  </a>
                </dd>
              </div>
            </dl>
          </header>
        </div>
      </section>

      <div className="ek-plate-paper py-16 lg:py-24">
        <article className="mx-auto max-w-4xl divide-y divide-[var(--ek-divider)] px-5 sm:px-8">
          {copy.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="space-y-4 py-10 first:pt-0 last:pb-0"
            >
              <h2
                id={`${section.id}-heading`}
                className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ek-text)] sm:text-3xl"
              >
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={`${section.id}-p-${index}`}
                  className="max-w-[68ch] text-[15.5px] leading-[1.7] text-[var(--ek-text-secondary)]"
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 ? (
                <ul className="list-disc space-y-2.5 pl-5 text-[15.5px] leading-relaxed text-[var(--ek-text-secondary)]">
                  {section.bullets.map((bullet, index) => (
                    <li key={`${section.id}-b-${index}`}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}