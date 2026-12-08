import type React from "react";

/**
 * Accent classes for the `solid` and `chips` skins of a ToggleGroup.
 *  - `bg`   the filled pill behind the pressed item (`solid`)
 *  - `fg`   the text on that fill
 *  - `tint` the soft pressed chip (`chips`): a low-opacity wash plus an ink
 * The default `segmented` skin ignores colour on purpose: it is the house tab look.
 */
export interface ToggleGroupAccent {
  bg: string;
  fg: string;
  tint: string;
}

// Raw --primary as ink is too light on some presets (lavender on white is under
// 3:1), so it is re-derived at a fixed OKLCH lightness: deep in light mode, pale
// in dark. It still follows whatever primary the theme sets.
const primaryInk =
  "text-[oklch(from_var(--primary)_0.36_calc(c*0.9)_h)] dark:text-[oklch(from_var(--primary)_0.86_calc(c*0.7)_h)]";

const accents: Record<string, ToggleGroupAccent> = {
  primary: {
    bg: "bg-primary",
    fg: "text-primary-foreground",
    tint: `bg-primary/[0.12] ${primaryInk}`,
  },
  indigo: {
    bg: "bg-indigo-500",
    fg: "text-white",
    tint: "bg-indigo-500/[0.12] text-indigo-700 dark:text-indigo-300",
  },
  rose: {
    bg: "bg-rose-500",
    fg: "text-white",
    tint: "bg-rose-500/[0.12] text-rose-700 dark:text-rose-300",
  },
  emerald: {
    bg: "bg-emerald-500",
    fg: "text-white",
    tint: "bg-emerald-500/[0.12] text-emerald-700 dark:text-emerald-300",
  },
  zinc: {
    bg: "bg-zinc-900 dark:bg-zinc-100",
    fg: "text-white dark:text-zinc-900",
    tint: "bg-zinc-900/[0.08] text-zinc-900 dark:bg-zinc-100/[0.12] dark:text-zinc-100",
  },
};

const hexToRgb = (hex: string) => {
  let clean = hex.replace(/^#/, "");
  if (clean.length === 3) clean = clean.split("").map((x) => x + x).join("");
  const result = /^([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(clean);
  return result
    ? `${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}`
    : "99, 102, 241";
};

export const getThemeStyles = (
  color: string,
): { theme: ToggleGroupAccent; style: React.CSSProperties } => {
  if (color && color.startsWith("#")) {
    return {
      theme: {
        bg: "bg-[var(--toggle-color)]",
        fg: "text-white",
        tint: "bg-[rgba(var(--toggle-rgb),0.12)] text-[var(--toggle-color)]",
      },
      style: {
        "--toggle-color": color,
        "--toggle-rgb": hexToRgb(color),
      } as React.CSSProperties,
    };
  }
  return { theme: accents[color] ?? accents.primary, style: {} };
};
