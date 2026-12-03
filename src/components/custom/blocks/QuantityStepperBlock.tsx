"use client";

import { cn } from "@/lib/utils";
import { MinusIcon, PlusIcon } from "@/components/custom/ui/animated-icons";
import React, { useState } from "react";
import {
  CAPTION,
  FOCUS,
  SETTLE,
  SURFACE,
  TRAY,
  WELL,
  WELL_HOVER,
  getThemeStyles,
  type CounterTheme,
} from "./counter-theme";
import { ROLL_KEYFRAMES, Roll } from "./counter-roll";

/** One round stepper button. The accent one is the primary action. */
function StepButton({
  kind,
  accent,
  tone,
  theme,
  onClick,
  disabled,
  className,
}: {
  kind: "inc" | "dec";
  /** Fill with the theme colour instead of a well. */
  accent?: boolean;
  /** `card` sits on a well track, so it lifts as a white button. */
  tone?: "well" | "card";
  theme: CounterTheme;
  onClick: () => void;
  disabled: boolean;
  className?: string;
}) {
  const Icon = kind === "inc" ? PlusIcon : MinusIcon;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={kind === "inc" ? "Increase" : "Decrease"}
      className={cn(
        "inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full",
        "active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
        "[transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),color_500ms_cubic-bezier(0.22,1,0.36,1),transform_200ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
        FOCUS,
        accent
          ? cn(theme.bg, "hover:opacity-90")
          : tone === "card"
            ? cn(SURFACE, "text-foreground hover:bg-card/70")
            : cn(WELL, WELL_HOVER, "text-foreground"),
        className,
      )}
    >
      <Icon className="size-4" strokeWidth={2.25} />
    </button>
  );
}

export interface QuantityStepperProps {
  /** `default` is a pill; `soft` a gray well; `vertical` stacks the controls; `card` is a quantity card with a meter. */
  variant?: "default" | "soft" | "vertical" | "card";
  /** A theme name, a hex code or `inherit`. */
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | "inherit" | (string & {});
  label?: string;
  initialValue?: number;
  min?: number;
  max?: number;
  /** Fires with the new figure each time it changes. */
  onChange?: (value: number) => void;
}

export function QuantityStepper({
  variant = "default",
  color = "primary",
  label,
  initialValue = 1,
  min = 0,
  max = 100,
  onChange,
}: QuantityStepperProps) {
  const { theme, style } = getThemeStyles(color);
  const [count, setCount] = useState(initialValue);
  const [dir, setDir] = useState<1 | -1>(1);

  const step = (by: 1 | -1) => {
    const next = Math.min(max, Math.max(min, count + by));
    if (next === count) return;
    setDir(by);
    setCount(next);
    onChange?.(next);
  };
  const atMin = count <= min;
  const atMax = count >= max;
  // `flip` makes a rising count come in from above rather than below.
  const figure = (cls: string, flip = false) => (
    <span
      role="status"
      aria-live="polite"
      className={cn("inline-flex select-none justify-center font-semibold", cls)}
    >
      <Roll text={String(count)} dir={flip ? (dir === 1 ? -1 : 1) : dir} />
    </span>
  );

  const caption = label && <span className={CAPTION}>{label}</span>;
  const dec = (extra?: Partial<React.ComponentProps<typeof StepButton>>) => (
    <StepButton kind="dec" theme={theme} onClick={() => step(-1)} disabled={atMin} {...extra} />
  );
  const inc = (extra?: Partial<React.ComponentProps<typeof StepButton>>) => (
    <StepButton kind="inc" theme={theme} onClick={() => step(1)} disabled={atMax} {...extra} />
  );

  if (variant === "card") {
    const span = Math.max(1, max - min);
    const filled = Math.min(1, Math.max(0, (count - min) / span));
    return (
      <div className={cn("w-72 max-w-full rounded-[1.75rem] p-5", TRAY)} style={style}>
        <style>{ROLL_KEYFRAMES}</style>
        <div className="flex items-center justify-between gap-3">
          {caption}
          <span
            className={cn(
              "rounded-full px-2.5 py-1 text-[11px] font-medium tabular-nums text-muted-foreground",
              WELL,
            )}
          >
            {count} of {max}
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          {figure(cn("text-5xl leading-none tracking-[-0.04em]", theme.text), true)}
          <div className="flex items-center gap-1.5">
            {dec()}
            {inc({ accent: true })}
          </div>
        </div>
        <div className={cn("mt-5 h-1.5 overflow-hidden rounded-full", WELL)} role="presentation">
          <div
            className={cn(
              "h-full rounded-full transition-[width] duration-700 motion-reduce:transition-none",
              SETTLE,
              theme.bg,
            )}
            style={{ width: `${filled * 100}%` }}
          />
        </div>
      </div>
    );
  }

  const body = (() => {
    switch (variant) {
      case "soft":
        return (
          <div className={cn("inline-flex items-center gap-1 rounded-full p-1.5", WELL)}>
            {dec({ tone: "card" })}
            {figure(cn("w-16 text-2xl", theme.text))}
            {inc({ tone: "card" })}
          </div>
        );
      case "vertical":
        return (
          <div className={cn("inline-flex flex-col items-center gap-1 rounded-[1.75rem] p-1.5", SURFACE)}>
            {inc({ accent: true })}
            <div className={cn("flex h-12 w-11 items-center justify-center rounded-[1.25rem]", WELL)}>
              {figure("text-xl")}
            </div>
            {dec()}
          </div>
        );
      default:
        return (
          <div className={cn("inline-flex items-center gap-1 rounded-full p-1.5", SURFACE)}>
            {dec()}
            {figure("w-16 text-2xl")}
            {inc({ accent: true })}
          </div>
        );
    }
  })();

  return (
    <div className="flex flex-col items-center gap-3" style={style}>
      <style>{ROLL_KEYFRAMES}</style>
      {caption}
      {body}
    </div>
  );
}
