// Botanical Mist monograph connecting the human eye motif to borderless 3D matte Koa sculptures.
import Image from "next/image";
import { Eye, Leaf } from "lucide-react";
import type { KoaPoseId, LandingBridgeCopy } from "@/lib/i18n/landingTypes";

type GalleryPoseId = Exclude<KoaPoseId, "FOCUS">;

const PRIMARY_POSES: readonly GalleryPoseId[] = ["REST", "PEEK", "PHONE_REST"];
const SECONDARY_POSES: readonly GalleryPoseId[] = ["LOOK_FAR", "PAUSE", "STRICT_BLOCK", "REWARD"];

export interface EyeKoaBridgeSectionProps {
  copy: LandingBridgeCopy;
}

export function EyeKoaBridgeSection({ copy }: EyeKoaBridgeSectionProps) {
  return (
    <section
      aria-labelledby="bridge-heading"
      className="ek-plate-mist border-b border-[var(--ek-divider)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] space-y-20 px-5 sm:px-8 lg:px-14">
        {/* Hero thesis pairing unboxed Koa FOCUS sculpture beside editorial typography */}
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2
                id="bridge-heading"
                className="font-display text-4xl font-medium leading-[1.03] tracking-[-0.03em] text-[var(--ek-text)] sm:text-5xl lg:text-6xl"
              >
                {copy.title}
              </h2>
              <p className="max-w-[54ch] text-lg leading-relaxed text-[var(--ek-text-secondary)]">
                {copy.subtitle}
              </p>
            </div>

            <div className="grid gap-8 border-t border-[var(--ek-divider)] pt-8 sm:grid-cols-2">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ek-text)]">
                  <Eye className="h-4 w-4 text-[var(--ek-mint)]" aria-hidden="true" />
                  <span>{copy.eyePillarTitle}</span>
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--ek-text-secondary)]">
                  {copy.eyePillarBody}
                </p>
              </div>
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ek-text)]">
                  <Leaf className="h-4 w-4 text-[var(--ek-mint)]" aria-hidden="true" />
                  <span>{copy.koaPillarTitle}</span>
                </div>
                <p className="text-[15px] leading-relaxed text-[var(--ek-text-secondary)]">
                  {copy.koaPillarBody}
                </p>
              </div>
            </div>
          </div>

          {/* Transparent studio-lit Koa FOCUS sculpture floating borderlessly */}
          <div className="relative mx-auto flex w-full max-w-[460px] items-center justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(30,92,66,0.14)_0%,transparent_70%)]"
            />
            <Image
              src="/images/koala/FOCUS.webp"
              alt={copy.focusAlt}
              width={1024}
              height={1024}
              loading="lazy"
              sizes="(min-width: 1024px) 460px, 88vw"
              className="relative aspect-square w-full object-contain drop-shadow-[0_32px_44px_rgba(13,31,24,0.22)]"
            />
          </div>
        </div>

        {/* Unboxed 3-figure spotlight strip (REST, PEEK, PHONE_REST) */}
        <div className="space-y-10 border-t border-[var(--ek-divider)] pt-14">
          <h3 className="font-display text-2xl font-medium tracking-[-0.02em] text-[var(--ek-text)] sm:text-3xl">
            {copy.galleryHeading}
          </h3>

          <div className="grid gap-10 md:grid-cols-3 md:gap-8">
            {PRIMARY_POSES.map((id) => {
              const pose = copy.poses[id];
              return (
                <article key={id} className="flex flex-col">
                  <div className="flex aspect-[4/3] items-center justify-center rounded-sm border border-[var(--ek-card-border)] bg-[var(--ek-window)] p-6">
                    <Image
                      src={`/images/koala/${id}.webp`}
                      alt={pose.alt}
                      width={1024}
                      height={1024}
                      loading="lazy"
                      sizes="(min-width: 768px) 380px, 90vw"
                      className="h-full max-h-[260px] w-full object-contain drop-shadow-[0_20px_28px_rgba(13,31,24,0.18)] transition-transform duration-500 hover:-translate-y-1"
                    />
                  </div>
                  <div className="mt-5 space-y-1.5 border-t border-[var(--ek-divider)] pt-4">
                    <h4 className="font-display text-xl font-medium text-[var(--ek-text)]">
                      {pose.title}
                    </h4>
                    <p className="text-[14.5px] leading-relaxed text-[var(--ek-text-secondary)]">
                      {pose.trigger}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Quiet 4-column hairline ledger for supporting Koa states */}
          <div className="grid gap-8 border-t border-[var(--ek-divider)] pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {SECONDARY_POSES.map((id) => {
              const pose = copy.poses[id];
              return (
                <article key={id} className="flex items-start gap-4">
                  <Image
                    src={`/images/koala/${id}.webp`}
                    alt={pose.alt}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    sizes="80px"
                    className="h-20 w-20 shrink-0 object-contain drop-shadow-[0_12px_18px_rgba(13,31,24,0.18)]"
                  />
                  <div className="space-y-1">
                    <h4 className="font-display text-base font-medium text-[var(--ek-text)]">
                      {pose.title}
                    </h4>
                    <p className="text-[13.5px] leading-relaxed text-[var(--ek-text-secondary)]">
                      {pose.trigger}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
