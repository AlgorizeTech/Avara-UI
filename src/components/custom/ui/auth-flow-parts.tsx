"use client";

import { cn } from "@/lib/utils";
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Shared pieces of the multi-step auth flows (`LoginForm` "passwordless" and
 * `RegisterForm` "stepped"): the step swap with an animated height, the
 * one-time-code field, the resend countdown and the success mark. Keyframes
 * ship inline so the install needs no stylesheet.
 */

export const AUTH_FLOW_CSS = `
@keyframes af-in { from { opacity: 0; filter: blur(8px); transform: translateY(8px); } to { opacity: 1; filter: blur(0); transform: none; } }
@keyframes af-shake { 0%,100% { transform: translateX(0); } 20% { transform: translateX(-6px); } 40% { transform: translateX(5px); } 60% { transform: translateX(-4px); } 80% { transform: translateX(2px); } }
@keyframes af-ring { 0% { transform: scale(.7); opacity: .55; } 100% { transform: scale(1.7); opacity: 0; } }
@keyframes af-draw { to { stroke-dashoffset: 0; } }
@keyframes af-pop { 0% { transform: scale(.6); opacity: 0; } 60% { transform: scale(1.08); } 100% { transform: scale(1); opacity: 1; } }
@keyframes af-caret { 0%,100% { opacity: 1; } 50% { opacity: 0; } }
.af-in > *, .af-auto > * { animation: af-in .6s cubic-bezier(.22,1,.36,1) both; animation-delay: calc(var(--i, 0) * 55ms); }
.af-auto > :nth-child(1) { --i: 0; }
.af-auto > :nth-child(2) { --i: 1; }
.af-auto > :nth-child(3) { --i: 2; }
.af-auto > :nth-child(4) { --i: 3; }
.af-auto > :nth-child(5) { --i: 4; }
.af-auto > :nth-child(6) { --i: 5; }
.af-auto > :nth-child(7) { --i: 6; }
.af-auto > :nth-child(8) { --i: 7; }
@media (prefers-reduced-motion: reduce) {
  .af-in > *, .af-auto > *, .af-shake, .af-ring, .af-pop, .af-caret { animation: none !important; }
  .af-draw { stroke-dashoffset: 0 !important; animation: none !important; }
}
`;

/** Soft well + hover tone from the design system. */
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_48px_-24px_rgba(0,0,0,0.22)]";

/** The card. Height follows its content, so a step change morphs instead of jumping. */
export function AuthCard({
  children,
  stepKey,
  className,
  style,
}: {
  children: ReactNode;
  stepKey: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const inner = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number | undefined>();

  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    setHeight(el.offsetHeight);
    const ro = new ResizeObserver(() => setHeight(el.offsetHeight));
    ro.observe(el);
    return () => ro.disconnect();
  }, [stepKey]);

  return (
    <div
      style={style}
      className={cn(
        "relative mx-auto w-full max-w-[26rem] rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60",
        SURFACE_SHADOW,
        className,
      )}
    >
      <style>{AUTH_FLOW_CSS}</style>
      <div
        style={{ height }}
        className="overflow-hidden rounded-[1.75rem] transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none"
      >
        <div ref={inner} key={stepKey} className="af-in p-5 sm:p-8">
          {children}
        </div>
      </div>
    </div>
  );
}

/** Index a child so the step cascades in. */
export const stagger = (i: number): React.CSSProperties => ({ ["--i" as string]: i });

/** Round brand tile whose glyph changes with the step, with a slow pulse ring. */
export function StepBadge({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto mb-5 grid size-14 place-items-center sm:mb-6 sm:size-16">
      <span
        aria-hidden
        className="af-ring absolute inset-0 rounded-full bg-primary/25 animate-[af-ring_2.6s_cubic-bezier(.22,1,.36,1)_infinite]"
      />
      <span className="relative grid size-full place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_24px_-10px_color-mix(in_oklab,var(--primary)_70%,transparent)] [&_svg]:size-6 sm:[&_svg]:size-7">
        {children}
      </span>
    </div>
  );
}

/**
 * One real input (so paste, SMS autofill and screen readers behave) drawn as
 * separate cells. Calls `onComplete` when the last digit lands.
 */
export function CodeField({
  length = 6,
  value,
  onChange,
  onComplete,
  invalid,
  disabled,
  autoFocus = true,
  label = "Verification code",
}: {
  length?: number;
  value: string;
  onChange: (v: string) => void;
  onComplete?: (v: string) => void;
  invalid?: boolean;
  disabled?: boolean;
  autoFocus?: boolean;
  label?: string;
}) {
  const ref = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (autoFocus) ref.current?.focus();
  }, [autoFocus]);

  return (
    <div
      className={cn("relative", invalid && "af-shake animate-[af-shake_.45s_ease-in-out]")}
      onClick={() => ref.current?.focus()}
    >
      <div className="flex justify-between gap-1.5 sm:gap-2">
        {Array.from({ length }).map((_, i) => {
          const active = focused && i === Math.min(value.length, length - 1);
          const ch = value[i];
          return (
            <div
              key={i}
              aria-hidden
              className={cn(
                "relative grid h-12 min-w-0 flex-1 place-items-center rounded-xl text-lg font-semibold tabular-nums transition-all duration-200 sm:h-14 sm:rounded-2xl sm:text-xl",
                ch || active ? "bg-card" : WELL,
                active
                  ? "shadow-[0_0_0_2px_color-mix(in_oklab,var(--primary)_55%,transparent),0_8px_20px_-10px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
                  : "shadow-[0_1px_2px_rgba(0,0,0,0.05),0_6px_14px_-10px_rgba(0,0,0,0.2)]",
                invalid && "text-destructive shadow-[0_0_0_2px_color-mix(in_oklab,var(--destructive,#ef4444)_55%,transparent)]",
                ch && "scale-[1.03]",
              )}
            >
              {ch}
              {active && !ch && (
                <span className="af-caret absolute h-5 w-px bg-primary animate-[af-caret_1s_steps(1)_infinite]" />
              )}
            </div>
          );
        })}
      </div>
      <input
        ref={ref}
        value={value}
        disabled={disabled}
        aria-label={label}
        aria-invalid={invalid || undefined}
        inputMode="numeric"
        autoComplete="one-time-code"
        pattern="[0-9]*"
        maxLength={length}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onChange={(e) => {
          const next = e.target.value.replace(/\D/g, "").slice(0, length);
          onChange(next);
          if (next.length === length) onComplete?.(next);
        }}
        className="absolute inset-0 size-full cursor-text opacity-0"
      />
    </div>
  );
}

/** Seconds left until a code can be sent again. */
export function useCountdown(seconds: number) {
  const [left, setLeft] = useState(seconds);
  useEffect(() => {
    if (left <= 0) return;
    const t = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [left]);
  return { left, restart: () => setLeft(seconds) };
}

/** A check that draws itself. */
export function SuccessMark() {
  return (
    <div className="relative mx-auto grid size-16 place-items-center sm:size-20">
      <span
        aria-hidden
        className="af-ring absolute inset-0 rounded-full bg-emerald-500/25 animate-[af-ring_1.8s_cubic-bezier(.22,1,.36,1)_2]"
      />
      <span className="af-pop relative grid size-full place-items-center rounded-full bg-emerald-500 text-white shadow-[0_14px_28px_-12px_rgba(16,185,129,0.8)] animate-[af-pop_.55s_cubic-bezier(.22,1,.36,1)_both]">
        <svg viewBox="0 0 24 24" className="size-8 sm:size-10" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            className="af-draw animate-[af-draw_.5s_.25s_cubic-bezier(.22,1,.36,1)_forwards]"
            strokeDasharray="24"
            strokeDashoffset="24"
          />
        </svg>
      </span>
    </div>
  );
}

export function Divider({ children }: { children: ReactNode }) {
  return (
    <div className="my-4 flex items-center gap-3 text-xs text-muted-foreground before:h-px before:flex-1 before:bg-border/70 after:h-px after:flex-1 after:bg-border/70 sm:my-5">
      {children}
    </div>
  );
}

export const linkClass =
  "font-medium text-foreground underline decoration-current/30 underline-offset-[3px] transition-colors hover:decoration-current focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm";

/** Resend line shared by both flows. */
export function ResendRow({
  left,
  onResend,
  busy,
}: {
  left: number;
  onResend: () => void;
  busy?: boolean;
}) {
  return (
    <p className="text-center text-xs text-muted-foreground sm:text-sm" aria-live="polite">
      Didn&apos;t get it?{" "}
      {left > 0 ? (
        <span className="tabular-nums">Resend in {left}s</span>
      ) : (
        <button type="button" onClick={onResend} disabled={busy} className={linkClass}>
          Send a new code
        </button>
      )}
    </p>
  );
}
