"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { prefersReducedMotion } from "@/lib/animate";

// ==========================================
// Shared pieces of the date picker: date math, the blur-in motion and the
// sliding pill that follows the active option. Kept apart from the panel so
// the panel reads as layout only.
// ==========================================

// ---- Design tokens, spelled out in full so Tailwind sees every class ----
export const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
/**
 * The field and its calendar are one tray. The calendar grows out of the field on
 * `grid-template-rows` (0fr to 1fr), so nothing is measured in JavaScript, and
 * blurs in and out as it goes. Shipped inline, so no global CSS is needed.
 */
export const DATE_PICKER_CSS = `
.ui-dp-panel{display:grid;grid-template-rows:0fr;visibility:hidden;opacity:0;filter:blur(8px);transition:grid-template-rows 700ms cubic-bezier(.22,1,.36,1),opacity 200ms ease-in,filter 200ms ease-in,visibility 0s linear 700ms}
.ui-dp-panel[data-state="open"]{grid-template-rows:1fr;visibility:visible;opacity:1;filter:none;transition:grid-template-rows 700ms cubic-bezier(.22,1,.36,1),opacity 320ms cubic-bezier(.22,1,.36,1),filter 320ms cubic-bezier(.22,1,.36,1),visibility 0s}
.ui-dp-inner{min-height:0;overflow:hidden}
@media (prefers-reduced-motion:reduce){.ui-dp-panel{transition-duration:1ms!important;transition-delay:0s!important}}
`;
/** The field's darker well while focused or open. */
export const WELL_ACTIVE = "focus-visible:bg-[#F1F1EF] dark:focus-visible:bg-background/[0.65]";
/** The field's hover shade: a quarter of the way to the focused one. */
export const FIELD_HOVER = "hover:bg-[#F4F4F3] dark:hover:bg-background/[0.575]";
export const TRAY_SHADOW =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
export const PILL_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
export const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
/** The pill that follows the pointer (used with `useHoverPill`). */
export const HOVER_PILL =
  "pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0";

// ---- Dates ----
export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
/** Moves by whole months and keeps the day inside the target month (31 Jan + 1 = 28 Feb). */
export const addMonths = (d: Date, n: number) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
};
export const isSameDay = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
export const isSameMonth = (a: Date, b: Date) =>
  a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
export const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

// ---- Motion ----
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Blurs an element in from `blur(10px)`, offset by `x`/`y`. The animation holds
 * its first frame through `delay` and leaves no inline style behind, so a
 * resting element never keeps a filter layer.
 */
export function enter(
  el: Element,
  { x = 0, y = 14, delay = 0, duration = 420 }: { x?: number; y?: number; delay?: number; duration?: number } = {},
) {
  if (prefersReducedMotion() || typeof el.animate !== "function") return;
  el.animate(
    [
      { opacity: 0, transform: `translate(${x}px, ${y}px)`, filter: "blur(10px)" },
      { opacity: 1, transform: "translate(0, 0)", filter: "blur(0px)" },
    ],
    { duration, delay, easing: EASE, fill: "backwards" },
  );
}

/** Blurs the returned element in whenever `key` changes, but not on mount. */
export function useSwapIn<T extends HTMLElement>(key: unknown, x = 0, y = 8) {
  const ref = useRef<T>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (ref.current) enter(ref.current, { x, y, duration: 360 });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return ref;
}

// ---- Sliding pill for the active option ----
type PillBox = { left: number; top: number; width: number; height: number; glide: boolean };

/**
 * One pill that glides to the active option. Register every option with
 * `register(key)`, render `<ActivePill box={box} />` inside their positioned
 * parent (before the options), and pass the active key. `scope` identifies the
 * set of options on screen (a month, say): when it changes the pill jumps to its
 * new place instead of gliding across unrelated cells.
 */
export function useActivePill(active: string | null, scope: string) {
  const options = useRef<Record<string, HTMLElement | null>>({});
  const lastScope = useRef(scope);
  const [box, setBox] = useState<PillBox | null>(null);

  const measure = useCallback(() => {
    const el = active ? options.current[active] : null;
    const glide = lastScope.current === scope;
    lastScope.current = scope;
    if (!el) {
      setBox(null);
      return;
    }
    const next = {
      left: el.offsetLeft,
      top: el.offsetTop,
      width: el.offsetWidth,
      height: el.offsetHeight,
      glide,
    };
    setBox((prev) =>
      prev &&
      prev.left === next.left &&
      prev.top === next.top &&
      prev.width === next.width &&
      prev.height === next.height
        ? prev
        : next,
    );
  }, [active, scope]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  // Re-measure when the container is resized (a narrower screen, an unfolding popover).
  useEffect(() => {
    const parent = active ? options.current[active]?.offsetParent : null;
    if (!parent || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(parent);
    return () => observer.disconnect();
  }, [active, measure]);

  const register = useCallback(
    (key: string) => (el: HTMLElement | null) => {
      options.current[key] = el;
    },
    [],
  );
  return { register, box };
}

export function ActivePill({ box, className }: { box: PillBox | null; className: string }) {
  if (!box) return null;
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute rounded-full motion-reduce:transition-none ${
        box.glide
          ? `transition-[left,top,width,height] duration-500 ${SOFT}`
          : ""
      } ${className}`}
      style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
    />
  );
}
