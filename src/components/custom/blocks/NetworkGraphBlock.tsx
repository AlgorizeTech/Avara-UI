"use client";

import React, { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { useInView, usePrefersReducedMotion } from "@/lib/animate";

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type NetworkNode = {
  id: string;
  label: string;
  /** Small second line: a role, a plan, a category. */
  role?: string;
  image?: string;
  /** Shown when there is no `image` and no `icon`. Defaults to the label's initials. */
  fallback?: string;
  /** A logo or glyph that replaces the avatar. Inherits `currentColor`. */
  icon?: React.ReactNode;
  /** `web` layout only: position as a percentage of the stage. Omit both to auto-place. */
  x?: number;
  y?: number;
  size?: "sm" | "md" | "lg";
};

export type NetworkLink = { source: string; target: string };

export interface NetworkGraphProps extends React.HTMLAttributes<HTMLDivElement> {
  nodes: NetworkNode[];
  links: NetworkLink[];
  /** The node placed in the centre, drawn larger, with a soft pulse. */
  hubId?: string;
  /** `web` is a still, scattered map. `orbit` turns the rings and pauses while you hover. */
  layout?: "web" | "orbit";
  /** `tray` is a lit card; `bare` draws no surface so it sits on your own ground. */
  variant?: keyof typeof surfaces;
  /** Light travelling along the links. */
  flow?: boolean;
  /** `orbit` only: rotation speed multiplier. */
  orbitSpeed?: number;
}

/* -------------------------------------------------------------------------- */
/* Lookup tables                                                              */
/* -------------------------------------------------------------------------- */

const surfaces = {
  tray: "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
  bare: "",
};

const sizes = {
  sm: "size-6 text-[8px] sm:size-9 sm:text-[11px]",
  md: "size-8 text-[10px] sm:size-11 sm:text-xs",
  lg: "size-10 text-xs sm:size-14 sm:text-sm",
  hub: "size-12 text-sm sm:size-20 sm:text-lg",
};

const CURVE = "cubic-bezier(0.22,1,0.36,1)";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Width over height of the stage in the `web` layout; the `orbit` stage is square. */
const WEB_ASPECT = 1.4;

const keyframes = `
@keyframes ng-in { from { opacity: 0; scale: .5; filter: blur(6px); } }
@keyframes ng-draw { from { opacity: 0; } }
@keyframes ng-flow { to { stroke-dashoffset: -220; } }
@keyframes ng-float { 0%,100% { translate: 0 0; } 50% { translate: 0 -3px; } }
@keyframes ng-halo {
  0% { box-shadow: 0 0 0 0 color-mix(in oklab, var(--primary) 26%, transparent); }
  100% { box-shadow: 0 0 0 18px color-mix(in oklab, var(--primary) 0%, transparent); }
}
@media (prefers-reduced-motion: reduce) {
  [data-ng] *, [data-ng] { animation: none !important; }
}
`;

/* -------------------------------------------------------------------------- */
/* Helpers                                                                    */
/* -------------------------------------------------------------------------- */

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const initialsOf = (label: string) =>
  label
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

/** A stable hue per name, so a face keeps its colour everywhere. */
const hueOf = (label: string) => {
  let h = 0;
  for (let i = 0; i < label.length; i++) h = (h * 31 + label.charCodeAt(i)) % 360;
  return h;
};

/** Where a node sits: on ring `ring` at angle `base` (radians), or pinned by the caller. */
type Slot = { ring: number; base: number; r: number; dir: 1 | -1; omega: number; fixed?: [number, number] };

/**
 * The hub sits in the middle. Everyone else goes on one, two or three rings,
 * spread evenly from the top, with more people on the longer outer rings.
 */
function buildSlots(nodes: NetworkNode[], hubId: string | undefined, layout: "web" | "orbit") {
  const free = nodes.filter((n) => n.id !== hubId);
  const count = free.length <= 6 ? 1 : free.length <= 14 ? 2 : 3;
  const radii = ([[38], [27, 44], [22, 35, 47]] as const)[count - 1];
  const total = radii.reduce((a, b) => a + b, 0);
  const per = radii.map((r) => Math.round((free.length * r) / total));
  per[per.length - 1] += free.length - per.reduce((a, b) => a + b, 0);

  const slots = new Map<string, Slot>();
  const sizeFor = new Map<string, "sm" | "md">();
  let at = 0;
  per.forEach((n, ring) => {
    for (let i = 0; i < n; i++) {
      const node = free[at++];
      if (!node) return;
      const wobble = layout === "web" ? ((((at * 7919) % 97) / 97) * 2 - 1) : 0;
      slots.set(node.id, {
        ring,
        base: -Math.PI / 2 + (i / n) * Math.PI * 2 + (ring % 2 ? Math.PI / n : 0) + wobble * 0.12,
        r: radii[ring] * (1 + wobble * 0.07),
        dir: ring % 2 ? -1 : 1,
        omega: (Math.PI * 2) / (46 + ring * 14),
        fixed: node.x != null && node.y != null && layout === "web" ? [node.x, node.y] : undefined,
      });
      sizeFor.set(node.id, count === 3 && ring === 2 ? "sm" : "md");
    }
  });
  return { slots, sizeFor, radii };
}

const pointAt = (slot: Slot | undefined, t: number, aspect: number): [number, number] => {
  if (!slot) return [50, 50];
  if (slot.fixed) return slot.fixed;
  const a = slot.base + slot.dir * slot.omega * t;
  return [50 + (slot.r / aspect) * Math.cos(a), 50 + slot.r * Math.sin(a)];
};

/** A straight line to the hub, a gentle bend between everyone else. */
function pathFor(a: [number, number], b: [number, number], hub: boolean, bend: number) {
  if (hub) return `M${a[0]} ${a[1]}L${b[0]} ${b[1]}`;
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  return `M${a[0]} ${a[1]}Q${mx - dy * bend} ${my + dx * bend} ${b[0]} ${b[1]}`;
}

/* -------------------------------------------------------------------------- */
/* Avatar                                                                     */
/* -------------------------------------------------------------------------- */

function Face({ node, className }: { node: NetworkNode; className: string }) {
  const base = "relative grid aspect-square shrink-0 place-items-center overflow-hidden rounded-full font-medium";
  if (node.image)
    return <img src={node.image} alt="" draggable={false} loading="lazy" className={cn(base, "object-cover", className)} />;
  if (node.icon)
    return (
      <span className={cn(base, "bg-[#F7F7F6] text-foreground dark:bg-background/50 [&_svg]:size-1/2", className)}>
        {node.icon}
      </span>
    );
  return (
    <span className={cn(base, "text-white", className)} style={{ background: `oklch(0.62 0.15 ${hueOf(node.label)})` }}>
      {(node.fallback ?? initialsOf(node.label)).toUpperCase()}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/* Component                                                                  */
/* -------------------------------------------------------------------------- */

export const NetworkGraph = React.forwardRef<HTMLDivElement, NetworkGraphProps>(
  (
    { nodes, links, hubId, layout = "web", variant = "tray", flow = true, orbitSpeed = 1, className, ...props },
    ref,
  ) => {
    const uid = useId();
    const stageRef = useRef<HTMLDivElement>(null);
    const nodeEls = useRef(new Map<string, HTMLElement>());
    const edgeEls = useRef<(SVGGElement | null)[]>([]);
    const clock = useRef(0);
    const inside = useRef(false);
    const activeRef = useRef<string | null>(null);

    const inView = useInView(stageRef, { amount: 0.2, once: true });
    const onScreen = useInView(stageRef, { amount: 0 });
    const reduced = usePrefersReducedMotion();

    const [hovered, setHovered] = useState<string | null>(null);
    const [pinned, setPinned] = useState<string | null>(null);

    const orbit = layout === "orbit";
    const aspect = orbit ? 1 : WEB_ASPECT;
    const { slots, sizeFor, radii } = useMemo(() => buildSlots(nodes, hubId, layout), [nodes, hubId, layout]);
    const byId = useMemo(() => new Map(nodes.map((n) => [n.id, n])), [nodes]);
    const edges = useMemo(
      () => links.filter((l) => byId.has(l.source) && byId.has(l.target) && l.source !== l.target),
      [links, byId],
    );

    const neighbours = useMemo(() => {
      const map = new Map<string, Set<string>>();
      const add = (a: string, b: string) => (map.get(a) ?? map.set(a, new Set()).get(a)!).add(b);
      for (const { source, target } of edges) {
        add(source, target);
        add(target, source);
      }
      return map;
    }, [edges]);

    const active = hovered ?? pinned;
    activeRef.current = active;
    const near = active ? neighbours.get(active) : undefined;

    const pin = (id: string | null) => setPinned(id);

    useEffect(() => {
      if (!pinned) return;
      const onKey = (e: KeyboardEvent) => e.key === "Escape" && setPinned(null);
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }, [pinned]);

    /** Writes every node and link to its place at time `t`. Both layouts use it. */
    const apply = (t: number) => {
      const at = (id: string): [number, number] => (id === hubId ? [50, 50] : pointAt(slots.get(id), t, aspect));
      nodeEls.current.forEach((el, id) => {
        const [x, y] = at(id);
        el.style.left = `${x}%`;
        el.style.top = `${y}%`;
      });
      edges.forEach((e, i) => {
        const g = edgeEls.current[i];
        if (!g) return;
        const d = pathFor(at(e.source), at(e.target), e.source === hubId || e.target === hubId, i % 2 ? 0.14 : -0.14);
        for (const child of Array.from(g.children)) child.setAttribute("d", d);
      });
    };

    useIsoLayoutEffect(() => {
      apply(clock.current);
    }, [slots, edges, aspect, hubId, inView]);

    // The orbit: advance the clock each frame, easing the speed to a stop while the pointer is over the stage.
    const turning = orbit && !reduced && inView && onScreen;
    useEffect(() => {
      if (!turning) return;
      let raf = 0;
      let last = performance.now();
      let speed = inside.current || activeRef.current ? 0 : 1;
      const tick = (now: number) => {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        const target = inside.current || activeRef.current ? 0 : 1;
        speed += (target - speed) * (1 - Math.exp(-dt * 4));
        clock.current += dt * speed * orbitSpeed;
        apply(clock.current);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
      return () => cancelAnimationFrame(raf);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [turning, orbitSpeed, slots, edges, aspect]);

    const play = inView && !reduced;
    const order = new Map(nodes.map((n, i) => [n.id, n.id === hubId ? 0 : i + 1]));
    const drift = !orbit && play;

    return (
      <div
        ref={ref}
        data-ng=""
        className={cn("w-full p-3 sm:p-6", surfaces[variant], className)}
        {...props}
      >
        <style>{keyframes}</style>

        <div
          ref={stageRef}
          className={cn(
            "relative mx-auto w-full",
            orbit ? "aspect-square max-w-2xl" : "aspect-[4/3] max-w-4xl sm:aspect-[7/5]",
          )}
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") inside.current = true;
          }}
          onPointerLeave={() => {
            inside.current = false;
            setHovered(null);
          }}
        >
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-70 [background-image:radial-gradient(circle,color-mix(in_oklab,var(--foreground)_14%,transparent)_1px,transparent_1.2px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_75%)]"
          />

          {orbit && (
            <div aria-hidden className="pointer-events-none absolute inset-0">
              {radii.map((r) => (
                <span
                  key={r}
                  className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-foreground/[0.05]"
                  style={{ width: `${r * 2}%`, height: `${r * 2}%` }}
                />
              ))}
            </div>
          )}

          <svg
            aria-hidden
            className="pointer-events-none absolute inset-0 size-full overflow-visible"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {edges.map((e, i) => {
              const lit = !!active && (e.source === active || e.target === active);
              const dim = !!active && !lit;
              const d = pathFor(
                e.source === hubId ? [50, 50] : pointAt(slots.get(e.source), 0, aspect),
                e.target === hubId ? [50, 50] : pointAt(slots.get(e.target), 0, aspect),
                e.source === hubId || e.target === hubId,
                i % 2 ? 0.14 : -0.14,
              );
              const flowing = flow && !reduced && inView && (!orbit || lit);
              return (
                <g
                  key={`${e.source}-${e.target}-${i}`}
                  ref={(el) => {
                    edgeEls.current[i] = el;
                  }}
                  className={cn("transition-opacity duration-700", SOFT)}
                  style={{ opacity: orbit ? (lit ? 1 : 0) : dim ? 0.1 : 1 }}
                >
                  <path
                    d={d}
                    fill="none"
                    vectorEffect="non-scaling-stroke"
                    strokeLinecap="round"
                    className={cn("transition-[stroke,stroke-width] duration-700", lit ? "stroke-primary/45" : "stroke-foreground/15")}
                    strokeWidth={lit ? 1.75 : 1.25}
                    style={play ? { animation: `ng-draw 700ms ${CURVE} ${300 + i * 20}ms backwards` } : undefined}
                  />
                  {flowing && (
                    <path
                      d={d}
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                      strokeLinecap="round"
                      strokeWidth={2}
                      strokeDasharray="14 206"
                      className={cn("transition-[stroke] duration-700", lit ? "stroke-primary/80" : "stroke-primary/35")}
                      style={{ animation: `ng-flow ${lit ? 2.4 : 5.5 + (i % 5) * 0.6}s linear ${-(i * 0.9)}s infinite` }}
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {nodes.map((n) => {
            const isHub = n.id === hubId;
            const isNear = !!near?.has(n.id);
            const dim = !!active && n.id !== active && !isNear;
            const isActive = n.id === active;
            const size = isHub ? sizes.hub : sizes[n.size ?? sizeFor.get(n.id) ?? "md"];
            const k = order.get(n.id) ?? 1;
            return (
              <div
                key={n.id}
                ref={(el) => {
                  if (el) nodeEls.current.set(n.id, el);
                  else nodeEls.current.delete(n.id);
                }}
                className={cn(
                  "absolute left-1/2 top-1/2 w-max -translate-x-1/2 -translate-y-1/2 transition-[opacity,filter] duration-700",
                  SOFT,
                  isActive ? "z-30" : "z-10",
                  dim && "opacity-35 blur-[1.5px]",
                  !inView && "opacity-0",
                )}
                style={{
                  animation: play ? `ng-in 550ms ${CURVE} ${isHub ? 0 : 120 + Math.min(k, 30) * 45}ms backwards` : undefined,
                }}
              >
                <div
                  className="relative"
                  style={drift && !isHub ? { animation: `ng-float ${6 + (k % 4)}s ease-in-out ${-k * 0.7}s infinite` } : undefined}
                >
                  <button
                    type="button"
                    aria-pressed={pinned === n.id}
                    aria-label={n.role ? `${n.label}, ${n.role}` : n.label}
                    aria-describedby={isActive ? `${uid}-hint` : undefined}
                    onPointerEnter={(e) => e.pointerType !== "touch" && setHovered(n.id)}
                    onFocus={() => setHovered(n.id)}
                    onBlur={() => setHovered((h) => (h === n.id ? null : h))}
                    onClick={() => pin(pinned === n.id ? null : n.id)}
                    className={cn(
                      "relative block rounded-full outline-none transition-[scale,box-shadow] duration-500 active:scale-[0.98]",
                      SOFT,
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      "ring-2 ring-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
                      isActive && "scale-110 ring-primary/35 ring-offset-2 ring-offset-card",
                      isHub && "[animation:ng-halo_2.8s_ease-out_infinite]",
                    )}
                  >
                    <Face node={n} className={size} />
                  </button>

                  <span
                    id={isActive ? `${uid}-hint` : undefined}
                    className={cn(
                      "pointer-events-none absolute left-1/2 top-full mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-card px-2 py-0.5 text-[10px] font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[opacity,filter,translate] duration-500 sm:px-2.5 sm:py-1 sm:text-xs",
                      SOFT,
                      isActive || (isHub && !active) ? "translate-y-0 opacity-100 blur-0" : "translate-y-1 opacity-0 blur-[4px]",
                    )}
                  >
                    {n.label}
                    {n.role && <span className="hidden font-normal text-muted-foreground sm:inline"> · {n.role}</span>}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  },
);
NetworkGraph.displayName = "NetworkGraph";
