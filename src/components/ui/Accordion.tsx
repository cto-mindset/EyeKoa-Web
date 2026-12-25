// Accessible FAQ/detail accordion with calm Motion transitions and Lucide chevron.
"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  id: string;
  question: string;
  answer: string;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string | null;
  className?: string;
}

export function Accordion({ items, defaultOpenId = null, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const groupId = useId();

  return (
    <div className={cn("divide-y divide-[var(--ek-divider)] rounded-2xl ek-glass-soft", className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const triggerId = `${groupId}-trigger-${item.id}`;
        const panelId = `${groupId}-panel-${item.id}`;

        return (
          <div key={item.id} className="px-5 py-1 sm:px-6">
            <button
              id={triggerId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenId(isOpen ? null : item.id)}
              className={cn(
                "flex w-full items-center justify-between gap-4 py-4 text-left text-base font-medium",
                "text-[var(--ek-text)] hover:text-[var(--ek-sprout)] transition-colors duration-150 cursor-pointer",
                "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)] rounded-lg",
              )}
            >
              <span>{item.question}</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-4 w-4 shrink-0 text-[var(--ek-text-muted)] transition-transform duration-200",
                  isOpen && "rotate-180 text-[var(--ek-mint)]",
                )}
              />
            </button>
            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden pb-5 pr-6 text-sm leading-relaxed text-[var(--ek-text-secondary)]"
                >
                  {item.answer}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
