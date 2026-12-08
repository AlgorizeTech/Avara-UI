"use client";

import { cn } from "@/lib/utils";
import { CheckIcon } from "@/components/custom/ui/animated-icons";
import React, { forwardRef, useState } from "react";

/**
 * `soft`  a quiet well that tints with the theme accent when pressed
 * `solid` a well that fills with the accent when pressed
 */
export type ToggleVariant = "soft" | "solid";
export type ToggleSize = "sm" | "md" | "lg";

export interface ToggleProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  pressed?: boolean;
  defaultPressed?: boolean;
  onPressedChange?: (pressed: boolean) => void;
  variant?: ToggleVariant;
  size?: ToggleSize;
  /** A check blurs in beside the label while pressed. Leave it off for icon-only toggles. */
  indicator?: boolean;
  /** Square the toggle for a single icon or logo. */
  iconOnly?: boolean;
}

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// Raw --primary as ink is too light on some presets, so it is re-derived at a
// fixed OKLCH lightness: deep in light mode, pale in dark.
const INK =
  "data-[state=on]:text-[oklch(from_var(--primary)_0.36_calc(c*0.9)_h)] dark:data-[state=on]:text-[oklch(from_var(--primary)_0.86_calc(c*0.7)_h)]";

const skins: Record<ToggleVariant, string> = {
  soft: cn(
    "data-[state=on]:bg-primary/[0.12] data-[state=on]:hover:bg-primary/[0.17]",
    INK,
  ),
  solid:
    "data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:shadow-[0_8px_18px_-8px_rgba(0,0,0,0.35)] data-[state=on]:hover:bg-primary/90",
};

const sizes: Record<ToggleSize, { text: string; square: string }> = {
  sm: { text: "h-8 px-3 text-xs", square: "size-8" },
  md: { text: "h-9 px-3.5 text-xs sm:h-10 sm:px-4 sm:text-sm", square: "size-9 sm:size-10" },
  lg: { text: "h-11 px-4 text-sm sm:h-12 sm:px-5", square: "size-11 sm:size-12" },
};

export const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      className,
      variant = "soft",
      size = "md",
      pressed: controlledPressed,
      defaultPressed = false,
      onPressedChange,
      indicator = false,
      iconOnly = false,
      onClick,
      children,
      ...props
    },
    ref,
  ) => {
    const isControlled = controlledPressed !== undefined;
    const [uncontrolled, setUncontrolled] = useState(defaultPressed);
    const pressed = isControlled ? controlledPressed : uncontrolled;

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (e.defaultPrevented) return;
      const next = !pressed;
      if (!isControlled) setUncontrolled(next);
      onPressedChange?.(next);
    };

    return (
      <button
        type="button"
        ref={ref}
        aria-pressed={pressed}
        data-state={pressed ? "on" : "off"}
        onClick={handleClick}
        className={cn(
          "inline-flex shrink-0 select-none items-center justify-center gap-1.5 whitespace-nowrap rounded-full font-medium outline-none sm:gap-2",
          "bg-[#F7F7F6] text-muted-foreground hover:bg-[#EFEFED] hover:text-foreground dark:bg-background/50 dark:hover:bg-background/70",
          "transition-[color,background-color,box-shadow,transform] duration-500 motion-reduce:transition-none active:scale-[0.98]",
          EASE,
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60",
          "disabled:pointer-events-none disabled:opacity-55",
          // Logos and icons sit quiet until the toggle is pressed.
          "[&>svg]:size-4 [&>svg]:shrink-0 [&>svg]:transition-[opacity,filter] [&>svg]:duration-500 [&>svg]:ease-[cubic-bezier(0.22,1,0.36,1)] data-[state=off]:[&>svg]:opacity-60 data-[state=off]:[&>svg]:grayscale sm:[&>svg]:size-[1.125rem]",
          skins[variant],
          iconOnly ? sizes[size].square : sizes[size].text,
          iconOnly && "px-0",
          className,
        )}
        {...props}
      >
        {children}
        {indicator && (
          <span
            aria-hidden
            className={cn(
              "grid transition-[grid-template-columns,opacity,filter,margin] duration-500 motion-reduce:transition-none",
              EASE,
              pressed
                ? "ml-0 grid-cols-[1fr] opacity-100 [filter:blur(0px)]"
                : "-ml-1.5 grid-cols-[0fr] opacity-0 [filter:blur(4px)] sm:-ml-2",
            )}
          >
            <span className="overflow-hidden">
              <CheckIcon key={pressed ? "on" : "off"} animateOnMount={pressed} className="size-3.5 sm:size-4" />
            </span>
          </span>
        )}
      </button>
    );
  },
);
Toggle.displayName = "Toggle";
