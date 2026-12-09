"use client";

import {
  CheckCircle2Icon,
  CircleAlertIcon,
  InfoIcon,
  LoaderCircleIcon,
  TriangleAlertIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  type HTMLAttributes,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

// ==========================================
// TYPES (shared by Sonner and Toast)
// ==========================================
export type ToastType = "default" | "success" | "error" | "warning" | "info" | "loading";
export type ToastVariant = "default" | "solid";
export type ToastPosition =
  | "bottom-right"
  | "bottom-center"
  | "bottom-left"
  | "top-right"
  | "top-center"
  | "top-left";

export interface ToastButton {
  label: string;
  onClick?: () => void;
}

export interface ToastData {
  id: string;
  title: string;
  description?: string;
  type?: ToastType;
  /** Auto-dismiss delay in ms. `Infinity` or `0` keeps it until dismissed. Loading toasts never auto-dismiss. */
  duration?: number;
  /** Primary button. Clicking it runs `onClick` and dismisses the toast. */
  action?: ToastButton;
  /** Secondary button, shown beside the action. */
  cancel?: ToastButton;
  /** Replaces the status icon. An avatar, a logo, any node. */
  icon?: ReactNode;
  /** Small text beside the title, such as "now" or "2m". */
  meta?: string;
}

export const DEFAULT_DURATION = 4000;

// ==========================================
// LOOKUP TABLES (colours first, markup below)
// ==========================================
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const TRAY = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

const GAP = 10;
const PEEK = 12;
const VISIBLE = 3;
const LEAVE_MS = 260;
const SWIPE_DISMISS = 72;
const RING = 12 * 2 * Math.PI;

interface Skin {
  card: string;
  /** Secondary text. */
  muted: string;
  /** Text that must read as primary. */
  strong: string;
  /** The sliding hover highlight behind the buttons. */
  pill: string;
  /** Hover step on the close button. */
  closeHover: string;
  /** The countdown ring around the close button. */
  ring: string;
  chip: Record<ToastType, string>;
}

const SKINS: Record<ToastVariant, Skin> = {
  default: {
    card: `bg-card text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 ${TRAY}`,
    muted: "text-muted-foreground",
    strong: "text-foreground",
    pill: "bg-foreground/[0.06]",
    closeHover: "hover:bg-[#F7F7F6] dark:hover:bg-background/50",
    ring: "text-foreground/25",
    chip: {
      default: "bg-[#F7F7F6] text-foreground dark:bg-background/50",
      loading: "bg-[#F7F7F6] text-muted-foreground dark:bg-background/50",
      success: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      error: "bg-red-500/10 text-red-600 dark:text-red-400",
      warning: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
      info: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    },
  },
  solid: {
    card: `bg-foreground text-background ring-1 ring-foreground ${TRAY}`,
    muted: "text-background/60",
    strong: "text-background",
    pill: "bg-background/10",
    closeHover: "hover:bg-background/10",
    ring: "text-background/35",
    chip: {
      default: "bg-background/10 text-background",
      loading: "bg-background/10 text-background/70",
      success: "bg-emerald-400/15 text-emerald-400 dark:bg-emerald-600/10 dark:text-emerald-600",
      error: "bg-red-400/15 text-red-400 dark:bg-red-600/10 dark:text-red-600",
      warning: "bg-amber-400/15 text-amber-400 dark:bg-amber-600/10 dark:text-amber-600",
      info: "bg-sky-400/15 text-sky-400 dark:bg-blue-600/10 dark:text-blue-600",
    },
  },
};

const ICONS = {
  success: CheckCircle2Icon,
  error: CircleAlertIcon,
  warning: TriangleAlertIcon,
  info: InfoIcon,
} as const;

const POSITIONS: Record<ToastPosition, string> = {
  "bottom-right": "bottom-0 right-0",
  "bottom-center": "bottom-0 left-1/2 -translate-x-1/2",
  "bottom-left": "bottom-0 left-0",
  "top-right": "top-0 right-0",
  "top-center": "top-0 left-1/2 -translate-x-1/2",
  "top-left": "top-0 left-0",
};

// ==========================================
// BLUR CELL: every part of a toast arrives with focus pulling in
// ==========================================
function Cell({
  index = 0,
  children,
  ...rest
}: { index?: number } & HTMLAttributes<HTMLDivElement>) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const animation = el.animate(
      [
        { opacity: 0, filter: "blur(8px)", transform: "translateY(8px)" },
        { opacity: 1, filter: "blur(0px)", transform: "translateY(0px)" },
      ],
      { duration: 320, delay: 70 + index * 40, easing: EASE, fill: "backwards" },
    );
    return () => animation.cancel();
    // Runs once per mount; a new `key` replays it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={ref} {...rest}>
      {children}
    </div>
  );
}

// ==========================================
// ONE TOAST
// ==========================================
function ToastCard({
  toast: item,
  variant,
  leaving,
  paused,
  fromTop,
  onHeight,
  onDismiss,
}: {
  toast: ToastData;
  variant: ToastVariant;
  leaving: boolean;
  paused: boolean;
  fromTop: boolean;
  onHeight: (id: string, height: number) => void;
  onDismiss: () => void;
}) {
  const { id, title, description, type = "default", action, cancel, icon, meta } = item;
  const skin = SKINS[variant];
  const duration = item.duration ?? DEFAULT_DURATION;
  const timed = type !== "loading" && Number.isFinite(duration) && duration > 0;

  const cardRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const clock = useRef<Animation | null>(null);
  const drag = useRef<number | null>(null);
  const dismissRef = useRef(onDismiss);
  dismissRef.current = onDismiss;
  const [shown, setShown] = useState(false);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

  // Enter from a blur on the next frame, so the transition has a start state.
  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // The stack lays toasts out from their real heights.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const report = () => onHeight(id, el.offsetHeight);
    report();
    const observer = new ResizeObserver(report);
    observer.observe(el);
    return () => observer.disconnect();
  }, [id, onHeight]);

  // The countdown ring is also the clock: when it has drawn itself away, the
  // toast goes. Pausing the ring pauses the toast.
  useEffect(() => {
    const circle = ringRef.current;
    if (!timed || !circle) return;
    const animation = circle.animate(
      [{ strokeDashoffset: 0 }, { strokeDashoffset: RING }],
      { duration, easing: "linear", fill: "forwards" },
    );
    clock.current = animation;
    animation.finished.then(() => dismissRef.current(), () => {});
    return () => {
      animation.cancel();
      clock.current = null;
    };
  }, [timed, duration, type]);

  useEffect(() => {
    const animation = clock.current;
    if (!animation) return;
    if (paused || leaving) animation.pause();
    else animation.play();
  }, [paused, leaving, timed, duration, type]);

  // Swipe sideways to dismiss (touch and pen; a mouse has the close button).
  const swipe = (el: HTMLElement | null, dx: number, settle: boolean) => {
    if (!el) return;
    el.style.transition = settle ? "" : "none";
    el.style.transform = dx ? `translateX(${dx}px)` : "";
    el.style.opacity = dx ? String(1 - Math.min(Math.abs(dx) / 220, 0.6)) : "";
  };

  const visible = shown && !leaving;
  const StatusIcon = type === "default" ? null : type === "loading" ? LoaderCircleIcon : ICONS[type];

  return (
    <div
      ref={swipeRef}
      className={cn(
        "touch-pan-y transition-[transform,opacity] duration-500 motion-reduce:transition-none",
        SOFT,
      )}
      onPointerDown={(event) => {
        if (event.pointerType === "mouse" || (event.target as Element).closest("button")) return;
        drag.current = event.clientX;
        event.currentTarget.setPointerCapture(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (drag.current === null) return;
        swipe(swipeRef.current, event.clientX - drag.current, false);
      }}
      onPointerUp={(event) => {
        if (drag.current === null) return;
        const dx = event.clientX - drag.current;
        drag.current = null;
        if (Math.abs(dx) > SWIPE_DISMISS) {
          swipe(swipeRef.current, Math.sign(dx) * 320, true);
          onDismiss();
        } else {
          swipe(swipeRef.current, 0, true);
        }
      }}
      onPointerCancel={() => {
        drag.current = null;
        swipe(swipeRef.current, 0, true);
      }}
    >
      <div
        ref={cardRef}
        role={type === "error" ? "alert" : "status"}
        className={cn(
          "group relative flex w-full items-start gap-3 rounded-[1.25rem] p-3 pr-12 sm:p-3.5 sm:pr-12",
          skin.card,
          "transition-[opacity,filter,translate] motion-reduce:transition-none",
          SOFT,
          leaving ? "duration-200" : "duration-500",
          visible
            ? "translate-y-0 opacity-100 [filter:none]"
            : leaving
              ? "-translate-y-1 opacity-0 [filter:blur(6px)]"
              : cn("opacity-0 [filter:blur(6px)]", fromTop ? "-translate-y-3.5" : "translate-y-3.5"),
        )}
      >
        {(icon || StatusIcon) && (
          <Cell key={`chip-${type}`} className="shrink-0">
            <span
              className={cn(
                "flex size-8 items-center justify-center overflow-hidden rounded-full sm:size-9",
                skin.chip[type],
              )}
            >
              {icon ??
                (StatusIcon && (
                  <StatusIcon
                    className={cn("size-4 sm:size-[1.125rem]", type === "loading" && "animate-spin")}
                    animateOnMount={type !== "loading"}
                    animated={false}
                  />
                ))}
            </span>
          </Cell>
        )}

        <div className="min-w-0 flex-1 py-0.5">
          <Cell key={`title-${type}`} index={1} className="flex items-baseline justify-between gap-2">
            <p className="text-[13px] font-medium leading-snug tracking-[-0.01em] sm:text-sm">{title}</p>
            {meta && <span className={cn("shrink-0 text-[11px]", skin.muted)}>{meta}</span>}
          </Cell>
          {description && (
            <Cell key={`desc-${type}`} index={2}>
              <p className={cn("mt-0.5 line-clamp-2 text-xs leading-relaxed", skin.muted)}>
                {description}
              </p>
            </Cell>
          )}
          {(action || cancel) && (
            <Cell
              key={`actions-${type}`}
              index={3}
              {...containerProps}
              className="relative -ml-2.5 mt-2 flex w-max items-center gap-0.5"
            >
              <span
                ref={pillRef}
                aria-hidden
                className={cn("pointer-events-none absolute left-0 top-0 rounded-full opacity-0", skin.pill)}
              />
              {action && (
                <button
                  type="button"
                  data-pill
                  onClick={() => {
                    action.onClick?.();
                    onDismiss();
                  }}
                  className={cn(
                    "relative z-10 inline-flex h-7 cursor-pointer items-center rounded-full px-2.5 text-xs font-semibold",
                    "transition-transform duration-200 active:scale-[0.98] motion-reduce:transition-none",
                    skin.strong,
                    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  )}
                >
                  {action.label}
                </button>
              )}
              {cancel && (
                <button
                  type="button"
                  data-pill
                  onClick={() => {
                    cancel.onClick?.();
                    onDismiss();
                  }}
                  className={cn(
                    "relative z-10 inline-flex h-7 cursor-pointer items-center rounded-full px-2.5 text-xs font-medium",
                    "transition-[color,transform] duration-300 active:scale-[0.98] motion-reduce:transition-none",
                    skin.muted,
                    "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  )}
                >
                  {cancel.label}
                </button>
              )}
            </Cell>
          )}
        </div>

        <Cell index={2} className="absolute right-2.5 top-2.5">
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className={cn(
              "relative flex size-7 cursor-pointer items-center justify-center rounded-full opacity-70",
              "transition-[opacity,background-color] duration-500 hover:opacity-100 motion-reduce:transition-none",
              skin.muted,
              skin.closeHover,
              SOFT,
              "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            )}
          >
            {timed && (
              <svg
                aria-hidden
                viewBox="0 0 28 28"
                className={cn("pointer-events-none absolute inset-0 size-7 -rotate-90", skin.ring)}
              >
                <circle
                  ref={ringRef}
                  cx="14"
                  cy="14"
                  r="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray={RING}
                />
              </svg>
            )}
            <XIcon className="size-3.5" />
          </button>
        </Cell>
      </div>
    </div>
  );
}

// ==========================================
// THE STACK
// ==========================================
export interface ToastViewportProps {
  /** Newest first. */
  toasts: ToastData[];
  onDismiss: (id: string) => void;
  position?: ToastPosition;
  variant?: ToastVariant;
  /** Keep every toast in full instead of a collapsed pile. Hover, focus and a tap expand it too. */
  expand?: boolean;
  /** Anchor to the nearest positioned ancestor instead of the viewport. */
  contained?: boolean;
}

interface Rendered {
  toast: ToastData;
  leaving: boolean;
}

export function ToastViewport({
  toasts,
  onDismiss,
  position = "bottom-right",
  variant = "default",
  expand = false,
  contained = false,
}: ToastViewportProps) {
  const [rendered, setRendered] = useState<Rendered[]>([]);
  const [heights, setHeights] = useState<Record<string, number>>({});
  const [engaged, setEngaged] = useState(false);
  const [focused, setFocused] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // A dismissed toast stays for a moment so it can blur out, then goes.
  useEffect(() => {
    setRendered((previous) => {
      const known = new Set(previous.map((p) => p.toast.id));
      const added = toasts.filter((t) => !known.has(t.id)).map((t) => ({ toast: t, leaving: false }));
      const kept = previous.map((p) => {
        const current = toasts.find((t) => t.id === p.toast.id);
        return current ? { toast: current, leaving: false } : { ...p, leaving: true };
      });
      return [...added, ...kept];
    });
  }, [toasts]);

  useEffect(() => {
    if (!rendered.some((r) => r.leaving)) return;
    const timer = setTimeout(() => setRendered((list) => list.filter((r) => !r.leaving)), LEAVE_MS);
    return () => clearTimeout(timer);
  }, [rendered]);

  // A touch has no hover: a tap opens the pile, a tap elsewhere closes it.
  useEffect(() => {
    if (!engaged) return;
    const away = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" && !sectionRef.current?.contains(event.target as Node)) {
        setEngaged(false);
      }
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [engaged]);

  const reportHeight = useCallback((id: string, height: number) => {
    setHeights((prev) => (prev[id] === height ? prev : { ...prev, [id]: height }));
  }, []);

  if (rendered.length === 0) return null;

  const isTop = position.startsWith("top");
  const align = position.endsWith("left") ? "items-start" : position.endsWith("right") ? "items-end" : "items-center";
  const interacting = engaged || focused;
  const isExpanded = expand || interacting;
  const heightOf = (r: Rendered) => heights[r.toast.id] ?? 64;
  const frontHeight = heightOf(rendered[0]);
  const stackHeight = isExpanded
    ? rendered.reduce((sum, r, i) => sum + heightOf(r) + (i ? GAP : 0), 0)
    : frontHeight + PEEK * (Math.min(rendered.length, VISIBLE) - 1);

  let offsetSoFar = 0;

  return (
    <section
      ref={sectionRef}
      aria-label="Notifications"
      aria-live="polite"
      className={cn(
        contained ? "absolute" : "fixed",
        "pointer-events-none z-[9999] flex p-3 outline-none sm:p-4",
        contained ? "w-[min(380px,100%)]" : "w-[min(380px,calc(100vw-1.25rem))]",
        POSITIONS[position],
        align,
      )}
      onPointerEnter={(event) => event.pointerType === "mouse" && setEngaged(true)}
      onPointerLeave={(event) => event.pointerType === "mouse" && setEngaged(false)}
      onPointerDown={(event) => event.pointerType !== "mouse" && setEngaged(true)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className={cn("relative w-full transition-[height] duration-500 motion-reduce:transition-none", SOFT)}
        style={{ height: stackHeight }}
      >
        {rendered.map((item, index) => {
          const offset = isExpanded ? offsetSoFar : index * PEEK;
          offsetSoFar += heightOf(item) + GAP;
          const scale = isExpanded ? 1 : 1 - index * 0.05;
          const hidden = !isExpanded && index >= VISIBLE;
          const behind = !isExpanded && index > 0;

          return (
            <div
              key={item.toast.id}
              className={cn(
                "pointer-events-auto absolute inset-x-0 transition-[transform,opacity] duration-500 motion-reduce:transition-none",
                SOFT,
                isTop ? "top-0" : "bottom-0",
                behind && "overflow-hidden rounded-[1.25rem]",
              )}
              style={{
                zIndex: 100 - index,
                transform: `translateY(${(isTop ? 1 : -1) * offset}px) scale(${scale})`,
                transformOrigin: isTop ? "top center" : "bottom center",
                opacity: hidden ? 0 : behind ? 1 - index * 0.2 : 1,
                height: behind ? frontHeight : undefined,
                pointerEvents: hidden || item.leaving ? "none" : undefined,
              }}
            >
              <ToastCard
                toast={item.toast}
                variant={variant}
                leaving={item.leaving}
                paused={interacting}
                fromTop={isTop}
                onHeight={reportHeight}
                onDismiss={() => onDismiss(item.toast.id)}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
