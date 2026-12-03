"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  ArrowLeftRightIcon,
  CheckIcon,
  CopyIcon,
  PaletteIcon,
  PipetteIcon,
  PlusIcon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";

export type ColorFormat = "hex" | "rgb" | "hsl";
export type ColorPickerVariant = "studio" | "palette" | "gradient";

export interface ColorPickerProps {
  /**
   * `studio`: area, hue and opacity sliders, a typed value and swatches.
   * `palette`: a curated grid of tones. `gradient`: a stop-based CSS gradient editor.
   */
  variant?: ColorPickerVariant;
  /** Controlled value: a colour string, or a CSS gradient string for `gradient`. */
  value?: string;
  /** Starting value when uncontrolled. */
  defaultValue?: string;
  /** Receives the new value in `format` (a CSS gradient string for `gradient`). */
  onChange?: (value: string) => void;
  /** The text `onChange` receives. The HEX / RGB / HSL switch only changes what is shown and copied. */
  format?: ColorFormat;
  /** Whether the panel is open (controlled). */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The name shown on the collapsed pill. */
  label?: string;
  /** The `studio` swatch row. Hex strings. */
  swatches?: string[];
  /** The `studio` opacity slider. The value gains an alpha channel when it is below 100%. */
  showAlpha?: boolean;
  /** The screen eyedropper, where the browser has one. */
  showEyeDropper?: boolean;
  className?: string;
}

// ==========================================
// 1. COLOUR MATH
// ==========================================
// One internal model, HSV plus alpha, because the area and both sliders edit it
// directly. A colour is only turned into text on the way out, and the hue is
// kept in state so dragging through grey or black never loses it.

type Hsva = { h: number; s: number; v: number; a: number };

const clamp = (n: number, min = 0, max = 1) => Math.min(max, Math.max(min, n));

function hsvToRgb({ h, s, v }: Hsva): [number, number, number] {
  const f = (n: number) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return [f(5), f(3), f(1)].map((x) => Math.round(x * 255)) as [number, number, number];
}

function rgbToHsva(r: number, g: number, b: number, a = 1): Hsva {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const d = max - Math.min(R, G, B);
  let h = 0;
  if (d) {
    if (max === R) h = 60 * (((G - B) / d) % 6);
    else if (max === G) h = 60 * ((B - R) / d + 2);
    else h = 60 * ((R - G) / d + 4);
  }
  return { h: (h + 360) % 360, s: max ? d / max : 0, v: max, a };
}

function hslToHsva(h: number, s: number, l: number, a = 1): Hsva {
  const v = l + s * Math.min(l, 1 - l);
  return { h: ((h % 360) + 360) % 360, s: v ? 2 * (1 - l / v) : 0, v, a };
}

function hsvaToHsl({ h, s, v }: Hsva): [number, number, number] {
  const l = v * (1 - s / 2);
  const sl = l === 0 || l === 1 ? 0 : (v - l) / Math.min(l, 1 - l);
  return [Math.round(h), Math.round(sl * 100), Math.round(l * 100)];
}

const hex2 = (n: number) => n.toString(16).padStart(2, "0");

function toHex(c: Hsva, withAlpha = true) {
  const [r, g, b] = hsvToRgb(c);
  const alpha = withAlpha && c.a < 1 ? hex2(Math.round(c.a * 255)) : "";
  return `#${hex2(r)}${hex2(g)}${hex2(b)}${alpha}`;
}

const round2 = (n: number) => Math.round(n * 100) / 100;

function formatColor(c: Hsva, format: ColorFormat) {
  if (format === "hex") return toHex(c);
  const alpha = c.a < 1 ? ` / ${round2(c.a)}` : "";
  if (format === "rgb") return `rgb(${hsvToRgb(c).join(" ")}${alpha})`;
  const [h, s, l] = hsvaToHsl(c);
  return `hsl(${h} ${s}% ${l}%${alpha})`;
}

const HEX_RE = /^#?([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i;
const RGB_RE = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i;
const HSL_RE = /^hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%(?:\s*[,/]\s*([\d.]+%?))?\s*\)$/i;

const parseAlpha = (raw?: string) => {
  if (!raw) return 1;
  const n = parseFloat(raw);
  return clamp(raw.endsWith("%") ? n / 100 : n);
};

/** Reads HEX (3, 4, 6 or 8 digits), `rgb()` and `hsl()`, with comma or space syntax. */
function parseColor(input: string): Hsva | null {
  const text = input.trim();
  const hex = HEX_RE.exec(text);
  if (hex) {
    let d = hex[1];
    if (d.length <= 4) d = d.replace(/./g, (ch) => ch + ch);
    const n = (i: number) => parseInt(d.slice(i, i + 2), 16);
    return rgbToHsva(n(0), n(2), n(4), d.length === 8 ? n(6) / 255 : 1);
  }
  const rgb = RGB_RE.exec(text);
  if (rgb) {
    const [r, g, b] = [rgb[1], rgb[2], rgb[3]].map((x) => clamp(parseFloat(x), 0, 255));
    return rgbToHsva(r, g, b, parseAlpha(rgb[4]));
  }
  const hsl = HSL_RE.exec(text);
  if (hsl) {
    return hslToHsva(
      parseFloat(hsl[1]),
      clamp(parseFloat(hsl[2]) / 100),
      clamp(parseFloat(hsl[3]) / 100),
      parseAlpha(hsl[4]),
    );
  }
  return null;
}

const FALLBACK: Hsva = { h: 252, s: 0.78, v: 0.96, a: 1 };

/** Black or white, whichever reads on `c` (the tick on a selected swatch). */
function inkOn(c: Hsva) {
  const [r, g, b] = hsvToRgb(c);
  return (r * 299 + g * 587 + b * 114) / 1000 > 150 ? "rgb(0 0 0 / 0.7)" : "#fff";
}

const sameColor = (a: Hsva, b: Hsva) => toHex(a, false) === toHex(b, false);

// ==========================================
// 2. STATE HOOKS
// ==========================================

/** Controlled or uncontrolled, as every other control here behaves. */
function useDisclosure(open: boolean | undefined, defaultOpen: boolean, onOpenChange?: (open: boolean) => void) {
  const [inner, setInner] = useState(defaultOpen);
  const current = open ?? inner;
  const set = useCallback(
    (next: boolean) => {
      setInner(next);
      onOpenChange?.(next);
    },
    [onOpenChange],
  );
  return [current, set] as const;
}

/**
 * A colour that is either controlled (`value`) or its own. The text last sent
 * out is remembered, so a parent that echoes it back is not re-parsed (which
 * would drop a hue the colour no longer carries), while a different `value`
 * from the parent replaces the colour.
 */
function useColor(
  value: string | undefined,
  defaultValue: string | undefined,
  format: ColorFormat,
  onChange?: (value: string) => void,
) {
  const [color, setColor] = useState<Hsva>(() => parseColor(value ?? defaultValue ?? "") ?? FALLBACK);
  const [sent, setSent] = useState(() => formatColor(color, format));
  if (value !== undefined && value !== sent) {
    const parsed = parseColor(value);
    if (parsed) {
      setColor(parsed);
      setSent(value);
    }
  }
  const set = useCallback(
    (next: Hsva) => {
      const out = formatColor(next, format);
      setColor(next);
      setSent(out);
      onChange?.(out);
    },
    [format, onChange],
  );
  return [color, set] as const;
}

/** The last few colours the person settled on, newest first, no repeats. */
function useRecents(max = 8) {
  const [recents, setRecents] = useState<Hsva[]>([]);
  const push = useCallback(
    (c: Hsva) =>
      setRecents((list) => [c, ...list.filter((x) => !sameColor(x, c))].slice(0, max)),
    [max],
  );
  return [recents, push] as const;
}

// ==========================================
// 3. MOTION
// ==========================================
// The surface grows on `grid-template-rows` (0fr to 1fr), so nothing is
// measured in JavaScript. Every part of the opened body is a "cell" (`.ui-cp-c`)
// with its own delay `--d`, set from its row and column, so the body arrives top
// to bottom and each row left to right. A cell rises in from 14px down with a
// 10px blur (or from 14px left inside a row) and leaves up and blurred, ahead of
// the shrink. Only the individual `translate` and `filter` properties move, and
// nothing is left on them at rest. Closed content is `visibility:hidden`, which
// also takes it out of the tab order. On first load the swatch, the copy and the
// chip scale and blur in one after another, once. Shipped inline, so no Tailwind
// config or global CSS changes are needed.
const PICKER_CSS = `
.ui-cp{--ui-cp-ease:cubic-bezier(.22,1,.36,1)}
.ui-cp-panel{display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows 700ms var(--ui-cp-ease),visibility 0s linear 700ms}
.ui-cp-panel[data-state="open"]{grid-template-rows:1fr;visibility:visible;transition:grid-template-rows 700ms var(--ui-cp-ease),visibility 0s}
.ui-cp-inner{min-height:0;overflow:hidden}
.ui-cp-panel.ui-cp-float{opacity:0;filter:blur(8px);transition:grid-template-rows 700ms var(--ui-cp-ease),opacity 200ms ease-in,filter 200ms ease-in,visibility 0s linear 700ms}
.ui-cp-panel.ui-cp-float[data-state="open"]{opacity:1;filter:none;transition:grid-template-rows 700ms var(--ui-cp-ease),opacity 320ms var(--ui-cp-ease),filter 320ms var(--ui-cp-ease),visibility 0s}
@keyframes ui-cp-in{from{opacity:0;translate:0 14px;filter:blur(10px)}}
@keyframes ui-cp-in-x{from{opacity:0;translate:-14px 0;filter:blur(10px)}}
@keyframes ui-cp-out{from{opacity:1;translate:none;filter:none}to{opacity:0;translate:0 -4px;filter:blur(6px)}}
.ui-cp-panel[data-state="closed"] .ui-cp-c{animation:ui-cp-out 150ms ease-in both}
.ui-cp-panel[data-state="open"] .ui-cp-c{animation:ui-cp-in 440ms var(--ui-cp-ease) calc(var(--d,0) * 1ms) backwards}
.ui-cp-panel[data-state="open"] .ui-cp-x{animation-name:ui-cp-in-x}
@keyframes ui-cp-pop{from{opacity:0;scale:.5;filter:blur(6px)}}
@keyframes ui-cp-rise{from{opacity:0;translate:0 14px;filter:blur(10px)}}
.ui-cp-swatch{animation:ui-cp-pop 380ms var(--ui-cp-ease) backwards}
.ui-cp-copy{animation:ui-cp-rise 440ms var(--ui-cp-ease) 150ms backwards}
.ui-cp-chip{animation:ui-cp-pop 380ms var(--ui-cp-ease) 230ms backwards}
@media (prefers-reduced-motion:reduce){.ui-cp-panel{transition-duration:1ms!important;transition-delay:0s!important}.ui-cp-c,.ui-cp-swatch,.ui-cp-copy,.ui-cp-chip{animation:none!important}}
`;

/** When a part of the opened body arrives: rows 55ms apart down the body, `step` ms apart along a row. */
const cellStyle = (row: number, col = 0, step = 40): CSSProperties => ({ "--d": 120 + row * 55 + col * step }) as CSSProperties;

/** One part of the opened body, so nothing sits at rest while its neighbours blur in. `x` slides it in from the left, as a cell inside a row. */
/** Exported so a host (the docs site) can build its own opened body inside the same tray. */
export function Cell({
  row,
  col,
  x,
  className,
  children,
}: {
  row: number;
  col?: number;
  x?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("ui-cp-c", x && "ui-cp-x", className)} style={cellStyle(row, col)}>
      {children}
    </div>
  );
}

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const THUMB =
  "pointer-events-none absolute size-4 -translate-x-1/2 -translate-y-1/2 rounded-full ring-[3px] ring-white shadow-[0_1px_4px_rgb(0_0_0/0.35)]";
const CHECKER: CSSProperties = {
  background: "conic-gradient(#d4d4d4 25%, #fff 0 50%, #d4d4d4 0 75%, #fff 0) 0 0 / 8px 8px",
};

// ==========================================
// 4. SURFACE
// ==========================================

/**
 * The shared shell: one white tray whose header is the collapsed pill. Opening
 * grows the same surface in place, so the swatch never leaves.
 */
export function Shell({
  open,
  setOpen,
  label,
  note,
  fill,
  children,
  className,
  overlay = false,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  label: string;
  note: string;
  /** What the round swatch is filled with: a colour or a gradient. */
  fill: string;
  children: ReactNode;
  className?: string;
  /** Opens over the content below instead of pushing it down: one card that grows in place, and blurs away on close. */
  overlay?: boolean;
}) {
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const state = open ? "open" : "closed";

  // An outside press closes it.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: globalThis.PointerEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, setOpen]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Escape" && open) {
      e.stopPropagation();
      setOpen(false);
      trigger.current?.focus();
    }
  };

  const tray = cn(
    "ui-cp w-full rounded-[1.75rem] bg-card p-1.5 text-card-foreground",
    "ring-1 ring-[#F7F7F6] dark:ring-border/60",
    "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    "transition-shadow duration-700 motion-reduce:transition-none",
    SOFT,
    "data-[state=open]:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
  );

  const content = (
    <>
      <style>{PICKER_CSS}</style>
      <button
        ref={trigger}
        type="button"
        data-state={state}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className={cn(
          "group flex w-full items-center gap-3 rounded-[1.25rem] p-2 text-left",
          "transition-[background-color,scale] duration-500 hover:bg-muted/50 active:scale-[0.98] motion-reduce:transition-none",
          SOFT,
          FOCUS,
        )}
      >
        <span
          className="ui-cp-swatch relative size-9 shrink-0 overflow-hidden rounded-full shadow-[0_1px_2px_rgb(0_0_0/0.14),0_6px_12px_-6px_rgb(0_0_0/0.35)]"
          style={CHECKER}
        >
          <span className="absolute inset-0" style={{ background: fill }} />
        </span>
        <span className="ui-cp-copy min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-foreground">{label}</span>
          <span className="block truncate font-mono text-xs tabular-nums text-muted-foreground">{note}</span>
        </span>
        <span
          className={cn(
            "ui-cp-chip grid size-8 shrink-0 place-items-center rounded-full",
            "transition-[background-color,color] duration-700 motion-reduce:transition-none",
            SOFT,
            open ? "bg-primary text-primary-foreground" : cn(WELL, "text-muted-foreground group-hover:text-foreground"),
          )}
        >
          <PaletteIcon className="size-4" />
        </span>
      </button>
      <div id={panelId} data-state={state} className={cn("ui-cp-panel", overlay && "ui-cp-float")}>
        <div className="ui-cp-inner">
          <div className="flex flex-col gap-2.5 px-2 pb-2 pt-1.5">{children}</div>
        </div>
      </div>
    </>
  );

  // Overlay: the root keeps the closed pill's height (tray padding 6 + trigger
  // padding 8 + 36px swatch, both sides = 4rem), and the tray floats from its top.
  return (
    <div
      ref={root}
      data-state={state}
      onKeyDown={onKeyDown}
      className={cn(
        overlay ? "relative z-10 h-16 w-full max-w-[19rem] data-[state=open]:z-50" : cn(tray, "max-w-[19rem]"),
        className,
      )}
    >
      {overlay ? <div data-state={state} className={cn(tray, "absolute inset-x-0 top-0")}>{content}</div> : content}
    </div>
  );
}

// ==========================================
// 5. CONTROLS
// ==========================================

/** A 0 to 1 position across a track whose thumb centre stays `pad` px inside each end. */
const inset = (x: number, width: number, pad: number) => clamp((x * width - pad) / (width - pad * 2));

/** Pointer capture plus a callback in 0 to 1 coordinates of the element, and its width in px. */
function dragHandlers(onMove: (x: number, y: number, width: number) => void) {
  const read = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    onMove(clamp((e.clientX - r.left) / r.width), clamp((e.clientY - r.top) / r.height), r.width);
  };
  return {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.button !== 0) return;
      e.currentTarget.setPointerCapture(e.pointerId);
      read(e);
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) read(e);
    },
  };
}

/** Saturation across, brightness up: the 2D field every modern picker leads with. */
function ColorArea({ color, onChange, className }: { color: Hsva; onChange: (c: Hsva) => void; className?: string }) {
  const nudge = (e: KeyboardEvent<HTMLElement>) => {
    const step = e.shiftKey ? 0.1 : 0.01;
    const next = { ...color };
    if (e.key === "ArrowLeft") next.s = clamp(color.s - step);
    else if (e.key === "ArrowRight") next.s = clamp(color.s + step);
    else if (e.key === "ArrowUp") next.v = clamp(color.v + step);
    else if (e.key === "ArrowDown") next.v = clamp(color.v - step);
    else return;
    e.preventDefault();
    onChange(next);
  };
  const [r, g, b] = hsvToRgb(color);
  return (
    <div
      role="slider"
      tabIndex={0}
      aria-label="Saturation and brightness"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(color.s * 100)}
      aria-valuetext={`Saturation ${Math.round(color.s * 100)}%, brightness ${Math.round(color.v * 100)}%`}
      onKeyDown={nudge}
      {...dragHandlers((x, y) => onChange({ ...color, s: x, v: 1 - y }))}
      className={cn("relative h-40 w-full cursor-crosshair touch-none select-none rounded-[1.25rem]", FOCUS, className)}
      style={{
        backgroundColor: `hsl(${color.h} 100% 50%)`,
        backgroundImage: "linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, transparent)",
      }}
    >
      <span
        className={THUMB}
        style={{ left: `${color.s * 100}%`, top: `${(1 - color.v) * 100}%`, background: `rgb(${r} ${g} ${b})` }}
      />
    </div>
  );
}

/** A horizontal slider on a painted track, with a thumb that never leaves it. */
function TrackSlider({
  value,
  max,
  onChange,
  label,
  track,
  thumb,
  disabled,
  className,
}: {
  value: number;
  max: number;
  onChange: (value: number) => void;
  label: string;
  track: CSSProperties;
  thumb?: string;
  disabled?: boolean;
  className?: string;
}) {
  const unit = value / max;
  const onKey = (e: KeyboardEvent<HTMLElement>) => {
    const step = (e.shiftKey ? 0.1 : 0.01) * max;
    if (e.key === "ArrowLeft" || e.key === "ArrowDown") onChange(clamp(value - step, 0, max));
    else if (e.key === "ArrowRight" || e.key === "ArrowUp") onChange(clamp(value + step, 0, max));
    else if (e.key === "Home") onChange(0);
    else if (e.key === "End") onChange(max);
    else return;
    e.preventDefault();
  };
  return (
    <div
      role="slider"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-disabled={disabled}
      aria-valuemin={0}
      aria-valuemax={Math.round(max)}
      aria-valuenow={Math.round(value)}
      onKeyDown={disabled ? undefined : onKey}
      {...(disabled
        ? {}
        : dragHandlers((x, _y, w) => onChange(inset(x, w, 8) * max)))}
      className={cn(
        "relative h-4 w-full touch-none select-none rounded-full",
        disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer",
        FOCUS,
        className,
      )}
      style={track}
    >
      <span
        className={cn(THUMB, "top-1/2")}
        style={{ left: `calc(0.5rem + (100% - 1rem) * ${unit})`, background: thumb ?? "#fff" }}
      />
    </div>
  );
}

const HUE_TRACK: CSSProperties = {
  background:
    "linear-gradient(to right, hsl(0 100% 50%), hsl(60 100% 50%), hsl(120 100% 50%), hsl(180 100% 50%), hsl(240 100% 50%), hsl(300 100% 50%), hsl(360 100% 50%))",
};

function HueSlider({ color, onChange }: { color: Hsva; onChange: (c: Hsva) => void }) {
  return (
    <TrackSlider
      label="Hue"
      value={color.h}
      max={360}
      onChange={(h) => onChange({ ...color, h })}
      track={HUE_TRACK}
      thumb={`hsl(${color.h} 100% 50%)`}
    />
  );
}

/** One pill slides to the active option; a fainter one follows the pointer. */
function Segmented<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  label: string;
}) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const n = options.length;
  const active = Math.max(0, options.findIndex((o) => o.value === value));
  const move = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const dir = e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : 0;
    if (!dir) return;
    e.preventDefault();
    const next = (i + dir + n) % n;
    onChange(options[next].value);
    refs.current[next]?.focus();
  };
  return (
    <div
      {...containerProps}
      role="radiogroup"
      aria-label={label}
      className={cn("relative rounded-full p-1", WELL)}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-1 rounded-full bg-card",
          "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
          "transition-[left,width] duration-700 motion-reduce:transition-none",
          SOFT,
        )}
        style={{
          width: `calc((100% - 0.5rem) / ${n})`,
          left: `calc(0.25rem + ${active} * (100% - 0.5rem) / ${n})`,
        }}
      />
      <div className="grid" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {options.map((o, i) => {
          const on = i === active;
          return (
            <button
              key={o.value}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={on}
              tabIndex={on ? 0 : -1}
              data-pill
              onClick={() => onChange(o.value)}
              onKeyDown={(e) => move(e, i)}
              className={cn(
                "relative z-10 h-8 rounded-full text-xs font-medium transition-colors duration-500 motion-reduce:transition-none",
                SOFT,
                FOCUS,
                on ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {o.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const FORMATS: { value: ColorFormat; label: string }[] = [
  { value: "hex", label: "HEX" },
  { value: "rgb", label: "RGB" },
  { value: "hsl", label: "HSL" },
];

type EyeDropperCtor = new () => { open: () => Promise<{ sRGBHex: string }> };

/** The screen sampler. Rendered only after mount, and only where the browser has one. */
function EyeDropperButton({ onPick, row, col }: { onPick: (color: Hsva) => void; row: number; col?: number }) {
  const [supported, setSupported] = useState(false);
  useEffect(() => setSupported("EyeDropper" in window), []);
  if (!supported) return null;
  const sample = async () => {
    try {
      const Dropper = (window as unknown as { EyeDropper: EyeDropperCtor }).EyeDropper;
      const picked = parseColor((await new Dropper().open()).sRGBHex);
      if (picked) onPick(picked);
    } catch {
      // Escape or a blocked call: nothing to pick.
    }
  };
  return (
    <button
      type="button"
      aria-label="Pick a colour from the screen"
      onClick={sample}
      style={cellStyle(row, col)}
      className={cn(
        "ui-cp-c ui-cp-x grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground",
        "transition-[background-color,color,scale] duration-500 hover:text-foreground active:scale-[0.98] motion-reduce:transition-none",
        WELL,
        WELL_HOVER,
        SOFT,
        FOCUS,
      )}
    >
      <PipetteIcon className="size-4" />
    </button>
  );
}

/**
 * The typed value, a chip that steps through HEX, RGB and HSL, and a copy
 * button. Accepts HEX, `rgb()` and `hsl()` whatever is shown.
 */
function ColorField({
  color,
  view,
  onView,
  onChange,
  row,
  leading,
}: {
  color: Hsva;
  view: ColorFormat;
  onView: (view: ColorFormat) => void;
  onChange: (c: Hsva) => void;
  row: number;
  /** An eyedropper, already placed at `row`, column 0. */
  leading?: ReactNode;
}) {
  const col = leading ? 1 : 0;
  const nextView = FORMATS[(FORMATS.findIndex((f) => f.value === view) + 1) % FORMATS.length];
  const lift =
    "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[color,scale] duration-500 hover:text-foreground active:scale-[0.98] motion-reduce:transition-none";
  const [draft, setDraft] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const text = formatColor(color, view);
  const invalid = draft !== null && parseColor(draft) === null;

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      // Clipboard blocked: the field is selectable, so the value is still reachable.
    }
  };

  return (
    <div className="flex items-center gap-2">
      {leading}
      <Cell
        row={row}
        col={col}
        x
        className={cn(
          "flex h-10 min-w-0 flex-1 items-center gap-1.5 rounded-full px-1.5 focus-within:ring-2 focus-within:ring-ring",
          WELL,
        )}
      >
        <button
          type="button"
          aria-label={`Showing ${view.toUpperCase()}. Switch to ${nextView.label}`}
          onClick={() => onView(nextView.value)}
          style={cellStyle(row, col + 1)}
          className={cn(
            "ui-cp-c ui-cp-x h-7 w-11 shrink-0 rounded-full text-[11px] font-medium tracking-wide text-muted-foreground",
            lift,
            SOFT,
            FOCUS,
          )}
        >
          {view.toUpperCase()}
        </button>
        <input
          aria-label="Colour value"
          value={draft ?? text}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={invalid}
          onChange={(e) => {
            setDraft(e.target.value);
            const parsed = parseColor(e.target.value);
            if (parsed) onChange(parsed);
          }}
          onBlur={() => setDraft(null)}
          onKeyDown={(e) => e.key === "Enter" && setDraft(null)}
          className={cn(
            "min-w-0 flex-1 bg-transparent font-mono text-xs tabular-nums outline-none",
            invalid ? "text-destructive" : "text-foreground",
          )}
        />
        <button
          type="button"
          aria-label={copied ? "Copied" : "Copy colour"}
          onClick={copy}
          style={cellStyle(row, col + 2)}
          className={cn(
            "ui-cp-c ui-cp-x grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground",
            lift,
            SOFT,
            FOCUS,
          )}
        >
          {copied ? <CheckIcon key="check" className="size-4" animateOnMount /> : <CopyIcon key="copy" className="size-4" />}
        </button>
      </Cell>
      <span className="sr-only" role="status">
        {copied ? "Copied" : ""}
      </span>
      {invalid && (
        <span role="alert" className="sr-only">
          Not a colour. Try #ff8800, rgb(255 136 0) or hsl(32 100% 50%).
        </span>
      )}
    </div>
  );
}

function Swatch({
  color,
  selected,
  onSelect,
  row,
  col,
  step,
}: {
  color: Hsva;
  selected: boolean;
  onSelect: () => void;
  row: number;
  col: number;
  step: number;
}) {
  const hex = toHex({ ...color, a: 1 });
  return (
    <button
      type="button"
      aria-label={hex}
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "ui-cp-c ui-cp-x relative grid aspect-square place-items-center rounded-full",
        "shadow-[0_1px_2px_rgb(0_0_0/0.12),0_4px_8px_-4px_rgb(0_0_0/0.3)]",
        "transition-[scale] duration-500 hover:scale-110 active:scale-[0.98] motion-reduce:transition-none",
        SOFT,
        FOCUS,
      )}
      style={{ background: hex, ...cellStyle(row, col, step) }}
    >
      {selected && <CheckIcon className="size-3.5" style={{ color: inkOn(color) }} animateOnMount />}
    </button>
  );
}

const GroupLabel = ({ row, children }: { row: number; children: ReactNode }) => (
  <Cell row={row} x className="mb-2 px-1 text-xs text-muted-foreground">
    {children}
  </Cell>
);

// ==========================================
// 6. VARIANT: STUDIO
// ==========================================

const DEFAULT_SWATCHES = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"];

function StudioPicker({
  value,
  defaultValue = "#8b5cf6",
  onChange,
  format = "hex",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  label = "Color",
  swatches = DEFAULT_SWATCHES,
  showAlpha = true,
  showEyeDropper = true,
  className,
}: ColorPickerProps) {
  const [color, setColor] = useColor(value, defaultValue, format, onChange);
  const [view, setView] = useState<ColorFormat>(format);
  const [recents, remember] = useRecents();
  const [open, setOpen] = useDisclosure(openProp, defaultOpen, (next) => {
    if (!next) remember(color);
    onOpenChange?.(next);
  });
  const swatchColors = swatches.map(parseColor).filter((c): c is Hsva => c !== null);
  const alphaTrack: CSSProperties = {
    background: `linear-gradient(to right, transparent, ${toHex({ ...color, a: 1 })}), ${CHECKER.background}`,
  };

  return (
    <Shell open={open} setOpen={setOpen} label={label} note={formatColor(color, view)} fill={formatColor(color, "rgb")} className={className}>
      <Cell row={0}>
        <ColorArea color={color} onChange={setColor} className="h-32" />
      </Cell>
      <div className="flex items-center gap-3 px-1">
        {showEyeDropper && <EyeDropperButton row={1} onPick={(c) => setColor({ ...c, a: color.a })} />}
        <Cell row={1} col={1} x className="flex min-w-0 flex-1 flex-col gap-3 py-0.5">
          <HueSlider color={color} onChange={setColor} />
          {showAlpha && (
            <TrackSlider
              label="Opacity"
              value={color.a}
              max={1}
              onChange={(a) => setColor({ ...color, a: round2(a) })}
              track={alphaTrack}
              thumb={formatColor(color, "rgb")}
            />
          )}
        </Cell>
      </div>
      <ColorField color={color} view={view} onView={setView} onChange={setColor} row={2} />
      <div>
        <GroupLabel row={3}>Presets</GroupLabel>
        <div className="grid grid-cols-8 gap-2 px-1">
          {swatchColors.map((c, i) => (
            <Swatch
              key={i}
              color={c}
              selected={sameColor(c, color)}
              onSelect={() => setColor({ ...c, a: color.a })}
              row={3}
              col={i}
              step={25}
            />
          ))}
        </div>
        {recents.length > 0 && (
          <div className="mt-2.5">
            <GroupLabel row={4}>Recent · {recents.length}</GroupLabel>
            <div className="grid grid-cols-8 gap-2 px-1">
              {recents.map((c, i) => (
                <Swatch
                  key={toHex(c)}
                  color={c}
                  selected={sameColor(c, color)}
                  onSelect={() => setColor(c)}
                  row={4}
                  col={i}
                  step={25}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}

// ==========================================
// 7. VARIANT: PALETTE
// ==========================================
// Eight hue families by five tones, plus a neutral column. Built from HSL so the
// grid reads as one family, then handed to the same `Swatch` the other variants use.

const FAMILY_HUES = [2, 24, 44, 142, 174, 214, 262, 330];
const TONE_LIGHTNESS = [0.88, 0.74, 0.6, 0.46, 0.32];
const NEUTRALS = [0.96, 0.78, 0.58, 0.36, 0.16];

/** Row-major: one row per tone, the neutral last in each row. */
const PALETTE: Hsva[] = TONE_LIGHTNESS.flatMap((l, row) => [
  ...FAMILY_HUES.map((h) => hslToHsva(h, 0.74, l)),
  hslToHsva(240, 0.04, NEUTRALS[row]),
]);

function PalettePicker({
  value,
  defaultValue = "#3b82f6",
  onChange,
  format = "hex",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  label = "Palette",
  showEyeDropper = true,
  className,
}: ColorPickerProps) {
  const [color, setColor] = useColor(value, defaultValue, format, onChange);
  const [view, setView] = useState<ColorFormat>(format);
  const [open, setOpen] = useDisclosure(openProp, defaultOpen, onOpenChange);

  return (
    <Shell open={open} setOpen={setOpen} label={label} note={formatColor(color, view)} fill={formatColor(color, "rgb")} className={className}>
      <div>
        <GroupLabel row={0}>Tones</GroupLabel>
        <div className="grid grid-cols-9 gap-1.5 px-1">
          {PALETTE.map((c, i) => (
            <Swatch key={i} color={c} selected={sameColor(c, color)} onSelect={() => setColor(c)} row={0} col={i} step={10} />
          ))}
        </div>
      </div>
      <ColorField
        color={color}
        view={view}
        onView={setView}
        onChange={setColor}
        row={1}
        leading={showEyeDropper ? <EyeDropperButton row={1} onPick={setColor} /> : undefined}
      />
    </Shell>
  );
}

// ==========================================
// 8. VARIANT: GRADIENT
// ==========================================

type GradientType = "linear" | "radial" | "conic";
type Stop = { id: number; pos: number; color: Hsva };
type Gradient = { type: GradientType; angle: number; stops: Stop[]; selected: number };

const GRADIENT_TYPES: { value: GradientType; label: string }[] = [
  { value: "linear", label: "Linear" },
  { value: "radial", label: "Radial" },
  { value: "conic", label: "Conic" },
];
const DEFAULT_GRADIENT = "linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)";
const MAX_STOPS = 4;

function gradientCss({ type, angle, stops }: Gradient) {
  const list = [...stops]
    .sort((a, b) => a.pos - b.pos)
    .map((s) => `${toHex(s.color, false)} ${Math.round(s.pos)}%`)
    .join(", ");
  if (type === "radial") return `radial-gradient(circle, ${list})`;
  if (type === "conic") return `conic-gradient(from ${angle}deg, ${list})`;
  return `linear-gradient(${angle}deg, ${list})`;
}

/** Reads what `gradientCss` writes: hex stops with optional percentages. Anything else is not seeded. */
function parseGradient(css: string): Gradient | null {
  const m = /^(linear|radial|conic)-gradient\((.*)\)$/i.exec(css.trim());
  if (!m) return null;
  const parts = m[2].split(",");
  const angle = /(-?\d+(?:\.\d+)?)deg/i.exec(parts[0])?.[1];
  const found = parts
    .map((p) => /(#[0-9a-f]{3,8})\s*(\d+(?:\.\d+)?)?%?/i.exec(p))
    .filter((x): x is RegExpExecArray => x !== null);
  if (found.length < 2) return null;
  const stops: Stop[] = [];
  for (const [i, f] of found.entries()) {
    const color = parseColor(f[1]);
    if (!color) return null;
    stops.push({ id: i, pos: f[2] ? clamp(parseFloat(f[2]), 0, 100) : (i / (found.length - 1)) * 100, color });
  }
  return { type: m[1].toLowerCase() as GradientType, angle: angle ? parseFloat(angle) : 135, stops, selected: 0 };
}

/** The colour the gradient already has at `pos`, so a stop added there leaves the gradient looking the same. */
function colorAt(stops: Stop[], pos: number): Hsva {
  const sorted = [...stops].sort((a, b) => a.pos - b.pos);
  const last = sorted[sorted.length - 1];
  if (pos <= sorted[0].pos) return sorted[0].color;
  if (pos >= last.pos) return last.color;
  const i = sorted.findIndex((s) => s.pos >= pos);
  const [a, b] = [sorted[i - 1], sorted[i]];
  const t = b.pos === a.pos ? 0 : (pos - a.pos) / (b.pos - a.pos);
  const [ra, ga, ba] = hsvToRgb(a.color);
  const [rb, gb, bb] = hsvToRgb(b.color);
  const mix = (x: number, y: number) => Math.round(x + (y - x) * t);
  return rgbToHsva(mix(ra, rb), mix(ga, gb), mix(ba, bb));
}

const STOP_TRACK_PAD = 10;

function GradientPicker({
  value,
  defaultValue = DEFAULT_GRADIENT,
  onChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  label = "Gradient",
  className,
}: ColorPickerProps) {
  const [open, setOpen] = useDisclosure(openProp, defaultOpen, onOpenChange);
  const seed = () => parseGradient(value ?? defaultValue) ?? (parseGradient(DEFAULT_GRADIENT) as Gradient);
  const [g, setG] = useState<Gradient>(seed);
  const [sent, setSent] = useState(() => gradientCss(g));
  const [copied, setCopied] = useState(false);
  const nextId = useRef(g.stops.length);

  if (value !== undefined && value !== sent) {
    const parsed = parseGradient(value);
    if (parsed) {
      nextId.current = parsed.stops.length;
      setG(parsed);
      setSent(value);
    }
  }

  const update = (patch: Partial<Gradient>) => {
    const next = { ...g, ...patch };
    const css = gradientCss(next);
    setG(next);
    setSent(css);
    onChange?.(css);
  };

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  const css = gradientCss(g);
  const current = g.stops.find((s) => s.id === g.selected) ?? g.stops[0];
  const setStop = (id: number, patch: Partial<Stop>) =>
    update({ stops: g.stops.map((s) => (s.id === id ? { ...s, ...patch } : s)) });

  const addStopAt = (pos: number) => {
    const id = nextId.current++;
    update({ stops: [...g.stops, { id, pos, color: colorAt(g.stops, pos) }], selected: id });
    return id;
  };

  /** The button: a stop in the middle of the widest gap. */
  const addStop = () => {
    const sorted = [...g.stops].sort((a, b) => a.pos - b.pos);
    let at = 0;
    for (let i = 1; i < sorted.length - 1; i++) {
      if (sorted[i + 1].pos - sorted[i].pos > sorted[at + 1].pos - sorted[at].pos) at = i;
    }
    addStopAt(Math.round((sorted[at].pos + sorted[at + 1].pos) / 2));
  };

  const removeStop = (id: number) => {
    if (g.stops.length <= 2) return;
    const stops = g.stops.filter((s) => s.id !== id);
    update({ stops, selected: stops[0].id });
  };

  const select = (id: number) => setG((prev) => (prev.selected === id ? prev : { ...prev, selected: id }));

  const reverse = () => update({ stops: g.stops.map((s) => ({ ...s, pos: 100 - s.pos })) });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(`background: ${css};`);
      setCopied(true);
    } catch {
      // Clipboard blocked.
    }
  };

  // A press on a handle picks it and a drag moves it. A press on the bare bar adds a stop there and drags that.
  const dragging = useRef<number | null>(null);
  const posAt = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return Math.round(inset((e.clientX - r.left) / r.width, r.width, STOP_TRACK_PAD) * 100);
  };
  const track = {
    onPointerDown(e: PointerEvent<HTMLElement>) {
      if (e.button !== 0) return;
      const hit = (e.target as HTMLElement).closest<HTMLElement>("[data-stop]");
      if (hit) {
        dragging.current = Number(hit.dataset.stop);
        select(dragging.current);
      } else if (g.stops.length < MAX_STOPS) dragging.current = addStopAt(posAt(e));
      else return;
      e.currentTarget.setPointerCapture(e.pointerId);
    },
    onPointerMove(e: PointerEvent<HTMLElement>) {
      if (dragging.current !== null && e.currentTarget.hasPointerCapture(e.pointerId)) {
        setStop(dragging.current, { pos: posAt(e) });
      }
    },
    onPointerUp() {
      dragging.current = null;
    },
  };

  const [angleDraft, setAngleDraft] = useState<string | null>(null);
  const radial = g.type === "radial";
  const sortedStops = [...g.stops].sort((a, b) => a.pos - b.pos);

  const note = g.type === "radial" ? "Radial" : `${g.type === "conic" ? "Conic" : "Linear"} · ${Math.round(g.angle)}°`;
  const iconButton = cn(
    "ui-cp-c ui-cp-x grid size-10 shrink-0 place-items-center rounded-full text-muted-foreground",
    "transition-[background-color,color,scale] duration-500 hover:text-foreground active:scale-[0.98] motion-reduce:transition-none",
    "disabled:pointer-events-none disabled:opacity-55",
    WELL,
    WELL_HOVER,
    SOFT,
    FOCUS,
  );

  return (
    <Shell open={open} setOpen={setOpen} label={label} note={note} fill={css} className={className}>
      <div className="flex flex-col gap-1.5">
        <Cell row={0}>
          <div className="relative h-16 overflow-hidden rounded-[1.25rem]" style={CHECKER}>
            <div className="absolute inset-0" style={{ background: css }} />
          </div>
        </Cell>
        <Cell row={1}>
          <div
            role="group"
            aria-label="Gradient stops. Click the bar to add one."
            {...track}
            className="relative h-7 w-full cursor-copy touch-none select-none"
          >
            <div
              className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 rounded-full"
              style={{
                background: `linear-gradient(to right, ${sortedStops.map((s) => `${toHex(s.color, false)} ${s.pos}%`).join(", ")})`,
              }}
            />
            {g.stops.map((s) => (
              <span
                key={s.id}
                data-stop={s.id}
                role="slider"
                tabIndex={0}
                aria-label={`Stop ${toHex(s.color, false)}`}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(s.pos)}
                onFocus={() => select(s.id)}
                onKeyDown={(e) => {
                  if (e.key === "Delete" || e.key === "Backspace") {
                    e.preventDefault();
                    removeStop(s.id);
                    return;
                  }
                  const step = e.shiftKey ? 10 : 1;
                  const dir = e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : 0;
                  if (!dir) return;
                  e.preventDefault();
                  setStop(s.id, { pos: clamp(s.pos + dir * step, 0, 100) });
                }}
                className={cn(
                  "absolute top-1/2 size-5 -translate-x-1/2 -translate-y-1/2 cursor-grab rounded-full ring-[3px] ring-white active:cursor-grabbing",
                  "transition-[scale,box-shadow] duration-500 motion-reduce:transition-none",
                  SOFT,
                  FOCUS,
                  s.id === g.selected
                    ? "scale-110 shadow-[0_0_0_2px_var(--color-ring),0_2px_6px_rgb(0_0_0/0.35)]"
                    : "shadow-[0_1px_4px_rgb(0_0_0/0.35)]",
                )}
                style={{
                  left: `calc(${STOP_TRACK_PAD}px + (100% - ${STOP_TRACK_PAD * 2}px) * ${s.pos / 100})`,
                  background: toHex(s.color, false),
                }}
              />
            ))}
          </div>
        </Cell>
        <Cell row={2} x className="flex items-baseline justify-between px-1 text-xs">
          <span className="text-muted-foreground">
            Stop {sortedStops.findIndex((s) => s.id === current.id) + 1} of {g.stops.length}
          </span>
          <span className="font-mono tabular-nums text-foreground">
            {toHex(current.color, false)} · {Math.round(current.pos)}%
          </span>
        </Cell>
      </div>

      <div className="flex flex-col gap-2.5">
        <Cell row={3}>
          <ColorArea color={current.color} onChange={(color) => setStop(current.id, { color })} className="h-24" />
        </Cell>
        <Cell row={4}>
          <HueSlider color={current.color} onChange={(color) => setStop(current.id, { color })} />
        </Cell>
      </div>

      <div className="flex items-center gap-2">
        <Cell row={5} x className="min-w-0 flex-1">
          <Segmented options={GRADIENT_TYPES} value={g.type} onChange={(type) => update({ type })} label="Gradient type" />
        </Cell>
        <Cell
          row={5}
          col={1}
          x
          className={cn(
            "flex h-10 w-[4.75rem] shrink-0 items-center justify-center rounded-full focus-within:ring-2 focus-within:ring-ring",
            WELL,
            radial && "opacity-55",
          )}
        >
          <input
            type="number"
            inputMode="numeric"
            min={0}
            max={360}
            aria-label={g.type === "conic" ? "Start angle in degrees" : "Angle in degrees"}
            disabled={radial}
            placeholder="–"
            value={radial ? "" : (angleDraft ?? Math.round(g.angle))}
            onChange={(e) => {
              setAngleDraft(e.target.value);
              const n = parseFloat(e.target.value);
              if (Number.isFinite(n)) update({ angle: Math.round(clamp(n, 0, 360)) });
            }}
            onBlur={() => setAngleDraft(null)}
            className="w-9 bg-transparent text-right font-mono text-xs tabular-nums text-foreground outline-none [appearance:textfield] disabled:cursor-not-allowed [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
          <span aria-hidden className="pl-0.5 text-xs text-muted-foreground">
            °
          </span>
        </Cell>
      </div>

      <div className="flex items-center gap-2">
        <button type="button" aria-label="Add a stop" disabled={g.stops.length >= MAX_STOPS} onClick={addStop} style={cellStyle(6, 0)} className={iconButton}>
          <PlusIcon className="size-4" />
        </button>
        <button
          type="button"
          aria-label="Remove the selected stop"
          disabled={g.stops.length <= 2}
          onClick={() => removeStop(current.id)}
          style={cellStyle(6, 1)}
          className={iconButton}
        >
          <Trash2Icon className="size-4" />
        </button>
        <button type="button" aria-label="Reverse the stops" onClick={reverse} style={cellStyle(6, 2)} className={iconButton}>
          <ArrowLeftRightIcon className="size-4" />
        </button>
        <button
          type="button"
          onClick={copy}
          style={cellStyle(6, 3)}
          className={cn(
            "ui-cp-c ui-cp-x ml-auto flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground",
            "transition-[opacity,scale] duration-500 hover:opacity-90 active:scale-[0.98] motion-reduce:transition-none",
            SOFT,
            FOCUS,
          )}
        >
          {copied ? <CheckIcon key="check" className="size-4" animateOnMount /> : <CopyIcon key="copy" className="size-4" />}
          {copied ? "Copied" : "Copy CSS"}
        </button>
      </div>
      <span className="sr-only" role="status">
        {copied ? "Copied" : ""}
      </span>
    </Shell>
  );
}

// ==========================================
// 9. EXPORT
// ==========================================

export function ColorPicker({ variant = "studio", ...props }: ColorPickerProps) {
  if (variant === "palette") return <PalettePicker {...props} />;
  if (variant === "gradient") return <GradientPicker {...props} />;
  return <StudioPicker {...props} />;
}
