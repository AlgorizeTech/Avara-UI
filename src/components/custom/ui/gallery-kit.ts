import type { CSSProperties } from "react";
import { ensureContrast, parseColor, relLuminance } from "@/lib/accent";

export interface OrbitHighlight {
  label: string;
  /** Colour of the dot before the label; the accent by default. */
  color?: string;
}

// ------------------------------------------
// Accent colour: keep it readable on both light and dark surfaces.
// ------------------------------------------
const LIGHT_SURFACE_LUM = 1;
const DARK_SURFACE_LUM = 0.003;

const toCss = ([r, g, b]: [number, number, number]) => `rgb(${r}, ${g}, ${b})`;

const PRESETS: Record<string, string> = {
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  zinc: "#18181b",
};

export function galleryAccentStyle(color?: string): CSSProperties {
  const resolved = !color || color === "primary" || color === "default" ? undefined : (PRESETS[color] ?? color);
  const rgb = resolved ? parseColor(resolved) : null;
  return {
    "--hero-accent-text": rgb
      ? `light-dark(${toCss(ensureContrast(rgb, LIGHT_SURFACE_LUM, 0))}, ${toCss(ensureContrast(rgb, DARK_SURFACE_LUM, 255))})`
      : "var(--primary)",
    ...(resolved ? { "--primary": resolved } : {}),
    ...(rgb ? { "--primary-foreground": relLuminance(rgb) > 0.45 ? "#09090b" : "#ffffff" } : {}),
  } as CSSProperties;
}

// Accent for UI that sits on photos (always a dark scrim). The theme's primary is
// near-black in light mode, so it can't be used directly there.
export function reelAccentStyle(color?: string): CSSProperties {
  const resolved = !color || color === "primary" || color === "default" ? undefined : (PRESETS[color] ?? color);
  const rgb = resolved ? parseColor(resolved) : null;
  if (!rgb) {
    return {
      "--reel-accent": "light-dark(var(--background), var(--primary))",
      "--reel-accent-fg": "light-dark(var(--foreground), var(--primary-foreground))",
    } as CSSProperties;
  }
  const onDark = ensureContrast(rgb, DARK_SURFACE_LUM, 255);
  return {
    "--reel-accent": toCss(onDark),
    "--reel-accent-fg": relLuminance(onDark) > 0.45 ? "#09090b" : "#ffffff",
  } as CSSProperties;
}
