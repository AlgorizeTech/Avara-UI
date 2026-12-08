"use client";

import { cn } from "@/lib/utils";
import {
  GripHorizontalIcon,
  GripVerticalIcon,
} from "@/components/custom/ui/animated-icons";
import React, {
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useImperativeHandle,
  useRef,
} from "react";

// ==========================================
// 1. TYPES AND STYLE TABLES
// ==========================================
export type ResizableDirection = "horizontal" | "vertical";
/** `cards`: soft-well panels with a gutter between. `seamless`: one flat surface, panels only divided by the grip. */
export type ResizableVariant = "cards" | "seamless";

const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const GLIDE_MS = 700;

/** Every colour, radius and shadow of the component lives here. */
const SURFACES: Record<
  ResizableVariant,
  { group: string; panel: string; gutter: Record<ResizableDirection, string> }
> = {
  cards: {
    group:
      "p-2 rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    panel: "rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50",
    gutter: { horizontal: "w-3", vertical: "h-3" },
  },
  seamless: {
    group:
      "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    panel: "",
    gutter: { horizontal: "w-2", vertical: "h-2" },
  },
};

const CHIP_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

interface GroupContext {
  direction: ResizableDirection;
  variant: ResizableVariant;
  emit: () => void;
}
const ResizableContext = createContext<GroupContext | null>(null);

function useGroup() {
  const context = useContext(ResizableContext);
  if (!context) throw new Error("Must be used within a ResizablePanelGroup");
  return context;
}

// ==========================================
// 2. LAYOUT ENGINE (writes straight to the DOM, no re-renders while dragging)
// ==========================================
const reducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const num = (el: HTMLElement, key: string, fallback: number) => {
  const v = parseFloat(el.dataset[key] ?? "");
  return Number.isFinite(v) ? v : fallback;
};

const limits = (el: HTMLElement) => ({
  min: num(el, "min", 0),
  max: num(el, "max", 100),
  collapsible: el.dataset.collapsible === "true",
  collapsed: num(el, "collapsedSize", 0),
});

const panelsOf = (group: HTMLElement) =>
  Array.from(group.children).filter((c): c is HTMLElement =>
    c.hasAttribute("data-panel"),
  );

const sizeOf = (el: HTMLElement) => num(el, "size", 50);

/** Sets a panel's size and keeps the neighbouring separator's aria value in step. */
function write(el: HTMLElement, size: number) {
  const { collapsible, collapsed } = limits(el);
  el.dataset.size = String(size);
  el.style.flexGrow = String(size);
  el.dataset.collapsed = String(collapsible && size <= collapsed + 0.01);
  const handle = el.nextElementSibling;
  if (handle?.getAttribute("role") === "separator") {
    handle.setAttribute("aria-valuenow", String(Math.round(size)));
  }
}

const glideTimers = new WeakMap<HTMLElement, number>();

/** Eases the next size change instead of snapping. `blur` adds the focus-pull on the panel content. */
function glide(els: HTMLElement[], blur: boolean) {
  if (reducedMotion()) return;
  for (const el of els) {
    window.clearTimeout(glideTimers.get(el));
    el.style.transition = `flex-grow ${GLIDE_MS}ms ${SOFT}`;
    glideTimers.set(
      el,
      window.setTimeout(() => {
        el.style.transition = "";
      }, GLIDE_MS + 40),
    );
    if (blur) {
      el.querySelector(":scope > [data-panel-content]")?.animate(
        [
          { filter: "blur(4px)", opacity: 0.55 },
          { filter: "blur(0px)", opacity: 1 },
        ],
        { duration: GLIDE_MS * 0.8, easing: SOFT },
      );
    }
  }
}

function stopGlide(els: HTMLElement[]) {
  for (const el of els) {
    window.clearTimeout(glideTimers.get(el));
    el.style.transition = "";
  }
}

/** Where the previous panel of a pair may end up, honouring both panels' limits and snap-to-collapse. */
function resolve(
  prev: HTMLElement,
  next: HTMLElement,
  raw: number,
  total: number,
) {
  const p = limits(prev);
  const n = limits(next);
  const lo = Math.max(p.min, total - n.max);
  const hi = Math.max(lo, Math.min(p.max, total - n.min));
  if (p.collapsible && raw < lo / 2) return p.collapsed;
  if (n.collapsible && total - raw < (total - hi) / 2) return total - n.collapsed;
  return Math.min(hi, Math.max(lo, raw));
}

function applyPair(
  prev: HTMLElement,
  next: HTMLElement,
  raw: number,
  total: number,
) {
  const size = resolve(prev, next, raw, total);
  write(prev, size);
  write(next, total - size);
}

// ==========================================
// 3. PANEL GROUP
// ==========================================
export interface ResizablePanelGroupHandle {
  /** Current sizes, one number per panel, in order. They add up to 100. */
  getLayout: () => number[];
  /** Glides every panel to the given sizes. Pass one number per panel. */
  setLayout: (sizes: number[]) => void;
  /** Glides every panel back to its `defaultSize`. */
  reset: () => void;
}

export interface ResizablePanelGroupProps
  extends React.HTMLAttributes<HTMLDivElement> {
  direction?: ResizableDirection;
  variant?: ResizableVariant;
  /** Called once a drag, key press or `setLayout` settles, with the new sizes. */
  onLayout?: (sizes: number[]) => void;
}

export const ResizablePanelGroup = forwardRef<
  ResizablePanelGroupHandle,
  ResizablePanelGroupProps
>(function ResizablePanelGroup(
  { direction = "horizontal", variant, onLayout, className, children, ...props },
  ref,
) {
  const rootRef = useRef<HTMLDivElement>(null);
  const parent = useContext(ResizableContext);
  const nested = parent !== null;
  const skin = variant ?? parent?.variant ?? "cards";
  const onLayoutRef = useRef(onLayout);
  onLayoutRef.current = onLayout;

  const read = () => panelsOf(rootRef.current!).map(sizeOf);
  const emit = () => onLayoutRef.current?.(read());

  useImperativeHandle(ref, () => ({
    getLayout: read,
    setLayout: (sizes) => {
      const panels = panelsOf(rootRef.current!);
      const sum = sizes.reduce((a, b) => a + b, 0);
      if (panels.length !== sizes.length || sum <= 0) return;
      glide(panels, true);
      panels.forEach((el, i) => write(el, (sizes[i] / sum) * 100));
      emit();
    },
    reset: () => {
      const panels = panelsOf(rootRef.current!);
      glide(panels, true);
      panels.forEach((el) => write(el, num(el, "defaultSize", 50)));
      emit();
    },
  }));

  // First load: panels and grips blur in one after another, top to bottom, left to right.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || nested || reducedMotion()) return;
    const parts = root.querySelectorAll<HTMLElement>(
      "[data-panel-content], [data-resizable-handle]",
    );
    const anims = Array.from(parts).map((el, i) =>
      el.animate(
        [
          {
            opacity: 0,
            filter: "blur(8px)",
            transform: el.hasAttribute("data-panel-content")
              ? "translateY(8px)"
              : "none",
          },
          { opacity: 1, filter: "blur(0px)", transform: "none" },
        ],
        {
          duration: 450,
          delay: Math.min(i, 8) * 60,
          easing: "cubic-bezier(0.215, 0.61, 0.355, 1)",
          fill: "backwards",
        },
      ),
    );
    return () => anims.forEach((a) => a.cancel());
  }, [nested]);

  return (
    <ResizableContext.Provider value={{ direction, variant: skin, emit }}>
      <div
        ref={rootRef}
        role="group"
        data-resizable-group
        data-direction={direction}
        className={cn(
          "flex h-full w-full min-h-0 min-w-0",
          direction === "horizontal" ? "flex-row" : "flex-col",
          nested ? "" : cn("overflow-hidden", SURFACES[skin].group),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </ResizableContext.Provider>
  );
});

// ==========================================
// 4. PANEL
// ==========================================
export interface ResizablePanelProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Percentage of the group the panel starts at. */
  defaultSize?: number;
  /** Smallest size, as a percentage of the group. A collapsible panel defaults to 10. */
  minSize?: number;
  /** Largest size, as a percentage of the group. */
  maxSize?: number;
  /** Dragging past half of `minSize` snaps the panel shut. Drag back past it to open. */
  collapsible?: boolean;
  /** Size a collapsed panel rests at. Defaults to 0. */
  collapsedSize?: number;
}

export function ResizablePanel({
  defaultSize = 50,
  minSize,
  maxSize = 100,
  collapsible = false,
  collapsedSize = 0,
  className,
  children,
  ...props
}: ResizablePanelProps) {
  const { variant } = useGroup();

  return (
    <div
      data-panel
      data-size={defaultSize}
      data-default-size={defaultSize}
      data-min={minSize ?? (collapsible ? 10 : 0)}
      data-max={maxSize}
      data-collapsible={collapsible}
      data-collapsed-size={collapsedSize}
      data-collapsed={collapsible && defaultSize <= collapsedSize}
      style={{ flex: `${defaultSize} 1 0%` }}
      className={cn(
        "group/panel relative min-h-0 min-w-0 overflow-hidden",
        SURFACES[variant].panel,
        // A panel that only holds a nested group stays transparent: the inner panels are the wells.
        "has-[>[data-panel-content]>[data-resizable-group]]:rounded-none has-[>[data-panel-content]>[data-resizable-group]]:bg-transparent",
        className,
      )}
      {...props}
    >
      <div
        data-panel-content
        className="h-full w-full transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-data-[collapsed=true]/panel:pointer-events-none group-data-[collapsed=true]/panel:opacity-0"
      >
        {children}
      </div>
    </div>
  );
}

// ==========================================
// 5. RESIZE HANDLE
// ==========================================
export interface ResizableHandleProps
  extends React.HTMLAttributes<HTMLDivElement> {
  /** Shows a raised grip chip on the divider. Without it the divider is a slim pill. */
  withHandle?: boolean;
}

export function ResizableHandle({
  withHandle = false,
  className,
  "aria-label": ariaLabel = "Resize panels",
  ...props
}: ResizableHandleProps) {
  const { direction, variant, emit } = useGroup();
  const horizontal = direction === "horizontal";
  const handleRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    prev: HTMLElement;
    next: HTMLElement;
    pos: number;
    start: number;
    total: number;
    pixels: number;
    sign: number;
  } | null>(null);

  const pair = () => {
    const h = handleRef.current;
    const prev = h?.previousElementSibling as HTMLElement | null;
    const next = h?.nextElementSibling as HTMLElement | null;
    if (!prev?.hasAttribute("data-panel") || !next?.hasAttribute("data-panel"))
      return null;
    return { prev, next };
  };

  // Tell assistive tech where the divider starts.
  useEffect(() => {
    const p = pair();
    if (p) handleRef.current?.setAttribute("aria-valuenow", String(Math.round(sizeOf(p.prev))));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const p = pair();
    if (!p) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.focus({ preventScroll: true });
    stopGlide([p.prev, p.next]);
    const a = p.prev.getBoundingClientRect();
    const b = p.next.getBoundingClientRect();
    const rtl =
      horizontal && getComputedStyle(e.currentTarget).direction === "rtl";
    drag.current = {
      ...p,
      pos: horizontal ? e.clientX : e.clientY,
      start: sizeOf(p.prev),
      total: sizeOf(p.prev) + sizeOf(p.next),
      pixels: horizontal ? a.width + b.width : a.height + b.height,
      sign: rtl ? -1 : 1,
    };
    e.currentTarget.dataset.dragging = "true";
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.pixels <= 0) return;
    const delta = ((horizontal ? e.clientX : e.clientY) - d.pos) * d.sign;
    applyPair(d.prev, d.next, d.start + (delta / d.pixels) * d.total, d.total);
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    delete e.currentTarget.dataset.dragging;
    if (e.currentTarget.hasPointerCapture(e.pointerId))
      e.currentTarget.releasePointerCapture(e.pointerId);
    emit();
  };

  /** Double-click: the two panels around the divider go back to their defaults. */
  const onDoubleClick = () => {
    const p = pair();
    if (!p) return;
    const total = sizeOf(p.prev) + sizeOf(p.next);
    const a = num(p.prev, "defaultSize", 50);
    const b = num(p.next, "defaultSize", 50);
    glide([p.prev, p.next], true);
    applyPair(p.prev, p.next, (a / (a + b)) * total, total);
    emit();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const p = pair();
    if (!p) return;
    const total = sizeOf(p.prev) + sizeOf(p.next);
    const step = e.shiftKey ? 10 : 2;
    const rtl = horizontal && getComputedStyle(e.currentTarget).direction === "rtl";
    const back = horizontal ? (rtl ? "ArrowRight" : "ArrowLeft") : "ArrowUp";
    const forward = horizontal ? (rtl ? "ArrowLeft" : "ArrowRight") : "ArrowDown";
    let raw: number | null = null;
    let blur = false;

    if (e.key === back) raw = sizeOf(p.prev) - step;
    else if (e.key === forward) raw = sizeOf(p.prev) + step;
    else if (e.key === "Home") (raw = 0), (blur = true);
    else if (e.key === "End") (raw = total), (blur = true);
    else if (e.key === "Enter") {
      // Toggle whichever neighbour can collapse: open it to its default, or shut it.
      const target = limits(p.prev).collapsible
        ? p.prev
        : limits(p.next).collapsible
          ? p.next
          : null;
      if (!target) return;
      const shut = target.dataset.collapsed !== "true";
      const open = Math.min(num(target, "defaultSize", 50), total);
      const wanted = shut ? limits(target).collapsed : open;
      raw = target === p.prev ? wanted : total - wanted;
      blur = true;
    }
    if (raw === null) return;
    e.preventDefault();
    glide([p.prev, p.next], blur);
    applyPair(p.prev, p.next, raw, total);
    emit();
  };

  const Grip = horizontal ? GripVerticalIcon : GripHorizontalIcon;

  return (
    <div
      ref={handleRef}
      role="separator"
      tabIndex={0}
      aria-label={ariaLabel}
      aria-orientation={horizontal ? "vertical" : "horizontal"}
      aria-valuemin={0}
      aria-valuemax={100}
      data-resizable-handle
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onDoubleClick={onDoubleClick}
      onKeyDown={onKeyDown}
      className={cn(
        "group/handle relative z-10 flex shrink-0 touch-none select-none items-center justify-center outline-none",
        horizontal ? "cursor-col-resize" : "cursor-row-resize",
        SURFACES[variant].gutter[direction],
        // A wider invisible target keeps the slim divider easy to grab, also on touch.
        horizontal
          ? "before:absolute before:inset-y-0 before:-inset-x-2 before:content-['']"
          : "before:absolute before:inset-x-0 before:-inset-y-2 before:content-['']",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none rounded-full bg-foreground/15 transition-[height,width,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          "group-hover/handle:bg-primary/40 group-data-[dragging=true]/handle:bg-primary/60",
          "group-focus-visible/handle:ring-4 group-focus-visible/handle:ring-ring/30",
          horizontal
            ? "h-8 w-1 group-hover/handle:h-12 group-focus-visible/handle:h-12 group-data-[dragging=true]/handle:h-14"
            : "h-1 w-8 group-hover/handle:w-12 group-focus-visible/handle:w-12 group-data-[dragging=true]/handle:w-14",
        )}
      />
      {withHandle && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute grid size-6 place-items-center rounded-full bg-card text-muted-foreground",
            CHIP_SHADOW,
            "transition-[transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            "group-hover/handle:scale-110 group-hover/handle:text-foreground group-data-[dragging=true]/handle:scale-95 group-data-[dragging=true]/handle:text-primary",
          )}
        >
          <Grip className="size-3.5" />
        </span>
      )}
    </div>
  );
}
