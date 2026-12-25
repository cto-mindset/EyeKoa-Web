// Mineral Eucalyptus Daylight contrast spread explaining desktop fatigue and phone doomscrolling.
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
      className="ek-plate-paper border-b border-[var(--ek-divider)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        <div className="max-w-3xl space-y-4">
          <h2
            id="problem-heading"
            className="font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-[var(--ek-text)] sm:text-5xl"
          >
            {copy.title}
          </h2>
          <p className="max-w-[58ch] text-lg leading-relaxed text-[var(--ek-text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        <div className="mt-16 grid gap-14 border-t border-[var(--ek-divider)] pt-12 lg:grid-cols-2 lg:gap-0 lg:divide-x lg:divide-[var(--ek-divider)] lg:pt-0">
          {/* Column A: Desktop fatigue & aggressive blockers */}
          <article className="flex flex-col gap-7 lg:pr-14 lg:pt-12">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--ek-mint)]">
                <MonitorOff className="h-4 w-4" aria-hidden="true" />
                <span>{copy.desktop.tag}</span>
              </div>
              <h3 className="font-display text-2xl font-medium leading-[1.16] text-[var(--ek-text)] sm:text-3xl">
                {copy.desktop.title}
              </h3>
              <p className="max-w-[56ch] text-[15.5px] leading-relaxed text-[var(--ek-text-secondary)]">
                {copy.desktop.body}
              </p>
            </div>

            <ul className="space-y-2.5 border-t border-[var(--ek-divider)] pt-5 text-sm text-[var(--ek-text-secondary)]">
              {copy.desktop.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ek-mint)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto overflow-hidden rounded-xl shadow-[0_24px_56px_rgba(13,31,24,0.18)]">
              <Image
                src="/images/screens/smart-pause.webp"
                alt={copy.desktop.imageAlt}
                width={1600}
                height={900}
                loading="lazy"
                sizes="(min-width: 1024px) 620px, 100vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </article>

          {/* Column B: The 20-second doomscrolling gap */}
          <article className="flex flex-col gap-7 border-t border-[var(--ek-divider)] pt-12 lg:border-t-0 lg:pl-14 lg:pt-12">
            <div className="space-y-3.5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--ek-mint)]">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>{copy.mobile.tag}</span>
              </div>
              <h3 className="font-display text-2xl font-medium leading-[1.16] text-[var(--ek-text)] sm:text-3xl">
                {copy.mobile.title}
              </h3>
              <p className="max-w-[56ch] text-[15.5px] leading-relaxed text-[var(--ek-text-secondary)]">
                {copy.mobile.body}
              </p>
            </div>

            <ul className="space-y-2.5 border-t border-[var(--ek-divider)] pt-5 text-sm text-[var(--ek-text-secondary)]">
              {copy.mobile.points.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ek-mint)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto overflow-hidden rounded-xl shadow-[0_24px_56px_rgba(13,31,24,0.18)]">
              <Image
                src="/images/screens/phone-sync.webp"
                alt={copy.mobile.imageAlt}
                width={1600}
                height={900}
                loading="lazy"
                sizes="(min-width: 1024px) 620px, 100vw"
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
