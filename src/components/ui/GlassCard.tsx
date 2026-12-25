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
        "rounded-sm transition-colors duration-200",
        variant === "default" && "ek-glass",
        variant === "soft" && "ek-glass-soft",
        variant === "chamber" &&
          "bg-[#060f0c] border border-[rgba(158,240,200,0.2)] text-[#eef4f0] shadow-2xl",
        className,
      )}
      {...props}
    />
  );
}
