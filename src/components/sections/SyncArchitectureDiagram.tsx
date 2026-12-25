// Responsive SVG and CSS architecture diagram for local Wi-Fi Desktop-to-Mobile Sync.
import { Monitor, ShieldCheck, Smartphone, Wifi } from "lucide-react";
import type { EcosystemPageCopy } from "@/lib/i18n/pages.types";
import { Badge } from "@/components/ui/Badge";
import { GlassCard } from "@/components/ui/GlassCard";

export interface SyncArchitectureDiagramProps {
  copy: EcosystemPageCopy;
}

function SignalLine({ orientation }: { orientation: "horizontal" | "vertical" }) {
  if (orientation === "horizontal") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 120 28"
        className="h-7 w-full text-[var(--ek-mint)]"
        fill="none"
      >
        <line
          x1="4"
          y1="14"
          x2="116"
          y2="14"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="5 5"
          strokeOpacity="0.65"
        />
        <polyline
          points="14,7 4,14 14,21"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <polyline
          points="106,7 116,14 106,21"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 28 56"
      className="h-14 w-7 text-[var(--ek-mint)]"
      fill="none"
    >
      <line
        x1="14"
        y1="4"
        x2="14"
        y2="52"
        stroke="currentColor"
        strokeWidth="2"
        strokeDasharray="5 5"
        strokeOpacity="0.65"
      />
      <polyline
        points="7,14 14,4 21,14"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="7,42 14,52 21,42"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SyncArchitectureDiagram({ copy }: SyncArchitectureDiagramProps) {
  const { diagramNodes } = copy;

  return (
    <figure
      aria-label={copy.diagramAriaLabel}
      className="rounded-3xl border border-[var(--ek-card-border)] bg-[var(--ek-window)] p-5 sm:p-8"
    >
      <div className="grid items-center gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(180px,220px)_minmax(0,1fr)] lg:gap-5">
        <GlassCard variant="soft" className="flex h-full flex-col gap-4 p-6">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--ek-card-border-strong)] bg-[var(--ek-forest)] text-[var(--ek-sprout)]">
              <Monitor className="h-5 w-5" aria-hidden="true" />
            </span>
            <Badge tone="accent">{diagramNodes.desktopBadge}</Badge>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-[var(--ek-text)]">
              {diagramNodes.desktopTitle}
            </h3>
            <p className="tabular-nums text-sm leading-relaxed text-[var(--ek-text-secondary)]">
              {diagramNodes.desktopSub}
            </p>
          </div>
        </GlassCard>

        <div className="flex flex-col items-center justify-center gap-2 py-1 text-center">
          <div className="lg:hidden">
            <SignalLine orientation="vertical" />
          </div>
          <div className="hidden w-full lg:block">
            <SignalLine orientation="horizontal" />
          </div>
          <div className="flex flex-col items-center gap-2 rounded-2xl border border-[var(--ek-mint)] bg-[var(--ek-forest)] px-4 py-3">
            <Wifi className="h-5 w-5 text-[var(--ek-sprout)]" aria-hidden="true" />
            <div className="space-y-0.5">
              <div className="text-sm font-semibold text-[var(--ek-text)]">
                {diagramNodes.linkTitle}
              </div>
              <div className="text-xs text-[var(--ek-text-secondary)]">
                {diagramNodes.linkSub}
              </div>
            </div>
            <Badge tone="default">{diagramNodes.linkBadge}</Badge>
          </div>
        </div>

        <GlassCard variant="soft" className="flex h-full flex-col gap-4 p-6">
          <div className="flex items-start justify-between gap-3">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[var(--ek-card-border-strong)] bg-[var(--ek-forest)] text-[var(--ek-sprout)]">
              <Smartphone className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ek-card-border-strong)] bg-[var(--ek-forest)] px-3 py-1 text-xs font-medium text-[var(--ek-sprout)]">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{diagramNodes.mobileBadge}</span>
            </span>
          </div>
          <div className="space-y-1.5">
            <h3 className="text-lg font-semibold text-[var(--ek-text)]">
              {diagramNodes.mobileTitle}
            </h3>
            <p className="text-sm leading-relaxed text-[var(--ek-text-secondary)]">
              {diagramNodes.mobileSub}
            </p>
            <p className="pt-1 text-xs font-medium text-[var(--ek-text-muted)]">
              {diagramNodes.mobileApps}
            </p>
          </div>
        </GlassCard>
      </div>
    </figure>
  );
}