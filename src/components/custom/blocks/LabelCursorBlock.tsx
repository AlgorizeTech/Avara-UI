"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useBlurReveal } from "@/lib/animate";
import {
  Arrow,
  CursorStage,
  watchPointer,
  RAISED_SHADOW,
  SURFACE_SHADOW,
  type LayerProps,
  type Point,
} from "@/components/custom/ui/cursor-stage";


export type LabelCursorProps = React.HTMLAttributes<HTMLDivElement>;

function LabelLayer({ root }: LayerProps) {
  const layer = useRef<HTMLDivElement>(null);
  const arrow = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const el = layer.current;
    const a = arrow.current;
    const p = pill.current;
    if (!host || !el || !a || !p || prefersReducedMotion()) return;
    host.style.cursor = "none";

    let mode: "" | "arrow" | "pill" = "";
    const ctx = gsap.context(() => {
      gsap.set(el, { autoAlpha: 0 });
      gsap.set(a, { transformOrigin: "0% 0%" });
      gsap.set(p, { autoAlpha: 0, scale: 0.6, filter: "blur(8px)", transformOrigin: "0% 0%" });
      const x = gsap.quickTo(el, "x", { duration: 0.32, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.32, ease: "power3.out" });

      const show = (next: typeof mode, at?: Point) => {
        if (next === mode) return;
        if (!mode && next && at) gsap.set(el, { x: at.x, y: at.y });
        mode = next;
        gsap.to(el, { autoAlpha: next ? 1 : 0, duration: 0.25, overwrite: "auto" });
        gsap.to(a, {
          autoAlpha: next === "arrow" ? 1 : 0,
          scale: next === "arrow" ? 1 : 0.6,
          filter: next === "arrow" ? "blur(0px)" : "blur(6px)",
          duration: 0.35,
          ease: "power3.out",
        });
        gsap.to(p, {
          autoAlpha: next === "pill" ? 1 : 0,
          scale: next === "pill" ? 1 : 0.6,
          filter: next === "pill" ? "blur(0px)" : "blur(8px)",
          duration: 0.4,
          ease: "power3.out",
        });
      };

      const stop = watchPointer(
        host,
        (pt, target, native) => {
          if (native) return show("");
          const t = target.closest<HTMLElement>("[data-cursor-label]");
          if (t) {
            const text = t.dataset.cursorLabel ?? "";
            if (p.textContent !== text) p.textContent = text;
          }
          show(t ? "pill" : "arrow", pt);
          x(pt.x);
          y(pt.y);
        },
        () => show(""),
        (down) => gsap.to(mode === "pill" ? p : a, { scale: down ? 0.9 : 1, duration: 0.2, ease: "power3.out" }),
      );
      return stop;
    }, host);

    return () => {
      ctx.revert();
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div ref={layer} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 z-30">
      <div ref={arrow}>
        <Arrow />
      </div>
      <div
        ref={pill}
        className={cn(
          "invisible absolute left-3 top-3 w-max whitespace-nowrap rounded-full bg-foreground px-3.5 py-1.5 text-xs font-medium text-background",
          RAISED_SHADOW,
        )}
      />
    </div>
  );
}

const LABELLED = [
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg", label: "View project" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg", label: "Play reel" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790146210/photo-1472214103451-9374bd1c798e-1790146212205.jpg", label: "Read story" },
];

function DefaultContent() {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);

  return (
    <div ref={ref} data-reveal-root className="relative z-10 grid w-full max-w-6xl grid-cols-3 gap-4 p-6">
      {LABELLED.map((item) => (
        <div
          key={item.label}
          data-reveal
          data-cursor-label={item.label}
          className={cn("h-56 overflow-hidden rounded-[1.25rem]", SURFACE_SHADOW)}
        >
          <img src={item.src} alt="" draggable={false} className="size-full object-cover" />
        </div>
      ))}
    </div>
  );
}

/**
 * A soft pointer that opens into a pill naming the `data-cursor-label` element under it. Soft and blurred in and out, mouse and pen only (touch does nothing
 * here), with plain fades or the system cursor under reduced motion.
 */
export function LabelCursor({
  children,
  className,
  ...props
}: LabelCursorProps) {
  const root = useRef<HTMLDivElement>(null);

  return (
    <CursorStage ref={root} className={className} {...props}>
      {children ?? <DefaultContent />}
      <LabelLayer root={root} />
    </CursorStage>
  );
}

export default LabelCursor;
