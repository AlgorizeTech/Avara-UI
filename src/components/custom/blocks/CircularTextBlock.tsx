"use client";

import React, { useEffect, useId, useState } from "react";
import { cn } from "@/lib/utils";

// ==========================================
// CIRCULAR TEXT
// Words set on a circle, turning slowly, with room in the middle for a mark
// or a button. The ring is an SVG textPath so it stays crisp at any size and
// the text is real text — screen readers get it once, from the sr-only copy.
//
// `variant` sets what the ring sits on: nothing (`plain`), a soft white disc,
// a gray well, a solid theme-colour disc, or a disc with a slow primary glow. Surfaces are lit
// by shadow and tone, never outlined. An optional `innerText` adds a second,
// smaller ring that turns the other way.
//
// `hover="fill"` grows a disc out of the centre until it floods the whole ring.
// The ring text does not change colour: a second ring in the contrasting ink
// blurs in as the first blurs out, so nothing flickers between two colours.
// Children can join in with `group-hover/ct:` classes (the badge is the `ct`
// group); give a centre its own `bg-primary` so it merges with the flood.
// ==========================================

export type CircularTextVariant = "plain" | "disc" | "soft" | "solid" | "aura";

export interface CircularTextProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** The words on the ring. */
  text: string;
  /** Separator placed between repeats of `text`. */
  separator?: string;
  /** How many times `text` goes round. Leave unset to fill the ring by length. */
  repeat?: number;
  /** What the ring sits on. `plain` is the bare ring. */
  variant?: CircularTextVariant;
  /** Words for a smaller second ring that turns the other way. */
  innerText?: string;
  /** Outer size in pixels. */
  size?: number;
  /** Seconds per full turn; `0` holds still. */
  speed?: number;
  direction?: "clockwise" | "counterclockwise";
  /** Font size of the ring text, in SVG units of a 100-wide circle (≈ percent of size). */
  fontSize?: number;
  /** Letter spacing of the ring text, in em. */
  tracking?: number;
  /** Colour of the ring text. Follows the variant: the theme's primary on `plain`, ink on a disc, its foreground on `solid`. */
  color?: string;
  /** Radius of the text path, out of 50. */
  radius?: number;
  /** A thin inner ring, for badges that want an edge. */
  innerRing?: boolean;
  /** `fill` floods the badge from the centre on hover or focus; the ring text blurs over to the contrasting ink. */
  hover?: "none" | "fill";
  /** Blur in on mount, ring first and the centre just after. */
  reveal?: boolean;
  /** Milliseconds to wait before the entrance plays, to stagger several. */
  delay?: number;
  /** What sits in the middle. */
  children?: React.ReactNode;
}

const SOFT_SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// The fill starts at about the size of a centre button (a third of the badge)
// and grows over 0.7s, coming into focus as it goes. Ring text crossfades by
// blur: the resting ring leaves at once, the contrasting one arrives 0.12s
// later. Every `filter` is cleared when the state is at rest or fully shown.
const FILL = cn(
  "absolute inset-0 rounded-full bg-[var(--ct-fill)] opacity-0 scale-[0.34] blur-[8px]",
  "[transition-property:transform,opacity,filter] [transition-duration:700ms,300ms,600ms] motion-reduce:transition-none",
  "group-hover/ct:scale-100 group-hover/ct:opacity-100 group-hover/ct:[filter:none]",
  "group-focus-within/ct:scale-100 group-focus-within/ct:opacity-100 group-focus-within/ct:[filter:none]",
);
const LEAVE = cn(
  "transition-[opacity,filter] duration-500 motion-reduce:transition-none",
  "group-hover/ct:opacity-0 group-hover/ct:blur-[6px] group-focus-within/ct:opacity-0 group-focus-within/ct:blur-[6px]",
);
const ARRIVE = cn(
  "opacity-0 blur-[6px] transition-[opacity,filter] duration-500 delay-100 motion-reduce:transition-none",
  "group-hover/ct:opacity-100 group-hover/ct:[filter:none] group-focus-within/ct:opacity-100 group-focus-within/ct:[filter:none]",
);

// Surface (card), Tray, and Raised shadows from the design guide, plus the well.
const SURFACES: Record<CircularTextVariant, string> = {
  plain: "",
  disc:
    "bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] group-hover/ct:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
  soft: "bg-[#F7F7F6] dark:bg-background/50 group-hover/ct:bg-[#EFEFED] dark:group-hover/ct:bg-background/70",
  solid:
    "bg-primary shadow-[0_1px_2px_rgb(0_0_0/0.06),0_18px_40px_-20px_color-mix(in_oklab,var(--primary)_70%,transparent)] group-hover/ct:shadow-[0_24px_48px_-20px_color-mix(in_oklab,var(--primary)_80%,transparent)]",
  aura: "bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
};

const INK: Record<CircularTextVariant, string> = {
  plain: "var(--primary)",
  disc: "var(--foreground)",
  soft: "var(--foreground)",
  solid: "var(--primary-foreground)",
  aura: "var(--foreground)",
};

// Blur recipe: enter from blur + 14px down; the centre scales in from 0.5.
function enter(shown: boolean, delay: number, kind: "ring" | "centre"): React.CSSProperties {
  const hidden = kind === "ring" ? "translateY(14px)" : "scale(0.5)";
  return {
    opacity: shown ? 1 : 0,
    transform: shown ? undefined : hidden,
    filter: shown ? undefined : `blur(${kind === "ring" ? 10 : 6}px)`,
    transitionDelay: `${delay}ms`,
  };
}

interface RingProps {
  text: string;
  separator: string;
  repeat?: number;
  radius: number;
  fontSize: number;
  tracking: number;
  /** Which ink the text takes: the resting one, or the one that blurs in over the flood. */
  ink: "rest" | "flood";
  speed: number;
  reverse: boolean;
  /** Draw the text softer, for a secondary ring. */
  dim?: boolean;
  className?: string;
}

// One turning line of text on a circle.
function Ring({ text, separator, repeat, radius, fontSize, tracking, ink, speed, reverse, dim, className }: RingProps) {
  const id = useId();
  // The closest whole number of repeats to the circumference, unless told
  // otherwise (a character here is about 0.62em wide; the separator counts
  // too). `textLength` then stretches or squeezes the spacing a little so the
  // line closes the circle exactly, with no gap where it starts.
  const unit = `${text}${separator}`;
  const circumference = 2 * Math.PI * radius;
  const perChar = fontSize * (0.62 + tracking);
  const count = repeat ?? Math.max(1, Math.round(circumference / (unit.length * perChar)));

  return (
    <svg
      viewBox="0 0 100 100"
      className={cn(
        "absolute inset-0 size-full motion-reduce:animate-none",
        speed > 0 && "animate-[spin_var(--ct-speed)_linear_infinite]",
        reverse && "[animation-direction:reverse]",
        className,
      )}
      style={{ "--ct-speed": `${speed}s` } as React.CSSProperties}
      aria-hidden
    >
      <defs>
        <path
          id={id}
          d={`M 50,50 m -${radius},0 a ${radius},${radius} 0 1,1 ${radius * 2},0 a ${radius},${radius} 0 1,1 -${radius * 2},0`}
        />
      </defs>
      <text
        className={cn("font-sans font-semibold", ink === "rest" ? "fill-[var(--ct-ink)]" : "fill-[var(--ct-ink-hover)]")}
        style={{ fontSize, letterSpacing: `${tracking}em`, fillOpacity: dim ? 0.6 : undefined }}
      >
        <textPath href={`#${id}`} startOffset="0" textLength={repeat === undefined ? circumference : undefined} lengthAdjust="spacing">
          {unit.repeat(count)}
        </textPath>
      </text>
    </svg>
  );
}

type TurnProps = Omit<RingProps, "ink" | "className"> & { flood: boolean };

// A ring, plus (when the badge floods on hover) its twin in the contrasting
// ink that blurs in as this one blurs out.
function Turn({ flood, ...ring }: TurnProps) {
  return flood ? (
    <>
      <Ring {...ring} ink="rest" className={LEAVE} />
      <Ring {...ring} ink="flood" className={ARRIVE} />
    </>
  ) : (
    <Ring {...ring} ink="rest" />
  );
}

export const CircularText = React.forwardRef<HTMLDivElement, CircularTextProps>(
  (
    {
      text,
      separator = " · ",
      repeat,
      variant = "plain",
      innerText,
      size = 128,
      speed = 22,
      direction = "clockwise",
      fontSize = 9.5,
      tracking = 0.18,
      color,
      radius = 38,
      innerRing = false,
      hover = "none",
      reveal = true,
      delay = 0,
      className,
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const [shown, setShown] = useState(!reveal);
    useEffect(() => {
      if (!reveal) return;
      const raf = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(raf);
    }, [reveal]);

    const ink = color ?? INK[variant];
    const fills = hover === "fill";
    // The disc takes the theme colour, or its opposite on a `solid` badge.
    const flood = variant === "solid" ? "var(--primary-foreground)" : "var(--primary)";
    const floodInk = variant === "solid" ? "var(--primary)" : "var(--primary-foreground)";
    const reversed = direction === "counterclockwise";
    const lift = cn(
      "transition-[opacity,transform,filter] duration-500 motion-reduce:transition-none",
      SOFT_SETTLE,
    );

    return (
      <div
        ref={ref}
        className={cn("group/ct relative grid place-items-center rounded-full", lift, className)}
        style={
          {
            width: size,
            height: size,
            "--ct-ink": ink,
            "--ct-ink-hover": floodInk,
            "--ct-fill": flood,
            ...(reveal && enter(shown, delay, "ring")),
            ...style,
          } as React.CSSProperties
        }
        {...props}
      >
        {variant === "aura" && (
          <span
            aria-hidden
            className="absolute -inset-2 rounded-full bg-[conic-gradient(from_0deg,var(--primary),transparent_35%,color-mix(in_oklab,var(--primary)_45%,white)_65%,var(--primary))] opacity-45 blur-xl transition-opacity duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] animate-[spin_9s_linear_infinite] group-hover/ct:opacity-80 motion-reduce:animate-none motion-reduce:transition-none"
          />
        )}
        {variant !== "plain" && (
          <span
            aria-hidden
            className={cn(
              "absolute inset-0 rounded-full transition-[background-color,box-shadow] duration-700 motion-reduce:transition-none",
              SOFT_SETTLE,
              SURFACES[variant],
            )}
          />
        )}
        {fills && <span aria-hidden className={cn(FILL, SOFT_SETTLE)} />}
        <Turn
          flood={fills}
          text={text}
          separator={separator}
          repeat={repeat}
          radius={radius}
          fontSize={fontSize}
          tracking={tracking}
          speed={speed}
          reverse={reversed}
        />
        {innerText && (
          <Turn
            flood={fills}
            text={innerText}
            separator={separator}
            radius={radius * 0.6}
            fontSize={fontSize * 0.62}
            tracking={tracking}
            speed={speed}
            reverse={!reversed}
            dim
          />
        )}
        {innerRing && (
          <span
            className="absolute rounded-full border border-foreground/15"
            style={{ inset: `${49 - radius}%` }}
            aria-hidden
          />
        )}
        {children && (
          <span
            className={cn("relative grid place-items-center", lift)}
            style={reveal ? enter(shown, delay + 140, "centre") : undefined}
          >
            {children}
          </span>
        )}
        <span className="sr-only">{text}</span>
      </div>
    );
  },
);
CircularText.displayName = "CircularText";

export default CircularText;
