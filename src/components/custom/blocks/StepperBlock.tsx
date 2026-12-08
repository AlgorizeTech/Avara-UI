"use client";

import { CheckIcon } from "@/components/custom/ui/animated-icons";
import { LogoPlate } from "@/components/custom/ui/logo-plate";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from "react";

// ==========================================
// TYPES
// ==========================================
export interface Step {
  id: string;
  title: string;
  /** One short line under the title. Shown from `sm` up. */
  description?: string;
  /** A brand logo: an image URL or any node (an inline SVG). Falls back to the step number. */
  logo?: string | React.ReactNode;
  /** The panel `StepperContent` shows while this step is active. */
  content?: React.ReactNode;
}

export interface StepperProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  steps: Step[];
  /** Zero-indexed active step. */
  currentStep: number;
  /** Makes the steps clickable. Omit it and the track is a read-only indicator. */
  onStepChange?: (step: number) => void;
  orientation?: "horizontal" | "vertical";
  /** The "Step 2 of 4" caption and the progress bar under the track. */
  showProgress?: boolean;
}

// ==========================================
// SHARED STYLE STRINGS
// ==========================================
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const TRACK = "rounded-[1.75rem] bg-[#F7F7F6] dark:bg-background/50";
const ACTIVE_PILL =
  "rounded-[1.25rem] bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

// ==========================================
// STEPPER (the track)
// ==========================================
export const Stepper = React.forwardRef<HTMLDivElement, StepperProps>(
  (
    {
      steps,
      currentStep,
      onStepChange,
      orientation = "horizontal",
      showProgress = true,
      className,
      ...props
    },
    ref,
  ) => {
    const count = steps.length;
    const active = Math.min(Math.max(currentStep, 0), count - 1);
    const vertical = orientation === "vertical";
    const interactive = Boolean(onStepChange);
    const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
    const buttons = useRef<(HTMLButtonElement | null)[]>([]);

    // One cell is 1/count of the track's inner box (p-1.5 = 6px each side), so
    // the active pill needs no measuring: size it to a cell and move it by whole cells.
    const cell = `calc((100% - 12px) / ${count})`;
    const slide = vertical ? { top: 6, left: 6, right: 6, height: cell } : { top: 6, bottom: 6, left: 6, width: cell };
    const move = vertical ? `translateY(${active * 100}%)` : `translateX(${active * 100}%)`;

    // First load: the markers scale and blur in one after another, then the labels follow.
    const root = useRef<HTMLDivElement | null>(null);
    useEffect(() => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      el.querySelectorAll<HTMLElement>("[data-marker]").forEach((m, i) =>
        m.animate(
          [
            { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
            { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
          ],
          { duration: 420, delay: i * 40, easing: SOFT, fill: "backwards" },
        ),
      );
      el.querySelectorAll<HTMLElement>("[data-label]").forEach((l, i) =>
        l.animate(
          [
            { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          ],
          { duration: 420, delay: 160 + i * 40, easing: SOFT, fill: "backwards" },
        ),
      );
    }, []);

    const onKeyDown = (e: React.KeyboardEvent, index: number) => {
      const forward = vertical ? "ArrowDown" : "ArrowRight";
      const back = vertical ? "ArrowUp" : "ArrowLeft";
      const next =
        e.key === forward ? index + 1 : e.key === back ? index - 1 : e.key === "Home" ? 0 : e.key === "End" ? count - 1 : null;
      if (next === null || next < 0 || next >= count) return;
      e.preventDefault();
      buttons.current[next]?.focus();
    };

    return (
      <div
        ref={(node) => {
          root.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        className={cn("w-full", className)}
        {...props}
      >
        <div
          {...containerProps}
          role={interactive ? "tablist" : "list"}
          aria-orientation={interactive ? orientation : undefined}
          className={cn(
            "relative p-1.5",
            TRACK,
            vertical ? "grid grid-cols-1" : "grid",
          )}
          style={
            vertical
              ? { gridTemplateRows: `repeat(${count}, minmax(0, 1fr))` }
              : { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` }
          }
        >
          {/* hover pill sits under the active pill, so it must come first */}
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
          />
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute transition-transform duration-700 motion-reduce:transition-none",
              ACTIVE_PILL,
            )}
            style={{ ...slide, transform: move, transitionTimingFunction: SOFT }}
          />

          {steps.map((step, i) => {
            const done = i < active;
            const current = i === active;
            const Tag = interactive ? "button" : "div";
            return (
              <Tag
                key={step.id}
                ref={
                  ((el: HTMLButtonElement | null) => {
                    buttons.current[i] = el;
                  }) as never
                }
                data-pill
                {...(interactive
                  ? {
                      type: "button" as const,
                      role: "tab",
                      "aria-selected": current,
                      tabIndex: current ? 0 : -1,
                      onClick: () => onStepChange?.(i),
                      onKeyDown: (e: React.KeyboardEvent) => onKeyDown(e, i),
                    }
                  : { role: "listitem", "aria-current": current ? ("step" as const) : undefined })}
                className={cn(
                  "group relative z-10 flex min-w-0 items-center gap-2.5 rounded-[1.25rem] px-2 py-2 text-left outline-none transition-colors duration-500 sm:gap-3 sm:px-3 sm:py-2.5",
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  "max-sm:justify-center",
                  vertical && "max-sm:justify-start",
                  interactive ? "cursor-pointer" : "cursor-default",
                  interactive && !current && "active:scale-[0.98]",
                )}
                style={{ transitionTimingFunction: SOFT }}
              >
                <Marker step={step} index={i} done={done} current={current} />
                <span data-label className={cn("min-w-0", !vertical && "max-sm:sr-only", vertical && "flex-1")}>
                  <span
                    className={cn(
                      "block truncate text-xs font-medium transition-colors duration-500 sm:text-sm",
                      current ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {step.title}
                  </span>
                  {step.description && (
                    <span className="mt-0.5 hidden truncate text-xs text-muted-foreground sm:block">
                      {step.description}
                    </span>
                  )}
                </span>
              </Tag>
            );
          })}
        </div>

        {showProgress && (
          <div className="mt-3 flex items-center gap-3 px-1">
            <div
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={count}
              aria-valuenow={active + 1}
              aria-label={`Step ${active + 1} of ${count}`}
              className="h-1 flex-1 overflow-hidden rounded-full bg-[#F7F7F6] dark:bg-background/50"
            >
              <span
                className="block h-full origin-left rounded-full bg-primary transition-transform duration-700 motion-reduce:transition-none"
                style={{ transform: `scaleX(${(active + 1) / count})`, transitionTimingFunction: SOFT }}
              />
            </div>
            <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
              Step {active + 1} of {count}
            </span>
          </div>
        )}
      </div>
    );
  },
);
Stepper.displayName = "Stepper";

// ==========================================
// MARKER: logo plate, number, or a drawn check
// ==========================================
function Marker({ step, index, done, current }: { step: Step; index: number; done: boolean; current: boolean }) {
  return (
    <span data-marker className="relative grid size-8 shrink-0 place-items-center sm:size-9">
      {/* the logo / number face, blurring out when the step completes */}
      <span
        className={cn(
          "absolute inset-0 grid place-items-center transition-[opacity,filter,transform] duration-500",
          done ? "scale-50 opacity-0 blur-[6px]" : "scale-100 opacity-100 blur-0",
          !current && !done && "opacity-60",
        )}
        style={{ transitionTimingFunction: SOFT }}
      >
        {step.logo ? (
          <LogoPlate title={step.title} logo={step.logo} className="size-full" />
        ) : (
          <span
            className={cn(
              "grid size-full place-items-center rounded-full text-xs font-semibold tabular-nums transition-colors duration-500",
              current ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground",
            )}
          >
            {index + 1}
          </span>
        )}
      </span>
      {/* the completed face */}
      <span
        className={cn(
          "absolute inset-0 grid place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,filter,transform] duration-500",
          done ? "scale-100 opacity-100 blur-0" : "scale-50 opacity-0 blur-[6px]",
        )}
        style={{ transitionTimingFunction: SOFT }}
      >
        {done && <CheckIcon className="size-4" animateOnMount />}
      </span>
    </span>
  );
}

// ==========================================
// STEPPER CONTENT (blur-in panels)
// ==========================================
export interface StepperContentProps extends React.HTMLAttributes<HTMLDivElement> {
  steps: Step[];
  currentStep: number;
}

/**
 * Shows the active step's `content`. On each change the panel, or every
 * `data-arrive` element inside it, blurs in from 14px below (or beside, when
 * going back) with a short stagger.
 */
export const StepperContent = React.forwardRef<HTMLDivElement, StepperContentProps>(
  ({ steps, currentStep, className, ...props }, ref) => {
    const panel = useRef<HTMLDivElement>(null);
    const previous = useRef<number | null>(null);
    const step = steps[currentStep];

    useEffect(() => {
      const from = previous.current;
      previous.current = currentStep;
      const root = panel.current;
      if (from === null || from === currentStep || !root || prefersReducedMotion()) return;
      const targets = root.querySelectorAll<HTMLElement>("[data-arrive]");
      const items = targets.length ? Array.from(targets) : [root];
      const dir = currentStep > from ? 1 : -1;
      items.forEach((el, i) => {
        el.animate(
          [
            { opacity: 0, transform: `translate(${dir * 14}px, 8px)`, filter: "blur(10px)" },
            { opacity: 1, transform: "translate(0, 0)", filter: "blur(0px)" },
          ],
          { duration: 420, delay: i * 40, easing: SOFT, fill: "backwards" },
        );
      });
    }, [currentStep]);

    return (
      <div ref={ref} className={cn("w-full", className)} {...props}>
        <div
          ref={panel}
          key={step?.id}
          role="tabpanel"
          aria-live="polite"
        >
          {step?.content}
        </div>
      </div>
    );
  },
);
StepperContent.displayName = "StepperContent";
