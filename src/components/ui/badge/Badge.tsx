import { type HTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";
import "./Badge.css";

type BadgeVariant = "default" | "success" | "warning" | "danger";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-bg-secondary text-text-secondary border border-border-theme",
  success: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
  warning: "bg-amber-500/15   text-amber-400   border border-amber-500/30",
  danger: "bg-red-500/15     text-red-400     border border-red-500/30",
};

/**
 * Small pill badge for status labels and counts.
 */
export default function Badge({
  variant = "default",
  children,
  className,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={twMerge(
        clsx(
          "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium",
          variantClasses[variant],
        ),
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
