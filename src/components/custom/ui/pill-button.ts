import * as React from "react";
import { cn } from "@/lib/utils";
import { FOCUS, SETTLE_CLASS, WELL, WELL_HOVER } from "@/components/custom/ui/overlay";

/** The rounded pill button the overlay triggers and close buttons share. */
export type PillButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** `plain` adds no styling, so you can bring your own button. */
  variant?: "primary" | "soft" | "plain";
};

export const pillClass = (variant: NonNullable<PillButtonProps["variant"]>) =>
  variant === "plain"
    ? ""
    : cn(
        "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-[background-color,opacity,transform] duration-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
        SETTLE_CLASS,
        FOCUS,
        variant === "soft" ? cn("text-foreground", WELL, WELL_HOVER) : "bg-primary text-primary-foreground hover:opacity-90",
      );
