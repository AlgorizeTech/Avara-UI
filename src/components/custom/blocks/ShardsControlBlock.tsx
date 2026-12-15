"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useState } from "react";
import { CheckIcon, ChevronDownIcon } from "@/components/custom/ui/animated-icons";
import { getButtonAccentStyle } from "./button-theme";
import { useHoverPill } from "@/lib/animate";

/**
 * Decoration a "shards-control" tile plays when it lands on something: a
 * slider reaching full, a toggle switching on, or a new select / colour pick.
 */
export type ShardsEffect = "none" | "sparkle" | "orbit" | "beacon" | "shimmer";
/** `once` plays per landing; `continuous` loops for as long as the tile stays active. */
export type ShardsEffectMode = "once" | "continuous";

export interface ShardsControlProps {
  /** The accent: a named colour or any CSS colour. The theme's primary when left out. */
  color?: string;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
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
  ShardsControlProps,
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

/**
 * A white, shadowed control tile for parameter panels: a colour picker, a
 * select, a slider or a toggle, with state of its own. The span is
 * `display: contents`, so it adds no box and carries only the accent.
 */
export const ShardsControl = React.forwardRef<HTMLButtonElement, ShardsControlProps>(
  ({ color, ...props }, ref) => (
    <span className="contents" style={getButtonAccentStyle(color)}>
      <ShardsControlTile {...props} forwardedRef={ref} />
    </span>
  ),
);

ShardsControl.displayName = "ShardsControl";

export default ShardsControl;
