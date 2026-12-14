"use client";

import React, { useEffect, useRef, useState } from "react";
import { CheckIcon } from "@/components/custom/ui/animated-icons";
import {
  PROCESS_SURFACE,
  PROCESS_WELL,
  ProcessHeading,
  processAccentVars,
  SOFT_EASE,
  usePrefersReducedMotion,
  type ProcessHighlightShape,
  type ProcessStep,
} from "@/components/custom/ui/process-kit";
import { cn } from "@/lib/utils";

export type ProcessTimelineStep = ProcessStep;

export interface ProcessTimelineProps extends React.HTMLAttributes<HTMLElement> {
  /** Optional badge pill text above the heading */
  badgeText?: string;
  /** Main heading */
  title?: string;
  /** Word inside the heading that gets the animated underline */
  highlightWord?: string;
  /** Animated underline shape. Defaults to "ribbon". */
  highlightShape?: ProcessHighlightShape;
  /** Muted line under the heading */
  subtitle?: string;
  /** The steps, top to bottom. `meta` and `points` are optional. */
  steps: ProcessTimelineStep[];
  /** Accent for the beam, nodes and checks. Defaults to the theme's primary. */
  themeColor?: string;
}

/** Fraction of the viewport height where the beam head sits while scrolling. */
const BEAM_ANCHOR = 0.6;

/**
 * A vertical timeline whose beam fills as the page scrolls. Each step lights up
 * when the beam reaches it. One column with a left rail on phones; cards alternate
 * around a centre rail from the md breakpoint up.
 */
export const ProcessTimeline = React.forwardRef<HTMLElement, ProcessTimelineProps>(
  (
    {
      badgeText,
      title,
      highlightWord,
      highlightShape = "ribbon",
      subtitle,
      steps,
      themeColor,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const reducedMotion = usePrefersReducedMotion();
    const listRef = useRef<HTMLOListElement | null>(null);
    const beamRef = useRef<HTMLDivElement | null>(null);
    const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
    const [reached, setReached] = useState(-1);
    // True when the whole list is on screen at once (a short list, or a preview frame):
    // the steps then light up one after another instead of following the scroll.
    const [fits, setFits] = useState(false);

    useEffect(() => {
      let frame = 0;
      const update = () => {
        frame = 0;
        const list = listRef.current;
        if (!list) return;
        const rect = list.getBoundingClientRect();
        const top = rect.top;
        const whole = rect.top >= 0 && rect.bottom <= window.innerHeight;
        setFits(whole);
        const head = whole ? list.offsetHeight : window.innerHeight * BEAM_ANCHOR - top;
        beamRef.current?.style.setProperty("height", `${Math.max(0, Math.min(list.offsetHeight, head))}px`);
        let count = -1;
        nodeRefs.current.forEach((node, index) => {
          if (!node) return;
          const rect = node.getBoundingClientRect();
          if (rect.top + rect.height / 2 - top <= head) count = index;
        });
        setReached(count);
      };
      const schedule = () => {
        if (!frame) frame = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", schedule, { passive: true });
      window.addEventListener("resize", schedule);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("scroll", schedule);
        window.removeEventListener("resize", schedule);
      };
    }, [steps.length]);

    const motion = reducedMotion ? "none" : `${SOFT_EASE}`;

    return (
      <section
        ref={ref}
        aria-label={title}
        style={{ ...processAccentVars(themeColor), ...style }}
        className={cn("w-full px-4 py-10 sm:py-14", className)}
        {...props}
      >
        <ProcessHeading
          badgeText={badgeText}
          title={title}
          highlightWord={highlightWord}
          highlightShape={highlightShape}
          subtitle={subtitle}
        />

        <ol ref={listRef} className="relative mx-auto mt-10 w-full max-w-3xl sm:mt-14">
          {/* Rail and beam */}
          <div
            aria-hidden
            className="absolute bottom-0 left-5 top-0 w-px -translate-x-1/2 bg-foreground/10 md:left-1/2"
          >
            <div
              ref={beamRef}
              style={{ transition: reducedMotion ? "none" : fits ? `height 1400ms ${SOFT_EASE}` : "height 160ms linear" }}
              className="relative w-px bg-gradient-to-b from-[var(--process-accent)] to-[color-mix(in_oklab,var(--process-accent)_60%,transparent)]"
            >
              <span className="absolute -bottom-1 left-1/2 size-2 -translate-x-1/2 rounded-full bg-[var(--process-accent)] shadow-[0_0_0_5px_color-mix(in_oklab,var(--process-accent)_18%,transparent),0_0_18px_2px_color-mix(in_oklab,var(--process-accent)_55%,transparent)]" />
            </div>
          </div>

          {steps.map((step, index) => {
            const Icon = step.icon;
            const on = index <= reached;
            const right = index % 2 === 1;
            return (
              <li
                key={step.id}
                data-on={on}
                className="grid grid-cols-[2.5rem_1fr] items-start gap-x-4 pb-8 last:pb-0 md:grid-cols-[1fr_2.5rem_1fr] md:gap-x-8 md:pb-12"
              >
                <div
                  ref={(node) => {
                    nodeRefs.current[index] = node;
                  }}
                  style={{ transitionTimingFunction: motion, transitionDelay: fits && !reducedMotion ? `${index * 220}ms` : undefined }}
                  className={cn(
                    "relative z-10 col-start-1 row-start-1 flex size-10 items-center justify-center rounded-full ring-4 ring-card transition-[background-color,color,box-shadow,transform] duration-700 md:col-start-2",
                    on
                      ? "scale-100 bg-[var(--process-accent)] text-[var(--process-accent-fg)] shadow-[0_10px_24px_-10px_var(--process-accent)]"
                      : cn(PROCESS_SURFACE, "scale-95 text-muted-foreground"),
                  )}
                >
                  <Icon className="size-4" />
                </div>

                <div
                  style={{ transitionTimingFunction: motion, transitionDelay: fits && !reducedMotion ? `${index * 220 + 80}ms` : undefined }}
                  className={cn(
                    "col-start-2 row-start-1 min-w-0 transition-[opacity,transform,filter] duration-700 md:row-start-1",
                    right ? "md:col-start-3" : "md:col-start-1 md:text-right",
                    on ? "translate-y-0 opacity-100" : "translate-y-3 opacity-45 blur-[2px]",
                  )}
                >
                  <div
                    className={cn(
                      "rounded-[1.25rem] p-4 transition-transform duration-500 hover:-translate-y-0.5 sm:p-5",
                      PROCESS_SURFACE,
                    )}
                    style={{ transitionTimingFunction: SOFT_EASE }}
                  >
                    <div className={cn("mb-2 flex items-center gap-2", !right && "md:flex-row-reverse")}>
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--process-accent)] sm:text-xs">
                        {step.stepNumber}
                      </span>
                      {step.meta && (
                        <span className={cn("rounded-full px-2 py-0.5 text-[10px] text-muted-foreground sm:text-[11px] md:hidden", PROCESS_WELL)}>
                          {step.meta}
                        </span>
                      )}
                    </div>
                    <h3 className="text-balance text-base font-semibold leading-snug tracking-tight text-foreground sm:text-lg">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                      {step.description}
                    </p>
                    {step.points && step.points.length > 0 && (
                      <ul className={cn("mt-3 space-y-1.5", !right && "md:flex md:flex-col md:items-end")}>
                        {step.points.map((point) => (
                          <li
                            key={point}
                            className={cn("flex items-start gap-2 text-xs text-foreground/80 sm:text-[13px]", !right && "md:flex-row-reverse md:text-right")}
                          >
                            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--process-accent)_14%,transparent)] text-[var(--process-accent)]">
                              <CheckIcon className="size-2.5" strokeWidth={3} animated={false} />
                            </span>
                            {point}
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>

                {/* The timing label sits opposite the card on wide screens */}
                {step.meta && (
                  <div
                    className={cn(
                      "hidden self-center text-sm font-medium text-muted-foreground md:row-start-1 md:block",
                      right ? "md:col-start-1 md:text-right" : "md:col-start-3",
                    )}
                  >
                    {step.meta}
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </section>
    );
  },
);

ProcessTimeline.displayName = "ProcessTimeline";

export default ProcessTimeline;
