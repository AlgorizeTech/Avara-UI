"use client";

import { cn } from "@/lib/utils";
import React from "react";
import {
  BASE_CLIPPED,
  BASE_PLAIN,
  BASE_WIPE,
  Loader2,
  RIPPLE_COLOR,
  buttonSizeClasses,
  useButtonRipples,
  type ButtonSize,
} from "@/components/custom/ui/button-kit";
import { getButtonAccentStyle } from "./button-theme";

export type SlideButtonEffect =
  | "icon"
  | "icon-loop"
  | "bg"
  | "bg-top"
  | "bg-bottom"
  | "bg-right"
  | "text"
  | "text-down"
  | "text-bounce";

export interface SlideButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** What slides: the icon, a background fill from one side, or the label. */
  effect?: SlideButtonEffect;
  size?: ButtonSize;
  loading?: boolean;
  /** The accent: a named colour or any CSS colour. The theme's primary when left out. */
  color?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
}

/** The pill each effect starts from: whether it clips, and whether hover fills it with the accent. */
const BASE_CLASSES: Record<SlideButtonEffect, string> = {
  icon: BASE_CLIPPED,
  "icon-loop": BASE_CLIPPED,
  text: BASE_CLIPPED,
  "text-down": BASE_CLIPPED,
  "text-bounce": BASE_CLIPPED,
  bg: BASE_WIPE,
  "bg-top": BASE_PLAIN,
  "bg-bottom": BASE_PLAIN,
  "bg-right": BASE_PLAIN,
};

const SlideButtonBase = React.forwardRef<HTMLButtonElement, SlideButtonProps>(
  (
    {
      className,
      effect = "icon",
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
    const activeIcon = iconRight || iconLeft;

    switch (effect) {
    // Variant: Sliding Icon Physics (Horizontal rounded icon slide)
    case "icon": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max pl-4 pr-3.5 gap-3",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Sliding Left Icon on Hover */}
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center justify-center h-7 w-7 rounded-full keep-rounded bg-primary-foreground text-primary shadow-xs -translate-x-10 opacity-0 blur-[3px] group-hover:translate-x-0 group-hover:opacity-100 group-hover:blur-0 transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none z-20">
            {activeIcon}
          </span>

          {/* Main Button Label Text */}
          <span className="relative z-10 font-semibold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-[36px]">
            {children}
          </span>

          {/* Initial Right Icon (slides out to right on hover) */}
          <span className="relative z-10 flex items-center justify-center h-7 w-7 rounded-full keep-rounded bg-[#F7F7F6] dark:bg-background/50 text-foreground group-hover:translate-x-10 group-hover:opacity-0 group-hover:blur-[3px] transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none">
            {loading ? <Loader2 className="h-4 w-4" /> : activeIcon}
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

    // Variant: Slide Icon Loop (same rounded icon as slide-icon, but the arrow
    // never rests: it travels out of the circle to the right and re-enters
    // from the left, on a loop. The circle clips it, so only the pass shows.)
    case "icon-loop": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max pl-4 pr-3.5 gap-3",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Plain <style> rather than styled-jsx — see shine-sweep. */}
          <style
            dangerouslySetInnerHTML={{
              __html: `@keyframes slide-icon-loop {
  0%   { transform: translateX(-100%); animation-timing-function: ease-out; }
  50%  { transform: translateX(0);     animation-timing-function: ease-in; }
  100% { transform: translateX(100%); }
}`,
            }}
          />

          <span className="relative z-10 font-semibold">{children}</span>

          {/* Looping Right Icon (circle clips the arrow as it wraps around) */}
          <span className="relative z-10 flex items-center justify-center h-7 w-7 rounded-full keep-rounded bg-[#F7F7F6] dark:bg-background/50 text-foreground overflow-hidden transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:bg-primary-foreground group-hover:text-primary">
            {loading ? (
              <Loader2 className="h-4 w-4" />
            ) : (
              <span className="flex items-center justify-center animate-[slide-icon-loop_1.4s_linear_infinite] motion-reduce:animate-none">
                {activeIcon}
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

    // Variant: Horizontal Slide Background Wipe (Background slides in from left to right on hover)
    case "bg": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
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

    // Variant: Slide BG Top (Top to bottom fill)
    case "bg-top": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary -translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Slide BG Bottom (Bottom to top fill)
    case "bg-bottom": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Slide BG Right (Right to left fill)
    case "bg-right": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Style 1: Upwards Text Roll (Initial text goes UP, duplicate comes from BOTTOM)
    case "text": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Invisible copy holds the width; both visible labels are absolute
              and travel the button's full height, so the outgoing one clears
              the top edge completely and both land on the same centre. */}
          <span aria-hidden className="invisible inline-flex items-center gap-2">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          <span className="absolute inset-0 inline-flex items-center justify-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:-translate-y-full">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          <span aria-hidden className="absolute inset-0 inline-flex items-center justify-center gap-2 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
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

    // Style 2: Downwards Text Roll (Initial text goes DOWN, duplicate comes from TOP)
    case "text-down": {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Same construction as slide-text, mirrored - see the note there. */}
          <span aria-hidden className="invisible inline-flex items-center gap-2">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          <span className="absolute inset-0 inline-flex items-center justify-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-full">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          <span aria-hidden className="absolute inset-0 inline-flex items-center justify-center gap-2 -translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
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

    // Style 3: Homepage Hero Staggered Character Spring Bounce (Exact Homepage Hero Animation)
    case "text-bounce": {
      const text = typeof children === "string" ? children : "Spring Bounce";
      const letters = text.split("");

      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Main Initial Character Row (Spring Bounce Out Upwards on Hover) */}
          <span className="inline-flex items-center justify-center">
            {loading && <Loader2 className="h-4 w-4 mr-2" />}
            {letters.map((char, index) => (
              <span
                key={index}
                className="inline-block transition-all duration-300 group-hover:-translate-y-6 group-hover:opacity-0 group-hover:scale-50"
                style={{
                  transitionDelay: `${index * 25}ms`,
                  transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>

          {/* Duplicate Character Row (Spring Bounce In from Bottom on Hover) */}
          <span className="absolute inset-0 inline-flex items-center justify-center">
            {loading && <Loader2 className="h-4 w-4 mr-2" />}
            {letters.map((char, index) => (
              <span
                key={index}
                className="inline-block translate-y-6 opacity-0 scale-50 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-hover:scale-100"
                style={{
                  transitionDelay: `${index * 25}ms`,
                  transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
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
    }
  },
);

SlideButtonBase.displayName = "SlideButtonBase";

/**
 * A button that slides something on hover: the icon, a background fill from one side, or the label.
 * Black and white by default; `color` or a parent that sets `--btn-primary` swaps the accent. The span
 * is `display: contents`, so it adds no box.
 */
export const SlideButton = React.forwardRef<HTMLButtonElement, SlideButtonProps>((props, ref) => (
  <span className="contents" style={getButtonAccentStyle(props.color)}>
    <SlideButtonBase ref={ref} {...props} />
  </span>
));

SlideButton.displayName = "SlideButton";

export default SlideButton;
