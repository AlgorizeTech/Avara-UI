"use client";

import * as React from "react";
import {
  CheckIcon as Check,
  CircleAlertIcon as CircleAlert,
  Loader2Icon as Loader2,
  LockIcon as Lock,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import {
  usePrefersReducedMotion,
  shake,
  SlideSlot,
  paymentSlotClass,
  swapSlotClass,
} from "@/components/custom/ui/action-button-kit";

/* -------------------------------------------------------------------------- */
/* 9. PaymentButton                                                           */
/* -------------------------------------------------------------------------- */

type PaymentButtonState = "idle" | "processing" | "paid" | "failed";

export type PaymentButtonProps = Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> & {
  amount?: string;
  label?: string;
  action?: () => Promise<void>;
  processingLabel?: string;
  paidLabel?: string;
  failedLabel?: string;
  failedDuration?: number;
  resetAfter?: number;
};

export const PaymentButton = React.forwardRef<
  HTMLButtonElement,
  PaymentButtonProps
>(
  (
    {
      amount = "$49.00",
      label = "Pay",
      action,
      processingLabel = "Processing",
      paidLabel = "Paid",
      failedLabel = "Payment failed",
      failedDuration = 1800,
      resetAfter,
      className,
      disabled,
      onClick,
      ...props
    },
    ref,
  ) => {
    const [state, setState] = React.useState<PaymentButtonState>("idle");
    const [attempt, setAttempt] = React.useState(0);
    const reduceMotion = usePrefersReducedMotion();
    const generation = React.useRef(0);
    const timer = React.useRef<number | undefined>(undefined);

    React.useEffect(() => {
      return () => {
        generation.current += 1;
        window.clearTimeout(timer.current);
      };
    }, []);

    const settle = (
      gen: number,
      next: PaymentButtonState,
      after?: number,
    ) => {
      setState(next);
      if (after === undefined) return;
      timer.current = window.setTimeout(() => {
        if (generation.current === gen) setState("idle");
      }, after);
    };

    const handleClick = async (event: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (
        event.defaultPrevented ||
        !action ||
        disabled ||
        state !== "idle"
      )
        return;

      const button = event.currentTarget;
      const gen = ++generation.current;
      setState("processing");
      try {
        await action();
        if (generation.current === gen) settle(gen, "paid", resetAfter);
      } catch {
        if (generation.current !== gen) return;
        setAttempt((n) => n + 1);
        settle(gen, "failed", failedDuration);
        if (!reduceMotion) shake(button, 4, 0.36);
      }
    };

    const idle = (
      <>
        <Lock aria-hidden className="size-4 opacity-70" strokeWidth={2.25} />
        <span>
          {label} <span className="tabular-nums">{amount}</span>
        </span>
      </>
    );
    const processing = (
      <>
        <Loader2
          aria-hidden
          className="size-4 animate-spin [animation-duration:700ms]"
        />
        {processingLabel}
      </>
    );
    const paid = (
      <>
        <Check aria-hidden className="size-4" strokeWidth={2.5} />
        {paidLabel}
      </>
    );
    const failed = (
      <>
        <CircleAlert aria-hidden className="size-4" strokeWidth={2.25} />
        {failedLabel}
      </>
    );

    return (
      <button
        ref={ref}
        type="button"
        disabled={Boolean(disabled) || state !== "idle"}
        onClick={handleClick}
        aria-busy={state === "processing"}
        data-state={state}
        className={cn(
          "relative inline-flex h-12 w-full max-w-[280px] cursor-pointer items-center justify-center overflow-hidden rounded-full keep-rounded bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08),0_0_1px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]",
          "transition-[background-color,transform,scale] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-primary/95 active:scale-[0.98]",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          "disabled:pointer-events-none data-[state=idle]:disabled:opacity-50",
          className,
        )}
        {...props}
      >
        <span className="grid">
          <span aria-hidden className={paymentSlotClass}>
            {idle}
          </span>
          <span aria-hidden className={paymentSlotClass}>
            {processing}
          </span>
          <span aria-hidden className={paymentSlotClass}>
            {paid}
          </span>
          <span aria-hidden className={paymentSlotClass}>
            {failed}
          </span>

          <SlideSlot
            id={state === "failed" ? `failed-${attempt}` : state}
            reduce={reduceMotion}
            className={swapSlotClass}
          >
            {state === "idle"
              ? idle
              : state === "processing"
                ? processing
                : state === "paid"
                  ? paid
                  : failed}
          </SlideSlot>
        </span>

        <span className="sr-only" aria-live="polite">
          {state === "processing"
            ? processingLabel
            : state === "paid"
              ? paidLabel
              : state === "failed"
                ? failedLabel
                : ""}
        </span>
      </button>
    );
  },
);
PaymentButton.displayName = "PaymentButton";
