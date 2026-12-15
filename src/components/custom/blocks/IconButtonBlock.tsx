"use client";

import { cn } from "@/lib/utils";
import React from "react";
import {
  BASE_PLAIN,
  BASE_WIPE,
  Loader2,
  RIPPLE_COLOR,
  buttonSizeClasses,
  useButtonRipples,
  type ButtonSize,
} from "@/components/custom/ui/button-kit";
import { getButtonAccentStyle } from "./button-theme";

export type IconButtonEffect =
  | "expand"
  | "rotate"
  | "bounce"
  | "spin";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** What the icon does: fill the button from its centre, rotate, bounce or spin. */
  effect?: IconButtonEffect;
  size?: ButtonSize;
  loading?: boolean;
  /** The accent: a named colour or any CSS colour. The theme's primary when left out. */
  color?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

/** The pill each effect starts from: "expand" stays white and fills itself; the others fill with the accent on hover. */
const BASE_CLASSES: Record<IconButtonEffect, string> = {
  expand: BASE_WIPE,
  rotate: BASE_PLAIN,
  bounce: BASE_PLAIN,
  spin: BASE_PLAIN,
};

const IconButtonBase = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  (
    {
      className,
      effect = "expand",
      size = "default",
      children,
      loading,
      color: _color,
      onClick,
      iconLeft,
      iconRight,
      ...props
    },
    ref,
  ) => {
    const { ripples, createRipple } = useButtonRipples(loading, onClick);

    const iconOnly = !children && Boolean(iconLeft || iconRight);
    const baseClasses = BASE_CLASSES[effect];
    const sizeClasses = buttonSizeClasses(iconOnly);
    const rippleColor = RIPPLE_COLOR;

    switch (effect) {
    // Variant: Expand Icon Color Fill (Ultra-slow 1.6s radial background expansion)
    case "expand": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden transition-all duration-700",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Content Wrapper (Highest Z-index z-50 to guarantee text stays strictly on top of all bg layers) */}
          <span className="relative z-50 flex items-center justify-center gap-3">
            {iconLeft && (
              <span className="relative flex items-center justify-center h-7 w-7 rounded-full keep-rounded text-primary-foreground z-30 shrink-0 shadow-sm">
                {/* Layer 1: Initial Icon BG (Fades out on hover) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary/20 transition-opacity duration-700 ease-in-out group-hover:opacity-0 pointer-events-none z-0" />

                {/* Layer 2: Hover Icon Circle BG (Fades in to theme primary-foreground on hover) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary-foreground opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none z-10" />

                {/* Layer 3: Ultra-Slow 1.6s Radial Primary Layer (Scales out slowly from icon center to fill entire button) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary transition-transform duration-[1600ms] [transition-timing-function:cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[30] pointer-events-none -z-10" />

                {/* Icon Symbol: text-primary-foreground initially, text-primary on hover */}
                <span className="relative z-20 flex items-center justify-center text-primary-foreground group-hover:text-primary transition-colors duration-700">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : iconLeft}
                </span>
              </span>
            )}

            {/* Main Label Text (Elevated Z-Index z-50; transitions to primary-foreground on hover) */}
            <span className="relative z-50 transition-colors duration-700 text-foreground group-hover:!text-primary-foreground font-semibold">
              {children}
            </span>

            {iconRight && !iconLeft && (
              <span className="relative flex items-center justify-center h-7 w-7 rounded-full keep-rounded text-primary-foreground z-30 shrink-0 shadow-sm">
                {/* Layer 1: Initial Icon BG (Fades out on hover) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary/20 transition-opacity duration-700 ease-in-out group-hover:opacity-0 pointer-events-none z-0" />

                {/* Layer 2: Hover Icon Circle BG (Fades in to theme primary-foreground on hover) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary-foreground opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none z-10" />

                {/* Layer 3: Ultra-Slow 1.6s Radial Primary Layer (Scales out slowly from icon center to fill entire button) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary transition-transform duration-[1600ms] [transition-timing-function:cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[30] pointer-events-none -z-10" />

                {/* Icon Symbol: text-primary-foreground initially, text-primary on hover */}
                <span className="relative z-20 flex items-center justify-center text-primary-foreground group-hover:text-primary transition-colors duration-700">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : iconRight}
                </span>
              </span>
            )}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Variant: Icon Rotate (Icon 360 spin on hover)
    case "rotate": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && (
              <span className="transition-transform duration-500 group-hover:rotate-180">
                {iconLeft}
              </span>
            )}
            {children}
            {!loading && iconRight && (
              <span className="transition-transform duration-500 group-hover:rotate-180">
                {iconRight}
              </span>
            )}
          </span>
        </button>
      );
    }

    // Variant: Icon Bounce (Icon spring bounce on hover)
    case "bounce": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && (
              <span className="transition-transform duration-300 group-hover:-translate-y-1">
                {iconLeft}
              </span>
            )}
            {children}
            {!loading && iconRight && (
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                {iconRight}
              </span>
            )}
          </span>
        </button>
      );
    }

    // Variant: Icon Spin (Infinite smooth spin on hover)
    case "spin": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && (
              <span className="group-hover:animate-spin">
                {iconLeft}
              </span>
            )}
            {children}
            {!loading && iconRight && (
              <span className="group-hover:animate-spin">
                {iconRight}
              </span>
            )}
          </span>
        </button>
      );
    }
    }
  },
);

IconButtonBase.displayName = "IconButtonBase";

/**
 * A button whose icon moves on hover: it fills the button from its centre, rotates, bounces or spins.
 * Black and white by default; `color` or a parent that sets `--btn-primary` swaps the accent. The span
 * is `display: contents`, so it adds no box.
 */
export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>((props, ref) => (
  <span className="contents" style={getButtonAccentStyle(props.color)}>
    <IconButtonBase ref={ref} {...props} />
  </span>
));

IconButton.displayName = "IconButton";

export default IconButton;
