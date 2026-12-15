"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useBlurReveal } from "@/lib/animate";
import {
  CursorStage,
  watchPointer,
  SURFACE_SHADOW,
  type LayerProps,
  type Point,
} from "@/components/custom/ui/cursor-stage";


export type GlowTrailCursorProps = React.HTMLAttributes<HTMLDivElement>;

/** Frame-rate independent ease factor: `base` per 60 fps frame. */
const ease = (base: number) => 1 - Math.pow(1 - base, gsap.ticker.deltaRatio(60));

const COMET = Array.from({ length: 14 }, (_, i) => i);

function GlowTrailLayer({ root }: LayerProps) {
  const wrap = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const host = root.current;
    const w = wrap.current;
    const nodes = dots.current.filter((n): n is HTMLSpanElement => !!n);
    if (!host || !w || !nodes.length || prefersReducedMotion()) return;
    host.style.cursor = "none";

    const goal: Point = { x: 0, y: 0 };
    const chain = nodes.map(() => ({ x: 0, y: 0 }));
    let seen = false;
    let running = false;

    const tick = () => {
      chain.forEach((p, i) => {
        const from = i === 0 ? goal : chain[i - 1];
        const k = ease(i === 0 ? 0.5 : 0.42);
        p.x += (from.x - p.x) * k;
        p.y += (from.y - p.y) * k;
        nodes[i].style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -50%)`;
      });
    };
    const wake = () => {
      if (running) return;
      running = true;
      gsap.ticker.add(tick);
    };
    const sleep = () => {
      running = false;
      gsap.ticker.remove(tick);
    };

    gsap.set(w, { autoAlpha: 0 });
    const hide = () => {
      seen = false;
      gsap.to(w, { autoAlpha: 0, duration: 0.4, overwrite: "auto", onComplete: sleep });
    };
    const stop = watchPointer(
      host,
      (pt, _target, native) => {
        if (native) return hide();
        goal.x = pt.x;
        goal.y = pt.y;
        if (!seen) {
          chain.forEach((p) => {
            p.x = pt.x;
            p.y = pt.y;
          });
          seen = true;
          wake();
          gsap.to(w, { autoAlpha: 1, duration: 0.3, overwrite: "auto" });
        }
      },
      hide,
    );

    return () => {
      stop();
      sleep();
      gsap.killTweensOf(w);
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <div ref={wrap} aria-hidden className="pointer-events-none invisible absolute inset-0 z-30">
      {COMET.map((i) => {
        const t = i / (COMET.length - 1);
        const size = 22 - t * 16;
        return (
          <span
            key={i}
            ref={(n) => {
              dots.current[i] = n;
            }}
            className="absolute left-0 top-0 rounded-full bg-primary"
            style={{
              width: size,
              height: size,
              opacity: 0.95 - t * 0.8,
              filter: `blur(${(t * 2.5).toFixed(2)}px)`,
              zIndex: COMET.length - i,
            }}
          />
        );
      })}
    </div>
  );
}

const COPY = {
  chip: "Glow trail",
  title: "Leave a comet behind",
  note: "Soft dots chase the pointer, each one a beat behind the last, and fade to nothing.",
};

function DefaultContent() {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);

  return (
    <div ref={ref} data-reveal-root className="pointer-events-none relative z-10 mx-auto max-w-md px-6 text-center">
      <span
        data-reveal
        className={cn("inline-flex rounded-full bg-background px-3 py-1 text-xs font-medium text-muted-foreground", SURFACE_SHADOW)}
      >
        {COPY.chip}
      </span>
      <h3 data-reveal className="mt-5 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {COPY.title}
      </h3>
      <p data-reveal className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {COPY.note}
      </p>
    </div>
  );
}

/**
 * A tapering comet of soft dots, each following the one before it. Soft and blurred in and out, mouse and pen only (touch does nothing
 * here), with plain fades or the system cursor under reduced motion.
 */
export function GlowTrailCursor({
  children,
  className,
  ...props
}: GlowTrailCursorProps) {
  const root = useRef<HTMLDivElement>(null);

  return (
    <CursorStage ref={root} className={className} {...props}>
      {children ?? <DefaultContent />}
      <GlowTrailLayer root={root} />
    </CursorStage>
  );
}

export default GlowTrailCursor;
