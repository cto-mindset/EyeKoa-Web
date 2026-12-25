// Obsidian ruled specification ledger presenting verified metrics, clinical refs, and roadmap.
import { ArrowUpRight, BookOpenCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import { siteConfig } from "@/lib/siteConfig";
import type { Dictionary } from "@/lib/i18n/types";
import type { LandingCredibilityCopy } from "@/lib/i18n/landingTypes";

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
      className="ek-plate-obsidian border-b border-[var(--ek-divider)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] space-y-20 px-5 sm:px-8 lg:px-14">
        <div className="max-w-3xl space-y-4">
          <h2
            id="credibility-heading"
            className="font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-[var(--ek-text)] sm:text-5xl"
          >
            {copy.title}
          </h2>
          <p className="max-w-[58ch] text-lg leading-relaxed text-[var(--ek-text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        {/* Open hairline-ruled engineering specification ledger (zero boxed tiles) */}
        <div className="grid divide-y divide-[var(--ek-divider)] border-y border-[var(--ek-divider)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
          {copy.metrics.map((metric) => (
            <div key={metric.label} className="space-y-2 py-8 sm:px-6 lg:first:pl-0 lg:last:pr-0">
              <div className="font-display tabular-nums text-4xl font-medium tracking-[-0.035em] text-[var(--ek-text)] sm:text-5xl">
                {metric.value}
              </div>
              <div className="text-sm font-semibold text-[var(--ek-mint)]">{metric.label}</div>
              <p className="text-xs leading-relaxed text-[var(--ek-text-muted)]">{metric.detail}</p>
            </div>
          ))}
        </div>

        {/* Clinical grounding */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ek-mint)]">
              <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
              <span>{copy.scienceHeading}</span>
            </div>
            <p className="max-w-[60ch] text-base leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.scienceBody}
            </p>
          </div>

          <ul className="divide-y divide-[var(--ek-divider)] border-y border-[var(--ek-divider)]">
            {scientificLinks.map((source) => (
              <li key={source.href}>
                <a
                  href={source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-4 py-4 text-sm text-[var(--ek-text)] transition-colors hover:text-[var(--ek-mint)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]"
                >
                  <span>{source.label}</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--ek-mint)]" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Ruled horizontal 4-phase architectural roadmap */}
        <div className="space-y-10">
          <div className="space-y-2">
            <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ek-text)] sm:text-3xl">
              {copy.roadmapHeading}
            </h3>
            <p className="text-sm text-[var(--ek-text-secondary)]">{copy.roadmapSubtitle}</p>
          </div>

          <ol className="grid gap-10 border-t border-[var(--ek-divider)] pt-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {roadmapEntries.map((phase) => (
              <li key={phase.phase} className="relative flex flex-col gap-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="tabular-nums font-semibold tracking-wide text-[var(--ek-text-muted)]">
                    {phase.phase} · {phase.target}
                  </span>
                  <span
                    className={cn(
                      "font-semibold",
                      phase.status === "live"
                        ? "text-[var(--ek-mint)]"
                        : phase.status === "next"
                          ? "text-[var(--ek-amber-text)]"
                          : "text-[var(--ek-text-muted)]",
                    )}
                  >
                    {copy.statusLabels[phase.status]}
                  </span>
                </div>
                <div
                  aria-hidden="true"
                  className={cn(
                    "h-[2px] w-12",
                    phase.status === "live"
                      ? "bg-[var(--ek-mint)]"
                      : phase.status === "next"
                        ? "bg-[var(--ek-amber)]"
                        : "bg-[var(--ek-divider)]",
                  )}
                />
                <h4 className="font-display text-lg font-medium leading-snug text-[var(--ek-text)]">
                  {phase.title}
                </h4>
                <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">{phase.summary}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
