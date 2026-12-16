"use client";

import { forwardRef, useEffect, useRef, type HTMLAttributes, type RefObject } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animate";

export const TRAY_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
export const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
export const RAISED_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_24px_-10px_rgba(0,0,0,0.28)]";

export type Point = { x: number; y: number };
export type LayerProps = { root: RefObject<HTMLDivElement | null> };

/** Pointer position inside `root`, ignoring touch. Null for touch input. */
function pointIn(root: HTMLElement, e: PointerEvent): Point | null {
  if (e.pointerType === "touch") return null;
  const rect = root.getBoundingClientRect();
  // The docs preview is CSS-scaled; divide by the scale so positions match.
  const k = rect.width / root.offsetWidth || 1;
  return { x: (e.clientX - rect.left) / k, y: (e.clientY - rect.top) / k };
}

/**
 * Listens on `root` for the pointer. `native` is true while the pointer is over
 * something that sets its own cursor (a link, a field), so a custom cursor can
 * step aside and let the system one show.
 */
export function watchPointer(
  root: HTMLElement,
  onMove: (pt: Point, target: Element, native: boolean) => void,
  onLeave: () => void,
  onPress?: (down: boolean) => void,
) {
  const move = (e: PointerEvent) => {
    const pt = pointIn(root, e);
    const target = e.target instanceof Element ? e.target : root;
    if (pt) onMove(pt, target, getComputedStyle(target).cursor !== "none");
  };
  const down = () => onPress?.(true);
  const up = () => onPress?.(false);
  root.addEventListener("pointermove", move);
  root.addEventListener("pointerleave", onLeave);
  root.addEventListener("pointerdown", down);
  root.addEventListener("pointerup", up);
  return () => {
    root.removeEventListener("pointermove", move);
    root.removeEventListener("pointerleave", onLeave);
    root.removeEventListener("pointerdown", down);
    root.removeEventListener("pointerup", up);
  };
}

/** A soft pointer arrow. The tip sits on the layer's origin. */
export function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="-4 -4 86 100"
      width="22"
      height="26"
      aria-hidden
      className={cn("block drop-shadow-[0_2px_4px_rgba(0,0,0,0.25)]", className)}
      style={{ marginLeft: -1, marginTop: -1 }}
    >
      <path
        d="M0 0L25 92L38 58L78 48Z"
        className="fill-black stroke-white dark:fill-white dark:stroke-neutral-300"
        strokeWidth="3"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The pointer arrow that replaces the system cursor in the trail effects. */
export function ArrowLayer({ root }: LayerProps) {
  const arrow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const a = arrow.current;
    if (!host || !a || prefersReducedMotion()) return;
    host.style.cursor = "none";

    gsap.set(a, { autoAlpha: 0 });
    const stop = watchPointer(
      host,
      (pt, _target, native) => {
        gsap.set(a, { x: pt.x, y: pt.y });
        gsap.to(a, { autoAlpha: native ? 0 : 1, duration: 0.2, overwrite: "auto" });
      },
      () => {
        gsap.to(a, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
      },
    );

    return () => {
      stop();
      gsap.killTweensOf(a);
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div ref={arrow} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 z-40">
      <Arrow />
    </div>
  );
}

export interface CursorStageProps extends HTMLAttributes<HTMLDivElement> {
  /** Lets the content size itself from the stage width (used by the pixel trail). */
  containerQuery?: boolean;
}

/** The rounded frame every cursor effect lives in. Its ref is the region the effect watches. */
export const CursorStage = forwardRef<HTMLDivElement, CursorStageProps>(function CursorStage(
  { containerQuery, className, children, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "relative isolate flex min-h-[420px] w-full items-center justify-center overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:min-h-[520px]",
        containerQuery && "[container-type:inline-size]",
        TRAY_SHADOW,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
});
