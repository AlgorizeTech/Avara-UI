"use client";

import { cn } from "@/lib/utils";
import { ArrowUpRightIcon, XIcon } from "@/components/custom/ui/animated-icons";
import { blurIn, useHoverPill } from "@/lib/animate";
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

type DrawerSide = "top" | "bottom" | "left" | "right";

interface DrawerContextType {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side: DrawerSide;
  titleId: string;
  descriptionId: string;
}

const DrawerContext = createContext<DrawerContextType | null>(null);

const useDrawer = () => {
  const ctx = useContext(DrawerContext);
  if (!ctx) throw new Error("Drawer parts must be rendered inside <Drawer>.");
  return ctx;
};

/** How long the exit plays before the layer unmounts. */
const EXIT_MS = 420;

const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const SETTLE_CLASS = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// ==========================================
// MOTION
// The panel rises out of a blur and a short slide (a full slide for the bottom
// sheet) on Soft settle, and leaves the same way, faster. The overlay is a soft
// veil that fades. Nothing is left on the element at rest: the keyframes only
// say where it comes from.
// ==========================================
const DRAWER_CSS = `
@keyframes drawer-veil { from { opacity: 0; } }
@keyframes drawer-in {
  from { opacity: 0; filter: blur(10px); transform: var(--drawer-from); }
}
.drawer-overlay {
  opacity: 0;
  transition: opacity 400ms ease-in;
}
.drawer-overlay[data-state="open"] {
  opacity: 1;
  animation: drawer-veil 600ms cubic-bezier(0.22, 1, 0.36, 1);
}
.drawer-content {
  --drawer-from: translateX(56px);
  will-change: transform;
  transition: transform ${EXIT_MS}ms cubic-bezier(0.55, 0, 1, 0.45), opacity 300ms ease-in, filter 300ms ease-in;
}
.drawer-content[data-side="left"] { --drawer-from: translateX(-56px); }
.drawer-content[data-side="top"] { --drawer-from: translateY(-48px); }
.drawer-content[data-side="bottom"] { --drawer-from: translateY(calc(100% + 24px)); }
.drawer-content[data-state="closed"] {
  opacity: 0;
  filter: blur(6px);
  transform: var(--drawer-from);
}
.drawer-content[data-state="open"] {
  opacity: 1;
  filter: none;
  transform: none;
  animation: drawer-in 650ms cubic-bezier(0.22, 1, 0.36, 1);
}
.drawer-content[data-dragging] { transition: none; animation: none; }
@media (prefers-reduced-motion: reduce) {
  .drawer-overlay, .drawer-content { animation: none !important; transition: none !important; }
}
`;

export const Drawer = ({
  open,
  onOpenChange,
  side = "right",
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: DrawerSide;
  children: React.ReactNode;
}) => {
  const [renderLayer, setRenderLayer] = useState(open);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  // Resolves the document this drawer actually lives in, which is not always
  // the global one: previews portal components into an iframe. Resolving in a
  // callback ref keeps render pure, and a null target doubles as the "not
  // mounted yet" signal that guards SSR.
  const setAnchor = useCallback((node: HTMLSpanElement | null) => {
    setPortalTarget(node ? node.ownerDocument.body : null);
  }, []);

  // Opening must mount the layer immediately so the enter animation can start.
  const [prevOpen, setPrevOpen] = useState(open);
  if (prevOpen !== open) {
    setPrevOpen(open);
    if (open) setRenderLayer(true);
  }

  // The page behind stays put while the drawer is open.
  useEffect(() => {
    if (!open || !portalTarget) return;
    const doc = portalTarget.ownerDocument;
    const before = doc.body.style.overflow;
    doc.body.style.overflow = "hidden";
    return () => {
      doc.body.style.overflow = before;
    };
  }, [open, portalTarget]);

  // Closing keeps the layer mounted until the exit has played.
  useEffect(() => {
    if (open) return;
    const timer = setTimeout(() => setRenderLayer(false), EXIT_MS + 40);
    return () => clearTimeout(timer);
  }, [open]);

  useEffect(() => {
    if (!open || !portalTarget) return;
    const doc = portalTarget.ownerDocument;
    returnFocus.current = doc.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenChange(false);
    };
    doc.addEventListener("keydown", onKey);
    return () => {
      doc.removeEventListener("keydown", onKey);
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [open, onOpenChange, portalTarget]);

  return (
    <>
      <span ref={setAnchor} hidden />
      {portalTarget && renderLayer
        ? createPortal(
            <DrawerContext.Provider value={{ open, onOpenChange, side, titleId, descriptionId }}>
              <div ref={layerRef} className="pointer-events-none fixed inset-0" style={{ zIndex: 100 }}>
                <style>{DRAWER_CSS}</style>
                {children}
              </div>
            </DrawerContext.Provider>,
            portalTarget,
          )
        : null}
    </>
  );
};

export const DrawerOverlay = ({
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => {
  const { open, onOpenChange } = useDrawer();

  return (
    <div
      onClick={() => onOpenChange(false)}
      data-state={open ? "open" : "closed"}
      aria-hidden
      className={cn(
        "drawer-overlay pointer-events-auto absolute inset-0 bg-black/30 backdrop-blur-[3px]",
        className,
      )}
      style={style}
      {...props}
    />
  );
};

const PANEL: Record<DrawerSide, string> = {
  right: "right-3 top-3 bottom-3 w-[26rem] max-w-[calc(100%-1.5rem)]",
  left: "left-3 top-3 bottom-3 w-[26rem] max-w-[calc(100%-1.5rem)]",
  top: "left-3 right-3 top-3 mx-auto max-h-[85dvh] max-w-xl",
  bottom: "left-3 right-3 bottom-3 mx-auto max-h-[85dvh] max-w-xl",
};

/** Drag distance, in px, past which a released bottom sheet closes. */
const DISMISS_DISTANCE = 110;

export const DrawerContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, children, style, ...props }, ref) => {
  const { open, side, onOpenChange, titleId, descriptionId } = useDrawer();
  const node = useRef<HTMLDivElement | null>(null);
  const drag = useRef<{ y: number; t: number } | null>(null);

  const setRef = (el: HTMLDivElement | null) => {
    node.current = el;
    if (typeof ref === "function") ref(el);
    else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = el;
  };

  // The parts arrive top to bottom once the panel has started to settle, and
  // focus moves into the panel.
  useLayoutEffect(() => {
    const el = node.current;
    if (!el) return;
    // Parts marked data-part arrive on their own; a direct child that holds
    // some does not also animate, so nothing fades twice.
    const parts = Array.from(el.querySelectorAll<HTMLElement>(":scope > :not([data-drawer-handle]), [data-part]")).filter(
      (n) => n.hasAttribute("data-part") || !n.querySelector("[data-part]"),
    );
    blurIn(parts, 55, 140, 1.7);
    const first = el.querySelector<HTMLElement>(
      "[autofocus], input, textarea, select, a[href], button:not([data-drawer-close])",
    );
    (first ?? el).focus({ preventScroll: true });
  }, []);

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    props.onKeyDown?.(e);
    if (e.key !== "Tab" || !node.current) return;
    const root = node.current;
    const items = Array.from(
      root.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])',
      ),
    ).filter((n) => n.offsetParent !== null || n === root.ownerDocument.activeElement);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = root.ownerDocument.activeElement;
    if (e.shiftKey && (active === first || active === root)) {
      last.focus();
      e.preventDefault();
    } else if (!e.shiftKey && active === last) {
      first.focus();
      e.preventDefault();
    }
  };

  // A bottom sheet follows the finger and closes when it is pulled far or flicked down.
  const onHandleDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { y: e.clientY, t: performance.now() };
    node.current?.setAttribute("data-dragging", "");
  };
  const onHandleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !node.current) return;
    const dy = Math.max(0, e.clientY - drag.current.y);
    node.current.style.transform = `translateY(${dy}px)`;
  };
  const onHandleUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    const el = node.current;
    drag.current = null;
    if (!start || !el) return;
    const dy = Math.max(0, e.clientY - start.y);
    const fast = dy / Math.max(1, performance.now() - start.t) > 0.6;
    el.removeAttribute("data-dragging");
    el.style.transform = "";
    if (dy > DISMISS_DISTANCE || (fast && dy > 30)) onOpenChange(false);
  };

  return (
    <div
      ref={setRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      tabIndex={-1}
      data-state={open ? "open" : "closed"}
      data-side={side}
      className={cn(
        "drawer-content pointer-events-auto absolute flex flex-col overflow-hidden rounded-[1.75rem] bg-card outline-none ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
        PANEL[side],
        className,
      )}
      style={style}
      {...props}
      onKeyDown={onKeyDown}
    >
      {side === "bottom" && (
        <div
          data-drawer-handle
          onPointerDown={onHandleDown}
          onPointerMove={onHandleMove}
          onPointerUp={onHandleUp}
          onPointerCancel={onHandleUp}
          className="flex shrink-0 cursor-grab touch-none justify-center pb-1 pt-3 active:cursor-grabbing"
        >
          <span className="h-1.5 w-10 rounded-full bg-foreground/15" />
        </div>
      )}
      {children}
    </div>
  );
});
DrawerContent.displayName = "DrawerContent";

export const DrawerHeader = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex shrink-0 items-start gap-3 p-6 pb-3", className)} {...props} />
);

export const DrawerTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { titleId } = useDrawer();
  return <h2 id={titleId} className={cn("text-lg font-semibold tracking-tight text-foreground", className)} {...props} />;
};

export const DrawerDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { descriptionId } = useDrawer();
  return <p id={descriptionId} className={cn("mt-1 text-sm text-muted-foreground", className)} {...props} />;
};

/** The round close button for the header. */
export const DrawerClose = ({ className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement>) => {
  const { onOpenChange } = useDrawer();
  return (
    <button
      type="button"
      data-drawer-close
      aria-label="Close"
      onClick={() => onOpenChange(false)}
      className={cn(
        "ml-auto grid size-9 shrink-0 place-items-center rounded-full text-foreground transition-colors duration-500 active:scale-[0.98]",
        SETTLE_CLASS,
        WELL,
        WELL_HOVER,
        FOCUS,
        className,
      )}
      {...props}
    >
      <XIcon className="size-4" />
    </button>
  );
};

/** The scrolling middle, so a long list never pushes the header or footer away. */
export const DrawerBody = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("min-h-0 flex-1 overflow-y-auto px-6 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", className)}
    {...props}
  />
);

export const DrawerFooter = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex shrink-0 flex-col-reverse gap-3 p-6 pt-3 sm:flex-row sm:justify-end", className)} {...props} />
);

/** A labelled group of items in a soft well. One highlight slides to the item under the pointer. */
export const DrawerSection = ({
  title,
  className,
  children,
  ...props
}: Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & { title?: string }) => {
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  return (
    <div data-part className={cn("flex flex-col gap-2", className)} {...props}>
      {title && <p className="px-1 text-xs text-muted-foreground">{title}</p>}
      <ul {...containerProps} role="list" className={cn("relative flex flex-col gap-0.5 rounded-[1.25rem] p-1.5", WELL)}>
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-card opacity-0 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
        />
        {React.Children.map(children, (child) => (
          <li data-pill className="relative z-10 list-none">
            {child}
          </li>
        ))}
      </ul>
    </div>
  );
};

type DrawerItemProps = {
  /** The icon, shown in a round chip. */
  icon?: React.ReactNode;
  title: string;
  description?: string;
  /** Something on the right: a time, a count, a badge. Links get an arrow when this is empty. */
  trailing?: React.ReactNode;
  href?: string;
  className?: string;
} & Omit<React.HTMLAttributes<HTMLElement>, "title">;

/** A row in a `DrawerSection`: an icon chip, a title and a note, and a link or a button. */
export const DrawerItem = ({ icon, title, description, trailing, href, className, ...rest }: DrawerItemProps) => {
  const row = cn(
    "group flex w-full items-center gap-3 rounded-2xl px-2.5 py-2.5 text-left transition-colors duration-300",
    FOCUS,
    className,
  );
  const inner = (
    <>
      {icon && (
        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.05)] [&_svg]:size-[1.15rem]">
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">{title}</span>
        {description && <span className="block truncate text-xs text-muted-foreground">{description}</span>}
      </span>
      {trailing ? (
        <span className="shrink-0 text-xs text-muted-foreground">{trailing}</span>
      ) : href ? (
        <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground transition-colors duration-300 group-hover:text-foreground" />
      ) : null}
    </>
  );
  return href ? (
    <a href={href} className={row} {...(rest as React.HTMLAttributes<HTMLAnchorElement>)}>
      {inner}
    </a>
  ) : (
    <button type="button" className={row} {...(rest as React.HTMLAttributes<HTMLButtonElement>)}>
      {inner}
    </button>
  );
};

/** A pill button for the footer and for triggers. */
export const Button = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: "default" | "soft";
  }
>(({ className, variant = "default", type = "button", ...props }, ref) => (
  <button
    ref={ref}
    type={type}
    className={cn(
      "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-[background-color,opacity,transform] duration-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
      SETTLE_CLASS,
      FOCUS,
      variant === "soft"
        ? cn("text-foreground", WELL, WELL_HOVER)
        : "bg-primary text-primary-foreground hover:opacity-90",
      className,
    )}
    {...props}
  />
));
Button.displayName = "Button";
