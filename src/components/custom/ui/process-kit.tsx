"use client";

/**
 * Shared parts of the process family (Arc Process, Process Timeline, Process Stepper):
 * the step data shape, the accent colour, the animated section heading with its
 * hand-drawn underline, and the Tray and well surfaces.
 *
 * Dependency-free: motion is CSS, and every loop stops under prefers-reduced-motion.
 */
import React, {
  useEffect,
  useId,
  useMemo,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";

/** Anything that renders like an icon: the animated icons, or a Lucide icon. */
export type ProcessIcon = ComponentType<{ className?: string; style?: CSSProperties }>;

export interface ProcessStep {
  id: string;
  /** Short label such as "01". */
  stepNumber: string;
  title: string;
  description: string;
  icon: ProcessIcon;
  /** Optional timing or owner chip, such as "Week 1" or "Day 1 to 3". */
  meta?: string;
  /** Optional deliverables, shown as a checklist where the layout has room. */
  points?: string[];
  /** Optional picture for layouts with a stage (Process Stepper): a screenshot, mock or illustration. */
  visual?: ReactNode;
}

export type ProcessHighlightShape = "ribbon" | "wave" | "double" | "curve";

/** Swatch names the docs colour picker sends, resolved to real colours. */
export const PROCESS_COLOR_PRESETS: Record<string, string> = {
  lavender: "#9b8afb",
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  zinc: "#18181b",
  amber: "#f59e0b",
  violet: "#8b5cf6",
  blue: "#3b82f6",
  cyan: "#06b6d4",
};

/** The accent as a CSS colour. Without a prop the theme's `--primary` wins. */
export function resolveProcessColor(themeColor?: string): string {
  if (!themeColor || themeColor === "primary" || themeColor === "default") {
    return "var(--theme-color, var(--primary, #9b8afb))";
  }
  return PROCESS_COLOR_PRESETS[themeColor.toLowerCase()] ?? themeColor;
}

function luminance(hex: string): number | null {
  const h = hex.trim().replace(/^#/, "");
  const full = /^[a-f\d]{3}$/i.test(h) ? h.replace(/./g, (c) => c + c) : h;
  if (!/^[a-f\d]{6}$/i.test(full)) return null;
  const channel = (i: number) => {
    const c = parseInt(full.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(0) + 0.7152 * channel(2) + 0.0722 * channel(4);
}

/**
 * The CSS variables every part reads: the accent and the colour for content drawn on
 * it (icons, numbers). With no `themeColor` they follow the theme's `--primary` and
 * `--primary-foreground`, so an icon stays visible in dark mode, where primary is light.
 */
export function processAccentVars(themeColor?: string): CSSProperties {
  const accent = resolveProcessColor(themeColor);
  const lum = luminance(accent);
  const onAccent =
    lum === null ? "var(--primary-foreground, #ffffff)" : lum > 0.45 ? "#09090b" : "#ffffff";
  return { ["--process-accent" as string]: accent, ["--process-accent-fg" as string]: onAccent };
}

/** The CSS variable every part reads its accent from. */
export const ACCENT = "var(--process-accent)";

/** Tray surface from the house style: soft shadow, near-invisible ring, no border. */
export const PROCESS_TRAY =
  "bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
/** Lighter surface for cards and badges. */
export const PROCESS_SURFACE =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
/** A soft well for chips and panels that sit inside a surface. */
export const PROCESS_WELL = "bg-[#F7F7F6] dark:bg-background/50";
/** Soft settle, the house curve. */
export const SOFT_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** True when the visitor asked for less motion. Updates live. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduced;
}

/** True while the element is on screen, so loops can pause when it is not. */
export function useInView(ref: React.RefObject<Element | null>): boolean {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.25,
    });
    io.observe(node);
    return () => io.disconnect();
  }, [ref]);
  return inView;
}

/** Keyframes for the heading, the underline and the blur-in entrance. */
export const PROCESS_KEYFRAMES = `
@keyframes process-rise {
  from { opacity: 0; transform: translateY(14px); filter: blur(10px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}
@keyframes process-line-draw {
  0% { stroke-dashoffset: 320; opacity: 0; }
  15% { opacity: 1; }
  45%, 65% { stroke-dashoffset: 0; opacity: 1; }
  100% { stroke-dashoffset: -320; opacity: 0; }
}
@keyframes process-fill {
  from { transform: scaleX(0); }
  to { transform: scaleX(1); }
}
@keyframes process-pop {
  from { opacity: 0; transform: scale(0.5); filter: blur(6px); }
}
@keyframes process-trace {
  from { stroke-dashoffset: 1; }
}
@keyframes process-bob {
  50% { transform: translateY(-4px); }
}
.process-rise { animation: process-rise 0.55s ${SOFT_EASE} backwards; animation-delay: var(--d, 0ms); }
.process-in { animation: process-rise 0.5s ${SOFT_EASE} backwards; animation-delay: var(--d, 0ms); }
.process-pop { animation: process-pop 0.55s ${SOFT_EASE} backwards; animation-delay: var(--d, 0ms); }
.process-bob { animation: process-bob 3.6s ease-in-out infinite; animation-delay: var(--d, 0ms); }
.process-trace { stroke-dasharray: 1; stroke-dashoffset: 0; animation: process-trace var(--t, 6s) linear backwards; }
.process-line-draw { stroke-dasharray: 320; animation: process-line-draw 3.5s ease-in-out infinite; }
.process-stage[data-paused="true"] *, .process-stage[data-paused="true"] *::before, .process-stage[data-paused="true"] *::after { animation-play-state: paused !important; }
@media (prefers-reduced-motion: reduce) {
  .process-rise, .process-in, .process-pop, .process-bob, .process-trace { animation: none; }
  .process-line-draw { animation: none; stroke-dasharray: none; opacity: 1; }
}
`;

const UNDERLINES: Record<ProcessHighlightShape, { viewBox: string; paths: [string, number, number][] }> = {
  ribbon: { viewBox: "0 0 280 14", paths: [["M4 10C60 3 170 2 276 8", 2.75, 1]] },
  wave: { viewBox: "0 0 150 16", paths: [["M 2 11 C 24 3, 48 16, 75 8 C 102 2, 125 15, 148 6", 3.2, 1]] },
  double: {
    viewBox: "0 0 150 18",
    paths: [
      ["M 2 8 C 40 14, 100 14, 148 6", 2.8, 1],
      ["M 12 14 C 45 18, 95 18, 138 12", 2, 0.8],
    ],
  },
  curve: { viewBox: "0 0 150 16", paths: [["M 2 8 C 38 14, 96 14, 138 6", 3.2, 1]] },
};

function Underline({ shape, className }: { shape: ProcessHighlightShape; className?: string }) {
  const gradientId = `process-line-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  const { viewBox, paths } = UNDERLINES[shape] ?? UNDERLINES.ribbon;
  const ribbon = shape === "ribbon";
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      preserveAspectRatio="none"
      aria-hidden
      className={cn("pointer-events-none overflow-visible", className)}
    >
      {ribbon && (
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={ACCENT} stopOpacity="0.25" />
            <stop offset="50%" stopColor={ACCENT} stopOpacity="1" />
            <stop offset="100%" stopColor={ACCENT} stopOpacity="0.25" />
          </linearGradient>
        </defs>
      )}
      {ribbon && (
        <path d={paths[0][0]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-foreground/10" />
      )}
      {paths.map(([d, width, opacity]) => (
        <path
          key={d}
          d={d}
          stroke={ribbon ? `url(#${gradientId})` : ACCENT}
          strokeWidth={width}
          strokeLinecap="round"
          opacity={opacity}
          className="process-line-draw"
        />
      ))}
    </svg>
  );
}

export interface ProcessHeadingProps {
  badgeText?: string;
  title?: string;
  /** A word inside `title` that gets the animated underline. */
  highlightWord?: string;
  highlightShape?: ProcessHighlightShape;
  subtitle?: string;
  className?: string;
}

/** Badge, heading with an animated underline under one word, and a muted subtitle. */
export function ProcessHeading({
  badgeText,
  title = "",
  highlightWord,
  highlightShape = "ribbon",
  subtitle,
  className,
}: ProcessHeadingProps) {
  const parts = useMemo(() => {
    if (!highlightWord) return null;
    const at = title.toLowerCase().indexOf(highlightWord.toLowerCase());
    if (at === -1) return null;
    return {
      prefix: title.slice(0, at),
      word: title.slice(at, at + highlightWord.length),
      suffix: title.slice(at + highlightWord.length),
    };
  }, [title, highlightWord]);

  return (
    <div className={cn("relative z-30 mx-auto w-full max-w-3xl px-4 text-center", className)}>
      <style>{PROCESS_KEYFRAMES}</style>
      {badgeText && (
        <div
          className={cn(
            "process-rise mb-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground sm:text-[11px]",
            PROCESS_WELL,
          )}
        >
          <span className="size-1.5 rounded-full bg-[var(--process-accent)] motion-safe:animate-pulse" />
          {badgeText}
        </div>
      )}
      {title && (
        <h2
          style={{ animationDelay: "60ms" }}
          className="process-rise text-balance text-xl font-semibold leading-tight tracking-tight text-foreground sm:text-2xl md:text-[1.75rem]"
        >
          {parts ? (
            <>
              {parts.prefix}
              <span className="relative inline-block">
                {parts.word}
                <Underline shape={highlightShape} className="absolute -bottom-1.5 left-0 h-2.5 w-full sm:h-3" />
              </span>
              {parts.suffix}
            </>
          ) : (
            title
          )}
        </h2>
      )}
      {subtitle && (
        <p
          style={{ animationDelay: "130ms" }}
          className="process-rise mx-auto mt-3 max-w-xl text-balance text-xs leading-relaxed text-muted-foreground sm:text-sm"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
