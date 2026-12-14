"use client";

import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useId,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import {
  blurIn,
  prefersReducedMotion,
  useHoverPill,
  usePrefersReducedMotion,
  useSwapBlur,
} from "@/lib/animate";
import {
  CpuIcon,
  CreditCardIcon,
  DatabaseIcon,
  GlobeIcon,
  LayersIcon,
  ServerIcon,
  SmartphoneIcon,
  ZapIcon,
  type IconComponent,
} from "@/components/custom/ui/animated-icons";

export type ServiceStatus = "healthy" | "degraded" | "down";

export interface TopologyMetric {
  /** Key used in each node's `values`. */
  id: string;
  /** Tab label. */
  label: string;
}

export interface TopologyNode {
  id: string;
  name: string;
  /** Shown under the hub's name while this service's route is lit. */
  detail?: string;
  /** An animated icon from `ui-animated-icons`, or any icon component. */
  icon?: IconComponent;
  /** `"in"` services send traffic to the hub, `"out"` services receive it. */
  side: "in" | "out";
  status?: ServiceStatus;
  /** The figure shown for each metric tab, keyed by `TopologyMetric.id`. */
  values: Record<string, string>;
}

export interface TopologyHub {
  name: string;
  detail?: string;
  icon?: IconComponent;
}

export interface InfrastructureTopologyProps {
  title?: string;
  description?: string;
  /** The central service every route passes through. */
  hub?: TopologyHub;
  nodes?: TopologyNode[];
  /** The tabs that switch which figure each service shows. */
  metrics?: TopologyMetric[];
  /** Metric tab selected on first render. Defaults to the first metric. */
  defaultMetric?: string;
  /** Travelling packets and the hub glow. Entrance and tab motion are unaffected. */
  animated?: boolean;
  /** Hover, focus or click a service to light its route. */
  interactive?: boolean;
  className?: string;
}

const DEFAULT_METRICS: TopologyMetric[] = [
  { id: "traffic", label: "Traffic" },
  { id: "latency", label: "Latency" },
  { id: "errors", label: "Errors" },
];

const DEFAULT_HUB: TopologyHub = { name: "API Gateway", detail: "eu-west-1 · 6 routes", icon: ServerIcon };

const DEFAULT_NODES: TopologyNode[] = [
  {
    id: "web",
    name: "Web app",
    detail: "app.acme.com",
    icon: GlobeIcon,
    side: "in",
    values: { traffic: "2.4k rps", latency: "42 ms", errors: "0.02%" },
  },
  {
    id: "mobile",
    name: "Mobile",
    detail: "iOS and Android",
    icon: SmartphoneIcon,
    side: "in",
    values: { traffic: "1.1k rps", latency: "58 ms", errors: "0.05%" },
  },
  {
    id: "webhooks",
    name: "Webhooks",
    detail: "Stripe, GitHub",
    icon: ZapIcon,
    side: "in",
    status: "degraded",
    values: { traffic: "320 rps", latency: "910 ms", errors: "1.8%" },
  },
  {
    id: "postgres",
    name: "Postgres",
    detail: "Primary, v16",
    icon: DatabaseIcon,
    side: "out",
    values: { traffic: "3.1k qps", latency: "6 ms", errors: "0%" },
  },
  {
    id: "cache",
    name: "Cache",
    detail: "Redis, 3 nodes",
    icon: LayersIcon,
    side: "out",
    values: { traffic: "5.6k ops", latency: "1 ms", errors: "0%" },
  },
  {
    id: "billing",
    name: "Billing",
    detail: "Stripe v3",
    icon: CreditCardIcon,
    side: "out",
    values: { traffic: "84 rps", latency: "130 ms", errors: "0.1%" },
  },
];

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SOFT_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring focus-visible:outline-solid";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
// Blur entrances run 70% faster than the base recipe (DESIGN.md).
const SPEED = 1.7;

const DOT: Record<ServiceStatus, string> = {
  healthy: "bg-emerald-500",
  degraded: "bg-amber-500",
  down: "bg-destructive",
};
const TONE: Record<ServiceStatus, string> = {
  healthy: "text-primary",
  degraded: "text-amber-500",
  down: "text-destructive",
};
const STATUS_WORD: Record<ServiceStatus, string> = {
  healthy: "healthy",
  degraded: "degraded",
  down: "down",
};

type Beam = {
  id: string;
  /** Path from where traffic starts to where it ends. */
  d: string;
  /** The end of the beam that sits on the service. */
  dot: { x: number; y: number };
};

type Geometry = { w: number; h: number; beams: Beam[] };

/** Position of `el` inside `root`, from layout offsets, so running transforms don't skew it. */
function boxIn(el: HTMLElement, root: HTMLElement) {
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

const r1 = (n: number) => Math.round(n * 10) / 10;

function MetricSwitch({
  value,
  options,
  onChange,
}: {
  value: string;
  options: TopologyMetric[];
  onChange: (id: string) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { containerProps, pillRef: hoverPillRef } = useHoverPill<HTMLDivElement>();
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((prev) => (prev && prev.left === next.left && prev.width === next.width ? prev : next));
    };
    measure();
    window.addEventListener("resize", measure);
    const track = trackRef.current;
    const observer = track && typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    if (track) observer?.observe(track);
    return () => {
      window.removeEventListener("resize", measure);
      observer?.disconnect();
    };
  }, [value, options]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = options[(index + (e.key === "ArrowRight" ? 1 : options.length - 1)) % options.length];
    onChange(next.id);
    optionRefs.current[next.id]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role="tablist"
      aria-label="Metric"
      className={cn(
        "relative inline-flex max-w-full rounded-full p-1 text-xs font-medium sm:text-sm",
        "[overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
      )}
    >
      <span
        ref={hoverPillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
            "transition-[left,width] duration-700 motion-reduce:transition-none",
            SOFT,
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {options.map((option, index) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            ref={(el) => {
              optionRefs.current[option.id] = el;
            }}
            type="button"
            role="tab"
            data-pill
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(option.id)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "relative z-10 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 transition-colors duration-500 sm:px-4",
              SOFT,
              FOCUS,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function InfrastructureTopology({
  title = "Service map",
  description = "Live traffic between your services and the gateway.",
  hub = DEFAULT_HUB,
  nodes = DEFAULT_NODES,
  metrics = DEFAULT_METRICS,
  defaultMetric,
  animated = true,
  interactive = true,
  className,
}: InfrastructureTopologyProps) {
  const uid = useId().replace(/:/g, "");
  const reduced = usePrefersReducedMotion();
  const rootRef = useRef<HTMLElement>(null);
  const diagramRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const nodeEls = useRef<Record<string, HTMLElement | null>>({});
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

  const [metric, setMetric] = useState(defaultMetric ?? metrics[0]?.id ?? "");
  const [hover, setHover] = useState<string | null>(null);
  const [pinned, setPinned] = useState<string | null>(null);
  const [geo, setGeo] = useState<Geometry | null>(null);
  const [stage, setStage] = useState<"idle" | "play">("idle");

  const activeId = interactive ? (hover ?? pinned) : null;
  const active = nodes.find((n) => n.id === activeId) ?? null;
  const metricLabel = metrics.find((m) => m.id === metric)?.label ?? "";
  const moving = animated && !reduced;

  const sources = nodes.filter((n) => n.side === "in");
  const targets = nodes.filter((n) => n.side === "out");
  const HubIcon = hub.icon ?? CpuIcon;

  const down = nodes.filter((n) => n.status === "down").length;
  const degraded = nodes.filter((n) => n.status === "degraded").length;
  const overall: ServiceStatus = down ? "down" : degraded ? "degraded" : "healthy";
  const summary = down
    ? `${down} ${down === 1 ? "service" : "services"} down`
    : degraded
      ? `${degraded} ${degraded === 1 ? "service" : "services"} degraded`
      : "All systems operational";

  // Measure every service and the hub, then lay one curve between each pair.
  useLayoutEffect(() => {
    const root = diagramRef.current;
    if (!root) return;
    const measure = () => {
      const hubEl = hubRef.current;
      if (!hubEl) return;
      const hb = boxIn(hubEl, root);
      const hx = hb.x + hb.w / 2;
      const hy = hb.y + hb.h / 2;
      const beams: Beam[] = [];
      for (const node of nodes) {
        const el = nodeEls.current[node.id];
        if (!el) continue;
        const b = boxIn(el, root);
        const incoming = node.side === "in";
        const sideways = incoming ? b.x + b.w <= hb.x : b.x >= hb.x + hb.w;
        let px: number;
        let py: number;
        if (sideways) {
          px = incoming ? b.x + b.w : b.x;
          py = b.y + b.h / 2;
        } else {
          px = b.x + b.w / 2;
          py = incoming ? b.y + b.h : b.y;
        }
        const [sx, sy, ex, ey] = incoming ? [px, py, hx, hy] : [hx, hy, px, py];
        const d = sideways
          ? `M${r1(sx)} ${r1(sy)}C${r1((sx + ex) / 2)} ${r1(sy)} ${r1((sx + ex) / 2)} ${r1(ey)} ${r1(ex)} ${r1(ey)}`
          : `M${r1(sx)} ${r1(sy)}C${r1(sx)} ${r1((sy + ey) / 2)} ${r1(ex)} ${r1((sy + ey) / 2)} ${r1(ex)} ${r1(ey)}`;
        beams.push({ id: node.id, d, dot: { x: r1(px), y: r1(py) } });
      }
      const next = { w: root.offsetWidth, h: root.offsetHeight, beams };
      setGeo((prev) => (prev && JSON.stringify(prev) === JSON.stringify(next) ? prev : next));
    };
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, [nodes]);

  // Nothing moves until the card is on screen.
  useEffect(() => {
    if (stage === "play") return;
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined" || prefersReducedMotion()) {
      setStage("play");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        // Batched entries are oldest first; the last says where the element is now.
        const entry = entries[entries.length - 1];
        if (!entry.isIntersecting) return;
        setStage("play");
        io.disconnect();
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [stage]);

  // One story, told once: the header settles, the sources arrive and their wires
  // draw into the hub, the hub lands and lights up, its wires draw out, the
  // destinations arrive, and the packets start to travel. Each row plays left to
  // right, and nothing sits at rest while its neighbours move.
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (stage !== "play" || !root || prefersReducedMotion()) return;
    const stacked = !window.matchMedia("(min-width: 640px)").matches;
    const animations: Animation[] = [];
    const play = (el: Element | null, frames: Keyframe[], delay: number, duration: number, easing = SOFT_EASE) => {
      if (!el || typeof el.animate !== "function") return;
      animations.push(el.animate(frames, { delay, duration, easing, fill: "backwards" }));
    };
    const rise = (x: number, y: number): Keyframe[] => [
      { opacity: 0, transform: `translate(${x}px, ${y}px)`, filter: "blur(10px)" },
      { opacity: 1, transform: "translate(0, 0)", filter: "blur(0px)" },
    ];
    const all = (selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));

    all("[data-enter]").forEach((el, i) => play(el, rise(0, 14), i * 55, 500));

    const arrive = (side: "in" | "out", start: number) => {
      const away = side === "in" ? -1 : 1;
      all(`[data-side="${side}"]`).forEach((row, r) => {
        Array.from(row.querySelectorAll<HTMLElement>("[data-cell]")).forEach((cell, c) =>
          play(cell, rise(stacked ? 0 : 22 * away, stacked ? 14 * away : 0), start + r * 90 + c * 55, 550),
        );
      });
    };
    const wires = (side: "in" | "out", start: number) => {
      all(`[data-beam="${side}"]`).forEach((path, i) => {
        const delay = start + i * 80;
        play(path, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], delay, 900);
        const id = path.dataset.id;
        all(`[data-dot="${id}"]`).forEach((dot) => play(dot, [{ opacity: 0 }, { opacity: 1 }], delay, 500));
        all(`[data-packets="${id}"]`).forEach((g) => play(g, [{ opacity: 0 }, { opacity: 1 }], delay + 900, 600, "ease-out"));
      });
    };

    arrive("in", 260);
    wires("in", 700);
    all("[data-hub]").forEach((el) => play(el, [
      { opacity: 0, transform: "scale(0.9)", filter: "blur(10px)" },
      { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
    ], 1100, 700));
    all("[data-cap]").forEach((el) => play(el, rise(0, 14), 1300, 500));
    all("[data-ring]").forEach((el) => {
      el.animate(
        [{ opacity: 0.45, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.9)" }],
        { delay: 1250, duration: 1300, easing: SOFT_EASE, fill: "backwards" },
      );
    });
    wires("out", 1350);
    arrive("out", 1500);

    return () => animations.forEach((a) => a.cancel());
  }, [stage]);

  useSwapBlur(diagramRef, metric, 0, SPEED);

  const lastActive = useRef(activeId);
  useEffect(() => {
    if (lastActive.current === activeId) return;
    lastActive.current = activeId;
    if (captionRef.current) blurIn([captionRef.current], 0, 0, SPEED);
  }, [activeId]);

  const renderNode = (node: TopologyNode, order: number) => {
    const status = node.status ?? "healthy";
    const Icon = node.icon ?? ServerIcon;
    const dimmed = activeId !== null && activeId !== node.id;
    const value = node.values[metric] ?? "–";
    const inner = (
      <>
        <span
          data-cell
          className="relative grid size-9 shrink-0 place-items-center rounded-xl bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_16px_-10px_rgba(0,0,0,0.18)] sm:size-12"
        >
          <Icon className="size-4 sm:size-5" />
          <span
            aria-hidden
            className={cn("absolute -right-0.5 -top-0.5 size-2.5 rounded-full ring-2 ring-card", DOT[status])}
          />
        </span>
        <span data-cell className="min-w-0 sm:flex-1">
          <span className="block truncate text-xs font-medium text-foreground sm:text-base">{node.name}</span>
          <span
            data-swap
            className="block truncate text-[0.6875rem] tabular-nums text-muted-foreground sm:text-sm"
          >
            {value}
          </span>
        </span>
      </>
    );
    const shared = cn(
      "relative flex w-full flex-col items-center gap-1.5 rounded-2xl px-1 py-2 text-center",
      "sm:flex-row sm:gap-4 sm:px-3 sm:py-3 sm:text-left",
      "transition-opacity duration-500",
      SOFT,
      dimmed && "opacity-60",
    );
    return (
      <li key={node.id} data-side={node.side} data-order={order} className="min-w-0">
        {interactive ? (
          <button
            ref={(el) => {
              nodeEls.current[node.id] = el;
            }}
            type="button"
            data-pill
            aria-pressed={pinned === node.id}
            aria-label={`${node.name}${node.detail ? `, ${node.detail}` : ""}, ${STATUS_WORD[status]}, ${metricLabel} ${value}`}
            onPointerEnter={(e) => e.pointerType !== "touch" && setHover(node.id)}
            onPointerLeave={() => setHover(null)}
            onFocus={() => setHover(node.id)}
            onBlur={() => setHover(null)}
            onClick={() => setPinned((p) => (p === node.id ? null : node.id))}
            className={cn(shared, "cursor-pointer", FOCUS)}
          >
            {inner}
          </button>
        ) : (
          <div
            ref={(el) => {
              nodeEls.current[node.id] = el;
            }}
            className={shared}
          >
            {inner}
          </div>
        )}
      </li>
    );
  };

  const list = (items: TopologyNode[], label: string) => (
    <ul
      aria-label={label}
      className="grid grid-cols-[repeat(auto-fit,minmax(5.25rem,1fr))] gap-1 sm:grid-cols-1 sm:gap-3"
    >
      {items.map((n, i) => renderNode(n, i))}
    </ul>
  );

  const idsOrder = useMemo(() => nodes.map((n) => n.id), [nodes]);

  return (
    <section
      ref={rootRef}
      aria-label={title}
      data-stage={stage}
      className={cn(
        "[&[data-stage=idle]_:is([data-enter],[data-cell],[data-hub],[data-cap])]:opacity-0",
        "w-full rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:p-8",
        "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        className,
      )}
    >
      <header className="flex flex-wrap items-start justify-between gap-x-4 gap-y-3">
        <div data-enter className="min-w-0 flex-1 basis-52">
          <h3 className="text-base font-medium text-foreground sm:text-xl">{title}</h3>
          <p className="mt-0.5 text-xs text-muted-foreground sm:text-sm">{description}</p>
        </div>
        <div
          data-enter
          role="status"
          className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-foreground", WELL)}
        >
          <span className="relative flex size-2">
            {overall === "healthy" && moving && (
              <span
                aria-hidden
                className={cn("absolute inset-0 animate-ping rounded-full opacity-60 motion-reduce:animate-none", DOT[overall])}
              />
            )}
            <span aria-hidden className={cn("relative size-2 rounded-full", DOT[overall])} />
          </span>
          {summary}
        </div>
      </header>

      {metrics.length > 0 && (
        <div data-enter className="mt-4 flex max-w-full">
          <MetricSwitch value={metric} options={metrics} onChange={setMetric} />
        </div>
      )}

      <div
        {...(interactive ? containerProps : {})}
        ref={diagramRef}
        className={cn("relative mt-5 rounded-[1.5rem] p-3 sm:px-8 sm:py-12 lg:px-12 lg:py-16", WELL)}
      >
        {interactive && (
          <span
            ref={pillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
          />
        )}

        {geo && stage === "play" && (
          <svg
            aria-hidden
            width={geo.w}
            height={geo.h}
            viewBox={`0 0 ${geo.w} ${geo.h}`}
            className="pointer-events-none absolute left-0 top-0 overflow-visible"
          >
            <defs>
              <filter id={`${uid}-soft`} x="-200%" y="-200%" width="500%" height="500%">
                <feGaussianBlur stdDeviation="1.2" />
              </filter>
              <filter id={`${uid}-halo`} x="-400%" y="-400%" width="900%" height="900%">
                <feGaussianBlur stdDeviation="4" />
              </filter>
            </defs>
            {geo.beams.map((beam, i) => {
              const node = nodes.find((n) => n.id === beam.id);
              if (!node) return null;
              const status = node.status ?? "healthy";
              const lit = activeId === beam.id;
              const faded = activeId !== null && !lit;
              const base = status === "degraded" ? 5.4 : 3.4;
              const dur = (lit ? base * 0.55 : base).toFixed(2);
              const offset = (idsOrder.indexOf(beam.id) * 0.7) % base;
              return (
                <g
                  key={beam.id}
                  className={cn(TONE[status], "transition-opacity duration-500", faded ? "opacity-30" : "opacity-100")}
                >
                  <mask id={`${uid}-m${i}`} maskUnits="userSpaceOnUse" x={0} y={0} width={geo.w} height={geo.h}>
                    <path
                      data-beam={node.side}
                      data-id={beam.id}
                      d={beam.d}
                      pathLength={1}
                      fill="none"
                      stroke="white"
                      strokeWidth={8}
                      strokeDasharray={1}
                    />
                  </mask>
                  <g mask={`url(#${uid}-m${i})`}>
                    <path
                      d={beam.d}
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeDasharray={status === "down" ? "2 9" : "1 7"}
                      strokeWidth={1.75}
                      className="[stroke-opacity:0.35]"
                    />
                    <path
                      d={beam.d}
                      fill="none"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeWidth={2}
                      className={cn(
                        "transition-opacity duration-500",
                        SOFT,
                        lit && status !== "down" ? "opacity-70" : "opacity-0",
                      )}
                    />
                  </g>
                  <circle data-dot={beam.id} cx={beam.dot.x} cy={beam.dot.y} r={3.5} className="fill-card" stroke="currentColor" strokeWidth={1.5} strokeOpacity={0.55} />
                  {moving && status !== "down" && (
                    <g data-packets={beam.id}>
                      {[0, 1].map((k) => {
                        const begin = `${-(offset + (k * base) / 2).toFixed(2)}s`;
                        return (
                          <g key={k} fill="currentColor">
                            <circle r={7} opacity={0.3} filter={`url(#${uid}-halo)`}>
                              <animateMotion dur={`${dur}s`} begin={begin} repeatCount="indefinite" path={beam.d} calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.45 0 0.55 1" />
                              <animate attributeName="opacity" values="0;0.3;0.3;0" keyTimes="0;0.15;0.85;1" dur={`${dur}s`} begin={begin} repeatCount="indefinite" />
                            </circle>
                            <circle r={2.4} filter={`url(#${uid}-soft)`}>
                              <animateMotion dur={`${dur}s`} begin={begin} repeatCount="indefinite" path={beam.d} calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines="0.45 0 0.55 1" />
                              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.85;1" dur={`${dur}s`} begin={begin} repeatCount="indefinite" />
                            </circle>
                          </g>
                        );
                      })}
                    </g>
                  )}
                </g>
              );
            })}
          </svg>
        )}

        <div className="relative z-10 grid grid-cols-1 items-center gap-y-12 sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-x-10 md:gap-x-16 lg:gap-x-28">
          {list(sources, "Sources")}

          <div className="flex flex-col items-center gap-2 text-center sm:w-40">
            <div ref={hubRef} data-hub className="relative">
              <span
                aria-hidden
                data-ring
                className="pointer-events-none absolute inset-0 rounded-[1.5rem] bg-primary/30 opacity-0 blur-md"
              />
              {moving && (
                <span
                  aria-hidden
                  className="absolute inset-0 animate-ping rounded-[1.5rem] bg-primary/25 blur-sm [animation-duration:3.2s] motion-reduce:animate-none"
                />
              )}
              <div className="relative grid size-16 place-items-center rounded-[1.5rem] bg-primary text-primary-foreground shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] sm:size-24 lg:size-28">
                <HubIcon className="size-7 sm:size-9 lg:size-10" />
              </div>
            </div>
            <div ref={captionRef} data-cap className="max-w-48 min-w-0">
              <p className="truncate text-sm font-medium text-foreground sm:text-base">{hub.name}</p>
              <p className="truncate text-xs text-muted-foreground sm:text-sm">
                {active ? [active.name, active.detail].filter(Boolean).join(" · ") : hub.detail}
              </p>
            </div>
          </div>

          {list(targets, "Destinations")}
        </div>
      </div>
    </section>
  );
}

export default InfrastructureTopology;
