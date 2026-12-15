"use client";

import * as React from "react";
import gsap from "gsap";
import {
  CheckIcon as Check,
  Loader2Icon as Loader2,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import {
  gEase,
  POP_FROM,
  usePrefersReducedMotion,
  tweenTo,
  SlideSlot,
  PopIn,
} from "@/components/custom/ui/action-button-kit";

/* -------------------------------------------------------------------------- */
/* 3. HoldToConfirm                                                           */
/* -------------------------------------------------------------------------- */

type HoldState = "idle" | "holding" | "pending" | "done";

export type HoldToConfirmProps = {
  action?: () => Promise<void>;
  label?: string;
  hintLabel?: string;
  pendingLabel?: string;
  doneLabel?: string;
  errorLabel?: string;
  holdDuration?: number;
  resetAfter?: number;
  disabled?: boolean;
  className?: string;
};

function TrashIcon({
  lid,
}: {
  lid: React.RefObject<SVGGElement | null>;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      className="size-4 overflow-visible"
      fill="none"
      aria-hidden
    >
      <g
        ref={lid}
        style={{ transformBox: "fill-box", transformOrigin: "0% 100%" }}
      >
        <path
          d="M2 4.5h12"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M6 4.5V3.25c0-.41.34-.75.75-.75h2.5c.41 0 .75.34.75.75V4.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </g>
      <path
        d="M3.5 6.5l.6 6.6c.07.77.71 1.4 1.49 1.4h4.82c.78 0 1.42-.63 1.49-1.4l.6-6.6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.75 8.5v3.5M9.25 8.5v3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HoldToConfirm({
  action,
  label = "Hold to delete",
  hintLabel = "Keep holding",
  pendingLabel = "Deleting",
  doneLabel = "Deleted",
  errorLabel = "Couldn't delete",
  holdDuration = 1200,
  resetAfter,
  disabled,
  className,
}: HoldToConfirmProps) {
  const [state, setState] = React.useState<HoldState>("idle");
  const [note, setNote] = React.useState<"hint" | "error" | null>(null);
  const reduce = usePrefersReducedMotion();
  // `progress` is how far the hold has gone (0–1); `shut` snaps the lid closed.
  const anim = React.useRef({ progress: 0, shut: 0 });
  const fillEl = React.useRef<HTMLSpanElement>(null);
  const lidEl = React.useRef<SVGGElement>(null);
  const run = React.useRef<gsap.core.Tween | null>(null);
  const timer = React.useRef<number | undefined>(undefined);
  const mounted = React.useRef(true);
  const descriptionId = React.useId();

  const paint = React.useCallback(() => {
    const { progress, shut } = anim.current;
    if (fillEl.current) fillEl.current.style.transform = `scaleX(${progress})`;
    if (lidEl.current) {
      lidEl.current.style.transform = `rotate(${-34 * progress * (1 - shut)}deg)`;
    }
  }, []);

  React.useEffect(() => {
    mounted.current = true;
    const values = anim.current;
    return () => {
      mounted.current = false;
      gsap.killTweensOf(values);
      window.clearTimeout(timer.current);
    };
  }, []);

  const showNote = (kind: "hint" | "error") => {
    setNote(kind);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(
      () => mounted.current && setNote(null),
      1600,
    );
  };

  const rewind = (duration: number) =>
    gsap.to(anim.current, {
      progress: 0,
      duration,
      ease: gEase.out,
      overwrite: true,
      onUpdate: paint,
    });

  const finish = async () => {
    run.current = null;
    setNote(null);
    await tweenTo(anim.current, {
      shut: 1,
      duration: reduce ? 0 : 0.16,
      ease: gEase.circIn,
      onUpdate: paint,
    });
    if (!mounted.current) return;
    if ("vibrate" in navigator) navigator.vibrate?.(12);
    setState("pending");
    try {
      await action?.();
      if (!mounted.current) return;
      setState("done");
      if (resetAfter !== undefined) {
        timer.current = window.setTimeout(() => {
          if (!mounted.current) return;
          setState("idle");
          rewind(0.3);
        }, resetAfter);
      }
    } catch {
      if (!mounted.current) return;
      setState("idle");
      rewind(0.3);
      showNote("error");
    }
  };

  const start = () => {
    if (disabled || (state !== "idle" && state !== "holding")) return;
    setState("holding");
    setNote(null);
    anim.current.shut = 0;
    paint();
    run.current?.kill();
    const remaining = holdDuration * (1 - anim.current.progress);
    run.current = gsap.to(anim.current, {
      progress: 1,
      duration: remaining / 1000,
      ease: "none",
      overwrite: true,
      onUpdate: paint,
      onComplete: () => {
        if (mounted.current) void finish();
      },
    });
  };

  const release = () => {
    if (state !== "holding" || !run.current) return;
    run.current.kill();
    run.current = null;
    if (anim.current.progress < 0.6) showNote("hint");
    setState("idle");
    rewind(reduce ? 0 : 0.35);
  };

  const solid = state === "pending" || state === "done";
  const idleText =
    note === "hint" ? hintLabel : note === "error" ? errorLabel : label;
  const slot = state === "idle" || state === "holding" ? "idle" : state;

  return (
    <button
      type="button"
      disabled={disabled}
      aria-describedby={descriptionId}
      data-state={state}
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        start();
      }}
      onPointerUp={release}
      onPointerLeave={release}
      onPointerCancel={release}
      onKeyDown={(event) => {
        if ((event.key === " " || event.key === "Enter") && !event.repeat) {
          event.preventDefault();
          start();
        }
      }}
      onKeyUp={(event) => {
        if (event.key === " " || event.key === "Enter") release();
      }}
      onBlur={release}
      onContextMenu={(event) => event.preventDefault()}
      className={cn(
        "[--danger:#d4463e] [--danger-solid:#c4403a] [--danger-text:#c2372f] dark:[--danger:#e0625a] dark:[--danger-solid:#b9453d] dark:[--danger-text:#f08a82]",
        "relative inline-flex h-12 cursor-pointer touch-manipulation items-center justify-center overflow-clip rounded-full keep-rounded px-8 text-sm font-medium select-none [-webkit-touch-callout:none]",
        "transition-[background-color,border-color,color,box-shadow] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color-mix(in_oklab,var(--danger)_45%,transparent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "disabled:pointer-events-none disabled:opacity-50",
        solid
          ? "border border-[color-mix(in_oklab,var(--danger-solid)_95%,black)] bg-[var(--danger-solid)] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08),0_0_1px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]"
          : "border border-[color-mix(in_oklab,var(--danger)_18%,transparent)] bg-white text-[var(--danger-text)] shadow-[0_0_1px_rgba(0,0,0,0.05),0_0_1px_rgba(0,0,0,0.03)] hover:border-[color-mix(in_oklab,var(--danger)_28%,transparent)] hover:bg-black/[0.03] dark:bg-background dark:hover:bg-white/[0.035]",
        className,
      )}
    >
      <span
        ref={fillEl}
        aria-hidden
        style={{ transform: "scaleX(0)" }}
        className={cn(
          "pointer-events-none absolute inset-0 origin-left bg-[color-mix(in_oklab,var(--danger)_13%,transparent)] dark:bg-[color-mix(in_oklab,var(--danger)_18%,transparent)]",
          solid && "opacity-0",
        )}
      />

      <span className="relative grid">
        {[label, hintLabel, errorLabel, pendingLabel, doneLabel].map((text) => (
          <span
            key={text}
            aria-hidden
            className="invisible col-start-1 row-start-1 flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <span className="size-4" />
            {text}
          </span>
        ))}

        <SlideSlot
          id={slot}
          reduce={reduce}
          className={cn(
            "flex items-center justify-center gap-2",
            slot !== "idle" && "whitespace-nowrap",
          )}
        >
          {slot === "idle" ? (
            <>
              <span className="grid size-4 place-items-center">
                <TrashIcon lid={lidEl} />
              </span>
              <span className="relative whitespace-nowrap">
                <span aria-hidden className="invisible">
                  {label}
                </span>
                <SlideSlot
                  id={idleText}
                  reduce={reduce}
                  className="absolute top-0 left-0 whitespace-nowrap"
                >
                  {idleText}
                </SlideSlot>
              </span>
            </>
          ) : slot === "pending" ? (
            <>
              <span className="grid size-4 place-items-center">
                <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
              </span>
              {pendingLabel}
            </>
          ) : (
            <>
              <PopIn
                reduce={reduce}
                from={POP_FROM}
                className="grid size-4 place-items-center"
              >
                <Check className="size-4" strokeWidth={2.5} />
              </PopIn>
              {doneLabel}
            </>
          )}
        </SlideSlot>
      </span>

      <span id={descriptionId} className="sr-only">
        {`Press and hold for ${(holdDuration / 1000).toFixed(1)} seconds to confirm.`}
      </span>
      <span className="sr-only" aria-live="polite">
        {state === "pending"
          ? pendingLabel
          : state === "done"
            ? doneLabel
            : note === "error"
              ? errorLabel
              : ""}
      </span>
    </button>
  );
}
