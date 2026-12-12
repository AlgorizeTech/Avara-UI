"use client";

import {
  ArrowRightIcon as ArrowRight,
  CheckCircle2Icon as CheckCircle2,
  CheckIcon as Check,
} from "@/components/custom/ui/animated-icons";
import { accentStyle } from "@/lib/accent";
import {
  nearestScrollable,
  scrollWithin,
  useBlurReveal,
  usePrefersReducedMotion,
} from "@/lib/animate";
import { cn } from "@/lib/utils";
import React, {
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";

// ==========================================
// CARD DECK MOTION (CSS transitions)
// ==========================================
/** GSAP's power3.out, sampled into a CSS `linear()` curve. */
const EASE_POWER3_OUT =
  "linear(0, .0963, .1855, .2679, .3439, .4138, .478, .5367, .5904, .6392, .6836, .7237, .7599, .7924, .8215, .8474, .8704, .8907, .9085, .924, .9375, .9491, .959, .9674, .9744, .9802, .985, .9888, .9919, .9943, .9961, .9974, .9984, .9991, .9995, .9998, .9999, 1, 1, 1, 1)";

/** Soft settle: the house curve for hover, colour and size changes. */
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** The one fixed value in the palette: the soft gray card surface. */
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const RAISED_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-24px_rgb(0_0_0/0.28)]";

/**
 * Where a card sits in the deck: stacked behind the active card, at the
 * front, or waiting below (blurred, so it pulls into focus as it arrives).
 * Returned as a style that transitions there from wherever the card is now.
 */
function deckCardStyle(
  idx: number,
  active: number,
  count: number,
  cardOffset: number,
  cardDepthScale: number,
  upcomingY: number,
  instant: boolean,
): React.CSSProperties {
  let y = 0;
  let scale = 1;
  let opacity = 1;
  let blur = 0;
  let zIndex = count + 10;
  let duration = 0.6;

  if (idx < active) {
    // Stacked behind in the deck
    const depth = active - idx;
    y = -depth * cardOffset;
    scale = 1 - depth * cardDepthScale;
    opacity = Math.max(0.2, 1 - depth * 0.25);
    zIndex = idx;
  } else if (idx > active) {
    // Upcoming, hidden below
    y = upcomingY;
    scale = 0.95;
    opacity = 0;
    blur = 6;
    zIndex = idx;
    duration = 0.5;
  }

  const properties = ["transform", "opacity", "filter", "z-index"];
  return {
    transform: `translateY(${y}px) scale(${scale})`,
    opacity,
    filter: blur ? `blur(${blur}px)` : "none",
    zIndex,
    transitionProperty: properties.join(", "),
    transitionDuration: properties
      .map(() => (instant ? "0s" : `${duration}s`))
      .join(", "),
    transitionTimingFunction: properties.map(() => EASE_POWER3_OUT).join(", "),
  };
}

export interface SplitStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  tags?: string[];
  /** Short note beside the title, such as a duration ("2 to 3 weeks"). */
  meta?: string;
  cardContent: React.ReactNode;
  /** Classes for the deck card (background and text). Borders are not needed: the card is lit by shadow. */
  color?: string;
}

export interface SplitStepperProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: SplitStep[];
  stickySide?: "left" | "right";
  cardDepthScale?: number;
  cardOffset?: number;
  /** Accent for the active step (a hex or CSS colour). Defaults to the theme's primary. */
  color?: string;
  onStepChange?: (index: number) => void;
}

export const SplitStepper = React.forwardRef<HTMLDivElement, SplitStepperProps>(
  (
    {
      steps,
      stickySide = "right",
      cardDepthScale = 0.05,
      cardOffset = 16,
      color,
      className,
      style,
      onStepChange,
      ...props
    },
    ref,
  ) => {
    const [activeStep, setActiveStep] = useState(0);
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    useBlurReveal(rootRef);
    const reduceMotion = usePrefersReducedMotion();

    const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
    const activeRef = useRef(0);
    // True while a click is scrolling to its step, so the scroll tracker
    // does not fight the animation on the way.
    const clickScrolling = useRef(false);
    const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const onStepChangeRef = useRef(onStepChange);
    onStepChangeRef.current = onStepChange;

    const setStep = useCallback((index: number) => {
      if (index === activeRef.current) return;
      activeRef.current = index;
      setActiveStep(index);
      onStepChangeRef.current?.(index);
    }, []);

    // Scrolling picks the step: the last card whose top has passed a focal
    // line 40% down the scroller, or the first/last card at either end. It
    // follows the nearest scrolling ancestor, or the page when there is none.
    useEffect(() => {
      const root = rootRef.current;
      if (!root) return;
      const scroller = nearestScrollable(root);
      let raf = 0;

      const update = () => {
        if (clickScrolling.current) return;
        const rows = rowRefs.current;
        const top = scroller ? scroller.getBoundingClientRect().top : 0;
        const height = scroller ? scroller.clientHeight : window.innerHeight;
        const atEnd = scroller
          ? scroller.scrollTop + scroller.clientHeight >=
            scroller.scrollHeight - 2
          : window.scrollY + window.innerHeight >=
            document.documentElement.scrollHeight - 2;
        const atStart = scroller
          ? scroller.scrollTop <= 0
          : window.scrollY <= 0;

        let next = 0;
        if (atEnd && !atStart) {
          next = rows.length - 1;
        } else if (!atStart) {
          const focal = top + height * 0.4;
          rows.forEach((row, i) => {
            if (row && row.getBoundingClientRect().top <= focal) next = i;
          });
        }
        setStep(next);

        // Continuous position (0 to last step) for the progress bar, written
        // straight to the DOM so scrolling never re-renders.
        let progress = 0;
        if (atEnd && !atStart) progress = rows.length - 1;
        else if (!atStart) {
          const focal = top + height * 0.4;
          const here = rows[next];
          const after = rows[next + 1];
          if (here && after) {
            const from = here.getBoundingClientRect().top;
            const span = after.getBoundingClientRect().top - from;
            progress = next + Math.min(1, Math.max(0, (focal - from) / span));
          } else progress = next;
        }
        root.style.setProperty("--split-p", progress.toFixed(3));
      };

      const schedule = () => {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(update);
      };
      const target: HTMLElement | Window = scroller ?? window;
      target.addEventListener("scroll", schedule, { passive: true });
      const observer = new ResizeObserver(schedule);
      observer.observe(root);

      return () => {
        target.removeEventListener("scroll", schedule);
        observer.disconnect();
        cancelAnimationFrame(raf);
      };
    }, [setStep, steps.length]);

    useEffect(
      () => () => {
        if (clickTimer.current) clearTimeout(clickTimer.current);
      },
      [],
    );

    // A click moves the scroller (and only the scroller) to that step.
    const handleStepSelect = (index: number) => {
      const root = rootRef.current;
      const row = rowRefs.current[index];
      if (clickTimer.current) clearTimeout(clickTimer.current);
      clickScrolling.current = true;
      setStep(index);
      if (root && row) scrollWithin(nearestScrollable(root), row, 16);
      clickTimer.current = setTimeout(() => {
        clickScrolling.current = false;
      }, 800);
    };

    return (
      <div
        ref={rootRef}
        data-reveal-root=""
        style={{ ...accentStyle(color), ...style }}
        className={cn(
          "relative grid w-full grid-cols-1 items-start gap-6 md:grid-cols-12 md:gap-10",
          className,
        )}
        {...props}
      >
        {/* STEP LIST: one inset-panel card per step. */}
        <div
          data-reveal=""
          className={cn(
            "relative z-10 flex flex-col gap-4",
            stickySide === "left"
              ? "md:order-2 md:col-span-6 lg:col-span-7"
              : "md:order-1 md:col-span-6 lg:col-span-7",
          )}
        >
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            const isCompleted = activeStep > index;

            return (
              <div
                key={step.id}
                ref={(el) => {
                  rowRefs.current[index] = el;
                }}
                className={cn(
                  "relative rounded-[1.75rem] bg-card p-2 transition-[opacity,box-shadow,translate] duration-700 motion-reduce:transition-none",
                  SOFT,
                  isActive
                    ? cn("-translate-y-0.5 opacity-100", RAISED_SHADOW)
                    : cn("opacity-60 hover:opacity-90", SURFACE_SHADOW),
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-primary/10 via-transparent via-45% to-transparent transition-opacity duration-500 motion-reduce:transition-none",
                    isActive ? "opacity-100" : "opacity-0",
                  )}
                />
                <button
                  type="button"
                  aria-current={isActive ? "step" : undefined}
                  onClick={() => handleStepSelect(index)}
                  className="group flex w-full cursor-pointer items-center gap-4 rounded-2xl px-3 py-3 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-4"
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-[13px] font-semibold transition-colors duration-500 motion-reduce:transition-none",
                      SOFT,
                      isActive
                        ? "bg-primary/15 text-primary"
                        : isCompleted
                          ? "bg-foreground/10 text-foreground"
                          : "bg-background text-muted-foreground",
                    )}
                  >
                    {isCompleted ? (
                      <Check className="size-4" animateOnMount />
                    ) : (
                      step.stepNumber
                    )}
                  </span>

                  <span
                    className={cn(
                      "min-w-0 flex-1 text-base font-medium tracking-[-0.01em] transition-colors duration-500 motion-reduce:transition-none sm:text-lg",
                      SOFT,
                      isActive
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {step.title}
                  </span>

                  {step.meta && (
                    <span className="hidden shrink-0 rounded-full bg-[#F7F7F6] px-2.5 py-1 font-mono text-[11px] text-muted-foreground dark:bg-background/50 sm:inline">
                      {step.meta}
                    </span>
                  )}

                  <span
                    aria-hidden
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-500 motion-reduce:transition-none",
                      SOFT,
                      isActive
                        ? "bg-primary text-primary-foreground"
                        : "bg-background text-muted-foreground",
                    )}
                  >
                    <ArrowRight className="size-4" />
                  </span>
                </button>

                <div className="px-1.5 pb-1.5">
                  <div className={cn("rounded-[1.25rem] px-4 py-3.5", WELL)}>
                    <p className="text-sm leading-relaxed text-foreground/80 sm:text-[15px]">
                      {step.description}
                    </p>

                    {step.tags && step.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {step.tags.map((tag) => (
                          <span
                            key={tag}
                            className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-primary"
                          >
                            <CheckCircle2 className="size-3.5" animated={false} />
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* VISUAL DECK: hidden on mobile, sticky beside a tall list. */}
        <div
          data-reveal=""
          aria-hidden
          className={cn(
            "sticky top-6 z-20 hidden w-full md:block",
            stickySide === "left"
              ? "md:order-1 md:col-span-6 lg:col-span-5"
              : "md:order-2 md:col-span-6 lg:col-span-5",
          )}
        >
          <div className="relative mx-auto h-[380px] w-full max-w-lg lg:h-[420px]">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={cn(
                  "absolute inset-0 flex h-full w-full origin-top flex-col justify-between overflow-hidden rounded-[2rem] p-7 text-white",
                  "shadow-[0_1px_2px_rgb(0_0_0/0.08),0_24px_48px_-24px_rgb(0_0_0/0.45),inset_0_1px_0_rgb(255_255_255/0.08)]",
                  step.color || "bg-zinc-900",
                )}
                style={deckCardStyle(
                  index,
                  activeStep,
                  steps.length,
                  cardOffset,
                  cardDepthScale,
                  120,
                  reduceMotion,
                )}
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />

                <div className="relative z-10 mb-4 flex items-center justify-between">
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-white/80 backdrop-blur-md">
                    Step // {step.stepNumber}
                  </span>
                  <span className="relative flex size-2.5">
                    <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60 motion-reduce:animate-none" />
                    <span className="relative size-2.5 rounded-full bg-primary" />
                  </span>
                </div>

                <div className="relative z-10 my-2 flex flex-1 flex-col justify-center overflow-hidden">
                  {step.cardContent}
                </div>
              </div>
            ))}
          </div>

          {/* Position: a counter and title that crossfade, over a bar that
              fills continuously with the scroll. */}
          <div className="mx-auto mt-7 w-full max-w-lg px-1">
            <div className="flex items-center justify-between gap-4 text-xs">
              <span className="font-mono tabular-nums text-foreground">
                {String(activeStep + 1).padStart(2, "0")}
                <span className="text-muted-foreground">
                  {" / "}
                  {String(steps.length).padStart(2, "0")}
                </span>
              </span>
              <span className="grid min-w-0 text-right text-muted-foreground">
                {steps.map((step, index) => (
                  <span
                    key={step.id}
                    className={cn(
                      "col-start-1 row-start-1 truncate transition-[opacity,filter,translate] motion-reduce:transition-none",
                      SOFT,
                      activeStep === index
                        ? "translate-y-0 opacity-100 blur-none duration-700 delay-100"
                        : "translate-y-1.5 opacity-0 blur-sm duration-300",
                    )}
                  >
                    {step.title}
                  </span>
                ))}
              </span>
            </div>
            <div className={cn("mt-2.5 h-1.5 overflow-hidden rounded-full", WELL)}>
              <span
                className="block h-full w-full origin-left rounded-full bg-primary"
                style={{
                  transform: `scaleX(calc(var(--split-p, 0) / ${Math.max(steps.length - 1, 1)}))`,
                }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  },
);
SplitStepper.displayName = "SplitStepper";
