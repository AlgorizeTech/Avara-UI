"use client";

import { cn } from "@/lib/utils";
import React from "react";
import {
  BASE_PLAIN,
  Loader2,
  RIPPLE_COLOR,
  buttonSizeClasses,
  useButtonRipples,
  type ButtonSize,
} from "@/components/custom/ui/button-kit";
import { getButtonAccentStyle } from "./button-theme";

export type AnimatedBorderButtonEffect =
  | "spin-border"
  | "border-beam"
  | "border-chase"
  | "laser-border"
  | "border-expand"
  | "radar-ping";

export interface AnimatedBorderButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** The animated border: a spinning conic beam, a travelling beam, a chasing light, a laser line, an expanding ring or a radar ping. */
  effect?: AnimatedBorderButtonEffect;
  size?: ButtonSize;
  loading?: boolean;
  /** The accent: a named colour or any CSS colour. The theme's primary when left out. */
  color?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

/** Every border effect starts from the same white pill. */
const BASE_CLASSES: Record<AnimatedBorderButtonEffect, string> = {
  "spin-border": BASE_PLAIN,
  "border-beam": BASE_PLAIN,
  "border-chase": BASE_PLAIN,
  "laser-border": BASE_PLAIN,
  "border-expand": BASE_PLAIN,
  "radar-ping": BASE_PLAIN,
};

/** The button without the accent span: `Button` draws its default look through this, inside its own span. */
export const AnimatedBorderButtonBase = React.forwardRef<HTMLButtonElement, AnimatedBorderButtonProps>(
  (
    {
      className,
      effect = "spin-border",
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
    // Variant: Border Expand (Outset border outline expansion)
    case "border-expand": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 transition-all duration-300 hover:ring-2 hover:ring-primary/30 hover:ring-offset-2 hover:ring-offset-background",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Border Beam (Continuous traveling border light beam)
    case "border-beam": {
      return (
        <div className="relative inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden isolation-auto">
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_70%,var(--primary,#3b82f6)_100%)] animate-[spin_3s_linear_infinite]" />
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto bg-background",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && <span>{iconLeft}</span>}
              {children}
              {!loading && iconRight && <span>{iconRight}</span>}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Radar Ping (Continuous radar pulse ping)
    case "radar-ping": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 rounded-full keep-rounded bg-primary animate-ping opacity-30 pointer-events-none" />
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Laser Border (Continuous high-voltage glowing laser outline)
    case "laser-border": {
      return (
        <div className="relative inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden isolation-auto">
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,#ef4444,#f59e0b,#10b981,#3b82f6,#ef4444)] animate-[spin_1.5s_linear_infinite]" />
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto bg-black text-white dark:bg-black",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && <span>{iconLeft}</span>}
              {children}
              {!loading && iconRight && <span>{iconRight}</span>}
            </span>
          </button>
        </div>
      );
    }

    // The default look: a conic beam turning under a 2px frame, with a liquid fill rising on hover.
    case "spin-border":
    case "border-chase": {
      return (
        <div className="relative isolate inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden bg-muted transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:bg-primary shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
          {/* Conic Spinning Beam layer that spins evenly over the 2px border frame */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350%] aspect-square bg-[conic-gradient(from_0deg,transparent_65%,var(--primary,#3b82f6)_88%,var(--primary,#3b82f6)_100%)] group-hover:opacity-0 animate-[spin_3s_linear_infinite] opacity-100 transition-opacity duration-300 pointer-events-none" />
  
          {/* Single Unified Liquid Fill Wave Layer (matches liquid-fill variant) */}
          <span className="pointer-events-none absolute inset-0 z-10 translate-y-full rounded-t-full bg-primary transition-transform duration-700 ease-out group-hover:translate-y-0" />
  
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative w-full h-full overflow-hidden rounded-full keep-rounded bg-card text-foreground border-0 shadow-none",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="relative z-20 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && (
                <span className="flex items-center justify-center">{iconLeft}</span>
              )}
              {children}
              {!loading && iconRight && (
                <span className="flex items-center justify-center">
                  {iconRight}
                </span>
              )}
            </span>
  
            {!loading && (
              <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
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
        </div>
      );
    }
    }
  },
);

AnimatedBorderButtonBase.displayName = "AnimatedBorderButtonBase";

/**
 * A button with an animated border: a spinning conic beam, a travelling beam, a chasing light, a laser line, an expanding ring or a radar ping.
 * Black and white by default; `color` or a parent that sets `--btn-primary` swaps the accent. The span
 * is `display: contents`, so it adds no box.
 */
export const AnimatedBorderButton = React.forwardRef<HTMLButtonElement, AnimatedBorderButtonProps>((props, ref) => (
  <span className="contents" style={getButtonAccentStyle(props.color)}>
    <AnimatedBorderButtonBase ref={ref} {...props} />
  </span>
));

AnimatedBorderButton.displayName = "AnimatedBorderButton";

export default AnimatedBorderButton;
