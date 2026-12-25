// Compact status and category pill badge with calibrated dark/light contrast.
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type BadgeTone = "default" | "accent" | "amber" | "muted";

const TONE_STYLES: Record<BadgeTone, string> = {
  default:
    "bg-[var(--ek-forest)] text-[var(--ek-sprout)] border border-[var(--ek-card-border-strong)]",
  accent:
    "bg-[var(--ek-mint)] text-[var(--ek-btn-text)] border border-transparent",
  amber:
    "bg-[#2a2214] text-[#f0d399] border border-[rgba(217,181,116,0.42)]",
  muted:
    "bg-[var(--ek-card)] text-[var(--ek-text-secondary)] border border-[var(--ek-card-border)]",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

export function Badge({ tone = "default", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm px-2.5 py-0.5 text-xs font-medium tracking-wide",
        TONE_STYLES[tone],
        className,
      )}
      {...props}
    />
  );
}
