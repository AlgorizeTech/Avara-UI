"use client";

import * as React from "react";
import {
  CheckIcon as Check,
  Loader2Icon as Loader2,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import {
  usePrefersReducedMotion,
  Presence,
  blurSwap,
} from "@/components/custom/ui/action-button-kit";

/* -------------------------------------------------------------------------- */
/* 1. AsyncButton                                                             */
/* -------------------------------------------------------------------------- */

type AsyncButtonState = "idle" | "loading" | "success";

export type AsyncButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  action?: () => Promise<void>;
  loadingDelay?: number;
  successDuration?: number;
};

export const AsyncButton = React.forwardRef<HTMLButtonElement, AsyncButtonProps>(
  (
    {
      children,
      className,
      action,
      loadingDelay = 200,
      successDuration = 1500,
      disabled,
      onClick,
      ...props
    },
    ref,
  ) => {
    const [state, setState] = React.useState<AsyncButtonState>("idle");
    const [pending, setPending] = React.useState(false);
    const reduceMotion = usePrefersReducedMotion();
    const generation = React.useRef(0);
    const timers = React.useRef<number[]>([]);

    const clearTimers = React.useCallback(() => {
      timers.current.forEach((id) => window.clearTimeout(id));
      timers.current = [];
    }, []);

    React.useEffect(() => {
      return () => {
        generation.current += 1;
        clearTimers();
      };
    }, [clearTimers]);

    const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (
        event.defaultPrevented ||
        !action ||
        disabled ||
        pending ||
        state !== "idle"
      ) {
        return;
      }

      const gen = generation.current;
      setPending(true);

      const loadingTimer = window.setTimeout(() => {
        if (generation.current === gen) setState("loading");
      }, loadingDelay);
      timers.current.push(loadingTimer);

      try {
        await action();
        if (generation.current !== gen) return;
        window.clearTimeout(loadingTimer);
        setState("success");
        const idleTimer = window.setTimeout(() => {
          if (generation.current !== gen) return;
          setState("idle");
          setPending(false);
        }, successDuration);
        timers.current.push(idleTimer);
      } catch {
        if (generation.current !== gen) return;
        window.clearTimeout(loadingTimer);
        setState("idle");
        setPending(false);
      }
    };

    const busy = pending || state !== "idle";

    return (
      <button
        ref={ref}
        type="button"
        disabled={Boolean(disabled) || busy}
        onClick={handleClick}
        aria-busy={state === "loading"}
        aria-live="polite"
        data-state={state}
        className={cn(
          "relative inline-flex h-12 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full keep-rounded bg-primary px-8 text-sm font-medium whitespace-nowrap text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08),0_0_1px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]",
          "transition-[transform,background-color] duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)]",
          "hover:bg-primary/95 active:scale-[0.97]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:pointer-events-none",
          disabled && "opacity-50",
          className,
        )}
        {...props}
      >
        <span
          className="invisible inline-flex items-center justify-center whitespace-nowrap"
          aria-hidden
        >
          {children}
        </span>
        <span className="sr-only">
          {state === "loading" ? "Loading" : state === "success" ? "Done" : null}
        </span>
        <Presence
          id={state}
          className="absolute inset-0 flex items-center justify-center"
          {...blurSwap(reduceMotion)}
        >
          {state === "idle" ? (
            children
          ) : state === "loading" ? (
            <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
          ) : (
            <Check className="size-4" strokeWidth={2.5} />
          )}
        </Presence>
      </button>
    );
  },
);
AsyncButton.displayName = "AsyncButton";
