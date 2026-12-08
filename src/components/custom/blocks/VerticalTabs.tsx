"use client";

import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { getThemeStyles } from "./vertical-tabs-theme";

// ==========================================
// DYNAMIC THEME ENGINE
// ==========================================
export type TabsColor =
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | "purple"
  | string;
export type TabsVariant =
  | "default"
  | "glass"
  | "minimal"
  | "bordered"
  | "underline"
  | "segmented"
  | "pill"
  | "soft"
  | "elevated";
/** Which way the tab rail runs — above the content, or beside it. */
export type TabsOrientation = "horizontal" | "vertical";

// ==========================================
// COMPONENT INTERFACES
// ==========================================
export interface TabItem {
  id: string;
  label: string;
  icon?: React.ElementType;
  content: React.ReactNode;
}

export interface VerticalTabsProps {
  tabs: TabItem[];
  color?: TabsColor;
  variant?: TabsVariant;
  orientation?: TabsOrientation;
  defaultActiveId?: string;
  className?: string;
  /**
   * Show only the panel content: no tab-title heading, no minimum height and
   * no body-text sizing, so the panel can hold a compact component.
   */
  bare?: boolean;
  /** Classes for the panel box. Merged last, so they override the variant's own padding, surface and shadow. */
  contentClassName?: string;
}

/** Layout reads must land before paint, but useLayoutEffect warns on the server. */
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** GSAP's power3.out, sampled into a CSS `linear()` curve. */
const EASE_POWER3_OUT =
  "linear(0, .0963, .1855, .2679, .3439, .4138, .478, .5367, .5904, .6392, .6836, .7237, .7599, .7924, .8215, .8474, .8704, .8907, .9085, .924, .9375, .9491, .959, .9674, .9744, .9802, .985, .9888, .9919, .9943, .9961, .9974, .9984, .9991, .9995, .9998, .9999, 1, 1, 1, 1)";
/** GSAP's power1.out, exact. */
const EASE_POWER1_OUT = "cubic-bezier(0.3333, 0.6667, 0.6667, 1)";

/** Box of the active tab inside the rail, in the rail's own coordinates. */
type Rect = { x: number; y: number; w: number; h: number };

export function VerticalTabs({
  tabs,
  color = "primary",
  variant = "default",
  orientation = "horizontal",
  defaultActiveId,
  className,
  bare = false,
  contentClassName,
}: VerticalTabsProps) {
  const [activeId, setActiveId] = useState<string>(
    defaultActiveId || tabs[0]?.id || "",
  );
  const contentRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const baseId = useId();
  // The `pill` variant shows one hover highlight that slides to the tab under
  // the pointer (DESIGN.md, Sliding hover pill). The hook is called for every
  // variant, but only `pill` renders the pill and wires the handlers.
  const { containerProps, pillRef: hoverPillRef } = useHoverPill<HTMLDivElement>();

  const { theme, style } = getThemeStyles(color);
  const isHorizontal = orientation === "horizontal";

  const activeIndex = Math.max(
    0,
    tabs.findIndex((t) => t.id === activeId),
  );
  const activeTab = tabs[activeIndex] || tabs[0];

  const tabId = (id: string) => `${baseId}-tab-${id}`;
  const panelId = (id: string) => `${baseId}-panel-${id}`;

  const getVariantStyles = () =>
    ({
      default: {
        container: "gap-6",
        menuBox:
          "bg-card rounded-2xl p-3 border border-border shadow-sm",
        contentBox:
          "bg-card rounded-2xl p-8 md:p-10 border border-border shadow-sm",
        activeTab: cn(theme.bg, theme.shadow),
        inactiveTab: "hover:bg-muted text-muted-foreground",
        tabExtra: "",
        indicator: "",
        indicatorMode: null as null | "fill" | "bar",
      },
      glass: {
        container: "gap-6",
        menuBox:
          "bg-card/70 backdrop-blur-xl rounded-2xl p-3 border border-white/40 dark:border-white/10 shadow-xl",
        contentBox:
          "bg-card/70 backdrop-blur-xl rounded-2xl p-6 md:p-10 border border-white/40 dark:border-white/10 shadow-xl",
        activeTab: cn("backdrop-blur-md", theme.bg, theme.shadow),
        inactiveTab: "hover:bg-foreground/[0.06] text-foreground",
        tabExtra: "",
        indicator: "",
        indicatorMode: null as null | "fill" | "bar",
      },
      minimal: {
        container: "gap-8",
        menuBox: "bg-transparent p-0 border-none",
        contentBox: "bg-transparent p-0 border-none",
        activeTab: cn("rounded-xl", theme.bg, theme.shadow),
        inactiveTab: "hover:bg-muted rounded-xl text-muted-foreground",
        tabExtra: "",
        indicator: "",
        indicatorMode: null as null | "fill" | "bar",
      },
      bordered: {
        container:
          "gap-0 rounded-2xl border border-border overflow-hidden bg-card shadow-sm",
        // The divider follows the rail: it separates rail from pane, so it sits
        // on the bottom edge when the rail runs across the top.
        menuBox: cn(
          "bg-muted p-4 border-border rounded-none",
          isHorizontal ? "border-b" : "border-r",
        ),
        contentBox: "p-8 md:p-10 bg-transparent rounded-none border-none",
        // No shadow here on purpose. This is the contained, quiet variant —
        // the pill already sits inside a card, and depth on depth reads busy.
        activeTab: cn("rounded-xl", theme.bg),
        inactiveTab: "hover:bg-muted/50 text-muted-foreground rounded-xl",
        tabExtra: "",
        indicator: "",
        indicatorMode: null as null | "fill" | "bar",
      },
      // The classic browser-and-editor tab set. Nothing is filled in; a single
      // bar travels between tabs, which is the whole identity of the variant.
      underline: {
        container: "gap-0",
        menuBox: cn(
          "bg-transparent p-0 rounded-none border-border gap-0",
          isHorizontal ? "border-b" : "md:w-60 lg:w-64",
        ),
        contentBox: cn(
          "bg-transparent rounded-none border-none px-0",
          isHorizontal ? "pt-8" : "pt-6 md:pt-1 md:pl-10",
        ),
        activeTab: cn("bg-transparent rounded-none", theme.text),
        inactiveTab:
          "bg-transparent rounded-none text-muted-foreground hover:text-foreground",
        tabExtra: "",
        indicator: cn("rounded-full", theme.bar),
        indicatorMode: "bar" as null | "fill" | "bar",
      },
      // iOS-style segmented control: one recessed track with a single raised
      // surface sliding between segments. Its radius is the track's radius
      // minus the track's padding (16px − 6px), so the two curves stay
      // concentric instead of merely both being round.
      segmented: {
        container: "gap-6",
        menuBox:
          "bg-muted rounded-2xl p-1.5 border border-border gap-1",
        contentBox: "bg-transparent rounded-2xl p-6 md:p-8 border border-border",
        activeTab: cn("bg-transparent", theme.text),
        inactiveTab:
          "bg-transparent text-muted-foreground hover:text-foreground",
        tabExtra: isHorizontal ? "grow" : "",
        indicator: cn(
          "rounded-[10px] bg-card shadow-sm ring-1",
          theme.ring,
        ),
        indicatorMode: "fill" as null | "fill" | "bar",
      },
      // The Calendar's Day / Week / Month switch: a borderless well for a
      // track, one card-coloured pill that slides to the active tab on the Soft
      // settle curve, and a second, fainter pill that follows the pointer. It
      // ignores `color` on purpose: the selection is marked by the raised pill
      // and the label weight, not by an accent, so it sits quietly in any theme.
      pill: {
        container: "gap-6",
        menuBox: cn(
          "bg-[#F7F7F6] p-1 gap-0 dark:bg-background/50",
          isHorizontal ? "w-fit max-w-full rounded-full" : "rounded-[1.75rem]",
        ),
        contentBox:
          "bg-card rounded-[1.75rem] p-6 md:p-10 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        activeTab: "bg-transparent text-foreground",
        inactiveTab: "bg-transparent text-muted-foreground hover:text-foreground",
        tabExtra:
          "z-10 rounded-full px-4 py-2 font-medium transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] [&>span]:text-sm [&>svg]:size-4",
        indicator:
          "rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
        indicatorMode: "fill" as null | "bar" | "fill",
      },
      // The quietest way to say "selected": the accent tinted back to a wash,
      // with the label kept in the accent rather than painted over it.
      soft: {
        container: "gap-6",
        menuBox: "bg-transparent p-0 border-none gap-2",
        contentBox:
          "bg-muted/40 rounded-3xl p-6 md:p-10 border border-border/60",
        activeTab: cn("rounded-full", theme.soft),
        inactiveTab:
          "rounded-full text-muted-foreground hover:bg-muted hover:text-foreground",
        tabExtra: "",
        indicator: "",
        indicatorMode: null as null | "fill" | "bar",
      },
      // Every tab is its own card, so the selection cannot be one travelling
      // shape — the active card takes the accent where it stands. Hovering an
      // inactive card tints its border toward the accent rather than floating
      // it, which says "reachable" without making the whole rail bob.
      elevated: {
        container: "gap-6",
        menuBox: "bg-transparent p-0 border-none gap-2.5",
        contentBox:
          "bg-card rounded-2xl p-8 md:p-10 border border-border shadow-[0_18px_40px_-24px_rgba(0,0,0,0.45)]",
        activeTab: cn(
          "rounded-2xl border border-transparent",
          theme.bg,
          theme.shadow,
        ),
        inactiveTab: cn(
          "rounded-2xl border border-border bg-card text-muted-foreground shadow-sm hover:text-foreground",
          theme.hoverBorder,
        ),
        tabExtra: "",
        indicator: "",
        indicatorMode: null as null | "fill" | "bar",
      },
    })[variant];

  const styles = getVariantStyles();
  const indicatorMode = styles.indicatorMode;

  // ---- The travelling indicator -------------------------------------------
  // Measured rather than animated per-button, so the shape moves between tabs
  // instead of one fading out while another fades in. Until the first measure
  // lands there is simply no indicator: both variants that use one keep their
  // active label in the accent colour, so the selection is never invisible.
  const [rect, setRect] = useState<Rect | null>(null);

  const measure = () => {
    if (!indicatorMode) return;
    const el = tabRefs.current[activeId];
    if (!el || !railRef.current) return;
    setRect({
      x: el.offsetLeft,
      y: el.offsetTop,
      w: el.offsetWidth,
      h: el.offsetHeight,
    });
  };

  useIsoLayoutEffect(() => {
    measure();
  }, [activeId, indicatorMode, orientation, variant, tabs.length]);

  useEffect(() => {
    if (!indicatorMode || !railRef.current) return;
    const observer = new ResizeObserver(() => measure());
    observer.observe(railRef.current);
    for (const el of Object.values(tabRefs.current)) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, [activeId, indicatorMode, orientation, variant]);

  // Geometry per mode: the bar rides the edge facing the content pane, the
  // fill matches the tab it belongs to.
  const geometry = (r: Rect) => {
    if (indicatorMode === "bar") {
      return isHorizontal
        ? { left: r.x + 12, top: r.y + r.h - 3, width: r.w - 24, height: 3 }
        : { left: r.x, top: r.y + 6, width: 3, height: r.h - 12 };
    }
    return { left: r.x, top: r.y, width: r.w, height: r.h };
  };

  // The element last placed — a fresh indicator (the variant switched away
  // and back) is placed, not animated, like the first one.
  const placed = useRef<HTMLSpanElement | null>(null);
  useIsoLayoutEffect(() => {
    const el = indicatorRef.current;
    if (!el || !rect) return;
    const target = geometry(rect);
    // The first placement is not a movement, so it is not animated — nothing
    // in this block moves on load, only in answer to a click or a keypress.
    const animate = placed.current === el && !prefersReducedMotion();
    // The pill glides on the Soft settle curve (DESIGN.md); the other
    // indicators keep their quicker power3.out.
    const slide =
      variant === "pill" ? "0.7s cubic-bezier(0.22, 1, 0.36, 1)" : `0.34s ${EASE_POWER3_OUT}`;
    el.style.transition = animate
      ? ["left", "top", "width", "height"]
          .map((property) => `${property} ${slide}`)
          .join(", ")
      : "none";
    el.style.left = `${target.left}px`;
    el.style.top = `${target.top}px`;
    el.style.width = `${target.width}px`;
    el.style.height = `${target.height}px`;
    el.style.opacity = "1";
    placed.current = el;
  }, [rect, isHorizontal, indicatorMode, variant]);

  // ---- The panel transition ------------------------------------------------
  // Enters from the side you moved toward, so the animation reports the move
  // rather than decorating it.
  const prevIndex = useRef(activeIndex);
  const mounted = useRef(false);
  const panelAnimation = useRef<Animation | null>(null);
  useEffect(() => {
    const el = contentRef.current;
    const direction = Math.sign(activeIndex - prevIndex.current) || 1;
    prevIndex.current = activeIndex;
    if (!el) return;
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    panelAnimation.current?.cancel();
    if (prefersReducedMotion()) {
      panelAnimation.current = el.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 200,
        easing: EASE_POWER1_OUT,
      });
      return;
    }
    const from = isHorizontal
      ? { x: direction * 18, y: 0 }
      : { x: 0, y: direction * 14 };
    panelAnimation.current = el.animate(
      [
        { opacity: 0, transform: `translate(${from.x}px, ${from.y}px)` },
        { opacity: 1, transform: "translate(0px, 0px)" },
      ],
      { duration: 340, easing: EASE_POWER3_OUT },
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeId]);

  // ---- Keyboard ------------------------------------------------------------
  // Arrow keys along the rail's own axis, Home/End to the ends. Selection
  // follows focus, which is the expected behaviour when every panel is
  // already rendered and switching costs nothing.
  const onKeyDown = (event: React.KeyboardEvent) => {
    const [next, previous] = isHorizontal
      ? ["ArrowRight", "ArrowLeft"]
      : ["ArrowDown", "ArrowUp"];
    let index = -1;
    if (event.key === next) index = (activeIndex + 1) % tabs.length;
    else if (event.key === previous)
      index = (activeIndex - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") index = 0;
    else if (event.key === "End") index = tabs.length - 1;
    if (index < 0) return;
    event.preventDefault();
    setActiveId(tabs[index].id);
    tabRefs.current[tabs[index].id]?.focus();
  };

  if (!tabs || tabs.length === 0) return null;

  return (
    <div
      className={cn(
        "w-full flex",
        // Vertical only splits into two columns once there is room for both;
        // horizontal is always stacked, rail over pane.
        isHorizontal ? "flex-col" : "flex-col md:flex-row",
        styles.container,
        className,
      )}
      style={style}
    >
      {/* Tab Rail */}
      <div
        ref={railRef}
        role="tablist"
        aria-orientation={orientation}
        onKeyDown={onKeyDown}
        {...(variant === "pill" ? containerProps : {})}
        className={cn(
          // `relative` makes the rail the offset parent the indicator is
          // measured against, and keeps it scrolling with the tabs.
          "relative w-full shrink-0 flex gap-1.5",
          isHorizontal
            ? // Tabs keep their natural width and scroll sideways rather than
              // squashing, so a long set stays readable. Scrollbar hidden
              // inline so the block stays copy-paste standalone.
              //
              // The scroll is declared as an arbitrary property rather than
              // the `overflow-x-auto` utility on purpose: docs sites (this one
              // included) routinely style `.overflow-x-auto` globally as the
              // markdown table wrapper — `display: block !important` — which
              // silently collapses this flex row into a stack.
              "flex-row [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            : "md:w-64 lg:w-72 flex-col",
          styles.menuBox,
        )}
      >
        {variant === "pill" && (
          <span
            ref={hoverPillRef}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
          />
        )}
        {indicatorMode && rect && (
          <span
            aria-hidden
            ref={indicatorRef}
            className={cn(
              "absolute left-0 top-0 opacity-0 pointer-events-none",
              styles.indicator,
            )}
          />
        )}

        {tabs.map((tab) => {
          const isActive = activeId === tab.id;
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              id={tabId(tab.id)}
              role="tab"
              type="button"
              aria-selected={isActive}
              aria-controls={panelId(tab.id)}
              data-pill={variant === "pill" ? "" : undefined}
              tabIndex={isActive ? 0 : -1}
              ref={(node) => {
                tabRefs.current[tab.id] = node;
              }}
              onClick={() => setActiveId(tab.id)}
              className={cn(
                "relative flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm transition-all duration-200 cursor-pointer active:scale-[0.98]",
                // Weight carries the state alongside colour, so the active tab
                // still reads as active to anyone who cannot separate the two.
                isActive ? "font-semibold" : "font-medium",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                theme.focus,
                isHorizontal
                  ? "shrink-0 justify-center"
                  : "w-full justify-start",
                isActive ? styles.activeTab : styles.inactiveTab,
                styles.tabExtra,
              )}
            >
              {Icon && (
                <Icon
                  className={cn(
                    "w-5 h-5 shrink-0",
                    isActive ? "opacity-100" : "opacity-70",
                  )}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              )}
              <span className="text-base tracking-tight">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Content Area */}
      <div
        role="tabpanel"
        id={panelId(activeTab.id)}
        aria-labelledby={tabId(activeTab.id)}
        tabIndex={0}
        className={cn(
          "flex-1 overflow-hidden",
          !bare && "min-h-[300px]",
          "focus-visible:outline-2 focus-visible:outline-offset-2",
          theme.focus,
          styles.contentBox,
          contentClassName,
        )}
      >
        <div ref={contentRef} className="w-full h-full flex flex-col">
          {!bare && (
          <div className="flex items-center gap-3 mb-6">
            {activeTab.icon && (
              <activeTab.icon
                className="w-7 h-7 text-foreground opacity-80"
                strokeWidth={2.5}
              />
            )}
            <h2 className="text-2xl md:text-3xl font-semibold text-foreground tracking-tight">
              {activeTab.label}
            </h2>
          </div>
          )}

          <div
            className={cn(
              "flex-1",
              !bare && "text-muted-foreground text-lg leading-relaxed",
            )}
          >
            {activeTab.content}
          </div>
        </div>
      </div>
    </div>
  );
}
