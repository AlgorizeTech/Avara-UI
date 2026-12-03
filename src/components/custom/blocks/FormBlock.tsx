"use client";

import { cn } from "@/lib/utils";
import {
  CheckIcon,
  CircleAlertIcon,
  Loader2Icon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, prefersReducedMotion, useBlurReveal, useHoverPill, useSwapBlur } from "@/lib/animate";
import React, {
  forwardRef,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const SETTLE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// ==========================================
// FORM WRAPPER
// ==========================================
export interface FormWrapperProps {
  children: ReactNode;
  title?: string;
  description?: string;
  /** A chip above the title. */
  icon?: ReactNode;
  className?: string;
  onSubmit?: (e: React.FormEvent) => void;
}

/** A tray for a form: the header and every field arrive top to bottom with a blur. */
export function FormWrapper({
  children,
  title,
  description,
  icon,
  className,
  onSubmit,
}: FormWrapperProps) {
  const root = useRef<HTMLDivElement>(null);
  useBlurReveal(root);

  return (
    <div ref={root} data-reveal-root className={cn("w-full p-6 sm:p-8", TRAY, className)}>
      {(title || description || icon) && (
        <div className="mb-7 flex flex-col items-center text-center">
          {icon && (
            <span
              data-reveal
              className={cn("mb-4 grid size-11 place-items-center rounded-full text-foreground [&_svg]:size-5", WELL)}
            >
              {icon}
            </span>
          )}
          {title && (
            <h2 data-reveal className="text-xl font-semibold tracking-tight text-foreground">
              {title}
            </h2>
          )}
          {description && (
            <p data-reveal className="mt-1.5 text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
      )}
      {onSubmit ? (
        <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
          {children}
        </form>
      ) : (
        <div className="flex flex-col gap-5">{children}</div>
      )}
    </div>
  );
}

// ==========================================
// ERRORS AND FIELDS
// ==========================================

/** An error line that makes room as it appears and keeps its text while it closes. */
export function FormError({ message, id }: { message?: string; id?: string }) {
  const [shown, setShown] = useState(message);
  useEffect(() => {
    if (message) setShown(message);
  }, [message]);

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity,filter] duration-500",
        SETTLE_CLASS,
        message ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 blur-[4px]",
      )}
    >
      <div className="min-h-0 overflow-hidden">
        <p id={id} role={message ? "alert" : undefined} className="flex items-center gap-1.5 pt-1.5 text-xs text-destructive">
          <CircleAlertIcon className="size-3.5 shrink-0" animated={false} />
          {shown}
        </p>
      </div>
    </div>
  );
}

export function FormField({
  label,
  hint,
  error,
  optional,
  children,
  className,
}: {
  label?: string;
  hint?: string;
  error?: string;
  /** Marks the field as optional beside its label. */
  optional?: boolean;
  /** A `FormInput`, `FormTextarea` or any control that takes `id` and `aria-*`. */
  children: ReactNode;
  className?: string;
}) {
  const uid = useId();
  const child = React.isValidElement<Record<string, unknown>>(children) ? children : null;
  const id = (child?.props.id as string | undefined) ?? `${uid}-field`;
  const messageId = `${id}-message`;

  const control = child
    ? React.cloneElement(child, {
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error || hint ? messageId : undefined,
      })
    : children;

  return (
    <div data-reveal className={cn("flex w-full flex-col", className)}>
      {label && (
        <label htmlFor={id} className="mb-2 flex items-baseline justify-between gap-2 text-sm font-medium text-foreground">
          {label}
          {optional && <span className="text-xs font-normal text-muted-foreground">Optional</span>}
        </label>
      )}
      {control}
      {hint && !error && (
        <p id={messageId} className="pt-1.5 text-xs text-muted-foreground">
          {hint}
        </p>
      )}
      <FormError message={error} id={error ? messageId : undefined} />
    </div>
  );
}

// ==========================================
// CONTROLS
// ==========================================
const FIELD =
  "w-full text-sm text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring aria-[invalid=true]:ring-2 aria-[invalid=true]:ring-destructive/60 disabled:opacity-55";

export interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** A leading icon, inside the field. */
  icon?: ReactNode;
}

export const FormInput = forwardRef<HTMLInputElement, FormInputProps>(
  ({ icon, className, ...props }, ref) => (
    <div className="relative">
      {icon && (
        <span className="pointer-events-none absolute inset-y-0 left-4 grid place-items-center text-muted-foreground [&_svg]:size-4">
          {icon}
        </span>
      )}
      <input
        ref={ref}
        className={cn("h-12 rounded-full px-5", FIELD, WELL, icon && "pl-11", className)}
        {...props}
      />
    </div>
  ),
);
FormInput.displayName = "FormInput";

export const FormTextarea = forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, rows = 4, ...props }, ref) => (
    <textarea
      ref={ref}
      rows={rows}
      className={cn("resize-none rounded-[1.25rem] px-5 py-3.5", FIELD, WELL, className)}
      {...props}
    />
  ),
);
FormTextarea.displayName = "FormTextarea";

/** One choice out of a few. A single pill glides to the selected option. */
export function FormChoices({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  /** Names the group for screen readers. */
  label: string;
  className?: string;
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const optionKey = options.map((o) => o.value).join("|");
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value, optionKey]);

  const move = (step: number) => {
    const i = options.findIndex((o) => o.value === value);
    const next = options[(i + step + options.length) % options.length];
    onChange(next.value);
    refs.current[next.value]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      {...containerProps}
      className={cn("relative flex w-full rounded-full p-1", WELL, className)}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {options.map((o) => {
        const active = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[o.value] = el;
            }}
            type="button"
            role="radio"
            data-pill
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") {
                e.preventDefault();
                move(1);
              } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
                e.preventDefault();
                move(-1);
              }
            }}
            className={cn(
              "relative z-10 h-10 flex-1 rounded-full px-3 text-sm transition-colors duration-500",
              SETTLE_CLASS,
              FOCUS,
              active ? "font-medium text-foreground" : "font-medium text-muted-foreground hover:text-foreground",
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

// ==========================================
// SUBMIT, PROGRESS, SUCCESS
// ==========================================
export function FormSubmit({
  children,
  isSubmitting = false,
  loadingLabel = "Please wait",
  className,
  ...props
}: {
  children: ReactNode;
  isSubmitting?: boolean;
  /** Shown beside the spinner while `isSubmitting`. */
  loadingLabel?: string;
  className?: string;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">) {
  const label = useRef<HTMLSpanElement>(null);
  useSwapBlur(label, isSubmitting, 0, 1.8);

  return (
    <button
      type="submit"
      data-reveal
      disabled={isSubmitting}
      aria-busy={isSubmitting || undefined}
      className={cn(
        "mt-1 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70",
        SETTLE_CLASS,
        FOCUS,
        className,
      )}
      {...props}
    >
      <span ref={label} data-swap className="inline-flex items-center gap-2">
        {isSubmitting ? (
          <>
            <Loader2Icon className="size-4 motion-safe:animate-spin" animated={false} />
            {loadingLabel}
          </>
        ) : (
          children
        )}
      </span>
    </button>
  );
}

/** Where a multi-step form is: a segment per step and a label. */
export function FormProgress({
  step,
  total,
  label,
  className,
}: {
  /** The current step, from 1. */
  step: number;
  total: number;
  /** Name of the current step. */
  label?: string;
  className?: string;
}) {
  const text = useRef<HTMLSpanElement>(null);
  useSwapBlur(text, step, 0, 1.8);
  return (
    <div data-reveal className={cn("flex flex-col gap-2.5", className)} role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={step} aria-label="Form progress">
      <div className="flex items-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={cn("h-1.5 flex-1 overflow-hidden rounded-full", WELL)}>
            <span
              className={cn("block h-full origin-left rounded-full bg-primary transition-transform duration-700", SETTLE_CLASS)}
              style={{ transform: i < step ? "scaleX(1)" : "scaleX(0)" }}
            />
          </span>
        ))}
      </div>
      <span ref={text} data-swap className="text-xs text-muted-foreground">
        Step {step} of {total}
        {label ? ` · ${label}` : ""}
      </span>
    </div>
  );
}

/**
 * The fields of one step of a multi-step form. Give it a `key` that changes
 * with the step, and its children blur in one after another each time.
 */
export function FormStep({ children, className }: { children: ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (root.current) blurIn(Array.from(root.current.children) as HTMLElement[], 55, 0, 1.7);
  }, []);
  return (
    <div ref={root} className={cn("flex flex-col gap-5", className)}>
      {children}
    </div>
  );
}

/** The state after a submit: a check, a title and a note that blur in one after another. */
export function FormSuccess({
  title = "All done",
  description,
  actionLabel,
  onAction,
  className,
}: {
  title?: string;
  description?: string;
  /** A button under the note, such as "Send another". */
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    blurIn(Array.from(el.querySelectorAll<HTMLElement>("[data-part]")), 55, 60, 1.7);
  }, []);

  return (
    <div ref={root} role="status" className={cn("flex flex-col items-center gap-3 px-2 py-8 text-center", className)}>
      <span data-part className="grid size-14 place-items-center rounded-full bg-primary text-primary-foreground">
        <CheckIcon className="size-6" animateOnMount />
      </span>
      <h3 data-part className="mt-1 text-lg font-semibold text-foreground">
        {title}
      </h3>
      {description && (
        <p data-part className="max-w-xs text-sm text-muted-foreground">
          {description}
        </p>
      )}
      {actionLabel && (
        <button
          type="button"
          data-part
          onClick={onAction}
          className={cn(
            "mt-2 h-11 rounded-full px-6 text-sm font-medium text-foreground transition-colors duration-500 active:scale-[0.98]",
            SETTLE_CLASS,
            WELL,
            WELL_HOVER,
            FOCUS,
          )}
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
