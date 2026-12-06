"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { useInView } from "@/lib/animate";
import { CheckIcon } from "@/components/custom/ui/animated-icons";
import { getThemeColor } from "./loader-theme";

export type LoaderColor =
  | "primary"
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | "blue"
  | "amber"
  | string;
export type LoaderVariant =
  | "spinner"
  | "orbit"
  | "ring"
  | "dots"
  | "pulse"
  | "bar"
  | "shimmer"
  | "steps";
export type LoaderSize = "sm" | "md" | "lg" | "xl";
export type LoaderDirection = "single" | "dual";

export interface LoaderBlockProps {
  /** The look. `ring` is an alias of `orbit`. */
  variant?: LoaderVariant;
  size?: LoaderSize;
  /** A theme key (`primary`, `indigo`, ...) or any `#hex`. */
  color?: LoaderColor;
  /** Inner ring colour of `orbit`. */
  secondaryColor?: LoaderColor;
  /** `dual` spins the inner ring of `orbit` the other way. */
  direction?: LoaderDirection;
  /** A caption under the loader. For `shimmer` it is the shimmering label. */
  text?: string;
  /** The list for `steps`. */
  steps?: string[];
  /** Active step of `steps`, 0-based. A value equal to `steps.length` marks all done. Leave it out to play through the list on a loop. */
  step?: number;
  /** Screen reader label when there is no `text`. */
  label?: string;
  /** Vertical padding: a Tailwind class (`"py-8"`), a number of px, or a CSS length. */
  py?: string | number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * All motion is plain CSS keyframes (no animation library). Animations sit
 * inside `no-preference`, so under reduced motion each loader shows its resting
 * state and the text still says that something is loading.
 */
const LOADER_CSS = `
@keyframes ld-in { from { opacity: 0; transform: translateY(8px); filter: blur(10px); } }
@keyframes ld-spin { to { transform: rotate(360deg); } }
@keyframes ld-dash { 0%, 100% { stroke-dasharray: 14 86; } 50% { stroke-dasharray: 42 58; } }
@keyframes ld-dot { 0%, 70%, 100% { opacity: 0.25; transform: translateY(0) scale(0.7); filter: blur(1.5px); } 35% { opacity: 1; transform: translateY(-30%) scale(1); filter: blur(0); } }
@keyframes ld-wave { 0%, 100% { opacity: 0.35; transform: scaleY(0.28); filter: blur(1px); } 45% { opacity: 1; transform: scaleY(1); filter: blur(0); } }
@keyframes ld-core { 0%, 100% { transform: scale(0.88); } 50% { transform: scale(1.08); } }
@keyframes ld-bar { from { transform: translateX(-110%); } to { transform: translateX(260%); } }
@keyframes ld-sheen { from { background-position: 120% 0; } to { background-position: -20% 0; } }

.ld-g { transform-box: fill-box; transform-origin: center; }
.ld-wave { transform: scaleY(0.6); }
.ld-sheen { background-size: 260% 100%; background-position: 50% 0; }
@media (prefers-reduced-motion: no-preference) {
  .ld-in { animation: ld-in 0.4s cubic-bezier(0.215, 0.61, 0.355, 1) backwards; animation-delay: var(--ld-delay, 0s); }
  .ld-spin { animation: ld-spin var(--ld-t, 1.1s) linear infinite; }
  .ld-rev { animation-direction: reverse; }
  .ld-dash { animation: ld-dash 1.8s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
  .ld-dot { animation: ld-dot 1.4s cubic-bezier(0.45, 0, 0.55, 1) infinite; animation-delay: calc(var(--i, 0) * 0.17s); }
  .ld-wave { animation: ld-wave 1.4s cubic-bezier(0.45, 0, 0.55, 1) infinite; animation-delay: calc(var(--i, 0) * 0.14s); }
  .ld-core { animation: ld-core 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
  .ld-bar { animation: ld-bar 1.9s cubic-bezier(0.65, 0, 0.35, 1) infinite; }
  .ld-sheen { animation: ld-sheen 2.4s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
}
`;

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** Per size: glyph box, bar track, caption and steps text, steps width. */
const SIZES = {
  sm: { glyph: "size-4", dot: "size-1", bar: "h-1 max-w-[8rem]", text: "text-xs", steps: "max-w-[15rem]" },
  md: { glyph: "size-7", dot: "size-1.5", bar: "h-1.5 max-w-[12rem]", text: "text-xs sm:text-sm", steps: "max-w-xs" },
  lg: { glyph: "size-10", dot: "size-2", bar: "h-2 max-w-[16rem]", text: "text-sm sm:text-base", steps: "max-w-sm" },
  xl: { glyph: "size-14", dot: "size-2.5", bar: "h-2.5 max-w-[22rem]", text: "text-base sm:text-lg", steps: "max-w-md" },
} as const;

const DEFAULT_STEPS = ["Reading your files", "Planning the changes", "Writing the code", "Running checks"];

export function LoaderBlock({
  variant = "spinner",
  size = "md",
  color = "primary",
  secondaryColor,
  direction = "single",
  text,
  steps = DEFAULT_STEPS,
  step,
  label,
  py,
  className,
  style,
}: LoaderBlockProps) {
  const accent = getThemeColor(color);
  const accent2 = getThemeColor(secondaryColor ?? (color === "emerald" ? "indigo" : "emerald"));
  const s = SIZES[size];

  const padClass = typeof py === "string" && /^[a-z]/.test(py) ? py : "py-5";
  const padStyle: React.CSSProperties | undefined =
    typeof py === "number"
      ? { paddingTop: py, paddingBottom: py }
      : typeof py === "string" && !/^[a-z]/.test(py)
        ? { paddingTop: py, paddingBottom: py }
        : undefined;

  const isShimmer = variant === "shimmer";
  const isSteps = variant === "steps";
  const caption = isShimmer ? undefined : text;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{ "--ld-c": accent, "--ld-c2": accent2, ...padStyle, ...style } as React.CSSProperties}
      className={cn("flex w-full flex-col items-center justify-center gap-3", padClass, className)}
    >
      <style>{LOADER_CSS}</style>

      {variant === "spinner" && <Spinner glyph={s.glyph} />}
      {(variant === "orbit" || variant === "ring") && <Orbit glyph={s.glyph} dual={direction === "dual"} />}
      {variant === "dots" && <Dots dot={s.dot} />}
      {variant === "pulse" && <Pulse glyph={s.glyph} />}
      {variant === "bar" && <Bar track={s.bar} />}
      {isShimmer && <Shimmer text={text ?? "Thinking"} textClass={s.text} />}
      {isSteps && <Steps steps={steps} step={step} width={s.steps} textClass={s.text} />}

      {caption && (
        <span
          style={{ "--ld-delay": "0.12s" } as React.CSSProperties}
          className={cn("ld-in max-w-full px-4 text-center font-medium text-muted-foreground", s.text)}
        >
          {caption}
        </span>
      )}
      {!isSteps && !caption && !isShimmer && <span className="sr-only">{label ?? "Loading"}</span>}
    </div>
  );
}

/** A soft ring: the arc breathes in length while it turns, with a blurred twin for the glow. */
function Arc({ r, dash, className }: { r: number; dash?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={cn("size-full", className)}>
      <circle cx="12" cy="12" r={r} stroke="currentColor" strokeWidth="2.5" opacity="0.14" />
      <circle
        cx="12"
        cy="12"
        r={r}
        pathLength={100}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="28 72"
        className={cn("ld-g", dash && "ld-dash")}
      />
    </svg>
  );
}

function Spinner({ glyph }: { glyph: string }) {
  return (
    <div className={cn("ld-in relative shrink-0 text-[var(--ld-c)]", glyph)}>
      <div className="ld-spin absolute inset-0 blur-[3px] opacity-60" style={{ "--ld-t": "1.1s" } as React.CSSProperties}>
        <Arc r={9} dash />
      </div>
      <div className="ld-spin absolute inset-0" style={{ "--ld-t": "1.1s" } as React.CSSProperties}>
        <Arc r={9} dash />
      </div>
    </div>
  );
}

function OrbitSvg({ dual }: { dual: boolean }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className="size-full overflow-visible">
      <circle cx="12" cy="12" r="10" stroke="var(--ld-c)" strokeWidth="2" opacity="0.14" />
      <circle cx="12" cy="12" r="6.5" stroke="var(--ld-c2)" strokeWidth="2" opacity="0.14" />
      <g className="ld-g ld-spin" style={{ "--ld-t": "1.6s" } as React.CSSProperties}>
        <circle cx="12" cy="12" r="10" pathLength={100} stroke="var(--ld-c)" strokeWidth="2" strokeLinecap="round" strokeDasharray="30 70" />
      </g>
      <g className={cn("ld-g ld-spin", dual && "ld-rev")} style={{ "--ld-t": "1.1s" } as React.CSSProperties}>
        <circle cx="12" cy="12" r="6.5" pathLength={100} stroke="var(--ld-c2)" strokeWidth="2" strokeLinecap="round" strokeDasharray="26 74" />
      </g>
      <circle cx="12" cy="12" r="2.4" fill="var(--ld-c)" className="ld-g ld-core" />
    </svg>
  );
}

function Orbit({ glyph, dual }: { glyph: string; dual: boolean }) {
  return (
    <div className={cn("ld-in relative shrink-0", glyph)}>
      <div className="absolute inset-0 blur-[4px] opacity-60">
        <OrbitSvg dual={dual} />
      </div>
      <div className="absolute inset-0">
        <OrbitSvg dual={dual} />
      </div>
    </div>
  );
}

function Dots({ dot }: { dot: string }) {
  return (
    <div className="ld-in flex items-center gap-1.5" aria-hidden>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          style={{ "--i": i } as React.CSSProperties}
          className={cn("ld-dot rounded-full bg-[var(--ld-c)]", dot)}
        />
      ))}
    </div>
  );
}

function Waves() {
  return (
    <div className="flex size-full items-center justify-between">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          style={{ "--i": i } as React.CSSProperties}
          className="ld-wave h-full w-[11%] rounded-full bg-[var(--ld-c)]"
        />
      ))}
    </div>
  );
}

/** Five soft bars rising and falling in a travelling wave, with a blurred twin for the glow. */
function Pulse({ glyph }: { glyph: string }) {
  return (
    <div className={cn("ld-in relative shrink-0", glyph)} aria-hidden>
      <div className="absolute inset-0 opacity-50 blur-[5px]">
        <Waves />
      </div>
      <div className="absolute inset-0">
        <Waves />
      </div>
    </div>
  );
}

function Bar({ track }: { track: string }) {
  return (
    <div className={cn("ld-in relative w-full overflow-hidden rounded-full", WELL, track)} aria-hidden>
      <span className="ld-bar absolute inset-y-0 left-0 w-2/5 rounded-full bg-[var(--ld-c)]" />
      <span className="ld-bar absolute inset-y-0 left-0 w-2/5 rounded-full bg-[var(--ld-c)] opacity-50 blur-[3px]" />
    </div>
  );
}

function Shimmer({ text, textClass }: { text: string; textClass: string }) {
  return (
    <span
      className={cn("ld-in ld-sheen max-w-full px-4 text-center font-medium text-muted-foreground", textClass)}
      style={{
        backgroundImage:
          "linear-gradient(100deg, var(--muted-foreground) 38%, var(--ld-c) 50%, var(--muted-foreground) 62%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {text}
    </span>
  );
}

/** A tray of steps. One well-coloured pill slides to the active row; finished rows get a check. */
function Steps({
  steps,
  step,
  width,
  textClass,
}: {
  steps: string[];
  step?: number;
  width: string;
  textClass: string;
}) {
  const rootRef = React.useRef<HTMLDivElement>(null);
  const listRef = React.useRef<HTMLOListElement>(null);
  const rows = React.useRef<(HTMLLIElement | null)[]>([]);
  const inView = useInView(rootRef);
  const [auto, setAuto] = React.useState(0);
  const [pill, setPill] = React.useState<{ top: number; height: number } | null>(null);

  const controlled = step !== undefined;
  const active = controlled ? step : auto;

  // Play through the list on a loop until the caller drives it, only while on screen.
  React.useEffect(() => {
    if (controlled || !inView) return;
    const timer = window.setInterval(() => setAuto((i) => (i >= steps.length ? 0 : i + 1)), 2200);
    return () => window.clearInterval(timer);
  }, [controlled, inView, steps.length]);

  React.useLayoutEffect(() => {
    const measure = () => {
      const row = rows.current[active];
      setPill(row ? { top: row.offsetTop, height: row.offsetHeight } : null);
    };
    measure();
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [active, steps]);

  const current = steps[active];

  return (
    <div ref={rootRef} className={cn("ld-in w-full p-2", TRAY, width)}>
      <span className="sr-only">{current ?? "Done"}</span>
      <ol ref={listRef} className="relative">
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-x-0 rounded-2xl transition-[top,height,opacity] duration-700 motion-reduce:transition-none",
            SOFT,
            WELL,
          )}
          style={{ top: pill?.top ?? 0, height: pill?.height ?? 0, opacity: pill ? 1 : 0 }}
        />
        {steps.map((name, i) => {
          const done = i < active;
          const now = i === active;
          return (
            <li
              key={name}
              ref={(node) => {
                rows.current[i] = node;
              }}
              aria-current={now ? "step" : undefined}
              style={{ "--ld-delay": `${i * 0.04}s` } as React.CSSProperties}
              className="ld-in relative z-10 flex items-center gap-3 rounded-2xl px-3 py-2"
            >
              <span className="relative grid size-5 shrink-0 place-items-center">
                {done ? (
                  <span className="ld-in grid size-5 place-items-center rounded-full bg-[var(--ld-c)] text-background">
                    <CheckIcon className="size-3" animateOnMount />
                  </span>
                ) : now ? (
                  <span className="ld-in block size-5 text-[var(--ld-c)]">
                    <span className="ld-spin block size-full" style={{ "--ld-t": "1.1s" } as React.CSSProperties}>
                      <Arc r={9} dash />
                    </span>
                  </span>
                ) : (
                  <span className="ld-in size-1.5 rounded-full bg-muted-foreground/40" />
                )}
              </span>
              <span
                className={cn(
                  "min-w-0 flex-1 font-medium transition-colors duration-500",
                  SOFT,
                  textClass,
                  now ? "text-foreground" : done ? "text-muted-foreground" : "text-muted-foreground/60",
                )}
              >
                {name}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
