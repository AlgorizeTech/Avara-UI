"use client";

import * as React from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Check,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT, useElementRadius } from "@/components/custom/ui/action-button-base";

function SlideSwap({
  children,
  reduce,
  className,
}: {
  children: React.ReactNode;
  reduce: boolean;
  className?: string;
}) {
  return (
    <motion.span
      initial={{ opacity: 0, y: reduce ? 0 : 4 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.24, ease: EASE_OUT } }}
      exit={{
        opacity: 0,
        y: reduce ? 0 : -4,
        transition: { duration: 0.14, ease: EASE_OUT },
      }}
      className={cn("col-start-1 row-start-1", className)}
    >
      {children}
    </motion.span>
  );
}

/* -------------------------------------------------------------------------- */
/* 11. SlideToConfirm                                                         */
/* -------------------------------------------------------------------------- */

type SlideState = "idle" | "dragging" | "pending" | "done";

export type SlideToConfirmProps = {
  action?: () => Promise<void>;
  label?: string;
  pendingLabel?: string;
  doneLabel?: string;
  errorLabel?: string;
  threshold?: number;
  resetAfter?: number;
  disabled?: boolean;
  className?: string;
};

const SLIDE_HEIGHT = 48;
const SLIDE_INSET = 4;
const SLIDE_THUMB = 40;
const SLIDE_RETURN = { type: "spring", stiffness: 520, damping: 42 } as const;

export function SlideToConfirm({
  action,
  label = "Slide to deploy",
  pendingLabel = "Deploying",
  doneLabel = "Deployed",
  errorLabel = "Couldn't deploy",
  threshold = 0.9,
  resetAfter,
  disabled,
  className,
}: SlideToConfirmProps) {
  const [state, setState] = React.useState<SlideState>("idle");
  const [error, setError] = React.useState(false);
  const [width, setWidth] = React.useState(0);
  const [value, setValue] = React.useState(0);
  const reduce = Boolean(useReducedMotion());
  const track = React.useRef<HTMLDivElement>(null);
  const radius = useElementRadius(track);
  const drag = React.useRef<{
    id: number;
    startX: number;
    origin: number;
    moved: boolean;
    at: number;
  } | null>(null);
  const timer = React.useRef<number | undefined>(undefined);
  const mounted = React.useRef(true);
  const x = useMotionValue(0);
  const target = React.useRef(0);

  const r = Math.min(radius, SLIDE_HEIGHT / 2);
  const max = Math.max(0, width - SLIDE_THUMB - SLIDE_INSET * 2);
  const reach = useTransform(x, (v) =>
    Math.max(0, width - (v + SLIDE_THUMB + SLIDE_INSET * 2)),
  );
  const fillClip = useMotionTemplate`inset(0px ${reach}px 0px 0px round ${r}px)`;
  const fillOpacity = useTransform(x, [0, 16], [0, 1]);

  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  React.useEffect(() => {
    const el = track.current;
    if (!el) return;
    const measure = () => setWidth(el.offsetWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const busy = state === "pending" || state === "done";

  const sendBack = () => {
    setValue(0);
    target.current = 0;
    animate(x, 0, reduce ? { duration: 0 } : SLIDE_RETURN);
  };

  const confirm = async () => {
    setState("pending");
    setValue(100);
    setError(false);
    await animate(x, max, { duration: reduce ? 0 : 0.18, ease: EASE_OUT });
    if (!mounted.current) return;
    if ("vibrate" in navigator) navigator.vibrate?.(12);
    try {
      await action?.();
      if (!mounted.current) return;
      setState("done");
      if (resetAfter !== undefined) {
        timer.current = window.setTimeout(() => {
          if (!mounted.current) return;
          setState("idle");
          sendBack();
        }, resetAfter);
      }
    } catch {
      if (!mounted.current) return;
      setState("idle");
      sendBack();
      setError(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(
        () => mounted.current && setError(false),
        1800,
      );
    }
  };

  const nudge = async () => {
    if (reduce) return;
    await animate(x, Math.min(28, max), { duration: 0.22, ease: EASE_OUT });
    animate(x, 0, SLIDE_RETURN);
  };

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || busy || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    x.stop();
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      origin: x.get(),
      moved: false,
      at: performance.now(),
    };
    target.current = x.get();
    setState("dragging");
  };

  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.startX;
    if (Math.abs(dx) > 3) d.moved = true;
    x.set(Math.min(max, Math.max(0, d.origin + dx)));
  };

  const onPointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (max && x.get() / max >= threshold) {
      void confirm();
      return;
    }
    setState("idle");
    if (!d.moved && performance.now() - d.at < 400) {
      void nudge();
      return;
    }
    sendBack();
  };

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled || busy) return;
    const step = max / 5;
    let next: number | null = null;
    if (event.key === "ArrowRight" || event.key === "ArrowUp")
      next = target.current + step;
    if (event.key === "ArrowLeft" || event.key === "ArrowDown")
      next = target.current - step;
    if (event.key === "Home") next = 0;
    if (event.key === "End" || event.key === "Enter" || event.key === " ")
      next = max;
    if (next === null) return;
    event.preventDefault();
    const clamped = Math.min(max, Math.max(0, next));
    if (max && clamped / max >= threshold) {
      void confirm();
      return;
    }
    target.current = clamped;
    setValue(Math.round((clamped / (max || 1)) * 100));
    animate(x, clamped, { duration: reduce ? 0 : 0.2, ease: EASE_OUT });
  };

  const measured = width > 0;
  const restText = error ? errorLabel : label;

  return (
    <div
      ref={track}
      data-state={state}
      className={cn(
        "relative w-[320px] max-w-full overflow-clip rounded-full keep-rounded text-sm font-medium select-none",
        "has-[[role=slider]:focus-visible]:outline-solid has-[[role=slider]:focus-visible]:outline-2 has-[[role=slider]:focus-visible]:outline-offset-2 has-[[role=slider]:focus-visible]:outline-ring/50",
        "border border-black/[0.04] bg-black/[0.035] shadow-[inset_0_0_2px_rgba(0,0,0,0.06)] dark:border-white/[0.05] dark:bg-white/[0.04] dark:shadow-[inset_0_0_2px_rgba(0,0,0,0.5)]",
        disabled && "opacity-50",
        className,
      )}
      style={{ height: SLIDE_HEIGHT }}
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 right-0 grid place-items-center text-muted-foreground"
        style={{ left: SLIDE_THUMB + SLIDE_INSET * 2 }}
      >
        <AnimatePresence initial={false}>
          {!busy && (
            <SlideSwap
              key={restText}
              reduce={reduce}
              className={cn(
                "whitespace-nowrap",
                error && "text-red-600 dark:text-red-400",
              )}
            >
              {restText}
            </SlideSwap>
          )}
        </AnimatePresence>
      </span>

      {measured && (
        <motion.div
          aria-hidden
          style={{ clipPath: fillClip, opacity: fillOpacity }}
          className="pointer-events-none absolute inset-0 bg-primary bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08),rgba(255,255,255,0)_60%)] dark:bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(0,0,0,0.06))]"
        >
          <span
            className="absolute inset-y-0 right-0 grid place-items-center text-primary-foreground"
            style={{ left: SLIDE_THUMB + SLIDE_INSET * 2 }}
          >
            <AnimatePresence initial={false}>
              {!busy && (
                <SlideSwap
                  key={restText}
                  reduce={reduce}
                  className="whitespace-nowrap"
                >
                  {restText}
                </SlideSwap>
              )}
            </AnimatePresence>
          </span>
        </motion.div>
      )}

      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 grid place-items-center text-primary-foreground"
        style={{ right: SLIDE_THUMB + SLIDE_INSET * 2 }}
      >
        <AnimatePresence initial={false}>
          {state === "pending" && (
            <SlideSwap
              key="pending"
              reduce={reduce}
              className="whitespace-nowrap"
            >
              {pendingLabel}
            </SlideSwap>
          )}
          {state === "done" && (
            <SlideSwap key="done" reduce={reduce} className="whitespace-nowrap">
              {doneLabel}
            </SlideSwap>
          )}
        </AnimatePresence>
      </span>

      <motion.button
        type="button"
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
        aria-valuetext={
          state === "pending"
            ? pendingLabel
            : state === "done"
              ? doneLabel
              : `${value}%`
        }
        aria-disabled={disabled || busy}
        disabled={disabled}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
        onContextMenu={(event) => event.preventDefault()}
        style={{
          x,
          width: SLIDE_THUMB,
          top: SLIDE_INSET,
          bottom: SLIDE_INSET,
          left: SLIDE_INSET,
        }}
        className={cn(
          "group absolute grid touch-none place-items-center rounded-full keep-rounded bg-background text-foreground",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_0_0_1px_rgba(0,0,0,0.04),0_0_1px_rgba(0,0,0,0.06),0_0_2px_rgba(0,0,0,0.04)] dark:bg-zinc-800 dark:text-zinc-100 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_0_0_1px_rgba(255,255,255,0.06),0_0_1px_rgba(0,0,0,0.3),0_0_1px_rgba(0,0,0,0.2)]",
          "transition-shadow duration-150 focus-visible:outline-none",
          busy
            ? "cursor-default"
            : state === "dragging"
              ? "cursor-grabbing"
              : "cursor-grab",
        )}
      >
        <span className="grid size-4 place-items-center">
          <AnimatePresence initial={false}>
            {!busy && (
              <SlideSwap
                key="arrow"
                reduce={reduce}
                className="grid place-items-center"
              >
                <ArrowRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
              </SlideSwap>
            )}
            {state === "pending" && (
              <SlideSwap
                key="spinner"
                reduce={reduce}
                className="grid place-items-center"
              >
                <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
              </SlideSwap>
            )}
            {state === "done" && (
              <SlideSwap
                key="check"
                reduce={reduce}
                className="grid place-items-center"
              >
                <motion.span
                  className="grid place-items-center"
                  initial={reduce ? false : { scale: 0.4, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                >
                  <Check className="size-4" strokeWidth={2.5} />
                </motion.span>
              </SlideSwap>
            )}
          </AnimatePresence>
        </span>
      </motion.button>

      <span className="sr-only" aria-live="polite">
        {state === "pending"
          ? pendingLabel
          : state === "done"
            ? doneLabel
            : error
              ? errorLabel
              : ""}
      </span>
    </div>
  );
}
