import React from "react";
import { cn } from "@/lib/utils";

/**
 * The entrance every hero shares: content blurs in from 14 px below (or 14 px
 * to the side), one step after another, on the Soft settle curve. The element
 * is fully visible without it; the animation only plays "backwards", so the
 * resting state carries no filter and no stacking context.
 */
export const HERO_REVEAL_CSS = `
@keyframes hero-reveal-up { from { opacity: 0; transform: translate3d(0, 14px, 0); filter: blur(10px); } }
@keyframes hero-reveal-left { from { opacity: 0; transform: translate3d(-14px, 0, 0); filter: blur(10px); } }
@keyframes hero-reveal-right { from { opacity: 0; transform: translate3d(14px, 0, 0); filter: blur(10px); } }
@keyframes hero-reveal-pop { from { opacity: 0; transform: scale(0.5); filter: blur(6px); } }
@keyframes hero-reveal-fade { from { opacity: 0; filter: blur(12px); } }
.hero-reveal {
  animation-duration: 0.7s;
  animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  animation-fill-mode: backwards;
  animation-delay: calc(var(--reveal-step, 0) * 70ms + var(--reveal-base, 0ms));
}
.hero-reveal[data-from="up"] { animation-name: hero-reveal-up; }
.hero-reveal[data-from="left"] { animation-name: hero-reveal-left; }
.hero-reveal[data-from="right"] { animation-name: hero-reveal-right; }
.hero-reveal[data-from="pop"] { animation-name: hero-reveal-pop; }
.hero-reveal[data-from="fade"] { animation-name: hero-reveal-fade; animation-duration: 1.1s; }
@media (prefers-reduced-motion: reduce) { .hero-reveal { animation: none; } }
`;

/** Render once inside every hero that uses `Reveal`. */
export function HeroRevealStyles() {
  return <style>{HERO_REVEAL_CSS}</style>;
}

export interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  /** The element to render. */
  as?: React.ElementType;
  /** Position in the sequence; each step arrives 70 ms after the one before. */
  step?: number;
  /** Where the content arrives from. */
  from?: "up" | "left" | "right" | "pop" | "fade";
}

/** One part of a hero's entrance sequence. */
export function Reveal({
  as: Tag = "div",
  step = 0,
  from = "up",
  className,
  style,
  ...props
}: RevealProps) {
  return (
    <Tag
      data-from={from}
      className={cn("hero-reveal", className)}
      style={{ "--reveal-step": step, ...style } as React.CSSProperties}
      {...props}
    />
  );
}
