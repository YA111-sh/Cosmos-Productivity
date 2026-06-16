import { type HTMLAttributes, type ReactNode } from "react";
import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";
import "./Card.css";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Add a subtle lift on hover */
  hoverable?: boolean;
}

/**
 * Base card component styled with theme CSS variables.
 * Use as a layout wrapper for any content block.
 */
export default function Card({
  children,
  hoverable = false,
  className,
  ...rest
}: CardProps) {
  return (
    <div
      className={twMerge(
        clsx(
          "rounded-xl border border-border-theme bg-bg-card p-5",
          "shadow-[0_2px_12px_rgba(0,0,0,0.25)]",
          "transition-transform duration-200",
          hoverable &&
            "hover:-translate-y-1 hover:shadow-[0_6px_20px_rgba(0,0,0,0.35)]",
        ),
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
