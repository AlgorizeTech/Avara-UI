"use client";

import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animate";
import { ChevronRightIcon, type IconComponent } from "@/components/custom/ui/animated-icons";
import {
  ARRIVE_FROM,
  ARRIVE_TO,
  SOFT_CURVE,
  mergeRefs,
  soft,
  styles,
  useIsoLayoutEffect,
  useItem,
  useNav,
  visible,
} from "@/components/custom/ui/navigation-menu-base";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

// ==========================================
// SPLIT: a flyout inside a panel
// ==========================================
// Wide screens: rows on the left, one gray well on the right that swaps with the
// row you point at. Phones: each row expands in place, accordion style, with its
// well right under it. The well can hold sub links or anything else.
interface SplitContextType {
  active: string | null;
  setActive: (value: string | null) => void;
  /** Under 640 px the rows expand in place instead of filling a second column. */
  compact: boolean;
  slots: Record<string, HTMLElement | null>;
  setSlot: (value: string, el: HTMLElement | null) => void;
}
const SplitContext = createContext<SplitContextType | null>(null);
const useSplit = () => {
  const ctx = useContext(SplitContext);
  if (!ctx) throw new Error("Split parts must be used within <NavigationMenuSplit>.");
  return ctx;
};

function useCompact() {
  const [compact, setCompact] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 639.98px)");
    const sync = () => setCompact(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return compact;
}

export interface NavigationMenuSplitProps extends Omit<HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  /** The row whose well shows first. */
  defaultValue: string;
}

export const NavigationMenuSplit = forwardRef<HTMLDivElement, NavigationMenuSplitProps>(
  ({ defaultValue, className, children, ...props }, ref) => {
    const [active, setActive] = useState<string | null>(defaultValue);
    const [slots, setSlots] = useState<Record<string, HTMLElement | null>>({});
    const setSlot = useCallback((value: string, el: HTMLElement | null) => {
      setSlots((prev) => (prev[value] === el ? prev : { ...prev, [value]: el }));
    }, []);
    const compact = useCompact();

    return (
      <SplitContext.Provider value={{ active, setActive, compact, slots, setSlot }}>
        <div ref={ref} data-split className={cn("grid gap-1 sm:grid-cols-[13rem_minmax(0,1fr)]", className)} {...props}>
          {children}
        </div>
      </SplitContext.Provider>
    );
  },
);
NavigationMenuSplit.displayName = "NavigationMenuSplit";

/** The left column. On wide screens a well slides to the row that is showing. */
export const NavigationMenuSplitList = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, children, onKeyDown, ...props }, ref) => {
    const { active, compact } = useSplit();
    const listRef = useRef<HTMLDivElement>(null);
    const [box, setBox] = useState<{ y: number; h: number } | null>(null);
    const [armed, setArmed] = useState(false);

    useIsoLayoutEffect(() => {
      const row = compact ? null : listRef.current?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
      if (!row) return;
      const measure = () => setBox({ y: row.offsetTop, h: row.offsetHeight });
      measure();
      const observer = new ResizeObserver(measure);
      observer.observe(row);
      return () => observer.disconnect();
    }, [active, compact]);

    useEffect(() => {
      if (!box || armed) return;
      const frame = requestAnimationFrame(() => setArmed(true));
      return () => cancelAnimationFrame(frame);
    }, [box, armed]);

    return (
      <div
        ref={mergeRefs(ref, listRef)}
        role={compact ? undefined : "tablist"}
        aria-orientation={compact ? undefined : "vertical"}
        className={cn("relative flex flex-col gap-1", className)}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.key !== "ArrowRight" || compact) return;
          const pane = e.currentTarget.closest("[data-split]")?.querySelector<HTMLElement>('[role="tabpanel"][aria-hidden="false"]');
          const first = visible(pane ?? null)[0];
          if (first) {
            e.preventDefault();
            first.focus();
          }
        }}
        {...props}
      >
        <span
          aria-hidden
          style={{ transform: box ? `translateY(${box.y}px)` : undefined, height: box?.h, opacity: box && !compact ? 1 : 0 }}
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 rounded-[1.25rem]",
            styles.well,
            armed && "transition-[transform,height,opacity] duration-500 motion-reduce:transition-none",
            armed && soft,
          )}
        />
        {children}
      </div>
    );
  },
);
NavigationMenuSplitList.displayName = "NavigationMenuSplitList";

export interface NavigationMenuSplitTriggerProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Matches the `value` of the pane it opens. */
  value: string;
  icon?: IconComponent;
  description?: ReactNode;
}

/**
 * A row on the left. Pointing at it, focusing it or tapping it shows its well.
 * On a phone a tap expands it in place, and a second tap folds it again.
 */
export const NavigationMenuSplitTrigger = forwardRef<HTMLButtonElement, NavigationMenuSplitTriggerProps>(
  ({ value, icon: Icon, description, children, className, onPointerEnter, onFocus, onClick, ...props }, ref) => {
    const { id } = useNav();
    const item = useItem();
    const { active, setActive, compact, setSlot } = useSplit();
    const on = active === value;
    const paneId = `${id}-${item.value}-${value}`;
    const slotRef = useCallback((el: HTMLDivElement | null) => setSlot(value, el), [setSlot, value]);

    return (
      <>
        <button
          ref={ref}
          type="button"
          role={compact ? undefined : "tab"}
          data-pill
          data-arrive
          aria-selected={compact ? undefined : on}
          aria-expanded={compact ? on : undefined}
          aria-controls={paneId}
          className={cn(styles.row, "group w-full items-center text-left", className)}
          onPointerEnter={(e) => {
            onPointerEnter?.(e);
            if (!compact && e.pointerType !== "touch") setActive(value);
          }}
          onFocus={(e) => {
            onFocus?.(e);
            if (!compact) setActive(value);
          }}
          onClick={(e) => {
            onClick?.(e);
            setActive(compact && on ? null : value);
          }}
          {...props}
        >
          {Icon && (
            <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              <Icon className="size-4" />
            </span>
          )}
          <span className="min-w-0">
            <span className="block text-sm font-medium">{children}</span>
            {description && <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">{description}</span>}
          </span>
          <span
            className={cn(
              "ml-auto shrink-0 text-muted-foreground transition-[opacity,transform] duration-500 motion-reduce:transition-none",
              soft,
              compact
                ? on
                  ? "rotate-90 opacity-100"
                  : "opacity-60"
                : on
                  ? "translate-x-0 opacity-100"
                  : "-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60",
            )}
          >
            <ChevronRightIcon className="size-4" />
          </span>
        </button>
        {/* Phones: the pane lands here, right under its row, and unfolds. */}
        {compact && (
          <div
            className={cn(
              "grid transition-[grid-template-rows,visibility] duration-500 motion-reduce:transition-none",
              soft,
              on ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
            )}
          >
            <div ref={slotRef} className="min-h-0 overflow-hidden" />
          </div>
        )}
      </>
    );
  },
);
NavigationMenuSplitTrigger.displayName = "NavigationMenuSplitTrigger";

/** The right column: one gray well that holds every pane, sized to the largest. */
export const NavigationMenuSplitPanes = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, onKeyDown, ...props }, ref) => (
    <div
      ref={ref}
      data-well
      className={cn("grid rounded-[1.25rem] p-1.5 max-sm:hidden", styles.well, className)}
      onKeyDown={(e) => {
        onKeyDown?.(e);
        if (e.key !== "ArrowLeft") return;
        const tab = e.currentTarget.closest("[data-split]")?.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]');
        if (tab) {
          e.preventDefault();
          tab.focus();
        }
      }}
      {...props}
    />
  ),
);
NavigationMenuSplitPanes.displayName = "NavigationMenuSplitPanes";

export interface NavigationMenuSplitPaneProps extends HTMLAttributes<HTMLDivElement> {
  /** Matches the `value` of its row. */
  value: string;
}

export const NavigationMenuSplitPane = forwardRef<HTMLDivElement, NavigationMenuSplitPaneProps>(
  ({ value, className, children, ...props }, ref) => {
    const { id, open } = useNav();
    const item = useItem();
    const { active, compact, slots } = useSplit();
    const on = active === value;
    const el = useRef<HTMLDivElement | null>(null);
    const menuOpen = useRef(false);
    menuOpen.current = open === item.value;

    // Pointing at another row blurs its sub links in. (When the menu itself opens,
    // the menu's own arrival covers them.)
    useEffect(() => {
      if (!on || !menuOpen.current || prefersReducedMotion()) return;
      const rows = el.current?.querySelectorAll<HTMLElement>("[data-arrive]");
      if (!rows) return;
      const runs = Array.from(rows, (row, i) =>
        row.animate([ARRIVE_FROM, ARRIVE_TO], { duration: 420, delay: 60 + i * 34, easing: SOFT_CURVE, fill: "backwards" }),
      );
      return () => runs.forEach((run) => run.cancel());
    }, [on]);

    const pane = (
      <div
        ref={mergeRefs(ref, el)}
        role={compact ? "region" : "tabpanel"}
        id={`${id}-${item.value}-${value}`}
        aria-hidden={!on}
        {...(compact ? { "data-well": "" } : {})}
        className={cn(
          "transition-[opacity,filter,transform,visibility] motion-reduce:transition-none",
          soft,
          compact
            ? cn("mt-1 rounded-[1.25rem] p-1.5", styles.well, on ? "opacity-100 duration-[450ms] [filter:none]" : "opacity-0 duration-200 [filter:blur(6px)]")
            : cn(
                "col-start-1 row-start-1",
                on
                  ? "visible translate-none opacity-100 duration-[400ms] [filter:none] [transition-delay:80ms]"
                  : "invisible translate-y-2 opacity-0 duration-150 [filter:blur(6px)]",
              ),
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );

    if (!compact) return pane;
    const slot = slots[value];
    return slot ? createPortal(pane, slot) : null;
  },
);
NavigationMenuSplitPane.displayName = "NavigationMenuSplitPane";
