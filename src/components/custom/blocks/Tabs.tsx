"use client";

import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { getThemeStyles } from "./tabs-theme";

// ==========================================
// TYPES
// ==========================================
/** A theme name (`primary`, `indigo`, `rose`, `emerald`, `purple`, `zinc`) or any `#hex`. */
export type TabsColor = "primary" | "indigo" | "rose" | "emerald" | "zinc" | "purple" | (string & {});
/**
 * The skin of one structure (a rail with one sliding indicator, over a panel).
 * `pill` is the house look; `solid` and `soft` take `color`; `underline` is the
 * quiet editor-style rail; `glass` needs something behind it to blur; `card` puts
 * the rail and the panel inside one single card.
 */
export type TabsVariant = "pill" | "solid" | "soft" | "underline" | "glass" | "card";
/** Which way the tab rail runs: above the content, or beside it. */
export type TabsOrientation = "horizontal" | "vertical";

export interface TabItem {
  id: string;
  label: string;
  /** Any icon component. Pass one from `ui-animated-icons` and it plays on hover and focus. */
  icon?: React.ElementType;
  /** A count or short tag shown after the label (`12`, `New`). */
  badge?: React.ReactNode;
  disabled?: boolean;
  content: React.ReactNode;
}

export interface TabsProps {
  tabs: TabItem[];
  variant?: TabsVariant;
  /** Accent for `solid`, `soft` and `underline`. `pill` and `glass` ignore it on purpose. */
  color?: TabsColor;
  orientation?: TabsOrientation;
  /** Which tab opens first (uncontrolled). Defaults to the first enabled tab. */
  defaultActiveId?: string;
  /** The open tab (controlled). Pair with `onActiveChange`. */
  activeId?: string;
  onActiveChange?: (id: string) => void;
  className?: string;
  /** Classes for the tab rail. */
  railClassName?: string;
  /** Show only the panel content: no surface, no padding. For a panel that holds its own component. */
  bare?: boolean;
  /** Classes for the panel. Merged last, so they override the skin's own padding and surface. */
  contentClassName?: string;
}

/** Layout reads must land before paint, but useLayoutEffect warns on the server. */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const reducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Soft settle, the house curve for anything that glides. */
const SOFT_SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
/** GSAP power3.out as a CSS curve: how content arrives. */
const REVEAL = "cubic-bezier(0.215, 0.61, 0.355, 1)";

// ==========================================
// SKINS: every colour and class that makes one variant different
// ==========================================
type Theme = ReturnType<typeof getThemeStyles>["theme"];

const WELL = "bg-[#F7F7F6] dark:bg-white/[0.07]";
/** The rail behind pill and solid: a touch deeper than the panel well so it reads on a near-white page. */
const TRACK = "bg-[#EDEDEB] dark:bg-white/[0.07]";
const TRAY_PANEL =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-white/10 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-5 sm:p-8";
const PILL_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

interface Skin {
  /** Classes on the outer wrapper (the single surface of `card`). */
  shell?: string;
  /** The rail: its well, radius and padding. */
  track: string;
  /** The travelling indicator's look. Its radius comes from the tab. */
  indicator: string;
  /** `fill` takes the tab's box; `bar` is a 2px line on the edge facing the panel. */
  mode: "fill" | "bar";
  /** The hover pill's tint. */
  hover: string;
  active: string;
  idle: string;
  /** Painted on the active tab itself until the indicator is measured (first paint, SSR). */
  fallback: string;
  panel: string;
}

const skins = (t: Theme, vertical: boolean): Record<TabsVariant, Skin> => {
  const card = (): Skin => ({
    // One card. The rail sits on it with no track of its own, and the panel is an inset
    // well directly under it, so nothing is stacked or spaced out beyond the card padding.
    shell:
      "gap-2 sm:gap-2 rounded-[2rem] bg-card p-2 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    track: "gap-1",
    indicator: "bg-foreground/[0.07] dark:bg-foreground/[0.12]",
    mode: "fill",
    hover: "bg-foreground/[0.05]",
    active: "text-foreground",
    idle: "text-muted-foreground hover:text-foreground",
    fallback: "bg-foreground/[0.07] dark:bg-foreground/[0.12]",
    panel: cn(WELL, "rounded-[1.5rem] p-5 sm:p-6"),
  });
  return {
  pill: {
    track: cn(TRACK, "p-1", vertical ? "rounded-[1.75rem]" : "rounded-full"),
    indicator: cn("bg-card dark:bg-white/[0.16]", PILL_SHADOW),
    mode: "fill",
    hover: "bg-foreground/[0.06]",
    active: "text-foreground",
    idle: "text-muted-foreground hover:text-foreground",
    fallback: cn("bg-card dark:bg-white/[0.16]", PILL_SHADOW),
    panel: TRAY_PANEL,
  },
  solid: {
    track: cn(TRACK, "p-1", vertical ? "rounded-[1.75rem]" : "rounded-full"),
    indicator: cn(t.bg, "shadow-[0_1px_2px_rgba(0,0,0,0.12),0_8px_16px_-8px_rgba(0,0,0,0.35)]"),
    mode: "fill",
    hover: "bg-foreground/[0.06]",
    active: t.on,
    idle: "text-muted-foreground hover:text-foreground",
    fallback: t.bg,
    panel: TRAY_PANEL,
  },
  soft: {
    track: "gap-1",
    indicator: t.soft,
    mode: "fill",
    hover: "bg-foreground/[0.06]",
    active: t.text,
    idle: "text-muted-foreground hover:text-foreground",
    fallback: t.soft,
    panel: cn(WELL, "rounded-[1.75rem] p-5 sm:p-8"),
  },
  underline: {
    // The baseline is a one-pixel tone step under the rail, not a border.
    track: vertical
      ? "shadow-[inset_-1px_0_0_rgb(0_0_0/0.07)] dark:shadow-[inset_-1px_0_0_rgb(255_255_255/0.1)]"
      : "shadow-[inset_0_-1px_0_rgb(0_0_0/0.07)] dark:shadow-[inset_0_-1px_0_rgb(255_255_255/0.1)]",
    indicator: cn("rounded-full", t.bar),
    mode: "bar",
    hover: "bg-foreground/[0.06]",
    active: "text-foreground",
    idle: "text-muted-foreground hover:text-foreground",
    fallback: "",
    panel: vertical ? "pt-6 md:pt-1 md:pl-8" : "pt-5 sm:pt-6",
  },
  glass: {
    track: cn(
      "bg-card/45 p-1 backdrop-blur-xl shadow-[0_1px_2px_rgba(0,0,0,0.06),0_12px_32px_-16px_rgba(0,0,0,0.25)]",
      vertical ? "rounded-[1.75rem]" : "rounded-full",
    ),
    indicator: cn("bg-card/90", PILL_SHADOW),
    mode: "fill",
    hover: "bg-foreground/[0.06]",
    active: "text-foreground",
    idle: "text-foreground/70 hover:text-foreground",
    fallback: cn("bg-card/90", PILL_SHADOW),
    panel:
      "rounded-[1.75rem] bg-card/70 p-5 backdrop-blur-xl shadow-[0_1px_2px_rgba(0,0,0,0.06),0_18px_40px_-24px_rgba(0,0,0,0.35)] sm:p-8",
  },
  card: card(),
};
}

/** The box of the active tab, in the rail's own coordinates. */
type Rect = { x: number; y: number; w: number; h: number };

export function Tabs({
  tabs,
  variant = "pill",
  color = "primary",
  orientation = "horizontal",
  defaultActiveId,
  activeId: activeIdProp,
  onActiveChange,
  className,
  railClassName,
  bare = false,
  contentClassName,
}: TabsProps) {
  const isHorizontal = orientation === "horizontal";
  const { theme, style } = getThemeStyles(color);
  const all = skins(theme, !isHorizontal);
  const skin = all[variant] ?? all.pill;

  const firstEnabled = tabs.find((t) => !t.disabled)?.id ?? tabs[0]?.id ?? "";
  const [inner, setInner] = useState(defaultActiveId ?? firstEnabled);
  const activeId = activeIdProp ?? inner;
  const activeIndex = Math.max(0, tabs.findIndex((t) => t.id === activeId));
  const activeTab = tabs[activeIndex] ?? tabs[0];

  const select = (id: string) => {
    // The hover pill was sized to the tab before it grew (an icon on a phone). The travelling
    // indicator takes over from here, so drop the pill instead of leaving a stale shape behind.
    hideHoverPill();
    setInner(id);
    if (id !== activeId) onActiveChange?.(id);
  };

  const baseId = useId();
  const tabDomId = (id: string) => `${baseId}-tab-${id}`;
  const panelDomId = (id: string) => `${baseId}-panel-${id}`;

  const railRef = useRef<HTMLDivElement>(null);
  const panelInnerRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  // One highlight that slides to the tab under the pointer (DESIGN.md, Sliding hover pill).
  const { containerProps, pillRef: hoverPillRef, hide: hideHoverPill } = useHoverPill<HTMLDivElement>();

  // ---- The travelling indicator --------------------------------------------
  // Measured, not animated per button, so one shape moves between tabs instead
  // of one fading out while another fades in.
  const [rect, setRect] = useState<Rect | null>(null);
  const measure = useCallback(() => {
    const el = tabRefs.current[activeId];
    if (!el || !railRef.current) return;
    setRect({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
  }, [activeId]);

  useIsoLayoutEffect(() => {
    measure();
  }, [measure, orientation, variant, tabs.length]);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;
    const observer = new ResizeObserver(measure);
    observer.observe(rail);
    for (const el of Object.values(tabRefs.current)) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [measure, orientation, variant, tabs.length]);

  const placed = useRef<HTMLSpanElement | null>(null);
  useIsoLayoutEffect(() => {
    const el = indicatorRef.current;
    if (!el || !rect) return;
    const g =
      skin.mode === "bar"
        ? isHorizontal
          ? { left: rect.x + 10, top: rect.y + rect.h - 2, width: rect.w - 20, height: 2 }
          : { left: rect.x + rect.w - 2, top: rect.y + 8, width: 2, height: rect.h - 16 }
        : { left: rect.x, top: rect.y, width: rect.w, height: rect.h };
    const firstPlacement = placed.current !== el;
    const glide = !firstPlacement && !reducedMotion();
    el.style.transition = glide
      ? ["left", "top", "width", "height"].map((p) => `${p} 700ms ${SOFT_SETTLE}`).join(", ")
      : "none";
    el.style.left = `${g.left}px`;
    el.style.top = `${g.top}px`;
    el.style.width = `${g.width}px`;
    el.style.height = `${g.height}px`;
    el.style.opacity = "1";
    if (firstPlacement && !reducedMotion()) {
      // Joins the first-load sequence: it blurs in with the tabs, not before them.
      el.animate(
        [
          { opacity: 0, filter: "blur(6px)" },
          { opacity: 1, filter: "blur(0px)" },
        ],
        { duration: 320, delay: 60, easing: REVEAL, fill: "backwards" },
      );
    }
    placed.current = el;
  }, [rect, isHorizontal, skin.mode, variant]);

  // ---- First load: tabs blur in one by one, then the panel -----------------
  useIsoLayoutEffect(() => {
    if (reducedMotion()) return;
    const running: Animation[] = [];
    const els = tabs.map((t) => tabRefs.current[t.id]).filter(Boolean) as HTMLElement[];
    els.forEach((el, i) => {
      running.push(
        el.animate(
          [
            { opacity: 0, transform: "scale(0.7)", filter: "blur(6px)" },
            { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
          ],
          { duration: 320, delay: i * 32, easing: REVEAL, fill: "backwards" },
        ),
      );
    });
    const inner = panelInnerRef.current;
    if (inner) {
      running.push(
        inner.animate(
          [
            { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          ],
          { duration: 300, delay: 120 + els.length * 32, easing: REVEAL, fill: "backwards" },
        ),
      );
    }
    return () => running.forEach((a) => a.cancel());
    // Once, on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ---- Panel swap: the new content pulls into focus -------------------------
  const mounted = useRef(false);
  useEffect(() => {
    const el = panelInnerRef.current;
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
    if (!el || reducedMotion()) return;
    const swap = el.animate(
      [
        { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      { duration: 300, easing: REVEAL },
    );
    return () => swap.cancel();
  }, [activeId]);

  // ---- Keyboard: arrows along the rail's axis, Home/End, skipping disabled ----
  const onKeyDown = (event: React.KeyboardEvent) => {
    const [next, previous] = isHorizontal ? ["ArrowRight", "ArrowLeft"] : ["ArrowDown", "ArrowUp"];
    const enabled = tabs.filter((t) => !t.disabled);
    if (enabled.length === 0) return;
    const at = enabled.findIndex((t) => t.id === activeId);
    let target: TabItem | undefined;
    if (event.key === next) target = enabled[(at + 1) % enabled.length];
    else if (event.key === previous) target = enabled[(at - 1 + enabled.length) % enabled.length];
    else if (event.key === "Home") target = enabled[0];
    else if (event.key === "End") target = enabled[enabled.length - 1];
    if (!target) return;
    event.preventDefault();
    select(target.id);
    tabRefs.current[target.id]?.focus();
  };

  if (!tabs || tabs.length === 0) return null;

  const tabRadius = isHorizontal ? "rounded-full" : "rounded-[1.25rem]";
  const hoverRadius = skin.mode === "bar" ? "rounded-lg" : tabRadius;
  const indicatorRadius = skin.mode === "bar" ? "" : tabRadius;

  return (
    <div
      className={cn(
        "flex w-full gap-4 sm:gap-5",
        // Vertical splits into two columns once there is room; horizontal always stacks.
        isHorizontal ? "flex-col" : "flex-col md:flex-row",
        skin.shell,
        className,
      )}
      style={style}
    >
      <div
        ref={railRef}
        role="tablist"
        aria-orientation={orientation}
        onKeyDown={onKeyDown}
        {...containerProps}
        className={cn(
          "relative flex shrink-0 gap-1",
          isHorizontal
            ? // Tabs keep their natural width and scroll sideways, never squash. The scroll is an
              // arbitrary property, not `overflow-x-auto`, which some docs sites restyle globally.
              (skin.mode === "bar" ? "w-full" : "w-fit max-w-full") + " flex-row [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "w-full flex-col md:w-60 lg:w-64",
          skin.track,
          railClassName,
        )}
      >
        <span
          ref={hoverPillRef}
          aria-hidden
          className={cn("pointer-events-none absolute left-0 top-0 opacity-0", hoverRadius, skin.hover)}
        />
        {rect && (
          <span
            ref={indicatorRef}
            aria-hidden
            className={cn("pointer-events-none absolute left-0 top-0 opacity-0", indicatorRadius, skin.indicator)}
          />
        )}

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
              disabled={tab.disabled}
              data-pill={tab.disabled || isActive ? undefined : ""}
              tabIndex={isActive ? 0 : -1}
              onClick={() => select(tab.id)}
              className={cn(
                "relative z-10 flex cursor-pointer items-center whitespace-nowrap px-3.5 py-2 text-[13px] font-medium",
                "transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] sm:px-4 sm:text-sm",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                "disabled:cursor-not-allowed disabled:opacity-55 motion-reduce:transition-none",
                tabRadius,
                skin.mode === "bar" && "rounded-lg",
                isHorizontal ? "shrink-0 justify-center" : "w-full justify-start py-2.5",
                isActive ? skin.active : skin.idle,
                isActive && !rect && skin.fallback,
              )}
            >
              {Icon && <Icon className="size-4 shrink-0" />}
              {/* On a phone the idle tabs show only their icon; the open tab grows its label in. */}
              <span
                className={cn(
                  "grid min-w-0 grid-cols-[1fr] transition-[grid-template-columns,margin,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  Icon && "ml-2",
                  Icon && isHorizontal && !isActive && "max-sm:ml-0 max-sm:grid-cols-[0fr] max-sm:opacity-0",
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
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={panelDomId(activeTab.id)}
        aria-labelledby={tabDomId(activeTab.id)}
        tabIndex={0}
        className={cn(
          "min-w-0 flex-1 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          !bare && skin.panel,
          contentClassName,
        )}
      >
        <div ref={panelInnerRef} className={cn(!bare && "text-sm leading-relaxed text-muted-foreground sm:text-[15px]")}>
          {activeTab.content}
        </div>
      </div>
    </div>
  );
}
