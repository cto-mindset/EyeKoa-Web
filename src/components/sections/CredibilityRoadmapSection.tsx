// Startup credibility section presenting verified metrics, clinical references, and 4-phase roadmap.
import { ArrowUpRight, BookOpenCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/siteConfig";
import type { Dictionary } from "@/lib/i18n/types";
import type { LandingCredibilityCopy } from "@/lib/i18n/landingTypes";
import { Badge } from "@/components/ui/Badge";

export interface CredibilityRoadmapSectionProps {
  copy: LandingCredibilityCopy;
  roadmapCopy: Dictionary["roadmap"];
}

export function CredibilityRoadmapSection({
  copy,
  roadmapCopy,
}: CredibilityRoadmapSectionProps) {
  const roadmapEntries = siteConfig.roadmap.map((item) => {
    const key = item.titleKey as keyof Dictionary["roadmap"];
    const localized = roadmapCopy[key];
    return {
      ...item,
      title: localized.title,
      summary: localized.summary,
    };
  });

  const scientificLinks = [
    { label: copy.sources.aao, href: siteConfig.urls.aao202020 },
    { label: copy.sources.blinkRate, href: siteConfig.urls.blinkRateStudy },
    { label: copy.sources.incompleteBlinks, href: siteConfig.urls.incompleteBlinksStudy },
  ];

  return (
    <section
      aria-labelledby="credibility-heading"
      className="border-b border-[var(--ek-divider)] bg-[var(--ek-void)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-16">
        <div className="max-w-2xl space-y-3">
          <h2
            id="credibility-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--ek-text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        {/* Verified engineering metrics strip */}
        <div className="grid gap-8 border-y border-[var(--ek-divider)] py-10 sm:grid-cols-2 lg:grid-cols-5">
          {copy.metrics.map((metric) => (
            <div key={metric.label} className="space-y-1.5">
              <div className="tabular-nums text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl">
                {metric.value}
              </div>
              <div className="text-sm font-medium text-[var(--ek-sprout)]">{metric.label}</div>
              <p className="text-xs leading-relaxed text-[var(--ek-text-muted)]">{metric.detail}</p>
            </div>
          ))}
        </div>

        {/* Clinical grounding */}
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ek-text)]">
              <BookOpenCheck className="h-4 w-4 text-[var(--ek-mint)]" aria-hidden="true" />
              <span>{copy.scienceHeading}</span>
            </div>
            <p className="max-w-prose text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
              {copy.scienceBody}
            </p>
          </div>

          <ul className="divide-y divide-[var(--ek-divider)] rounded-2xl border border-[var(--ek-card-border)] bg-[var(--ek-card)]">
            {scientificLinks.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-3 px-5 py-3.5 text-sm text-[var(--ek-text-secondary)] transition-colors hover:text-[var(--ek-text)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]"
                >
                  <span>{source.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ek-mint)]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* 4-phase Grant & Product Roadmap */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-semibold tracking-tight text-[var(--ek-text)]">
              {copy.roadmapHeading}
            </h3>
            <p className="text-sm text-[var(--ek-text-secondary)]">{copy.roadmapSubtitle}</p>
          </div>

          <ol className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {roadmapEntries.map((phase) => (
              <li
                key={phase.phase}
                className={cn(
                  "flex flex-col gap-3 rounded-2xl border p-5",
                  phase.status === "live"
                    ? "border-[var(--ek-mint)] bg-[var(--ek-forest)]"
                    : "border-[var(--ek-card-border)] bg-[var(--ek-card)]",
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="tabular-nums text-xs font-semibold text-[var(--ek-text-muted)]">
                    {phase.phase} · {phase.target}
                  </span>
                  <Badge
                    tone={
                      phase.status === "live"
                        ? "accent"
                        : phase.status === "next"
                          ? "amber"
                          : "muted"
                    }
                  >
                    {copy.statusLabels[phase.status]}
                  </Badge>
                </div>
                <h4 className="text-base font-semibold leading-snug text-[var(--ek-text)]">
                  {phase.title}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
                  {phase.summary}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
