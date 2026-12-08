"use client";

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal, useHoverPill } from "@/lib/animate";

// ==========================================
// TYPES AND LOOKUP TABLES
// ==========================================
export type ScrollAreaVariant = "default" | "well";
export type ScrollAreaOrientation = "vertical" | "horizontal" | "both";
/** The surface the area sits on: the edge fades melt into this colour. */
export type ScrollAreaGround = "card" | "background";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Scrollbar skins: the groove behind the thumb and the thumb itself. */
const bars: Record<ScrollAreaVariant, { track: string; thumb: string }> = {
  default: {
    track: "",
    thumb: "bg-foreground/25 group-hover/bar:bg-foreground/40",
  },
  well: {
    track: "bg-[#F7F7F6] dark:bg-background/50",
    thumb:
      "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
  },
};

const fades: Record<ScrollAreaGround, string> = {
  card: "from-card",
  background: "from-background",
};

/** Edge fades: where each sits and which way it melts. */
const edges = {
  top: "inset-x-0 top-0 h-7 bg-gradient-to-b",
  bottom: "inset-x-0 bottom-0 h-7 bg-gradient-to-t",
  left: "inset-y-0 left-0 w-7 bg-gradient-to-r",
  right: "inset-y-0 right-0 w-7 bg-gradient-to-l",
};

const INSET = 6;
const MIN_THUMB = 28;

type AxisState = {
  /** Thumb length and offset along the track, in px. */
  size: number;
  offset: number;
  /** True when the content overflows on this axis. */
  overflow: boolean;
  atStart: boolean;
  atEnd: boolean;
};

const EMPTY: AxisState = { size: 0, offset: 0, overflow: false, atStart: true, atEnd: true };

function measureAxis(scroll: number, view: number, total: number, corner: number): AxisState {
  const range = total - view;
  if (range <= 1) return EMPTY;
  const track = Math.max(0, view - INSET * 2 - corner);
  const size = Math.min(track, Math.max(MIN_THUMB, (view / total) * track));
  const offset = INSET + (scroll / range) * (track - size);
  return {
    size,
    offset,
    overflow: true,
    atStart: scroll <= 1,
    atEnd: scroll >= range - 1,
  };
}

// ==========================================
// SCROLL AREA
// ==========================================
export interface ScrollAreaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Skin of the scrollbar. `well` draws the groove and lifts the thumb like the house sliding pill. */
  variant?: ScrollAreaVariant;
  /** Which axes scroll. Default "vertical". */
  orientation?: ScrollAreaOrientation;
  /** Colour the edge fades melt into. Match the surface behind the area. */
  ground?: ScrollAreaGround;
  /** Fade the scrollbar out until the pointer is over the area or it scrolls. Default true. */
  autoHide?: boolean;
  /** Draw the scrollbar. Turn off for rails that scroll by touch, drag or tabs. Default true. */
  scrollbar?: boolean;
  /** Soft fades on the edges that still have content beyond them. Default true. */
  fade?: boolean;
  /** One highlight slides to the item under the pointer. Mark items `data-pill`. */
  hoverPill?: boolean;
  /** Item highlight classes, when `hoverPill` is on. */
  pillClassName?: string;
  /** Blur the `data-reveal` children in once, when the area first scrolls into view. Default true. */
  reveal?: boolean;
  /** Horizontal areas: a mouse wheel pans sideways, and is handed back to the page at either end. Default true. */
  wheelToHorizontal?: boolean;
  /** CSS scroll snapping. Give the items `snap-start` (or `snap-center`). */
  snap?: boolean;
  /** Classes for the element that wraps `children` inside the viewport (padding, gap, width). */
  contentClassName?: string;
}

/**
 * A scroll container with an overlay scrollbar: native scrolling underneath
 * (touch, wheel, keyboard and find-in-page all work), a slim draggable thumb
 * drawn on top, and soft fades on the edges that still hold more content.
 * The ref is the scrolling viewport; `className` styles the outer shell and
 * needs a height (or width) to constrain it.
 */
export const ScrollArea = forwardRef<HTMLDivElement, ScrollAreaProps>(
  (
    {
      children,
      variant = "default",
      orientation = "vertical",
      ground = "card",
      autoHide = true,
      scrollbar = true,
      fade = true,
      hoverPill = false,
      pillClassName,
      reveal = true,
      wheelToHorizontal = true,
      snap = false,
      className,
      contentClassName,
      ...props
    },
    ref,
  ) => {
    const rootRef = useRef<HTMLDivElement>(null);
    const viewportRef = useRef<HTMLDivElement | null>(null);
    const contentRef = useRef<HTMLDivElement>(null);
    const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const drag = useRef<{ axis: "x" | "y"; start: number; scroll: number } | null>(null);
    const [y, setY] = useState<AxisState>(EMPTY);
    const [x, setX] = useState<AxisState>(EMPTY);
    const [awake, setAwake] = useState(false);
    const [dragging, setDragging] = useState(false);
    const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

    const vertical = orientation !== "horizontal";
    const horizontal = orientation !== "vertical";

    useBlurReveal(rootRef, reveal);

    const setViewport = useCallback(
      (node: HTMLDivElement | null) => {
        viewportRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      },
      [ref],
    );

    const measure = useCallback(() => {
      const el = viewportRef.current;
      if (!el) return;
      const both = vertical && horizontal;
      if (vertical) {
        const next = measureAxis(el.scrollTop, el.clientHeight, el.scrollHeight, both ? 10 : 0);
        setY((prev) => (same(prev, next) ? prev : next));
      }
      if (horizontal) {
        const next = measureAxis(el.scrollLeft, el.clientWidth, el.scrollWidth, both ? 10 : 0);
        setX((prev) => (same(prev, next) ? prev : next));
      }
    }, [vertical, horizontal]);

    useLayoutEffect(() => {
      measure();
      const el = viewportRef.current;
      const content = contentRef.current;
      if (!el || typeof ResizeObserver === "undefined") return;
      const observer = new ResizeObserver(measure);
      observer.observe(el);
      if (content) observer.observe(content);
      return () => observer.disconnect();
    }, [measure]);

    const wake = useCallback(() => {
      setAwake(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setAwake(false), 900);
    }, []);

    useEffect(
      () => () => {
        if (hideTimer.current) clearTimeout(hideTimer.current);
      },
      [],
    );

    // Wheel to sideways pan. Native + non-passive, because React's onWheel is
    // passive and cannot stop the page from scrolling too.
    useEffect(() => {
      const el = viewportRef.current;
      if (!el || orientation !== "horizontal" || !wheelToHorizontal) return;
      const onWheel = (event: WheelEvent) => {
        if (event.ctrlKey || event.shiftKey || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
        const max = el.scrollWidth - el.clientWidth;
        if (max <= 1) return;
        const next = el.scrollLeft + event.deltaY;
        if (next < 0 && el.scrollLeft <= 0) return;
        if (next > max && el.scrollLeft >= max) return;
        event.preventDefault();
        el.scrollLeft = next;
      };
      el.addEventListener("wheel", onWheel, { passive: false });
      return () => el.removeEventListener("wheel", onWheel);
    }, [orientation, wheelToHorizontal]);

    const onScroll = (event: React.UIEvent<HTMLDivElement>) => {
      measure();
      wake();
      props.onScroll?.(event as unknown as React.UIEvent<HTMLDivElement>);
    };

    // Thumb drag and track click.
    const onBarDown = (axis: "x" | "y") => (event: React.PointerEvent<HTMLDivElement>) => {
      const el = viewportRef.current;
      if (!el) return;
      const state = axis === "y" ? y : x;
      const view = axis === "y" ? el.clientHeight : el.clientWidth;
      const total = axis === "y" ? el.scrollHeight : el.scrollWidth;
      const track = view - INSET * 2 - (vertical && horizontal ? 10 : 0);
      const rect = event.currentTarget.getBoundingClientRect();
      const point = axis === "y" ? event.clientY - rect.top : event.clientX - rect.left;
      const onThumb = point >= state.offset && point <= state.offset + state.size;
      if (!onThumb) {
        const ratio = (point - INSET - state.size / 2) / Math.max(1, track - state.size);
        const target = Math.min(1, Math.max(0, ratio)) * (total - view);
        el.scrollTo({ [axis === "y" ? "top" : "left"]: target, behavior: "smooth" });
        return;
      }
      event.currentTarget.setPointerCapture(event.pointerId);
      drag.current = { axis, start: axis === "y" ? event.clientY : event.clientX, scroll: axis === "y" ? el.scrollTop : el.scrollLeft };
      setDragging(true);
    };

    const onBarMove = (event: React.PointerEvent<HTMLDivElement>) => {
      const el = viewportRef.current;
      const d = drag.current;
      if (!el || !d) return;
      const view = d.axis === "y" ? el.clientHeight : el.clientWidth;
      const total = d.axis === "y" ? el.scrollHeight : el.scrollWidth;
      const state = d.axis === "y" ? y : x;
      const track = view - INSET * 2 - (vertical && horizontal ? 10 : 0);
      const delta = (d.axis === "y" ? event.clientY : event.clientX) - d.start;
      const next = d.scroll + (delta / Math.max(1, track - state.size)) * (total - view);
      if (d.axis === "y") el.scrollTop = next;
      else el.scrollLeft = next;
    };

    const onBarUp = () => {
      drag.current = null;
      setDragging(false);
    };

    const showBar = !autoHide || awake || dragging;
    const skin = bars[variant];

    const bar = (axis: "x" | "y", state: AxisState) => {
      if (!scrollbar || !state.overflow) return null;
      const isY = axis === "y";
      return (
        <div
          aria-hidden
          data-scrollbar={axis}
          onPointerDown={onBarDown(axis)}
          onPointerMove={onBarMove}
          onPointerUp={onBarUp}
          onPointerCancel={onBarUp}
          className={cn(
            "group/bar absolute z-20 touch-none select-none transition-[opacity,filter] duration-500 motion-reduce:transition-none",
            SOFT,
            isY ? "bottom-0 right-0 top-0 w-3" : "bottom-0 left-0 right-0 h-3",
            showBar ? "opacity-100 [filter:none]" : "pointer-events-none opacity-0 [filter:blur(3px)]",
          )}
        >
          {skin.track && (
            <span
              className={cn(
                "absolute rounded-full",
                skin.track,
                isY ? "bottom-1.5 right-0.5 top-1.5 w-1.5 group-hover/bar:w-2" : "bottom-0.5 left-1.5 right-1.5 h-1.5 group-hover/bar:h-2",
                "transition-[width,height] duration-500 motion-reduce:transition-none",
                SOFT,
              )}
            />
          )}
          <span
            className={cn(
              "absolute rounded-full transition-[width,height,background-color] duration-500 motion-reduce:transition-none",
              SOFT,
              skin.thumb,
              isY ? "right-0.5 w-1.5 group-hover/bar:w-2" : "bottom-0.5 h-1.5 group-hover/bar:h-2",
            )}
            style={
              isY
                ? { top: 0, height: state.size, transform: `translateY(${state.offset}px)` }
                : { left: 0, width: state.size, transform: `translateX(${state.offset}px)` }
            }
          />
        </div>
      );
    };

    const edge = (side: keyof typeof edges, show: boolean) => (
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute z-10 to-transparent transition-opacity duration-500 motion-reduce:transition-none",
          SOFT,
          edges[side],
          fades[ground],
          fade && show ? "opacity-100" : "opacity-0",
        )}
      />
    );

    return (
      <div
        ref={rootRef}
        data-reveal-root
        className={cn("relative overflow-hidden", className)}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") wake();
        }}
        onPointerMove={(event) => {
          if (event.pointerType === "mouse" && autoHide && !awake) wake();
        }}
        {...props}
        onScroll={undefined}
      >
        <div
          ref={setViewport}
          onScroll={onScroll}
          tabIndex={y.overflow || x.overflow ? 0 : undefined}
          className={cn(
            "size-full rounded-[inherit] outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
            orientation === "vertical" && "[overflow-y:auto] [overflow-x:hidden]",
            orientation === "horizontal" && "[overflow-x:auto] [overflow-y:hidden]",
            orientation === "both" && "[overflow:auto]",
            snap && (orientation === "horizontal" ? "snap-x snap-mandatory scroll-px-4" : orientation === "vertical" ? "snap-y snap-mandatory scroll-py-4" : "snap-both snap-mandatory"),
            "overscroll-contain",
          )}
        >
          <div
            ref={contentRef}
            {...(hoverPill ? containerProps : {})}
            className={cn("relative", horizontal ? "w-max min-w-full" : "w-full", contentClassName)}
          >
            {hoverPill && (
              <span
                ref={pillRef}
                aria-hidden
                className={cn(
                  "pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0",
                  pillClassName,
                )}
              />
            )}
            {children}
          </div>
        </div>

        {vertical && edge("top", !y.atStart)}
        {vertical && edge("bottom", !y.atEnd)}
        {horizontal && edge("left", !x.atStart)}
        {horizontal && edge("right", !x.atEnd)}

        {vertical && bar("y", y)}
        {horizontal && bar("x", x)}
      </div>
    );
  },
);
ScrollArea.displayName = "ScrollArea";

function same(a: AxisState, b: AxisState) {
  return (
    a.overflow === b.overflow &&
    a.atStart === b.atStart &&
    a.atEnd === b.atEnd &&
    Math.abs(a.size - b.size) < 0.5 &&
    Math.abs(a.offset - b.offset) < 0.5
  );
}

/** @deprecated Use `ScrollArea`. The old `color`, `hideTrack` and `variant` values are gone. */
export const ScrollAreaBlock = ScrollArea;

// ==========================================
// SCROLL AREA TABS
// ==========================================
export interface ScrollAreaTab {
  value: string;
  label: string;
  /** A logo or image URL shown before the label. */
  logo?: string;
}

export interface ScrollAreaTabsProps {
  tabs: ScrollAreaTab[];
  value: string;
  onValueChange: (value: string) => void;
  className?: string;
  "aria-label"?: string;
}

/**
 * A row of tabs that scrolls sideways when it does not fit. One pill slides to
 * the active tab, a fainter one follows the pointer, and the active tab is
 * brought into view.
 */
export function ScrollAreaTabs({
  tabs,
  value,
  onValueChange,
  className,
  "aria-label": label,
}: ScrollAreaTabsProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const place = () => {
      const node = refs.current[value];
      if (node) setBox({ left: node.offsetLeft, width: node.offsetWidth });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [value, tabs]);

  useEffect(() => {
    const scroller = viewport.current;
    const node = refs.current[value];
    if (!scroller || !node) return;
    const left = node.offsetLeft - (scroller.clientWidth - node.offsetWidth) / 2;
    scroller.scrollTo({ left, behavior: "smooth" });
  }, [value]);

  const move = (event: React.KeyboardEvent, index: number) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const next = tabs[(index + step + tabs.length) % tabs.length];
    onValueChange(next.value);
    refs.current[next.value]?.focus();
  };

  return (
    <ScrollArea
      ref={viewport}
      orientation="horizontal"
      scrollbar={false}
      hoverPill
      pillClassName="rounded-full"
      ground="background"
      contentClassName="p-1"
      className={cn("rounded-full bg-[#F7F7F6] dark:bg-background/50", className)}
    >
      <div role="tablist" aria-label={label} className="flex w-max gap-0.5">
        {box && (
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute inset-y-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
              "transition-[left,width] duration-700 motion-reduce:transition-none",
              SOFT,
            )}
            style={{ left: box.left, width: box.width }}
          />
        )}
        {tabs.map((tab, index) => {
          const active = tab.value === value;
          return (
            <button
              key={tab.value}
              ref={(node) => {
                refs.current[tab.value] = node;
              }}
              type="button"
              role="tab"
              data-pill
              aria-selected={active}
              tabIndex={active ? 0 : -1}
              onClick={() => onValueChange(tab.value)}
              onKeyDown={(event) => move(event, index)}
              className={cn(
                "relative z-10 inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-3.5 text-xs font-medium transition-colors duration-500 sm:text-sm",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.logo && <img src={tab.logo} alt="" className="size-4 shrink-0 object-contain" />}
              {tab.label}
            </button>
          );
        })}
      </div>
    </ScrollArea>
  );
}
