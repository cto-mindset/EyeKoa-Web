// Centerpiece narrative bridge connecting the human eye motif to Koa's 3D studio gallery.
import Image from "next/image";
import { Eye, Leaf } from "lucide-react";
import { cn } from "@/lib/cn";
import type { KoaPoseId, LandingBridgeCopy } from "@/lib/i18n/landingTypes";

type GalleryPoseId = Exclude<KoaPoseId, "FOCUS">;

interface GallerySlot {
  id: GalleryPoseId;
  span: string;
  horizontal?: boolean;
}

// Balanced 12-column asymmetric gallery showcasing all 7 story poses without orphan slots.
const GALLERY_SLOTS: readonly GallerySlot[] = [
  { id: "REST", span: "sm:col-span-12 md:col-span-7", horizontal: true },
  { id: "PEEK", span: "sm:col-span-12 md:col-span-5" },
  { id: "LOOK_FAR", span: "sm:col-span-6 lg:col-span-4" },
  { id: "PAUSE", span: "sm:col-span-6 lg:col-span-4" },
  { id: "PHONE_REST", span: "sm:col-span-12 lg:col-span-4" },
  { id: "STRICT_BLOCK", span: "sm:col-span-12 md:col-span-6", horizontal: true },
  { id: "REWARD", span: "sm:col-span-12 md:col-span-6", horizontal: true },
];

export interface EyeKoaBridgeSectionProps {
  copy: LandingBridgeCopy;
}

export function EyeKoaBridgeSection({ copy }: EyeKoaBridgeSectionProps) {
  return (
    <section
      aria-labelledby="bridge-heading"
      className="border-b border-[var(--ek-divider)] bg-[var(--ek-window)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-14">
        {/* Thesis linking Human Eye biology with Koa's eucalyptus sanctuary */}
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
          <div className="space-y-6">
            <div className="space-y-3">
              <h2
                id="bridge-heading"
                className="text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl lg:text-[2.6rem]"
              >
                {copy.title}
              </h2>
              <p className="max-w-xl text-base leading-relaxed text-[var(--ek-text-secondary)]">
                {copy.subtitle}
              </p>
            </div>

            <div className="grid gap-6 border-t border-[var(--ek-divider)] pt-6 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ek-text)]">
                  <Eye className="h-4 w-4 text-[var(--ek-mint)]" aria-hidden="true" />
                  <span>{copy.eyePillarTitle}</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
                  {copy.eyePillarBody}
                </p>
              </div>
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ek-text)]">
                  <Leaf className="h-4 w-4 text-[var(--ek-mint)]" aria-hidden="true" />
                  <span>{copy.koaPillarTitle}</span>
                </div>
                <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
                  {copy.koaPillarBody}
                </p>
              </div>
            </div>
          </div>

          {/* Companion studio pedestal featuring Koa FOCUS + optical link ring */}
          <div className="relative mx-auto w-full max-w-md">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[2.5rem] bg-[radial-gradient(circle_at_50%_40%,var(--ek-ambient-glow),transparent_70%)]"
            />
            <div className="relative overflow-hidden rounded-[2rem] border border-[var(--ek-card-border-strong)] bg-[#0c1914] p-4 shadow-2xl">
              <div className="overflow-hidden rounded-[1.5rem] bg-[#10241c]">
                <Image
                  src="/images/koala/FOCUS.webp"
                  alt={copy.focusAlt}
                  width={1024}
                  height={1024}
                  sizes="(min-width: 1024px) 380px, 90vw"
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Asymmetric 7-pose Koa studio gallery */}
        <div className="space-y-6">
          <h3 className="text-xl font-semibold tracking-tight text-[var(--ek-text)]">
            {copy.galleryHeading}
          </h3>

          <div className="grid gap-4 sm:grid-cols-12">
            {GALLERY_SLOTS.map(({ id, span, horizontal }) => {
              const pose = copy.poses[id];
              return (
                <article
                  key={id}
                  className={cn(
                    "ek-glass-soft flex overflow-hidden rounded-3xl border border-[var(--ek-card-border)] p-4 sm:p-5",
                    horizontal ? "flex-col gap-5 sm:flex-row sm:items-center" : "flex-col gap-4",
                    span,
                  )}
                >
                  <div
                    className={cn(
                      "shrink-0 overflow-hidden rounded-2xl border border-[var(--ek-card-border)] bg-[#0c1914]",
                      horizontal
                        ? "aspect-square w-full sm:h-40 sm:w-40"
                        : "aspect-square w-full max-w-[240px] self-center sm:max-w-none",
                    )}
                  >
                    <Image
                      src={`/images/koala/${id}.webp`}
                      alt={pose.alt}
                      width={1024}
                      height={1024}
                      sizes={
                        horizontal
                          ? "(min-width: 640px) 160px, 90vw"
                          : "(min-width: 1024px) 280px, (min-width: 640px) 45vw, 90vw"
                      }
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="text-base font-semibold text-[var(--ek-text)]">{pose.title}</h4>
                    <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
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
