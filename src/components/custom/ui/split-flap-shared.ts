"use client";

import { useEffect, useState } from "react";

// ============================================================================
// CONSTANTS & TYPES
// ============================================================================
export const SPLIT_FLAP_CHARSET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:!?-";
export const EDGE_THICKNESS = 3;

export type SplitFlapVariant = "soft" | "ivory" | "flip-clock";

export interface SplitFlapProps {
  /** Text to display or pipe-separated messages (e.g. "DESIGN | SPLIT-FLAP | FUTURE UI") */
  text?: string;
  /** Show the current time with seconds, ticking live. Ignores `text` and `messages` */
  clock?: boolean;
  /** Array of messages to cycle through */
  messages?: string[];
  /** Skin of the board (default: "soft") */
  theme?: SplitFlapVariant;
  /** Alias of `theme` */
  variant?: SplitFlapVariant;
  /** Font size in pixels (default: 38) */
  fontSize?: number;
  /** Size preset: "sm" | "md" | "lg" (convenience shortcut for fontSize) */
  size?: "sm" | "md" | "lg";
  /** Number of character columns. If omitted, automatically fits the longest message */
  columns?: number;
  /** Flip speed in milliseconds per unit (default: 60) */
  speed?: number;
  /** Stagger delay in milliseconds across columns (default: 80) */
  stagger?: number;
  /** Also alias staggerDelay */
  staggerDelay?: number;
  /** Dwell time in milliseconds each message stays stationary (default: 3000) */
  dwell?: number;
  /** Also alias interval for dwell time */
  interval?: number;
  /** Character colour. Defaults to the theme's `--primary` token */
  accentColor?: string;
  /** Preset name, any CSS colour, or "primary" (the default) to follow `--primary` */
  color?: string;
  /** Whether to play realistic mechanical click sound (default: false) */
  sound?: boolean;
  /** Whether to auto-cycle through messages (default: true) */
  autoPlay?: boolean;
  /** Custom class names */
  className?: string;
}

export interface ThemeConfig {
  plate: string;
  plateBorder: string;
  /** Box shadow under each tile. */
  plateShadow: string;
  topFlap: string;
  bottomFlap: string;
  divider: string;
  dividerGlow: string;
  lightDarkness: number;
  edgeColor: string;
  edgeHighlight: string;
  fontFamily: string;
  /** Corner radius of a tile, in px. */
  radius: number;
  /** Dark tiles in both colour modes: lighten `--primary` so a dark primary stays readable. */
  liftPrimary?: boolean;
}

const MONO = "'Courier New', 'Consolas', 'Monaco', monospace";
const SANS = "'Helvetica Neue', 'Inter', Arial, sans-serif";

// One entry per skin. Skins only change how the same tiles look.
// Tokens (`var(--card)`, `var(--foreground)`) keep `soft` on the theme preset.
const SOFT_HALF = "color-mix(in oklab, var(--card), var(--foreground) 4%)";
const SOFT: ThemeConfig = {
  plate: `linear-gradient(180deg, var(--card) 50%, ${SOFT_HALF} 50%)`,
  plateBorder: "none",
  plateShadow:
    "0 1px 2px rgba(0,0,0,0.05), 0 8px 16px -10px rgba(0,0,0,0.22)",
  topFlap: "var(--card)",
  bottomFlap: SOFT_HALF,
  divider: "color-mix(in oklab, var(--foreground) 14%, transparent)",
  dividerGlow: "none",
  lightDarkness: 0.16,
  edgeColor: "color-mix(in oklab, var(--card), var(--foreground) 14%)",
  edgeHighlight: "var(--card)",
  fontFamily: MONO,
  radius: 8,
};

const FLIP_CLOCK: ThemeConfig = {
  plate:
    "linear-gradient(180deg, #2d2d30 0%, #1f1f22 49.5%, #0c0c0d 50%, #1a1a1d 50.5%, #212124 100%)",
  plateBorder: "none",
  plateShadow: "0 2px 4px rgba(0,0,0,0.25), 0 12px 20px -12px rgba(0,0,0,0.5)",
  topFlap: "linear-gradient(180deg, #2d2d30 0%, #202023 100%)",
  bottomFlap: "linear-gradient(180deg, #19191c 0%, #232326 100%)",
  divider: "rgba(0,0,0,0.9)",
  dividerGlow: "0 1px 0 rgba(255,255,255,0.05)",
  lightDarkness: 0.4,
  edgeColor: "#050506",
  edgeHighlight: "#3a3a3e",
  fontFamily: SANS,
  radius: 12,
  liftPrimary: true,
};

const SPLIT_FLAP_THEMES: Record<
  SplitFlapVariant,
  { light: ThemeConfig; dark: ThemeConfig }
> = {
  // Borderless cards lit by shadow, on the theme tokens
  soft: { light: SOFT, dark: SOFT },

  // Retro Solari board
  ivory: {
    light: {
      plate:
        "linear-gradient(180deg, #f8f7f4 0%, #f2efe9 48%, #eae5dc 50%, #ede9df 52%, #f4f1ea 100%)",
      plateBorder: "1px solid #ded8cc",
      plateShadow: "none",
          topFlap: "linear-gradient(180deg, #f8f7f4 0%, #ede8de 100%)",
      bottomFlap: "linear-gradient(180deg, #e5dfd4 0%, #f4f1ea 100%)",
      divider: "rgba(180, 170, 155, 0.45)",
      dividerGlow: "0 1px 0 rgba(255,255,255,0.8)",
      lightDarkness: 0.22,
      edgeColor: "#d5cec2",
      edgeHighlight: "#ffffff",
      fontFamily: MONO,
      radius: 5,
        },
    dark: {
      plate:
        "linear-gradient(180deg, #23201d 0%, #181614 48%, #100f0e 50%, #181614 52%, #1f1d1a 100%)",
      plateBorder: "1px solid rgba(255,255,255,0.1)",
      plateShadow: "none",
          topFlap: "linear-gradient(180deg, #262320 0%, #1a1816 100%)",
      bottomFlap: "linear-gradient(180deg, #131211 0%, #1e1c19 100%)",
      divider: "rgba(0,0,0,0.85)",
      dividerGlow: "0 1px 0 rgba(255,255,255,0.06)",
      lightDarkness: 0.35,
      edgeColor: "#0a0a0a",
      edgeHighlight: "#36322e",
      fontFamily: MONO,
      radius: 5,
        },
  },

  // Big rounded dark cards, like a flip clock
  "flip-clock": { light: FLIP_CLOCK, dark: FLIP_CLOCK },
};

export function getSplitFlapTheme(
  themeKey: SplitFlapVariant = "soft",
  isDark: boolean = false
): ThemeConfig {
  const preset = SPLIT_FLAP_THEMES[themeKey] ?? SPLIT_FLAP_THEMES.soft;
  return isDark ? preset.dark : preset.light;
}

/** Hook to automatically detect system / document dark mode */
export function useIsDarkMode(): boolean {
  const [isDark, setIsDark] = useState<boolean>(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const check = () => {
      const hasDarkClass = document.documentElement.classList.contains("dark");
      const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
      setIsDark(
        hasDarkClass ||
          (prefersDark && !document.documentElement.classList.contains("light"))
      );
    };

    check();

    const observer = new MutationObserver(check);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    mql.addEventListener("change", check);

    return () => {
      observer.disconnect();
      mql.removeEventListener("change", check);
    };
  }, []);

  return isDark;
}

// ============================================================================
// AUDIO GENERATOR
// ============================================================================
class SplitFlapAudio {
  private ctx: AudioContext | null = null;

  private init() {
    if (!this.ctx && typeof window !== "undefined") {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
  }

  playClick(pitchVariance = 1) {
    try {
      this.init();
      if (!this.ctx) return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = "triangle";
      osc.frequency.setValueAtTime(320 * pitchVariance, now);
      osc.frequency.exponentialRampToValueAtTime(35, now + 0.04);

      filter.type = "lowpass";
      filter.frequency.setValueAtTime(1400, now);
      filter.frequency.exponentialRampToValueAtTime(100, now + 0.04);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.12, now + 0.004);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.04);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.04);
    } catch {
      // The click is a nicety: a blocked or unsupported AudioContext just stays silent.
    }
  }
}

export const audioPlayer = new SplitFlapAudio();

// Dynamic shadow calculation
export function applyDynamicShadow(
  shadowEl: HTMLDivElement | null,
  progress: number,
  lightDarkness: number
) {
  const sin = Math.sin(progress * Math.PI);
  if (shadowEl) {
    shadowEl.style.opacity = `${sin * lightDarkness}`;
  }
}

// Center/Pad message helper
export function padMessage(msg: string, targetLen: number): string {
  if (msg.length >= targetLen) return msg.slice(0, targetLen);
  const leftPad = Math.floor((targetLen - msg.length) / 2);
  return msg.padStart(msg.length + leftPad, " ").padEnd(targetLen, " ");
}

// Theme & Color resolution helpers
const SPLIT_FLAP_COLOR_PRESETS: Record<string, string> = {
  lavender: "#9b8afb",
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
};

/** The character colour: a preset, any CSS colour, or the `--primary` token. */
export function resolveColor(color?: string, liftPrimary = false): string {
  if (!color || color === "default" || color === "primary") {
    return liftPrimary
      ? "color-mix(in oklab, var(--primary), white 78%)"
      : "var(--primary)";
  }
  return SPLIT_FLAP_COLOR_PRESETS[color] ?? color;
}
// ============================================================================
// CLOCK
// ============================================================================
/** The local time as `HH:MM:SS`. */
export function clockText(date: Date = new Date()): string {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${two(date.getHours())}:${two(date.getMinutes())}:${two(date.getSeconds())}`;
}

export interface ClockUnit {
  close: (speed: number) => unknown;
  open: (char: string, speed: number) => unknown;
}

/**
 * Ticks once a second and turns only the tiles whose character changed.
 * `shown` is what the board already displays. Returns a cleanup.
 */
export function startClock(
  getUnits: () => (ClockUnit | null)[],
  getSpeed: () => number,
  shown: string
): () => void {
  let alive = true;
  let current = shown;
  const timers: ReturnType<typeof setTimeout>[] = [];

  const tick = () => {
    if (!alive) return;
    const next = clockText();
    const speed = getSpeed();
    // Matches the close flip's own duration, plus its bottom-leaf lag.
    const closeMs = Math.max(speed / 1000, 0.08) * 2000 + 60;
    getUnits().forEach((unit, col) => {
      if (!unit || next[col] === current[col]) return;
      unit.close(speed);
      timers.push(
        setTimeout(() => {
          if (alive) unit.open(next[col] ?? " ", speed);
        }, closeMs)
      );
    });
    current = next;
    timers.push(setTimeout(tick, 1000 - (Date.now() % 1000)));
  };
  timers.push(setTimeout(tick, 1000 - (Date.now() % 1000)));

  return () => {
    alive = false;
    timers.forEach(clearTimeout);
  };
}
