"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  BookOpenIcon as BookOpen,
  CalendarDaysIcon as CalendarDays,
  ChartNoAxesColumnIcon as ChartNoAxesColumn,
  CreditCardIcon as CreditCard,
  DatabaseIcon as Database,
  MailIcon as Mail,
  MicIcon as Mic,
  Share2Icon as Share2,
  WebhookIcon as Webhook,
} from "@/components/custom/ui/animated-icons";
import { GraphFace, GraphLink, GRAPH_KEYFRAMES, placeIn, TRAY, WELL, accentVars } from "@/components/custom/ui/graph-kit";
import { blurIn, usePrefersReducedMotion, useSwapBlur } from "@/lib/animate";
import { cn } from "@/lib/utils";

// --- Types ---
export interface FlowNode {
  id: string;
  name: string;
  icon: React.ElementType;
  /** A few words shown under the user while this node is active. */
  detail?: string;
}

export interface FlowUser {
  name: string;
  role: string;
  avatarUrl?: string;
}

export interface UserFlowGraphProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Accent of the lit connector and the active node: a theme token name, a named colour or a hex. */
  color?: string;
  user?: FlowUser;
  /** What flows in, listed on the left (or the top on a narrow column). */
  sources?: FlowNode[];
  /** What the user sends out to, listed on the right (or the bottom on a narrow column). */
  targets?: FlowNode[];
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

// --- Surfaces ---
const RAISED = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const SOFT_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const STACK_BELOW = 560;

// --- Data ---
const DEFAULT_USER: FlowUser = {
  name: "Alice Rahman",
  role: "Personal assistant",
  avatarUrl:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790150478/photo-1544005313-94ddf0286df2-1790150482273.jpg",
};

const DEFAULT_SOURCES: FlowNode[] = [
  { id: "slack", name: "Slack", icon: Share2, detail: "Team messages" },
  { id: "email", name: "Email", icon: Mail, detail: "Inbox and threads" },
  { id: "calendar", name: "Calendar", icon: CalendarDays, detail: "Meetings and invites" },
  { id: "voice", name: "Voice", icon: Mic, detail: "Voice notes" },
  { id: "events", name: "Webhooks", icon: Webhook, detail: "Product events" },
];

const DEFAULT_TARGETS: FlowNode[] = [
  { id: "notion", name: "Notion", icon: BookOpen, detail: "Meeting notes and docs" },
  { id: "drive", name: "Drive", icon: Database, detail: "Files and exports" },
  { id: "sheets", name: "Sheets", icon: ChartNoAxesColumn, detail: "Weekly reports" },
  { id: "stripe", name: "Stripe", icon: CreditCard, detail: "Invoices and refunds" },
];

type Side = "source" | "target";
interface Route {
  id: string;
  side: Side;
  d: string;
}

// --- Private parts ---
function FlowChip({
  node,
  active,
  stacked,
  chipRef,
  onActivate,
}: {
  node: FlowNode;
  active: boolean;
  stacked: boolean;
  chipRef: (el: HTMLButtonElement | null) => void;
  onActivate: () => void;
}) {
  return (
    <button
      ref={chipRef}
      type="button"
      data-intro
      aria-pressed={active}
      aria-label={node.name}
      onPointerEnter={(e) => e.pointerType === "mouse" && onActivate()}
      onClick={onActivate}
      onFocus={onActivate}
      className={cn(
        "group flex items-center rounded-full bg-card dark:bg-background/50 text-sm font-medium outline-none transition-[transform,box-shadow] duration-500",
        SOFT_EASE,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]",
        stacked ? "p-1.5" : "gap-2.5 py-1.5 pl-1.5 pr-4",
        active ? cn("-translate-y-0.5", RAISED) : SURFACE,
      )}
    >
      <span
        className={cn(
          "flex size-8 shrink-0 items-center justify-center rounded-full transition-colors duration-500",
          stacked && "size-9",
          active ? "bg-[var(--graph-accent)] text-[var(--graph-on-accent)]" : cn(WELL, "text-muted-foreground group-hover:text-foreground"),
        )}
      >
        <node.icon className="size-4" />
      </span>
      {!stacked && <span className="max-w-[9rem] truncate text-foreground">{node.name}</span>}
    </button>
  );
}

export function UserFlowGraph({
  color = "primary",
  user = DEFAULT_USER,
  sources = DEFAULT_SOURCES,
  targets = DEFAULT_TARGETS,
  autoPlay = true,
  autoPlayInterval = 2400,
  className,
  style,
  ...props
}: UserFlowGraphProps) {
  const all = [
    ...sources.map((node) => ({ node, side: "source" as Side })),
    ...targets.map((node) => ({ node, side: "target" as Side })),
  ];
  const keyOf = (side: Side, id: string) => `${side}:${id}`;

  const [activeKey, setActiveKey] = useState<string | null>(all[0] ? keyOf(all[0].side, all[0].node.id) : null);
  const [engaged, setEngaged] = useState(false);
  const [stacked, setStacked] = useState(false);
  const [routes, setRoutes] = useState<Route[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const rootRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLSpanElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const chips = useRef<Record<string, HTMLButtonElement | null>>({});
  const reduced = usePrefersReducedMotion();

  const activeEntry = all.find((entry) => keyOf(entry.side, entry.node.id) === activeKey);

  // Read where every chip and the hub are, and draw a curve between each chip and the hub.
  const measure = useCallback(() => {
    const area = areaRef.current;
    const hub = hubRef.current;
    if (!area || !hub) return;
    const vertical = area.offsetWidth < STACK_BELOW;
    const h = placeIn(hub, area);
    const hx = h.x + h.w / 2;
    const hy = h.y + h.h / 2;
    const next: Route[] = [];

    for (const { node, side } of all) {
      const el = chips.current[keyOf(side, node.id)];
      if (!el) continue;
      const r = placeIn(el, area);
      let nx: number;
      let ny: number;
      if (vertical) {
        nx = r.x + r.w / 2;
        ny = side === "source" ? r.y + r.h : r.y;
      } else {
        nx = side === "source" ? r.x + r.w : r.x;
        ny = r.y + r.h / 2;
      }
      const [x1, y1, x2, y2] = side === "source" ? [nx, ny, hx, hy] : [hx, hy, nx, ny];
      const d = vertical
        ? `M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`
        : `M ${x1} ${y1} C ${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}`;
      next.push({ id: keyOf(side, node.id), side, d });
    }
    setStacked(vertical);
    setSize({ w: area.offsetWidth, h: area.offsetHeight });
    setRoutes(next);
    // `all` is rebuilt every render from the two lists
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sources, targets]);

  useLayoutEffect(() => {
    measure();
    const area = areaRef.current;
    if (!area) return;
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    return () => observer.disconnect();
  }, [measure, stacked]);

  // First load: the sources top to bottom, the user, then the targets.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-intro]")), 45);
  }, [stacked]);

  // Walk the light through every node, unless someone is pointing at one.
  useEffect(() => {
    if (!autoPlay || reduced || engaged || all.length <= 1) return;
    const timer = setInterval(() => {
      setActiveKey((prev) => {
        const current = all.findIndex((entry) => keyOf(entry.side, entry.node.id) === prev);
        const next = all[(current + 1) % all.length];
        return keyOf(next.side, next.node.id);
      });
    }, autoPlayInterval);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoPlay, autoPlayInterval, reduced, engaged, sources, targets]);

  useSwapBlur(captionRef, activeKey);

  const renderChips = (list: FlowNode[], side: Side) =>
    list.map((node) => {
      const key = keyOf(side, node.id);
      return (
        <FlowChip
          key={key}
          node={node}
          stacked={stacked}
          active={activeKey === key}
          chipRef={(el) => {
            chips.current[key] = el;
          }}
          onActivate={() => setActiveKey(key)}
        />
      );
    });

  return (
    <div ref={rootRef} style={{ ...accentVars(color), ...style }} className={cn("w-full", className)} {...props}>
      <style>{GRAPH_KEYFRAMES}</style>

      <div className={cn("w-full overflow-hidden p-5 sm:p-8", TRAY)}>
        <div
          ref={areaRef}
          onPointerEnter={(e) => e.pointerType === "mouse" && setEngaged(true)}
          onPointerLeave={() => setEngaged(false)}
          className={cn(
            "relative mx-auto w-full max-w-3xl",
            stacked ? "flex flex-col items-center gap-14" : "grid grid-cols-[1fr_auto_1fr] items-center gap-x-14",
          )}
        >
          <svg
            aria-hidden
            width={size.w}
            height={size.h}
            viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
            className={cn(
              "pointer-events-none absolute left-0 top-0 overflow-visible transition-opacity duration-700",
              routes.length ? "opacity-100" : "opacity-0",
            )}
          >
            {routes.map((route, i) => (
              <GraphLink
                key={route.id}
                d={route.d}
                lit={activeKey === route.id}
                delay={(i % 5) * 0.6}
              />
            ))}
          </svg>

          <div className={cn("relative z-10 flex gap-3", stacked ? "flex-row flex-wrap justify-center" : "flex-col items-end")}>
            {renderChips(sources, "source")}
          </div>

          <div className="relative z-10 flex flex-col items-center text-center">
            <span className="graph-halo pointer-events-none absolute top-0 size-20 rounded-full" />
            <span className="graph-halo pointer-events-none absolute top-0 size-20 rounded-full" style={{ animationDelay: "1.6s" }} />
            <span ref={hubRef} data-intro className={cn("relative rounded-full ring-4 ring-card", RAISED)}>
              <GraphFace name={user.name} src={user.avatarUrl} size="size-20" status="online" />
            </span>
            <div data-intro className="mt-3">
              <p className="whitespace-nowrap text-sm font-medium text-foreground">{user.name}</p>
              <p className="whitespace-nowrap text-xs text-muted-foreground">{user.role}</p>
            </div>
            <div ref={captionRef} aria-live="polite" className="mt-3 h-6">
              {activeEntry && (
                <span
                  data-swap
                  className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1 text-xs", WELL)}
                >
                  <span className="font-medium text-foreground">{activeEntry.node.name}</span>
                  {activeEntry.node.detail && <span className="text-muted-foreground">{activeEntry.node.detail}</span>}
                </span>
              )}
            </div>
          </div>

          <div className={cn("relative z-10 flex gap-3", stacked ? "flex-row flex-wrap justify-center" : "flex-col items-start")}>
            {renderChips(targets, "target")}
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserFlowGraph;
