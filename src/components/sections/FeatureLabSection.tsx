// Tabbed Feature Lab hosting DynamicIslandLab, StrictModeHoldLab, and FontThemeLab.
"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { motion } from "motion/react";
import { Layers, ShieldAlert, Type } from "lucide-react";
import { cn } from "@/lib/cn";
import type { LandingFeatureLabCopy } from "@/lib/i18n/landingTypes";
import { DynamicIslandLab } from "@/components/interactive/DynamicIslandLab";
import { StrictModeHoldLab } from "@/components/interactive/StrictModeHoldLab";
import { FontThemeLab } from "@/components/interactive/FontThemeLab";

type LabTabId = "island" | "strict" | "fonts";

const LAB_TABS: ReadonlyArray<{ id: LabTabId; icon: typeof Layers }> = [
  { id: "island", icon: Layers },
  { id: "strict", icon: ShieldAlert },
  { id: "fonts", icon: Type },
];

export interface FeatureLabSectionProps {
  copy: LandingFeatureLabCopy;
}

export function FeatureLabSection({ copy }: FeatureLabSectionProps) {
  const [activeTab, setActiveTab] = useState<LabTabId>("island");
  const tabRefs = useRef<Record<LabTabId, HTMLButtonElement | null>>({
    island: null,
    strict: null,
    fonts: null,
  });

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      const next = LAB_TABS[(index + 1) % LAB_TABS.length];
      setActiveTab(next.id);
      tabRefs.current[next.id]?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      const prev = LAB_TABS[(index - 1 + LAB_TABS.length) % LAB_TABS.length];
      setActiveTab(prev.id);
      tabRefs.current[prev.id]?.focus();
    }
  };

  return (
    <section
      id="labs"
      aria-labelledby="feature-lab-heading"
      className="border-b border-[var(--ek-divider)] bg-[var(--ek-window)] px-4 py-20 sm:px-6 lg:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2
            id="feature-lab-heading"
            className="text-3xl font-semibold tracking-tight text-[var(--ek-text)] sm:text-4xl"
          >
            {copy.title}
          </h2>
          <p className="text-base leading-relaxed text-[var(--ek-text-secondary)]">
            {copy.subtitle}
          </p>
        </div>

        {/* Accessible segmented tablist */}
        <div
          role="tablist"
          aria-label={copy.title}
          className="inline-flex max-w-full flex-wrap gap-1.5 rounded-3xl border border-[var(--ek-card-border-strong)] bg-[var(--ek-card)] p-1.5 sm:rounded-full"
        >
          {LAB_TABS.map(({ id, icon: Icon }, index) => {
            const selected = activeTab === id;
            return (
              <button
                key={id}
                ref={(node) => {
                  tabRefs.current[id] = node;
                }}
                id={`lab-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`lab-panel-${id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveTab(id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "relative inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                  selected
                    ? "text-[var(--ek-btn-text)]"
                    : "text-[var(--ek-text-secondary)] hover:text-[var(--ek-text)]",
                )}
              >
                {selected ? (
                  <motion.span
                    layoutId="ek-feature-lab-pill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-[var(--ek-mint)]"
                  />
                ) : null}
                <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                <span className="relative z-10">{copy.tabs[id]}</span>
              </button>
            );
          })}
        </div>

        {/* Active interactive sandbox panel */}
        <div className="ek-glass rounded-3xl p-5 sm:p-8">
          <div
            id="lab-panel-island"
            role="tabpanel"
            aria-labelledby="lab-tab-island"
            hidden={activeTab !== "island"}
          >
            {activeTab === "island" ? <DynamicIslandLab copy={copy.island} /> : null}
          </div>
          <div
            id="lab-panel-strict"
            role="tabpanel"
            aria-labelledby="lab-tab-strict"
            hidden={activeTab !== "strict"}
          >
            {activeTab === "strict" ? <StrictModeHoldLab copy={copy.strict} /> : null}
          </div>
          <div
            id="lab-panel-fonts"
            role="tabpanel"
            aria-labelledby="lab-tab-fonts"
            hidden={activeTab !== "fonts"}
          >
            {activeTab === "fonts" ? <FontThemeLab copy={copy.fonts} /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
