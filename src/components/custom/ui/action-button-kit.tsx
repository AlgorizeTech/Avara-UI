"use client";

import * as React from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { bezierEase } from "@/components/custom/blocks/gsap-motion";
import { springEase } from "@/components/custom/blocks/motion-curves";
import { EASE_OUT_FAST, EASE_OUT, TRAVEL, CREEP_EASE } from "@/components/custom/ui/action-button-base";

export const cssCurve = (c: readonly number[]) => `cubic-bezier(${c.join(", ")})`;
export const CSS_OUT = cssCurve(EASE_OUT);
export const CSS_TRAVEL = cssCurve(TRAVEL);
export const CSS_STANDARD = "cubic-bezier(0.4, 0, 0.2, 1)";

/** The same curves as GSAP eases, so CSS and GSAP motion match. */
export const gEase = {
  outFast: bezierEase(EASE_OUT_FAST),
  out: bezierEase(EASE_OUT),
  creep: bezierEase(CREEP_EASE),
  circIn: bezierEase([0.55, 0, 1, 0.45]),
  drop: bezierEase([0.5, 0, 0.75, 0]),
};

export const SPRING_POP = springEase({ stiffness: 420, damping: 24 });
export const SPRING_TWIRL = springEase({ stiffness: 380, damping: 18 });
export const SPRING_RETURN = springEase({ stiffness: 520, damping: 42 });

export const POP_FROM = { scale: 0.4, rotation: -30 } as const;
export const TWIRL_FROM = { scale: 0.7, rotation: -72 } as const;

/* -------------------------------------------------------------------------- */
/* Motion helpers                                                             */
/* -------------------------------------------------------------------------- */

export function usePrefersReducedMotion() {
  const [reduce, setReduce] = React.useState(false);
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduce;
}

export type TransitionPart = readonly [
  property: string,
  ms: number,
  ease?: string,
  delayMs?: number,
];

/** CSS transition longhands from a list of `[property, ms, ease, delay]`. */
export function transition(...parts: TransitionPart[]): React.CSSProperties {
  return {
    transitionProperty: parts.map((p) => p[0]).join(", "),
    transitionDuration: parts.map((p) => `${p[1]}ms`).join(", "),
    transitionTimingFunction: parts.map((p) => p[2] ?? CSS_OUT).join(", "),
    transitionDelay: parts.map((p) => `${p[3] ?? 0}ms`).join(", "),
  };
}

/** A short left-right shake — the "that failed" cue. */
export function shake(el: Element | null, amplitude: number, duration: number) {
  if (!el) return;
  gsap.killTweensOf(el, "x");
  gsap.to(el, {
    keyframes: [
      { x: -amplitude },
      { x: amplitude },
      { x: -amplitude * 0.75 },
      { x: amplitude * 0.75 },
      { x: 0 },
    ],
    ease: "none",
    easeEach: "power1.out",
    duration,
  });
}

/** Tween `target` and resolve when it lands. Replaces any tween already on it. */
export function tweenTo(target: object, vars: gsap.TweenVars): Promise<void> {
  return new Promise((resolve) => {
    gsap.to(target, { ...vars, overwrite: true, onComplete: () => resolve() });
  });
}

/** True once the element has scrolled into view (and stays true). */
export function useInViewOnce(
  ref: React.RefObject<Element | null>,
  rootMargin: string,
) {
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          observer.disconnect();
        }
      },
      { rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, rootMargin, seen]);
  return seen;
}

/**
 * Slides an element from where it was to where it is now when its layout
 * position changes (FLIP). Used where a label swap changes the width of a
 * centred group.
 */
export function useGlide<T extends HTMLElement>(key: unknown, reduce: boolean) {
  const ref = React.useRef<T>(null);
  const before = React.useRef<number | null>(null);
  React.useLayoutEffect(() => {
    const el = ref.current;
    const parent = el?.parentElement;
    if (!el || !parent) return;
    const shift = Number(gsap.getProperty(el, "x")) || 0;
    gsap.killTweensOf(el, "x");
    gsap.set(el, { x: 0 });
    const left =
      el.getBoundingClientRect().left - parent.getBoundingClientRect().left;
    const previous = before.current;
    before.current = left;
    if (previous === null || reduce) return;
    const delta = previous + shift - left;
    if (Math.abs(delta) < 0.5) return;
    gsap.fromTo(el, { x: delta }, { x: 0, duration: 0.32, ease: gEase.out });
  }, [key, reduce]);
  return ref;
}


/* -------------------------------------------------------------------------- */
/* Presence — one slot whose content swaps with an exit and an enter          */
/* -------------------------------------------------------------------------- */

export type PresenceMotion = {
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  out: gsap.TweenVars;
};

export type PresenceProps = PresenceMotion & {
  /** Identity of what shows. A new id swaps the content; `null` shows nothing. */
  id: string | number | null;
  as?: "span" | "div" | "p";
  className?: string;
  /** Takes the leaving layer out of flow so the arriving one sizes the box. */
  popLayout?: boolean;
  children?: React.ReactNode;
};

export type Leaving = {
  uid: number;
  node: React.ReactNode;
  className?: string;
};

export function EnterLayer({
  as,
  enter,
  from,
  to,
  className,
  children,
}: {
  as: NonNullable<PresenceProps["as"]>;
  enter: boolean;
  from: gsap.TweenVars;
  to: gsap.TweenVars;
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLElement>(null);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!enter || !el) return;
    const tween = gsap.fromTo(el, from, to);
    return () => {
      tween.kill();
    };
    // Runs once, when the layer arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const Tag = as as React.ElementType;
  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export function ExitLayer({
  as,
  popLayout,
  out,
  className,
  onDone,
  children,
}: {
  as: NonNullable<PresenceProps["as"]>;
  popLayout?: boolean;
  out: gsap.TweenVars;
  className?: string;
  onDone: () => void;
  children?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLElement>(null);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tween = gsap.to(el, { ...out, onComplete: onDone });
    return () => {
      tween.kill();
    };
    // Runs once, when the layer starts leaving.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      aria-hidden
      className={cn(className, popLayout && "absolute")}
      style={{ pointerEvents: "none" }}
    >
      {children}
    </Tag>
  );
}

export function Presence({
  id,
  as = "span",
  className,
  popLayout,
  from,
  to,
  out,
  children,
}: PresenceProps) {
  const [leaving, setLeaving] = React.useState<Leaving[]>([]);
  const last = React.useRef({ id, node: children, className });
  const live = React.useRef(false);
  const counter = React.useRef(0);

  React.useLayoutEffect(() => {
    const previous = last.current;
    if (previous.id !== null && previous.id !== id) {
      const entry: Leaving = {
        uid: ++counter.current,
        node: previous.node,
        className: previous.className,
      };
      setLeaving((list) => [...list, entry]);
    }
    last.current = { id, node: children, className };
    live.current = true;
  }, [id, children, className]);

  return (
    <>
      {leaving.map((layer) => (
        <ExitLayer
          key={`leaving-${layer.uid}`}
          as={as}
          popLayout={popLayout}
          out={out}
          className={layer.className}
          onDone={() =>
            setLeaving((list) => list.filter((l) => l.uid !== layer.uid))
          }
        >
          {layer.node}
        </ExitLayer>
      ))}
      {id !== null && (
        <EnterLayer
          key={`id-${id}`}
          as={as}
          enter={live.current}
          from={from}
          to={to}
          className={className}
        >
          {children}
        </EnterLayer>
      )}
    </>
  );
}

/** Fades and slides content a few pixels — the default label swap. */
export const slideSwap = (reduce: boolean): PresenceMotion => ({
  from: { opacity: 0, y: reduce ? 0 : 4 },
  to: {
    opacity: 1,
    y: 0,
    duration: 0.24,
    ease: gEase.out,
    clearProps: "transform",
  },
  out: { opacity: 0, y: reduce ? 0 : -4, duration: 0.14, ease: gEase.out },
});

/** The slide swap with a touch of blur. */
export const blurSwap = (reduce: boolean): PresenceMotion => ({
  from: reduce
    ? { opacity: 0 }
    : { opacity: 0, filter: "blur(2px)", y: 4 },
  to: {
    opacity: 1,
    ...(reduce ? {} : { filter: "blur(0px)", y: 0 }),
    duration: 0.18,
    ease: gEase.outFast,
    clearProps: "filter,transform",
  },
  out: {
    opacity: 0,
    ...(reduce ? {} : { filter: "blur(2px)", y: -4 }),
    duration: 0.12,
    ease: gEase.outFast,
  },
});

export function SlideSlot({
  id,
  reduce,
  className,
  children,
}: {
  id: string | number | null;
  reduce: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <Presence
      id={id}
      className={cn("col-start-1 row-start-1", className)}
      {...slideSwap(reduce)}
    >
      {children}
    </Presence>
  );
}

/** Springs an element in from a small, rotated pose. */
export function PopIn({
  active = true,
  skip = false,
  reduce,
  delay = 0,
  from,
  spring = SPRING_POP,
  className,
  children,
}: {
  active?: boolean;
  skip?: boolean;
  reduce: boolean;
  delay?: number;
  from: { scale: number; rotation: number };
  spring?: { duration: number; ease: (progress: number) => number };
  className?: string;
  children?: React.ReactNode;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!active) {
      gsap.set(el, from);
      return;
    }
    if (skip || reduce) {
      gsap.set(el, { scale: 1, rotation: 0 });
      return;
    }
    const tween = gsap.fromTo(el, from, {
      scale: 1,
      rotation: 0,
      duration: spring.duration,
      ease: spring.ease,
      delay,
    });
    return () => {
      tween.kill();
    };
  }, [active, skip, reduce, delay, from, spring]);
  return (
    <span ref={ref} className={className}>
      {children}
    </span>
  );
}

export const paymentSlotClass =
  "invisible col-start-1 row-start-1 flex items-center justify-center gap-2 whitespace-nowrap";

export const swapSlotClass = "flex items-center justify-center gap-2 whitespace-nowrap";
