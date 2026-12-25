// Accessible Button primitive and shared buttonClasses helper for links and actions.
import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--ek-mint)] text-[var(--ek-btn-text)] hover:bg-[var(--ek-sprout)] border border-transparent shadow-sm",
  secondary:
    "bg-[var(--ek-card)] text-[var(--ek-text)] border border-[var(--ek-card-border-strong)] hover:bg-[var(--ek-forest)] hover:border-[var(--ek-mint)]",
  ghost:
    "bg-transparent text-[var(--ek-text-secondary)] border border-transparent hover:text-[var(--ek-text)] hover:bg-[var(--ek-card)]",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "min-h-9 px-3.5 py-1.5 text-sm gap-1.5 rounded-full",
  md: "min-h-11 px-5 py-2.5 text-sm gap-2 rounded-full",
  lg: "min-h-12 px-6 py-3 text-base gap-2.5 rounded-full",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(
    "inline-flex items-center justify-center font-semibold whitespace-nowrap transition-colors duration-200 cursor-pointer",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ek-mint)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--ek-void)]",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className,
  );
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  type = "button",
  className,
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
