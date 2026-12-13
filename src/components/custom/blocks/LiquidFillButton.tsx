"use client";

import { LiquidCheck, LiquidFill } from "@/components/custom/ui/liquid-fill";
import { cn } from "@/lib/utils";
import React, { useEffect, useRef, useState } from "react";

export type LiquidFillStatus = "idle" | "loading" | "done";

export type LiquidFillButtonProps = Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  /** `success` pours green over the button; `destructive` is a red delete that pours a deep crimson. */
  tone?: "success" | "destructive";
  /** The label at rest. */
  children: React.ReactNode;
  /** Label while the action runs. */
  loadingText?: string;
  /** A `text-*` class that colours the liquid in place of the tone's own, for example to follow the theme. */
  fillClassName?: string;
  /** Message once it has worked, shown over the liquid. */
  doneText?: string;
  /** Your request. Return a promise and the button holds its loading state until it settles; throw to go back to rest. */
  action?: () => void | Promise<void>;
  /** Shortest time to show the loading state, so a fast request still reads as work. */
  minLoadingMs?: number;
  /** How long the done message stays before `onDone` runs. */
  holdMs?: number;
  /** Runs after the done message has been shown. Close a dialog here. */
  onDone?: () => void;
  /** Go back to rest this many ms after done. Leave it out to stay on the done message. */
  resetAfter?: number;
  /** Tells a parent whether the button is working, so it can keep a dialog from being dismissed mid-request. */
  onStatusChange?: (status: LiquidFillStatus) => void;
};

const TONES = {
  success: {
    rest: "bg-primary text-primary-foreground hover:opacity-90",
    fill: "text-emerald-600 dark:text-emerald-500",
    doneText: "Done",
  },
  destructive: {
    rest: "bg-destructive text-white hover:opacity-90",
    fill: "text-[color-mix(in_oklab,var(--destructive),black_24%)]",
    doneText: "Deleted",
  },
} as const;

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const LAYER =
  "col-start-1 row-start-1 flex items-center justify-center gap-2 transition-[opacity,filter,translate] duration-500 motion-reduce:transition-none " +
  SETTLE;
const ON = "opacity-100 blur-0 translate-y-0";
const OFF = "pointer-events-none opacity-0 blur-[6px] translate-y-2";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * A button that runs a request and tells you how it went: a spinner while it
 * works, then liquid pours into the button and a message drawn over it.
 */
export const LiquidFillButton = React.forwardRef<HTMLButtonElement, LiquidFillButtonProps>(
  (
    {
      tone = "success",
      children,
      loadingText = "Working…",
      doneText,
      fillClassName,
      action,
      minLoadingMs = 700,
      holdMs = 1900,
      onDone,
      resetAfter,
      onStatusChange,
      className,
      onClick,
      type = "button",
      ...props
    },
    ref,
  ) => {
    const [status, setStatus] = useState<LiquidFillStatus>("idle");
    const spec = TONES[tone];
    const live = useRef({ onDone, onStatusChange });
    live.current = { onDone, onStatusChange };

    const move = (next: LiquidFillStatus) => {
      setStatus(next);
      live.current.onStatusChange?.(next);
    };

    const run = async (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e);
      if (e.defaultPrevented || status !== "idle") return;
      move("loading");
      try {
        await Promise.all([Promise.resolve(action?.()), wait(minLoadingMs)]);
      } catch {
        move("idle");
        return;
      }
      move("done");
    };

    // The message stays while the liquid settles, then the parent moves on.
    useEffect(() => {
      if (status !== "done") return;
      const timer = setTimeout(() => {
        live.current.onDone?.();
        if (resetAfter !== undefined) setTimeout(() => move("idle"), resetAfter);
      }, holdMs);
      return () => clearTimeout(timer);
    }, [status, holdMs, resetAfter]);

    const message = doneText ?? spec.doneText;

    return (
      <button
        ref={ref}
        type={type}
        data-status={status}
        aria-busy={status === "loading"}
        aria-disabled={status !== "idle" || undefined}
        onClick={run}
        className={cn(
          "relative inline-grid h-11 cursor-pointer overflow-hidden rounded-full px-6 text-sm font-medium transition-[background-color,color,opacity,transform] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] aria-disabled:cursor-default aria-disabled:active:scale-100",
          SETTLE,
          spec.rest,
          status === "done" && "text-white",
          className,
        )}
        {...props}
      >
        {status === "done" && <LiquidFill className={cn(spec.fill, fillClassName)} />}

        <span aria-hidden={status !== "idle"} className={cn(LAYER, "relative", status === "idle" ? ON : OFF)}>
          {children}
        </span>
        <span aria-hidden={status !== "loading"} className={cn(LAYER, "relative", status === "loading" ? ON : OFF)}>
          <span className="size-4 animate-spin rounded-full border-2 border-current/30 border-t-current motion-reduce:animate-none" />
          {loadingText}
        </span>
        <span
          aria-hidden={status !== "done"}
          className={cn(LAYER, "relative", status === "done" ? "opacity-100 blur-0 translate-y-0 delay-[350ms]" : OFF)}
        >
          {status === "done" && <LiquidCheck />}
          <span className={cn("transition-[opacity,filter,translate] duration-500 motion-reduce:transition-none", SETTLE, status === "done" ? "opacity-100 blur-0 translate-y-0 delay-[750ms]" : OFF)}>{message}</span>
        </span>
        <span role="status" className="sr-only">
          {status === "loading" ? loadingText : status === "done" ? message : ""}
        </span>
      </button>
    );
  },
);
LiquidFillButton.displayName = "LiquidFillButton";
