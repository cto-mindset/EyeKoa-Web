// Frosted Eucalyptus glass surface card container.
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "soft" | "chamber";
}

export function GlassCard({ variant = "default", className, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl transition-colors duration-200",
        variant === "default" && "ek-glass",
        variant === "soft" && "ek-glass-soft",
        variant === "chamber" &&
          "bg-[#0a1410] border border-[rgba(158,240,200,0.2)] text-[#def2e7] shadow-2xl",
        className,
      )}
      {...props}
    />
  );
}
