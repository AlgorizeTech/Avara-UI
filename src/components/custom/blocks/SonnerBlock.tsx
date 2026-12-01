"use client";

import {
  CheckCircle2Icon as CheckCircle2,
  CircleAlertIcon as CircleAlert,
  InfoIcon as Info,
  XIcon as X,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  type ToastObserver,
  type ToastProps,
  toastState,
} from "./sonner-store";

/** Soft settle, the house curve for hover and size changes. */
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const GAP = 10;
const PEEK = 12;
const LEAVE_MS = 260;

export interface ToasterProps {
  position?:
    | "bottom-right"
    | "bottom-center"
    | "bottom-left"
    | "top-right"
    | "top-center"
    | "top-left";
  /** Show every toast in full instead of a collapsed stack. Hovering also expands the stack. */
  expand?: boolean;
  /**
   * Anchor the stack to its nearest positioned ancestor instead of the
   * viewport. Use it for toasts inside a panel, a preview or a dialog.
   */
  contained?: boolean;
  /** A channel from `createToastStore()`. Defaults to the shared app-wide channel. */
  store?: ToastObserver;
}

interface RenderedToast {
  toast: ToastProps;
  leaving: boolean;
}

// ==========================================
// TOASTER (mount once, near the app root)
// ==========================================
export function Toaster({
  position = "bottom-right",
  expand = false,
  contained = false,
  store = toastState,
}: ToasterProps) {
  const [rendered, setRendered] = useState<RenderedToast[]>([]);
  const [heights, setHeights] = useState<Record<string, number>>({});
  const [isHovered, setIsHovered] = useState(false);
  const renderedRef = useRef<RenderedToast[]>([]);
  const removeTimers = useRef(new Map<string, ReturnType<typeof setTimeout>>());

  // A dismissed toast stays for a moment so it can blur out, then goes.
  useEffect(() => {
    const timers = removeTimers.current;
    const unsubscribe = store.subscribe((list) => {
      const live = new Set(list.map((t) => t.id));
      const previous = renderedRef.current;
      const added = list.filter((t) => !previous.some((p) => p.toast.id === t.id));
      const kept = previous.map((p) => {
        const current = list.find((t) => t.id === p.toast.id);
        if (current) return { toast: current, leaving: false };
        if (!p.leaving && !live.has(p.toast.id)) {
          timers.set(
            p.toast.id,
            setTimeout(() => {
              timers.delete(p.toast.id);
              const next = renderedRef.current.filter(
                (item) => item.toast.id !== p.toast.id,
              );
              renderedRef.current = next;
              setRendered(next);
            }, LEAVE_MS),
          );
        }
        return { ...p, leaving: true };
      });
      const next = [...added.map((t) => ({ toast: t, leaving: false })), ...kept];
      renderedRef.current = next;
      setRendered(next);
    });
    return () => {
      unsubscribe();
      timers.forEach((timer) => clearTimeout(timer));
      timers.clear();
    };
  }, [store]);

  const reportHeight = useCallback((id: string, height: number) => {
    setHeights((prev) => (prev[id] === height ? prev : { ...prev, [id]: height }));
  }, []);

  if (rendered.length === 0) return null;

  const isTop = position.startsWith("top");
  const isExpanded = expand || isHovered;
  const heightOf = (t: RenderedToast) => heights[t.toast.id] ?? 64;
  const frontHeight = heightOf(rendered[0]);
  const stackHeight = isExpanded
    ? rendered.reduce((sum, t, i) => sum + heightOf(t) + (i ? GAP : 0), 0)
    : frontHeight;

  const positionClasses = {
    "bottom-right": "bottom-0 right-0 items-end",
    "bottom-center": "bottom-0 left-1/2 -translate-x-1/2 items-center",
    "bottom-left": "bottom-0 left-0 items-start",
    "top-right": "top-0 right-0 items-end",
    "top-center": "top-0 left-1/2 -translate-x-1/2 items-center",
    "top-left": "top-0 left-0 items-start",
  };

  let offsetSoFar = 0;

  return (
    <section
      aria-label="Notifications"
      aria-live="polite"
      className={cn(
        contained ? "absolute" : "fixed",
        "pointer-events-none z-[9999] flex p-3 outline-none sm:p-4",
        contained
          ? "w-[min(356px,100%)]"
          : "w-[min(356px,calc(100vw-1.25rem))]",
        positionClasses[position],
      )}
      onPointerEnter={(event) => event.pointerType === "mouse" && setIsHovered(true)}
      onPointerLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          "relative w-full transition-[height] duration-500 motion-reduce:transition-none",
          SOFT,
        )}
        style={{ height: stackHeight }}
      >
        {rendered.map((item, index) => {
          const offset = isExpanded ? offsetSoFar : index * PEEK;
          offsetSoFar += heightOf(item) + GAP;
          const scale = isExpanded ? 1 : 1 - index * 0.05;
          const dir = isTop ? 1 : -1;
          const hidden = !isExpanded && index > 2;

          return (
            <div
              key={item.toast.id}
              className={cn(
                "pointer-events-auto absolute inset-x-0 transition-[transform,opacity] duration-500 motion-reduce:transition-none",
                SOFT,
                isTop ? "top-0" : "bottom-0",
                !isExpanded && index > 0 && "overflow-hidden rounded-[1.25rem]",
              )}
              style={{
                zIndex: 100 - index,
                transform: `translateY(${dir * offset}px) scale(${scale})`,
                transformOrigin: isTop ? "top center" : "bottom center",
                opacity: hidden ? 0 : !isExpanded && index > 0 ? 1 - index * 0.2 : 1,
                height: !isExpanded && index > 0 ? frontHeight : undefined,
                pointerEvents: hidden || item.leaving ? "none" : undefined,
              }}
            >
              <ToastCard
                toast={item.toast}
                leaving={item.leaving}
                fromTop={isTop}
                onHeight={reportHeight}
                onDismiss={() => store.dismiss(item.toast.id)}
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}

// ==========================================
// INDIVIDUAL TOAST CARD
// ==========================================
const STATUS = {
  success: {
    chip: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
    Icon: CheckCircle2,
  },
  error: {
    chip: "bg-red-500/10 text-red-600 dark:text-red-400",
    Icon: CircleAlert,
  },
  info: {
    chip: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
    Icon: Info,
  },
} as const;

function ToastCard({
  toast: item,
  leaving,
  fromTop,
  onHeight,
  onDismiss,
}: {
  toast: ToastProps;
  leaving: boolean;
  fromTop: boolean;
  onHeight: (id: string, height: number) => void;
  onDismiss: () => void;
}) {
  const { id, title, description, type = "default", action } = item;
  const status = type === "default" ? null : STATUS[type];
  const cardRef = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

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

  const visible = shown && !leaving;

  return (
    <div
      ref={cardRef}
      role={type === "error" ? "alert" : "status"}
      className={cn(
        "group relative flex w-full items-start gap-3 rounded-[1.25rem] bg-card p-3.5 pr-11 text-card-foreground",
        "ring-1 ring-[#F7F7F6] dark:ring-border/60",
        "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        "transition-[opacity,filter,translate] motion-reduce:transition-none",
        SOFT,
        leaving ? "duration-200" : "duration-500",
        visible
          ? "translate-y-0 opacity-100 [filter:none]"
          : leaving
            ? "-translate-y-1 opacity-0 [filter:blur(6px)]"
            : cn(
                "opacity-0 [filter:blur(10px)]",
                fromTop ? "-translate-y-3.5" : "translate-y-3.5",
              ),
      )}
    >
      {status && (
        <span
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-full",
            status.chip,
          )}
        >
          <status.Icon className="size-4" animateOnMount animated={false} />
        </span>
      )}

      <div className="min-w-0 flex-1 py-0.5">
        <p className="text-sm font-medium leading-snug tracking-[-0.01em]">
          {title}
        </p>
        {description && (
          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
        {action && (
          <button
            type="button"
            onClick={() => {
              action.onClick();
              onDismiss();
            }}
            className={cn(
              "mt-2.5 inline-flex h-8 cursor-pointer items-center rounded-full bg-[#F7F7F6] px-3.5 text-xs font-medium text-foreground",
              "transition-[background-color,transform] duration-500 hover:bg-[#EFEFED] active:scale-[0.98] motion-reduce:transition-none",
              "dark:bg-background/50 dark:hover:bg-background/70",
              "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
              SOFT,
            )}
          >
            {action.label}
          </button>
        )}
      </div>

      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className={cn(
          "absolute right-2.5 top-2.5 flex size-7 cursor-pointer items-center justify-center rounded-full text-muted-foreground opacity-0",
          "transition-[opacity,background-color,color] duration-500 hover:bg-[#F7F7F6] hover:text-foreground dark:hover:bg-background/50",
          "group-hover:opacity-100 focus-visible:opacity-100 motion-reduce:transition-none",
          "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          SOFT,
        )}
      >
        <X className="size-3.5" />
      </button>
    </div>
  );
}
