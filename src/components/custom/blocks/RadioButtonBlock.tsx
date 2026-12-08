"use client";

import * as React from "react";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { CheckIcon } from "@/components/custom/ui/animated-icons";
import { BrandMark, type BrandMarkName } from "@/components/custom/ui/brand-marks";

export type RadioButtonLayout = "list" | "grid" | "inline";

export interface RadioButtonOption {
  value: string;
  label: string;
  /** A second line under the label. Not shown in the `inline` layout. */
  description?: string;
  /** The value on the right, such as a price. Not shown in the `inline` layout. */
  meta?: string;
  /** A small unit under `meta`, such as "per month". */
  metaNote?: string;
  /** A highlight chip beside the label, such as "Save 20%". */
  badge?: string;
  /** A built-in mark name (`"visa"`, `"react"`, …) or any element, such as your own logo. */
  logo?: BrandMarkName | React.ReactNode;
  disabled?: boolean;
}

export interface RadioButtonGroupProps {
  /** `list` stacks rows in a tray, `grid` lays out tiles, `inline` is a compact switch. Default `list`. */
  layout?: RadioButtonLayout;
  /** Tiles per row on wider screens in the `grid` layout. Default 3. */
  columns?: 2 | 3;
  /** A heading above the options. Also names the group for assistive tech. */
  label?: string;
  /** Helper text under the heading. */
  description?: string;
  options: RadioButtonOption[];
  /** Controlled selected value. */
  value?: string;
  /** Initial value when uncontrolled. Falls back to the first enabled option. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Disables every option. */
  disabled?: boolean;
  /** Accessible name when there is no visible `label`. */
  ariaLabel?: string;
  className?: string;
}

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** One lookup per layout: the tray, the sliding shape, the hover shape and each option. */
const LAYOUTS = {
  list: {
    track:
      "flex flex-col gap-0.5 rounded-[1.75rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    pill: "z-0 rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50",
    hover: "rounded-[1.25rem] bg-foreground/[0.06]",
    option: "w-full gap-3 rounded-[1.25rem] px-2.5 py-2.5 sm:px-3.5 sm:py-3",
  },
  grid: {
    track: "grid gap-2.5 sm:gap-3",
    pill: "z-20 rounded-[1.25rem] bg-primary/[0.04] ring-2 ring-primary/35",
    hover: "",
    option:
      "flex-col items-stretch gap-3 rounded-[1.25rem] bg-card p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:bg-muted/50 sm:p-4",
  },
  inline: {
    track:
      "inline-flex max-w-full rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
    pill: "z-0 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
    hover: "rounded-full bg-foreground/[0.06]",
    option: "shrink-0 gap-2 rounded-full px-3 py-1.5 sm:px-3.5 sm:py-2",
  },
} satisfies Record<RadioButtonLayout, Record<string, string>>;

const GRID_COLUMNS = {
  2: "grid-cols-1 min-[420px]:grid-cols-2",
  3: "grid-cols-2 sm:grid-cols-3",
} as const;

const useIsoLayoutEffect = typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

type Box = { x: number; y: number; w: number; h: number };

/** Entrance keyframes by `data-arrive` kind. Every one clears its blur when it ends. */
const ARRIVE: Record<string, [Keyframe, Keyframe]> = {
  y: [
    { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
    { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
  ],
  x: [
    { opacity: 0, transform: "translateX(-14px)", filter: "blur(10px)" },
    { opacity: 1, transform: "translateX(0)", filter: "blur(0px)" },
  ],
  pop: [
    { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
    { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
  ],
  fade: [{ opacity: 0 }, { opacity: 1 }],
};

function Logo({ logo, className }: { logo: RadioButtonOption["logo"]; className?: string }) {
  if (typeof logo === "string") return <BrandMark name={logo as BrandMarkName} className={className} />;
  return <>{logo}</>;
}

function Indicator({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-5 shrink-0 place-items-center rounded-full transition-[background-color,box-shadow] duration-500",
        SOFT,
        checked
          ? "bg-primary text-primary-foreground shadow-[0_2px_6px_-2px_color-mix(in_oklab,var(--primary)_55%,transparent)]"
          : "bg-[#EFEFED] shadow-[inset_0_1px_2px_rgba(0,0,0,0.12)] dark:bg-background/70",
      )}
    >
      <span
        className={cn(
          "grid place-items-center transition-[opacity,scale,filter] duration-500",
          SOFT,
          checked ? "scale-100 opacity-100 [filter:none]" : "scale-50 opacity-0 [filter:blur(3px)]",
        )}
      >
        <CheckIcon key={checked ? "on" : "off"} animateOnMount={checked} strokeWidth={3} className="size-3" />
      </span>
    </span>
  );
}

function Mark({ logo, chip }: { logo: RadioButtonOption["logo"]; chip: boolean }) {
  if (!logo) return null;
  if (!chip) return <Logo logo={logo} className="size-4 shrink-0" />;
  return (
    <span
      data-arrive="x"
      className="grid size-9 shrink-0 place-items-center rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_4px_10px_-6px_rgba(0,0,0,0.18)] sm:size-10"
    >
      <Logo logo={logo} className="size-5 sm:size-6" />
    </span>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full bg-primary/10 px-2 py-0.5 text-[10px] font-medium text-primary sm:text-[11px]">
      {children}
    </span>
  );
}

function OptionBody({ layout, option, checked }: { layout: RadioButtonLayout; option: RadioButtonOption; checked: boolean }) {
  if (layout === "inline") {
    return (
      <>
        <Mark logo={option.logo} chip={false} />
        <span className="whitespace-nowrap text-[13px] font-medium sm:text-sm">{option.label}</span>
      </>
    );
  }

  const text = (
    <span className="min-w-0 flex-1">
      <span data-arrive="x" className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-[13px] font-medium text-foreground sm:text-sm">{option.label}</span>
        {option.badge ? <Badge>{option.badge}</Badge> : null}
      </span>
      {option.description ? (
        <span data-arrive="x" className="mt-0.5 block text-[11px] leading-snug text-muted-foreground sm:text-xs">
          {option.description}
        </span>
      ) : null}
    </span>
  );
  const meta = option.meta ? (
    <span data-arrive="x" className="shrink-0 text-right">
      <span className="block text-[13px] font-medium tabular-nums text-foreground sm:text-sm">{option.meta}</span>
      {option.metaNote ? <span className="block text-[11px] text-muted-foreground sm:text-xs">{option.metaNote}</span> : null}
    </span>
  ) : null;
  const indicator = (
    <span data-arrive="x" className="shrink-0">
      <Indicator checked={checked} />
    </span>
  );

  if (layout === "grid") {
    return (
      <>
        <span className="flex items-start justify-between">
          {option.logo ? <Mark logo={option.logo} chip /> : <span />}
          {indicator}
        </span>
        <span className="flex flex-col gap-1">
          {text}
          {meta ? <span className="mt-1 text-left">{meta}</span> : null}
        </span>
      </>
    );
  }

  return (
    <>
      <Mark logo={option.logo} chip />
      {text}
      {meta}
      {indicator}
    </>
  );
}

export const RadioButtonGroup = React.forwardRef<HTMLDivElement, RadioButtonGroupProps>(function RadioButtonGroup(
  { layout = "list", columns = 3, label, description, options, value, defaultValue, onValueChange, disabled = false, ariaLabel, className },
  ref,
) {
  const L = LAYOUTS[layout];
  const labelId = React.useId();
  const firstEnabled = options.find((o) => !o.disabled)?.value;
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue ?? firstEnabled ?? "");
  const selected = isControlled ? value : internal;

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const trackRef = React.useRef<HTMLDivElement | null>(null);
  const itemRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const hover = useHoverPill<HTMLDivElement>();
  const [box, setBox] = React.useState<Box | null>(null);
  const [settled, setSettled] = React.useState(false);

  const setRoot = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  const choose = (opt: RadioButtonOption) => {
    if (disabled || opt.disabled || opt.value === selected) return;
    if (!isControlled) setInternal(opt.value);
    onValueChange?.(opt.value);
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const forward = e.key === "ArrowDown" || e.key === "ArrowRight";
    const back = e.key === "ArrowUp" || e.key === "ArrowLeft";
    if (!forward && !back && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const step = forward ? 1 : -1;
    const start = e.key === "Home" ? -1 : e.key === "End" ? options.length : index;
    const dir = e.key === "Home" ? 1 : e.key === "End" ? -1 : step;
    for (let i = 1; i <= options.length; i++) {
      const next = options[(((start + dir * i) % options.length) + options.length) % options.length];
      if (next && !next.disabled) {
        choose(next);
        itemRefs.current[next.value]?.focus();
        break;
      }
    }
  };

  // The selection shape follows the chosen option's box, so it slides instead of swapping.
  const measure = React.useCallback(() => {
    const el = itemRefs.current[selected];
    const next = el ? { x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight } : null;
    // Keep the same object when nothing moved, so an inline `options` literal cannot loop.
    setBox((prev) => (prev && next && prev.x === next.x && prev.y === next.y && prev.w === next.w && prev.h === next.h ? prev : next));
  }, [selected]);

  useIsoLayoutEffect(() => {
    measure();
    const frame = requestAnimationFrame(() => setSettled(true));
    return () => cancelAnimationFrame(frame);
  }, [measure, options, layout, columns]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    Object.values(itemRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, [measure, options, layout]);

  // First load: the heading, then each row top to bottom, its cells left to right.
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion() || typeof root.animate !== "function") return;
    const running: Animation[] = [];
    const play = (el: Element, delay: number) => {
      const kind = (el as HTMLElement).dataset.arrive ?? "y";
      const frames = ARRIVE[kind] ?? ARRIVE.y;
      running.push(
        el.animate(frames, {
          duration: 450,
          delay,
          easing: "cubic-bezier(0.215, 0.61, 0.355, 1)",
          fill: "backwards",
        }),
      );
    };
    root.querySelectorAll(":scope > [data-arrive]").forEach((el, i) => play(el, i * 55));
    root.querySelectorAll("[data-row]").forEach((row, r) => {
      const start = 120 + r * 60;
      const own = (row as HTMLElement).dataset.arrive;
      if (own) play(row, start);
      row.querySelectorAll("[data-arrive]").forEach((cell, c) => play(cell, start + c * 55));
    });
    root.querySelectorAll("[data-pill-shape]").forEach((el) => play(el, 120));
    return () => running.forEach((a) => a.cancel());
  }, []);

  const showHover = layout !== "grid";
  const tabStop = options.some((o) => o.value === selected && !o.disabled) ? selected : firstEnabled;

  return (
    <div ref={setRoot} className={cn("w-full", layout === "inline" && "w-fit max-w-full", className)}>
      {label || description ? (
        <div data-arrive="y" className="mb-3 px-1 sm:mb-4">
          {label ? (
            <p id={labelId} className="text-[13px] font-medium text-foreground sm:text-sm">
              {label}
            </p>
          ) : null}
          {description ? <p className="mt-0.5 text-[11px] text-muted-foreground sm:text-xs">{description}</p> : null}
        </div>
      ) : null}
      <div
        {...(showHover ? hover.containerProps : null)}
        ref={trackRef}
        role="radiogroup"
        aria-labelledby={label ? labelId : undefined}
        aria-label={label ? undefined : (ariaLabel ?? "Options")}
        aria-disabled={disabled || undefined}
        className={cn("relative", L.track, layout === "grid" && GRID_COLUMNS[columns], disabled && "opacity-60")}
      >
        {showHover ? (
          <span ref={hover.pillRef} aria-hidden className={cn("pointer-events-none absolute left-0 top-0 opacity-0", L.hover)} />
        ) : null}
        <span
          aria-hidden
          data-pill-shape=""
          style={{
            transform: box ? `translate(${box.x}px, ${box.y}px)` : undefined,
            width: box?.w,
            height: box?.h,
          }}
          className={cn(
            "pointer-events-none absolute left-0 top-0 transition-[transform,width,height,opacity] motion-reduce:transition-none",
            SOFT,
            settled ? "duration-700" : "duration-0",
            box ? "opacity-100" : "opacity-0",
            L.pill,
          )}
        />
        {options.map((option, index) => {
          const checked = option.value === selected;
          const off = disabled || option.disabled;
          return (
            <button
              key={option.value}
              ref={(node) => {
                itemRefs.current[option.value] = node;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              aria-disabled={off || undefined}
              tabIndex={option.value === tabStop ? 0 : -1}
              data-row=""
              data-arrive={layout === "inline" ? "pop" : undefined}
              data-pill={off || layout === "grid" ? undefined : ""}
              onClick={() => choose(option)}
              onKeyDown={(e) => onKeyDown(e, index)}
              className={cn(
                "relative z-10 flex items-center text-left outline-none transition-[color,background-color,scale,opacity] duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60 active:scale-[0.98] motion-reduce:transition-none",
                SOFT,
                L.option,
                layout === "inline" && (checked ? "text-foreground" : "text-muted-foreground hover:text-foreground"),
                option.disabled && !disabled && "opacity-55",
                off ? "cursor-not-allowed active:scale-100" : "cursor-pointer",
              )}
            >
              <OptionBody layout={layout} option={option} checked={checked} />
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default RadioButtonGroup;
