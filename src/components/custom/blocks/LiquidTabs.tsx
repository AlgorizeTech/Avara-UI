"use client";

import { cn } from "@/lib/utils";
import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { TabItem } from "./Tabs";

// ==========================================
// TYPES
// ==========================================
/**
 * `folder` is a labelled rail; `orb` is a centred row of round icon tabs whose active tab
 * rises as a blob out of the panel.
 */
export type LiquidTabsVariant = "folder" | "orb";

export interface LiquidTabsProps {
  tabs: TabItem[];
  variant?: LiquidTabsVariant;
  /** How loosely the trailing edge follows the leading one, from 0 (moves as one) to 1 (a long stretch). */
  stretch?: number;
  /** Which tab opens first (uncontrolled). Defaults to the first enabled tab. */
  defaultActiveId?: string;
  /** The open tab (controlled). Pair with `onActiveChange`. */
  activeId?: string;
  onActiveChange?: (id: string) => void;
  className?: string;
  /** Classes for the panel. Merged last. */
  contentClassName?: string;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Soft settle: the house curve for anything that glides. */
const SOFT_SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";

// ==========================================
// THE BUMP
// One closed path: the panel's top edge with a round-topped bump on it, whose feet curve
// outward into the edge, so the tab and the panel read as one piece of paper. Only the bump's
// `left` and `right` edges are animated; everything else follows from them.
// ==========================================
type Look = {
  top: number; // resting gap between the top of the rail and the bump
  foot: number; // resting radius of the inward curves at the base
  round: number; // largest radius of the top corners (a half circle when the bump is narrow)
  pad: number; // how far the bump extends past the tab on each side
  panel: number; // radius of the panel's top corners, drawn into the same path
};

const LOOKS: Record<LiquidTabsVariant, Look> = {
  folder: { top: 6, foot: 14, round: 20, pad: 0, panel: 0 },
  orb: { top: 4, foot: 18, round: 999, pad: 6, panel: 18 },
};

/** The neck flares and the top sinks as the bump grows past its resting width. */
function bumpPath(left: number, right: number, base: number, restWidth: number, look: Look, stretch: number, width: number) {
  const w = Math.max(right - left, 2);
  const k = Math.max(stretch, 0);
  const s = k > 0 ? Math.min(1, Math.max(0, (w - restWidth) / (240 * k))) : 0;
  // The neck may not reach past the panel's own corner, or the foot spikes out beyond the card.
  const room = Math.max(0, Math.min(left - look.panel, width - look.panel - (left + w)));
  const nr = Math.min(look.foot + s * 12.5 * k, room); // neck radius
  const ty = look.top + s * 16.7 * k; // top of the bump sinks
  const tr = Math.max(0, Math.min(w / 2, look.round, base - nr - ty)); // top corner radius
  const L = left;
  const R = left + w;
  const pr = look.panel;
  const wallTop = ty + tr;
  const f = (n: number) => +n.toFixed(2);
  return [
    `M0 ${f(base + pr)}`,
    `L0 ${f(base + pr)}`,
    `A${pr} ${pr} 0 0 1 ${pr} ${base}`,
    `L${f(L - nr)} ${base}`,
    `A${f(nr)} ${f(nr)} 0 0 0 ${f(L)} ${f(base - nr)}`,
    `L${f(L)} ${f(wallTop)}`,
    `A${f(tr)} ${f(tr)} 0 0 1 ${f(L + tr)} ${f(ty)}`,
    `L${f(R - tr)} ${f(ty)}`,
    `A${f(tr)} ${f(tr)} 0 0 1 ${f(R)} ${f(wallTop)}`,
    `L${f(R)} ${f(base - nr)}`,
    `A${f(nr)} ${f(nr)} 0 0 0 ${f(R + nr)} ${base}`,
    `L${f(width - pr)} ${base}`,
    `A${pr} ${pr} 0 0 1 ${f(width)} ${f(base + pr)}`,
    `L${f(width)} ${f(base + pr + 1)}`,
    `L0 ${f(base + pr + 1)}`,
    "Z",
  ].join(" ");
}

// ==========================================
// THE SPRINGS
// Each edge is a spring of its own. The edge the bump is heading toward is quick and
// overshoots; the other edge waits a moment, then follows a little more loosely, so the
// bump stretches and snaps back round under the new tab.
// ==========================================
/** One edge of the bump. `wait` freezes it until that time (ms, performance.now clock). */
type Edge = { x: number; v: number; to: number; k: number; zeta: number; wait: number };

const step = (e: Edge, dt: number) => {
  const c = 2 * e.zeta * Math.sqrt(e.k);
  e.v += (e.k * (e.to - e.x) - c * e.v) * dt;
  e.x += e.v * dt;
};
const settled = (e: Edge, now: number) =>
  now >= e.wait && Math.abs(e.to - e.x) < 0.04 && Math.abs(e.v) < 0.4;

const LEAD = { k: 525, zeta: 0.5 };

export function LiquidTabs({
  tabs,
  variant = "folder",
  stretch = 0.6,
  defaultActiveId,
  activeId: activeIdProp,
  onActiveChange,
  className,
  contentClassName,
}: LiquidTabsProps) {
  const firstEnabled = tabs.find((t) => !t.disabled)?.id ?? tabs[0]?.id ?? "";
  const [inner, setInner] = useState(defaultActiveId ?? firstEnabled);
  const activeId = activeIdProp ?? inner;
  const activeIndex = Math.max(0, tabs.findIndex((t) => t.id === activeId));
  const activeTab = tabs[activeIndex] ?? tabs[0];

  const look = LOOKS[variant];
  const orb = variant === "orb";
  const k = Math.min(1, Math.max(0, stretch));

  const select = (id: string) => {
    setInner(id);
    if (id !== activeId) onActiveChange?.(id);
  };

  const baseId = useId();
  const tabDomId = (id: string) => `${baseId}-tab-${id}`;
  const panelDomId = (id: string) => `${baseId}-panel-${id}`;

  const wrapRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const bodyRef = useRef<HTMLDivElement>(null);

  // ---- Bump geometry: two springs, one per edge -------------------------------
  const left = useRef<Edge>({ x: 0, v: 0, to: 0, wait: 0, ...LEAD });
  const right = useRef<Edge>({ x: 0, v: 0, to: 0, wait: 0, ...LEAD });
  const geometry = useRef({ base: 0, rest: 0, width: 0 });
  const frame = useRef(0);
  const placedOnce = useRef(false);
  const lastIndex = useRef(activeIndex);
  const [ready, setReady] = useState(false);

  const paint = () => {
    const path = pathRef.current;
    const svg = svgRef.current;
    if (!path || !svg) return;
    const g = geometry.current;
    svg.setAttribute("width", String(g.width));
    svg.setAttribute("height", String(g.base + look.panel + 1));
    path.setAttribute("d", bumpPath(left.current.x, right.current.x, g.base, g.rest, look, k, g.width));
  };

  const run = () => {
    if (frame.current) return;
    let last = performance.now();
    const tick = (now: number) => {
      // Fixed sub-steps keep the springs stable on slow frames.
      let dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      while (dt > 0) {
        const h = Math.min(dt, 1 / 120);
        if (now >= left.current.wait) step(left.current, h);
        if (now >= right.current.wait) step(right.current, h);
        dt -= h;
      }
      paint();
      if (settled(left.current, now) && settled(right.current, now)) {
        left.current.x = left.current.to;
        right.current.x = right.current.to;
        left.current.v = right.current.v = 0;
        paint();
        frame.current = 0;
        return;
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  };

  /** Read the active tab's box. `jump` snaps; otherwise the springs carry the edges there. */
  const place = (jump: boolean, retarget = false) => {
    const el = tabRefs.current[activeId];
    const wrap = wrapRef.current;
    const rail = railRef.current;
    if (!el || !wrap || !rail) return;
    // Boxes are measured against the wrapper in its own pixels, so a scaled preview still lines up.
    const box = wrap.getBoundingClientRect();
    const scale = wrap.offsetWidth ? box.width / wrap.offsetWidth : 1;
    const r = el.getBoundingClientRect();
    const l = (r.left - box.left) / scale - look.pad;
    const rt = (r.right - box.left) / scale + look.pad;
    geometry.current = { base: rail.offsetHeight, rest: rt - l, width: wrap.offsetWidth };
    const edges = [left.current, right.current];
    if (retarget && placedOnce.current && !reducedMotion()) {
      // Something resized (a label grew in, the card changed width): keep the glide going to the new box.
      left.current.to = l;
      right.current.to = rt;
      if (Math.abs(left.current.x - l) > 0.04 || Math.abs(right.current.x - rt) > 0.04) run();
      else paint();
      return;
    }
    if (jump || reducedMotion() || !placedOnce.current) {
      for (const e of edges) e.v = e.wait = 0;
      left.current.x = left.current.to = l;
      right.current.x = right.current.to = rt;
      paint();
    } else {
      const now = performance.now();
      const forward = activeIndex >= lastIndex.current;
      const lead = forward ? right.current : left.current;
      const trail = forward ? left.current : right.current;
      Object.assign(lead, LEAD, { wait: 0 });
      // The trailing edge waits a beat, then follows a little more loosely.
      Object.assign(trail, { k: LEAD.k - 90 * k, zeta: LEAD.zeta + 0.233 * k, wait: now + 165 * k });
      left.current.to = l;
      right.current.to = rt;
      run();
    }
    placedOnce.current = true;
    lastIndex.current = activeIndex;
  };

  const placeRef = useRef(place);
  placeRef.current = place;

  useIsoLayoutEffect(() => {
    place(false);
    setReady(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId, tabs.length, variant]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    // The observer reports once when it starts, which would snap a glide in progress: it is
    // set up per layout, not per tab, and always calls the latest `place`.
    const observer = new ResizeObserver(() => placeRef.current(false, true));
    observer.observe(wrap);
    for (const el of Object.values(tabRefs.current)) if (el) observer.observe(el);
    return () => {
      observer.disconnect();
      // StrictMode rehearses an unmount: stop the loop so the remount restarts it cleanly.
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tabs.length, variant]);

  // ---- Panel: height follows the content; content arrives from the direction of travel ----
  const [height, setHeight] = useState<number | null>(null);
  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    const observer = new ResizeObserver(() => setHeight(body.offsetHeight));
    observer.observe(body);
    return () => observer.disconnect();
  }, []);

  const mounted = useRef(false);
  const swapFrom = useRef(0);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    // Scroll the rail only. `scrollIntoView` also scrolls every ancestor, which
    // yanks the host page (or the docs page, from inside the preview iframe).
    const rail = railRef.current;
    const tab = tabRefs.current[activeId];
    if (rail && tab) {
      const left = tab.offsetLeft;
      const right = left + tab.offsetWidth;
      const behavior = reducedMotion() ? "auto" : "smooth";
      if (left < rail.scrollLeft) rail.scrollTo({ left, behavior });
      else if (right > rail.scrollLeft + rail.clientWidth) {
        rail.scrollTo({ left: right - rail.clientWidth, behavior });
      }
    }
    const el = bodyRef.current;
    if (!el || reducedMotion()) return;
    const dir = swapFrom.current >= 0 ? 1 : -1;
    const swap = el.animate(
      [
        { opacity: 0, transform: `translateX(${dir * 28}px)`, filter: "blur(8px)" },
        { opacity: 1, transform: "translateX(0)", filter: "blur(0px)" },
      ],
      { duration: 380, easing: SOFT_SETTLE },
    );
    return () => swap.cancel();
  }, [activeId]);
  swapFrom.current = activeIndex - lastIndex.current;

  // ---- Keyboard: arrows, Home/End, skipping disabled tabs ----
  const onKeyDown = (event: React.KeyboardEvent) => {
    const enabled = tabs.filter((t) => !t.disabled);
    if (enabled.length === 0) return;
    const at = enabled.findIndex((t) => t.id === activeId);
    let target: TabItem | undefined;
    if (event.key === "ArrowRight") target = enabled[(at + 1) % enabled.length];
    else if (event.key === "ArrowLeft") target = enabled[(at - 1 + enabled.length) % enabled.length];
    else if (event.key === "Home") target = enabled[0];
    else if (event.key === "End") target = enabled[enabled.length - 1];
    if (!target) return;
    event.preventDefault();
    select(target.id);
    tabRefs.current[target.id]?.focus();
  };

  if (!tabs || tabs.length === 0) return null;

  // Orb tabs are 44px circles with 24px between them, 36px and 14px on a phone. The row is centred
  // with 44px of room each side, so the bump's curves always fit; narrower still, the gaps close up.
  const orbRowWidth = `calc(${tabs.length} * var(--orb) + ${tabs.length - 1} * var(--gap) + 88px)`;

  return (
    <div
      className={cn(
        "w-full bg-[#EEEEEE] dark:bg-muted",
        "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        orb ? "rounded-[1.75rem] p-2" : "overflow-hidden rounded-[2rem]",
        className,
      )}
    >
      <div ref={wrapRef} className="relative">
        {/* The bump sits under the icons and is the same colour as the panel. */}
        <svg ref={svgRef} aria-hidden className="pointer-events-none absolute left-0 top-0 overflow-visible">
          <path ref={pathRef} className="fill-card" />
        </svg>
        <div
          ref={railRef}
          role="tablist"
          aria-orientation="horizontal"
          onKeyDown={onKeyDown}
          style={orb ? { maxWidth: orbRowWidth } : undefined}
          className={cn(
            "relative flex",
            orb
              ? "mx-auto h-[calc(var(--orb)+20px)] items-center justify-between px-11 [--gap:14px] [--orb:36px] sm:[--gap:24px] sm:[--orb:44px]"
              : "gap-1 px-3 pt-[6px] sm:px-5 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          )}
          onScroll={orb ? undefined : () => place(true)}
        >
          {tabs.map((tab) => {
            const isActive = tab.id === activeTab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                id={tabDomId(tab.id)}
                ref={(node) => {
                  tabRefs.current[tab.id] = node;
                }}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls={panelDomId(tab.id)}
                aria-label={orb ? tab.label : undefined}
                title={orb ? tab.label : undefined}
                disabled={tab.disabled}
                tabIndex={isActive ? 0 : -1}
                onClick={() => select(tab.id)}
                className={cn(
                  "group/tab relative z-10 flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap rounded-full text-[13px] font-medium sm:text-sm",
                  orb ? "size-[var(--orb)]" : "h-11 px-3 sm:px-5",
                  "transition-[color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97] motion-reduce:transition-none",
                  "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
                  "disabled:cursor-not-allowed disabled:opacity-55",
                  isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  // Until the bump is measured (first paint, SSR) the active tab paints its own shape.
                  isActive && !ready && (orb ? "bg-card" : "rounded-b-none rounded-t-[1.25rem] bg-card"),
                )}
              >
                {orb && (
                  // Idle tabs rest on a soft see-through disc that fades and shrinks when chosen.
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-0 -z-10 rounded-full bg-white/55 transition-[opacity,transform,background-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/tab:bg-white/85 motion-reduce:transition-none dark:bg-white/[0.07] dark:group-hover/tab:bg-white/[0.14]",
                      isActive ? "scale-[0.6] opacity-0" : "scale-100 opacity-100",
                    )}
                  />
                )}
                {Icon && (
                  <span
                    className={cn(
                      "flex shrink-0",
                      // The chosen icon lifts a beat after the bump arrives, with a small spring.
                      orb &&
                        "transition-transform delay-75 duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
                      orb && isActive && "-translate-y-px scale-[1.08]",
                    )}
                  >
                    <Icon className={orb ? "size-[18px] sm:size-5" : "size-4"} />
                  </span>
                )}
                {orb ? (
                  <span className="sr-only">{tab.label}</span>
                ) : (
                  // On a phone the idle tabs show only their icon; the open tab grows its label in.
                  <span
                    className={cn(
                      "grid min-w-0 grid-cols-[1fr] transition-[grid-template-columns,margin,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      Icon && "ml-2",
                      Icon && !isActive && "max-sm:ml-0 max-sm:grid-cols-[0fr] max-sm:opacity-0",
                    )}
                  >
                    <span className="flex items-center gap-2 overflow-hidden">
                      <span>{tab.label}</span>
                      {tab.badge != null && (
                        <span className="rounded-full bg-current/10 px-1.5 py-px text-[11px] font-medium tabular-nums leading-4">
                          {tab.badge}
                        </span>
                      )}
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          id={panelDomId(activeTab.id)}
          aria-labelledby={tabDomId(activeTab.id)}
          tabIndex={0}
          style={{
            height: height ?? undefined,
            transition: height !== null && !reducedMotion() ? `height 450ms ${SOFT_SETTLE}` : undefined,
          }}
          className={cn(
            "relative overflow-hidden bg-card focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring",
            orb ? "rounded-[18px]" : "-mt-px",
            contentClassName,
          )}
        >
          <div ref={bodyRef} className="p-5 text-sm leading-relaxed text-muted-foreground sm:p-7 sm:text-[15px]">
            {activeTab.content}
          </div>
        </div>
      </div>
    </div>
  );
}
