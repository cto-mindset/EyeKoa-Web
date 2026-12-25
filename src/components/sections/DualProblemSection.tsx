// Two-column contrast section explaining desktop fatigue and the 20-second doomscrolling gap.
import Image from "next/image";
import { MonitorOff, Smartphone } from "lucide-react";
import type { LandingProblemCopy } from "@/lib/i18n/landingTypes";

export interface DualProblemSectionProps {
  copy: LandingProblemCopy;
}

export function DualProblemSection({ copy }: DualProblemSectionProps) {
  return (
    <section
      aria-labelledby="problem-heading"
      className="border-b border-[var(--ek-divider)] bg-[var(--ek-void)] px-4 py-20 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <div className="max-w-2xl space-y-3">
          <h2
            id="problem-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--ek-text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-[var(--ek-divider)]">
          {/* Column A: Desktop fatigue & aggressive blockers */}
          <article className="flex flex-col gap-6 lg:pr-10">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ek-mint)]">
                <MonitorOff className="h-4 w-4" aria-hidden="true" />
                <span>{copy.desktop.tag}</span>
              </span>
              <h3 className="text-2xl font-semibold leading-snug text-[var(--ek-text)]">
                {copy.desktop.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
                {copy.desktop.body}
              </p>
            </div>

            <ul className="space-y-2.5 text-sm text-[var(--ek-text-secondary)]">
              {copy.desktop.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ek-mint)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto overflow-hidden rounded-2xl border border-[var(--ek-card-border-strong)] bg-[#07100c]">
              <Image
                src="/images/screens/smart-pause.webp"
                alt={copy.desktop.imageAlt}
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </article>

          {/* Column B: The 20-second doomscrolling gap */}
          <article className="flex flex-col gap-6 border-t border-[var(--ek-divider)] pt-10 lg:border-t-0 lg:pl-10 lg:pt-0">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--ek-mint)]">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>{copy.mobile.tag}</span>
              </span>
              <h3 className="text-2xl font-semibold leading-snug text-[var(--ek-text)]">
                {copy.mobile.title}
              </h3>
              <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)] sm:text-base">
                {copy.mobile.body}
              </p>
            </div>

            <ul className="space-y-2.5 text-sm text-[var(--ek-text-secondary)]">
              {copy.mobile.points.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ek-mint)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto overflow-hidden rounded-2xl border border-[var(--ek-card-border-strong)] bg-[#07100c]">
              <Image
                src="/images/screens/phone-sync.webp"
                alt={copy.mobile.imageAlt}
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 520px, 100vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
