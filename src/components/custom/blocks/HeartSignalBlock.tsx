"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDownIcon, HeartIcon } from "@/components/custom/ui/animated-icons";
import {
  useBlurReveal,
  useInView,
  usePrefersReducedMotion,
  useSwapBlur,
} from "@/lib/animate";

export type HeartSignalVariant = "monitor" | "strip";

export interface HeartSignalProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `monitor` is a vitals card, `strip` a compact pill that opens into it. */
  variant?: HeartSignalVariant;
  /** Beats per minute to show. It does not read a sensor. */
  bpm?: number;
  /** Heading of the monitor card, and of the opened strip. */
  label?: string;
  /** Lets the reading drift a few beats around `bpm`, like a live feed. */
  live?: boolean;
  /** Shows the min, average and max wells under the trace. */
  showStats?: boolean;
}

const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** The shape of one heartbeat: P wave, QRS spike, T wave. `t` is 0 to 1 across the beat. */
function beatShape(t: number) {
  const g = (c: number, w: number, a: number) => a * Math.exp(-((t - c) ** 2) / (2 * w * w));
  return g(0.17, 0.028, 0.13) - g(0.305, 0.008, 0.16) + g(0.335, 0.009, 1) - g(0.37, 0.011, 0.3) + g(0.62, 0.05, 0.24);
}

function zoneOf(bpm: number) {
  if (bpm < 70) return "Resting";
  if (bpm < 100) return "Light";
  if (bpm < 140) return "Elevated";
  return "Peak";
}

/** A reading that wanders a few beats around `base`, and the min, average and max seen so far. */
function useLiveBpm(base: number, live: boolean) {
  const [state, setState] = useState({ bpm: base, min: base, max: base, avg: base });
  const stats = useRef({ sum: base, n: 1, min: base, max: base, drift: 0 });

  useEffect(() => {
    stats.current = { sum: base, n: 1, min: base, max: base, drift: 0 };
    setState({ bpm: base, min: base, max: base, avg: base });
    if (!live) return;
    const id = window.setInterval(() => {
      const s = stats.current;
      s.drift = Math.max(-6, Math.min(6, s.drift + (Math.random() - 0.5) * 4 - s.drift * 0.25));
      const bpm = Math.round(base + s.drift);
      s.sum += bpm;
      s.n += 1;
      s.min = Math.min(s.min, bpm);
      s.max = Math.max(s.max, bpm);
      setState({ bpm, min: s.min, max: s.max, avg: Math.round(s.sum / s.n) });
    }, 1500);
    return () => window.clearInterval(id);
  }, [base, live]);

  return state;
}

/** Beats an element on every heartbeat: a quick double thump. */
function useBeat(ref: React.RefObject<HTMLElement | null>, bpm: number, enabled = true) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled || typeof el.animate !== "function") return;
    const a = el.animate(
      [
        { transform: "scale(1)", offset: 0 },
        { transform: "scale(1.2)", offset: 0.12 },
        { transform: "scale(1)", offset: 0.26 },
        { transform: "scale(1.1)", offset: 0.38 },
        { transform: "scale(1)", offset: 0.55 },
        { transform: "scale(1)", offset: 1 },
      ],
      { duration: 60000 / bpm, iterations: Infinity, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
    return () => a.cancel();
  }, [ref, bpm, enabled]);
}

/** A scrolling ECG trace on a canvas. It pauses off screen and draws still under reduced motion. */
function EcgTrace({ bpm, className, line = 2.25 }: { bpm: number; className?: string; line?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const bpmRef = useRef(bpm);
  const visible = useInView(canvas);
  const still = usePrefersReducedMotion();
  bpmRef.current = bpm;

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;

    let w = 0;
    let h = 0;
    const fit = () => {
      const dpr = window.devicePixelRatio || 1;
      w = el.clientWidth;
      h = el.clientHeight;
      el.width = Math.max(1, Math.round(w * dpr));
      el.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    fit();
    const ro = new ResizeObserver(() => {
      fit();
      if (still) drawStill();
    });
    ro.observe(el);

    const yOf = (v: number) => h * 0.74 - v * h * 0.58;
    const color = () => getComputedStyle(el).color;

    function drawStill() {
      ctx!.clearRect(0, 0, w, h);
      ctx!.strokeStyle = color();
      ctx!.lineWidth = line;
      ctx!.lineJoin = "round";
      ctx!.beginPath();
      for (let x = 0; x <= w; x += 1) {
        const t = ((x / w) * 2.6) % 1;
        const y = yOf(beatShape(t));
        if (x === 0) ctx!.moveTo(x, y);
        else ctx!.lineTo(x, y);
      }
      ctx!.stroke();
    }

    if (still) {
      drawStill();
      return () => ro.disconnect();
    }
    if (!visible) return () => ro.disconnect();

    const PX_PER_MS = 0.11;
    const points: { t: number; v: number }[] = [];
    let phase = 0;
    let last = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const dt = now - last;
      last = now;
      phase = (phase + (dt * bpmRef.current) / 60000) % 1;
      points.push({ t: now, v: beatShape(phase) });
      while (points.length && (now - points[0].t) * PX_PER_MS > w + 12) points.shift();

      ctx.clearRect(0, 0, w, h);
      const c = color();
      ctx.strokeStyle = c;
      ctx.fillStyle = c;
      ctx.lineWidth = line;
      ctx.lineJoin = "round";
      ctx.lineCap = "round";
      ctx.beginPath();
      points.forEach((p, i) => {
        const x = w - 6 - (now - p.t) * PX_PER_MS;
        if (i === 0) ctx.moveTo(x, yOf(p.v));
        else ctx.lineTo(x, yOf(p.v));
      });
      ctx.stroke();

      const head = points[points.length - 1];
      if (head) {
        const x = w - 6;
        const y = yOf(head.v);
        ctx.globalAlpha = 0.18;
        ctx.beginPath();
        ctx.arc(x, y, line * 3.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
        ctx.beginPath();
        ctx.arc(x, y, line * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [visible, still, line]);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className={cn("block w-full text-primary [mask-image:linear-gradient(90deg,transparent,black_30%)]", className)}
    />
  );
}

function LiveDot() {
  return (
    <span className="relative flex size-2">
      <span className="absolute inline-flex size-full rounded-full bg-emerald-500/60 motion-safe:animate-ping motion-reduce:animate-none" />
      <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
    </span>
  );
}

/** The number, swapping with a blur each time it changes. */
function Reading({ value, className }: { value: number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useSwapBlur(ref, value, 0, 2);
  return (
    <span ref={ref} data-swap className={cn("inline-block tabular-nums", className)}>
      {value}
    </span>
  );
}

function Monitor({ bpm, label, live, showStats, className, ...rest }: Required<Pick<HeartSignalProps, "bpm" | "label" | "live" | "showStats">> & React.HTMLAttributes<HTMLDivElement>) {
  const root = useRef<HTMLDivElement>(null);
  const heart = useRef<HTMLSpanElement>(null);
  const zoneRef = useRef<HTMLSpanElement>(null);
  const reading = useLiveBpm(bpm, live);
  const still = usePrefersReducedMotion();
  const zone = zoneOf(reading.bpm);
  useBlurReveal(root);
  useBeat(heart, reading.bpm, !still);
  useSwapBlur(zoneRef, zone, 0, 1.5);

  return (
    <div ref={root} data-reveal-root className={cn("w-full max-w-md p-6", TRAY, className)} {...rest}>
      <div data-reveal className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className={cn("grid size-10 place-items-center rounded-full text-primary", WELL)}>
            <span ref={heart} className="grid">
              <HeartIcon className="size-5 fill-current" animated={false} />
            </span>
          </span>
          <div>
            <p className="text-sm font-medium text-foreground">{label}</p>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <LiveDot />
              Live
            </p>
          </div>
        </div>
        <span ref={zoneRef} data-swap className={cn("rounded-full px-3 py-1 text-xs font-medium text-foreground", WELL)}>
          {zone}
        </span>
      </div>

      <p data-reveal className="mt-6 flex items-baseline gap-2">
        <Reading value={reading.bpm} className="text-6xl font-semibold leading-none tracking-tight text-foreground" />
        <span className="text-sm text-muted-foreground">bpm</span>
      </p>

      <div data-reveal className={cn("mt-5 overflow-hidden rounded-[1.25rem]", WELL)}>
        <EcgTrace bpm={reading.bpm} className="h-28" />
      </div>

      {showStats && (
        <dl className="mt-3 grid grid-cols-3 gap-3">
          {[
            ["Min", reading.min],
            ["Avg", reading.avg],
            ["Max", reading.max],
          ].map(([name, value]) => (
            <div key={name} data-reveal className={cn("rounded-[1.25rem] px-4 py-3", WELL)}>
              <dt className="text-xs text-muted-foreground">{name}</dt>
              <dd className="mt-0.5 text-lg font-semibold text-foreground">
                <Reading value={value as number} />
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
}

const SETTLE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** A one-line pill that opens into the vitals monitor: one shell grows, its parts travel with it. */
function Strip({ bpm, label, live, showStats, className, style, ...rest }: Required<Pick<HeartSignalProps, "bpm" | "label" | "live" | "showStats">> & React.HTMLAttributes<HTMLDivElement>) {
  const root = useRef<HTMLDivElement>(null);
  const heart = useRef<HTMLSpanElement>(null);
  const zoneRef = useRef<HTMLSpanElement>(null);
  const [open, setOpen] = useState(false);
  const bodyId = useId();
  const reading = useLiveBpm(bpm, live);
  const still = usePrefersReducedMotion();
  const zone = zoneOf(reading.bpm);
  useBlurReveal(root);
  useBeat(heart, reading.bpm, !still);
  useSwapBlur(zoneRef, zone, 0, 1.5);

  // Escape and an outside press both close it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  /** Each part of the open card blurs in on its own beat, and leaves together, fast. */
  const part = (i: number) => ({
    className: cn(
      "transition-[opacity,filter,transform] motion-reduce:transition-none",
      SETTLE_CLASS,
      open ? "translate-y-0 opacity-100 [filter:none] duration-500" : "translate-y-3.5 opacity-0 [filter:blur(10px)] duration-150",
    ),
    style: { transitionDelay: open ? `${240 + i * 55}ms` : "0ms" },
  });
  /** The same blur for the two things that trade places inside the row. */
  const swap = (shown: boolean, delay = 0) => ({
    className: cn(
      "transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none",
      SETTLE_CLASS,
      shown ? "translate-x-0 opacity-100 [filter:none]" : "pointer-events-none -translate-x-3.5 opacity-0 [filter:blur(8px)]",
    ),
    style: { transitionDelay: shown ? `${delay}ms` : "0ms" },
  });

  return (
    <div
      ref={root}
      data-reveal-root
      className={cn(
        "max-w-full overflow-hidden transition-[width] duration-700 motion-reduce:transition-none",
        SETTLE_CLASS,
        TRAY,
        className,
      )}
      style={{ ...style, width: open ? "min(100%, 28rem)" : "18rem" }}
      {...rest}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={bodyId}
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center gap-3 rounded-full p-1.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <span data-reveal className={cn("grid size-10 shrink-0 place-items-center rounded-full text-primary", WELL)}>
          <span ref={heart} className="grid">
            <HeartIcon className="size-5 fill-current" animated={false} />
          </span>
        </span>
        <p data-reveal className="flex shrink-0 items-baseline gap-1.5">
          <Reading value={reading.bpm} className="text-lg font-semibold text-foreground" />
          <span className="text-xs text-muted-foreground">bpm</span>
        </p>
        <span data-reveal className="relative h-10 min-w-0 flex-1">
          <span aria-hidden={open} className={cn("absolute inset-0 flex items-center", swap(!open, 0).className)} style={swap(!open, 0).style}>
            <EcgTrace bpm={reading.bpm} className="h-8" line={1.75} />
          </span>
          <span aria-hidden={!open} className={cn("absolute inset-0 flex flex-col justify-center pl-1", swap(open, 300).className)} style={swap(open, 300).style}>
            <span className="truncate text-sm font-medium text-foreground">{label}</span>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <LiveDot />
              Live
            </span>
          </span>
        </span>
        <span data-reveal className={cn("grid size-10 shrink-0 place-items-center rounded-full text-foreground", WELL)}>
          <span className={cn("grid transition-transform duration-700 motion-reduce:transition-none", SETTLE_CLASS, open && "rotate-180")}>
            <ChevronDownIcon className="size-4" />
          </span>
        </span>
      </button>

      <div
        id={bodyId}
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-700 motion-reduce:transition-none",
          SETTLE_CLASS,
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="px-3 pb-3 pt-2">
            <div {...part(0)} className={cn("relative overflow-hidden rounded-[1.25rem]", WELL, part(0).className)}>
              <span
                ref={zoneRef}
                data-swap
                className="absolute left-3 top-3 z-10 rounded-full bg-card px-3 py-1 text-xs font-medium text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.05)]"
              >
                {zone}
              </span>
              <EcgTrace bpm={reading.bpm} className="h-28" />
            </div>
            {showStats && (
              <dl className="mt-3 grid grid-cols-3 gap-3">
                {[
                  ["Min", reading.min],
                  ["Avg", reading.avg],
                  ["Max", reading.max],
                ].map(([name, value], i) => (
                  <div key={name} {...part(i + 1)} className={cn("rounded-[1.25rem] px-4 py-3", WELL, part(i + 1).className)}>
                    <dt className="text-xs text-muted-foreground">{name}</dt>
                    <dd className="mt-0.5 text-lg font-semibold text-foreground">
                      <Reading value={value as number} />
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * A heartbeat readout in two designs. It animates the `bpm` you pass, with a
 * small live drift; it does not read a sensor.
 */
export function HeartSignal({
  variant = "monitor",
  bpm = 72,
  label = "Heart rate",
  live = true,
  showStats = true,
  ...props
}: HeartSignalProps) {
  if (variant === "strip") return <Strip bpm={bpm} label={label} live={live} showStats={showStats} {...props} />;
  return <Monitor bpm={bpm} label={label} live={live} showStats={showStats} {...props} />;
}

export default HeartSignal;
