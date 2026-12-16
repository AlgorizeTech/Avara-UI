"use client";

import { cn } from "@/lib/utils";
import React, { useCallback, useRef } from "react";
import { useBlurReveal } from "@/lib/animate";

// Surfaces are lit by shadow and tone, never outlined (see DESIGN.md).
export const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY_SHADOW =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const HOVER_RAISED_SHADOW = "hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
export const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

// ==========================================
// 1. ROOT CARD WRAPPER
// ==========================================
export interface CardProps extends React.ComponentProps<"div"> {
  /**
   * `default` is a lit surface, `bordered` the larger tray (a surface with a
   * near-invisible ring), `flat` a soft gray well with no shadow.
   */
  variant?: "default" | "bordered" | "flat";
  /** Lifts on hover and presses on click. Does not make the card a link. */
  interactive?: boolean;
  /** Blur the card and its parts in once, as it scrolls into view. Default true. */
  reveal?: boolean;
}

export function Card({
  className,
  variant = "bordered",
  interactive = false,
  reveal = true,
  children,
  ref,
  ...props
}: CardProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  useBlurReveal(innerRef, reveal);

  const variants = {
    default: `bg-card ${SURFACE_SHADOW}`,
    bordered: `bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 ${TRAY_SHADOW}`,
    flat: WELL,
  };

  return (
    <div
      ref={setRef}
      data-reveal-root=""
      className={cn(
        "rounded-[1.75rem] text-card-foreground flex flex-col transition-[transform,box-shadow,background-color] duration-[600ms] motion-reduce:transition-none",
        SOFT,
        variants[variant],
        interactive &&
          `cursor-pointer hover:-translate-y-0.5 ${HOVER_RAISED_SHADOW} active:scale-[0.98] active:duration-200 ${FOCUS}`,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ==========================================
// 2. HEADER
// ==========================================
export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-reveal="" className={cn("flex flex-col gap-1.5 p-6", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-semibold leading-none tracking-tight text-lg text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...props}>
      {children}
    </p>
  );
}

// ==========================================
// 3. CONTENT AREA
// ==========================================
export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-reveal="" className={cn("p-6 pt-0 flex-1", className)} {...props}>
      {children}
    </div>
  );
}

// ==========================================
// 4. FOOTER
// ==========================================
export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-reveal=""
      className={cn("flex items-center p-6 pt-0 mt-auto", className)}
      {...props}
    >
      {children}
    </div>
  );
}
