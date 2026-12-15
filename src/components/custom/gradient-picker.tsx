"use client";

import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
} from "react";
import { cn } from "@/lib/utils";
import {
  ArrowLeftRightIcon,
  CheckIcon,
  CopyIcon,
  PlusIcon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";
import {
  clamp,
  hsvToRgb,
  rgbToHsva,
  toHex,
  parseColor,
  useDisclosure,
  cellStyle,
  Cell,
  SOFT,
  WELL,
  WELL_HOVER,
  FOCUS,
  CHECKER,
  Shell,
  inset,
  ColorArea,
  HueSlider,
  Segmented,
  type ColorPickerProps,
  type Hsva,
} from "@/components/custom/ui/color-math";

export type GradientPickerProps = Pick<
  ColorPickerProps,
  "value" | "defaultValue" | "onChange" | "open" | "defaultOpen" | "onOpenChange" | "label" | "className"
>;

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

export function GradientPicker({
  value,
  defaultValue = DEFAULT_GRADIENT,
  onChange,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  label = "Gradient",
  className,
}: GradientPickerProps) {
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
