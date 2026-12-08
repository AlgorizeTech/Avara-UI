"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useInView } from "@/lib/animate";
import { LogoPlate } from "@/components/custom/ui/logo-plate";

/* ─── Types ─────────────────────────────────────────────────────────────── */

export interface OrbitNode {
  id: string;
  title: string;
  /** An image URL (a brand logo) or any node. Missing: initials on a stable colour. */
  logo?: string | ReactNode;
  /** Extra words for screen readers, after the title ("Shipped, Mar 2026"). */
  meta?: string;
  /** Shows a small pulsing dot on the node, for work in progress. */
  live?: boolean;
}

export interface OrbitHub {
  logo?: string | ReactNode;
  label?: string;
  caption?: string;
}

export interface RadialOrbitProps {
  nodes?: OrbitNode[];
  /** One ring, or two (nodes alternate between the outer and inner ring). */
  rings?: 1 | 2;
  hub?: OrbitHub;
  /** Controlled selection. Leave it out to let the orbit keep its own. */
  activeId?: string;
  defaultActiveId?: string;
  onActiveChange?: (id: string) => void;
  /** Nodes drawn with a soft ring, for the ones connected to the active node. */
  relatedIds?: string[];
  /** Nodes dimmed and skipped by the keyboard, for a filter that excludes them. */
  mutedIds?: string[];
  /** Slowly turns the rings. They stop while the pointer or focus is in the orbit. */
  autoRotate?: boolean;
  className?: string;
}

/* ─── Lookup tables ─────────────────────────────────────────────────────── */

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

/** Ring radius (percent of the stage), node size, seconds per turn and direction. */
const RINGS = {
  outer: { radius: 41, single: 37, node: "size-10 sm:size-12", seconds: 120, dir: 1, offset: 0 },
  inner: { radius: 25, single: 25, node: "size-9 sm:size-11", seconds: 90, dir: -1, offset: 45 },
} as const;

const DEFAULT_NODES: OrbitNode[] = [
  { id: "stripe", title: "Stripe", logo: "https://svgl.app/library/stripe.svg" },
  { id: "slack", title: "Slack", logo: "https://svgl.app/library/slack.svg" },
  { id: "linear", title: "Linear", logo: "https://svgl.app/library/linear.svg" },
  { id: "notion", title: "Notion", logo: "https://svgl.app/library/notion.svg", live: true },
  { id: "figma", title: "Figma", logo: "https://svgl.app/library/figma.svg" },
  { id: "calendar", title: "Calendar", logo: "https://svgl.app/library/google-calendar.svg" },
  { id: "gmail", title: "Gmail", logo: "https://svgl.app/library/gmail.svg" },
  { id: "drive", title: "Drive", logo: "https://svgl.app/library/drive.svg" },
];

/* ─── Component ─────────────────────────────────────────────────────────── */

export default function RadialOrbit({
  nodes = DEFAULT_NODES,
  rings = 2,
  hub = { label: "Hub" },
  activeId,
  defaultActiveId,
  onActiveChange,
  relatedIds,
  mutedIds,
  autoRotate = true,
  className,
}: RadialOrbitProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const spins = useRef<Animation[]>([]);
  const intro = useRef<Animation[]>([]);
  const [own, setOwn] = useState(defaultActiveId ?? nodes[0]?.id ?? "");
  const [still, setStill] = useState(false);
  const current = activeId ?? own;

  const inView = useInView(stageRef, { amount: 0.15 });
  const introSeen = useInView(stageRef, { amount: 0.15, once: true });

  const related = useMemo(() => new Set(relatedIds), [relatedIds]);
  const muted = useMemo(() => new Set(mutedIds), [mutedIds]);

  // Which ring each node sits on, from its place in the list.
  const orbits = useMemo(() => {
    const outer: OrbitNode[] = [];
    const inner: OrbitNode[] = [];
    nodes.forEach((node, i) => (rings === 2 && i % 2 === 1 ? inner : outer).push(node));
    return { outer, inner };
  }, [nodes, rings]);

  const select = (id: string) => {
    setOwn(id);
    onActiveChange?.(id);
  };

  // The rings turn, and each node turns back so logos stay upright.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !autoRotate || prefersReducedMotion() || typeof stage.animate !== "function") return;
    const made: Animation[] = [];
    stage.querySelectorAll<HTMLElement>("[data-ring]").forEach((ring) => {
      const turn = 360 * Number(ring.dataset.dir);
      const options = { duration: Number(ring.dataset.seconds) * 1000, iterations: Infinity };
      made.push(ring.animate([{ rotate: "0deg" }, { rotate: `${turn}deg` }], options));
      ring.querySelectorAll<HTMLElement>("[data-counter]").forEach((node) => {
        made.push(node.animate([{ rotate: "0deg" }, { rotate: `${-turn}deg` }], options));
      });
    });
    spins.current = made;
    return () => made.forEach((animation) => animation.cancel());
  }, [autoRotate, orbits]);

  useEffect(() => {
    const run = inView && !still;
    spins.current.forEach((animation) => (run ? animation.play() : animation.pause()));
  }, [inView, still, autoRotate, orbits]);

  // First load, once: the hub and nodes scale and blur in one by one.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || prefersReducedMotion() || typeof stage.animate !== "function") return;
    const made = Array.from(stage.querySelectorAll<HTMLElement>("[data-face]")).map((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
          { opacity: 1, transform: "none", filter: "blur(0px)" },
        ],
        { duration: 450, delay: i * 55, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", fill: "backwards" },
      ),
    );
    made.forEach((animation) => animation.pause());
    intro.current = made;
    return () => made.forEach((animation) => animation.cancel());
  }, []);

  useEffect(() => {
    if (introSeen) intro.current.forEach((animation) => animation.play());
  }, [introSeen]);

  const ringList = [
    { key: "outer" as const, list: orbits.outer },
    ...(rings === 2 ? [{ key: "inner" as const, list: orbits.inner }] : []),
  ];

  return (
    <div
      ref={stageRef}
      onPointerEnter={(e) => e.pointerType !== "touch" && setStill(true)}
      onPointerLeave={() => setStill(false)}
      onFocus={() => setStill(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setStill(false)}
      className={cn("relative mx-auto aspect-square w-full max-w-[min(100%,30rem)]", className)}
    >
      <div
        aria-hidden
        className="absolute inset-[8%] rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--primary)_9%,transparent),transparent_68%)]"
      />
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 size-full text-foreground/15">
        {ringList.map(({ key }) => (
          <circle
            key={key}
            cx="50"
            cy="50"
            r={rings === 1 ? RINGS[key].single : RINGS[key].radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="1 5"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>

      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div
          data-face
          className={cn(
            "flex size-[4.5rem] flex-col items-center justify-center gap-0.5 rounded-full bg-card text-center sm:size-24",
            SURFACE,
          )}
        >
          {hub.logo !== undefined ? (
            <LogoPlate title={hub.label ?? ""} logo={hub.logo} className="size-8 sm:size-10" />
          ) : (
            <span className="text-base font-semibold tracking-tight text-foreground sm:text-xl">{hub.label}</span>
          )}
          {hub.caption && <span className="text-[10px] text-muted-foreground sm:text-xs">{hub.caption}</span>}
        </div>
      </div>

      {ringList.map(({ key, list }) => {
        const ring = RINGS[key];
        const radius = rings === 1 ? ring.single : ring.radius;
        return (
          <div
            key={key}
            data-ring
            data-dir={ring.dir}
            data-seconds={ring.seconds}
            className="pointer-events-none absolute inset-0"
          >
            {list.map((node, k) => {
              const angle = ((k / list.length) * 360 - 90 + ring.offset) * (Math.PI / 180);
              const on = node.id === current;
              const dim = muted.has(node.id);
              return (
                <div
                  key={node.id}
                  className={cn("absolute", on ? "z-20" : "z-10")}
                  style={{
                    left: `${50 + radius * Math.cos(angle)}%`,
                    top: `${50 + radius * Math.sin(angle)}%`,
                    transform: "translate(-50%, -50%)",
                  }}
                >
                  <span data-counter className="group/node relative block">
                    <button
                      type="button"
                      data-face
                      aria-label={node.meta ? `${node.title}, ${node.meta}` : node.title}
                      aria-pressed={on}
                      tabIndex={dim ? -1 : 0}
                      onClick={() => select(node.id)}
                      className={cn(
                        "pointer-events-auto relative grid cursor-pointer place-items-center rounded-full transition-[transform,opacity,box-shadow] duration-500",
                        SOFT,
                        FOCUS,
                        ring.node,
                        dim ? "pointer-events-none opacity-30" : "opacity-100",
                        on
                          ? "scale-110 ring-2 ring-primary/35 ring-offset-2 ring-offset-card"
                          : related.has(node.id)
                            ? "ring-2 ring-primary/20 ring-offset-2 ring-offset-card"
                            : "hover:scale-105",
                        SURFACE,
                      )}
                    >
                      <LogoPlate title={node.title} logo={node.logo} className="size-full" />
                      {node.live && (
                        <span className="absolute -right-0.5 -top-0.5 grid size-3 place-items-center rounded-full bg-card">
                          <span className="relative inline-flex size-2">
                            <span className="absolute inset-0 animate-ping rounded-full bg-amber-500/40 motion-reduce:animate-none" />
                            <span className="relative size-2 rounded-full bg-amber-500" />
                          </span>
                        </span>
                      )}
                    </button>
                    <span
                      aria-hidden
                      className={cn(
                        "pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-card px-2.5 py-1 text-[11px] font-medium text-foreground transition-[opacity,filter,translate] duration-500 sm:text-xs",
                        SOFT,
                        SURFACE,
                        on
                          ? "translate-y-0 opacity-100"
                          : "translate-y-1 opacity-0 blur-sm group-hover/node:translate-y-0 group-hover/node:opacity-100 group-hover/node:blur-none",
                      )}
                    >
                      {node.title}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}
