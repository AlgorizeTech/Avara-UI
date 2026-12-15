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


export type DiscCursorProps = React.HTMLAttributes<HTMLDivElement>;

/** The follow spring: slightly underdamped, so the dot settles with a soft overshoot. */
const SPRING = { stiffness: 250, damping: 25 };
const GROW = 6;

function DiscLayer({ root }: LayerProps) {
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const c = dot.current;
    if (!host || !c || prefersReducedMotion()) return;
    host.style.cursor = "none";

    let seen = false;
    let big = false;
    const goal = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    const vel = { x: 0, y: 0 };
    const ctx = gsap.context(() => {
      gsap.set(c, { autoAlpha: 0, xPercent: -50, yPercent: -50 });
      const setX = gsap.quickSetter(c, "x", "px");
      const setY = gsap.quickSetter(c, "y", "px");

      const tick = () => {
        const dt = Math.min(gsap.ticker.deltaRatio(60) / 60, 0.032);
        for (const axis of ["x", "y"] as const) {
          vel[axis] += (SPRING.stiffness * (goal[axis] - pos[axis]) - SPRING.damping * vel[axis]) * dt;
          pos[axis] += vel[axis] * dt;
        }
        setX(pos.x);
        setY(pos.y);
      };
      gsap.ticker.add(tick);

      const grow = (on: boolean) => {
        if (on === big) return;
        big = on;
        gsap.to(c, { scale: on ? GROW : 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      };

      const stop = watchPointer(
        host,
        (pt, target, native) => {
          if (native) {
            gsap.to(c, { autoAlpha: 0, duration: 0.2, overwrite: "auto" });
            seen = false;
            return;
          }
          goal.x = pt.x;
          goal.y = pt.y;
          if (!seen) {
            pos.x = pt.x;
            pos.y = pt.y;
            vel.x = vel.y = 0;
            gsap.to(c, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
            seen = true;
          }
          grow(!!target.closest("[data-cursor-grow]"));
        },
        () => {
          gsap.to(c, { autoAlpha: 0, duration: 0.3, overwrite: "auto" });
          seen = false;
          grow(false);
        },
      );
      return () => {
        stop();
        gsap.ticker.remove(tick);
      };
    }, host);

    return () => {
      ctx.revert();
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div
      ref={dot}
      aria-hidden
      className="pointer-events-none invisible absolute left-0 top-0 z-30 size-5 rounded-full bg-white mix-blend-difference"
    />
  );
}

function DefaultContent() {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);

  return (
    <div ref={ref} data-reveal-root className="relative z-10 mx-auto max-w-4xl px-6 py-12 text-center">
      <h3
        data-reveal
        data-cursor-grow
        className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl"
      >
        Design the future with thoughtful interfaces and delightful experiences using Avara UI.

      </h3>
    </div>
  );
}

/**
 * A spring-follow dot that inverts what is under it and scales up over the `data-cursor-grow` element. Soft and blurred in and out, mouse and pen only (touch does nothing
 * here), with plain fades or the system cursor under reduced motion.
 */
export function DiscCursor({
  children,
  className,
  ...props
}: DiscCursorProps) {
  const root = useRef<HTMLDivElement>(null);

  return (
    <CursorStage ref={root} className={className} {...props}>
      {children ?? <DefaultContent />}
      <DiscLayer root={root} />
    </CursorStage>
  );
}

export default DiscCursor;
