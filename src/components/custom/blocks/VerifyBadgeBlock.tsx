"use client";

import React, { useEffect, useId, useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animate";

// ==========================================
// TYPES
// ==========================================
export type VerifyBadgeSize = "sm" | "md" | "lg" | "xl";
export type VerifyBadgeTone = "primary" | "gold" | "emerald" | "slate";
export type VerifyBadgeVariant = "soft" | "well" | "solid";

export interface VerifyBadgeProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "color"> {
  /** Any CSS colour. Overrides `tone`. */
  color?: string;
  /** Meaning of the mark: individual, business, official... */
  tone?: VerifyBadgeTone;
  size?: VerifyBadgeSize;
  /** Skin of the labelled pill. Ignored when there is no `label`. */
  variant?: VerifyBadgeVariant;
  /** Text beside the seal. Turns the seal into a pill. */
  label?: React.ReactNode;
  /** Play the entrance once on mount. Hover and focus always respond. */
  animate?: boolean;
}

// ==========================================
// LOOKUP TABLES
// ==========================================
const TONES: Record<VerifyBadgeTone, string> = {
  primary: "var(--primary)",
  gold: "oklch(0.74 0.15 78)",
  emerald: "oklch(0.66 0.16 155)",
  slate: "oklch(0.56 0.03 255)",
};

/** `seal` is the glyph, the rest is the labelled pill. */
const SIZES: Record<VerifyBadgeSize, { seal: string; pill: string }> = {
  sm: { seal: "size-3.5", pill: "h-5 gap-1 pl-[3px] pr-2 text-[10px]" },
  md: { seal: "size-4", pill: "h-6 gap-1 pl-[3px] pr-2.5 text-[11px] sm:text-xs" },
  lg: { seal: "size-5", pill: "h-7 gap-1.5 pl-[4px] pr-3 text-xs sm:text-[13px]" },
  xl: { seal: "size-6 sm:size-7", pill: "h-9 gap-2 pl-[5px] pr-4 text-sm sm:text-base" },
};

const VARIANTS: Record<VerifyBadgeVariant, string> = {
  soft: "bg-[color-mix(in_oklab,var(--vb)_12%,transparent)] text-[color-mix(in_oklab,var(--vb)_72%,var(--foreground))]",
  well: "bg-[#F7F7F6] text-foreground dark:bg-background/50",
  solid: "bg-[var(--vb)] text-white",
};

const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

// A 24px scalloped seal (Lucide's badge-check outline) and its check mark.
const SEAL =
  "M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z";
const CHECK = "m9 12 2 2 4-4";

// ==========================================
// COMPONENT
// ==========================================
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

export const VerifyBadge = React.forwardRef<HTMLSpanElement, VerifyBadgeProps>(
  (
    {
      color,
      tone = "primary",
      size = "md",
      variant = "soft",
      label,
      animate = true,
      className,
      style,
      onPointerEnter,
      onFocus,
      ...props
    },
    ref,
  ) => {
    const accent = color ?? TONES[tone];
    const solid = Boolean(label) && variant === "solid";
    // The check sits on the accent seal: the theme's own foreground for the
    // default tone, white for any other fill.
    const checkColor = solid
      ? accent
      : color === undefined && tone === "primary"
        ? "var(--primary-foreground)"
        : "#fff";

    const id = useId();
    const rootRef = useRef<HTMLSpanElement | null>(null);
    const sealRef = useRef<SVGSVGElement>(null);
    const checkRef = useRef<SVGPathElement>(null);
    const haloRef = useRef<HTMLSpanElement>(null);
    const sheenRef = useRef<SVGRectElement>(null);
    const labelRef = useRef<HTMLSpanElement>(null);

    const setRefs = (node: HTMLSpanElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    const draw = (delay = 0, duration = 560) =>
      checkRef.current?.animate(
        [
          { strokeDasharray: "1 1", strokeDashoffset: 1 },
          { strokeDasharray: "1 1", strokeDashoffset: 0 },
        ],
        { duration, delay, easing: SOFT, fill: "backwards" },
      );

    const sheen = (delay = 0) =>
      sheenRef.current?.animate(
        [
          { transform: "translateX(-14px) skewX(-20deg)", opacity: 0 },
          { transform: "translateX(-2px) skewX(-20deg)", opacity: 1, offset: 0.3 },
          { transform: "translateX(16px) skewX(-20deg)", opacity: 1, offset: 0.7 },
          { transform: "translateX(30px) skewX(-20deg)", opacity: 0 },
        ],
        { duration: 900, delay, easing: SOFT },
      );

    // First load: the seal blurs in, the check draws itself, one soft halo
    // spreads and fades, and the label follows. Everything is cleared at rest.
    useIsoLayoutEffect(() => {
      if (!animate || prefersReducedMotion()) return;
      const run: Animation[] = [];
      const add = (a?: Animation) => a && run.push(a);
      add(
        sealRef.current?.animate(
          [
            { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
            { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
          ],
          { duration: 420, easing: SOFT, fill: "backwards" },
        ),
      );
      add(draw(180, 480));
      add(
        haloRef.current?.animate(
          [
            { boxShadow: "0 0 0 0 color-mix(in oklab, var(--vb) 26%, transparent)" },
            { boxShadow: "0 0 0 10px color-mix(in oklab, var(--vb) 0%, transparent)" },
          ],
          { duration: 800, delay: 260, easing: "ease-out", fill: "backwards" },
        ),
      );
      add(
        labelRef.current?.animate(
          [
            { opacity: 0, transform: "translateX(-8px)", filter: "blur(6px)" },
            { opacity: 1, transform: "translateX(0)", filter: "blur(0px)" },
          ],
          { duration: 380, delay: 160, easing: SOFT, fill: "backwards" },
        ),
      );
      return () => run.forEach((a) => a.cancel());
    }, [animate]);

    const hover = () => {
      if (!animate || prefersReducedMotion()) return;
      draw(0, 640);
      sheen();
      sealRef.current?.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.12)" }, { transform: "scale(1)" }],
        { duration: 640, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
      );
    };

    const sealSize = SIZES[size].seal;
    const gradId = `${id}-g`;
    const clipId = `${id}-c`;

    return (
      <span
        ref={setRefs}
        {...(label ? {} : { role: "img", "aria-label": "Verified" })}
        {...props}
        onPointerEnter={(e) => {
          hover();
          onPointerEnter?.(e);
        }}
        onFocus={(e) => {
          hover();
          onFocus?.(e);
        }}
        style={{ ["--vb" as string]: accent, ...style }}
        className={cn(
          "inline-flex shrink-0 select-none items-center align-middle font-medium leading-none",
          label &&
            cn(
              "whitespace-nowrap rounded-full transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              SIZES[size].pill,
              VARIANTS[variant],
            ),
          className,
        )}
      >
        <span className={cn("relative inline-flex shrink-0", sealSize)}>
          <span
            ref={haloRef}
            aria-hidden
            className="pointer-events-none absolute inset-[8%] rounded-full"
          />
          <svg
            ref={sealRef}
            viewBox="0 0 24 24"
            aria-hidden
            className="relative size-full overflow-visible"
          >
            <defs>
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
                <stop offset="0.6" stopColor="#fff" stopOpacity="0" />
              </linearGradient>
              <clipPath id={clipId}>
                <path d={SEAL} />
              </clipPath>
            </defs>
            <path d={SEAL} fill={solid ? "#fff" : "var(--vb)"} />
            {!solid && <path d={SEAL} fill={`url(#${gradId})`} />}
            <g clipPath={`url(#${clipId})`}>
              <rect
                ref={sheenRef}
                x="-6"
                y="-2"
                width="6"
                height="28"
                fill="#fff"
                opacity="0"
                style={{ mixBlendMode: "soft-light" }}
              />
            </g>
            <path
              ref={checkRef}
              d={CHECK}
              pathLength={1}
              fill="none"
              stroke={checkColor}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        {label && <span ref={labelRef}>{label}</span>}
      </span>
    );
  },
);

VerifyBadge.displayName = "VerifyBadge";
