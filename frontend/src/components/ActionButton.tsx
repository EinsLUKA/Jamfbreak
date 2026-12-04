import type { HTMLMotionProps } from "motion/react";
import { Button as AnimateButton } from "@animate-ui/react/primitives/buttons/button";
import { cn } from "../lib/utils";

/**
 * Jamfbreak action buttons, built on the Animate UI Button primitive.
 * Hover: background darkens. Click: quick size-down (whileTap spring).
 */
type Variant = "primary" | "secondary";

export function ActionButton({
  variant = "primary",
  className,
  ...props
}: HTMLMotionProps<"button"> & { variant?: Variant }) {
  return (
    <AnimateButton
      initial={false}
      whileTap={{ scale: 0.94 }}
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 420, damping: 26 }}
      className={cn(
        "inline-flex h-10 cursor-pointer items-center justify-center rounded-sm",
        "px-8 text-[14px] font-mono font-bold tracking-wider uppercase outline-none",
        "transition-all duration-150 border border-emerald-500/30",
        "focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 focus-visible:ring-offset-canvas",
        "disabled:pointer-events-none disabled:opacity-40",
        variant === "primary" &&
          "bg-emerald-500 text-black hover:bg-emerald-400 hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]",
        variant === "secondary" &&
          "bg-panel-2 text-emerald-400 border-emerald-500/50 hover:bg-emerald-500/10 hover:border-emerald-500",
        className,
      )}
      {...props}
    />
  );
}
