"use client";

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
} from "react";
import { createPortal } from "react-dom";

/**
 * Positioning has to happen before the browser paints, or the tooltip shows up
 * at its placeholder coordinates for one frame and then jumps into place.
 */
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ==========================================
// 1. TYPES, SKINS AND MOTION CONSTANTS
// ==========================================
type Side = "top" | "right" | "bottom" | "left";
type Align = "start" | "center" | "end";

/** The skin of the one tooltip structure. */
export type TooltipVariant = "default" | "inverted";

const SURFACES: Record<TooltipVariant, string> = {
  default:
    "bg-card text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
  inverted:
    "bg-foreground text-background shadow-[0_1px_2px_rgba(0,0,0,0.08),0_12px_32px_-16px_rgba(0,0,0,0.35)]",
};

/** Icon badge, secondary text and key chips, per skin. */
const PARTS: Record<TooltipVariant, { icon: string; muted: string; key: string }> = {
  default: {
    icon: "bg-[#F7F7F6] dark:bg-background/50 text-foreground",
    muted: "text-muted-foreground",
    key: "bg-[#F7F7F6] dark:bg-background/50 text-muted-foreground",
  },
  inverted: {
    icon: "bg-background/15 text-background",
    muted: "text-background/65",
    key: "bg-background/15 text-background/80",
  },
};

const OPPOSITE: Record<Side, Side> = { top: "bottom", bottom: "top", left: "right", right: "left" };
/** Where an entrance starts, nudged toward the trigger it grows out of. */
const FROM: Record<Side, [number, number]> = { top: [0, 6], bottom: [0, -6], left: [6, 0], right: [-6, 0] };
const ORIGIN: Record<Side, string> = { top: "50% 100%", bottom: "50% 0%", left: "100% 50%", right: "0% 50%" };

const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const VIEWPORT_PAD = 8;
const ARROW_INSET = 14;
const TOUCH_HOLD_MS = 2200;

// ==========================================
// 2. GROUP (the provider): shared delay and the glide between tooltips
// ==========================================
interface GroupState {
  /** When the last tooltip closed, so a neighbour opens at once and glides. */
  closedAt: number;
  /** Where that tooltip sat (viewport pixels), the glide's starting point. */
  at: { left: number; top: number } | null;
}

interface GroupContextType {
  delayDuration: number;
  skipDelayDuration: number;
  state: GroupState;
}

const defaultGroup: GroupContextType = {
  delayDuration: 200,
  skipDelayDuration: 300,
  state: { closedAt: 0, at: null },
};
const GroupContext = createContext<GroupContextType>(defaultGroup);

const now = () => (typeof performance !== "undefined" ? performance.now() : Date.now());
const isWarm = (g: GroupContextType) => g.state.at !== null && now() - g.state.closedAt < g.skipDelayDuration;

export interface TooltipProviderProps {
  children: React.ReactNode;
  /** How long a first hover waits before opening, in ms. */
  delayDuration?: number;
  /** After a tooltip closes, a neighbour opened within this window shows at once and glides over from it. */
  skipDelayDuration?: number;
}

export function TooltipProvider({
  children,
  delayDuration = 200,
  skipDelayDuration = 300,
}: TooltipProviderProps) {
  const [state] = useState<GroupState>(() => ({ closedAt: 0, at: null }));
  const value = useMemo(
    () => ({ delayDuration, skipDelayDuration, state }),
    [delayDuration, skipDelayDuration, state],
  );
  return <GroupContext.Provider value={value}>{children}</GroupContext.Provider>;
}

// ==========================================
// 3. TOOLTIP ROOT (state)
// ==========================================
interface TooltipContextType {
  open: boolean;
  setOpen: (open: boolean) => void;
  delayDuration: number;
  /** The element the tooltip points at, held in state so content can position itself without reading a ref. */
  trigger: HTMLElement | null;
  setTrigger: (el: HTMLElement | null) => void;
  contentId: string;
}
const TooltipContext = createContext<TooltipContextType | undefined>(undefined);

export interface TooltipProps {
  children: React.ReactNode;
  /** Milliseconds before it opens. Defaults to the provider's value (200). */
  delayDuration?: number;
}

export function Tooltip({ children, delayDuration }: TooltipProps) {
  const group = useContext(GroupContext);
  const [open, setOpenState] = useState(false);
  const [trigger, setTrigger] = useState<HTMLElement | null>(null);
  const contentId = useId();

  const setOpen = useCallback(
    (next: boolean) => {
      setOpenState((prev) => {
        if (prev && !next) group.state.closedAt = now();
        return next;
      });
    },
    [group],
  );

  const value = useMemo(
    () => ({
      open,
      setOpen,
      delayDuration: delayDuration ?? group.delayDuration,
      trigger,
      setTrigger,
      contentId,
    }),
    [open, setOpen, delayDuration, group.delayDuration, trigger, contentId],
  );

  return <TooltipContext.Provider value={value}>{children}</TooltipContext.Provider>;
}

// ==========================================
// 4. TRIGGER
// ==========================================
export interface TooltipTriggerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Point at the child element itself instead of a wrapper box (the wrapper stops generating a box). */
  asChild?: boolean;
}

const FOCUSABLE = "a[href],button,input,select,textarea,summary,[tabindex]";

export function TooltipTrigger({ children, className, asChild = false, ...props }: TooltipTriggerProps) {
  const ctx = useContext(TooltipContext);
  const group = useContext(GroupContext);
  if (!ctx) throw new Error("TooltipTrigger must be used within a Tooltip");

  const { open, setOpen, delayDuration, setTrigger, contentId } = ctx;
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clear = () => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  };
  const show = (delay: number) => {
    clear();
    if (delay <= 0) setOpen(true);
    else timer.current = setTimeout(() => setOpen(true), delay);
  };
  const hide = () => {
    clear();
    setOpen(false);
  };
  useEffect(() => clear, []);

  // The anchor is the wrapper, or its only child when `asChild`. A trigger that
  // holds nothing focusable becomes a tab stop itself, so keyboard users reach it.
  const tabIndexProp = props.tabIndex;
  const refCallback = useCallback(
    (el: HTMLDivElement | null) => {
      if (el && !asChild && tabIndexProp === undefined && !el.querySelector(FOCUSABLE)) el.tabIndex = 0;
      setTrigger(asChild ? ((el?.firstElementChild as HTMLElement | null) ?? el) : el);
    },
    [asChild, setTrigger, tabIndexProp],
  );

  return (
    <div
      ref={refCallback}
      className={cn(asChild ? "contents" : "inline-block", className)}
      aria-describedby={open ? contentId : undefined}
      {...props}
      onPointerEnter={(e) => {
        props.onPointerEnter?.(e);
        if (e.pointerType === "touch") {
          // No hover on touch: a tap shows it briefly, then it steps away.
          show(0);
          timer.current = setTimeout(() => setOpen(false), TOUCH_HOLD_MS);
        } else {
          show(isWarm(group) ? 0 : delayDuration);
        }
      }}
      onPointerLeave={(e) => {
        props.onPointerLeave?.(e);
        if (e.pointerType !== "touch") hide();
      }}
      onPointerDown={(e) => {
        props.onPointerDown?.(e);
        if (e.pointerType !== "touch") hide();
      }}
      onFocus={(e) => {
        props.onFocus?.(e);
        // Only keyboard focus opens it; a click that focuses a button must not.
        let visible = true;
        try {
          visible = (e.target as HTMLElement).matches(":focus-visible");
        } catch {
          /* old engines: fall back to opening */
        }
        if (visible) show(0);
      }}
      onBlur={(e) => {
        props.onBlur?.(e);
        hide();
      }}
      onKeyDown={(e) => {
        props.onKeyDown?.(e);
        if (e.key === "Escape") hide();
      }}
    >
      {children}
    </div>
  );
}

// ==========================================
// 5. CONTENT (portal, placement, motion)
// ==========================================
export interface TooltipContentProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  side?: Side;
  align?: Align;
  /** Gap in px between the trigger and the tooltip. */
  sideOffset?: number;
  /** `default` is a white card lit by shadow; `inverted` is the dark pill. */
  variant?: TooltipVariant;
  /** A small pointer toward the trigger. */
  showArrow?: boolean;
  arrowClassName?: string;
  /** Turn the blur entrance off. Legacy string values still count as on. */
  animated?: boolean | "pull-out" | "staggered" | "expand" | "pop";
  /** @deprecated Rich content always cascades in. */
  staggered?: boolean;
  /** @deprecated Removed; kept so older call sites still compile. */
  expand?: boolean;
  /** A bold first line, with an optional icon badge beside it. */
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Shorthand for `description`. */
  des?: React.ReactNode;
  icon?: React.ReactNode;
  iconClassName?: string;
  /** Keys as key chips, e.g. `"⌘K"` or `["⌘", "K"]`. */
  shortcut?: string | string[];
}

interface ContentContextType {
  side: Side;
  variant: TooltipVariant;
}
const ContentContext = createContext<ContentContextType | null>(null);

const ARROW_SIDE: Record<Side, string> = {
  top: "-bottom-[5px] -translate-x-1/2 [left:var(--tt-arrow)]",
  bottom: "-top-[5px] -translate-x-1/2 [left:var(--tt-arrow)]",
  left: "-right-[5px] -translate-y-1/2 [top:var(--tt-arrow)]",
  right: "-left-[5px] -translate-y-1/2 [top:var(--tt-arrow)]",
};

export type TooltipArrowProps = React.HTMLAttributes<HTMLSpanElement>;

/** The pointer. `TooltipContent` draws it for `showArrow`; it only inherits the surface colour. */
export function TooltipArrow({ className, ...props }: TooltipArrowProps) {
  const content = useContext(ContentContext);
  const side = content?.side ?? "top";
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute size-2.5 rotate-45 rounded-[2px] bg-inherit", ARROW_SIDE[side], className)}
      {...props}
    />
  );
}

const prefersReduced = (win: Window) => win.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

/** Resolve placement: flip to the opposite side when this one has no room, then clamp into the viewport. */
function place(
  t: DOMRect,
  w: number,
  h: number,
  side: Side,
  align: Align,
  gap: number,
  vw: number,
  vh: number,
) {
  const room = (s: Side) =>
    s === "top"
      ? t.top - h - gap >= VIEWPORT_PAD
      : s === "bottom"
        ? t.bottom + h + gap <= vh - VIEWPORT_PAD
        : s === "left"
          ? t.left - w - gap >= VIEWPORT_PAD
          : t.right + w + gap <= vw - VIEWPORT_PAD;
  const final = !room(side) && room(OPPOSITE[side]) ? OPPOSITE[side] : side;

  let left: number;
  let top: number;
  if (final === "top" || final === "bottom") {
    top = final === "top" ? t.top - h - gap : t.bottom + gap;
    left = align === "start" ? t.left : align === "end" ? t.right - w : t.left + t.width / 2 - w / 2;
  } else {
    left = final === "left" ? t.left - w - gap : t.right + gap;
    top = align === "start" ? t.top : align === "end" ? t.bottom - h : t.top + t.height / 2 - h / 2;
  }
  left = Math.max(VIEWPORT_PAD, Math.min(left, Math.max(VIEWPORT_PAD, vw - w - VIEWPORT_PAD)));
  top = Math.max(VIEWPORT_PAD, Math.min(top, Math.max(VIEWPORT_PAD, vh - h - VIEWPORT_PAD)));

  // The arrow keeps pointing at the trigger even when the box was nudged.
  const horizontal = final === "top" || final === "bottom";
  const centre = horizontal ? t.left + t.width / 2 - left : t.top + t.height / 2 - top;
  const span = horizontal ? w : h;
  const arrow = Math.max(ARROW_INSET, Math.min(centre, span - ARROW_INSET));
  return { side: final, left, top, arrow };
}

export function TooltipContent({
  side = "top",
  align = "center",
  sideOffset = 8,
  variant = "default",
  showArrow = false,
  arrowClassName,
  animated = true,
  staggered: _staggered,
  expand: _expand,
  title,
  description,
  des,
  icon,
  iconClassName,
  shortcut,
  className,
  style,
  children,
  ...props
}: TooltipContentProps) {
  void _staggered;
  void _expand;
  const ctx = useContext(TooltipContext);
  const group = useContext(GroupContext);
  if (!ctx) throw new Error("TooltipContent must be used within a Tooltip");

  const { open, trigger, contentId } = ctx;
  const gap = showArrow ? Math.max(sideOffset, 10) : sideOffset;
  const motion = animated !== false;
  const body = description ?? des;
  const keys = shortcut === undefined ? [] : Array.isArray(shortcut) ? shortcut : [shortcut];
  const structured = Boolean(title || body || icon || keys.length);

  const ref = useRef<HTMLDivElement>(null);
  const entered = useRef(false);
  const exiting = useRef<Animation | null>(null);
  const [mounted, setMounted] = useState(false);
  const [flipped, setFlipped] = useState<Side | null>(null);
  if (open && !mounted) setMounted(true);
  const placed = flipped ?? side;

  // Position, then play the entrance. Runs once per open; tracking keeps the
  // box on a trigger that moves (a spring, a scroll) and on resize.
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!mounted || !trigger || !el) return;
    const doc = trigger.ownerDocument;
    const win = doc.defaultView ?? window;

    const update = () => {
      const r = place(
        trigger.getBoundingClientRect(),
        el.offsetWidth,
        el.offsetHeight,
        side,
        align,
        gap,
        doc.documentElement.clientWidth || win.innerWidth,
        doc.documentElement.clientHeight || win.innerHeight,
      );
      el.style.left = `${r.left}px`;
      el.style.top = `${r.top}px`;
      el.style.setProperty("--tt-arrow", `${r.arrow}px`);
      group.state.at = { left: r.left, top: r.top };
      setFlipped(r.side === side ? null : r.side);
      return r;
    };

    const warmFrom = isWarm(group) ? group.state.at : null;
    const r = update();

    if (open && !entered.current) {
      entered.current = true;
      el.style.opacity = "1";
      el.style.transformOrigin = ORIGIN[r.side];
      if (motion && !prefersReduced(win)) {
        const [fx, fy] = FROM[r.side];
        // A neighbour that opens right after another glides over from where it was.
        const dx = warmFrom ? warmFrom.left - r.left : fx;
        const dy = warmFrom ? warmFrom.top - r.top : fy;
        el.animate(
          [
            { opacity: 0, transform: `translate(${dx}px, ${dy}px) scale(0.96)`, filter: "blur(6px)" },
            { opacity: 1, transform: "translate(0, 0) scale(1)", filter: "blur(0px)" },
          ],
          { duration: warmFrom ? 420 : 280, easing: SOFT, fill: "backwards" },
        );
        el.querySelectorAll<HTMLElement>("[data-tt-item]").forEach((item, i) => {
          item.animate(
            [
              { opacity: 0, transform: "translateY(4px)", filter: "blur(4px)" },
              { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
            ],
            { duration: 300, delay: 50 + i * 28, easing: SOFT, fill: "backwards" },
          );
        });
      }
    }

    let raf = 0;
    const t0 = now();
    const loop = () => {
      update();
      if (now() - t0 < 600) raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    win.addEventListener("scroll", update, true);
    win.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(raf);
      win.removeEventListener("scroll", update, true);
      win.removeEventListener("resize", update);
    };
  }, [mounted, trigger, side, align, gap, motion, group]);

  // Leaving: blur out quickly, then unmount. Reopening mid-exit cancels it.
  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!mounted || !el || !trigger) return;
    if (open) {
      if (exiting.current) {
        exiting.current.cancel();
        exiting.current = null;
      }
      return;
    }
    if (!entered.current) return;
    const win = trigger.ownerDocument.defaultView ?? window;
    const [fx, fy] = FROM[placed];
    const anim = el.animate(
      [
        { opacity: 1, transform: "translate(0, 0)", filter: "blur(0px)" },
        { opacity: 0, transform: `translate(${fx / 2}px, ${fy / 2}px)`, filter: "blur(6px)" },
      ],
      { duration: motion && !prefersReduced(win) ? 140 : 0, easing: "ease-out", fill: "forwards" },
    );
    exiting.current = anim;
    anim.onfinish = () => {
      exiting.current = null;
      entered.current = false;
      setMounted(false);
    };
  }, [open, mounted, trigger, motion, placed]);

  if (!mounted || !trigger) return null;

  const parts = PARTS[variant];
  const short = typeof children === "string" && children.length <= 36;

  return createPortal(
    <ContentContext.Provider value={{ side: placed, variant }}>
      <div
        ref={ref}
        id={contentId}
        role="tooltip"
        className={cn(
          "pointer-events-none fixed z-[9999] box-border w-max max-w-[min(18rem,calc(100vw-1rem))] text-[11px] leading-snug sm:text-xs",
          SURFACES[variant],
          structured
            ? "rounded-[1.25rem] py-2 pl-2 pr-3 sm:py-2.5 sm:pl-2.5 sm:pr-3.5"
            : cn("px-2.5 py-1.5 font-medium sm:px-3", short || !children ? "rounded-full" : "rounded-2xl"),
          className,
        )}
        style={{ left: 0, top: 0, opacity: 0, ...style }}
        {...props}
      >
        {structured ? (
          <div className="flex items-center gap-2 sm:gap-2.5">
            {icon && (
              <span
                data-tt-item
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-xl sm:size-8 [&_svg]:size-3.5 sm:[&_svg]:size-4",
                  parts.icon,
                  iconClassName,
                )}
              >
                {icon}
              </span>
            )}
            <div className="flex min-w-0 flex-col gap-0.5">
              {title && (
                <span data-tt-item className="text-xs font-medium leading-tight sm:text-[13px]">
                  {title}
                </span>
              )}
              {body && (
                <span data-tt-item className={cn("text-[11px] leading-snug sm:text-xs", parts.muted)}>
                  {body}
                </span>
              )}
              {children}
            </div>
            {keys.length > 0 && (
              <span data-tt-item className="ml-1 flex shrink-0 items-center gap-1">
                {keys.map((k) => (
                  <kbd
                    key={k}
                    className={cn(
                      "inline-flex h-5 min-w-5 items-center justify-center rounded-md px-1.5 font-sans text-[11px] font-medium leading-none",
                      parts.key,
                    )}
                  >
                    {k}
                  </kbd>
                ))}
              </span>
            )}
          </div>
        ) : (
          children
        )}
        {showArrow && <TooltipArrow className={arrowClassName} />}
      </div>
    </ContentContext.Provider>,
    trigger.ownerDocument.body,
  );
}
