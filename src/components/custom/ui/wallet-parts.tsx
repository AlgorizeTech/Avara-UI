import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { arriveIn, useActivePill, useHoverPill } from "@/lib/animate";
import { DialogDescription, DialogTitle } from "@/components/custom/blocks/DialogBlock";
import { LiquidFillButton, type LiquidFillButtonProps } from "@/components/custom/blocks/LiquidFillButton";

// Small pieces shared by the wallet family (Wallet Stack, Wallet Balance,
// Wallet Pots): surface class strings, a face, an option switch, form fields,
// the liquid submit button and the success view a dialog shows after an action.

/** The soft gray well for chips, tracks and secondary buttons. */
export const WALLET_WELL = "bg-[#F7F7F6] dark:bg-background/50";
/** A well that steps darker on hover. */
export const WALLET_WELL_BUTTON =
  "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70";
/** The Tray surface: white, near-invisible ring, long soft shadow. */
export const WALLET_TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
/** Button focus indicator. */
export const WALLET_FOCUS =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function hueFor(name: string) {
  // FNV-1a, so short and similar names (ETH, BTC, SOL) still land on distinct hues.
  let hash = 2166136261;
  for (const char of name) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return (hash >>> 0) % 360;
}

/** Initials on a hue that is stable per name, so a face keeps its colour everywhere. */
export function WalletFace({ name, className }: { name: string; className?: string }) {
  const words = name.trim().split(/\s+/);
  const initials = (words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2)).toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-semibold text-white",
        className,
      )}
      style={{ background: `oklch(0.62 0.15 ${hueFor(name)})` }}
    >
      {initials}
    </span>
  );
}

/** The currency symbol for an ISO code, for example "$" for USD. */
export function currencySymbol(currency: string) {
  return (
    new Intl.NumberFormat("en-US", { style: "currency", currency }).formatToParts(0).find((p) => p.type === "currency")
      ?.value ?? currency
  );
}

/** Reads an amount typed by a person. Returns null unless it is a positive number, rounded to cents. */
export function parseAmount(text: string) {
  const value = Number(text.replace(/[,\s]/g, ""));
  return Number.isFinite(value) && value > 0 ? Math.round(value * 100) / 100 : null;
}

const ACTIVE_PILL = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

/**
 * A row of options in a well, with one pill that glides to the chosen one and a
 * fainter pill that follows the pointer. A `radiogroup` with arrow-key movement.
 */
export function WalletSwitch<T extends string | number>({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: { value: T; label: React.ReactNode }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
  className?: string;
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { containerProps, pillRef: hoverRef, hide } = useHoverPill<HTMLDivElement>();
  const activeRef = useActivePill();

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = options[(index + step + options.length) % options.length];
    onChange(next.value);
    refs.current[String(next.value)]?.focus();
  };

  return (
    <div
      role="radiogroup"
      aria-label={label}
      {...containerProps}
      className={cn("relative flex rounded-full p-1", WALLET_WELL, className)}
    >
      <span
        ref={hoverRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        ref={activeRef}
        aria-hidden="true"
        className={cn("pointer-events-none absolute left-0 top-0 rounded-full bg-card opacity-0", ACTIVE_PILL)}
      />
      {options.map((option, index) => {
        const selected = option.value === value;
        return (
          <button
            key={String(option.value)}
            ref={(node) => {
              refs.current[String(option.value)] = node;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            data-pill
            data-active={selected}
            onClick={() => {
              onChange(option.value);
              hide();
            }}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "relative z-10 h-9 flex-1 rounded-full px-3 text-sm font-medium tabular-nums transition-colors duration-500",
              selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              WALLET_FOCUS,
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/** A labelled text field: a pill in the well colour with a soft focus ring, an optional prefix and trailing control. */
export function WalletField({
  label,
  prefix,
  trailing,
  error,
  className,
  ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "prefix"> & {
  label: string;
  prefix?: string;
  trailing?: React.ReactNode;
  error?: string | null;
}) {
  return (
    <div className={className}>
      <label className="block">
        <span className="px-1 text-xs text-muted-foreground">{label}</span>
        <span
          className={cn(
            "mt-1 flex h-12 items-center gap-2 rounded-full px-4 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30",
            WALLET_WELL,
          )}
        >
          {prefix && <span className="text-sm tabular-nums text-muted-foreground">{prefix}</span>}
          <input
            aria-invalid={!!error}
            className="min-w-0 flex-1 bg-transparent text-base font-medium text-foreground outline-none placeholder:text-muted-foreground/60"
            {...props}
          />
          {trailing}
        </span>
      </label>
      {error && (
        <p role="alert" className="mt-1 px-1 text-xs text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

// ==========================================
// LIQUID ACTIONS AND SUCCESS
// ==========================================
/** Classes for a `LiquidFillButton` in the well colour, beside a primary one. The label turns white once the liquid is up. */
export const WALLET_LIQUID_WELL = cn(
  WALLET_WELL_BUTTON,
  "text-foreground hover:opacity-100 data-[status=done]:text-primary-foreground",
);
/** Classes for a primary `LiquidFillButton`: the hover steps the fill, not the opacity. */
export const WALLET_LIQUID_PRIMARY = "hover:bg-primary/90 hover:opacity-100 data-[status=done]:text-primary-foreground";
/** The liquid's colour: the theme's primary, lifted toward its foreground so it shows against a primary button. Pass as `fillClassName`. */
export const WALLET_LIQUID_FILL =
  "text-[color:color-mix(in_oklab,var(--primary),var(--primary-foreground)_25%)] dark:text-[color:color-mix(in_oklab,var(--primary),var(--primary-foreground)_25%)]";
const LIQUID_DISABLED = "disabled:cursor-not-allowed disabled:opacity-55";

type WalletSubmitProps<T> = Omit<LiquidFillButtonProps, "action" | "onClick" | "onStatusChange" | "type"> & {
  /** Checks the form when the button is pressed. Return the values to act on, or null to stay put (show the error yourself). */
  validate: () => T | null;
  /** Runs the moment the liquid is up, with the values `validate` returned. Move the money here. */
  onCommit: (values: T) => void;
};

/**
 * The submit button of a wallet form. It checks the form first, so an invalid
 * form never starts pouring, then runs the liquid fill: a spinner, the liquid,
 * the done message. Enter in a field presses it.
 */
export function WalletSubmit<T>({ validate, onCommit, holdMs = 1500, className, ...props }: WalletSubmitProps<T>) {
  const values = useRef<T | null>(null);
  return (
    <LiquidFillButton
      fillClassName={WALLET_LIQUID_FILL}
      {...props}
      type="submit"
      holdMs={holdMs}
      className={cn(LIQUID_DISABLED, className)}
      onClick={(e) => {
        values.current = validate();
        if (values.current === null) e.preventDefault();
      }}
      onStatusChange={(status) => {
        if (status === "done" && values.current !== null) onCommit(values.current);
      }}
    />
  );
}

/**
 * What a form shows after its action: `done` is the committed values once the
 * liquid has settled, and null before. Spread `submitProps` on `WalletSubmit`.
 */
export function useWalletResult<T>(commit: (values: T) => void) {
  const [values, setValues] = useState<T | null>(null);
  const [settled, setSettled] = useState(false);
  return {
    done: settled ? values : null,
    submitProps: {
      onCommit: (next: T) => {
        setValues(next);
        commit(next);
      },
      onDone: () => setSettled(true),
    },
  };
}

const SUCCESS_CSS = `
.wlt-badge { animation: wlt-pop 0.6s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
@keyframes wlt-pop { 0% { scale: 0.4; rotate: -24deg; opacity: 0; } 60% { scale: 1.08; opacity: 1; } 100% { scale: 1; rotate: 0deg; } }
.wlt-check { stroke-dasharray: 1; animation: wlt-draw 0.4s ease-out 0.3s backwards; }
@keyframes wlt-draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@media (prefers-reduced-motion: reduce) { .wlt-badge, .wlt-check { animation: none; } }
`;

export interface WalletDetail {
  label: string;
  value: string;
}

/**
 * Takes a dialog's place once an action has worked, as the booking card does:
 * the badge zooms in, the check draws and the details slide up. Pass the
 * buttons (Done, Back) as children. Render it inside a `Dialog`.
 */
export function WalletSuccess({
  title,
  description,
  details,
  children,
}: {
  title: string;
  description?: React.ReactNode;
  details?: WalletDetail[];
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    node.focus({ preventScroll: true });
    arriveIn(node, 260);
  }, []);

  return (
    <div ref={ref} role="status" tabIndex={-1} className="flex flex-col items-center px-6 pb-6 pt-8 text-center outline-none sm:pt-10">
      <style>{SUCCESS_CSS}</style>
      <svg viewBox="0 0 24 24" aria-hidden className="wlt-badge size-24 text-primary">
        <path
          fill="currentColor"
          d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"
        />
        <path
          d="m8.5 12.2 2.4 2.4 4.6-4.9"
          fill="none"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          className="wlt-check stroke-primary-foreground"
        />
      </svg>
      <div data-arrive="" className="mt-4 min-w-0">
        <DialogTitle className="text-xl">{title}</DialogTitle>
        {description && <DialogDescription className="mt-1.5 truncate">{description}</DialogDescription>}
      </div>
      {details && details.length > 0 && (
        <div data-arrive="" className="mt-5 grid w-full grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] gap-3">
          {details.map((detail) => (
            <div key={detail.label} className={cn("min-w-0 rounded-2xl p-3 text-left", WALLET_WELL)}>
              <span className="block text-xs text-muted-foreground">{detail.label}</span>
              <span className="mt-0.5 block truncate text-sm font-medium tabular-nums text-foreground">{detail.value}</span>
            </div>
          ))}
        </div>
      )}
      <div data-arrive="" className="mt-5 flex w-full gap-3 [&>*]:min-w-0 [&>*]:flex-1">
        {children}
      </div>
    </div>
  );
}
