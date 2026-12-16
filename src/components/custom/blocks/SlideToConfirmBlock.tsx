"use client";

import * as React from "react";
import gsap from "gsap";
import {
  ArrowRightIcon as ArrowRight,
  CheckIcon as Check,
  Loader2Icon as Loader2,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { useElementRadius } from "@/components/custom/ui/action-button-base";
import {
  gEase,
  SPRING_RETURN,
  POP_FROM,
  usePrefersReducedMotion,
  tweenTo,
  SlideSlot,
  PopIn,
} from "@/components/custom/ui/action-button-kit";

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
  const reduce = usePrefersReducedMotion();
  const track = React.useRef<HTMLDivElement>(null);
  const thumbEl = React.useRef<HTMLButtonElement>(null);
  const fillEl = React.useRef<HTMLDivElement>(null);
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
  // The thumb's offset from its resting place, in px.
  const thumb = React.useRef({ x: 0 });
  const target = React.useRef(0);

  const r = Math.min(radius, SLIDE_HEIGHT / 2);
  const max = Math.max(0, width - SLIDE_THUMB - SLIDE_INSET * 2);

  /** Puts the thumb and the ink that trails it where `thumb.x` says. */
  const paint = React.useCallback(() => {
    const x = thumb.current.x;
    if (thumbEl.current) thumbEl.current.style.transform = `translateX(${x}px)`;
    if (fillEl.current) {
      const reach = Math.max(0, width - (x + SLIDE_THUMB + SLIDE_INSET * 2));
      fillEl.current.style.clipPath = `inset(0px ${reach}px 0px 0px round ${r}px)`;
      fillEl.current.style.opacity = String(Math.min(1, Math.max(0, x / 16)));
    }
  }, [width, r]);

  React.useLayoutEffect(() => {
    paint();
  }, [paint, width]);

  React.useEffect(() => {
    mounted.current = true;
    const values = thumb.current;
    return () => {
      mounted.current = false;
      gsap.killTweensOf(values);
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

  const slideTo = (to: number, vars: gsap.TweenVars) =>
    tweenTo(thumb.current, { x: to, onUpdate: paint, ...vars });

  const sendBack = () => {
    setValue(0);
    target.current = 0;
    void slideTo(
      0,
      reduce ? { duration: 0 } : { duration: SPRING_RETURN.duration, ease: SPRING_RETURN.ease },
    );
  };

  const confirm = async () => {
    setState("pending");
    setValue(100);
    setError(false);
    await slideTo(max, { duration: reduce ? 0 : 0.18, ease: gEase.out });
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
    await slideTo(Math.min(28, max), { duration: 0.22, ease: gEase.out });
    void slideTo(0, {
      duration: SPRING_RETURN.duration,
      ease: SPRING_RETURN.ease,
    });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (disabled || busy || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    gsap.killTweensOf(thumb.current);
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      origin: thumb.current.x,
      moved: false,
      at: performance.now(),
    };
    target.current = thumb.current.x;
    setState("dragging");
  };

  const onPointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.startX;
    if (Math.abs(dx) > 3) d.moved = true;
    thumb.current.x = Math.min(max, Math.max(0, d.origin + dx));
    paint();
  };

  const onPointerUp = (event: React.PointerEvent<HTMLButtonElement>) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (max && thumb.current.x / max >= threshold) {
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
    void slideTo(clamped, { duration: reduce ? 0 : 0.2, ease: gEase.out });
  };

  const measured = width > 0;
  const restText = error ? errorLabel : label;
  const restId = busy ? null : restText;
  const progressId = state === "pending" || state === "done" ? state : null;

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
        <SlideSlot
          id={restId}
          reduce={reduce}
          className={cn(
            "whitespace-nowrap",
            error && "text-red-600 dark:text-red-400",
          )}
        >
          {restText}
        </SlideSlot>
      </span>

      {measured && (
        <div
          ref={fillEl}
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-primary bg-[linear-gradient(to_bottom,rgba(255,255,255,0.08),rgba(255,255,255,0)_60%)] dark:bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(0,0,0,0.06))]"
        >
          <span
            className="absolute inset-y-0 right-0 grid place-items-center text-primary-foreground"
            style={{ left: SLIDE_THUMB + SLIDE_INSET * 2 }}
          >
            <SlideSlot id={restId} reduce={reduce} className="whitespace-nowrap">
              {restText}
            </SlideSlot>
          </span>
        </div>
      )}

      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 grid place-items-center text-primary-foreground"
        style={{ right: SLIDE_THUMB + SLIDE_INSET * 2 }}
      >
        <SlideSlot
          id={progressId}
          reduce={reduce}
          className="whitespace-nowrap"
        >
          {state === "pending" ? pendingLabel : doneLabel}
        </SlideSlot>
      </span>

      <button
        ref={thumbEl}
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
          <SlideSlot
            id={!busy ? "arrow" : state}
            reduce={reduce}
            className="grid place-items-center"
          >
            {!busy ? (
              <ArrowRight className="size-4 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5" />
            ) : state === "pending" ? (
              <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
            ) : (
              <PopIn
                reduce={reduce}
                from={POP_FROM}
                className="grid place-items-center"
              >
                <Check className="size-4" strokeWidth={2.5} />
              </PopIn>
            )}
          </SlideSlot>
        </span>
      </button>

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
