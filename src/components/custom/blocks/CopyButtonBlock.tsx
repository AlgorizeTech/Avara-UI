"use client";

import { cn } from "@/lib/utils";
import { CheckIcon, CopyIcon, TerminalIcon, XIcon } from "@/components/custom/ui/animated-icons";
import React, { forwardRef, useEffect, useRef, useState } from "react";
import { useCopyToClipboard } from "./copy-button-hooks";

export type { CopyStatus } from "./copy-button-hooks";

// ==========================================
// THEME
// ==========================================
export type CopyButtonColor = "mono" | "primary" | "indigo" | "rose" | "emerald" | "zinc" | string;
/** `chip` is a white pill with the icon in its own round well; it fills with the accent on copy. */
export type CopyButtonVariant = "solid" | "outline" | "ghost" | "soft" | "chip";
export type CopyButtonSize = "sm" | "md" | "lg";

// The lit edge every filled button shares (same as Action Buttons).
const SOLID_SHADOW =
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08),0_0_1px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]";

const mono: Record<string, string> = {
  solid: "bg-foreground text-background hover:bg-foreground/85",
  soft: "bg-[#F7F7F6] text-foreground hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70",
  text: "text-foreground",
  ring: "focus-visible:ring-foreground/25",
};

const colorThemes: Record<string, Record<string, string>> = {
  mono,
  primary: {
    solid: "bg-primary text-primary-foreground hover:bg-primary/90",
    soft: "bg-primary/10 text-primary hover:bg-primary/15",
    text: "text-primary",
    ring: "focus-visible:ring-primary/30",
  },
  indigo: {
    solid: "bg-indigo-600 text-white hover:bg-indigo-700",
    soft: "bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-500/15",
    text: "text-indigo-600 dark:text-indigo-400",
    ring: "focus-visible:ring-indigo-500/30",
  },
  rose: {
    solid: "bg-rose-600 text-white hover:bg-rose-700",
    soft: "bg-rose-500/10 text-rose-600 dark:text-rose-400 hover:bg-rose-500/15",
    text: "text-rose-600 dark:text-rose-400",
    ring: "focus-visible:ring-rose-500/30",
  },
  emerald: {
    solid: "bg-emerald-600 text-white hover:bg-emerald-700",
    soft: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/15",
    text: "text-emerald-600 dark:text-emerald-400",
    ring: "focus-visible:ring-emerald-500/30",
  },
  zinc: mono,
};

const getTheme = (color: string) => {
  if (color.startsWith("#")) {
    return {
      theme: {
        solid: "bg-[var(--copy-color)] text-white hover:opacity-90",
        soft: "bg-[color-mix(in_oklab,var(--copy-color)_12%,transparent)] text-[var(--copy-color)] hover:bg-[color-mix(in_oklab,var(--copy-color)_18%,transparent)]",
        text: "text-[var(--copy-color)]",
        ring: "focus-visible:ring-[color-mix(in_oklab,var(--copy-color)_30%,transparent)]",
      },
      style: { "--copy-color": color } as React.CSSProperties,
    };
  }
  return { theme: colorThemes[color] ?? colorThemes.primary, style: {} };
};

// Keyframes ship inline so the block stays self-contained — no plugin, no
// globals.css entry. Names are prefixed to avoid clashing with app styles.
const KEYFRAMES = `
@keyframes copy-btn-blur-in {
  from { transform: translateY(0.45em); opacity: 0; filter: blur(6px); }
  to { transform: translateY(0); opacity: 1; filter: blur(0); }
}
.copy-btn-in { animation: copy-btn-blur-in 0.4s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
@media (prefers-reduced-motion: reduce) { .copy-btn-in { animation: none; } }`;

// ==========================================
// COPY BUTTON
// ==========================================
export interface CopyButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "value" | "onCopy" | "color"> {
  /** The text that lands on the clipboard. */
  value: string;
  /** Resting label. Omit for an icon-only button. Default "Copy". */
  label?: React.ReactNode;
  /** Label shown after a successful copy. Default "Copied!". */
  copiedLabel?: React.ReactNode;
  /** Label shown when the clipboard write fails. Default "Failed". */
  errorLabel?: React.ReactNode;
  /** Hide the label entirely and render a square icon button. */
  iconOnly?: boolean;
  /** How long the copied state lingers, in ms. Default 2000. */
  timeout?: number;
  variant?: CopyButtonVariant;
  size?: CopyButtonSize;
  /** Theme colour — a preset name or any hex code. Default "primary" (the theme's `--primary`); "mono" is black in light mode and white in dark. */
  color?: CopyButtonColor;
  /** Fires after the clipboard write with the value and whether it succeeded. */
  onCopy?: (value: string, ok: boolean) => void;
}

export const CopyButton = forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    {
      value,
      label = "Copy",
      copiedLabel = "Copied!",
      errorLabel = "Failed",
      iconOnly = false,
      timeout = 2000,
      variant = "solid",
      size = "md",
      color = "primary",
      onCopy,
      className,
      style,
      onClick,
      disabled,
      ...props
    },
    ref,
  ) => {
    const { copy, status } = useCopyToClipboard(timeout);
    const { theme, style: themeStyle } = getTheme(color);
    // No entrance animation on first paint — the pop is for state changes only,
    // so it switches on with the first one (and stays on, so idle pops back too).
    const [interacted, setInteracted] = useState(false);
    if (!interacted && status !== "idle") setInteracted(true);

    const sizes = {
      sm: { btn: "h-8 text-xs gap-1.5", pad: "px-3.5", chipPad: "pl-1 pr-3.5", chip: "size-6", square: "w-8", icon: "size-3.5" },
      md: { btn: "h-10 text-sm gap-2", pad: "px-5", chipPad: "pl-1 pr-5", chip: "size-8", square: "w-10", icon: "size-4" },
      lg: { btn: "h-12 text-sm gap-2.5", pad: "px-7", chipPad: "pl-1.5 pr-6", chip: "size-9", square: "w-12", icon: "size-5" },
    }[size];

    const variants = {
      solid: cn(theme.solid, SOLID_SHADOW),
      soft: theme.soft,
      // Lit by shadow, not outlined.
      outline:
        "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] hover:bg-[#F7F7F6] dark:hover:bg-background/70",
      ghost: "bg-transparent text-foreground hover:bg-[#F7F7F6] dark:hover:bg-background/50",
      chip: "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:bg-[#F7F7F6] dark:hover:bg-background/70",
    };
    const isChip = variant === "chip" && !iconOnly;

    const isCopied = status === "copied";
    const isError = status === "error";
    const currentLabel = isCopied ? copiedLabel : isError ? errorLabel : label;
    const Icon = isCopied ? CheckIcon : isError ? XIcon : CopyIcon;

    return (
      <>
      {/* Keyframes live beside the button, not inside it, so the live region
          and textContent stay clean. */}
      <style>{KEYFRAMES}</style>
      <button
        ref={ref}
        type="button"
        disabled={disabled}
        aria-live="polite"
        aria-label={iconOnly ? (isCopied ? "Copied" : "Copy to clipboard") : undefined}
        data-state={status}
        onClick={(e) => {
          onClick?.(e);
          if (e.defaultPrevented) return;
          void copy(value).then((ok) => onCopy?.(value, ok));
        }}
        className={cn(
          "relative inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full keep-rounded font-medium whitespace-nowrap select-none outline-none focus-visible:ring-4 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
          // Hover is slow and soft; the press stays quick.
          "[transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),color_500ms_cubic-bezier(0.22,1,0.36,1),box-shadow_500ms_cubic-bezier(0.22,1,0.36,1),transform_200ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          sizes.btn,
          iconOnly ? sizes.square : isChip ? sizes.chipPad : sizes.pad,
          variants[variant],
          theme.ring,
          // Success flashes the accent, whatever the resting variant is.
          isCopied && variant !== "solid" && !isChip && cn(theme.text),
          isError && "text-red-600 dark:text-red-400",
          className,
        )}
        style={{ ...themeStyle, ...style }}
        {...props}
      >
        {/* Swapping the element (via key) replays the icon's own motion. The
            chip variant holds it in a round well that fills with the accent. */}
        {isChip ? (
          <span
            className={cn(
              "grid shrink-0 place-items-center rounded-full",
              "[transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),color_500ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              sizes.chip,
              isCopied
                ? theme.solid
                : isError
                  ? "bg-red-500/10 text-red-600 dark:text-red-400"
                  : "bg-[#F7F7F6] text-foreground dark:bg-background/50",
            )}
          >
            <Icon key={status} className={sizes.icon} animateOnMount={interacted} strokeWidth={isCopied ? 3 : 2} />
          </span>
        ) : (
          <Icon
            key={status}
            className={cn(sizes.icon, "shrink-0")}
            animateOnMount={interacted}
            strokeWidth={isCopied ? 3 : 2}
          />
        )}
        {!iconOnly && (
          <span
            key={`label-${status}`}
            className={cn("inline-block", interacted && "copy-btn-in")}
          >
            {currentLabel}
          </span>
        )}
      </button>
      </>
    );
  },
);
CopyButton.displayName = "CopyButton";

// ==========================================
// COPY FIELD (read-only input + button)
// ==========================================
export interface CopyFieldProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color" | "prefix"> {
  /** The text shown in the field and copied by the button. */
  value: string;
  label?: string;
  /** Props forwarded to the embedded button (label, variant, colour…). */
  buttonProps?: Omit<CopyButtonProps, "value">;
  size?: CopyButtonSize;
  color?: CopyButtonColor;
  /** Render the button inside the field's right edge instead of beside it. */
  inset?: boolean;
  /** Select the whole value when the field is clicked. Default true. */
  selectOnClick?: boolean;
  /** Left-side adornment inside the field, e.g. a link icon. */
  prefix?: React.ReactNode;
}

export const CopyField = forwardRef<HTMLDivElement, CopyFieldProps>(
  (
    {
      value,
      label,
      buttonProps,
      size = "md",
      color = "primary",
      inset = false,
      selectOnClick = true,
      prefix,
      className,
      ...props
    },
    ref,
  ) => {
    const heights = { sm: "h-8 text-xs", md: "h-10 text-sm", lg: "h-12 text-base" }[size];
    const { theme, style } = getTheme(color);

    return (
      <div ref={ref} className={cn("flex w-full flex-col gap-1.5", className)} {...props}>
        {label && <span className="text-sm font-medium text-foreground">{label}</span>}
        <div className={cn("flex w-full items-center", inset ? "relative" : "gap-2")}>
          {prefix && !inset && (
            <span className="shrink-0 text-muted-foreground">{prefix}</span>
          )}
          <input
            readOnly
            value={value}
            onClick={selectOnClick ? (e) => e.currentTarget.select() : undefined}
            className={cn(
              "w-full min-w-0 rounded-full keep-rounded bg-[#F7F7F6] px-4 font-mono text-foreground outline-none transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-4 dark:bg-background/50",
              theme.ring,
              heights,
              inset && (size === "sm" ? "pr-10" : size === "lg" ? "pr-14" : "pr-12"),
              prefix && inset && "pl-10",
            )}
            style={style}
          />
          {prefix && inset && (
            <span className="pointer-events-none absolute left-4 text-muted-foreground [&>svg]:w-4 [&>svg]:h-4">
              {prefix}
            </span>
          )}
          <CopyButton
            value={value}
            size={size}
            color={color}
            {...(inset
              ? {
                  iconOnly: true,
                  variant: "ghost" as const,
                  className: cn("absolute right-1", size === "sm" ? "h-6 w-6" : size === "lg" ? "h-10 w-10" : "h-8 w-8"),
                }
              : {})}
            {...buttonProps}
          />
        </div>
      </div>
    );
  },
);
CopyField.displayName = "CopyField";

// ==========================================
// COPY SNIPPET (a command or a few lines, in a tray)
// ==========================================
export interface CopySnippetProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color" | "title"> {
  /** The text shown and copied. One prompt per line. */
  value: string;
  /** Caption in the header. Default "Terminal". */
  title?: React.ReactNode;
  /** Prefix shown before each line; pass "" to hide it. Default "$". */
  prompt?: string;
  color?: CopyButtonColor;
  /** How long the copied wash and confirmation linger, in ms. Default 2000. */
  timeout?: number;
}

export const CopySnippet = forwardRef<HTMLDivElement, CopySnippetProps>(
  ({ value, title = "Terminal", prompt = "$", color = "primary", timeout = 2000, className, ...props }, ref) => {
    const { theme, style } = getTheme(color);
    // The prompts take the accent while the confirmation lingers.
    const [lit, setLit] = useState(false);
    const timer = useRef<number | undefined>(undefined);
    useEffect(() => () => window.clearTimeout(timer.current), []);

    return (
      <div
        ref={ref}
        className={cn(
          "w-full overflow-hidden rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
          className,
        )}
        style={style}
        {...props}
      >
        <div className="flex items-center justify-between gap-3 py-1 pl-3.5 pr-1">
          <span className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
            <TerminalIcon className="size-3.5" /> {title}
          </span>
          <CopyButton
            value={value}
            variant="chip"
            size="sm"
            color={color}
            timeout={timeout}
            onCopy={(_, ok) => {
              setLit(ok);
              window.clearTimeout(timer.current);
              timer.current = window.setTimeout(() => setLit(false), timeout);
            }}
          />
        </div>
        {/* `overflow-auto`, not `overflow-x-auto`: globals.css restyles the bare
            class (it is the docs table wrapper). */}
        <pre
          className={cn(
            "overflow-auto rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3.5 text-[13px] leading-relaxed text-foreground [scrollbar-width:none] dark:bg-background/50",
          )}
        >
          <code className="grid gap-0.5">
            {value.split("\n").map((line, i) => (
              <span key={i} className="flex gap-3">
                {prompt && (
                  <span aria-hidden className={cn("select-none [transition:color_500ms_cubic-bezier(0.22,1,0.36,1)]", lit ? theme.text : "text-muted-foreground")}>
                    {prompt}
                  </span>
                )}
                <span className="min-w-0 whitespace-pre">{line}</span>
              </span>
            ))}
          </code>
        </pre>
      </div>
    );
  },
);
CopySnippet.displayName = "CopySnippet";
