"use client";

import { useState, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * Small pieces shared by the user graphs (UserGraph, UserFlowGraph,
 * UserOrgGraph): the accent colour, a face with an initials fallback, and the
 * keyframes their connectors and halos run on.
 */

export type GraphStatus = "online" | "idle" | "offline" | (string & {});

const NAMED_ACCENTS: Record<string, string> = {
  rose: "#f43f5e",
  emerald: "#10b981",
  indigo: "#6366f1",
  violet: "#8b5cf6",
  sky: "#0ea5e9",
  amber: "#f59e0b",
  zinc: "#71717a",
};

/**
 * Turns the `color` prop into two CSS variables. A named colour or a hex string
 * is used as given; `"primary"` follows the theme. Put the result on the root
 * element's `style` and read it with `bg-[var(--graph-accent)]`.
 */
export function accentVars(color = "primary"): CSSProperties {
  const named = NAMED_ACCENTS[color];
  const custom = /^(#|rgb|hsl|oklch)/i.test(color) ? color : undefined;
  const accent = named ?? custom ?? "var(--primary)";
  return {
    "--graph-accent": accent,
    "--graph-on-accent": named || custom ? "#ffffff" : "var(--primary-foreground)",
  } as CSSProperties;
}

const STATUS_DOT: Record<string, string> = {
  online: "bg-emerald-500",
  idle: "bg-amber-500",
  offline: "bg-muted-foreground/50",
};

/** A stable hue per name, so a person keeps one colour everywhere. */
function hueOf(name: string) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) % 360;
  return hash;
}

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

export interface GraphFaceProps {
  name: string;
  src?: string;
  /** Tailwind size classes, for example `size-10`. */
  size?: string;
  status?: GraphStatus;
  className?: string;
}

/** A round photo that falls back to initials on a stable hue, with an optional status dot. */
export function GraphFace({ name, src, size = "size-10", status, className }: GraphFaceProps) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(src) && !failed;

  return (
    <span className={cn("relative inline-flex shrink-0", size, className)}>
      <span
        className="flex size-full items-center justify-center overflow-hidden rounded-full text-[0.8em] font-semibold text-white ring-2 ring-card"
        style={showPhoto ? undefined : { background: `oklch(0.62 0.15 ${hueOf(name)})` }}
      >
        {showPhoto ? (
          <img src={src} alt={name} onError={() => setFailed(true)} className="size-full object-cover" />
        ) : (
          <span aria-hidden>{initialsOf(name)}</span>
        )}
      </span>
      {status && (
        <span
          className={cn(
            "absolute bottom-0 right-0 size-[28%] min-h-2 min-w-2 rounded-full ring-2 ring-card",
            STATUS_DOT[status] ?? "bg-muted-foreground/50",
          )}
        >
          {status === "online" && (
            <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
          )}
          <span className="sr-only">{status}</span>
        </span>
      )}
    </span>
  );
}

/** The soft well colour of design.md, for tracks, discs and chips. */
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const WELL_DEEP = "bg-[#EFEFED] dark:bg-background/70";

/** The Tray shell: lit by shadow and a near-invisible ring, never a border. */
export const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/**
 * Connector keyframes. A path that uses them carries `pathLength={100}`:
 * `.graph-flow` is one light travelling along it, `.graph-draw` draws it in.
 */
export const GRAPH_KEYFRAMES = `
@keyframes graph-flow { from { stroke-dashoffset: 12; } to { stroke-dashoffset: -100; } }
@keyframes graph-draw { from { stroke-dashoffset: 100; } to { stroke-dashoffset: 0; } }
@keyframes graph-halo {
  0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--graph-accent) 26%, transparent); }
  100% { box-shadow: 0 0 0 22px color-mix(in oklab, var(--graph-accent) 0%, transparent); }
}
@keyframes graph-pop {
  from { opacity: 0; transform: translateY(6px); filter: blur(6px); }
  to { opacity: 1; transform: translateY(0); filter: blur(0); }
}
.graph-flow { stroke-dasharray: 12 100; animation: graph-flow 3.4s cubic-bezier(0.45, 0, 0.2, 1) infinite; }
.graph-draw { stroke-dasharray: 100; animation: graph-draw 0.9s cubic-bezier(0.22, 1, 0.36, 1) both; }
.graph-halo { animation: graph-halo 3.2s cubic-bezier(0.22, 1, 0.36, 1) infinite; }
.graph-pop { animation: graph-pop 0.35s cubic-bezier(0.22, 1, 0.36, 1) both; }
@media (prefers-reduced-motion: reduce) {
  .graph-flow, .graph-halo { animation: none; }
  .graph-flow { opacity: 0; }
  .graph-draw, .graph-pop { animation: none; }
}
`;

/**
 * One connector: a quiet track plus a light travelling along it. `lit` turns the
 * track to the accent and speeds the light up. Draw it inside an `<svg>`.
 */
export function GraphLink({
  d,
  lit,
  delay = 0,
  reverse,
  flow = true,
}: {
  d: string;
  lit?: boolean;
  delay?: number;
  reverse?: boolean;
  /** Set false to keep the light off a connector, for example one that is not selected. */
  flow?: boolean;
}) {
  return (
    <g>
      <path
        d={d}
        fill="none"
        strokeLinecap="round"
        strokeWidth={lit ? 1.75 : 1.25}
        className={cn(
          "transition-[stroke,stroke-width] duration-500",
          lit ? "stroke-[var(--graph-accent)]/55" : "stroke-foreground/[0.16]",
        )}
      />
      {flow && (
      <path
        d={d}
        pathLength={100}
        fill="none"
        stroke="var(--graph-accent)"
        strokeWidth={2}
        strokeLinecap="round"
        className="graph-flow"
        style={{
          animationDelay: `${delay}s`,
          animationDuration: lit ? "1.8s" : undefined,
          animationDirection: reverse ? "reverse" : undefined,
        }}
      />
      )}
    </g>
  );
}

/**
 * Where `el` sits inside `root`, from layout offsets. Unlike getBoundingClientRect
 * it ignores transforms, so a card mid-animation or a page scaled by a preview
 * frame still measures at rest in `root`'s own pixels. `root` must be positioned.
 */
export function placeIn(el: HTMLElement, root: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== root) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}
