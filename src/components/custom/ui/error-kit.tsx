"use client";

import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";
import { arriveIn, prefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  CheckIcon,
  CopyIcon,
  HomeIcon,
  LifeBuoyIcon,
  RefreshCwIcon,
} from "@/components/custom/ui/animated-icons";
import { FOCUS, SETTLE_CLASS, WELL } from "@/components/custom/ui/overlay";

/** One micro-service line on the error screens that show service health. */
export interface ServiceStatusItem {
  name: string;
  status: "operational" | "degraded" | "outage";
  latency?: string;
}

/** The props every error design shares. Each design adds only what it reads. */
export interface ErrorSectionBaseProps extends React.HTMLAttributes<HTMLElement> {
  /** Main heading. Each design has its own default. */
  title?: string;
  /** Explanatory message. Each design has its own default. */
  description?: string;
  /** Technical error stack or raw message, shown by the designs that have a trace. */
  errorDetails?: string;
  /** Digest or incident ID. */
  errorId?: string;
  /** Called when the user clicks the retry action. */
  onRetry?: () => void;
  /** Called when the user clicks the home action. */
  onHome?: () => void;
  /** Called when the user clicks the support link. */
  onSupport?: () => void;
}

/** The Tray surface: one large rounded card lit by shadow, no border. */
export const ERROR_TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

const SOFT_HOVER = `transition-[background-color,color,transform] duration-500 ${SETTLE_CLASS} active:scale-[0.98] motion-reduce:transition-none`;

/** The copy-to-clipboard and retry state every error design shares. */
export function useErrorActions({
  errorId,
  errorDetails,
  onRetry,
}: {
  errorId: string;
  errorDetails?: string;
  onRetry?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [retrying, setRetrying] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const sampleDetails =
    errorDetails ||
    `TypeError: Cannot read properties of undefined (reading 'map')
  at OrdersTable (app/orders/table.tsx:48:21)
  at renderWithHooks (react-dom.production.js:4133:61)
  at performUnitOfWork (react-dom.production.js:6892:12)
digest: ${errorId}`;

  const copy = useCallback(
    (text: string) => {
      if (typeof navigator === "undefined" || !navigator.clipboard) return;
      void navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        timers.current.push(setTimeout(() => setCopied(false), 2000));
      });
    },
    [],
  );

  const copyIncidentId = useCallback(() => copy(`${errorId}\n${sampleDetails}`), [copy, errorId, sampleDetails]);

  const handleRetry = () => {
    setRetrying(true);
    onRetry?.();
    timers.current.push(setTimeout(() => setRetrying(false), 1200));
  };

  return { copied, retrying, sampleDetails, copy, copyIncidentId, handleRetry };
}

/**
 * Plays the arrival once on mount: every `[data-row]` / `[data-arrive]` part
 * blurs in from 14px down, top to bottom, and nothing is left on the element.
 */
export function useErrorArrival(delay = 80) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = ref.current;
    if (root) arriveIn(root, delay);
  }, [delay]);
  return ref;
}

/**
 * A slow, blurred loop on one element (a glow drifting, a plug floating).
 * It runs only while the element is on screen and never under reduced motion.
 */
export function useSoftLoop<T extends HTMLElement | SVGElement>(
  keyframes: Keyframe[],
  duration = 6000,
  delay = 0,
) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion() || typeof node.animate !== "function") return;
    const animation = node.animate(keyframes, {
      duration,
      delay,
      iterations: Infinity,
      direction: "alternate",
      easing: "cubic-bezier(0.45, 0, 0.55, 1)",
    });
    animation.pause();
    const observer = new IntersectionObserver((entries) => {
      if (entries[entries.length - 1].isIntersecting) animation.play();
      else animation.pause();
    });
    observer.observe(node as Element);
    return () => {
      observer.disconnect();
      animation.cancel();
    };
    // keyframes are authored inline by each design and never change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [duration, delay]);
  return ref;
}

/** A live dot: solid core with a soft halo that fades as it spreads. */
export function PulseDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex size-2 shrink-0", className)} aria-hidden>
      <span className="absolute inset-0 rounded-full bg-current opacity-30 animate-ping motion-reduce:animate-none" />
      <span className="relative size-2 rounded-full bg-current" />
    </span>
  );
}

/** A well-coloured chip that carries a status. */
export function StatusChip({
  children,
  tone = "destructive",
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "destructive" | "warning" | "success";
}) {
  const colour =
    tone === "destructive"
      ? "text-destructive"
      : tone === "warning"
        ? "text-amber-600 dark:text-amber-400"
        : "text-emerald-600 dark:text-emerald-400";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium",
        WELL,
        colour,
        className,
      )}
      {...props}
    >
      <PulseDot />
      <span className="text-foreground">{children}</span>
    </span>
  );
}

/** A small copy button for ids and traces. */
export function CopyChip({
  copied,
  onClick,
  label = "Copy",
  className,
}: {
  copied: boolean;
  onClick: () => void;
  label?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-card px-3 text-xs font-medium text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] hover:text-foreground",
        SOFT_HOVER,
        FOCUS,
        className,
      )}
    >
      {copied ? <CheckIcon className="size-3.5 text-emerald-600 dark:text-emerald-400" animateOnMount /> : <CopyIcon className="size-3.5" />}
      <span aria-live="polite">{copied ? "Copied" : label}</span>
    </button>
  );
}

/** Retry, home and support: the three actions every error page ends with. */
export function ErrorActions({
  onRetry,
  onHome,
  onSupport,
  retrying,
  retryLabel = "Try again",
  retryingLabel = "Retrying…",
  homeLabel = "Back to home",
  supportLabel = "Contact support",
  className,
}: {
  onRetry: () => void;
  onHome?: () => void;
  onSupport?: () => void;
  retrying?: boolean;
  retryLabel?: string;
  retryingLabel?: string;
  homeLabel?: string;
  supportLabel?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full flex-col items-stretch gap-2.5 sm:w-auto sm:flex-row sm:items-center", className)}>
      <button
        type="button"
        data-arrive=""
        onClick={onRetry}
        disabled={retrying}
        className={cn(
          "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground shadow-[0_8px_20px_-10px_var(--primary)] hover:opacity-90 disabled:opacity-60",
          SOFT_HOVER,
          FOCUS,
        )}
      >
        <RefreshCwIcon
          animated={!retrying}
          className={cn("size-4", retrying && "animate-spin motion-reduce:animate-none")}
        />
        {retrying ? retryingLabel : retryLabel}
      </button>
      {onHome && (
        <button
          type="button"
          data-arrive=""
          onClick={onHome}
          className={cn(
            "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-5 text-sm font-medium text-foreground hover:bg-[#EFEFED] dark:hover:bg-background/70",
            WELL,
            SOFT_HOVER,
            FOCUS,
          )}
        >
          <HomeIcon className="size-4" />
          {homeLabel}
        </button>
      )}
      {onSupport && (
        <button
          type="button"
          data-arrive=""
          onClick={onSupport}
          className={cn(
            "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-sm text-muted-foreground hover:text-foreground",
            SOFT_HOVER,
            FOCUS,
          )}
        >
          <LifeBuoyIcon className="size-4" />
          {supportLabel}
        </button>
      )}
    </div>
  );
}
