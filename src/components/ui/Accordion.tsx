// Open hairline-ruled accordion component without boxed card chrome.
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: readonly AccordionItem[];
  defaultOpenId?: string | null;
  className?: string;
}

export function Accordion({ items, defaultOpenId = null, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);

  return (
    <div className={cn("divide-y divide-[var(--ek-divider)] border-y border-[var(--ek-divider)]", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `accordion-trigger-${item.id}`;
        const panelId = `accordion-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left font-display text-lg font-medium leading-snug tracking-[-0.015em] text-[var(--ek-text)] transition-colors hover:text-[var(--ek-mint)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)] sm:text-xl"
              >
                <span>{item.question}</span>
                {isOpen ? (
                  <Minus className="h-5 w-5 shrink-0 text-[var(--ek-mint)]" aria-hidden="true" />
                ) : (
                  <Plus className="h-5 w-5 shrink-0 text-[var(--ek-text-muted)]" aria-hidden="true" />
                )}
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[65ch] pb-6 text-[15px] leading-relaxed text-[var(--ek-text-secondary)]">
                    {item.answer}
                  </p>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
