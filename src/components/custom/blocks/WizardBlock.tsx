"use client";

import { cn } from "@/lib/utils";
import {
  arriveIn,
  blurIn,
  prefersReducedMotion,
  useActivePill,
  useHoverPill,
} from "@/lib/animate";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  Loader2Icon,
} from "@/components/custom/ui/animated-icons";
import React, {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { WizardContext, useWizard, type WizardVariant } from "./wizard-context";

export { useWizard };

// ==========================================
// STYLE TABLES + MOTION
// ==========================================
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
/** GSAP's power3.out, sampled into a CSS `linear()` curve (height changes). */
const EASE_POWER3_OUT =
  "linear(0, .0963, .1855, .2679, .3439, .4138, .478, .5367, .5904, .6392, .6836, .7237, .7599, .7924, .8215, .8474, .8704, .8907, .9085, .924, .9375, .9491, .959, .9674, .9744, .9802, .985, .9888, .9919, .9943, .9961, .9974, .9984, .9991, .9995, .9998, .9999, 1, 1, 1, 1)";
/** Entrances run 1.7x faster than the first version of the house recipe. */
const SPEED = 1.7;

const surface = {
  tray: "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
  well: "bg-[#F7F7F6] dark:bg-background/50",
  wellHover: "hover:bg-[#EFEFED] dark:hover:bg-background/70",
  pill: "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
  chip: "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
};

/** Everything that differs between the two skins, so markup rarely branches on the variant. */
// Focus darkens the field a step instead of drawing a ring.
const fieldRing = "transition-colors duration-500 focus-within:bg-[#E9E9E7] dark:focus-within:bg-background/70";
const skins = {
  card: {
    root: surface.tray,
    well: surface.well,
    wellHover: surface.wellHover,
    chip: cn("bg-card", surface.chip),
    container: "px-5 py-6 sm:px-8 sm:py-8",
    step: "gap-5",
    title: "text-xl sm:text-2xl",
    description: "-mt-3 text-[13px] sm:text-sm",
    field: cn("h-11 rounded-full px-4 text-base sm:h-12 sm:text-sm", fieldRing),
    area: cn("rounded-[1.25rem] px-4 py-3 text-base sm:text-sm", fieldRing),
    invalid: "ring-2 ring-destructive/30",
    placeholder: "placeholder:text-muted-foreground/70",
    option: "p-3 sm:p-3.5",
  },
  // The original look: a bare underlined answer on the page, no card.
  focus: {
    root: "",
    well: "",
    wellHover: "hover:bg-muted/60",
    chip: surface.well,
    container: "",
    step: "gap-6",
    title: "text-3xl sm:text-4xl md:text-5xl",
    description: "mt-2 text-lg sm:text-xl",
    field: "border-b-2 border-border py-4 text-2xl transition-colors focus-within:border-primary/30 sm:text-3xl",
    area: "border-b-2 border-border py-4 text-2xl transition-colors focus-within:border-primary/30 sm:text-3xl",
    invalid: "border-destructive",
    placeholder: "placeholder:text-muted-foreground/50",
    option: "p-3.5 sm:p-4",
  },
} satisfies Record<WizardVariant, Record<string, string>>;

/** Accent swatches the `color` prop understands. Anything else is read as a CSS colour. */
const ACCENTS: Record<string, string> = {
  indigo: "#6366f1",
  blue: "#3b82f6",
  rose: "#f43f5e",
  emerald: "#10b981",
  zinc: "#3f3f46",
  lavender: "#9b8afb",
};

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const FOCUS_TARGET =
  "input:not([type=hidden]), textarea, select";

// ==========================================
// ROOT
// ==========================================
export type WizardColor =
  | "primary"
  | "indigo"
  | "blue"
  | "rose"
  | "emerald"
  | "zinc"
  | (string & {});

export interface WizardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `card` (default): a white card with a step rail. `focus`: one large question per screen with a thin progress bar. */
  variant?: WizardVariant;
  /** Step to open on, 0-based. Use it to resume a flow. */
  initialStep?: number;
  /** Accent for the active step, buttons and selections. Defaults to the theme's primary. */
  color?: WizardColor;
  /** Fires when Continue is pressed on the last step. */
  onComplete?: () => void;
  /** Fires with the new index whenever the step changes. */
  onStepChange?: (step: number) => void;
}

export const Wizard = forwardRef<HTMLDivElement, WizardProps>(
  (
    {
      children,
      variant = "card",
      initialStep = 0,
      color = "primary",
      onComplete,
      onStepChange,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const [currentStep, setCurrentStep] = useState(initialStep);
    const [direction, setDirection] = useState<1 | -1>(1);
    const [labels, setLabels] = useState<Record<number, string>>({});

    const indexes = Object.keys(labels)
      .map(Number)
      .sort((a, b) => a - b);
    const steps = indexes.map((i) => labels[i]);
    const totalSteps = indexes.length;

    const goToStep = (index: number) => {
      const next = Math.max(0, Math.min(index, Math.max(totalSteps - 1, 0)));
      if (next === currentStep) return;
      setDirection(next > currentStep ? 1 : -1);
      setCurrentStep(next);
      onStepChange?.(next);
    };

    const nextStep = () => {
      if (currentStep < totalSteps - 1) goToStep(currentStep + 1);
      else onComplete?.();
    };

    const prevStep = () => goToStep(currentStep - 1);

    const registerStep = useCallback((index: number, label: string) => {
      setLabels((prev) => (prev[index] === label ? prev : { ...prev, [index]: label }));
      return () =>
        setLabels((prev) => {
          if (!(index in prev)) return prev;
          const { [index]: _gone, ...rest } = prev;
          return rest;
        });
    }, []);

    const accent = color && color !== "primary" && color !== "default" ? (ACCENTS[color] ?? color) : null;
    const accentStyle = accent
      ? ({ "--primary": accent, "--primary-foreground": "#ffffff", "--ring": accent } as React.CSSProperties)
      : undefined;

    return (
      <WizardContext.Provider
        value={{ variant, direction, currentStep, totalSteps, steps, nextStep, prevStep, goToStep, registerStep }}
      >
        <div
          ref={ref}
          className={cn("relative isolate w-full", skins[variant].root, className)}
          style={{ ...accentStyle, ...style }}
          {...props}
        >
          {children}
        </div>
      </WizardContext.Provider>
    );
  },
);
Wizard.displayName = "Wizard";

// ==========================================
// PROGRESS RAIL
// ==========================================
/** The labelled step rail: one pill glides to the active step, finished steps go back on click. */
export const WizardProgress = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { variant, currentStep, steps, goToStep } = useWizard();
  const { containerProps, pillRef: hoverRef } = useHoverPill<HTMLOListElement>();
  const activeRef = useActivePill();
  const track = useRef<HTMLOListElement>(null);

  // First load: the steps blur in one after another.
  useEffect(() => {
    const items = Array.from(track.current?.querySelectorAll<HTMLElement>("[data-step-chip]") ?? []);
    blurIn(items, 55, 0, SPEED);
  }, [steps.length]);

  const fill = useRef<HTMLSpanElement>(null);
  const percent = steps.length > 1 ? (currentStep / (steps.length - 1)) * 100 : 0;
  useEffect(() => {
    const el = fill.current;
    if (!el) return;
    el.style.transition = prefersReducedMotion() ? "none" : `width 600ms ${EASE_POWER3_OUT}`;
    el.style.width = `${percent}%`;
  }, [percent, variant]);

  if (variant === "focus") {
    return (
      <div
        ref={ref}
        role="progressbar"
        aria-label="Progress"
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-valuenow={currentStep + 1}
        className={cn("h-1.5 w-full overflow-hidden", className)}
        {...props}
      >
        <span ref={fill} className="block h-full w-0 bg-primary" />
      </div>
    );
  }

  return (
    <div ref={ref} className={cn("p-3 pb-0 sm:p-4 sm:pb-0", className)} {...props}>
      <ol
        ref={track}
        {...containerProps}
        aria-label="Progress"
        className={cn("relative flex items-center gap-0.5 rounded-full p-1", surface.well)}
      >
        <span
          ref={hoverRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        <span
          ref={activeRef}
          aria-hidden
          className={cn("pointer-events-none absolute left-0 top-0 rounded-full opacity-0", surface.pill)}
        />
        {steps.map((label, i) => {
          const active = i === currentStep;
          const done = i < currentStep;
          return (
            <li
              key={i}
              data-step-chip
              data-active={active}
              data-pill={done || active ? "" : undefined}
              className={cn("relative z-10 min-w-0", active ? "flex-1" : "w-9 flex-none md:w-auto md:flex-1")}
            >
              <button
                type="button"
                disabled={!done}
                aria-current={active ? "step" : undefined}
                onClick={() => goToStep(i)}
                className={cn(
                  "flex h-9 w-full min-w-0 items-center justify-center gap-2 rounded-full px-1.5 text-xs font-medium sm:px-3 sm:text-sm",
                  "transition-colors duration-500",
                  SOFT,
                  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60",
                  active ? "text-foreground" : done ? "text-foreground/80 hover:text-foreground" : "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-semibold tabular-nums transition-colors duration-500",
                    SOFT,
                    active || done ? "bg-primary text-primary-foreground" : "bg-foreground/[0.06]",
                  )}
                >
                  {done ? <CheckIcon className="size-3.5" strokeWidth={3} animated={false} /> : i + 1}
                </span>
                <span className={cn("truncate", active ? "inline" : "hidden md:inline")}>{label}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
});
WizardProgress.displayName = "WizardProgress";

// ==========================================
// CONTAINER (animated height) + STEP
// ==========================================
export const WizardContainer = forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ children, className, ...props }, ref) => {
  const { variant, currentStep } = useWizard();
  const viewport = useRef<HTMLDivElement>(null);
  const sized = useRef(false);

  // The card grows or shrinks to the step on screen instead of scrolling.
  useIsoLayoutEffect(() => {
    const vp = viewport.current;
    const step = vp?.querySelector<HTMLElement>('[data-wizard-step][data-active="true"]');
    if (variant === "focus" || !vp || !step) return;
    const fit = () => {
      vp.style.transition =
        sized.current && !prefersReducedMotion() ? `height 450ms ${EASE_POWER3_OUT}` : "none";
      // 8px is the viewport's own padding, which keeps focus rings from being clipped.
      vp.style.height = `${step.offsetHeight + 8}px`;
      sized.current = true;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(step);
    return () => observer.disconnect();
  }, [variant, currentStep]);

  if (variant === "focus") {
    return (
      <div ref={ref} className={cn("relative h-[500px] w-full overflow-hidden", className)} {...props}>
        {children}
      </div>
    );
  }

  return (
    <div ref={ref} className={cn(skins[variant].container, className)} {...props}>
      <div ref={viewport} className="-m-1 grid content-start items-start overflow-hidden p-1">
        {children}
      </div>
    </div>
  );
});
WizardContainer.displayName = "WizardContainer";

const StepContext = createContext({ pending: false });

export interface WizardStepProps
  extends Omit<React.FormHTMLAttributes<HTMLFormElement>, "onSubmit"> {
  /** 0-based position of this step. */
  index: number;
  /** Name shown in the progress rail. */
  label?: string;
  /** Runs when the step is submitted (Continue or Enter), before moving on. The step waits for a returned promise, and stays put if it throws. */
  onNext?: () => void | Promise<void>;
}

export const WizardStep = forwardRef<HTMLFormElement, WizardStepProps>(
  ({ children, index, label, onNext, className, ...props }, forwarded) => {
    const { variant, direction, currentStep, registerStep, nextStep } = useWizard();
    const active = currentStep === index;
    const el = useRef<HTMLFormElement | null>(null);
    const was = useRef<boolean | null>(null);
    const [pending, setPending] = useState(false);

    // Keep the step on screen while it plays its short exit.
    const focus = variant === "focus";
    const [leaving, setLeaving] = useState(false);
    const [lastActive, setLastActive] = useState(active);
    if (lastActive !== active) {
      setLastActive(active);
      setLeaving(!focus && !active && !prefersReducedMotion());
    }

    useIsoLayoutEffect(() => registerStep(index, label ?? `Step ${index + 1}`), [registerStep, index, label]);

    useIsoLayoutEffect(() => {
      if (el.current) el.current.inert = !active;
    }, [active]);

    // Arrival: top to bottom, after the previous step has left. Focus follows on a real change.
    useEffect(() => {
      const node = el.current;
      if (!node) return;
      const changed = was.current !== null && was.current !== active;
      was.current = active;
      if (!active) return;
      if (focus) return;
      arriveIn(node, changed ? 150 : 220, ":scope > *", SPEED);
      if (changed) node.querySelector<HTMLElement>(FOCUS_TARGET)?.focus({ preventScroll: true });
    }, [active, focus]);

    // Focus: steps wait below, slide up into place and scroll away above.
    useEffect(() => {
      const node = el.current;
      if (!focus || !node) return;
      const offset = active ? 0 : currentStep > index ? -150 : 150;
      void node.offsetWidth;
      node.style.transition = prefersReducedMotion()
        ? "none"
        : `transform 0.7s ${EASE_POWER3_OUT}, opacity 0.7s ${EASE_POWER3_OUT}`;
      node.style.transform = `translateY(${offset}px)`;
      node.style.opacity = active ? "1" : "0";
    }, [focus, active, currentStep, index]);

    useEffect(() => {
      const node = el.current;
      if (!leaving || !node || typeof node.animate !== "function") return;
      const exit = node.animate(
        [
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          { opacity: 0, transform: `translateY(${variant === "focus" ? -direction * 20 : -4}px)`, filter: "blur(6px)" },
        ],
        { duration: 150, easing: "ease-out", fill: "forwards" },
      );
      exit.finished.then(() => setLeaving(false), () => {});
      return () => exit.cancel();
    }, [leaving]);

    const submit = async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!active || pending) return;
      if (onNext) {
        setPending(true);
        try {
          await onNext();
        } catch {
          setPending(false);
          return;
        }
        setPending(false);
      }
      nextStep();
    };

    return (
      <StepContext.Provider value={{ pending }}>
        <form
          ref={(node) => {
            el.current = node;
            if (typeof forwarded === "function") forwarded(node);
            else if (forwarded) forwarded.current = node;
          }}
          data-wizard-step=""
          data-active={active}
          aria-hidden={!active}
          noValidate
          onSubmit={submit}
          className={cn(
            focus
              ? "absolute inset-0 flex h-full w-full flex-col justify-center px-6 opacity-0 md:px-12 lg:px-24"
              : "col-start-1 row-start-1 flex min-w-0 flex-col px-px",
            !focus && skins[variant].step,
            !focus && !active && !leaving && "hidden",
            focus && !active && "pointer-events-none",
            className,
          )}
          {...props}
        >
          {focus ? (
            <div className={cn("mx-auto flex w-full max-w-6xl flex-col", skins.focus.step)}>{children}</div>
          ) : (
            children
          )}
        </form>
      </StepContext.Provider>
    );
  },
);
WizardStep.displayName = "WizardStep";

// ==========================================
// TEXT + FIELDS
// ==========================================
export const WizardTitle = forwardRef<
  HTMLHeadingElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ children, className, ...props }, ref) => {
  const { variant } = useWizard();
  return (
    <h2
      ref={ref}
      className={cn("font-semibold tracking-tight text-foreground", variant === "card" && "text-balance", skins[variant].title, className)}
      {...props}
    >
      {children}
    </h2>
  );
});
WizardTitle.displayName = "WizardTitle";

export const WizardDescription = forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ children, className, ...props }, ref) => {
  const { variant } = useWizard();
  return (
    <p
      ref={ref}
      className={cn("text-pretty text-muted-foreground", variant === "card" && "leading-relaxed", skins[variant].description, className)}
      {...props}
    >
      {children}
    </p>
  );
});
WizardDescription.displayName = "WizardDescription";

interface FieldShellProps {
  label?: string;
  hint?: string;
  error?: string;
  id: string;
  children: React.ReactNode;
  className?: string;
}

function FieldShell({ label, hint, error, id, children, className }: FieldShellProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {label && (
        <label htmlFor={id} className="text-xs font-medium text-foreground sm:text-[13px]">
          {label}
        </label>
      )}
      {children}
      {error ? (
        <p id={`${id}-note`} role="alert" className="text-xs text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-note`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export interface WizardInputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> {
  label?: string;
  hint?: string;
  error?: string;
  /** Fixed text or icon before the value, such as `acme.app/`. */
  leading?: React.ReactNode;
}

export const WizardInput = forwardRef<HTMLInputElement, WizardInputProps>(
  ({ label, hint, error, leading, className, id, ...props }, ref) => {
    const { variant } = useWizard();
    const auto = useId();
    const fieldId = id ?? auto;
    return (
      <FieldShell id={fieldId} label={label} hint={hint} error={error}>
        <div
          className={cn(
            "flex items-center gap-1",
            skins[variant].field,
            skins[variant].well,
            error && skins[variant].invalid,
          )}
        >
          {leading && <span className="shrink-0 text-muted-foreground">{leading}</span>}
          <input
            ref={ref}
            id={fieldId}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? `${fieldId}-note` : undefined}
            className={cn(
              "min-w-0 flex-1 bg-transparent text-[length:inherit] text-foreground outline-none",
              skins[variant].placeholder,
              className,
            )}
            {...props}
          />
        </div>
      </FieldShell>
    );
  },
);
WizardInput.displayName = "WizardInput";

export interface WizardTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export const WizardTextarea = forwardRef<HTMLTextAreaElement, WizardTextareaProps>(
  ({ label, hint, error, className, id, rows = 4, ...props }, ref) => {
    const { variant } = useWizard();
    const auto = useId();
    const fieldId = id ?? auto;
    return (
      <FieldShell id={fieldId} label={label} hint={hint} error={error}>
        <div className={cn(skins[variant].area, skins[variant].well, error && skins[variant].invalid)}>
          <textarea
            ref={ref}
            id={fieldId}
            rows={rows}
            aria-invalid={error ? true : undefined}
            aria-describedby={error || hint ? `${fieldId}-note` : undefined}
            className={cn(
              "block w-full resize-none bg-transparent text-[length:inherit] text-foreground outline-none",
              skins[variant].placeholder,
              className,
            )}
            {...props}
          />
        </div>
      </FieldShell>
    );
  },
);
WizardTextarea.displayName = "WizardTextarea";

// ==========================================
// OPTION CARDS (single or multiple choice)
// ==========================================
type OptionGroupContext = {
  multiple: boolean;
  isSelected: (value: string) => boolean;
  toggle: (value: string) => void;
  /** Value that holds the roving tab stop in single mode. */
  tabStop: string | undefined;
};
const OptionContext = createContext<OptionGroupContext | null>(null);

type OptionGroupBase = Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> & {
  /** Cards per row from the `sm` breakpoint up. */
  columns?: 1 | 2 | 3;
};
export type WizardOptionGroupProps = OptionGroupBase &
  (
    | { multiple?: false; value?: string; onValueChange: (value: string) => void }
    | { multiple: true; value?: string[]; onValueChange: (value: string[]) => void }
  );

const columnClass = { 1: "sm:grid-cols-1", 2: "sm:grid-cols-2", 3: "sm:grid-cols-3" } as const;

export const WizardOptionGroup = forwardRef<HTMLDivElement, WizardOptionGroupProps>(
  ({ children, className, columns = 2, multiple, value, onValueChange, onKeyDown, ...props }, ref) => {
    const pillRef = useActivePill();

    const selected = multiple ? (value as string[] | undefined) ?? [] : value ? [value as string] : [];
    const toggle = (v: string) => {
      if (multiple) {
        const list = selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v];
        (onValueChange as (v: string[]) => void)(list);
      } else {
        (onValueChange as (v: string) => void)(v);
      }
    };

    // Single choice behaves as a radio group: arrows move and select.
    const handleKeys = (event: React.KeyboardEvent<HTMLDivElement>) => {
      onKeyDown?.(event);
      if (multiple || event.defaultPrevented) return;
      const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"];
      if (!keys.includes(event.key)) return;
      const radios = Array.from(
        event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="radio"]:not(:disabled)'),
      );
      const at = radios.indexOf(document.activeElement as HTMLButtonElement);
      if (at < 0) return;
      event.preventDefault();
      const step = event.key === "ArrowRight" || event.key === "ArrowDown" ? 1 : -1;
      const next = radios[(at + step + radios.length) % radios.length];
      next.focus();
      next.click();
    };

    return (
      <OptionContext.Provider
        value={{ multiple: !!multiple, isSelected: (v) => selected.includes(v), toggle, tabStop: selected[0] }}
      >
        <div
          ref={ref}
          role={multiple ? "group" : "radiogroup"}
          onKeyDown={handleKeys}
          className={cn("relative grid grid-cols-1 gap-2.5", columnClass[columns], className)}
          {...props}
        >
          {!multiple && (
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 z-20 rounded-[1.25rem] bg-primary/[0.035] opacity-0"
            />
          )}
          {children}
        </div>
      </OptionContext.Provider>
    );
  },
);
WizardOptionGroup.displayName = "WizardOptionGroup";

export interface WizardOptionProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "title"> {
  value: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Icon drawn in the round chip at the left. */
  icon?: React.ReactNode;
}

export const WizardOption = forwardRef<HTMLButtonElement, WizardOptionProps>(
  ({ value, title, description, icon, className, onClick, ...props }, ref) => {
    const { variant } = useWizard();
    const group = useContext(OptionContext);
    if (!group) throw new Error("WizardOption must be used within a WizardOptionGroup.");
    const selected = group.isSelected(value);
    const { multiple } = group;
    return (
      <button
        ref={ref}
        type="button"
        role={multiple ? "checkbox" : "radio"}
        aria-checked={selected}
        data-arrive=""
        data-active={!multiple && selected}
        // Single choice keeps one tab stop: the chosen card, or every card while none is chosen.
        tabIndex={multiple || selected || group.tabStop === undefined ? 0 : -1}
        onClick={(event) => {
          onClick?.(event);
          if (!event.defaultPrevented) group.toggle(value);
        }}
        className={cn(
          "relative flex min-w-0 items-start gap-3 rounded-[1.25rem] text-left",
          skins[variant].option,
          skins[variant].well,
          skins[variant].wellHover,
          "transition-[background-color,box-shadow,transform] duration-500 active:scale-[0.98] active:duration-200",
          SOFT,
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60",
          className,
        )}
        {...props}
      >
        {multiple && (
          // The same tint the single-choice pill slides with, fading in on each chosen card.
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-0 rounded-[1.25rem] bg-primary/[0.035] transition-opacity duration-500",
              SOFT,
              selected ? "opacity-100" : "opacity-0",
            )}
          />
        )}
        {icon && (
          <span
            className={cn(
              "grid size-9 shrink-0 place-items-center rounded-full text-foreground [&_svg]:size-4",
              skins[variant].chip,
            )}
          >
            {icon}
          </span>
        )}
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] font-medium text-foreground sm:text-sm">{title}</span>
          {description && (
            <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{description}</span>
          )}
        </span>
        <span
          aria-hidden
          className={cn(
            "mt-0.5 grid size-5 shrink-0 place-items-center rounded-full transition-colors duration-500",
            SOFT,
            selected ? "bg-primary text-primary-foreground" : "bg-foreground/[0.07] text-transparent",
            !multiple && "rounded-full",
          )}
        >
          <CheckIcon className="size-3" strokeWidth={3.5} animated={false} />
        </span>
      </button>
    );
  },
);
WizardOption.displayName = "WizardOption";

// ==========================================
// NAVIGATION + SUCCESS
// ==========================================
export interface WizardNavigationProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Label of the primary button. Defaults to "Continue". */
  nextLabel?: string;
  backLabel?: string;
  /** Show a text button that moves on without submitting. Pass a string to rename it. */
  skip?: boolean | string;
  /** Blocks Continue and Enter until the step is valid. */
  disabled?: boolean;
}

const buttonBase =
  "inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[13px] font-medium sm:h-11 sm:px-5 sm:text-sm " +
  `transition-[background-color,color,opacity,transform] duration-500 ${SOFT} active:scale-[0.98] active:duration-200 ` +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const WizardNavigation = forwardRef<HTMLDivElement, WizardNavigationProps>(
  ({ nextLabel = "Continue", backLabel = "Back", skip, disabled, className, ...props }, ref) => {
    const { variant, currentStep, prevStep, nextStep } = useWizard();
    const { pending } = useContext(StepContext);

    if (variant === "focus") {
      return (
        <div ref={ref} className={cn("mt-8 flex items-center gap-4", className)} {...props}>
          <button
            type="submit"
            disabled={disabled || pending}
            className="flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90 active:scale-95 disabled:pointer-events-none disabled:opacity-55 sm:text-base"
          >
            {pending ? <Loader2Icon className="size-4 animate-spin" animated={false} /> : nextLabel === "Continue" ? "OK" : nextLabel}
            <span className="ml-2 hidden font-normal opacity-70 sm:inline">press Enter ↵</span>
          </button>
          {currentStep > 0 && (
            <button
              type="button"
              onClick={prevStep}
              disabled={pending}
              className="rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-muted disabled:opacity-55"
            >
              {backLabel}
            </button>
          )}
        </div>
      );
    }

    return (
      <div ref={ref} className={cn("mt-1 flex items-center gap-2", className)} {...props}>
        {currentStep > 0 && (
          <button
            type="button"
            onClick={prevStep}
            disabled={pending}
            aria-label={backLabel}
            className={cn(buttonBase, skins[variant].well, skins[variant].wellHover, "w-10 px-0 text-foreground disabled:opacity-55 sm:w-auto sm:px-5")}
          >
            <ArrowLeftIcon className="size-4" />
            <span className="hidden sm:inline">{backLabel}</span>
          </button>
        )}
        <span className="flex-1" />
        {skip && (
          <button
            type="button"
            onClick={nextStep}
            disabled={pending}
            className={cn(buttonBase, "px-3 text-muted-foreground hover:text-foreground disabled:opacity-55")}
          >
            {typeof skip === "string" ? skip : "Skip"}
          </button>
        )}
        <button
          type="submit"
          disabled={disabled || pending}
          className={cn(
            buttonBase,
            "bg-primary text-primary-foreground hover:opacity-90 disabled:pointer-events-none disabled:opacity-55",
          )}
        >
          {nextLabel}
          {pending ? (
            <Loader2Icon className="size-4 animate-spin" animated={false} />
          ) : (
            <ArrowRightIcon className="size-4" />
          )}
        </button>
      </div>
    );
  },
);
WizardNavigation.displayName = "WizardNavigation";

export interface WizardSuccessProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
}

/** A closing step: a drawn check, a title, a line of copy and any actions as children. */
export const WizardSuccess = forwardRef<HTMLDivElement, WizardSuccessProps>(
  ({ title, description, children, className, ...props }, ref) => (
    <div ref={ref} className={cn("flex flex-col items-center gap-4 py-2 text-center", className)} {...props}>
      <span
        data-arrive=""
        className="grid size-16 place-items-center rounded-full bg-primary/10 text-primary sm:size-20"
      >
        <CheckIcon className="size-8 sm:size-9" strokeWidth={2.5} animateOnMount />
      </span>
      <div className="flex flex-col gap-1.5">
        <h2 data-arrive="" className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
          {title}
        </h2>
        {description && (
          <p data-arrive="" className="text-pretty text-[13px] leading-relaxed text-muted-foreground sm:text-sm">
            {description}
          </p>
        )}
      </div>
      {children && <div data-arrive="" className="mt-2 flex flex-wrap justify-center gap-2">{children}</div>}
    </div>
  ),
);
WizardSuccess.displayName = "WizardSuccess";
