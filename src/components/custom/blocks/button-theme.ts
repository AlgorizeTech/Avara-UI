// The colour helpers for Button. Kept out of the component file so it stays a
// components-only module (React Fast Refresh).

import type { CSSProperties } from "react";

/**
 * The accent a named colour (or any CSS colour) stands for. Returns `{}` for
 * the default, so Button follows the theme's `--primary`. Besides the `--primary`
 * family it writes `--btn-primary`, `--btn-primary-foreground` and
 * `--btn-secondary`, which is what a Button picks up from a parent element.
 */
export function getButtonThemeStyle(color?: string): CSSProperties {
  if (!color || color === "default" || color === "primary") {
    return {};
  }

  let primary = color;
  let primaryForeground = "#ffffff";
  let secondary = color;

  if (color === "lavender") {
    primary = "#9b8afb";
    secondary = "#c4b5fd";
  } else if (color === "indigo") {
    primary = "#6366f1";
    secondary = "#a855f7";
  } else if (color === "rose") {
    primary = "#f43f5e";
    secondary = "#fb7185";
  } else if (color === "emerald") {
    primary = "#10b981";
    secondary = "#34d399";
  } else if (color === "zinc") {
    primary = "#27272a";
    primaryForeground = "#fafafa";
    secondary = "#71717a";
  }

  return {
    "--primary": primary,
    "--primary-foreground": primaryForeground,
    "--ring": primary,
    "--brand": primary,
    "--brand-secondary": secondary,
    "--btn-primary": primary,
    "--btn-primary-foreground": primaryForeground,
    "--btn-secondary": secondary,
  } as CSSProperties;
}

/**
 * Button's own accent: the theme's `--primary` unless a `color` is given or a
 * parent sets `--btn-primary`. `--primary` itself is left to inherit; only the
 * brand gradient pair is pointed at it.
 */
export function getButtonAccentStyle(color?: string): CSSProperties {
  return {
    "--brand": "var(--btn-primary, var(--primary))",
    "--brand-secondary":
      "var(--btn-secondary, color-mix(in oklab, var(--primary) 65%, var(--background)))",
    ...getButtonThemeStyle(color),
  } as CSSProperties;
}
