"use client";

import { cn } from "@/lib/utils";
import { XIcon } from "@/components/custom/ui/animated-icons";
import { arriveIn, prefersReducedMotion } from "@/lib/animate";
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
  // The latest callback lives in a ref, so `set` keeps one identity across renders.
  // Effects that depend on it (focus on open) must not restart on every keystroke
  // just because the parent passed a fresh inline `onOpenChange`.
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const set = useCallback(
    (next: T) => {
      if (!controlled) setInner(next);
      onChangeRef.current?.(next);
    },
    [controlled],
  );
  return [controlled ? value : inner, set] as const;
}

type DialogContextValue = {
  open: boolean;
  setOpen: (open: boolean) => void;
  titleId: string;
  descriptionId: string;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
};

const DialogContext = createContext<DialogContextValue | null>(null);

function useDialog() {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error("Dialog parts must be rendered inside <Dialog>.");
  return ctx;
}

/**
 * Every dialog currently open, outermost first. Escape is heard on the
 * document, so a dialog opened from inside another one would otherwise close
 * both on one press: only the last entry reacts.
 */
const openStack: string[] = [];

// ==========================================
// DIALOG (root)
// ==========================================
export type DialogProps = {
  /** Controlled open state. Leave it out to let the dialog manage itself. */
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The element the dialog grows out of, when it is not a `DialogTrigger`. Pass a ref to your own button. */
  triggerRef?: React.MutableRefObject<HTMLElement | null>;
  children: React.ReactNode;
};

export const Dialog = ({ open, defaultOpen = false, onOpenChange, triggerRef: externalTriggerRef, children }: DialogProps) => {
  const [isOpen, setOpen] = useControllable(open, defaultOpen, onOpenChange);
  const id = useId();
  const ownTriggerRef = useRef<HTMLElement | null>(null);
  const triggerRef = externalTriggerRef ?? ownTriggerRef;
  return (
    <DialogContext.Provider
      value={{ open: isOpen, setOpen, titleId: `${id}-title`, descriptionId: `${id}-description`, triggerRef }}
    >
      {children}
    </DialogContext.Provider>
  );
};

// ==========================================
// BUTTONS (trigger and close)
// ==========================================
type ButtonVariant = "primary" | "soft" | "danger" | "plain";

type PillButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  /** `plain` adds no styling, so you can bring your own button. `danger` is for destructive confirms. */
  variant?: ButtonVariant;
};

const pillClass = (variant: ButtonVariant) =>
  variant === "plain"
    ? ""
    : cn(
        "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-sm font-medium transition-[background-color,opacity,transform] duration-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
        SETTLE_CLASS,
        FOCUS,
        variant === "soft" && cn("text-foreground", WELL, WELL_HOVER),
        variant === "primary" && "bg-primary text-primary-foreground hover:opacity-90",
        variant === "danger" && "bg-destructive text-white hover:opacity-90",
      );

/** Opens the dialog. */
export const DialogTrigger = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant = "primary", type = "button", onClick, ...props }, ref) => {
    const { open, setOpen, triggerRef } = useDialog();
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
DialogTrigger.displayName = "DialogTrigger";

/** Closes the dialog. Use it for the footer's cancel and confirm buttons. */
export const DialogClose = React.forwardRef<HTMLButtonElement, PillButtonProps>(
  ({ className, variant = "soft", type = "button", onClick, ...props }, ref) => {
    const { setOpen } = useDialog();
    return (
      <button
        ref={ref}
        type={type}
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
DialogClose.displayName = "DialogClose";

// ==========================================
// CONTENT (portal, veil, panel)
// The panel grows out of the trigger: a drop of the panel's own surface leaves
// the button, travels to where the dialog sits and swells into it, then the
// content blurs in. Closing reverses it. Under 640 px it is a bottom sheet with a handle: pull it down,
// or flick it, to dismiss.
// ==========================================
const DISMISS_DISTANCE = 110;
const DISMISS_VELOCITY = 0.6;
const isSheet = () => !window.matchMedia("(min-width: 640px)").matches;

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SIZES = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-lg",
  lg: "sm:max-w-2xl",
  xl: "sm:max-w-5xl",
} as const;

const DROP_MS = 600;
const DROP_EASE = "cubic-bezier(0.32, 0.72, 0, 1)";
/** How far through the open the drop has landed and the real panel takes over. */
const LANDED = 0.78;
const PANEL_RADIUS = 28;

type Box = { left: string; top: string; width: string; height: string; borderRadius: string };

/** A box in the layer's own coordinates, with a corner radius that fits it. */
function boxOf(el: HTMLElement, layer: DOMRect, radius: number, k: number): Box {
  const r = el.getBoundingClientRect();
  return {
    left: `${(r.left - layer.left) / k}px`,
    top: `${(r.top - layer.top) / k}px`,
    width: `${r.width / k}px`,
    height: `${r.height / k}px`,
    borderRadius: `${Math.min(radius, r.width / k / 2, r.height / k / 2)}px`,
  };
}

/** The trigger's own corner radius in px, whether it is written as px, rem or a percentage. */
function radiusOf(el: HTMLElement) {
  const raw = getComputedStyle(el).borderTopLeftRadius;
  const r = el.getBoundingClientRect();
  return raw.endsWith("%") ? (parseFloat(raw) / 100) * Math.min(r.width, r.height) : parseFloat(raw) || 0;
}

/** Where the drop starts and ends, or null when there is no visible trigger to come from. */
function dropPath(layer: HTMLElement, panel: HTMLElement, trigger: HTMLElement | null) {
  if (!trigger || !trigger.isConnected) return null;
  const t = trigger.getBoundingClientRect();
  if (t.width === 0 || t.height === 0) return null;
  const l = layer.getBoundingClientRect();
  // A scaled preview shrinks every rect; the drop lives in the layer's own units.
  const k = layer.offsetWidth > 0 ? l.width / layer.offsetWidth : 1;
  return { from: boxOf(trigger, l, radiusOf(trigger) / k, k), to: boxOf(panel, l, PANEL_RADIUS, k) };
}

export type DialogContentProps = React.HTMLAttributes<HTMLDivElement> & {
  /** Panel width on a wide screen: about 24rem, 32rem, 42rem or 64rem. */
  size?: keyof typeof SIZES;
  /** The round close button in the corner. Turn it off when the user must pick one of your own buttons. */
  closeButton?: boolean;
  /** Classes for the drop that grows out of the trigger. Match it to the panel when the panel is not `bg-card`. */
  dropClassName?: string;
};

export const DialogContent = ({
  className,
  dropClassName,
  children,
  size = "md",
  closeButton = true,
  ...props
}: DialogContentProps) => {
  const { open, setOpen, titleId, descriptionId, triggerRef } = useDialog();
  const id = useId();
  const [present, setPresent] = useState(open);
  const panelRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<HTMLSpanElement>(null);
  const animations = useRef<Animation[]>([]);
  const openRef = useRef(open);
  openRef.current = open;

  // Keep the layer mounted while it plays its exit.
  useEffect(() => {
    if (open) setPresent(true);
  }, [open]);

  // The drop is the trigger while the dialog is out, so the trigger steps aside.
  // It comes back, fading in, as the drop lands on it.
  useEffect(() => {
    const trigger = triggerRef.current;
    if (!present || !trigger || prefersReducedMotion()) return;
    trigger.style.transition = "none";
    trigger.style.opacity = "0";
    return () => {
      trigger.style.transition = "";
      trigger.style.opacity = "";
    };
  }, [present, triggerRef]);

  const away = (panel: HTMLElement) =>
    isSheet() ? `translateY(${panel.offsetHeight + 16}px)` : "translateY(10px) scale(0.985)";

  useIsoLayoutEffect(() => {
    const panel = panelRef.current;
    const veil = veilRef.current;
    if (!present || !panel || !veil) return;
    animations.current.forEach((a) => a.cancel());
    animations.current = [];
    const reduced = prefersReducedMotion();

    if (open) {
      if (reduced) return;
      const drop = dropRef.current;
      const path = layerRef.current ? dropPath(layerRef.current, panel, triggerRef.current) : null;
      const veilIn = veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: path ? 500 : 600, easing: SETTLE });
      if (path && drop && triggerRef.current) {
        triggerRef.current.style.transition = "none";
        triggerRef.current.style.opacity = "0";
        animations.current = [
          veilIn,
          drop.animate([path.from, path.to], { duration: DROP_MS, easing: DROP_EASE }),
          // The drop and the panel swap in one frame. A cross-fade would leave both
          // part-transparent, and the dark veil would flash through the card.
          drop.animate([{ opacity: 1 }, { opacity: 1, offset: LANDED, easing: "step-start" }, { opacity: 0 }], { duration: DROP_MS }),
          // The real panel stays hidden until the drop has landed on its exact box.
          panel.animate([{ opacity: 0 }, { opacity: 0, offset: LANDED, easing: "step-start" }, { opacity: 1 }], { duration: DROP_MS }),
        ];
      } else {
        animations.current = [
          veilIn,
          panel.animate(
            [
              { opacity: 0, filter: "blur(10px)", transform: away(panel) },
              { opacity: 1, filter: "blur(2px)", transform: "none", offset: 0.55 },
              { opacity: 1, filter: "blur(0px)", transform: "none" },
            ],
            { duration: 700, easing: SETTLE },
          ),
        ];
      }
      arriveIn(panel, path ? DROP_MS * LANDED - 40 : 180, "[data-dialog-body] > *, [data-dialog-footer] > *", 1.5);
      return;
    }

    if (reduced) {
      setPresent(false);
      return;
    }
    // A dragged sheet leaves from where the pointer let go of it.
    const from = panel.style.transform || "none";
    const veilFrom = getComputedStyle(veil).opacity;
    const drop = dropRef.current;
    const path = from === "none" && layerRef.current ? dropPath(layerRef.current, panel, triggerRef.current) : null;
    panel.style.transform = "";
    veil.style.opacity = "";
    const fade = veil.animate([{ opacity: Number(veilFrom) }, { opacity: 0 }], {
      duration: 320,
      easing: "ease-in",
      fill: "forwards",
    });
    if (path && drop) {
      // The panel hands over to the drop at once, and the drop shrinks back into the button.
      const hide = panel.animate([{ opacity: 0 }, { opacity: 0 }], { duration: 1, fill: "forwards" });
      const shrink = drop.animate([path.to, path.from], {
        duration: 380,
        easing: "cubic-bezier(0.65, 0, 0.35, 1)",
        fill: "forwards",
      });
      const show = drop.animate([{ opacity: 1 }, { opacity: 1 }], { duration: 380, fill: "forwards" });
      animations.current = [hide, shrink, show, fade];
      shrink.finished
        .then(() => {
          if (openRef.current) return;
          const trigger = triggerRef.current;
          if (trigger) {
            trigger.style.transition = "opacity 220ms linear";
            trigger.style.opacity = "";
          }
          const out = drop.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, fill: "forwards" });
          animations.current.push(out);
          return out.finished.then(() => !openRef.current && setPresent(false));
        })
        .catch(() => {});
      return;
    }
    const exit = panel.animate(
      [
        { opacity: 1, filter: "blur(0px)", transform: from },
        { opacity: 0, filter: "blur(6px)", transform: away(panel) },
      ],
      { duration: 250, easing: "cubic-bezier(0.55, 0, 1, 0.45)", fill: "forwards" },
    );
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
    openStack.push(id);
    const frame = requestAnimationFrame(() => {
      const first =
        panel?.querySelector<HTMLElement>("[data-autofocus], [autofocus]") ??
        Array.from(panel?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? []).find((el) => !el.hasAttribute("data-dialog-close"));
      (first ?? panel)?.focus({ preventScroll: true });
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && openStack[openStack.length - 1] === id) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKey);
      openStack.splice(openStack.indexOf(id), 1);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previous?.focus?.({ preventScroll: true });
    };
  }, [open, present, setOpen, id, triggerRef]);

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
    // A dialog opened inside this one portals out of it but still bubbles here.
    if (e.key !== "Tab" || !e.currentTarget.contains(e.target as Node)) return;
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

  // A docs preview marks its card as a boundary: the dialog then opens inside it.
  // It may carry a scaled host, so the dialog keeps the proportions of what it covers.
  const card = triggerRef.current?.closest<HTMLElement>("[data-overlay-boundary]") ?? null;
  const boundary = card?.querySelector<HTMLElement>(":scope > [data-overlay-host]") ?? card;

  return createPortal(
    <div ref={layerRef} className={cn(boundary ? "pointer-events-auto absolute" : "fixed", "inset-0 z-50")}>
      <div
        ref={veilRef}
        aria-hidden
        onClick={() => setOpen(false)}
        className="absolute inset-0 bg-black/25 backdrop-blur-[3px] dark:bg-black/50"
      />
      <span
        ref={dropRef}
        aria-hidden
        className={cn("pointer-events-none absolute z-10 bg-card opacity-0 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60", dropClassName)}
      />
      <div className="pointer-events-none relative flex h-full items-end justify-center p-2 sm:items-center sm:p-6">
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
            "pointer-events-auto relative flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-[1.75rem] bg-card text-foreground outline-none ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60",
            SIZES[size],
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
          {closeButton && (
            <button
              type="button"
              data-dialog-close=""
              data-arrive=""
              aria-label="Close"
              onClick={() => setOpen(false)}
              className={cn(
                "absolute right-4 top-3 z-10 grid size-9 cursor-pointer place-items-center rounded-full text-muted-foreground transition-[background-color,color,transform] duration-500 hover:text-foreground active:scale-[0.98] sm:top-4",
                SETTLE_CLASS,
                WELL,
                WELL_HOVER,
                FOCUS,
              )}
            >
              <XIcon className="size-4" />
            </button>
          )}
          {children}
        </div>
      </div>
    </div>,
    boundary ?? document.body,
  );
};

// ==========================================
// HEADER, BODY, FOOTER
// ==========================================
const TONES = {
  default: "text-muted-foreground",
  danger: "bg-destructive/10 text-destructive",
  success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
} as const;

export type DialogHeaderProps = Omit<React.HTMLAttributes<HTMLDivElement>, "title"> & {
  /** An animated icon, shown in a round well above the title. */
  icon?: React.ReactNode;
  /** Colours the icon well: `danger` for destructive confirms, `success` for a finished action. */
  tone?: keyof typeof TONES;
  /** `center` stacks the icon, title and description on the middle line, for settings and announcements. */
  align?: "start" | "center";
};

/** The optional icon, then the title over the description. Leaves room for the close button. */
export const DialogHeader = ({ icon, tone = "default", align = "start", className, children, ...props }: DialogHeaderProps) => (
  <div data-row="" className={cn(
      "flex shrink-0 flex-col gap-4 px-6 pb-4 pt-2 sm:pt-6",
      align === "center" ? "items-center px-16 text-center" : "items-start pr-16",
      className,
    )}
    {...props}
  >
    {icon && (
      <span
        data-arrive=""
        className={cn("grid size-11 place-items-center rounded-full [&_svg]:size-5", tone === "default" ? WELL : "", TONES[tone])}
      >
        {icon}
      </span>
    )}
    <div data-arrive="" className="min-w-0">
      {children}
    </div>
  </div>
);

export const DialogTitle = ({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => {
  const { titleId } = useDialog();
  return <h2 id={titleId} className={cn("text-lg font-semibold tracking-tight text-foreground", className)} {...props} />;
};

export const DialogDescription = ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => {
  const { descriptionId } = useDialog();
  return <p id={descriptionId} className={cn("mt-1 text-sm text-muted-foreground", className)} {...props} />;
};

/** Blurs a section's parts in again whenever `swapKey` changes, but not on mount. */
function useSwapArrive<T extends HTMLElement>(swapKey: React.Key | undefined, loose: string) {
  const ref = useRef<T>(null);
  const last = useRef(swapKey);
  useEffect(() => {
    if (last.current === swapKey) return;
    last.current = swapKey;
    if (ref.current) arriveIn(ref.current, 0, loose, 1.5);
  }, [swapKey, loose]);
  return ref;
}

/**
 * The scrolling middle, so a long form never pushes the header or footer away.
 * Change `swapKey` (a step, a tab) and its content blurs in again.
 */
export const DialogBody = ({
  className,
  swapKey,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { swapKey?: React.Key }) => {
  const ref = useSwapArrive<HTMLDivElement>(swapKey, "[data-dialog-body] > *");
  return (
    <div
      ref={ref}
      data-dialog-body=""
      className={cn("min-h-0 flex-1 overflow-y-auto px-6 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", className)}
      {...props}
    />
  );
};

/** The buttons row. Give it the same `swapKey` as the body and the buttons blur in when the step changes. */
export const DialogFooter = ({
  className,
  swapKey,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { swapKey?: React.Key }) => {
  const ref = useSwapArrive<HTMLDivElement>(swapKey, "[data-dialog-footer] > *");
  return (
    <div
      ref={ref}
      data-dialog-footer=""
      className={cn("flex shrink-0 flex-col-reverse gap-3 px-6 pb-6 pt-4 sm:flex-row sm:justify-end", className)}
      {...props}
    />
  );
};
