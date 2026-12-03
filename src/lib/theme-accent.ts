import { accentTokens } from "@/lib/accent";
import { THEME_PRESETS, resolvePresetColors } from "@/lib/theme-presets";

/**
 * Site-only: lets the docs colour picker choose one of the website's theme
 * presets for a preview. Kept out of `lib/accent` because shipped blocks import
 * that, and they must not pull the preset table into a consumer's bundle.
 *
 * A preset travels as `theme:<name>` through the same value the picker already
 * carries (shared page state, iframe `sandbox:accent` message). It is applied
 * only on the preview iframe's <body>, so the site's own theme never changes.
 */

const PREFIX = "theme:";

export const toThemeAccent = (name: string) => `${PREFIX}${name}`;

/** The picker value the docs start on, and what the picker returns to. */
export const DEFAULT_THEME_ACCENT = toThemeAccent("black");

export function isThemeAccent(color?: string): color is string {
  return !!color && color.startsWith(PREFIX);
}

/** The CSS variables a picker value sets on the preview body, for one colour mode. */
export function previewTokens(
  color: string | undefined,
  mode: "light" | "dark",
): Record<string, string> {
  if (!isThemeAccent(color)) return accentTokens(color);
  const preset = THEME_PRESETS.find((p) => p.name === color.slice(PREFIX.length));
  if (!preset) return {};
  const colors = resolvePresetColors(preset.colors[mode], mode);
  return Object.fromEntries(
    Object.entries(colors).map(([token, value]) => [`--${token}`, value]),
  );
}
