"use client";

import { cn } from "@/lib/utils";
import { blurIn, useHoverPill, useSwapBlur } from "@/lib/animate";
import {
  CheckIcon,
  CircleAlertIcon,
  EyeIcon,
  EyeOffIcon,
  SparklesIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import React, {
  forwardRef,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

export type InputColor = "primary" | "lavender" | "indigo" | "rose" | "emerald" | "zinc" | string;
export type InputVariant =
  /** A flat #F6F7F6 field: no border, a light translucent focus ring. For white surfaces and modals. */
  | "default"
  /** A gray well sitting inside a white, shadowed pill. */
  | "soft"
  /** A taller white shadowed pill whose label floats up from the placeholder spot. */
  | "floating"
  /** A white shadowed pill with a live strength meter and rule chips. */
  | "password-strength"
  /** No surface at all, for dropping into a surface you already have. */
  | "bare";
export type InputSize = "xs" | "sm" | "md" | "lg";

export interface InputBlockProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "color" | "type"> {
  type?: "text" | "password" | "email" | "number" | "search" | "tel" | "url";
  variant?: InputVariant;
  /** Focus colour. A theme token name, a named colour or any CSS colour. Default: your `--primary`. */
  color?: InputColor;
  inputSize?: InputSize;
  label?: string;
  helperText?: string;
  /** Turns the field red and replaces the helper text. Wired to `aria-invalid` and `aria-describedby`. */
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** Shows a clear button while the field has text. */
  clearable?: boolean;
  /** Shows a live character count (`12/80` when `maxLength` is set). */
  showCount?: boolean;
  /**
   * Autocomplete. Focusing the field lists these, typing narrows the list,
   * and choosing one writes it into the field, so your `onChange` fires as if
   * it had been typed.
   */
  suggestions?: string[];
  /** Fired after a suggestion is written into the field. */
  onSuggestionSelect?: (value: string) => void;
  /** Best matches shown once the user has typed (default 5). */
  maxSuggestions?: number;
}

/* ------------------------------------------------------------------ */
/* Design tokens                                                      */
/* ------------------------------------------------------------------ */

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SHADOW_SURFACE =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const SHADOW_TRAY =
  "hover:shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SHADOW_RAISED = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const FIELD_BG = "bg-[#F6F7F6] dark:bg-background/50";

const SIZES = {
  xs: {
    well: "h-[23px]",
    floating: "h-12",
    lift: "[--lift:1.25rem]",
    text: "text-[10px]",
    pad: "px-2",
    soft: "p-0.5",
  },
  sm: {
    well: "h-8 sm:h-9",
    floating: "h-11 sm:h-12",
    lift: "[--lift:1.35rem] sm:[--lift:1.5rem]",
    text: "text-xs sm:text-[13px]",
    pad: "px-3.5",
    soft: "p-1",
  },
  md: {
    well: "h-10",
    floating: "h-12 sm:h-13",
    lift: "[--lift:1.5rem] sm:[--lift:1.65rem]",
    text: "text-[13px] sm:text-sm",
    pad: "px-3.5",
    soft: "p-1",
  },
  lg: {
    well: "h-11 sm:h-12",
    floating: "h-14 sm:h-16",
    lift: "[--lift:1.75rem] sm:[--lift:2rem]",
    text: "text-sm sm:text-base",
    pad: "px-4 sm:px-5",
    soft: "p-1",
  },
} satisfies Record<InputSize, Record<string, string>>;

const NAMED_COLORS: Record<string, string> = {
  primary: "var(--primary)",
  lavender: "#9b8afb",
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  zinc: "#71717a",
};

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

// The nearest ancestor that clips overflow (a modal, a scroll pane). That box,
// not the viewport, is what would crop the suggestion list, so it decides
// whether the list opens up or down.
const getClippingRect = (el: HTMLElement): DOMRect | null => {
  let node = el.parentElement;
  while (node && node !== document.body) {
    if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(node).overflowY)) {
      return node.getBoundingClientRect();
    }
    node = node.parentElement;
  }
  return null;
};

// Writes through the native setter and fires an `input` event, so React's own
// onChange runs for controlled and uncontrolled inputs alike.
const writeInputValue = (input: HTMLInputElement, value: string) => {
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, value);
  input.dispatchEvent(new Event("input", { bubbles: true }));
};

function bestMatches(items: string[], query: string, limit: number) {
  const rank = (item: string) => {
    const at = item.toLowerCase().indexOf(query);
    if (at < 0) return -1;
    return at === 0 ? 0 : /\s/.test(item[at - 1] ?? "") ? 1 : 2;
  };
  const ranked = items
    .map((item) => ({ item, r: rank(item) }))
    .filter((x) => x.r >= 0)
    .sort((a, b) => a.r - b.r || a.item.length - b.item.length)
    .map((x) => x.item);
  return ranked.length === 1 && ranked[0]!.toLowerCase() === query ? [] : ranked.slice(0, limit);
}

function SuggestionText({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  const at = q ? text.toLowerCase().indexOf(q.toLowerCase()) : -1;
  if (at < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, at)}
      <span className="font-semibold text-foreground">{text.slice(at, at + q.length)}</span>
      {text.slice(at + q.length)}
    </>
  );
}

const RULES = [
  { id: "length", label: "12+ characters", test: (v: string) => v.length >= 12 },
  { id: "case", label: "Upper & lower case", test: (v: string) => /[a-z]/.test(v) && /[A-Z]/.test(v) },
  { id: "number", label: "A number", test: (v: string) => /\d/.test(v) },
  { id: "symbol", label: "A symbol", test: (v: string) => /[^A-Za-z0-9]/.test(v) },
] as const;

const GUESSABLE =
  /(password|qwerty|123456|letmein|admin|welcome|0123|1234|2345|3456|4567|5678|6789|abcd|bcde|cdef|defg|qwer|wert|erty|asdf)/i;

const TONES = [
  { label: "Empty", fill: "bg-transparent", text: "text-muted-foreground" },
  { label: "Weak", fill: "bg-destructive", text: "text-destructive" },
  { label: "Fair", fill: "bg-amber-500", text: "text-amber-600 dark:text-amber-400" },
  { label: "Good", fill: "bg-emerald-400", text: "text-emerald-600 dark:text-emerald-400" },
  { label: "Strong", fill: "bg-emerald-500", text: "text-emerald-600 dark:text-emerald-400" },
] as const;

function rate(pw: string) {
  const rules = RULES.map((r) => ({ ...r, met: r.test(pw) }));
  const guessable = pw.length > 0 && (GUESSABLE.test(pw) || /(.)\1{3,}/.test(pw));
  const passed = rules.filter((r) => r.met).length;
  const score = pw.length === 0 ? 0 : guessable ? 1 : Math.max(1, passed);
  return { rules, guessable, score, tone: TONES[score] ?? TONES[4] };
}

function generatePassword(length = 16): string {
  const pools = ["ABCDEFGHJKLMNPQRSTUVWXYZ", "abcdefghijkmnopqrstuvwxyz", "23456789", "!@#$%^&*()-_=+?"];
  const pick = (pool: string) => {
    const buf = new Uint32Array(1);
    crypto.getRandomValues(buf);
    return pool[buf[0]! % pool.length]!;
  };
  const chars = pools.flatMap((p) => [pick(p), pick(p)]);
  while (chars.length < length) chars.push(pick(pools.join("")));
  for (let i = chars.length - 1; i > 0; i--) {
    const j = Math.floor((crypto.getRandomValues(new Uint32Array(1))[0]! / 2 ** 32) * (i + 1));
    [chars[i], chars[j]] = [chars[j]!, chars[i]!];
  }
  const out = chars.join("");
  return GUESSABLE.test(out) || /(.)\1{3,}/.test(out) ? generatePassword(length) : out;
}

/* ------------------------------------------------------------------ */
/* Password strength panel                                            */
/* ------------------------------------------------------------------ */

function StrengthPanel({
  value,
  open,
  onGenerate,
}: {
  value: string;
  open: boolean;
  onGenerate: () => void;
}) {
  const { rules, guessable, score, tone } = rate(value);
  const labelRef = useRef<HTMLDivElement>(null);
  const status = guessable ? "guessable" : tone.label;
  useSwapBlur(labelRef, status, 0, 1.7);

  return (
    <div
      aria-hidden={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-700 motion-reduce:transition-none",
        SOFT,
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
    >
      <div className="overflow-hidden">
        <div className={cn("mt-1.5 flex flex-col gap-3 rounded-[1.25rem] p-3 sm:p-4", WELL)}>
          <div className="flex items-center gap-3">
            <div
              role="meter"
              aria-label="Password strength"
              aria-valuemin={0}
              aria-valuemax={4}
              aria-valuenow={score}
              aria-valuetext={tone.label}
              className="grid flex-1 grid-cols-4 gap-1.5"
            >
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="relative h-1.5 overflow-hidden rounded-full bg-foreground/10">
                  <span
                    className={cn(
                      "absolute inset-0 origin-left rounded-full transition-[translate,scale,background-color] duration-700 motion-reduce:transition-none",
                      SOFT,
                      tone.fill,
                      i < score ? "scale-x-100" : "scale-x-0",
                    )}
                    style={{ transitionDelay: `${i * 60}ms` }}
                  />
                </span>
              ))}
            </div>
            <div ref={labelRef} className="min-w-[3.25rem] text-right text-xs font-medium sm:text-[13px]">
              <span data-swap className={cn("inline-block transition-colors duration-500", tone.text)}>
                {guessable ? "Too common" : tone.label}
              </span>
            </div>
          </div>

          <ul className="grid grid-cols-1 gap-1.5 min-[420px]:grid-cols-2">
            {rules.map((rule) => (
              <li
                key={rule.id}
                className={cn(
                  "flex items-center gap-2 rounded-full bg-card px-2.5 py-1.5 text-[11px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-colors duration-500 sm:text-xs",
                  rule.met ? "text-foreground" : "text-muted-foreground",
                )}
              >
                <span
                  className={cn(
                    "grid size-4 shrink-0 place-items-center rounded-full transition-[background-color,color] duration-500",
                    SOFT,
                    rule.met ? "bg-emerald-500 text-white" : "bg-foreground/10 text-transparent",
                  )}
                >
                  <CheckIcon className="size-2.5" strokeWidth={3} animated={false} />
                </span>
                {rule.label}
              </li>
            ))}
          </ul>

          <button
            type="button"
            tabIndex={open ? 0 : -1}
            onClick={onGenerate}
            className={cn(
              "inline-flex h-9 items-center justify-center gap-2 self-start rounded-full bg-card px-3.5 text-xs font-medium text-foreground",
              "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[translate,scale,box-shadow] duration-500 motion-reduce:transition-none",
              SOFT,
              "hover:shadow-[0_1px_2px_rgba(0,0,0,0.06),0_10px_20px_-8px_rgba(0,0,0,0.22)] active:scale-[0.98]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-[13px]",
            )}
          >
            <SparklesIcon className="size-3.5 sm:size-4" />
            Generate a strong password
          </button>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Input                                                              */
/* ------------------------------------------------------------------ */

export const InputBlock = forwardRef<HTMLInputElement, InputBlockProps>(
  (
    {
      type = "text",
      variant = "default",
      color = "primary",
      inputSize = "md",
      label,
      helperText,
      error,
      leftIcon,
      rightIcon,
      clearable = false,
      showCount = false,
      suggestions,
      onSuggestionSelect,
      maxSuggestions = 5,
      disabled = false,
      className,
      id,
      value,
      defaultValue,
      placeholder,
      maxLength,
      onChange,
      onFocus,
      onKeyDown,
      onClick,
      ...props
    },
    forwardedRef,
  ) => {
    const autoId = useId();
    const fieldId = id ?? `input-${autoId}`;
    const messageId = `${fieldId}-message`;
    const listId = `${fieldId}-list`;

    const inputRef = useRef<HTMLInputElement | null>(null);
    const setRefs = (node: HTMLInputElement | null) => {
      inputRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    const isStrength = variant === "password-strength";
    const isFloating = variant === "floating";
    const isSoft = variant === "soft";
    const isDefault = variant === "default";
    const isBare = variant === "bare";
    const isPassword = isStrength || type === "password";
    const hasList = !!suggestions?.length && !isPassword;
    const size = SIZES[inputSize];

    // Current text, for the clear button, the count, the strength meter and
    // suggestion filtering. The input itself stays the source of truth.
    const controlled = value !== undefined;
    const [typed, setTyped] = useState(String(defaultValue ?? ""));
    const current = controlled ? String(value ?? "") : typed;

    const [focused, setFocused] = useState(false);
    const [reveal, setReveal] = useState(false);
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(-1);
    const [up, setUp] = useState(false);

    const rootRef = useRef<HTMLDivElement>(null);
    const wrapRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLUListElement>(null);
    const messageRef = useRef<HTMLDivElement>(null);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLUListElement>();

    const query = current.trim().toLowerCase();
    // Nothing until the user types; then the best few: prefix matches first,
    // then word starts, then anywhere. An exact match alone needs no list.
    const matches = hasList && query ? bestMatches(suggestions!, query, maxSuggestions) : [];
    const listOpen = hasList && open && focused && matches.length > 0;

    // Keep the last message while its row collapses, so the text does not
    // vanish before the space does.
    const [lastMessage, setLastMessage] = useState<{ text: string; isError: boolean } | null>(null);
    const liveMessage = error || helperText ? { text: error ?? helperText ?? "", isError: !!error } : null;
    if (liveMessage && (lastMessage?.text !== liveMessage.text || lastMessage.isError !== liveMessage.isError)) {
      setLastMessage(liveMessage);
    }
    const message = liveMessage;
    const shown = liveMessage ?? lastMessage;
    const showCountRow = showCount;
    const rowOpen = !!message || showCountRow;
    useSwapBlur(messageRef, error ?? helperText ?? "", 0, 1.7);

    // Open up when the list would not fit below inside its clipping box.
    useLayoutEffect(() => {
      if (!listOpen || !wrapRef.current) return;
      const rect = wrapRef.current.getBoundingClientRect();
      const clip = getClippingRect(wrapRef.current);
      const below = (clip ? clip.bottom : window.innerHeight) - rect.bottom;
      const above = rect.top - (clip ? clip.top : 0);
      const need = Math.min(maxSuggestions, matches.length) * 40 + 52;
      setUp(below < need && above > below);
    }, [listOpen, matches.length, maxSuggestions]);

    // Rows blur in, one after another, each time the list opens.
    const wasOpen = useRef(false);
    useLayoutEffect(() => {
      if (listOpen && !wasOpen.current && listRef.current) {
        blurIn(Array.from(listRef.current.querySelectorAll<HTMLElement>("[data-pill]")).slice(0, maxSuggestions), 28, 60, 1.7);
      }
      if (!listOpen) hide();
      wasOpen.current = listOpen;
    }, [listOpen, maxSuggestions, hide]);

    // Keyboard moves the sliding pill the same way the pointer does.
    useLayoutEffect(() => {
      if (!listOpen || active < 0) return;
      const row = listRef.current?.children[active + 1] as HTMLElement | undefined;
      row?.scrollIntoView({ block: "nearest" });
      row?.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
    }, [active, listOpen]);

    const pick = (text: string) => {
      const input = inputRef.current;
      if (!input) return;
      writeInputValue(input, text);
      onSuggestionSelect?.(text);
      setOpen(false);
      setActive(-1);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(e);
      if (e.defaultPrevented || !hasList) return;
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        if (!matches.length) return;
        e.preventDefault();
        if (!listOpen) return setOpen(true);
        const step = e.key === "ArrowDown" ? 1 : -1;
        setActive((a) => (a + step + matches.length) % matches.length);
      } else if (e.key === "Enter" && listOpen && active >= 0) {
        e.preventDefault();
        pick(matches[active]!);
      } else if (e.key === "Escape" && listOpen) {
        e.preventDefault();
        setOpen(false);
      } else if (e.key === "Tab") {
        setOpen(false);
      }
    };

    const clear = () => {
      const input = inputRef.current;
      if (!input) return;
      writeInputValue(input, "");
      input.focus();
    };

    const generate = () => {
      const input = inputRef.current;
      if (!input) return;
      writeInputValue(input, generatePassword(16));
      setReveal(true);
      input.focus();
    };

    const accent = NAMED_COLORS[color] ?? color;
    const hasError = !!error;
    const canClear = clearable && !isPassword && current.length > 0 && !disabled && !props.readOnly;

    /* ---- surface (the lit shape) ---- */
    const radius = "rounded-full";
    const ring = hasError
      ? "ring-4 ring-destructive/15"
      : isSoft
        ? ""
        : focused
          ? "ring-4 ring-[color-mix(in_oklab,var(--field-accent)_14%,transparent)]"
          : "ring-1 ring-[#F7F7F6] dark:ring-border/60";
    const shadow = hasError || focused ? SHADOW_RAISED : cn(SHADOW_SURFACE, !disabled && SHADOW_TRAY);
    // The default look is a flat #F6F7F6 field: no border, and a ring that only
    // appears on focus, tinted and translucent so it never reads as a solid line.
    const flatRing = hasError
      ? "ring-4 ring-destructive/15"
      : focused
        ? "ring-4 ring-[color-mix(in_oklab,var(--field-accent)_14%,transparent)]"
        : "ring-0";
    const surface = isBare
      ? ""
      : isDefault
        ? cn("transition-shadow duration-300 motion-reduce:transition-none", SOFT, radius, FIELD_BG, flatRing)
        : cn(
            "bg-card transition-shadow duration-500 motion-reduce:transition-none",
            SOFT,
            radius,
            ring,
            shadow,
            isSoft && size.soft,
          );

    /* ---- well (what holds the content) ---- */
    const well = cn(
      "flex w-full min-w-0 items-center gap-2.5",
      isFloating ? size.floating : size.well,
      "rounded-full",
      isBare ? "px-2" : size.pad,
      isFloating && "pl-5 sm:pl-6",
      isSoft &&
        cn(
          "transition-colors duration-500 motion-reduce:transition-none",
          SOFT,
          focused
            ? "bg-[#EFEFED] dark:bg-background/70"
            : "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70",
        ),
    );

    const slotClass = cn(
      "grid shrink-0 place-items-center text-muted-foreground transition-colors duration-500 group-focus-within/field:text-foreground [&>svg]:size-3.5 sm:[&>svg]:size-4",
      inputSize === "xs" && "[&>svg]:size-3 sm:[&>svg]:size-3",
    );
    const buttonClass = cn(
      "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground sm:size-8",
      "transition-[color,background-color,opacity,translate,scale,filter,width,margin] duration-500 motion-reduce:transition-none hover:bg-foreground/[0.06] hover:text-foreground",
      SOFT,
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.96]",
    );

    const describedBy = [message ? messageId : null, props["aria-describedby"]].filter(Boolean).join(" ") || undefined;

    return (
      <div
        ref={rootRef}
        data-variant={variant}
        style={{ "--field-accent": accent } as React.CSSProperties}
        onFocus={() => setFocused(true)}
        onBlur={(e) => {
          if (rootRef.current?.contains(e.relatedTarget as Node | null)) return;
          setFocused(false);
          setOpen(false);
        }}
        className={cn(
          "group/field flex w-full min-w-0 flex-col gap-1.5",
          disabled && "opacity-60",
          className,
        )}
      >
        {label && !isFloating && (
          <label
            htmlFor={fieldId}
            className={cn(
              "px-1 text-xs font-medium transition-colors duration-500 sm:text-[13px]",
              focused && !hasError ? "text-[var(--field-accent)]" : "text-foreground",
            )}
          >
            {label}
          </label>
        )}

        <div ref={wrapRef} className="relative">
          <div className={surface}>
            <div className={well}>
              {leftIcon && <span className={slotClass}>{leftIcon}</span>}

              <div className="relative h-full min-w-0 flex-1">
                <input
                  {...props}
                  ref={setRefs}
                  id={fieldId}
                  type={isPassword ? (reveal ? "text" : "password") : type}
                  disabled={disabled}
                  value={value}
                  defaultValue={defaultValue}
                  maxLength={maxLength}
                  placeholder={isFloating ? (placeholder ?? " ") : placeholder}
                  role={hasList ? "combobox" : props.role}
                  aria-invalid={hasError ? true : props["aria-invalid"]}
                  aria-describedby={describedBy}
                  aria-autocomplete={hasList ? "list" : undefined}
                  aria-expanded={hasList ? listOpen : undefined}
                  aria-controls={hasList ? listId : undefined}
                  aria-activedescendant={listOpen && active >= 0 ? `${fieldId}-opt-${active}` : undefined}
                  autoComplete={hasList ? "off" : props.autoComplete}
                  onChange={(e) => {
                    if (!controlled) setTyped(e.target.value);
                    onChange?.(e);
                    if (hasList) {
                      setOpen(true);
                      setActive(-1);
                    }
                  }}
                  onFocus={(e) => {
                    onFocus?.(e);
                    if (hasList) setOpen(true);
                  }}
                  onClick={(e) => {
                    onClick?.(e);
                    if (hasList) setOpen(true);
                  }}
                  onKeyDown={handleKeyDown}
                  className={cn(
                    "peer h-full w-full min-w-0 bg-transparent text-foreground outline-none",
                    "placeholder:text-muted-foreground/70 disabled:cursor-not-allowed",
                    size.text,
                    "[&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none",
                    isFloating &&
                      "placeholder:opacity-0 placeholder:transition-opacity placeholder:duration-500 focus:placeholder:opacity-100",
                  )}
                />
                {isFloating && label && (
                  <label
                    htmlFor={fieldId}
                    className={cn(
                      "pointer-events-none absolute -left-1.5 top-1/2 origin-left -translate-y-1/2 rounded-full bg-card px-1.5 text-muted-foreground",
                      "transition-[translate,scale,color] duration-500 motion-reduce:transition-none",
                      SOFT,
                      size.text,
                      size.lift,
                      "peer-focus:-translate-y-[calc(50%+var(--lift))] peer-focus:scale-[0.8] peer-[:not(:placeholder-shown)]:-translate-y-[calc(50%+var(--lift))] peer-[:not(:placeholder-shown)]:scale-[0.8]",
                      hasError ? "text-destructive" : "peer-focus:text-[var(--field-accent)]",
                    )}
                  >
                    {label}
                  </label>
                )}
              </div>

              <button
                type="button"
                aria-label="Clear"
                tabIndex={canClear ? 0 : -1}
                aria-hidden={!canClear}
                onClick={clear}
                className={cn(
                  buttonClass,
                  canClear ? "scale-100 opacity-100 blur-none" : "pointer-events-none -mr-[0.625rem] w-0 scale-75 opacity-0 blur-[3px]",
                )}
              >
                <XIcon className="size-3.5 sm:size-4" />
              </button>

              {rightIcon && <span className={slotClass}>{rightIcon}</span>}

              {isPassword && (
                <button
                  type="button"
                  disabled={disabled}
                  aria-label={reveal ? "Hide password" : "Show password"}
                  aria-pressed={reveal}
                  onClick={() => setReveal((r) => !r)}
                  className={cn(buttonClass, "-mr-1.5")}
                >
                  <span className="relative grid size-4 place-items-center">
                    {[
                      { on: !reveal, node: <EyeIcon key="eye" className="size-4" /> },
                      { on: reveal, node: <EyeOffIcon key="off" className="size-4" /> },
                    ].map(({ on, node }, i) => (
                      <span
                        key={i}
                        className={cn(
                          "absolute inset-0 grid place-items-center transition-[opacity,translate,scale,filter] duration-500 motion-reduce:transition-none",
                          SOFT,
                          on ? "scale-100 opacity-100 blur-none" : "scale-75 opacity-0 blur-[3px]",
                        )}
                      >
                        {node}
                      </span>
                    ))}
                  </span>
                </button>
              )}
            </div>
          </div>

          {hasList && (
            <div
              className={cn(
                "absolute inset-x-0 z-30 rounded-[1.25rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60",
                "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
                "transition-[opacity,translate,scale,filter,visibility] duration-500 motion-reduce:transition-none",
                SOFT,
                up ? "bottom-full mb-2 origin-bottom" : "top-full mt-2 origin-top",
                listOpen
                  ? "visible translate-y-0 opacity-100 blur-none"
                  : cn("invisible opacity-0 blur-[6px]", up ? "translate-y-2" : "-translate-y-2"),
              )}
            >
              <ul
                {...containerProps}
                ref={listRef}
                id={listId}
                role="listbox"
                aria-label={label ?? "Suggestions"}
                style={{ maxHeight: `${maxSuggestions * 40}px` }}
                className="relative flex flex-col overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <span
                  ref={pillRef}
                  aria-hidden
                  className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0"
                />
                {matches.map((s, i) => (
                  <li
                    key={s}
                    id={`${fieldId}-opt-${i}`}
                    role="option"
                    aria-selected={i === active}
                    data-pill
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => pick(s)}
                    className={cn(
                      "relative z-10 flex h-10 cursor-pointer items-center rounded-xl px-3 transition-colors duration-300",
                      size.text,
                      i === active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <SuggestionText text={s} query={current} />
                  </li>
                ))}
              </ul>
              <div className="mt-1 hidden items-center gap-3 px-3 pb-1 pt-1.5 text-[11px] text-muted-foreground sm:flex">
                <span>↑↓ navigate</span>
                <span>↵ select</span>
                <span className="ml-auto">esc close</span>
              </div>
            </div>
          )}
        </div>

        <div
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-500 motion-reduce:transition-none",
            SOFT,
            rowOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="overflow-hidden">
            <div className="flex items-start justify-between gap-3 px-1 text-[11px] sm:text-xs">
              <div ref={messageRef} className="min-w-0">
                <p
                  id={messageId}
                  data-swap
                  role={hasError ? "alert" : undefined}
                  className={cn(
                    "flex items-start gap-1.5 transition-colors duration-500",
                    shown?.isError ? "text-destructive" : "text-muted-foreground",
                  )}
                >
                  {shown?.isError && (
                    <CircleAlertIcon key={shown.text} animateOnMount className="mt-px size-3.5 shrink-0" />
                  )}
                  <span>{shown?.text}</span>
                </p>
              </div>
              {showCountRow && (
                <span
                  aria-live="off"
                  className={cn(
                    "shrink-0 tabular-nums transition-colors duration-500",
                    maxLength && current.length >= maxLength ? "text-destructive" : "text-muted-foreground",
                  )}
                >
                  {current.length}
                  {maxLength ? `/${maxLength}` : ""}
                </span>
              )}
            </div>
          </div>
        </div>

        {isStrength && <StrengthPanel value={current} open={focused || current.length > 0} onGenerate={generate} />}
      </div>
    );
  },
);
InputBlock.displayName = "InputBlock";
