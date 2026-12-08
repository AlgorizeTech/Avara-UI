"use client";

import { cn } from "@/lib/utils";

/**
 * Liquid poured into a jar, as a button's "done" state.
 *
 * Three things make it read as liquid and not as a sliding box:
 *  1. The level does not travel at one speed. It surges up past full, drops
 *     back as the liquid slops, rises again and settles: a damped bounce.
 *  2. The surface is two waves, one in front and one behind, drifting in
 *     opposite directions at different speeds, so the crest never repeats.
 *  3. The waves are tall while the liquid is moving and flatten as it comes to
 *     rest, the way a real surface calms.
 *
 * The layer is 60% taller than its parent below the edge, so the level can surge past
 * full and still cover it. The parent must be `relative overflow-hidden`. The colour is the text colour
 * of this layer, so pass it as a `text-*` class.
 */
const LIQUID_FILL_CSS = `
.lqf-rise { animation: lqf-rise 1.5s linear backwards; }
@keyframes lqf-rise {
  0%   { translate: 0 calc(62.5% + 16px); animation-timing-function: cubic-bezier(0.25, 0.7, 0.35, 1); }
  42%  { translate: 0 -8.75%;             animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  58%  { translate: 0 13.75%;             animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  72%  { translate: 0 -3.75%;             animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  84%  { translate: 0 5.6%;               animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  93%  { translate: 0 -0.6%;              animation-timing-function: cubic-bezier(0.45, 0, 0.55, 1); }
  100% { translate: 0 0; }
}
.lqf-wave { scale: 1 0; transform-origin: 50% 100%; animation: lqf-calm 1.5s ease-out backwards, lqf-drift 0.75s linear 2 backwards; }
.lqf-wave-back { animation: lqf-calm 1.5s ease-out backwards, lqf-drift-back 1.05s linear 2 backwards; }
@keyframes lqf-drift { to { translate: -50% 0; } }
@keyframes lqf-drift-back { from { translate: -50% 0; } to { translate: 0 0; } }
@keyframes lqf-calm {
  0%   { scale: 1 1.7; }
  42%  { scale: 1 1.4; }
  58%  { scale: 1 1.9; }
  84%  { scale: 1 1; }
  100% { scale: 1 0; }
}
.lqf-draw { stroke-dasharray: 1; animation: lqf-draw 0.4s ease-out 0.45s backwards; }
@keyframes lqf-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) {
  .lqf-rise, .lqf-wave, .lqf-draw { animation: none !important; }
}
`;

const WAVE = "M0 6Q25 0 50 6T100 6T150 6T200 6V12H0Z";

export function LiquidFill({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("lqf-rise pointer-events-none absolute inset-x-0 top-0 -bottom-[60%] text-emerald-600 dark:text-emerald-500", className)}>
      <style>{LIQUID_FILL_CSS}</style>
      <svg
        viewBox="0 0 200 12"
        preserveAspectRatio="none"
        className="lqf-wave lqf-wave-back absolute bottom-[calc(100%-4px)] left-0 h-3 w-[200%] opacity-45"
      >
        <path d={WAVE} fill="currentColor" />
      </svg>
      <svg viewBox="0 0 200 12" preserveAspectRatio="none" className="lqf-wave absolute bottom-full left-0 h-3 w-[200%]">
        <path d={WAVE} fill="currentColor" />
      </svg>
      <span className="absolute inset-0 bg-current" />
    </span>
  );
}

/** A check that draws itself once the liquid is nearly up. */
export function LiquidCheck({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("relative size-5 shrink-0", className)}>
      <path
        d="m5 12.5 4.5 4.5L19 7.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={1}
        className="lqf-draw"
      />
    </svg>
  );
}
