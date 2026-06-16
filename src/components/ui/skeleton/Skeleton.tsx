import { twMerge } from "tailwind-merge";
import { clsx } from "clsx";
import "./Skeleton.css";

interface SkeletonProps {
  /** CSS width value (e.g. "100%", "8rem", 200) */
  width?: string | number;
  /** CSS height value */
  height?: string | number;
  /** Make skeleton fully rounded (pill/circle) */
  rounded?: boolean;
  className?: string;
}

/**
 * Shimmer skeleton placeholder for loading states.
 * The shimmer gradient uses bg-secondary and bg-card tokens.
 */
export default function Skeleton({
  width = "100%",
  height = "1rem",
  rounded = false,
  className,
}: SkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading…"
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        height: typeof height === "number" ? `${height}px` : height,
      }}
      className={twMerge(
        clsx(
          "animate-shimmer bg-gradient-to-r",
          "from-bg-secondary via-bg-card to-bg-secondary",
          "bg-[length:200%_100%]",
          rounded ? "rounded-full" : "rounded-md",
        ),
        className,
      )}
    />
  );
}
