"use client";

import { cn } from "@/lib/utils";
import { ArrowUpRightIcon, XIcon, type IconComponent } from "@/components/custom/ui/animated-icons";
import { arriveIn, prefersReducedMotion, useHoverPill } from "@/lib/animate";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

// ==========================================
// SHARED
// ==========================================
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SETTLE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Layout reads must land before paint, but useLayoutEffect warns on the server. */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/** One value that is either owned by the parent (controlled) or by the component. */
function useControllable<T>(value: T | undefined, initial: T, onChange?: (next: T) => void) {
  const [inner, setInner] = useState(initial);
  const controlled = value !== undefined;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [controlled ? value : inner, set] as const;
}

type DrawerContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  side: "left" | "right";
  titleId: string;
  descriptionId: string;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
};

const DrawerContext = createContext<DrawerContextValue | null>(null);

function useDrawer() {
  const ctx = useContext(DrawerContext);
  if (!ctx) throw new Error("Drawer parts must be rendered inside <Drawer>.");
  return ctx;
}

// ==========================================
// ARRIVAL
// Everything that arrives plays top to bottom, each row left to right: a row's
// icon, its text, then its trailing part, 55 ms apart, rows 60 ms apart.
// Mark a single part `data-arrive`, a row `data-row` with `data-arrive` cells.
// Loose children of the body arrive as one part each.
// ==========================================
const arrive = (root: HTMLElement, base: number) => arriveIn(root, base, "[data-drawer-body] > *", 1.5);

// ==========================================
// DRAWER (root)
// ==========================================
export type DrawerProps = {
  /** Controlled open state. Leave it out to let the drawer manage itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The edge it floats in from on a wide screen. On a phone it is always a bottom sheet. */
  side?: "left" | "right";
  children: React.ReactNode;
};

export const Drawer = ({ open, defaultOpen = false, onOpenChange, side = "right", children }: DrawerProps) => {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const id = useId();
  const triggerRef = useRef<HTMLElement | null>(null);
  return (
    <DrawerContext.Provider
      value={{ open: isOpen, setOpen, side, titleId: `${id}-title`, descriptionId: `${id}-description`, triggerRef }}
    >
      {children}
    </DrawerContext.Provider>
  );
};

// ==========================================
// BUTTONS (trigger and close)
// ==========================================
type PillButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** `plain` adds no styling, so you can bring your own button. */
  variant?: "primary" | "soft" | "plain";
};

const pillClass = (variant: NonNullable<PillButtonProps["variant"]>) =>
  variant === "plain"
    ? ""
    : cn(
        "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-[background-color,opacity,transform] duration-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
        SETTLE_CLASS,
        FOCUS,
        variant === "soft" ? cn("text-foreground", WELL, WELL_HOVER) : "bg-primary text-primary-foreground hover:opacity-90",
      );

/** Opens the drawer. */
export const DrawerTrigger = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant = "primary", type = "button", onClick, ...props }, ref) => {
    const { open, setOpen, triggerRef } = useDrawer();
    return (
      <button
        ref={(node) => {
          triggerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        type={type}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setOpen(true);
        }}
        className={cn(pillClass(variant), className)}
        {...props}
      />
    );
  },
);
DrawerTrigger.displayName = "DrawerTrigger";

/** Closes the drawer. Use it for the footer's secondary and confirm buttons. */
export const DrawerClose = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant = "soft", type = "button", onClick, ...props }, ref) => {
    const { setOpen } = useDrawer();
    return (
      <button
        ref={ref}
        type={type}
        data-arrive=""
        onClick={(e) => {
          onClick?.(e);
          if (!e.defaultPrevented) setOpen(false);
        }}
        className={cn(pillClass(variant), className)}
        {...props}
      />
    );
  },
);
DrawerClose.displayName = "DrawerClose";

// ==========================================
// CONTENT (portal, veil, panel)
// On a wide screen the panel floats in from `side` out of a blur. Under 640 px
// it is a bottom sheet with a handle: pull it down, or flick it, to dismiss.
// ==========================================
const DISMISS_DISTANCE = 110;
const DISMISS_VELOCITY = 0.6;
const isSheet = () => !window.matchMedia("(min-width: 640px)").matches;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export const DrawerContent = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  const { open, setOpen, side, titleId, descriptionId, triggerRef } = useDrawer();
  const [present, setPresent] = useState(open);
  const panelRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const animations = useRef<Animation[]>([]);
  const openRef = useRef(open);
  openRef.current = open;

  // Keep the layer mounted while it plays its exit.
  useEffect(() => {
    if (open) setPresent(true);
  }, [open]);

  const away = (panel: HTMLElement) =>
    isSheet() ? `translateY(${panel.offsetHeight + 16}px)` : `translateX(${side === "left" ? -48 : 48}px)`;

  useIsoLayoutEffect(() => {
    const panel = panelRef.current;
    const veil = veilRef.current;
    if (!present || !panel || !veil) return;
    animations.current.forEach((a) => a.cancel());
    animations.current = [];
    const reduced = prefersReducedMotion();

    if (open) {
      if (reduced) return;
      animations.current = [
        veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: SETTLE }),
        panel.animate(
          [
            { opacity: 0, filter: "blur(10px)", transform: away(panel) },
            { opacity: 1, filter: "blur(2px)", transform: "none", offset: 0.55 },
            { opacity: 1, filter: "blur(0px)", transform: "none" },
          ],
          { duration: 700, easing: SETTLE },
        ),
      ];
      arrive(panel, 180);
      return;
    }

    if (reduced) {
      setPresent(false);
      return;
    }
    // A dragged sheet leaves from where the pointer let go of it.
    const from = panel.style.transform || "none";
    const veilFrom = getComputedStyle(veil).opacity;
    panel.style.transform = "";
    veil.style.opacity = "";
    const exit = panel.animate(
      [
        { opacity: 1, filter: "blur(0px)", transform: from },
        { opacity: 0, filter: "blur(6px)", transform: away(panel) },
      ],
      { duration: 250, easing: "cubic-bezier(0.55, 0, 1, 0.45)", fill: "forwards" },
    );
    const fade = veil.animate([{ opacity: Number(veilFrom) }, { opacity: 0 }], {
      duration: 250,
      easing: "ease-in",
      fill: "forwards",
    });
    animations.current = [exit, fade];
    exit.finished.then(() => !openRef.current && setPresent(false)).catch(() => {});
  }, [open, present]);

  // Focus moves in on open and back out on close; the page behind stays put.
  useEffect(() => {
    if (!open || !present) return;
    const panel = panelRef.current;
    const previous = document.activeElement as HTMLElement | null;
    // Inside a preview card the page behind is not covered, so it keeps scrolling.
    const contained = Boolean(triggerRef.current?.closest("[data-overlay-boundary]"));
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    if (!contained) {
      document.body.style.overflow = "hidden";
      if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    }
    const frame = requestAnimationFrame(() =>
      (panel?.querySelector<HTMLElement>("[data-drawer-close]") ?? panel)?.focus({ preventScroll: true }),
    );
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previous?.focus?.({ preventScroll: true });
    };
  }, [open, present, setOpen, triggerRef]);

  // ---- Drag the bottom sheet by its handle ---------------------------------
  const drag = useRef<{ startY: number; startT: number; dy: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    animations.current.forEach((a) => a.cancel());
    drag.current = { startY: e.clientY, startT: e.timeStamp, dy: 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const panel = panelRef.current;
    if (!state || !panel) return;
    state.dy = Math.max(0, e.clientY - state.startY);
    panel.style.transform = `translateY(${state.dy}px)`;
    if (veilRef.current) veilRef.current.style.opacity = String(Math.max(0.2, 1 - state.dy / panel.offsetHeight));
  };
  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    const panel = panelRef.current;
    drag.current = null;
    if (!state || !panel) return;
    const velocity = state.dy / Math.max(1, e.timeStamp - state.startT);
    if (state.dy > DISMISS_DISTANCE || (state.dy > 24 && velocity > DISMISS_VELOCITY)) {
      setOpen(false);
      return;
    }
    panel.animate([{ transform: `translateY(${state.dy}px)` }, { transform: "translateY(0px)" }], {
      duration: 500,
      easing: SETTLE,
    });
    panel.style.transform = "";
    if (veilRef.current) veilRef.current.style.opacity = "";
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    props.onKeyDown?.(e);
    if (e.key !== "Tab") return;
    const items = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null);
    if (items.length === 0) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === e.currentTarget)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  if (!present || typeof document === "undefined") return null;

  // A docs preview marks its card as a boundary: the drawer then opens inside it.
  const boundary = triggerRef.current?.closest<HTMLElement>("[data-overlay-boundary]") ?? null;
  const pos = boundary ? "absolute" : "fixed";

  return createPortal(
    <div className={cn(pos, "inset-0 z-50")}>
      <div
        ref={veilRef}
        aria-hidden
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/25 backdrop-blur-[3px] dark:bg-black/50"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        tabIndex={-1}
        {...props}
        onKeyDown={onKeyDown}
        className={cn(
          pos,
          "inset-x-2 bottom-2 flex max-h-[88dvh] flex-col overflow-hidden rounded-[1.75rem] bg-card text-foreground outline-none ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60",
          "sm:inset-x-auto sm:bottom-3 sm:top-3 sm:max-h-none sm:w-[26rem] sm:max-w-[calc(100vw-1.5rem)]",
          side === "left" ? "sm:left-3" : "sm:right-3",
          className,
        )}
      >
        <div
          aria-hidden
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          className="flex h-8 shrink-0 cursor-grab touch-none items-center justify-center active:cursor-grabbing sm:hidden"
        >
          <span className="h-1.5 w-10 rounded-full bg-foreground/15" />
        </div>
        {children}
      </div>
    </div>,
    boundary ?? document.body,
  );
};

// ==========================================
// HEADER, BODY, FOOTER
// ==========================================
/** The title, the description and the round close button. */
export const DrawerHeader = ({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) => {
  const { setOpen } = useDrawer();
  return (
    <div data-row="" className={cn("flex shrink-0 items-start gap-3 px-6 pb-4 pt-1 sm:pt-6", className)} {...props}>
      <div data-arrive="" className="min-w-0 flex-1">
        {children}
      </div>
      <button
        type="button"
        data-drawer-close=""
        data-arrive=""
        aria-label="Close"
        onClick={() => setOpen(false)}
        className={cn(
          "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-[background-color,color,transform] duration-500 hover:text-foreground active:scale-[0.98]",
          SETTLE_CLASS,
          WELL,
          WELL_HOVER,
          FOCUS,
        )}
      >
        <XIcon className="size-4" />
      </button>
    </div>
  );
};

export const DrawerTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { titleId } = useDrawer();
  return <h2 id={titleId} className={cn("text-lg font-semibold tracking-tight text-foreground", className)} {...props} />;
};

export const DrawerDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { descriptionId } = useDrawer();
  return <p id={descriptionId} className={cn("mt-0.5 text-sm text-muted-foreground", className)} {...props} />;
};

/**
 * The scrolling middle, so a long list never pushes the header or footer away.
 * Change `swapKey` (the active tab, say) and its content blurs in again.
 */
export const DrawerBody = ({
  className,
  swapKey,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { swapKey?: React.Key }) => {
  const ref = useRef<HTMLDivElement>(null);
  const last = useRef(swapKey);
  useEffect(() => {
    if (last.current === swapKey) return;
    last.current = swapKey;
    if (ref.current) arrive(ref.current, 0);
  }, [swapKey]);
  return (
    <div
      ref={ref}
      data-drawer-body=""
      className={cn("min-h-0 flex-1 overflow-y-auto px-4 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", className)}
      {...props}
    />
  );
};

export const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn(
      "flex shrink-0 flex-col-reverse gap-3 px-6 pb-6 pt-4 sm:flex-row sm:justify-end",
      className,
    )}
    {...props}
  />
);

// ==========================================
// TABS (one pill slides to the active tab; a fainter one follows the pointer)
// ==========================================
export type DrawerTab = {
  value: string;
  label: string;
  icon?: IconComponent;
  /** A small count after the label. */
  count?: number;
};

export type DrawerTabsProps = {
  tabs: DrawerTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

export const DrawerTabs = ({ tabs, value, defaultValue, onValueChange, className }: DrawerTabsProps) => {
  const [active, setActive] = useControllable(value, defaultValue ?? tabs[0]?.value ?? "", onValueChange);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [rect, setRect] = useState<{ left: number; width: number } | null>(null);
  const [ready, setReady] = useState(false);
  const id = useId();

  const measure = useCallback(() => {
    const el = refs.current[active];
    if (el) setRect({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  useIsoLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, tabs.length]);

  // The pill appears in place on first paint; only later moves glide.
  useEffect(() => {
    if (!rect || ready) return;
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [rect, ready]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const index = tabs.findIndex((t) => t.value === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(tabs[next].value);
    refs.current[tabs[next].value]?.focus();
  };

  return (
    <div
      role="tablist"
      data-arrive=""
      onKeyDown={onKeyDown}
      {...containerProps}
      className={cn(
        "relative mx-6 mb-2 flex shrink-0 gap-0.5 rounded-full p-1 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
        className,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        style={{ left: rect?.left ?? 0, width: rect?.width ?? 0, opacity: rect ? 1 : 0, transitionProperty: ready ? "left,width" : "none" }}
        className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      />
      {tabs.map((tab) => {
        const selected = tab.value === active;
        const Icon = tab.icon;
        return (
          <button
            key={tab.value}
            ref={(node) => {
              refs.current[tab.value] = node;
            }}
            id={`${id}-${tab.value}`}
            role="tab"
            type="button"
            data-pill=""
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => setActive(tab.value)}
            className={cn(
              "relative z-10 flex h-9 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors duration-500",
              SETTLE_CLASS,
              FOCUS,
              selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {Icon && <Icon className="size-4 shrink-0" />}
            {tab.label}
            {tab.count !== undefined && <span className="text-xs tabular-nums text-muted-foreground">{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
};

// ==========================================
// SECTION AND ITEM (one highlight slides to the row under the pointer)
// ==========================================
/** A labelled group of rows. */
export const DrawerSection = ({
  title,
  count,
  className,
  children,
  ...props
}: Omit<React.HTMLAttributes<HTMLElement>, "title"> & { title?: string; count?: number }) => {
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  return (
    <section className={cn("py-1", className)} {...props}>
      {title && (
        <h3 data-arrive="" className="px-2 pb-1.5 pt-2 text-xs text-muted-foreground">
          {title}
          {count !== undefined && ` · ${count}`}
        </h3>
      )}
      <ul {...containerProps} role="list" className="relative">
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
        />
        {children}
      </ul>
    </section>
  );
};

export type DrawerItemProps = {
  /** An animated icon, shown in a round well. */
  icon?: React.ReactNode;
  /** A face or a product image in place of the icon chip. It arrives with the row. */
  media?: React.ReactNode;
  title: string;
  description?: string;
  /** Something on the right: a time, a count, a badge. Links get an arrow when this is empty. */
  trailing?: React.ReactNode;
  /** Makes the row a link. Without it the row is a button when it has `onClick`, and static otherwise. */
  href?: string;
  className?: string;
} & Omit<React.HTMLAttributes<HTMLElement>, "title">;

/** A row: icon, title over note, and a trailing part. */
export const DrawerItem = ({ icon, media, title, description, trailing, href, className, onClick, ...rest }: DrawerItemProps) => {
  const tag = href ? "a" : onClick ? "button" : "div";
  const interactive = tag !== "div";
  return (
    <li data-row="" data-pill="" className="relative z-10 rounded-2xl">
      {React.createElement(
        tag,
        {
          ...(href ? { href } : {}),
          ...(tag === "button" ? { type: "button" } : {}),
          onClick,
          className: cn(
            "group flex w-full items-center gap-3 rounded-2xl px-2 py-1.5 text-left",
            interactive && cn("cursor-pointer", FOCUS),
            className,
          ),
          ...rest,
        },
        <>
          {media && (
            <span data-arrive="" className="shrink-0">
              {media}
            </span>
          )}
          {icon && !media && (
            <span
              data-arrive=""
              className={cn(
                "grid size-9 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors duration-500 group-hover:text-foreground",
                SETTLE_CLASS,
                WELL,
              )}
            >
              {icon}
            </span>
          )}
          <span data-arrive="" className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground">{title}</span>
            {description && <span className="block truncate text-xs text-muted-foreground">{description}</span>}
          </span>
          {(trailing || href) && (
            <span data-arrive="" className="flex shrink-0 items-center text-xs text-muted-foreground">
              {trailing ?? <ArrowUpRightIcon className="size-4 transition-colors duration-500 group-hover:text-foreground" />}
            </span>
          )}
        </>,
      )}
    </li>
  );
};
