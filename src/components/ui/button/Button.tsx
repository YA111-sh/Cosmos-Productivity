import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import { CircleNotch } from "@phosphor-icons/react";
import "./Button.css";

type Variant = "primary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
  icon?: ReactNode;
  children?: ReactNode;
}

const variantClasses: Record<Variant, string> = {
  primary: [
    "bg-accent text-white",
    "hover:bg-accent-hover",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ].join(" "),
  ghost: [
    "bg-transparent text-text-primary border border-border-theme",
    "hover:bg-bg-secondary",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ].join(" "),
  danger: [
    "bg-red-600 text-white",
    "hover:bg-red-700",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ].join(" "),
};

const sizeClasses: Record<Size, string> = {
  sm: "px-3 py-1.5 text-xs gap-1.5",
  md: "px-4 py-2   text-sm gap-2",
  lg: "px-6 py-3   text-base gap-2.5",
};

/**
 * Reusable Button component with variant, size, loading, and icon support.
 */
export default function Button({
  variant = "primary",
  size = "md",
  loading = false,
  icon,
  children,
  className,
  disabled,
  ...rest
}: ButtonProps) {
  return (
    <button
      disabled={disabled || loading}
      className={twMerge(
        clsx(
          "inline-flex items-center justify-center font-medium rounded-lg",
          "transition-colors duration-150 focus:outline-none",
          "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
          variantClasses[variant],
          sizeClasses[size],
        ),
        className,
      )}
      {...rest}
    >
      {loading ? (
        <CircleNotch
          className="animate-spin shrink-0"
          size={size === "sm" ? 14 : 16}
          weight="bold"
        />
      ) : (
        icon && <span className="shrink-0">{icon}</span>
      )}
      {children}
    </button>
  );
}
