"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { ArrowRightIcon, CheckIcon, ChevronDownIcon, LoaderCircleIcon, type IconProps } from "@/components/custom/ui/animated-icons";
import { getButtonAccentStyle } from "./button-theme";
import { useHoverPill } from "@/lib/animate";

/** The loading spinner: always turning, so it takes no hover motion of its own. */
const Loader2 = ({ className, ...props }: IconProps) => (
  <LoaderCircleIcon animated={false} className={cn("animate-spin", className)} {...props} />
);

export type ButtonVariant =
  | "outline"
  | "spin-border"
  | "pulse-glow"
  | "shimmer-beam"
  | "neon-aura"
  | "ripple-wave"
  | "gradient-flow"
  | "border-beam"
  | "radar-ping"
  | "breathe-glow"
  | "spotlight"
  | "cosmic-orbit"
  | "cyber-scan"
  | "expand-icon"
  | "slide-icon"
  | "slide-icon-loop"
  | "slide-bg"
  | "slide-bg-top"
  | "slide-bg-bottom"
  | "slide-bg-right"
  | "slide-text"
  | "slide-text-down"
  | "slide-text-bounce"
  | "scale-up"
  | "shine-sweep"
  | "glow-pulse"
  | "skew-slide"
  | "border-expand"
  | "icon-rotate"
  | "icon-bounce"
  | "icon-spin"
  | "curtain-reveal"
  | "corner-expand"
  | "glassmorphism"
  | "floating-shadow"
  | "magnetic-pull"
  | "glitch-cyber"
  | "3d"
  | "3d-press"
  | "liquid-fill"
  | "border-chase"
  | "3d-flip"
  | "holographic"
  | "laser-border"
  | "wave-ripple"
  | "electric-pulse"
  | "neon-sign"
  | "morphing-blob"
  | "split-door-reveal"
  | "expanding-circle-center"
  | "diamond-glare-wipe"
  | "border-draw-outline"
  | "vertical-curtain-rise"
  | "magnetic-pulse-ring"
  | "aura-glow-stream"
  | "neon-portal-ring"
  | "cyber-matrix-pulse"
  | "liquid-gradient-flow"
  | "magnetic-laser-ring"
  | "quantum-flux-beam"
  | "border-corner-pulse"
  | "beacon-radar-pulse"
  | "dual-ring-pulse"
  | "square-frame-pulse"
  | "corner-dash-pulse"
  | "horizontal-shutter-split"
  | "diagonal-slash-fill"
  | "corner-cross-bracket"
  | "inset-box-shadow-fill"
  | "glowing-line-trace"
  | "prism-reflection-shimmer"
  | "dual-spin-border"
  | "shards-control"
  // The plain shadcn-style surfaces. Everything above is an animated
  // treatment; these five are the ordinary buttons most pages actually need,
  // and the docs have always advertised them.
  | "default"
  | "destructive"
  | "secondary"
  | "ghost"
  | "link"
  | "pricing-primary"
  | "pricing-outline"
  | "pricing-glow"
  | "pricing-muted"
  | "pricing-pill"
  | "pricing-dark"
  | "pricing-typographic"
  | "pricing-typographic-muted"
  | "auth-social"
  | "glass-social"
  | "liquid-glass-social"
  | "liquid-glass-primary"
  | "ribbon-primary"
  | "ribbon-social"
  | "scenic-primary"
  | "scenic-secondary"
  | "scenic-option";
type ButtonSize = "default" | "sm" | "lg";

/**
 * Decoration a "shards-control" tile plays when it lands on something: a
 * slider reaching full, a toggle switching on, or a new select / colour pick.
 */
export type ShardsEffect = "none" | "sparkle" | "orbit" | "beacon" | "shimmer";
/** `once` plays per landing; `continuous` loops for as long as the tile stays active. */
export type ShardsEffectMode = "once" | "continuous";

/**
 * The plain variants, styled from theme tokens so they follow whatever palette
 * the consumer has in globals.css.
 *
 * `outline` is deliberately absent: it is the default value and already has its
 * own treatment further down, so listing it here would silently restyle every
 * button that never passed a variant.
 */
const PLAIN_VARIANTS: Record<string, string> = {
  default:
    "bg-primary text-primary-foreground border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:bg-primary/90",
  destructive:
    "bg-destructive text-white border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:bg-destructive/90",
  secondary:
    "bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70 text-foreground border-transparent",
  ghost:
    "bg-transparent text-foreground border-transparent shadow-none hover:bg-accent hover:text-accent-foreground",
  link: "bg-transparent text-primary border-transparent shadow-none underline-offset-4 hover:underline",
  "pricing-primary":
    "rounded-full keep-rounded font-sans text-[13.5px] font-semibold px-7 py-3.5 bg-primary text-primary-foreground border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:bg-primary/90 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_36px_-16px_color-mix(in_oklab,var(--primary)_55%,transparent)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
  "pricing-outline":
    "rounded-full keep-rounded font-sans text-[13.5px] font-semibold px-6 py-3 bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:bg-muted/50 active:scale-[0.98] transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "pricing-glow":
    "rounded-full keep-rounded font-sans text-sm font-semibold px-7 py-3.5 bg-primary text-primary-foreground border-transparent shadow-[0_0_20px_-3px_color-mix(in_oklab,var(--primary)_45%,transparent)] hover:shadow-[0_0_32px_-1px_color-mix(in_oklab,var(--primary)_70%,transparent)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
  "pricing-muted":
    "rounded-full keep-rounded font-sans text-[13.5px] font-semibold px-7 py-3.5 bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70 text-foreground border-transparent active:scale-[0.98] transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "pricing-pill":
    "rounded-full keep-rounded font-sans text-xs sm:text-[13px] font-bold uppercase tracking-wider px-8 py-3.5 bg-primary text-primary-foreground border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:bg-primary/90 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_36px_-16px_color-mix(in_oklab,var(--primary)_55%,transparent)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
  "pricing-dark":
    "rounded-full keep-rounded font-sans text-xs sm:text-[13.5px] font-semibold px-7 py-3.5 bg-gradient-to-b from-foreground/85 to-foreground text-background border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
  "pricing-typographic":
    "rounded-full keep-rounded font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest px-8 py-4 bg-primary text-primary-foreground border-transparent shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] active:scale-[0.98]",
  "pricing-typographic-muted":
    "rounded-full keep-rounded font-sans text-xs sm:text-sm font-semibold uppercase tracking-widest px-8 py-4 bg-[#F7F7F6] dark:bg-background/50 text-foreground border-transparent shadow-none active:scale-[0.98]",
  "auth-social":
    "h-11 px-5 rounded-full keep-rounded bg-card text-foreground hover:bg-muted/50 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] active:scale-[0.98] transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "glass-social":
    "h-11 px-5 rounded-full keep-rounded bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70 text-foreground active:scale-[0.98] transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "liquid-glass-social":
    "h-11 px-5 rounded-full keep-rounded bg-zinc-900/75 dark:bg-white/15 backdrop-blur-md text-white hover:bg-zinc-900/90 dark:hover:bg-white/25 hover:text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_12px_32px_-16px_rgba(0,0,0,0.4)] active:scale-[0.98]",
  "liquid-glass-primary":
    "h-11 px-6 rounded-full keep-rounded font-semibold bg-card text-foreground hover:bg-muted/50 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] active:scale-[0.98] transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "ribbon-primary":
    "relative isolate h-11 sm:h-12 overflow-hidden rounded-full keep-rounded px-6 text-[14px] sm:text-[15px] font-medium bg-foreground text-background border-transparent shadow-lg hover:bg-foreground hover:text-white before:absolute before:inset-0 before:-z-10 before:bg-gradient-to-br before:from-primary before:to-[var(--brand-secondary,var(--brand,#9B8AFB))] before:opacity-0 before:transition-opacity before:duration-500 before:ease-[cubic-bezier(0.22,1,0.36,1)] hover:before:opacity-100 active:scale-[0.98]",
  "ribbon-social":
    "relative isolate h-11 sm:h-12 overflow-hidden rounded-full keep-rounded px-6 text-[14px] sm:text-[15px] font-medium border-0 bg-card hover:bg-muted/50 text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "scenic-primary":
    "h-11 sm:h-12 px-6 rounded-full keep-rounded font-semibold text-sm sm:text-base bg-primary text-primary-foreground border-transparent hover:bg-primary/90 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] active:scale-[0.98]",
  "scenic-secondary":
    "h-11 px-6 rounded-full keep-rounded text-xs sm:text-sm font-medium bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70 text-foreground transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
  "scenic-option":
    "h-12 px-5 rounded-full keep-rounded font-medium text-[15px] bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70 text-foreground transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
};

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  color?: string;
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  /** Whether to show a default trailing arrow icon (e.g. for pricing CTAs like "Continue →"). */
  showArrow?: boolean;

  /* Props for "shards-control" glass dark parameter tile variant */
  controlType?: "color" | "select" | "slider" | "toggle";
  label?: string;
  value?: string | number;
  options?: string[];
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  colorHex?: string;
  onColorChange?: (color: string) => void;
  min?: number;
  max?: number;
  step?: number;
  onValueChange?: (value: number | string) => void;
  /**
   * Effect played by a "shards-control" tile. Left unset, the tile keeps its
   * built-in feedback (slider beacon at full, colour burst on a pick).
   */
  effect?: ShardsEffect;
  effectMode?: ShardsEffectMode;
  /**
   * Whether a `continuous` effect is running. Defaults to: slider at full,
   * toggle on, select / colour once something has been picked.
   */
  effectActive?: boolean;
}

interface Ripple {
  x: number;
  y: number;
  size: number;
  id: number;
}

/* Helper HSV/HSL conversion for full interactive Color Canvas and Hue Slider */
function hsvToHex(h: number, s: number, v: number): string {
  const f = (n: number, k = (n + h / 60) % 6) =>
    v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  const r = Math.round(f(5) * 255);
  const g = Math.round(f(3) * 255);
  const b = Math.round(f(1) * 255);
  return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
}

function hexToHsv(hex: string): { h: number; s: number; v: number } {
  let c = hex.replace("#", "");
  if (c.length === 3) {
    c = c.split("").map((x) => x + x).join("");
  }
  const num = parseInt(c, 16);
  if (isNaN(num)) return { h: 270, s: 0.7, v: 0.7 };
  const r = ((num >> 16) & 255) / 255;
  const g = ((num >> 8) & 255) / 255;
  const b = (num & 255) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;
  let h = 0;
  const s = max === 0 ? 0 : d / max;
  const v = max;

  if (max !== min) {
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }
  return { h: Math.round(h * 360), s, v };
}

function colorWithAlpha(color: string, alpha: number): string {
  if (color.startsWith("#")) {
    let hex = color.slice(1);
    if (hex.length === 3) {
      hex = hex.split("").map((x) => x + x).join("");
    }
    if (hex.length === 6) {
      const r = parseInt(hex.slice(0, 2), 16);
      const g = parseInt(hex.slice(2, 4), 16);
      const b = parseInt(hex.slice(4, 6), 16);
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  return color;
}

const SWATCHES = [
  "#a855f7",
  "#6366f1",
  "#3b82f6",
  "#06b6d4",
  "#10b981",
  "#84cc16",
  "#eab308",
  "#f97316",
  "#ef4444",
  "#ec4899",
  "#f43f5e",
  "#8b5cf6",
  "#ffffff",
  "#94a3b8",
  "#000000",
];

const ColorPickerPopover: React.FC<{
  color: string;
  onChange: (hex: string) => void;
  onClose: () => void;
  leaving?: boolean;
  onDone?: () => void;
}> = ({ color, onChange, onClose, leaving = false, onDone }) => {
  const reduce = usePrefersReducedMotion();
  useEffect(() => {
    // Nothing plays under reduced motion, so nothing will report the exit.
    if (leaving && reduce) onDone?.();
  }, [leaving, reduce, onDone]);
  const initialHsv = React.useMemo(() => hexToHsv(color), [color]);
  const [hue, setHue] = useState(initialHsv.h);
  const [sat, setSat] = useState(initialHsv.s);
  const [val, setVal] = useState(initialHsv.v);

  const canvasRef = React.useRef<HTMLDivElement>(null);
  const hueRef = React.useRef<HTMLDivElement>(null);

  const [isDraggingCanvas, setIsDraggingCanvas] = useState(false);
  const [isDraggingHue, setIsDraggingHue] = useState(false);

  // Sync internal state when external color changes (e.g. swatch click), and
  // again when a drag ends. Done while rendering, against the last values seen.
  const [synced, setSynced] = useState({ color, isDraggingCanvas, isDraggingHue });
  if (
    synced.color !== color ||
    synced.isDraggingCanvas !== isDraggingCanvas ||
    synced.isDraggingHue !== isDraggingHue
  ) {
    setSynced({ color, isDraggingCanvas, isDraggingHue });
    if (!isDraggingCanvas && !isDraggingHue) {
      const hsv = hexToHsv(color);
      setSat(hsv.s);
      setVal(hsv.v);
      if (hsv.s > 0.05) {
        setHue(hsv.h);
      }
    }
  }

  const handleCanvasMove = React.useCallback(
    (clientX: number, clientY: number) => {
      if (!canvasRef.current) return;
      const rect = canvasRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, clientY - rect.top));

      const newSat = x / rect.width;
      const newVal = 1 - y / rect.height;

      setSat(newSat);
      setVal(newVal);
      onChange(hsvToHex(hue, newSat, newVal));
    },
    [hue, onChange]
  );

  const handleHueMove = React.useCallback(
    (clientX: number) => {
      if (!hueRef.current) return;
      const rect = hueRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const newHue = (x / rect.width) * 360;

      setHue(newHue);
      onChange(hsvToHex(newHue, sat, val));
    },
    [sat, val, onChange]
  );

  useEffect(() => {
    if (!isDraggingCanvas) return;
    const onMove = (e: MouseEvent) => handleCanvasMove(e.clientX, e.clientY);
    const onUp = () => setIsDraggingCanvas(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [isDraggingCanvas, handleCanvasMove]);

  useEffect(() => {
    if (!isDraggingHue) return;
    const onMove = (e: MouseEvent) => handleHueMove(e.clientX);
    const onUp = () => setIsDraggingHue(false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, [isDraggingHue, handleHueMove]);

  const hueColor = hsvToHex(hue, 1, 1);

  return (
    <>
      {!leaving && (
        <div
          className="fixed inset-0 z-40"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        />
      )}
      <div
        onAnimationEnd={(e) => {
          if (leaving && e.target === e.currentTarget) onDone?.();
        }}
        style={menuSurfaceMotion(leaving, reduce)}
        className={cn(
          "absolute left-0 right-0 top-full z-50 mt-2 flex min-w-56 origin-top flex-col gap-3 rounded-[1.25rem] keep-rounded bg-card p-3 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] custom-control-interactive",
          leaving && "pointer-events-none",
        )}
      >
        <style dangerouslySetInnerHTML={{ __html: SHARDS_MENU_CSS }} />

        {/* 1. 2D colour field */}
        <div
          ref={canvasRef}
          onMouseDown={(e) => {
            e.stopPropagation();
            setIsDraggingCanvas(true);
            handleCanvasMove(e.clientX, e.clientY);
          }}
          style={{
            ...menuItemMotion(60, reduce),
            backgroundColor: hueColor,
            backgroundImage:
              "linear-gradient(to top, #000 0%, transparent 80%), linear-gradient(to right, #fff 0%, transparent 65%)",
          }}
          className="relative h-24 w-full cursor-crosshair select-none overflow-hidden rounded-2xl keep-rounded"
        >
          <div
            className="pointer-events-none absolute -ml-2 -mt-2 size-4 rounded-full keep-rounded ring-2 ring-white shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
            style={{
              left: `${sat * 100}%`,
              top: `${(1 - val) * 100}%`,
              backgroundColor: color,
            }}
          />
        </div>

        {/* 2. Hue bar */}
        <div
          ref={hueRef}
          onMouseDown={(e) => {
            e.stopPropagation();
            setIsDraggingHue(true);
            handleHueMove(e.clientX);
          }}
          style={menuItemMotion(95, reduce)}
          className="relative h-3 w-full cursor-pointer select-none rounded-full keep-rounded"
        >
          <div
            className="h-full w-full rounded-full keep-rounded"
            style={{
              background:
                "linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)",
            }}
          />
          <div
            className="pointer-events-none absolute top-1/2 -ml-2 size-4 -translate-y-1/2 rounded-full keep-rounded ring-2 ring-white shadow-[0_1px_4px_rgba(0,0,0,0.35)]"
            style={{
              left: `${(hue / 360) * 100}%`,
              backgroundColor: hueColor,
            }}
          />
        </div>

        {/* 3. Current value */}
        <div
          style={menuItemMotion(130, reduce)}
          className="flex h-8 items-center gap-2 rounded-full keep-rounded bg-[#F7F7F6] px-3 dark:bg-background/50"
        >
          <span
            className="size-3.5 rounded-full keep-rounded shadow-[0_0_0_1px_rgba(0,0,0,0.1)]"
            style={{ backgroundColor: color }}
          />
          <span className="font-mono text-xs font-medium text-foreground">{color}</span>
        </div>

        {/* 4. Swatches */}
        <div className="grid grid-cols-5 place-items-center gap-y-2.5">
          {SWATCHES.map((hex, i) => {
            const selected = color.toLowerCase() === hex;
            return (
              <button
                key={hex}
                type="button"
                aria-label={hex}
                aria-pressed={selected}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange(hex);
                }}
                style={{ ...menuItemMotion(165 + i * 20, reduce), backgroundColor: hex }}
                className={cn(
                  "size-6 cursor-pointer rounded-full keep-rounded transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:scale-110 active:scale-95 active:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  selected
                    ? "ring-2 ring-foreground ring-offset-2 ring-offset-card"
                    : "ring-1 ring-black/10",
                )}
              />
            );
          })}
        </div>
      </div>
    </>
  );
};

type PlayableShardsEffect = Exclude<ShardsEffect, "none">;

/** Length of one `once` play, per effect, in seconds. */
const FX_ONCE_S: Record<PlayableShardsEffect, number> = {
  sparkle: 2.2,
  orbit: 1.6,
  beacon: 2,
  shimmer: 1.2,
};
const FX_SPECKS = 16;

/** Deterministic 0–1 noise so server and client scatter the specks alike. */
const fxNoise = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Shows only a 2px ring at the padding edge — the track the orbit beams run in. */
const FX_RING_MASK: React.CSSProperties = {
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  maskComposite: "exclude",
};

const SHARDS_FX_CSS = `
@keyframes shards-fx-life { 0% { opacity: 0; } 8%, 75% { opacity: 1; } 100% { opacity: 0; } }
@keyframes shards-fx-in { from { opacity: 0; } to { opacity: 1; } }
@keyframes shards-fx-out { from { opacity: 1; } to { opacity: 0; } }
@keyframes shards-fx-breathe { 0%, 100% { opacity: 0.25; } 50% { opacity: 0.75; } }
@keyframes shards-fx-flash { 0% { opacity: 0; } 25% { opacity: 1; } 100% { opacity: 0; } }
@keyframes shards-fx-speck {
  0% { opacity: 0; transform: translateY(0) scale(0.4); }
  50% { opacity: 0.9; transform: translateY(-6px) scale(1.3); }
  100% { opacity: 0; transform: translateY(-12px) scale(0.4); }
}
@keyframes shards-fx-orbit {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}
@keyframes shards-fx-sheen {
  from { transform: translateX(-120%) skewX(-20deg); }
  to { transform: translateX(420%) skewX(-20deg); }
}
@keyframes shards-fx-sheen-loop {
  0% { transform: translateX(-120%) skewX(-20deg); }
  40%, 100% { transform: translateX(420%) skewX(-20deg); }
}
@keyframes shards-fx-bloom {
  0% { opacity: 0; transform: scale(0.98); }
  35% { opacity: 0.6; }
  100% { opacity: 0; transform: scale(1.04); }
}
@keyframes shards-fx-ping {
  0% { transform: scale(1); opacity: 0.85; }
  70%, 100% { transform: scale(1.18, 1.55); opacity: 0; }
}
@keyframes shards-fx-aura { 0% { opacity: 0.95; } 45% { opacity: 0.6; } 100% { opacity: 0; } }
`;

/**
 * One effect layer over a control tile, tinted by `color` (the theme primary
 * when omitted). `once` runs its single play and calls `onDone`; `continuous`
 * fades in, loops, and fades out when `leaving` turns on, then calls `onDone`.
 */
function ShardsEffectLayer({
  effect,
  mode,
  leaving = false,
  color,
  onDone,
}: {
  effect: PlayableShardsEffect;
  mode: ShardsEffectMode;
  leaving?: boolean;
  color?: string;
  onDone: () => void;
}) {
  const loop = mode === "continuous";
  // The same layers serve both modes: once they play a single time, looped
  // they repeat forever while the wrapper holds them on screen.
  const run = (name: string, seconds: number, ease: string, delay = 0): React.CSSProperties => ({
    animation: `${name} ${seconds}s ${ease} ${delay}s ${loop ? "infinite" : 1} both`,
  });
  const life = loop
    ? `${leaving ? "shards-fx-out" : "shards-fx-in"} 0.4s ease-out both`
    : `shards-fx-life ${FX_ONCE_S[effect]}s linear both`;

  return (
    <span
      aria-hidden
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget && (!loop || leaving)) onDone();
      }}
      className="pointer-events-none absolute inset-0 z-0 rounded-full keep-rounded text-primary"
      style={{ animation: life, color }}
    >
      <style dangerouslySetInnerHTML={{ __html: SHARDS_FX_CSS }} />

      {/* Max-effort sky: a glow rising from the floor and twinkling specks. */}
      {effect === "sparkle" && (
        <span className="absolute inset-0 overflow-hidden rounded-full keep-rounded">
          <span className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,currentColor,transparent_70%)] opacity-20" />
          <span className="absolute inset-0 opacity-40">
            <span
              className="absolute inset-x-4 bottom-0 h-full bg-[radial-gradient(ellipse_at_bottom,currentColor,transparent_60%)] blur-md"
              style={run("shards-fx-breathe", loop ? 3.2 : 1.1, "ease-in-out")}
            />
          </span>
          {Array.from({ length: FX_SPECKS }).map((_, i) => {
            const size = 1.5 + fxNoise(i, 3) * 2;
            return (
              <span
                key={i}
                className="absolute rounded-full keep-rounded bg-current"
                style={{
                  left: `${fxNoise(i, 1) * 100}%`,
                  top: `${100 - Math.pow(fxNoise(i, 2), 2) * 85}%`,
                  width: size,
                  height: size,
                  boxShadow: "0 0 6px 1px currentColor",
                  // A single play squeezes the twinkles into its window.
                  ...run(
                    "shards-fx-speck",
                    loop ? 1.8 + fxNoise(i, 4) * 2.4 : 1 + fxNoise(i, 4) * 0.8,
                    "ease-in-out",
                    fxNoise(i, 5) * (loop ? 3 : 0.9),
                  ),
                }}
              />
            );
          })}
        </span>
      )}

      {/* Premium lap: two beams run the edge, a sheen crosses, a halo blooms. */}
      {effect === "orbit" && (
        <>
          <span className="absolute inset-0 opacity-70">
            <span
              className="absolute inset-0 rounded-full keep-rounded"
              style={{
                boxShadow: "0 0 18px 4px currentColor",
                ...(loop
                  ? run("shards-fx-breathe", 2.8, "ease-in-out")
                  : run("shards-fx-bloom", 1.1, "cubic-bezier(0, 0, 0.58, 1)", 0.1)),
              }}
            />
          </span>
          <span className="absolute inset-0 overflow-hidden rounded-full keep-rounded">
            <span
              className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-current to-transparent opacity-25"
              style={
                loop
                  ? run("shards-fx-sheen-loop", 2.8, "cubic-bezier(0.42, 0, 0.58, 1)")
                  : run("shards-fx-sheen", 1, "cubic-bezier(0.42, 0, 0.58, 1)", 0.15)
              }
            />
          </span>
          <span className="absolute inset-0 overflow-hidden rounded-full keep-rounded p-[2px]" style={FX_RING_MASK}>
            <span
              className="absolute left-1/2 top-1/2 aspect-square w-[150%]"
              style={{
                background:
                  "conic-gradient(from 0deg, transparent 0deg, currentColor 50deg, transparent 90deg, transparent 180deg, currentColor 230deg, transparent 270deg)",
                ...(loop
                  ? run("shards-fx-orbit", 2.8, "linear")
                  : run("shards-fx-orbit", FX_ONCE_S.orbit, "cubic-bezier(0.45, 0, 0.2, 1)")),
              }}
            />
          </span>
        </>
      )}

      {/* Beacon: a filled ping, a trailing border ping and a soft aura. */}
      {effect === "beacon" && (
        <>
          <span
            className="absolute inset-0 rounded-full keep-rounded bg-current/25"
            style={run("shards-fx-ping", loop ? 2.2 : 1.8, "cubic-bezier(0, 0, 0.2, 1)")}
          />
          <span
            className="absolute inset-0 rounded-full keep-rounded border-2 border-current/50"
            style={run("shards-fx-ping", loop ? 2.2 : 1.8, "cubic-bezier(0, 0, 0.2, 1)", 0.15)}
          />
          <span
            className="absolute -inset-1.5 rounded-full keep-rounded bg-current/25 blur-md"
            style={run("shards-fx-aura", loop ? 2.2 : 1.8, "ease-out")}
          />
        </>
      )}

      {/* Shimmer: a bright band wipes across while the tile and its edge flash. */}
      {effect === "shimmer" && (
        <>
          <span
            className="absolute inset-0 rounded-full keep-rounded bg-current/15"
            style={loop ? run("shards-fx-breathe", 2.4, "ease-in-out") : run("shards-fx-flash", 1.1, "ease-out")}
          />
          <span className="absolute inset-0 overflow-hidden rounded-full keep-rounded">
            <span
              className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-current to-transparent opacity-40"
              style={
                loop
                  ? run("shards-fx-sheen-loop", 2.4, "cubic-bezier(0.42, 0, 0.58, 1)")
                  : run("shards-fx-sheen", 1, "cubic-bezier(0.16, 1, 0.3, 1)")
              }
            />
          </span>
          <span className="absolute inset-0 opacity-70">
            <span
              className="absolute inset-0 rounded-full keep-rounded"
              style={{
                boxShadow: "0 0 0 1.5px currentColor, 0 0 16px 2px currentColor",
                ...(loop ? run("shards-fx-breathe", 2.4, "ease-in-out") : run("shards-fx-flash", 1.1, "ease-out")),
              }}
            />
          </span>
        </>
      )}
    </span>
  );
}

function usePrefersReducedMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduce;
}

/**
 * Keeps something mounted while `active`, and on through its exit: `leaving`
 * is on between `active` turning off and the caller reporting `done`.
 */
function useLinger(active: boolean) {
  const [mounted, setMounted] = useState(active);
  if (active && !mounted) setMounted(true);
  return {
    mounted,
    leaving: mounted && !active,
    done: React.useCallback(() => setMounted(false), []),
  };
}

/**
 * Dropdown motion for the control tiles: the surface blurs in from just above,
 * its rows follow one after another, and it blurs out a little faster. Under
 * reduced motion nothing animates and the exit is reported straight away.
 */
const SHARDS_MENU_CSS = `
@keyframes shards-menu-in {
  from { opacity: 0; transform: translateY(-8px) scale(0.97); filter: blur(8px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
@keyframes shards-menu-out {
  from { opacity: 1; }
  to { opacity: 0; transform: translateY(-4px); filter: blur(6px); }
}
@keyframes shards-item-in {
  from { opacity: 0; transform: translateY(8px); filter: blur(6px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
`;
const MENU_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const menuSurfaceMotion = (leaving: boolean, reduce: boolean): React.CSSProperties =>
  reduce
    ? {}
    : {
        animation: leaving
          ? `shards-menu-out 0.22s ${MENU_EASE} forwards`
          : `shards-menu-in 0.5s ${MENU_EASE} backwards`,
      };
const menuItemMotion = (delayMs: number, reduce: boolean): React.CSSProperties =>
  reduce ? {} : { animation: `shards-item-in 0.55s ${MENU_EASE} ${delayMs}ms backwards` };

/** The select tile's dropdown: one row per option, the current one marked. */
function ShardsSelectMenu({
  options,
  value,
  leaving,
  onSelect,
  onClose,
  onDone,
}: {
  options: string[];
  value: string;
  leaving: boolean;
  onSelect: (option: string) => void;
  onClose: () => void;
  onDone: () => void;
}) {
  const reduce = usePrefersReducedMotion();
  const listRef = React.useRef<HTMLDivElement>(null);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

  useEffect(() => {
    if (leaving) hide();
  }, [leaving, hide]);

  useEffect(() => {
    if (leaving && reduce) onDone();
  }, [leaving, reduce, onDone]);

  // Focus lands on the current option, so the arrow keys start from it.
  useEffect(() => {
    listRef.current
      ?.querySelector<HTMLElement>('[aria-selected="true"]')
      ?.focus({ preventScroll: true });
  }, []);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>('[role="option"]') ?? []);
    const at = items.indexOf(document.activeElement as HTMLElement);
    const go = (n: number) => {
      e.preventDefault();
      items[(n + items.length) % items.length]?.focus();
    };
    if (e.key === "ArrowDown") go(at + 1);
    else if (e.key === "ArrowUp") go(at - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(items.length - 1);
  };

  return (
    <>
      {!leaving && (
        <div
          className="fixed inset-0 z-40"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
        />
      )}
      <div
        {...containerProps}
        ref={listRef}
        role="listbox"
        onKeyDown={onKeyDown}
        onAnimationEnd={(e) => {
          if (leaving && e.target === e.currentTarget) onDone();
        }}
        style={menuSurfaceMotion(leaving, reduce)}
        className={cn(
          "absolute left-0 right-0 top-full z-50 mt-2 flex min-w-44 origin-top flex-col gap-0.5 rounded-[1.25rem] keep-rounded bg-card p-1.5 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] custom-control-interactive",
          leaving && "pointer-events-none",
        )}
      >
        <style dangerouslySetInnerHTML={{ __html: SHARDS_MENU_CSS }} />
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        {options.map((opt, i) => {
          const selected = opt === value;
          return (
            <button
              key={opt}
              type="button"
              role="option"
              data-pill=""
              aria-selected={selected}
              onClick={(e) => {
                e.stopPropagation();
                onSelect(opt);
              }}
              style={menuItemMotion(70 + i * 35, reduce)}
              className={cn(
                "relative z-10 flex h-9 w-full cursor-pointer items-center justify-between gap-3 rounded-full keep-rounded px-4 text-left text-xs font-medium transition-[background-color,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:bg-[#F7F7F6] focus-visible:text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring/50 dark:focus-visible:bg-background/50",
                selected
                  ? "bg-[#F7F7F6] text-foreground dark:bg-background/50"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="truncate">{opt}</span>
              {selected && <CheckIcon animateOnMount className="size-3.5 shrink-0" />}
            </button>
          );
        })}
      </div>
    </>
  );
}

/**
 * The "shards-control" variant is a whole control tile — select, toggle,
 * colour and slider — with state of its own. It lives in its own component so
 * its hooks run unconditionally; `Button` hands off to it for that variant.
 */
type ShardsControlTileProps = Pick<
  ButtonProps,
  | "controlType"
  | "label"
  | "value"
  | "options"
  | "checked"
  | "onCheckedChange"
  | "colorHex"
  | "onColorChange"
  | "min"
  | "max"
  | "step"
  | "onValueChange"
  | "effect"
  | "effectMode"
  | "effectActive"
  | "className"
  | "children"
> & {
  style?: React.CSSProperties;
  forwardedRef: React.ForwardedRef<HTMLButtonElement>;
};

const ShardsControlTile = ({
  controlType = "select",
  label,
  value,
  options = [],
  checked = false,
  onCheckedChange,
  colorHex,
  onColorChange,
  min = 0,
  max = 10,
  step = 0.1,
  onValueChange,
  effect,
  effectMode = "once",
  effectActive,
  className,
  children,
  style,
  forwardedRef,
}: ShardsControlTileProps) => {
    // `??`, not `||`: a defined `colorHex` (even "") is what the tile shows, as the old mount-time sync made it.
    const [internalColor, setInternalColor] = useState(colorHex ?? "#896abd");
    const [internalVal, setInternalVal] = useState(value !== undefined ? String(value) : (options[0] || "1"));
    const [internalChecked, setInternalChecked] = useState(Boolean(checked));
    const [colorKey, setColorKey] = useState(0);

    const [isSelectOpen, setIsSelectOpen] = useState(false);
    const [isColorOpen, setIsColorOpen] = useState(false);
    const [isDraggingSlider, setIsDraggingSlider] = useState(false);

    const containerRef = React.useRef<HTMLDivElement>(null);
    const sliderRef = React.useRef<HTMLDivElement>(null);
    // The tile's root element (the slider track, or the tile itself) is what
    // the Button's ref receives. No deps: re-attached on every commit, as the
    // inline ref callbacks this replaces were.
    React.useImperativeHandle(
      forwardedRef,
      () => (controlType === "slider" ? sliderRef.current : containerRef.current) as unknown as HTMLButtonElement,
    );

    // Outside click listener to dismiss open popovers
    useEffect(() => {
      if (!isSelectOpen && !isColorOpen) return;
      const handleOutsideClick = (e: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
          setIsSelectOpen(false);
          setIsColorOpen(false);
        }
      };
      const handleKey = (e: KeyboardEvent) => {
        if (e.key !== "Escape") return;
        setIsSelectOpen(false);
        setIsColorOpen(false);
        // Focus goes back to the control that opened the menu.
        containerRef.current?.querySelector<HTMLElement>("[aria-haspopup]")?.focus();
      };
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleKey);
      return () => {
        document.removeEventListener("mousedown", handleOutsideClick);
        document.removeEventListener("keydown", handleKey);
      };
    }, [isSelectOpen, isColorOpen]);

    // Keep internal state updated if props change dynamically: compared with
    // the props last seen and adjusted while rendering.
    const [seenProps, setSeenProps] = useState({ colorHex, value, checked });
    if (!Object.is(seenProps.colorHex, colorHex) || !Object.is(seenProps.value, value) || !Object.is(seenProps.checked, checked)) {
      setSeenProps({ colorHex, value, checked });
      if (!Object.is(seenProps.colorHex, colorHex) && colorHex !== undefined) setInternalColor(colorHex);
      if (!Object.is(seenProps.value, value) && value !== undefined) setInternalVal(String(value));
      if (!Object.is(seenProps.checked, checked) && checked !== undefined) setInternalChecked(Boolean(checked));
    }

    const displayLabel = label || children || "Shards";
    const displayColor = internalColor;
    const displayValue = internalVal;
    const displayChecked = internalChecked;

    const handleColorChange = (newHex: string) => {
      setInternalColor(newHex);
      setColorKey((prev) => prev + 1);
      onColorChange?.(newHex);
    };

    // Calculate numeric percentage for slider fill (0% to 100%)
    const numVal = !isNaN(Number(displayValue)) ? Number(displayValue) : min;
    const percentage = Math.max(0, Math.min(100, ((numVal - min) / (max - min)) * 100));

    // Ref to track if slider was already at 100% so pulse triggers exactly ONCE per 100% arrival
    const wasAt100Ref = React.useRef(percentage >= 99.5 || numVal >= max);
    const [sliderPulseKey, setSliderPulseKey] = useState(0);

    // Watch percentage to trigger pulse on 100% arrival
    useEffect(() => {
      if (controlType !== "slider") return;
      const isAt100 = percentage >= 99.5 || numVal >= max;
      if (isAt100) {
        if (!wasAt100Ref.current) {
          setSliderPulseKey((k) => k + 1);
          wasAt100Ref.current = true;
        }
      } else {
        wasAt100Ref.current = false;
      }
    }, [percentage, numVal, max, controlType]);

    // ── Effects ──────────────────────────────────────────────
    // What an effect reacts to: a slider at full, a toggle that is on, or
    // the current pick of a select / colour tile.
    const isAtMax = percentage >= 99.5 || numVal >= max;
    const fxSignal =
      controlType === "slider"
        ? isAtMax
        : controlType === "toggle"
          ? displayChecked
          : controlType === "color"
            ? displayColor
            : displayValue;
    const playable = effect && effect !== "none" ? effect : null;
    const reduceMotion = usePrefersReducedMotion();
    // The running `once` play (0 = idle). A landing while one is still
    // playing is folded into it, so dragging a colour doesn't restart it.
    const [fxPlay, setFxPlay] = useState(0);
    // Every play gets a fresh key, so a new landing restarts the layer.
    const [fxSeq, setFxSeq] = useState(0);
    const [hasPicked, setHasPicked] = useState(false);
    // A landing is a change of signal, noticed while rendering.
    const [lastSignal, setLastSignal] = useState(fxSignal);
    if (lastSignal !== fxSignal) {
      setLastSignal(fxSignal);
      // Booleans land on the way up only: filling the slider, switching on.
      if (fxSignal !== false) {
        if (typeof fxSignal !== "boolean") setHasPicked(true);
        if (playable && effectMode === "once" && !reduceMotion && fxPlay === 0) {
          setFxSeq(fxSeq + 1);
          setFxPlay(fxSeq + 1);
        }
      }
    }

    const loopOn =
      Boolean(playable) &&
      effectMode === "continuous" &&
      !reduceMotion &&
      (effectActive ?? (typeof fxSignal === "boolean" ? fxSignal : hasPicked));
    const loopLayer = useLinger(loopOn);
    // Both dropdowns stay mounted through their exit animation.
    const selectMenu = useLinger(isSelectOpen);
    const colorMenu = useLinger(isColorOpen);
    const fxTint = controlType === "color" ? displayColor : undefined;
    const effectLayers = playable && (
      <>
        {loopLayer.mounted && (
          <ShardsEffectLayer
            effect={playable}
            mode="continuous"
            leaving={loopLayer.leaving}
            color={fxTint}
            onDone={loopLayer.done}
          />
        )}
        {fxPlay > 0 && (
          <ShardsEffectLayer
            key={fxPlay}
            effect={playable}
            mode="once"
            color={fxTint}
            onDone={() => setFxPlay(0)}
          />
        )}
      </>
    );

    // Dragging logic for full-tile slider
    const handleSliderMove = React.useCallback(
      (clientX: number) => {
        if (!sliderRef.current) return;
        const rect = sliderRef.current.getBoundingClientRect();
        const offsetX = Math.max(0, Math.min(rect.width, clientX - rect.left));
        const ratio = offsetX / rect.width;
        let rawVal = min + ratio * (max - min);

        // Round to step precision
        if (step) {
          const precision = (step.toString().split(".")[1] || "").length;
          rawVal = Number(Math.round(Number(rawVal + "e" + precision)) + "e-" + precision);
        }
        const clampedVal = Math.max(min, Math.min(max, rawVal));
        const valStr = step < 1 ? clampedVal.toFixed(1) : String(Math.round(clampedVal));

        setInternalVal(valStr);
        onValueChange?.(Number(valStr));
      },
      [min, max, step, onValueChange]
    );

    const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
      if (controlType !== "slider") return;
      setIsDraggingSlider(true);
      handleSliderMove(e.clientX);
    };

    const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
      if (controlType !== "slider") return;
      if (e.touches[0]) {
        setIsDraggingSlider(true);
        handleSliderMove(e.touches[0].clientX);
      }
    };

    useEffect(() => {
      if (!isDraggingSlider) return;

      const onMouseMove = (e: MouseEvent) => handleSliderMove(e.clientX);
      const onMouseUp = () => setIsDraggingSlider(false);
      const onTouchMove = (e: TouchEvent) => {
        if (e.touches[0]) handleSliderMove(e.touches[0].clientX);
      };
      const onTouchEnd = () => setIsDraggingSlider(false);

      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchend", onTouchEnd);

      return () => {
        window.removeEventListener("mousemove", onMouseMove);
        window.removeEventListener("mouseup", onMouseUp);
        window.removeEventListener("touchmove", onTouchMove);
        window.removeEventListener("touchend", onTouchEnd);
      };
    }, [isDraggingSlider, handleSliderMove]);

    // Handle tile click for non-slider controls
    const handleTileClick = (e: React.MouseEvent<HTMLDivElement>) => {
      if (controlType === "slider") return;
      // Prevent tile click when clicking directly inside interactive child controls
      if ((e.target as HTMLElement).closest(".custom-control-interactive")) return;

      if (controlType === "toggle") {
        const next = !displayChecked;
        setInternalChecked(next);
        onCheckedChange?.(next);
      } else if (controlType === "select") {
        setIsSelectOpen((prev) => !prev);
      } else if (controlType === "color") {
        setIsColorOpen((prev) => !prev);
      }
    };

    /* SPECIAL RENDER FOR FULL TILE RANGE SLIDER BUTTON */
    if (controlType === "slider") {
      return (
        <div className="relative w-full rounded-full keep-rounded isolation-auto" style={style}>
          {/* Keyframes for Beacon Radar Pulse when reaching 100% */}
          <style
            dangerouslySetInnerHTML={{
              __html: `
                @keyframes beacon-ping-once {
                  0% {
                    transform: scale(1);
                    opacity: 0.85;
                  }
                  70%, 100% {
                    transform: scale(1.18, 1.55);
                    opacity: 0;
                  }
                }
                @keyframes beacon-aura-once {
                  0% {
                    opacity: 0.95;
                  }
                  45% {
                    opacity: 0.6;
                  }
                  100% {
                    opacity: 0;
                  }
                }
              `,
            }}
          />

          {/* Smooth Soft Aura Beacon Ring & Ping Wave on reaching 100% (Identical to Beacon Pulse button variant) */}
          {effect === undefined && sliderPulseKey > 0 && (
            <div key={`beacon-pulse-${sliderPulseKey}`} className="absolute inset-0 z-0 pointer-events-none">
              {/* Primary Ping Expanding Radar Ring */}
              <span
                className="absolute inset-0 rounded-full keep-rounded bg-primary/40 pointer-events-none"
                style={{
                  animation: "beacon-ping-once 1.8s cubic-bezier(0, 0, 0.2, 1) forwards",
                }}
              />
              {/* Secondary Offset Border Ping Ring */}
              <span
                className="absolute inset-0 rounded-full keep-rounded border-2 border-primary/50 pointer-events-none"
                style={{
                  animation: "beacon-ping-once 1.8s cubic-bezier(0, 0, 0.2, 1) 0.15s forwards",
                }}
              />
              {/* Soft Aura Glow */}
              <span
                className="absolute -inset-1.5 rounded-full keep-rounded bg-primary/25 blur-md pointer-events-none"
                style={{
                  animation: "beacon-aura-once 1.8s ease-out forwards",
                }}
              />
            </div>
          )}

          <div
            ref={sliderRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            className={cn(
              "relative z-10 flex items-center justify-between w-full h-12 px-5 rounded-full keep-rounded select-none group cursor-pointer bg-card text-foreground transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none active:scale-[0.99] active:duration-200",
              isAtMax
                ? "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-12px_color-mix(in_oklab,var(--primary)_40%,transparent)]"
                : "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
              className
            )}
          >
            {/* Filled Active Drag Pill Surface with vertical border line & handle cursor */}
            <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-full keep-rounded">
              <div
                className="absolute bottom-0 left-0 top-0 bg-primary/10 shadow-[inset_-2px_0_0_color-mix(in_oklab,var(--primary)_28%,transparent)] transition-[width] duration-75 motion-reduce:transition-none"
                style={{ width: `${percentage}%` }}
              />
            </div>

            {effectLayers}

            {/* Label on Left */}
            <span className="relative z-10 text-foreground font-semibold text-xs tracking-wide pointer-events-none">
              {displayLabel}
            </span>

            {/* Value Display on Right */}
            <span className="relative z-10 font-mono text-xs font-semibold text-foreground pointer-events-none">
              {displayValue}
            </span>
          </div>
        </div>
      );
    }

    return (
      <div
        ref={containerRef}
        onClick={handleTileClick}
        className={cn(
          "relative flex items-center justify-between w-full h-12 pl-5 pr-3 py-2.5 rounded-full keep-rounded text-xs font-semibold select-none group cursor-pointer bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] active:scale-[0.99] active:duration-200",
          (selectMenu.mounted || colorMenu.mounted) ? "z-30" : "z-10",
          className
        )}
        style={style}
      >
        {/* Shards Color Animation Keyframes */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              @keyframes shards-sweep-anim {
                0% {
                  transform: translateX(-120%) skewX(-20deg);
                  opacity: 0;
                }
                20% {
                  opacity: 0.95;
                }
                75% {
                  opacity: 0.95;
                }
                100% {
                  transform: translateX(220%) skewX(-20deg);
                  opacity: 0;
                }
              }
              @keyframes shards-bg-pulse {
                0% {
                  opacity: 0;
                }
                25% {
                  opacity: 0.45;
                }
                70% {
                  opacity: 0.2;
                }
                100% {
                  opacity: 0;
                }
              }
              @keyframes shards-border-glow {
                0% {
                  opacity: 0;
                }
                25% {
                  opacity: 1;
                }
                100% {
                  opacity: 0;
                }
              }
              @keyframes shards-radial-burst {
                0% {
                  transform: scale(0.1);
                  opacity: 0.95;
                }
                50% {
                  opacity: 0.6;
                }
                100% {
                  transform: scale(4);
                  opacity: 0;
                }
              }
            `,
          }}
        />

        {/* Dynamic Animated Background Effect on Color Change */}
        {effect === undefined && controlType === "color" && colorKey > 0 && (
          <div
            key={`shards-color-anim-${colorKey}`}
            className="absolute inset-0 rounded-full keep-rounded overflow-hidden pointer-events-none z-0"
            style={{ borderRadius: "inherit" }}
          >
            {/* Ambient Background Glow Flash */}
            <div
              className="absolute inset-0 rounded-full keep-rounded pointer-events-none"
              style={{
                borderRadius: "inherit",
                backgroundColor: displayColor,
                animation: "shards-bg-pulse 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            />

            {/* Radial Color Shockwave Burst from the right (color indicator) */}
            <div
              className="absolute right-6 top-1/2 -translate-y-1/2 w-28 h-28 -mr-14 -mt-14 rounded-full keep-rounded pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${colorWithAlpha(displayColor, 0.85)} 0%, ${colorWithAlpha(displayColor, 0.4)} 45%, transparent 70%)`,
                animation: "shards-radial-burst 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            />

            {/* Luminous Wave Sweep */}
            <div
              className="absolute inset-0 w-full h-full pointer-events-none"
              style={{
                borderRadius: "inherit",
                background: `linear-gradient(90deg, transparent 0%, ${colorWithAlpha(displayColor, 0.25)} 15%, ${colorWithAlpha(displayColor, 0.95)} 50%, ${colorWithAlpha(displayColor, 0.25)} 85%, transparent 100%)`,
                animation: "shards-sweep-anim 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            />

            {/* Glowing Border Pulse Ring */}
            <div
              className="absolute inset-0 rounded-full keep-rounded pointer-events-none"
              style={{
                borderRadius: "inherit",
                boxShadow: `0 0 0 2px ${displayColor}, 0 0 20px 4px ${colorWithAlpha(displayColor, 0.6)}`,
                animation: "shards-border-glow 0.85s cubic-bezier(0.16, 1, 0.3, 1) forwards",
              }}
            />
          </div>
        )}

        {effectLayers}

        {/* Label on Left */}
        <span className="relative z-10 text-foreground/90 font-semibold tracking-wide shrink-0 transition-colors duration-200 pointer-events-none">
          {displayLabel}
        </span>

        {/* Right Control UI depending on controlType */}
        <div className="relative z-20 flex min-w-0 items-center gap-2.5">
          {/* 1. Custom Color Picker Trigger */}
          {controlType === "color" && (
            <div className="custom-control-interactive min-w-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsColorOpen(!isColorOpen);
                }}
                aria-haspopup="dialog"
                aria-expanded={isColorOpen}
                className="flex cursor-pointer items-center gap-2 rounded-full keep-rounded transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none active:scale-95 active:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span
                  className="size-5 rounded-full keep-rounded shadow-[0_0_0_2px_var(--card),0_1px_3px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:scale-110"
                  style={{ backgroundColor: displayColor }}
                />
                <span className="font-mono text-xs text-foreground font-medium px-3 py-1.5 rounded-full keep-rounded bg-[#F7F7F6] dark:bg-background/50">
                  {displayColor}
                </span>
              </button>
            </div>
          )}

          {/* 2. Custom Animated Dropdown Select Trigger */}
          {controlType === "select" && (
            <div className="custom-control-interactive min-w-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setIsSelectOpen(!isSelectOpen);
                }}
                aria-haspopup="listbox" aria-expanded={isSelectOpen} className="flex min-w-0 max-w-full cursor-pointer items-center gap-1.5 rounded-full keep-rounded bg-[#F7F7F6] py-1.5 pl-2.5 pr-2 text-xs font-semibold text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 active:scale-95 active:duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span className="truncate">{displayValue || "Select"}</span>
                <ChevronDownIcon animated={false} className={cn("size-3.5 text-muted-foreground transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", isSelectOpen && "rotate-180")} />
              </button>
            </div>
          )}

          {/* 3. Toggle Switch Control */}
          {controlType === "toggle" && (
            <button
              type="button"
              role="switch"
              aria-checked={displayChecked}
              onClick={(e) => {
                e.stopPropagation();
                const next = !displayChecked;
                setInternalChecked(next);
                onCheckedChange?.(next);
              }}
              className={cn(
                "relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full keep-rounded border-2 border-transparent transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card custom-control-interactive",
                displayChecked ? "bg-primary" : "bg-[#EFEFED] dark:bg-background/70"
              )}
            >
              <span
                className={cn(
                  "pointer-events-none inline-block h-4 w-4 transform rounded-full keep-rounded shadow-md ring-0 transition duration-300 ease-in-out",
                  displayChecked
                    ? "translate-x-4 bg-primary-foreground"
                    : "translate-x-0 bg-background dark:bg-foreground"
                )}
              />
            </button>
          )}
        </div>

        {controlType === "color" && colorMenu.mounted && (
          <ColorPickerPopover
            color={displayColor}
            onChange={handleColorChange}
            onClose={() => setIsColorOpen(false)}
            leaving={colorMenu.leaving}
            onDone={colorMenu.done}
          />
        )}

        {controlType === "select" && selectMenu.mounted && (
          <ShardsSelectMenu
            options={options.length > 0 ? options : ["Right", "Left", "Center", "Full"]}
            value={displayValue}
            leaving={selectMenu.leaving}
            onSelect={(opt) => {
              setInternalVal(opt);
              onValueChange?.(opt);
              setIsSelectOpen(false);
            }}
            onClose={() => setIsSelectOpen(false)}
            onDone={selectMenu.done}
          />
        )}
      </div>
    );
};

const ButtonBase = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "outline",
      size = "default",
      children,
      loading,
      color,
      onClick,
      iconLeft,
      iconRight,
      showArrow,
      style,
      controlType = "select",
      label,
      value,
      options = [],
      checked = false,
      onCheckedChange,
      colorHex,
      onColorChange,
      min = 0,
      max = 10,
      step = 0.1,
      onValueChange,
      effect,
      effectMode,
      effectActive,
      ...props
    },
    ref,
  ) => {
    const [ripples, setRipples] = useState<Ripple[]>([]);

    const iconOnly = !children && Boolean(iconLeft || iconRight);
    const combinedStyle = style;

    useEffect(() => {
      const styleId = "ripple-animation-style";
      if (document.getElementById(styleId)) return;

      const style = document.createElement("style");
      style.id = styleId;
      style.innerHTML = `
            @keyframes ripple-effect {
                from {
                    transform: scale(0);
                    opacity: 1;
                }
                to {
                    transform: scale(2);
                    opacity: 0;
                }
            }
            .animate-ripple {
                animation: ripple-effect 0.7s ease-out forwards;
            }
        `;
      document.head.appendChild(style);
    }, []);

    const createRipple = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (loading) return;

      const button = event.currentTarget;
      const rect = button.getBoundingClientRect();
      const rippleSize = Math.max(rect.width, rect.height);
      const x = event.clientX - rect.left - rippleSize / 2;
      const y = event.clientY - rect.top - rippleSize / 2;

      const newRipple: Ripple = { x, y, size: rippleSize, id: Date.now() };

      setRipples((currentRipples) => [...currentRipples, newRipple]);

      setTimeout(() => {
        setRipples((currentRipples) => currentRipples.slice(1));
      }, 700);

      onClick?.(event);
    };

    const baseClasses =
      variant === "slide-icon" ||
      variant === "slide-icon-loop" ||
      variant === "slide-text" ||
      variant === "slide-text-down" ||
      variant === "slide-text-bounce"
        ? "relative inline-flex items-center justify-center rounded-full keep-rounded text-sm font-semibold transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer group bg-card text-foreground hover:bg-primary hover:text-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] active:duration-200 overflow-hidden"
        : variant === "expand-icon" || variant === "slide-bg"
        ? "relative inline-flex items-center justify-center rounded-full keep-rounded text-sm font-semibold transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer group bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] active:duration-200 overflow-hidden"
        : "relative inline-flex items-center justify-center rounded-full keep-rounded text-sm font-semibold transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98] cursor-pointer group bg-card text-foreground hover:bg-primary hover:text-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] active:duration-200";

    const sizeClasses = {
      default: iconOnly ? "h-12 w-12 p-0" : "h-12 py-2.5 px-6",
      sm: iconOnly ? "h-10 w-10 p-0" : "h-10 px-4 rounded-full keep-rounded text-xs",
      lg: iconOnly ? "h-14 w-14 p-0" : "h-14 px-8 rounded-full keep-rounded text-base",
    };

    const rippleColor = "bg-primary/10 dark:bg-white/10";

    const activeIcon = iconRight || iconLeft;

    // The plain surfaces short-circuit ahead of every animated variant: they
    // share one render and differ only by the token classes above.
    if (PLAIN_VARIANTS[variant]) {
      const isPricingVariant = typeof variant === "string" && variant.startsWith("pricing-");
      const isTypographic = variant === "pricing-typographic" || variant === "pricing-typographic-muted";
      const isTypographicMuted = variant === "pricing-typographic-muted";
      const isFlexCol = typeof className === "string" && className.includes("flex-col");
      const isJustifyBetween = typeof className === "string" && className.includes("justify-between");
      return (
        <button
          className={cn(
            "group relative inline-flex items-center justify-center text-sm font-semibold transition-[background-color,color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none overflow-hidden cursor-pointer",
            "focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            "disabled:opacity-50 disabled:pointer-events-none active:duration-200",
            isPricingVariant
              ? "gap-2.5 font-sans rounded-full keep-rounded"
              : "rounded-full keep-rounded active:scale-[0.98]",
            !isPricingVariant && sizeClasses[size],
            PLAIN_VARIANTS[variant],
            // Icon-only: a square on the variant's own height, whatever it sets.
            iconOnly && !isPricingVariant && "w-auto aspect-square px-0",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          style={combinedStyle}
          {...props}
        >
          {/* Typographic sliding curtain effect */}
          {isTypographic && (
            <div
              className={cn(
                "absolute inset-0 translate-y-[100%] rounded-[inherit] keep-rounded group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] pointer-events-none",
                isTypographicMuted ? "bg-primary" : "bg-black/20",
              )}
            />
          )}

          <span
            className={cn(
              "relative z-10 inline-flex items-center justify-center gap-3 transition-colors duration-500",
              isJustifyBetween && "w-full justify-between",
              isFlexCol && "w-full h-full flex-col items-stretch justify-between gap-0",
              isTypographicMuted && "group-hover:text-primary-foreground",
            )}
          >
            {loading && <Loader2 className="h-4 w-4 animate-spin" />}
            {!loading && iconLeft && (
              <span className="inline-flex items-center">{iconLeft}</span>
            )}
            {children}
            {!loading && (iconRight || (showArrow && !iconRight)) && (
              isTypographic && !iconRight ? (
                <div className="relative z-10 w-4 h-4 overflow-hidden flex items-center">
                  <ArrowRightIcon animated={false} className="absolute w-4 h-4 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                  <ArrowRightIcon animated={false} className="absolute w-4 h-4 translate-x-0 group-hover:translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
                </div>
              ) : (
                <span className="inline-flex items-center transition-transform duration-200 group-hover:translate-x-1">
                  {iconRight ?? <ArrowRightIcon animated={false} className="w-4 h-4 stroke-[2] transition-transform duration-200 group-hover:translate-x-1" />}
                </span>
              )
            )}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Variant: Animated Customizable Control Tile with Custom Popover Dropdown & Custom Color Picker Modal
    if (variant === "shards-control") {
      return (
        <ShardsControlTile
          controlType={controlType}
          label={label}
          value={value}
          options={options}
          checked={checked}
          onCheckedChange={onCheckedChange}
          colorHex={colorHex}
          onColorChange={onColorChange}
          min={min}
          max={max}
          step={step}
          onValueChange={onValueChange}
          effect={effect}
          effectMode={effectMode}
          effectActive={effectActive}
          className={className}
          style={combinedStyle}
          forwardedRef={ref}
        >
          {children}
        </ShardsControlTile>
      );
    }

    // Style 1: Upwards Text Roll (Initial text goes UP, duplicate comes from BOTTOM)
    if (variant === "slide-text") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Invisible copy holds the width; both visible labels are absolute
              and travel the button's full height, so the outgoing one clears
              the top edge completely and both land on the same centre. */}
          <span aria-hidden className="invisible inline-flex items-center gap-2">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          <span className="absolute inset-0 inline-flex items-center justify-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:-translate-y-full">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          <span aria-hidden className="absolute inset-0 inline-flex items-center justify-center gap-2 translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Style 2: Downwards Text Roll (Initial text goes DOWN, duplicate comes from TOP)
    if (variant === "slide-text-down") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Same construction as slide-text, mirrored - see the note there. */}
          <span aria-hidden className="invisible inline-flex items-center gap-2">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          <span className="absolute inset-0 inline-flex items-center justify-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-full">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          <span aria-hidden className="absolute inset-0 inline-flex items-center justify-center gap-2 -translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Style 3: Homepage Hero Staggered Character Spring Bounce (Exact Homepage Hero Animation)
    if (variant === "slide-text-bounce") {
      const text = typeof children === "string" ? children : "Spring Bounce";
      const letters = text.split("");

      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Main Initial Character Row (Spring Bounce Out Upwards on Hover) */}
          <span className="inline-flex items-center justify-center">
            {loading && <Loader2 className="h-4 w-4 mr-2" />}
            {letters.map((char, index) => (
              <span
                key={index}
                className="inline-block transition-all duration-300 group-hover:-translate-y-6 group-hover:opacity-0 group-hover:scale-50"
                style={{
                  transitionDelay: `${index * 25}ms`,
                  transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>

          {/* Duplicate Character Row (Spring Bounce In from Bottom on Hover) */}
          <span className="absolute inset-0 inline-flex items-center justify-center">
            {loading && <Loader2 className="h-4 w-4 mr-2" />}
            {letters.map((char, index) => (
              <span
                key={index}
                className="inline-block translate-y-6 opacity-0 scale-50 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-hover:scale-100"
                style={{
                  transitionDelay: `${index * 25}ms`,
                  transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Variant: Expand Icon Color Fill (Ultra-slow 1.6s radial background expansion)
    if (variant === "expand-icon") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden transition-all duration-700",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Content Wrapper (Highest Z-index z-50 to guarantee text stays strictly on top of all bg layers) */}
          <span className="relative z-50 flex items-center justify-center gap-3">
            {iconLeft && (
              <span className="relative flex items-center justify-center h-7 w-7 rounded-full keep-rounded text-primary-foreground z-30 shrink-0 shadow-sm">
                {/* Layer 1: Initial Icon BG (Fades out on hover) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary/20 transition-opacity duration-700 ease-in-out group-hover:opacity-0 pointer-events-none z-0" />

                {/* Layer 2: Hover Icon Circle BG (Fades in to theme primary-foreground on hover) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary-foreground opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none z-10" />

                {/* Layer 3: Ultra-Slow 1.6s Radial Primary Layer (Scales out slowly from icon center to fill entire button) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary transition-transform duration-[1600ms] [transition-timing-function:cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[30] pointer-events-none -z-10" />

                {/* Icon Symbol: text-primary-foreground initially, text-primary on hover */}
                <span className="relative z-20 flex items-center justify-center text-primary-foreground group-hover:text-primary transition-colors duration-700">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : iconLeft}
                </span>
              </span>
            )}

            {/* Main Label Text (Elevated Z-Index z-50; transitions to primary-foreground on hover) */}
            <span className="relative z-50 transition-colors duration-700 text-foreground group-hover:!text-primary-foreground font-semibold">
              {children}
            </span>

            {iconRight && !iconLeft && (
              <span className="relative flex items-center justify-center h-7 w-7 rounded-full keep-rounded text-primary-foreground z-30 shrink-0 shadow-sm">
                {/* Layer 1: Initial Icon BG (Fades out on hover) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary/20 transition-opacity duration-700 ease-in-out group-hover:opacity-0 pointer-events-none z-0" />

                {/* Layer 2: Hover Icon Circle BG (Fades in to theme primary-foreground on hover) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary-foreground opacity-0 transition-opacity duration-700 ease-in-out group-hover:opacity-100 pointer-events-none z-10" />

                {/* Layer 3: Ultra-Slow 1.6s Radial Primary Layer (Scales out slowly from icon center to fill entire button) */}
                <span className="absolute inset-0 rounded-full keep-rounded bg-primary transition-transform duration-[1600ms] [transition-timing-function:cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[30] pointer-events-none -z-10" />

                {/* Icon Symbol: text-primary-foreground initially, text-primary on hover */}
                <span className="relative z-20 flex items-center justify-center text-primary-foreground group-hover:text-primary transition-colors duration-700">
                  {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : iconRight}
                </span>
              </span>
            )}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Variant: Horizontal Slide Background Wipe (Background slides in from left to right on hover)
    if (variant === "slide-bg") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Variant: Slide BG Top (Top to bottom fill)
    if (variant === "slide-bg-top") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary -translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Slide BG Bottom (Bottom to top fill)
    if (variant === "slide-bg-bottom") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Slide BG Right (Right to left fill)
    if (variant === "slide-bg-right") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Scale Up (Center pop scale background)
    if (variant === "scale-up") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary scale-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:scale-100 rounded-full keep-rounded pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Shine Sweep (Solid block color with border, 100% working auto-sweeping glare pass)
    if (variant === "shine-sweep") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 bg-primary text-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_color-mix(in_oklab,var(--primary)_60%,transparent)]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Continuous Auto-Sweeping White Glare Beam */}
          <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/70 to-transparent -skew-x-12 animate-[shine-sweep-keyframe_2.5s_infinite] pointer-events-none z-10" />

          {/* Plain <style> rather than styled-jsx, which only compiles under
              Next.js — everywhere else React rejects its unknown attribute and
              TypeScript fails the build. */}
          <style
            dangerouslySetInnerHTML={{
              __html: `@keyframes shine-sweep-keyframe {
  0% { transform: translateX(-150%) skewX(-12deg); }
  100% { transform: translateX(350%) skewX(-12deg); }
}`,
            }}
          />

          <span className="relative z-20 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && (
              <span className="flex items-center justify-center">{iconLeft}</span>
            )}
            {children}
            {!loading && iconRight && (
              <span className="flex items-center justify-center">
                {iconRight}
              </span>
            )}
          </span>
        </button>
      );
    }

    // Variant: Glow Pulse (Shadow pulse animation)
    if (variant === "glow-pulse") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground hover:shadow-[0_0_28px_-2px_color-mix(in_oklab,var(--primary)_60%,transparent)] hover:scale-[1.03]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Skew Slide (Diagonal skewed background slide)
    if (variant === "skew-slide") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary -skew-x-12 -translate-x-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-0 group-hover:scale-125 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Border Expand (Outset border outline expansion)
    if (variant === "border-expand") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 transition-all duration-300 hover:ring-2 hover:ring-primary/30 hover:ring-offset-2 hover:ring-offset-background",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Icon Rotate (Icon 360 spin on hover)
    if (variant === "icon-rotate") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && (
              <span className="transition-transform duration-500 group-hover:rotate-180">
                {iconLeft}
              </span>
            )}
            {children}
            {!loading && iconRight && (
              <span className="transition-transform duration-500 group-hover:rotate-180">
                {iconRight}
              </span>
            )}
          </span>
        </button>
      );
    }

    // Variant: Icon Bounce (Icon spring bounce on hover)
    if (variant === "icon-bounce") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && (
              <span className="transition-transform duration-300 group-hover:-translate-y-1">
                {iconLeft}
              </span>
            )}
            {children}
            {!loading && iconRight && (
              <span className="transition-transform duration-300 group-hover:translate-x-1.5">
                {iconRight}
              </span>
            )}
          </span>
        </button>
      );
    }

    // Variant: Icon Spin (Infinite smooth spin on hover)
    if (variant === "icon-spin") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && (
              <span className="group-hover:animate-spin">
                {iconLeft}
              </span>
            )}
            {children}
            {!loading && iconRight && (
              <span className="group-hover:animate-spin">
                {iconRight}
              </span>
            )}
          </span>
        </button>
      );
    }

    // Variant: Curtain Reveal (Vertical split curtain wipe)
    if (variant === "curtain-reveal") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-x-0 top-0 h-1/2 bg-primary -translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />
          <span className="absolute inset-x-0 bottom-0 h-1/2 bg-primary translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Pulse Glow (Ambient continuous glow pulse)
    if (variant === "pulse-glow") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground shadow-[0_0_20px_rgba(59,130,246,0.6)] animate-pulse",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Shimmer Beam (Continuous diagonal glossy beam sweep)
    if (variant === "shimmer-beam") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5 bg-primary text-primary-foreground",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-[shimmer_2.5s_infinite] pointer-events-none z-10" />
          <span className="relative z-20 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Neon Aura (Continuous glowing neon shadow ring)
    if (variant === "neon-aura") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground border-2 border-primary/30 shadow-[0_0_15px_var(--primary,#3b82f6)] animate-bounce",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Border Beam (Continuous traveling border light beam)
    if (variant === "border-beam") {
      return (
        <div className="relative inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden isolation-auto">
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_70%,var(--primary,#3b82f6)_100%)] animate-[spin_3s_linear_infinite]" />
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto bg-background",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && <span>{iconLeft}</span>}
              {children}
              {!loading && iconRight && <span>{iconRight}</span>}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Radar Ping (Continuous radar pulse ping)
    if (variant === "radar-ping") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 rounded-full keep-rounded bg-primary animate-ping opacity-30 pointer-events-none" />
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Gradient Flow (Continuous animated gradient shift)
    if (variant === "gradient-flow") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-[linear-gradient(90deg,var(--primary,#3b82f6),#ec4899,#8b5cf6,var(--primary,#3b82f6))] bg-[length:200%_auto] animate-[gradient_4s_linear_infinite] text-white",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Keyframes travel with the variant so the animation survives a copy
              into a project whose globals.css never defined `gradient`. */}
          <style
            dangerouslySetInnerHTML={{
              __html: `@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`,
            }}
          />
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Breathe Glow (Slow breathing glow opacity scale)
    if (variant === "breathe-glow") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite] shadow-[0_0_30px_rgba(59,130,246,0.8)]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Spotlight Beam (Moving spotlight radial glow)
    if (variant === "spotlight") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5 bg-primary text-primary-foreground",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--primary,#3b82f6)_0%,transparent_70%)] animate-[pulse_2s_infinite] opacity-60 pointer-events-none" />
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Cosmic Orbit (Spinning outer ring dot)
    if (variant === "cosmic-orbit") {
      return (
        <div className="relative inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden isolation-auto">
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_75%,var(--primary,#3b82f6)_100%)] animate-[spin_2.5s_linear_infinite]" />
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto bg-background",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && <span>{iconLeft}</span>}
              {children}
              {!loading && iconRight && <span>{iconRight}</span>}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Cyber Scan (Moving horizontal scan line)
    if (variant === "cyber-scan") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5 bg-zinc-950 text-cyan-400 border border-cyan-500/50 shadow-[0_0_15px_rgba(6,182,212,0.4)]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-x-0 h-[2px] bg-cyan-400 animate-[bounce_1.5s_infinite] pointer-events-none z-10 opacity-70" />
          <span className="relative z-20 flex items-center justify-center gap-2 font-semibold tracking-wider">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Glassmorphism (Frosted glass blur effect)
    if (variant === "glassmorphism") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-white/10 dark:bg-white/5 backdrop-blur-md border border-white/20 dark:border-white/10 shadow-lg text-foreground hover:bg-white/20 transition-all duration-300",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Floating Shadow (Elevation float animation)
    if (variant === "floating-shadow") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground shadow-md hover:-translate-y-1 hover:shadow-xl transition-all duration-300",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Magnetic Pull (Inner scale pulse)
    if (variant === "magnetic-pull") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground transition-transform duration-300 hover:scale-[1.05] active:scale-[0.95]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Glitch Cyber (Cyberpunk RGB glitch effect)
    if (variant === "glitch-cyber") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-black text-lime-400 border border-lime-400 hover:shadow-[3px_3px_0px_#f43f5e] transition-all duration-150 font-mono uppercase tracking-widest",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: 3D Press (Neumorphic 3D depth press)
    // Variant: 3D (a raised face over a darker edge and a ground shadow; the
    // face sinks toward the edge on hover and all the way down on press)
    if (variant === "3d") {
      return (
        <button
          className={cn(
            "relative inline-flex w-max cursor-pointer rounded-full keep-rounded border-0 bg-transparent p-0 text-sm font-semibold text-primary-foreground group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:opacity-50 disabled:pointer-events-none",
            size === "sm" ? "h-10 rounded-full keep-rounded text-xs" : size === "lg" ? "h-14 text-base" : "h-12",
            className,
          )}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Ground shadow - spreads as the face lifts, tightens as it presses */}
          <span
            aria-hidden
            className="absolute inset-0 translate-y-1.5 rounded-[inherit] keep-rounded bg-black/30 blur-[2px] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-1 group-active:translate-y-0.5 group-active:duration-200"
          />
          {/* Edge - the same primary, darkened, sitting where the face rests */}
          <span
            aria-hidden
            className="absolute inset-0 rounded-[inherit] keep-rounded bg-primary brightness-[.55]"
          />
          {/* Face */}
          <span
            className={cn(
              "relative flex h-full items-center justify-center gap-2 rounded-[inherit] keep-rounded bg-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none -translate-y-1.5 group-hover:-translate-y-1 group-active:-translate-y-px group-active:duration-200",
              size === "sm" ? "px-4" : size === "lg" ? "px-8" : "px-6",
            )}
          >
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    if (variant === "3d-press") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground border-b-4 border-[color:color-mix(in_oklab,var(--primary)_70%,black)] active:border-b-0 active:translate-y-1 transition-all duration-100",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Liquid Fill (Liquid wave rise fill)
    if (variant === "liquid-fill") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-primary rounded-t-full translate-y-full transition-transform duration-700 ease-out group-hover:translate-y-0 pointer-events-none z-0" />
          <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: 3D Flip (CodePen 3D Perspective Card Flip)
    if (variant === "3d-flip") {
      return (
        <div className="perspective-1000 group inline-block">
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max px-5 py-2.5 bg-primary text-primary-foreground transition-transform duration-500 [transform-style:preserve-3d] group-hover:[transform:rotateX(180deg)]",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="flex items-center justify-center gap-2 font-semibold [backface-visibility:hidden]">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && <span>{iconLeft}</span>}
              {children}
              {!loading && iconRight && <span>{iconRight}</span>}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Holographic (Iridescent prismatic metallic sheen)
    if (variant === "holographic") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-5 py-2.5 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 text-white shadow-lg hover:brightness-125 transition-all duration-300",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="absolute inset-0 bg-[linear-gradient(115deg,transparent_20%,rgba(255,255,255,0.4)_40%,transparent_60%)] animate-[shimmer_3s_infinite] pointer-events-none" />
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Laser Border (Continuous high-voltage glowing laser outline)
    if (variant === "laser-border") {
      return (
        <div className="relative inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden isolation-auto">
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,#ef4444,#f59e0b,#10b981,#3b82f6,#ef4444)] animate-[spin_1.5s_linear_infinite]" />
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto bg-black text-white dark:bg-black",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && <span>{iconLeft}</span>}
              {children}
              {!loading && iconRight && <span>{iconRight}</span>}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Electric Pulse (High frequency electric jitter shadow)
    if (variant === "electric-pulse") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-yellow-400 text-black font-semibold shadow-[0_0_20px_#facc15] animate-[pulse_1s_infinite]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Neon Sign (Retro 80s flicker neon tube text)
    if (variant === "neon-sign") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-5 py-2.5 bg-zinc-950 text-fuchsia-400 border border-fuchsia-500 shadow-[0_0_15px_#d946ef] animate-[pulse_2s_infinite]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold tracking-wider">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Sliding Icon Physics (Horizontal rounded icon slide)
    if (variant === "slide-icon") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max pl-4 pr-3.5 gap-3",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Sliding Left Icon on Hover */}
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 flex items-center justify-center h-7 w-7 rounded-full keep-rounded bg-primary-foreground text-primary shadow-xs -translate-x-10 opacity-0 blur-[3px] group-hover:translate-x-0 group-hover:opacity-100 group-hover:blur-0 transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none z-20">
            {activeIcon}
          </span>

          {/* Main Button Label Text */}
          <span className="relative z-10 font-semibold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-x-[36px]">
            {children}
          </span>

          {/* Initial Right Icon (slides out to right on hover) */}
          <span className="relative z-10 flex items-center justify-center h-7 w-7 rounded-full keep-rounded bg-[#F7F7F6] dark:bg-background/50 text-foreground group-hover:translate-x-10 group-hover:opacity-0 group-hover:blur-[3px] transition-[transform,opacity,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none">
            {loading ? <Loader2 className="h-4 w-4" /> : activeIcon}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Variant: Slide Icon Loop (same rounded icon as slide-icon, but the arrow
    // never rests: it travels out of the circle to the right and re-enters
    // from the left, on a loop. The circle clips it, so only the pass shows.)
    if (variant === "slide-icon-loop") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max pl-4 pr-3.5 gap-3",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Plain <style> rather than styled-jsx — see shine-sweep. */}
          <style
            dangerouslySetInnerHTML={{
              __html: `@keyframes slide-icon-loop {
  0%   { transform: translateX(-100%); animation-timing-function: ease-out; }
  50%  { transform: translateX(0);     animation-timing-function: ease-in; }
  100% { transform: translateX(100%); }
}`,
            }}
          />

          <span className="relative z-10 font-semibold">{children}</span>

          {/* Looping Right Icon (circle clips the arrow as it wraps around) */}
          <span className="relative z-10 flex items-center justify-center h-7 w-7 rounded-full keep-rounded bg-[#F7F7F6] dark:bg-background/50 text-foreground overflow-hidden transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:bg-primary-foreground group-hover:text-primary">
            {loading ? (
              <Loader2 className="h-4 w-4" />
            ) : (
              <span className="flex items-center justify-center animate-[slide-icon-loop_1.4s_linear_infinite] motion-reduce:animate-none">
                {activeIcon}
              </span>
            )}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      );
    }

    // Variant: Split Door Reveal (Continuous horizontal split door pulse using ::before & ::after)
    if (variant === "split-door-reveal") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 before:absolute before:inset-y-0 before:left-0 before:w-1/2 before:bg-primary/30 before:animate-[pulse_2s_infinite] after:absolute after:inset-y-0 after:right-0 after:w-1/2 after:bg-primary/30 after:animate-[pulse_2s_infinite]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Expanding Circle Center (Continuous expanding center ring ping using ::before)
    if (variant === "expanding-circle-center") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-8 before:h-8 before:rounded-full keep-rounded before:bg-primary/50 before:animate-ping",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Diamond Glare Wipe (Continuous diagonal glare sweep pass using ::after)
    if (variant === "diamond-glare-wipe") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 bg-primary text-primary-foreground after:absolute after:top-0 after:-left-[100%] after:w-full after:h-full after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] after:-skew-x-12 after:animate-[shimmer_2s_infinite]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Border Draw Outline (Continuous pulse border trace using ::before and ::after)
    if (variant === "border-draw-outline") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-6 py-2.5 border-2 border-primary/30 animate-[pulse_2s_infinite] shadow-[0_0_15px_var(--primary,#3b82f6)]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Vertical Curtain Rise (Continuous curtain bounce using ::before)
    if (variant === "vertical-curtain-rise") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 before:absolute before:inset-x-0 before:bottom-0 before:h-1 before:bg-primary before:animate-pulse",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Horizontal Shutter Split (Continuous shutter pulse using ::before and ::after)
    if (variant === "horizontal-shutter-split") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 before:absolute before:inset-x-0 before:top-0 before:h-1/2 before:bg-primary/20 before:animate-[pulse_1.5s_infinite] after:absolute after:inset-x-0 after:bottom-0 after:h-1/2 after:bg-primary/20 after:animate-[pulse_1.5s_infinite]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Diagonal Slash Fill (Continuous 45 degree blade shimmer using ::before)
    if (variant === "diagonal-slash-fill") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 before:absolute before:top-0 before:bottom-0 before:-left-[50%] before:w-[150%] before:bg-gradient-to-r before:from-transparent before:via-primary/40 before:to-transparent before:-skew-x-[35deg] before:animate-[shimmer_2.5s_infinite]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Corner Cross Bracket (Continuous glowing corner brackets using ::before and ::after)
    if (variant === "corner-cross-bracket") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-6 py-2.5 border border-primary/40 before:absolute before:top-0 before:left-0 before:w-3 before:h-3 before:border-t-2 before:border-l-2 before:border-primary/30 before:animate-pulse after:absolute after:bottom-0 after:right-0 after:w-3 after:h-3 after:border-b-2 after:border-r-2 after:border-primary/30 after:animate-pulse",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Inset Box Shadow Fill (Continuous inset glow pulse)
    if (variant === "inset-box-shadow-fill") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-6 py-2.5 shadow-[inset_0_0_15px_var(--primary,#3b82f6)] animate-pulse",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Glowing Line Trace (Continuous bottom tracking glow line using ::after)
    if (variant === "glowing-line-trace") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-6 py-2.5 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[3px] after:bg-primary after:shadow-[0_0_10px_var(--primary,#3b82f6)] after:animate-pulse",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Aura Glow Stream (Continuous pulsing ambient glowing background aura stream)
    if (variant === "aura-glow-stream") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-6 py-2.5 bg-primary text-primary-foreground shadow-[0_0_25px_var(--primary,#3b82f6)] animate-[pulse_2s_infinite] before:absolute before:-inset-1 before:rounded-full keep-rounded before:bg-primary/40 before:blur-md before:animate-pulse before:-z-10",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Neon Portal Ring (Continuous traveling 360 neon portal gradient ring)
    if (variant === "neon-portal-ring") {
      return (
        <div className="relative inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden isolation-auto">
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_50%,var(--primary,#3b82f6)_100%)] animate-[spin_2.5s_linear_infinite]" />
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto bg-background text-foreground border border-border shadow-sm",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && <span>{iconLeft}</span>}
              {children}
              {!loading && iconRight && <span>{iconRight}</span>}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Cyber Matrix Pulse (High frequency scanning cyber pulse line)
    if (variant === "cyber-matrix-pulse") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 border border-primary/50 text-primary shadow-[0_0_15px_rgba(59,130,246,0.3)] before:absolute before:inset-x-0 before:h-[2px] before:bg-primary before:shadow-[0_0_10px_var(--primary,#3b82f6)] before:animate-[bounce_1.5s_infinite] before:opacity-80",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Liquid Gradient Flow (Continuous animated 200% fluid gradient shift)
    if (variant === "liquid-gradient-flow") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-6 py-2.5 bg-[linear-gradient(90deg,var(--primary,#3b82f6),#60a5fa,#2563eb,var(--primary,#3b82f6))] bg-[length:200%_auto] animate-[gradient_3s_linear_infinite] text-white shadow-md",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          {/* Keyframes travel with the variant so the animation survives a copy
              into a project whose globals.css never defined `gradient`. */}
          <style
            dangerouslySetInnerHTML={{
              __html: `@keyframes gradient {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}`,
            }}
          />
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Magnetic Laser Ring (Continuous laser border with soft outer glow ring)
    if (variant === "magnetic-laser-ring") {
      return (
        <div className="relative inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden isolation-auto shadow-[0_0_20px_var(--primary,#3b82f6)]">
          <div className="absolute inset-0 bg-[conic-gradient(from_0deg,transparent_75%,var(--primary,#3b82f6)_100%)] animate-[spin_2s_linear_infinite]" />
          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto bg-background text-foreground border border-border",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && <span>{iconLeft}</span>}
              {children}
              {!loading && iconRight && <span>{iconRight}</span>}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Quantum Flux Beam (Continuous shimmer glossy glare pass)
    if (variant === "quantum-flux-beam") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max overflow-hidden px-6 py-2.5 bg-primary text-primary-foreground shadow-lg after:absolute after:inset-0 after:w-1/2 after:h-full after:bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.4),transparent)] after:-skew-x-12 after:animate-[shimmer_2s_infinite]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Prism Reflection Shimmer (Prismatic tracking border sheen)
    if (variant === "prism-reflection-shimmer") {
      return (
        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative z-10 w-max px-6 py-2.5 border-2 border-primary/30 animate-pulse shadow-[0_0_15px_var(--primary,#3b82f6)]",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-10 flex items-center justify-center gap-2 font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && <span>{iconLeft}</span>}
            {children}
            {!loading && iconRight && <span>{iconRight}</span>}
          </span>
        </button>
      );
    }

    // Variant: Dual Spin Border (Two perfectly synchronized counter-rotating conic border beams)
    if (variant === "dual-spin-border") {
      return (
        <div className="relative inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden isolation-auto">
          {/* Beam 1: Clockwise spinning thin 15% conic beam */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350%] aspect-square bg-[conic-gradient(from_0deg,transparent_85%,var(--primary,#3b82f6)_100%)] animate-[spin_3s_linear_infinite] pointer-events-none" />
          {/* Beam 2: Counter-clockwise spinning opposite 180-deg offset thin 15% conic beam */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350%] aspect-square bg-[conic-gradient(from_180deg,transparent_85%,var(--primary,#3b82f6)_100%)] animate-[spin_3s_linear_infinite_reverse] pointer-events-none" />

          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto overflow-hidden bg-background text-foreground border-0",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            {/* Liquid Fill Wave Layer on Hover */}
            <span className="absolute inset-0 bg-primary rounded-t-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />

            <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && (
                <span className="flex items-center justify-center">{iconLeft}</span>
              )}
              {children}
              {!loading && iconRight && (
                <span className="flex items-center justify-center">
                  {iconRight}
                </span>
              )}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Border Corner Pulse (Sequential sharp border line waves expanding outward and fading away)
    if (variant === "border-corner-pulse") {
      return (
        <div className="relative inline-flex items-center justify-center group rounded-full keep-rounded isolation-auto">
          {/* Wave Line 1: Expands outwards and fades away */}
          <span className="absolute inset-0 rounded-full keep-rounded border border-primary/80 animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite] pointer-events-none -z-10" />
          {/* Wave Line 2: Follows 0.8s later, expands outward and fades away */}
          <span className="absolute inset-0 rounded-full keep-rounded border border-primary/80 animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite] [animation-delay:0.8s] pointer-events-none -z-10" />
          {/* Wave Line 3: Follows 1.6s later, expands outward and fades away */}
          <span className="absolute inset-0 rounded-full keep-rounded border border-primary/80 animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite] [animation-delay:1.6s] pointer-events-none -z-10" />

          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto overflow-hidden bg-background text-foreground border border-primary/60",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            {/* Liquid Fill Wave Layer on Hover */}
            <span className="absolute inset-0 bg-primary rounded-t-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />

            <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && (
                <span className="flex items-center justify-center">{iconLeft}</span>
              )}
              {children}
              {!loading && iconRight && (
                <span className="flex items-center justify-center">
                  {iconRight}
                </span>
              )}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Beacon Radar Pulse (Circular beacon ping wave expanding from icon/center)
    if (variant === "beacon-radar-pulse") {
      return (
        <div className="relative inline-flex items-center justify-center group rounded-full keep-rounded isolation-auto">
          {/* Smooth Soft Aura Beacon Ring */}
          <span className="absolute inset-0 rounded-full keep-rounded bg-primary/40 animate-[ping_2.2s_cubic-bezier(0,0,0.2,1)_infinite] pointer-events-none -z-10" />
          <span className="absolute -inset-1 rounded-full keep-rounded bg-primary/20 blur-md animate-pulse pointer-events-none -z-20" />

          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto overflow-hidden",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            {/* Liquid Fill Wave Layer on Hover */}
            <span className="absolute inset-0 bg-primary rounded-t-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />

            <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && (
                <span className="flex items-center justify-center">{iconLeft}</span>
              )}
              {children}
              {!loading && iconRight && (
                <span className="flex items-center justify-center">
                  {iconRight}
                </span>
              )}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Dual Ring Pulse (2 layered offset border line rings pulsing outward)
    if (variant === "dual-ring-pulse") {
      return (
        <div className="relative inline-flex items-center justify-center group rounded-full keep-rounded isolation-auto">
          {/* Ring 1: Fast Sharp Border Line */}
          <span className="absolute inset-0 rounded-full keep-rounded border border-primary/30 animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite] pointer-events-none -z-10" />
          {/* Ring 2: Slow Offset Outer Border Line */}
          <span className="absolute inset-0 rounded-full keep-rounded border border-primary/60 animate-[ping_1.8s_cubic-bezier(0,0,0.2,1)_infinite] [animation-delay:0.9s] pointer-events-none -z-10" />

          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto overflow-hidden bg-background text-foreground border border-primary/60",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            {/* Liquid Fill Wave Layer on Hover */}
            <span className="absolute inset-0 bg-primary rounded-t-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />

            <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && (
                <span className="flex items-center justify-center">{iconLeft}</span>
              )}
              {children}
              {!loading && iconRight && (
                <span className="flex items-center justify-center">
                  {iconRight}
                </span>
              )}
            </span>
          </button>
        </div>
      );
    }

    // Variant: Corner Dash Pulse (4 corner L-bracket lines pulsing outward)
    if (variant === "corner-dash-pulse") {
      return (
        <div className="relative inline-flex items-center justify-center group p-1 rounded-full keep-rounded isolation-auto">
          <span className="absolute -top-1.5 -left-1.5 w-3.5 h-3.5 border-t-2 border-l-2 border-primary/30 rounded-tl-md animate-[ping_2s_infinite] pointer-events-none" />
          <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 border-t-2 border-r-2 border-primary/30 rounded-tr-md animate-[ping_2s_infinite] pointer-events-none" />
          <span className="absolute -bottom-1.5 -left-1.5 w-3.5 h-3.5 border-b-2 border-l-2 border-primary/30 rounded-bl-md animate-[ping_2s_infinite] pointer-events-none" />
          <span className="absolute -bottom-1.5 -right-1.5 w-3.5 h-3.5 border-b-2 border-r-2 border-primary/30 rounded-br-md animate-[ping_2s_infinite] pointer-events-none" />

          <button
            className={cn(
              baseClasses,
              sizeClasses[size],
              "relative z-10 w-max h-auto overflow-hidden",
              className,
            )}
            onClick={createRipple}
            disabled={loading}
            ref={ref}
            {...props}
          >
            {/* Liquid Fill Wave Layer on Hover */}
            <span className="absolute inset-0 bg-primary rounded-t-full translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:translate-y-0 pointer-events-none z-0" />

            <span className="relative z-10 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
              {loading && <Loader2 className="h-4 w-4" />}
              {!loading && iconLeft && (
                <span className="flex items-center justify-center">{iconLeft}</span>
              )}
              {children}
              {!loading && iconRight && (
                <span className="flex items-center justify-center">
                  {iconRight}
                </span>
              )}
            </span>
          </button>
        </div>
      );
    }

    return (
      <div className="relative isolate inline-flex items-center justify-center group p-[2px] rounded-full keep-rounded overflow-hidden bg-muted transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none hover:bg-primary shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
        {/* Conic Spinning Beam layer that spins evenly over the 2px border frame */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350%] aspect-square bg-[conic-gradient(from_0deg,transparent_65%,var(--primary,#3b82f6)_88%,var(--primary,#3b82f6)_100%)] group-hover:opacity-0 animate-[spin_3s_linear_infinite] opacity-100 transition-opacity duration-300 pointer-events-none" />

        {/* Single Unified Liquid Fill Wave Layer (matches liquid-fill variant) */}
        <span className="pointer-events-none absolute inset-0 z-10 translate-y-full rounded-t-full bg-primary transition-transform duration-700 ease-out group-hover:translate-y-0" />

        <button
          className={cn(
            baseClasses,
            sizeClasses[size],
            "relative w-full h-full overflow-hidden rounded-full keep-rounded bg-card text-foreground border-0 shadow-none",
            className,
          )}
          onClick={createRipple}
          disabled={loading}
          ref={ref}
          {...props}
        >
          <span className="relative z-20 flex items-center justify-center gap-2 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none group-hover:text-primary-foreground font-semibold">
            {loading && <Loader2 className="h-4 w-4" />}
            {!loading && iconLeft && (
              <span className="flex items-center justify-center">{iconLeft}</span>
            )}
            {children}
            {!loading && iconRight && (
              <span className="flex items-center justify-center">
                {iconRight}
              </span>
            )}
          </span>

          {!loading && (
            <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden rounded-[inherit] keep-rounded">
              {ripples.map((ripple) => (
                <span
                  key={ripple.id}
                  className={cn(
                    "absolute rounded-full keep-rounded animate-ripple",
                    rippleColor,
                  )}
                  style={{
                    left: ripple.x,
                    top: ripple.y,
                    width: ripple.size,
                    height: ripple.size,
                  }}
                />
              ))}
            </div>
          )}
        </button>
      </div>
    );
  },
);

ButtonBase.displayName = "ButtonBase";

/**
 * Black and white by default: every `primary` token inside the button is
 * rebound to the foreground / background pair (flipped in dark mode), so the
 * theme's primary colour never reaches it. A `color` prop, or a parent that
 * sets `--btn-primary` (the docs colour picker), swaps the accent. The span is
 * `display: contents`, so it adds no box and custom properties still reach
 * variants that render a wrapper around the button.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => (
  <span className="contents" style={getButtonAccentStyle(props.color)}>
    <ButtonBase ref={ref} {...props} />
  </span>
));

Button.displayName = "Button";

export default Button;
