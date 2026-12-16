"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import gsap from "gsap";
import { prefersReducedMotion, useBlurReveal } from "@/lib/animate";
import {
  CursorStage,
  watchPointer,
  type LayerProps,
} from "@/components/custom/ui/cursor-stage";


export type MagneticCursorProps = React.HTMLAttributes<HTMLDivElement>;

const IDLE = 16;
const PULL = 0.3;

function MagnetLayer({ root }: LayerProps) {
  const ring = useRef<HTMLDivElement>(null);
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const host = root.current;
    const r = ring.current;
    const f = fill.current;
    if (!host || !r || !f || prefersReducedMotion()) return;
    host.style.cursor = "none";

    let seen = false;
    let held: HTMLElement | null = null;
    const ctx = gsap.context(() => {
      gsap.set(r, { autoAlpha: 0, xPercent: -50, yPercent: -50, width: IDLE, height: IDLE, borderRadius: IDLE });
      const x = gsap.quickTo(r, "x", { duration: 0.4, ease: "power3.out" });
      const y = gsap.quickTo(r, "y", { duration: 0.4, ease: "power3.out" });

      const release = () => {
        if (!held) return;
        gsap.to(held, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
        held = null;
        gsap.to(r, { width: IDLE, height: IDLE, borderRadius: IDLE, duration: 0.5, ease: "power3.out", overwrite: "auto" });
        gsap.to(f, { opacity: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
      };

      const hide = () => {
        seen = false;
        release();
        gsap.to(r, { autoAlpha: 0, duration: 0.3, overwrite: "auto" });
      };

      const stop = watchPointer(
        host,
        (pt, target, native) => {
          if (native) return hide();
          if (!seen) {
            gsap.set(r, { x: pt.x, y: pt.y });
            gsap.to(r, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
            seen = true;
          }
          const m = target.closest<HTMLElement>("[data-cursor-magnet]");
          if (m) {
            const hr = host.getBoundingClientRect();
            const k = hr.width / host.offsetWidth || 1;
            const box = m.getBoundingClientRect();
            const nudge = { x: Number(gsap.getProperty(m, "x")) || 0, y: Number(gsap.getProperty(m, "y")) || 0 };
            // Centre and size at rest, in the region's own (unscaled) pixels.
            const cx = (box.left + box.width / 2 - hr.left) / k - nudge.x;
            const cy = (box.top + box.height / 2 - hr.top) / k - nudge.y;
            if (m !== held) {
              if (held) gsap.to(held, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.45)", overwrite: "auto" });
              held = m;
              const w = box.width / k + 16;
              const h = box.height / k + 12;
              gsap.to(r, { width: w, height: h, borderRadius: Math.min(h / 2, 26), duration: 0.5, ease: "power3.out", overwrite: "auto" });
              gsap.to(f, { opacity: 0.16, duration: 0.4, ease: "power3.out", overwrite: "auto" });
            }
            x(cx);
            y(cy);
            gsap.to(m, { x: (pt.x - cx) * PULL, y: (pt.y - cy) * PULL, duration: 0.5, ease: "power3.out", overwrite: "auto" });
          } else {
            release();
            x(pt.x);
            y(pt.y);
          }
        },
        hide,
        (down) => gsap.to(r, { scale: down ? 0.92 : 1, duration: 0.2, ease: "power3.out" }),
      );
      return stop;
    }, host);

    return () => {
      ctx.revert();
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div ref={ring} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 z-30">
      <span ref={fill} className="absolute inset-0 rounded-[inherit] bg-primary" />
    </div>
  );
}

const MAGNETS = ["Work", "About", "Journal", "Contact"];

function DefaultContent() {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);

  return (
    <div ref={ref} data-reveal-root className="relative z-10 mx-auto max-w-xl px-6 text-center">
      <h3 data-reveal className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Hover a link, it leans in
      </h3>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {MAGNETS.map((item) => (
          <span
            key={item}
            data-reveal
            data-cursor-magnet
            className="inline-flex h-11 items-center rounded-full bg-[#F7F7F6] px-6 text-sm font-medium text-foreground dark:bg-background/50"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * A dot that opens into a frame around the `data-cursor-magnet` element and pulls it toward the pointer. Soft and blurred in and out, mouse and pen only (touch does nothing
 * here), with plain fades or the system cursor under reduced motion.
 */
export function MagneticCursor({
  children,
  className,
  ...props
}: MagneticCursorProps) {
  const root = useRef<HTMLDivElement>(null);

  return (
    <CursorStage ref={root} className={className} {...props}>
      {children ?? <DefaultContent />}
      <MagnetLayer root={root} />
    </CursorStage>
  );
}

export default MagneticCursor;
