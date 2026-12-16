"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";


/**
 * An image source.
 *
 * A plain URL string in any React app. Next.js users importing a static asset
 * get a `StaticImageData` object instead, which `next/image` accepts — hence the
 * structural second branch rather than a `next/image` type import, which would
 * make this file Next-only.
 */
export type StaticImageLike = { src: string; height?: number; width?: number; blurDataURL?: string };
export type ImgSrc = string | StaticImageLike;

export const srcOf = (img: ImgSrc) => (typeof img === "string" ? img : img.src);

// ==========================================
// DESIGN — surfaces are lit by shadow and tone, never outlined
// ==========================================
export const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
export const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
export const TRAY_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
export const RAISED_SHADOW = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
/** The near-invisible ring that keeps a white tray's edge crisp. */
export const TRAY = `bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 ${TRAY_SHADOW}`;
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
/** A round control: a soft surface that steps lighter on hover and presses in. */
export const ROUND_BUTTON = `grid shrink-0 cursor-pointer place-items-center rounded-full bg-card/90 text-foreground backdrop-blur-sm ${SURFACE_SHADOW} transition-[background-color,box-shadow,scale] duration-500 ${SOFT} hover:bg-card active:scale-[0.98] active:duration-200 motion-reduce:transition-none ${FOCUS}`;

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

type Box = { left: number; top: number; width: number; height: number };

/**
 * Where the active item of a row of buttons sits, so one pill can slide to it.
 * Re-measured when the active item or the item count changes, and on resize.
 */
export function useActiveBox(count: number, active: number) {
  const refs = useRef<(HTMLElement | null)[]>([]);
  const [box, setBox] = useState<Box | null>(null);

  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[active];
      if (el) {
        setBox({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight });
      }
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active, count]);

  return { refs, box };
}

export const PILL_SLIDE = `pointer-events-none absolute transition-[left,top,width,height] duration-700 ${SOFT} motion-reduce:transition-none`;

export type DotRailProps = {
  count: number;
  active: number;
  onSelect: (index: number) => void;
  className?: string;
  dotClassName?: string;
  activeDotClassName?: string;
};

/** Pagination dots with one indicator that slides to the active dot. */
export function DotRail({
  count,
  active,
  onSelect,
  className,
  dotClassName = "size-2 rounded-full bg-foreground/25 transition-colors duration-500 hover:bg-foreground/45",
  activeDotClassName = "rounded-full bg-primary",
}: DotRailProps) {
  const { refs, box } = useActiveBox(count, active);
  return (
    <div className={cn("relative flex flex-wrap items-center justify-center gap-1.5 rounded-full p-2", className)}>
      {box && (
        <span
          aria-hidden
          className={cn(PILL_SLIDE, activeDotClassName)}
          style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
        />
      )}
      {Array.from({ length: count }, (_, i) => (
        <button
          key={i}
          type="button"
          ref={(node) => {
            refs.current[i] = node;
          }}
          onClick={() => onSelect(i)}
          aria-label={`Go to slide ${i + 1}`}
          aria-current={i === active}
          className={cn("relative z-10 cursor-pointer", FOCUS, dotClassName)}
        />
      ))}
    </div>
  );
}

/** The cross-fading image layers behind a hero or thumbnail carousel. */
export function Backdrop({ srcs, active }: { srcs: string[]; active: number }) {
  return (
    <>
      {srcs.map((src, i) => (
        <div
          key={`${src}_${i}`}
          aria-hidden
          className={cn(
            "absolute inset-0 bg-cover bg-center transition-[opacity,filter] duration-700",
            SOFT,
            "motion-reduce:transition-none",
            i === active ? "opacity-100 [filter:none]" : "opacity-0 [filter:blur(10px)]",
          )}
          style={{ backgroundImage: `url("${src}")` }}
        />
      ))}
      <div aria-hidden className="absolute inset-0 bg-black/50" />
    </>
  );
}

