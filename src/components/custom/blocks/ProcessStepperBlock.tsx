"use client";

import React, { useId, useRef, useState, type CSSProperties } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/custom/ui/animated-icons";
import {
  PROCESS_TRAY,
  PROCESS_WELL,
  ProcessHeading,
  processAccentVars,
  SOFT_EASE,
  useInView,
  usePrefersReducedMotion,
  type ProcessHighlightShape,
  type ProcessStep,
} from "@/components/custom/ui/process-kit";
import { cn } from "@/lib/utils";

export type ProcessStepperStep = ProcessStep;

export interface ProcessStepperProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "defaultValue"> {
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
  /** The steps. `visual` fills the stage beside the text; without it the step icon is shown. */
  steps: ProcessStepperStep[];
  /** Accent for the progress bars, icons and checks. Defaults to the theme's primary. */
  themeColor?: string;
  /** Index of the step shown first. Default 0. */
  defaultStep?: number;
  /** Show the Next step button under the checklist. Default true. */
  showNext?: boolean;
  /** Move to the next step on a timer while the section is on screen. Default true. */
  autoPlay?: boolean;
  /** Time each step stays open, in milliseconds. Default 6000. */
  autoPlayInterval?: number;
}

const WELL_BUTTON = `${PROCESS_WELL} hover:bg-[#EFEFED] dark:hover:bg-background/70`;
/** Delay into an entrance, read by `.process-in` and `.process-pop` as `--d`. */
const at = (ms: number) => ({ ["--d" as string]: `${ms}ms` }) as CSSProperties;

/**
 * A tabbed "how it works" section: a row of progress bars, one per step, above a
 * panel with the step's copy, checklist and a stage for a picture. The open step's
 * bar fills as its timer runs, then the next step opens.
 *
 * Motion: on load the tabs and tray blur in one after another. Each time a step
 * opens, its pieces arrive in reading order (label, timing, title, copy, checks one
 * by one, button) while the picture pops in on the stage.
 */
export const ProcessStepper = React.forwardRef<HTMLElement, ProcessStepperProps>(
  (
    {
      badgeText,
      title,
      highlightWord,
      highlightShape = "ribbon",
      subtitle,
      steps,
      themeColor,
      defaultStep = 0,
      showNext = true,
      autoPlay = true,
      autoPlayInterval = 6000,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const reducedMotion = usePrefersReducedMotion();
    const rootRef = useRef<HTMLElement | null>(null);
    const inView = useInView(rootRef);
    const baseId = useId();
    const count = steps.length;
    const [active, setActive] = useState(
      Math.min(Math.max(0, defaultStep), Math.max(0, count - 1)),
    );
    const [held, setHeld] = useState(false);
    const timed = autoPlay && !reducedMotion && count > 1;
    const step = steps[active];
    if (!step) return null;
    const Icon = step.icon;

    const go = (index: number) => setActive(((index % count) + count) % count);

    const onKeyDown = (event: React.KeyboardEvent) => {
      const keys: Record<string, number> = {
        ArrowRight: active + 1,
        ArrowLeft: active - 1,
        Home: 0,
        End: count - 1,
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      const next = Math.min(Math.max(0, keys[event.key]), count - 1);
      setActive(next);
      document.getElementById(`${baseId}-tab-${next}`)?.focus();
    };

    return (
      <section
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as React.MutableRefObject<HTMLElement | null>).current = node;
        }}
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

        <div
          onPointerEnter={() => setHeld(true)}
          onPointerLeave={() => setHeld(false)}
          onFocusCapture={() => setHeld(true)}
          onBlurCapture={() => setHeld(false)}
          style={at(200)}
          className={cn(
            "process-in mx-auto mt-8 w-full max-w-5xl rounded-[1.75rem] p-4 sm:mt-12 sm:p-6",
            PROCESS_TRAY,
          )}
        >
          <div
            role="tablist"
            aria-label={title ?? "Steps"}
            onKeyDown={onKeyDown}
            className="flex gap-2 sm:gap-3"
          >
            {steps.map((item, index) => {
              const TabIcon = item.icon;
              const selected = index === active;
              const done = index < active;
              return (
                <button
                  key={item.id}
                  id={`${baseId}-tab-${index}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel`}
                  aria-label={`${item.stepNumber} ${item.title}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(index)}
                  style={at(320 + index * 70)}
                  className="process-in group min-w-0 flex-1 rounded-xl py-2 text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span className="block h-1 w-full overflow-hidden rounded-full bg-foreground/10">
                    <span
                      key={selected ? `run-${active}` : `rest-${index}`}
                      onAnimationEnd={selected && timed ? () => go(active + 1) : undefined}
                      style={{
                        transform:
                          done || (selected && !timed) ? "scaleX(1)" : selected ? undefined : "scaleX(0)",
                        animation:
                          selected && timed
                            ? `process-fill ${autoPlayInterval}ms linear forwards`
                            : undefined,
                        animationPlayState: held || !inView ? "paused" : "running",
                      }}
                      className="block h-full w-full origin-left rounded-full bg-[var(--process-accent)]"
                    />
                  </span>
                  <span
                    className={cn(
                      "mt-3 hidden items-center gap-2 transition-colors duration-500 md:flex",
                      selected ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                    )}
                    style={{ transitionTimingFunction: SOFT_EASE }}
                  >
                    <span
                      className={cn(
                        "flex size-7 shrink-0 items-center justify-center rounded-full transition-[background-color,color] duration-500",
                        selected
                          ? "bg-[color-mix(in_oklab,var(--process-accent)_14%,transparent)] text-[var(--process-accent)]"
                          : PROCESS_WELL,
                      )}
                      style={{ transitionTimingFunction: SOFT_EASE }}
                    >
                      <TabIcon className="size-3.5" />
                    </span>
                    <span className="truncate text-[13px] font-medium">{item.title}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <div
            key={step.id}
            id={`${baseId}-panel`}
            role="tabpanel"
            aria-labelledby={`${baseId}-tab-${active}`}
            tabIndex={0}
            className="mt-5 grid gap-5 rounded-[1.25rem] outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring md:mt-6 md:grid-cols-[1.05fr_1fr] md:gap-8"
          >
            <div className="flex min-w-0 flex-col justify-center md:py-2 md:pl-2">
              <div className="mb-3 flex items-center gap-2">
                <span
                  style={at(0)}
                  className="process-in text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--process-accent)] sm:text-xs"
                >
                  Step {step.stepNumber} of {String(count).padStart(2, "0")}
                </span>
                {step.meta && (
                  <span
                    style={at(60)}
                    className={cn(
                      "process-in rounded-full px-2 py-0.5 text-[10px] text-muted-foreground sm:text-[11px]",
                      PROCESS_WELL,
                    )}
                  >
                    {step.meta}
                  </span>
                )}
              </div>
              <h3
                style={at(120)}
                className="process-in text-balance text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl md:text-2xl"
              >
                {step.title}
              </h3>
              <p
                style={at(200)}
                className="process-in mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm"
              >
                {step.description}
              </p>
              {step.points && step.points.length > 0 && (
                <ul className="mt-4 space-y-2">
                  {step.points.map((point, index) => (
                    <li
                      key={point}
                      style={at(320 + index * 130)}
                      className="process-in flex items-start gap-2.5 text-xs text-foreground/80 sm:text-sm"
                    >
                      <span
                        style={at(380 + index * 130)}
                        className="process-pop mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-[color-mix(in_oklab,var(--process-accent)_14%,transparent)] text-[var(--process-accent)] sm:size-[18px]"
                      >
                        <CheckIcon className="size-2.5" strokeWidth={3} animated={false} />
                      </span>
                      {point}
                    </li>
                  ))}
                </ul>
              )}
              {showNext && count > 1 && (
                <div
                  style={at(340 + (step.points?.length ?? 0) * 130)}
                  className="process-in mt-5"
                >
                  <button
                    type="button"
                    onClick={() => go(active + 1)}
                    className={cn(
                      "inline-flex h-10 items-center gap-2 rounded-full px-4 text-xs font-medium text-foreground outline-none transition-[background-color,transform] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] sm:text-sm",
                      WELL_BUTTON,
                    )}
                    style={{ transitionTimingFunction: SOFT_EASE }}
                  >
                    {active === count - 1 ? "Start over" : "Next step"}
                    <ArrowRightIcon className="size-4" />
                  </button>
                </div>
              )}
            </div>

            <div
              className={cn(
                "relative flex min-h-[200px] items-center justify-center overflow-hidden rounded-[1.25rem] p-4 sm:min-h-[260px] sm:p-6",
                PROCESS_WELL,
              )}
            >
              <div style={at(140)} className="process-pop flex w-full items-center justify-center">
                {step.visual ?? (
                  <>
                    <span
                      aria-hidden
                      className="absolute right-4 top-1 select-none text-7xl font-semibold tracking-tighter text-foreground/[0.05] sm:text-8xl"
                    >
                      {step.stepNumber}
                    </span>
                    <span className="process-bob flex size-16 items-center justify-center rounded-3xl bg-[var(--process-accent)] text-[var(--process-accent-fg)] shadow-[0_18px_36px_-14px_var(--process-accent)] sm:size-20">
                      <Icon className="size-7 sm:size-8" />
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  },
);

ProcessStepper.displayName = "ProcessStepper";

export default ProcessStepper;
