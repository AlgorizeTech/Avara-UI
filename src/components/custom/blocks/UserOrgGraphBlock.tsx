"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ChevronDownIcon as ChevronDown,
} from "@/components/custom/ui/animated-icons";
import { GraphFace, GraphLink, GRAPH_KEYFRAMES, placeIn, TRAY, WELL, accentVars, type GraphStatus } from "@/components/custom/ui/graph-kit";
import { blurIn } from "@/lib/animate";
import { cn } from "@/lib/utils";

// --- Types ---
export interface OrgPerson {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  status?: GraphStatus;
  /** A short tag at the right of the card, for example a team name or "3 open roles". */
  badge?: string;
  children?: OrgPerson[];
}

export interface UserOrgGraphProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Accent of the selected person and the reporting line to them. */
  color?: string;
  /** The person at the top. Everyone under them is nested in `children`. */
  root?: OrgPerson;
  defaultSelectedId?: string;
  /** Ids of people whose team starts folded away. */
  defaultCollapsedIds?: string[];
  onSelect?: (person: OrgPerson) => void;
}

// --- Surfaces ---
const RAISED = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const SOFT_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// --- Data ---
const DEFAULT_ROOT: OrgPerson = {
  id: "alice",
  name: "Alice Rahman",
  role: "Head of Product",
  avatarUrl:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790150478/photo-1544005313-94ddf0286df2-1790150482273.jpg",
  status: "online",
  children: [
    {
      id: "marcus",
      name: "Marcus Cole",
      role: "Design Lead",
      avatarUrl:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg",
      status: "online",
      badge: "Design",
      children: [
        {
          id: "sofia",
          name: "Sofia Marin",
          role: "Product Designer",
          avatarUrl:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
          status: "idle",
        },
        { id: "theo", name: "Theo Park", role: "Brand Designer", status: "online" },
      ],
    },
    {
      id: "priya",
      name: "Priya Nair",
      role: "Engineering Lead",
      avatarUrl:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg",
      status: "online",
      badge: "Platform",
      children: [
        {
          id: "daniel",
          name: "Daniel Reyes",
          role: "Staff Engineer",
          avatarUrl:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg",
          status: "online",
        },
      ],
    },
    {
      id: "nora",
      name: "Nora Haddad",
      role: "Research Lead",
      avatarUrl:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790158814/photo-1573496359142-b8d87734a5a2-1790158812214.jpg",
      status: "offline",
      badge: "Research",
      children: [{ id: "ken", name: "Ken Ito", role: "UX Researcher", status: "idle" }],
    },
  ],
};

// --- Helpers ---
/** The ids from the root down to `id`, or an empty list when it is not in the tree. */
function chainTo(node: OrgPerson, id: string): string[] {
  if (node.id === id) return [node.id];
  for (const child of node.children ?? []) {
    const rest = chainTo(child, id);
    if (rest.length) return [node.id, ...rest];
  }
  return [];
}

const CARD_WIDTH = 176; // w-44
const SIBLING_GAP = 12; // gap-3

/** How wide the tree is when each team sits in a row under its manager. */
function naturalWidth(node: OrgPerson, collapsed: Set<string>): number {
  const kids = collapsed.has(node.id) ? [] : (node.children ?? []);
  if (!kids.length) return CARD_WIDTH;
  const row = kids.reduce((sum, kid) => sum + naturalWidth(kid, collapsed), 0) + SIBLING_GAP * (kids.length - 1);
  return Math.max(CARD_WIDTH, row);
}

function countAll(node: OrgPerson): number {
  return (node.children ?? []).reduce((sum, child) => sum + 1 + countAll(child), 0);
}

// --- Private parts ---
interface BranchProps {
  node: OrgPerson;
  depth: number;
  order: number;
  selectedId: string | null;
  collapsed: Set<string>;
  stacked: boolean;
  onSelect: (person: OrgPerson) => void;
  onToggle: (id: string) => void;
  cardRef: (id: string, el: HTMLDivElement | null) => void;
}

function Branch({ node, depth, order, selectedId, collapsed, stacked, onSelect, onToggle, cardRef }: BranchProps) {
  const holder = useRef<HTMLDivElement | null>(null);
  const kids = node.children ?? [];
  const open = !collapsed.has(node.id);
  const selected = selectedId === node.id;

  // Each card blurs in on mount: the top level first, then each level below, left to right.
  useEffect(() => {
    if (holder.current) blurIn([holder.current], 0, depth * 110 + order * 55);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className={cn("flex flex-col", stacked ? "w-full items-stretch" : "items-center")}>
      <div
        ref={(el) => {
          holder.current = el;
          cardRef(node.id, el);
        }}
        className={cn("relative", stacked ? "w-full" : "w-44")}
      >
        <button
          type="button"
          aria-pressed={selected}
          onClick={() => onSelect(node)}
          className={cn(
            "flex w-full items-center gap-2.5 rounded-[1.25rem] bg-card dark:bg-background/50 p-2.5 text-left outline-none transition-[transform,box-shadow] duration-500",
            SOFT_EASE,
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]",
            selected
              ? cn("-translate-y-0.5", RAISED)
              : cn("hover:-translate-y-0.5", SURFACE),
          )}
        >
          <GraphFace name={node.name} src={node.avatarUrl} size="size-10" status={node.status} />
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground">{node.name}</span>
            <span className="block truncate text-xs text-muted-foreground">{node.role}</span>
          </span>
        </button>
        {node.badge && (
          <span
            className={cn(
              "absolute -top-2 right-3 rounded-full px-2 py-0.5 text-[10px] font-medium transition-colors duration-500",
              selected ? "bg-[var(--graph-accent)] text-[var(--graph-on-accent)]" : cn(WELL, "text-muted-foreground"),
            )}
          >
            {node.badge}
          </span>
        )}
        {kids.length > 0 && (
          <button
            type="button"
            aria-expanded={open}
            aria-label={`${open ? "Fold" : "Show"} ${node.name}'s team`}
            onClick={() => onToggle(node.id)}
            className={cn(
              stacked ? "left-7" : "left-1/2",
              "absolute -bottom-3 z-10 flex h-6 min-w-6 -translate-x-1/2 items-center justify-center gap-0.5 rounded-full bg-card dark:bg-background/50 px-1.5 text-[11px] font-medium text-muted-foreground outline-none transition-colors duration-500",
              SURFACE,
              "hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            )}
          >
            {!open && <span>{countAll(node)}</span>}
            <ChevronDown className={cn("size-3.5 transition-transform duration-500", SOFT_EASE, open && "rotate-180")} />
          </button>
        )}
      </div>

      {kids.length > 0 && open && (
        <div className={cn(stacked ? "mt-10 flex w-full flex-col gap-3 pl-9" : "mt-14 flex items-start gap-3")}>
          {kids.map((child, i) => (
            <Branch
              key={child.id}
              node={child}
              depth={depth + 1}
              order={i}
              selectedId={selectedId}
              collapsed={collapsed}
              stacked={stacked}
              onSelect={onSelect}
              onToggle={onToggle}
              cardRef={cardRef}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export function UserOrgGraph({
  color = "primary",
  root = DEFAULT_ROOT,
  defaultSelectedId,
  defaultCollapsedIds,
  onSelect,
  className,
  style,
  ...props
}: UserOrgGraphProps) {
  const [selectedId, setSelectedId] = useState<string | null>(defaultSelectedId ?? root.children?.[0]?.children?.[0]?.id ?? root.id);
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set(defaultCollapsedIds));
  const [routes, setRoutes] = useState<{ id: string; d: string }[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });

  const [room, setRoom] = useState(0);
  const holderRef = useRef<HTMLDivElement>(null);
  const areaRef = useRef<HTMLDivElement>(null);
  const cards = useRef<Record<string, HTMLDivElement | null>>({});

  const setCard = useCallback((id: string, el: HTMLDivElement | null) => {
    cards.current[id] = el;
  }, []);

  // When the tree is wider than its column, the teams stack under each manager instead of scrolling sideways.
  const stacked = room > 0 && naturalWidth(root, collapsed) > room;

  useLayoutEffect(() => {
    const holder = holderRef.current;
    if (!holder) return;
    const read = () => {
      const pad = parseFloat(getComputedStyle(holder).paddingLeft) || 0;
      setRoom(holder.clientWidth - pad * 2);
    };
    read();
    const observer = new ResizeObserver(read);
    observer.observe(holder);
    return () => observer.disconnect();
  }, []);

  // Draw a curve from the bottom of each person to the top of each person reporting to them.
  const measure = useCallback(() => {
    const area = areaRef.current;
    if (!area) return;
    const next: { id: string; d: string }[] = [];
    const walk = (node: OrgPerson) => {
      if (collapsed.has(node.id)) return;
      const from = cards.current[node.id];
      for (const child of node.children ?? []) {
        const to = cards.current[child.id];
        if (from && to) {
          const a = placeIn(from, area);
          const b = placeIn(to, area);
          if (stacked) {
            // Down the trunk under the manager, then bending into the left edge of each report.
            const x1 = a.x + 28;
            const y1 = a.y + a.h;
            const y2 = b.y + b.h / 2;
            next.push({ id: child.id, d: `M ${x1} ${y1} C ${x1} ${y2}, ${x1} ${y2}, ${b.x} ${y2}` });
          } else {
            const x1 = a.x + a.w / 2;
            const y1 = a.y + a.h;
            const x2 = b.x + b.w / 2;
            const my = (y1 + b.y) / 2;
            next.push({ id: child.id, d: `M ${x1} ${y1} C ${x1} ${my}, ${x2} ${my}, ${x2} ${b.y}` });
          }
        }
        walk(child);
      }
    };
    walk(root);
    setSize({ w: area.offsetWidth, h: area.offsetHeight });
    setRoutes(next);
  }, [root, collapsed, stacked]);

  useLayoutEffect(() => {
    measure();
    const area = areaRef.current;
    if (!area) return;
    const observer = new ResizeObserver(measure);
    observer.observe(area);
    return () => observer.disconnect();
  }, [measure]);

  const handleSelect = (person: OrgPerson) => {
    setSelectedId(person.id);
    onSelect?.(person);
  };

  const handleToggle = (id: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  // The reporting line from the top down to the selected person is the one that lights up.
  const chain = new Set(selectedId ? chainTo(root, selectedId) : []);

  return (
    <div style={{ ...accentVars(color), ...style }} className={cn("w-full", className)} {...props}>
      <style>{GRAPH_KEYFRAMES}</style>

      <div className={cn("w-full overflow-hidden", TRAY)}>
        <div>
          <div ref={holderRef} className="p-6 pb-8 pt-8 sm:px-8">
            <div ref={areaRef} className={cn("relative mx-auto", stacked ? "w-full" : "w-max")}>
              <svg
                aria-hidden
                width={size.w}
                height={size.h}
                viewBox={`0 0 ${size.w || 1} ${size.h || 1}`}
                className="pointer-events-none absolute left-0 top-0 overflow-visible"
              >
                {routes.map((route, i) => (
                  <GraphLink key={route.id} d={route.d} lit={chain.has(route.id)} flow={chain.has(route.id)} delay={i * 0.2} />
                ))}
              </svg>
              <Branch
                node={root}
                depth={0}
                order={0}
                selectedId={selectedId}
                collapsed={collapsed}
                stacked={stacked}
                onSelect={handleSelect}
                onToggle={handleToggle}
                cardRef={setCard}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserOrgGraph;
