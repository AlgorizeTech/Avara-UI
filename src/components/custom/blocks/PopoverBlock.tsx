"use client";

import { arriveIn, prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";

/** Layout reads must land before paint, but useLayoutEffect warns on the server. */
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Soft settle, the house curve.
const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Side = "top" | "right" | "bottom" | "left";
type Align = "start" | "center" | "end";

// ==========================================
// 1. CONTEXT
// ==========================================
interface PopoverContextType {
  open: boolean;
  setOpen: (next: boolean | ((prev: boolean) => boolean)) => void;
  rootRef: RefObject<HTMLDivElement | null>;
  triggerRef: RefObject<HTMLDivElement | null>;
  triggerId: string;
  contentId: string;
}
const PopoverContext = createContext<PopoverContextType | undefined>(undefined);

function usePopoverContext(part: string) {
  const context = useContext(PopoverContext);
  if (!context) throw new Error(`${part} must be used within a Popover`);
  return context;
}

// ==========================================
// 2. ROOT
// ==========================================
export interface PopoverProps {
  children: React.ReactNode;
  /** Controlled open state. Pair it with `onOpenChange`. */
  open?: boolean;
  /** Initial state when uncontrolled. */
  defaultOpen?: boolean;
  /** Fires on every change: trigger press, outside press, Escape, an item with `closeOnSelect`. */
  onOpenChange?: (open: boolean) => void;
  className?: string;
}

/**
 * The root is a box exactly the size of the trigger, and the panel lives inside
 * it. Because the panel is positioned from that box by CSS, it follows the
 * trigger through scrolling, resizing and layout changes with no scroll
 * listeners and no document coordinates to go stale.
 */
export function Popover({
  children,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  className,
}: PopoverProps) {
  const [inner, setInner] = useState(defaultOpen);
  const controlled = openProp !== undefined;
  const open = controlled ? openProp : inner;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLDivElement>(null);
  const id = useId();

  const setOpen = useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      const value = typeof next === "function" ? next(open) : next;
      if (value === open) return;
      if (!controlled) setInner(value);
      onOpenChange?.(value);
    },
    [open, controlled, onOpenChange],
  );

  // An outside press or Escape closes it. Listening on the root's own document
  // keeps this working when the component renders inside an iframe.
  useEffect(() => {
    if (!open) return;
    const doc = rootRef.current?.ownerDocument ?? document;
    const onPress = (e: PointerEvent) => {
      const target = e.target as Node;
      if (rootRef.current?.contains(target)) return;
      // A portalled panel sits outside the root but still belongs to this popover.
      if ((target as Element).closest?.("[data-popover-portal]")) return;
      setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      triggerRef.current?.focus({ preventScroll: true });
    };
    doc.addEventListener("pointerdown", onPress);
    doc.addEventListener("keydown", onKey);
    return () => {
      doc.removeEventListener("pointerdown", onPress);
      doc.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  return (
    <PopoverContext.Provider
      value={{
        open,
        setOpen,
        rootRef,
        triggerRef,
        triggerId: `${id}-trigger`,
        contentId: `${id}-content`,
      }}
    >
      <div ref={rootRef} className={cn("relative inline-flex", className)}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
}

// ==========================================
// 3. TRIGGER
// ==========================================
export interface PopoverTriggerProps
  extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
}

export function PopoverTrigger({
  children,
  className,
  onClick,
  onKeyDown,
  asChild: _asChild,
  ...props
}: PopoverTriggerProps) {
  void _asChild;
  const { open, setOpen, triggerRef, triggerId, contentId } =
    usePopoverContext("PopoverTrigger");
  return (
    <div
      ref={triggerRef}
      id={triggerId}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={open}
      aria-controls={open ? contentId : undefined}
      data-state={open ? "open" : "closed"}
      className={cn(
        "inline-block cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60",
        className,
      )}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) setOpen((prev) => !prev);
      }}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.defaultPrevented) return;
        if (
          e.key === "Enter" ||
          e.key === " " ||
          (e.key === "ArrowDown" && !open)
        ) {
          e.preventDefault();
          setOpen((prev) => (e.key === "ArrowDown" ? true : !prev));
        }
      }}
      {...props}
    >
      {children}
    </div>
  );
}

// ==========================================
// 4. CONTENT
// ==========================================
export interface PopoverContentProps
  extends React.HTMLAttributes<HTMLDivElement> {
  side?: Side;
  align?: Align;
  /** Gap in pixels between the trigger and the panel. */
  sideOffset?: number;
  /**
   * Flip to the opposite side, slide back into view and cap the height when the
   * preferred placement would overflow the screen. Set false to pin the panel.
   */
  avoidCollisions?: boolean;
  /** Set false to keep the preferred side and only slide and cap the height to fit. */
  flip?: boolean;
  /** Minimum gap (px) kept between the panel and the screen edges. */
  collisionPadding?: number;
  /**
   * Render the panel in `document.body` so no scrolling or clipping ancestor
   * (a table wrapper, a card with `overflow: hidden`) can cut it off. It then
   * closes when the page scrolls, since it no longer travels with the trigger.
   */
  portal?: boolean;
}

const OPPOSITE: Record<Side, Side> = {
  top: "bottom",
  bottom: "top",
  left: "right",
  right: "left",
};

// Where the panel starts, relative to rest. Top and bottom panels rise 8px, the
// blur recipe's own offset; side panels slide in from the trigger's edge.
const ENTER_FROM: Record<Side, { x: number; y: number }> = {
  bottom: { x: 0, y: 8 },
  top: { x: 0, y: 8 },
  left: { x: 8, y: 0 },
  right: { x: -8, y: 0 },
};

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(value, Math.max(min, max)));

type Fit = { side: Side; x: number; y: number; maxHeight?: number };

/** Where the wrapper sits against the root box, by CSS alone. */
function anchorStyle(
  side: Side,
  align: Align,
  offset: number,
  fit: Fit,
): CSSProperties {
  const style: CSSProperties = {};
  let tx = "0px";
  let ty = "0px";
  if (side === "bottom") {
    style.top = "100%";
    style.marginTop = offset;
  } else if (side === "top") {
    style.bottom = "100%";
    style.marginBottom = offset;
  } else if (side === "right") {
    style.left = "100%";
    style.marginLeft = offset;
  } else {
    style.right = "100%";
    style.marginRight = offset;
  }
  if (side === "top" || side === "bottom") {
    if (align === "start") style.left = 0;
    if (align === "end") style.right = 0;
    if (align === "center") {
      style.left = "50%";
      tx = "-50%";
    }
  } else {
    if (align === "start") style.top = 0;
    if (align === "end") style.bottom = 0;
    if (align === "center") {
      style.top = "50%";
      ty = "-50%";
    }
  }
  style.transform = `translate(calc(${tx} + ${fit.x}px), calc(${ty} + ${fit.y}px))`;
  return style;
}

export function PopoverContent({
  side = "bottom",
  align = "center",
  sideOffset = 8,
  avoidCollisions = true,
  flip = true,
  collisionPadding = 8,
  portal = false,
  className,
  style,
  children,
  onKeyDown,
  ...props
}: PopoverContentProps) {
  const { open, setOpen, triggerRef, triggerId, contentId } =
    usePopoverContext("PopoverContent");
  const wrapRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const home = useMemo<Fit>(() => ({ side, x: 0, y: 0 }), [side]);
  const [fit, setFit] = useState<Fit>(home);
  const [ready, setReady] = useState(false);
  // Where the trigger sat when a portalled panel opened. The panel is then
  // anchored to a fixed box of this size, the same way it is to the root.
  const [box, setBox] = useState<DOMRect | null>(null);
  const placeable = !portal || box !== null;

  // The panel stays mounted while it blurs out, so `present` outlives `open`
  // by one animation. Adjusted while rendering, when `open` changes.
  const [present, setPresent] = useState(open);
  if (open && !present) setPresent(true);

  const place = useCallback(() => {
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    if (!panel || !trigger) return;
    if (!avoidCollisions) {
      setFit((prev) =>
        prev.side === side && prev.x === 0 && prev.y === 0 && !prev.maxHeight
          ? prev
          : home,
      );
      return;
    }
    const doc = trigger.ownerDocument;
    const win = doc.defaultView ?? window;
    const vw = doc.documentElement.clientWidth || win.innerWidth;
    const vh = doc.documentElement.clientHeight || win.innerHeight;
    const pad = collisionPadding;
    const t = trigger.getBoundingClientRect();
    // A scaled page (a docs preview) shrinks every rect but not the panel's own
    // pixels, so sizes are brought to screen pixels here and the results back.
    const k = trigger.offsetWidth > 0 ? t.width / trigger.offsetWidth : 1;
    const w = panel.offsetWidth * k;
    // The panel's uncapped height. The cap below only ever shrinks `maxHeight`.
    const h = (panel.scrollHeight + (panel.offsetHeight - panel.clientHeight)) * k;
    const gap = sideOffset * k;

    const room: Record<Side, number> = {
      top: t.top - pad - gap,
      bottom: vh - t.bottom - pad - gap,
      left: t.left - pad - gap,
      right: vw - t.right - pad - gap,
    };

    let next: Side = side;
    const vertical = side === "top" || side === "bottom";
    if (flip && room[side] < (vertical ? h : w) && room[OPPOSITE[side]] > room[side])
      next = OPPOSITE[side];
    // A beside-the-trigger panel rarely fits on a phone: use the full width above or below instead.
    if (!vertical && room[next] < w)
      next = room.bottom >= room.top ? "bottom" : "top";

    const onVertical = next === "top" || next === "bottom";
    let x = 0;
    let y = 0;
    if (onVertical) {
      const left =
        align === "start"
          ? t.left
          : align === "end"
            ? t.right - w
            : t.left + t.width / 2 - w / 2;
      x = (clamp(left, pad, vw - w - pad) - left) / k;
    } else {
      const top =
        align === "start"
          ? t.top
          : align === "end"
            ? t.bottom - h
            : t.top + t.height / 2 - h / 2;
      y = (clamp(top, pad, vh - h - pad) - top) / k;
    }
    // Cap to the room on the side it landed on and scroll the rest, so the
    // trigger is never covered.
    const maxHeight = (onVertical
      ? Math.max(120, room[next])
      : Math.max(120, vh - pad * 2)) / k;
    const capped = h / k > maxHeight ? maxHeight : undefined;
    setFit((prev) =>
      prev.side === next &&
      prev.x === x &&
      prev.y === y &&
      prev.maxHeight === capped
        ? prev
        : { side: next, x, y, maxHeight: capped },
    );
  }, [
    align,
    avoidCollisions,
    collisionPadding,
    flip,
    home,
    side,
    sideOffset,
    triggerRef,
  ]);

  // Measure while still hidden, so the first visible frame is already in the
  // right place. Placement is relative to the trigger, so it needs no scroll
  // listener: it only re-runs when the screen size changes.
  useIsoLayoutEffect(() => {
    if (!portal || !open) return;
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) setBox(rect);
  }, [portal, open, triggerRef]);

  // A portalled panel does not travel with the trigger, so scrolling closes it.
  useEffect(() => {
    if (!portal || !open) return;
    const doc = triggerRef.current?.ownerDocument ?? document;
    const onScroll = (e: Event) => {
      if (panelRef.current?.contains(e.target as Node)) return;
      setOpen(false);
    };
    doc.addEventListener("scroll", onScroll, true);
    return () => doc.removeEventListener("scroll", onScroll, true);
  }, [portal, open, setOpen, triggerRef]);

  useIsoLayoutEffect(() => {
    if (!open || !present || !placeable) return;
    place();
    setReady(true);
    const win =
      (triggerRef.current?.ownerDocument ?? document).defaultView ?? window;
    win.addEventListener("resize", place);
    return () => win.removeEventListener("resize", place);
  }, [open, present, place, placeable]);

  // Entrance: the panel blurs in as one piece, then its parts arrive top to
  // bottom, each row left to right. Focus moves into the panel with it.
  useIsoLayoutEffect(() => {
    const panel = panelRef.current;
    if (!ready || !open || !panel) return;
    panel.focus({ preventScroll: true });
    if (prefersReducedMotion() || typeof panel.animate !== "function") return;
    const from = ENTER_FROM[fit.side];
    panel.animate(
      [
        {
          opacity: 0,
          transform: `translate(${from.x}px, ${from.y}px) scale(0.97)`,
          filter: "blur(10px)",
        },
        {
          opacity: 1,
          transform: "translate(0, 0) scale(1)",
          filter: "blur(0px)",
        },
      ],
      { duration: 320, easing: SETTLE },
    );
    arriveIn(panel, 90, "", 1.7);
    // Once per opening, not on every reposition.
  }, [ready]);

  // Exit: a short blur-out, then unmount. Focus goes back to the trigger when
  // it was inside the panel.
  useEffect(() => {
    if (open || !present) return;
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    if (panel && trigger && panel.contains(panel.ownerDocument.activeElement)) {
      trigger.focus({ preventScroll: true });
    }
    const done = () => {
      setPresent(false);
      setReady(false);
      setBox(null);
      setFit(home);
    };
    if (
      !panel ||
      prefersReducedMotion() ||
      typeof panel.animate !== "function"
    ) {
      done();
      return;
    }
    const from = ENTER_FROM[fit.side];
    const leave = panel.animate(
      [
        {
          opacity: 1,
          transform: "translate(0, 0) scale(1)",
          filter: "blur(0px)",
        },
        {
          opacity: 0,
          transform: `translate(${from.x / 2}px, ${from.y / 2}px) scale(0.98)`,
          filter: "blur(6px)",
        },
      ],
      { duration: 160, easing: "ease-in", fill: "forwards" },
    );
    leave.onfinish = done;
    return () => leave.cancel();
  }, [open, present]);

  if (!present || !placeable) return null;

  const origin = `${OPPOSITE[fit.side]} ${align === "center" ? "center" : align === "start" ? "left" : "right"}`;

  const content = (
    <div
      ref={wrapRef}
      className={cn("absolute z-50", portal && "pointer-events-auto")}
      style={{
        ...anchorStyle(fit.side, align, sideOffset, fit),
        visibility: ready ? undefined : "hidden",
      }}
    >
      <div
        ref={panelRef}
        id={contentId}
        role="dialog"
        aria-labelledby={triggerId}
        tabIndex={-1}
        data-state={open ? "open" : "closed"}
        data-side={fit.side}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented) return;
          if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation();
            setOpen(false);
            triggerRef.current?.focus({ preventScroll: true });
            return;
          }
          // Up, Down, Home and End walk the items of a list.
          if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) return;
          const items = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>(
              "[data-popover-item]:not([disabled])",
            ),
          );
          if (items.length === 0) return;
          const at = items.indexOf(
            e.currentTarget.ownerDocument.activeElement as HTMLElement,
          );
          let to = 0;
          if (e.key === "ArrowDown") to = at < 0 ? 0 : (at + 1) % items.length;
          else if (e.key === "ArrowUp")
            to =
              at < 0
                ? items.length - 1
                : (at - 1 + items.length) % items.length;
          else if (e.key === "End") to = items.length - 1;
          e.preventDefault();
          items[to].focus({ preventScroll: true });
        }}
        className={cn(
          // A lit tray: no border, a near-invisible ring in the well colour and the
          // Tray shadow. Below sm the type and padding shrink to buy back height.
          // Width is a single class so an overriding `className="w-48"` wins at
          // every breakpoint.
          "w-72 max-w-[calc(100vw-1rem)] p-1.5 text-[13px] outline-none sm:p-2 sm:text-sm",
          "rounded-[1.75rem] bg-card text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60",
          "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
          fit.maxHeight &&
            "[overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          !open && "pointer-events-none",
          className,
        )}
        style={{ ...style, transformOrigin: origin, maxHeight: fit.maxHeight }}
        {...props}
      >
        {children}
      </div>
    </div>
  );

  if (!portal || !box) return content;
  // A docs preview scales the page it shows: the panel then opens in its scaled host.
  const host = triggerRef.current
    ?.closest<HTMLElement>("[data-overlay-boundary]")
    ?.querySelector<HTMLElement>(":scope > [data-overlay-host]");
  if (host) {
    const at = host.getBoundingClientRect();
    const k = host.offsetWidth > 0 ? at.width / host.offsetWidth : 1;
    return createPortal(
      <div
        data-popover-portal=""
        className="pointer-events-none absolute z-50"
        style={{ left: (box.left - at.left) / k, top: (box.top - at.top) / k, width: box.width / k, height: box.height / k }}
      >
        {content}
      </div>,
      host,
    );
  }
  return createPortal(
    <div
      data-popover-portal=""
      className="pointer-events-none fixed z-50"
      style={{ left: box.left, top: box.top, width: box.width, height: box.height }}
    >
      {content}
    </div>,
    document.body,
  );
}

// ==========================================
// 5. PARTS
// ==========================================
// Optional building blocks. Each marks its cells `data-arrive` / `data-row` so the
// panel's entrance plays top to bottom and each row left to right.

export interface PopoverHeaderProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  title: React.ReactNode;
  description?: React.ReactNode;
  /** A logo or face shown before the title. */
  leading?: React.ReactNode;
  /** Something right-aligned, such as a status chip. */
  trailing?: React.ReactNode;
}

export function PopoverHeader({
  title,
  description,
  leading,
  trailing,
  className,
  ...props
}: PopoverHeaderProps) {
  return (
    <div
      data-row=""
      className={cn("flex items-center gap-3 px-3 pb-2 pt-2.5", className)}
      {...props}
    >
      {leading && (
        <span data-arrive="" className="shrink-0">
          {leading}
        </span>
      )}
      <span data-arrive="" className="min-w-0 flex-1">
        <span className="block truncate text-sm font-semibold text-foreground sm:text-[15px]">
          {title}
        </span>
        {description && (
          <span className="block truncate text-[11px] text-muted-foreground sm:text-xs">
            {description}
          </span>
        )}
      </span>
      {trailing && (
        <span data-arrive="" className="shrink-0">
          {trailing}
        </span>
      )}
    </div>
  );
}

/** A small group label above a list, optionally with a count. */
export function PopoverLabel({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-arrive=""
      className={cn(
        "px-3 pb-1 pt-2 text-[11px] text-muted-foreground sm:text-xs",
        className,
      )}
      {...props}
    />
  );
}

/**
 * A group of items with one highlight that slides to the item under the pointer
 * or keyboard focus. Put `PopoverItem`s directly inside it.
 */
export function PopoverList({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  return (
    <div
      role="group"
      {...containerProps}
      className={cn("relative flex flex-col gap-0.5", className)}
      {...props}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
      />
      {children}
    </div>
  );
}

export interface PopoverItemProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "title"> {
  /** A logo, face or animated icon shown before the label. */
  leading?: React.ReactNode;
  label: React.ReactNode;
  description?: React.ReactNode;
  /** Right-aligned: a shortcut, a count, a check or a chip. */
  trailing?: React.ReactNode;
  /** Red text for a destructive action. */
  destructive?: boolean;
  /** Close the popover after this item is chosen. Default true. */
  closeOnSelect?: boolean;
  /** A tighter row for dense menus (column pickers, filters, row actions): 13 px label, no description line. */
  compact?: boolean;
}

export function PopoverItem({
  leading,
  label,
  description,
  trailing,
  destructive,
  closeOnSelect = true,
  compact,
  className,
  onClick,
  disabled,
  ...props
}: PopoverItemProps) {
  const { setOpen } = usePopoverContext("PopoverItem");
  return (
    <button
      type="button"
      data-pill=""
      data-row=""
      data-popover-item=""
      disabled={disabled}
      onClick={(e) => {
        onClick?.(e);
        if (closeOnSelect && !e.defaultPrevented) setOpen(false);
      }}
      className={cn(
        "relative z-10 flex w-full items-center rounded-[1.25rem] px-3 text-left outline-none",
        compact ? "gap-2.5 py-1.5" : "gap-3 py-2",
        "transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring/30 active:scale-[0.98]",
        "disabled:pointer-events-none disabled:opacity-55 motion-reduce:transition-none",
        destructive
          ? "text-destructive"
          : "text-foreground/80 hover:text-foreground focus-visible:text-foreground",
        className,
      )}
      {...props}
    >
      {leading && (
        <span
          data-arrive=""
          className={cn(
            "grid shrink-0 place-items-center",
            description ? "size-8 sm:size-9" : "size-5",
            compact && !description && "[&_svg]:size-4",
          )}
        >
          {leading}
        </span>
      )}
      <span data-arrive="" className="min-w-0 flex-1">
        <span className={cn("block truncate", compact ? "text-[13px] font-normal" : "text-[13px] font-medium sm:text-sm")}>
          {label}
        </span>
        {description && (
          <span className="block truncate text-[11px] font-normal text-muted-foreground sm:text-xs">
            {description}
          </span>
        )}
      </span>
      {trailing && (
        <span
          data-arrive=""
          className="shrink-0 text-[11px] text-muted-foreground sm:text-xs"
        >
          {trailing}
        </span>
      )}
    </button>
  );
}

/** A hairline between groups. Inset so it does not touch the panel edge. */
export function PopoverSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="separator"
      data-arrive=""
      className={cn("mx-3 my-1.5 h-px bg-border", className)}
      {...props}
    />
  );
}

/** A well at the foot of the panel, for a plan note or a secondary action. */
export function PopoverFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-arrive=""
      className={cn(
        "mt-1.5 rounded-[1.25rem] bg-[#F7F7F6] px-3 py-2.5 dark:bg-background/50",
        className,
      )}
      {...props}
    />
  );
}

/** Wraps any control so pressing it closes the popover. */
export function PopoverClose({
  children,
  onClick,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  const { setOpen } = usePopoverContext("PopoverClose");
  return (
    <span
      {...props}
      onClick={(e) => {
        onClick?.(e);
        setOpen(false);
      }}
    >
      {children}
    </span>
  );
}

export interface PopoverTabsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  tabs: { id: string; label: React.ReactNode }[];
  value: string;
  onValueChange: (id: string) => void;
}

/**
 * A panel-less switch for inside a popover: one pill slides to the active tab
 * and a fainter one follows the pointer. You render the content under it, keyed
 * on `value`.
 */
export function PopoverTabs({
  tabs,
  value,
  onValueChange,
  className,
  ...props
}: PopoverTabsProps) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [spot, setSpot] = useState<{ left: number; width: number } | null>(
    null,
  );
  const [placed, setPlaced] = useState(false);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (el) setSpot({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value, tabs]);

  // The first measurement fades in where it is; every later one slides.
  useEffect(() => {
    if (spot) setPlaced(true);
  }, [spot]);

  const move = (e: React.KeyboardEvent, index: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = tabs[(index + step + tabs.length) % tabs.length];
    onValueChange(next.id);
    refs.current[next.id]?.focus();
  };

  return (
    <div
      role="tablist"
      data-arrive=""
      {...containerProps}
      className={cn(
        "relative inline-flex max-w-full items-center rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50",
        className,
      )}
      {...props}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
        style={{
          left: spot?.left ?? 0,
          width: spot?.width ?? 0,
          opacity: spot ? 1 : 0,
          transition: placed ? "left 700ms, width 700ms" : "opacity 150ms",
        }}
      />
      {tabs.map((tab, i) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[tab.id] = el;
            }}
            type="button"
            role="tab"
            data-pill=""
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onValueChange(tab.id)}
            onKeyDown={(e) => move(e, i)}
            className={cn(
              "relative z-10 rounded-full px-4 py-1.5 text-[13px] font-medium outline-none transition-colors duration-500 focus-visible:ring-2 focus-visible:ring-ring/30 sm:text-sm",
              active
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
