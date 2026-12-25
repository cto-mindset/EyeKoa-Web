// Shared semantic renderer for localized Paddle-compliant legal pages (/privacy and /terms).
import { CalendarDays, Globe, Mail, Shield } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import type { LegalDocumentCopy } from "@/lib/i18n/pages.types";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export interface LegalDocumentViewProps {
  copy: LegalDocumentCopy;
  jurisdictionValue: string;
}

export function LegalDocumentView({ copy, jurisdictionValue }: LegalDocumentViewProps) {
  return (
    <div className="bg-[var(--ek-void)] px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
      <article className="mx-auto max-w-4xl space-y-10">
        <header className="space-y-5 border-b border-[var(--ek-divider)] pb-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <Badge tone="default">{copy.eyebrow}</Badge>
            {copy.refundBadgeLabel ? <Badge tone="accent">{copy.refundBadgeLabel}</Badge> : null}
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-5xl">
            {copy.title}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[var(--ek-text-secondary)] sm:text-lg">
            {copy.subtitle}
          </p>

          <dl className="grid gap-4 rounded-2xl border border-[var(--ek-card-border)] bg-[var(--ek-window)] p-5 text-sm sm:grid-cols-2 lg:grid-cols-4">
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
              <dd className="font-semibold text-[var(--ek-sprout)]">
                <a
                  href={`mailto:${siteConfig.contactEmail}`}
                  className="break-all underline decoration-[var(--ek-card-border-strong)] underline-offset-2 hover:text-[var(--ek-text)]"
                >
                  {siteConfig.contactEmail}
                </a>
              </dd>
            </div>
          </dl>
        </header>

        <div className="space-y-6">
          {copy.sections.map((section) => (
            <GlassCard key={section.id} variant="soft" className="p-6 sm:p-8">
              <section id={section.id} aria-labelledby={`${section.id}-heading`} className="space-y-4">
                <h2
                  id={`${section.id}-heading`}
                  className="text-xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-2xl"
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={`${section.id}-p-${index}`}
                    className="max-w-prose text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 ? (
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
                    {section.bullets.map((bullet, index) => (
                      <li key={`${section.id}-b-${index}`}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            </GlassCard>
          ))}
        </div>
      </article>
    </div>
  );
}