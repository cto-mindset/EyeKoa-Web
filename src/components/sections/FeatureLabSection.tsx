// Mineral Eucalyptus Daylight Feature Lab with clean underline tabs and open bench.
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
      className="ek-plate-paper border-b border-[var(--ek-divider)] py-24 lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] space-y-12 px-5 sm:px-8 lg:px-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-4">
            <h2
              id="feature-lab-heading"
              className="font-display text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-[var(--ek-text)] sm:text-5xl"
            >
              {copy.title}
            </h2>
            <p className="text-lg leading-relaxed text-[var(--ek-text-secondary)]">
              {copy.subtitle}
            </p>
          </div>

          {/* Crisp underline tablist (single rail on mobile via horizontal scroll) */}
          <div
            role="tablist"
            aria-label={copy.title}
            className="flex flex-nowrap gap-6 overflow-x-auto border-b border-[var(--ek-divider)] lg:gap-8"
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
                    "relative inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap pb-3.5 text-sm font-semibold transition-colors",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)]",
                    selected
                      ? "text-[var(--ek-text)]"
                      : "text-[var(--ek-text-muted)] hover:text-[var(--ek-text)]",
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                  <span>{copy.tabs[id]}</span>
                  {selected ? (
                    <motion.span
                      layoutId="ek-feature-lab-pill"
                      transition={{ type: "spring", stiffness: 420, damping: 34 }}
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[1px] h-[2px] bg-[var(--ek-mint)]"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean elevated theme-aware bench */}
        <div className="rounded-sm border border-[var(--ek-card-border)] bg-[var(--ek-card-strong)] p-6 shadow-[var(--ek-card-shadow)] sm:p-10">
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
