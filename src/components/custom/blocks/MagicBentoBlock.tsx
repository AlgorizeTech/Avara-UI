"use client";

import { blurIn, prefersReducedMotion, useBlurReveal, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import React from "react";
import type { ReactNode } from "react";

// ==========================================
// Shared look (DESIGN.md: Tray surface, soft well, Soft settle)
// ==========================================
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** The filter value that shows every card. */
const ALL = "all";

type FilterContextValue = { filter: string };
const FilterContext = React.createContext<FilterContextValue>({ filter: ALL });

// ==========================================
// BENTO GRID (optional sliding-pill filter on top)
// ==========================================
export interface MagicBentoFilter {
  /** Matched against each card's `category`. `"all"` shows every card. */
  value: string;
  label: string;
}

export interface MagicBentoProps extends React.HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Renders a pill switch above the grid that filters cards by `category`. */
  filters?: MagicBentoFilter[];
  /** Which filter starts active. Defaults to the first one. */
  defaultFilter?: string;
  onFilterChange?: (value: string) => void;
}

export const MagicBento = React.forwardRef<HTMLDivElement, MagicBentoProps>(
  (
    { children, className, filters, defaultFilter, onFilterChange, ...props },
    ref,
  ) => {
    const [filter, setFilter] = React.useState(
      defaultFilter ?? filters?.[0]?.value ?? ALL,
    );
    const change = (value: string) => {
      setFilter(value);
      onFilterChange?.(value);
    };

    return (
      <FilterContext.Provider value={{ filter }}>
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 sm:gap-5">
          {filters && filters.length > 0 && (
            <MagicBentoSwitch className="mx-auto" filters={filters} value={filter} onChange={change} />
          )}
          <div
            ref={ref}
            className={cn(
              "mx-auto grid w-full grid-flow-dense grid-cols-1 gap-3 auto-rows-[minmax(190px,auto)] sm:grid-cols-2 sm:gap-4 lg:grid-cols-4",
              className,
            )}
            {...props}
          >
            {children}
          </div>
        </div>
      </FilterContext.Provider>
    );
  },
);
MagicBento.displayName = "MagicBento";

// ==========================================
// Sliding pill switch (same spec as the Calendar's Day / Week / Month switch).
// Used for the grid filter and exported for switches inside a card.
// ==========================================
export interface MagicBentoSwitchProps {
  filters: MagicBentoFilter[];
  value: string;
  onChange: (value: string) => void;
  /** Accessible name of the tab list. */
  label?: string;
  className?: string;
  /** Blur the switch in on first view. Turn off inside a card, which does it. */
  reveal?: boolean;
}

export function MagicBentoSwitch({
  filters,
  value,
  onChange,
  label = "Filter cards",
  className,
  reveal = true,
}: MagicBentoSwitchProps) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const optionRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const [pill, setPill] = React.useState<{ left: number; width: number } | null>(null);

  useBlurReveal(trackRef, reveal);

  React.useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((prev) =>
        prev && prev.left === next.left && prev.width === next.width ? prev : next,
      );
    };
    measure();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [value, filters]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const last = filters.length - 1;
    const target =
      e.key === "ArrowRight" ? (index + 1) % filters.length
      : e.key === "ArrowLeft" ? (index + last) % filters.length
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : -1;
    if (target < 0) return;
    e.preventDefault();
    const next = filters[target];
    onChange(next.value);
    optionRefs.current[next.value]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      data-reveal-root={reveal ? "" : undefined}
      role="tablist"
      aria-label={label}
      className={cn(
        "relative flex w-fit max-w-full rounded-full bg-[#F7F7F6] p-1 text-xs font-medium [overflow-x:auto] [scrollbar-width:none] dark:bg-background/50 sm:text-sm [&::-webkit-scrollbar]:hidden",
        className,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 motion-reduce:transition-none",
            SOFT,
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {filters.map((filter, index) => {
        const active = filter.value === value;
        return (
          <button
            key={filter.value}
            ref={(el) => {
              optionRefs.current[filter.value] = el;
            }}
            type="button"
            role="tab"
            data-pill
            data-reveal={reveal ? "" : undefined}
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(filter.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "relative z-10 shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3 py-1.5 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-4",
              SOFT,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {filter.label}
          </button>
        );
      })}
    </div>
  );
}

// ==========================================
// BENTO CARD
// ==========================================
export interface MagicBentoCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** A round icon chip at the top of the card. Pass an animated icon. */
  icon?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  /** Matched against the grid's active filter. No category = always shown. */
  category?: string;
  /** Features the card with a larger title. */
  highlight?: boolean;
  /** The card's content under its header: a chart, a list, an image. */
  children?: ReactNode;
}

export const MagicBentoCard = React.forwardRef<
  HTMLDivElement,
  MagicBentoCardProps
>(
  (
    {
      icon,
      title,
      description,
      category,
      highlight = false,
      children,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const { filter } = React.useContext(FilterContext);
    const matches = filter === ALL || !category || category === filter;
    const [shown, setShown] = React.useState(matches);
    const previous = React.useRef(matches);

    const setRefs = (node: HTMLDivElement | null) => {
      rootRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    };

    useBlurReveal(rootRef);

    // A card leaving blurs out, a card arriving blurs in with its parts staggered.
    // Guarded by the previous value, not a mounted flag, so StrictMode's second
    // effect run does nothing.
    React.useEffect(() => {
      if (previous.current === matches) return;
      previous.current = matches;
      const root = rootRef.current;
      if (!root) return;

      if (prefersReducedMotion() || typeof root.animate !== "function") {
        setShown(matches);
        return;
      }
      if (matches) {
        setShown(true);
        const frame = requestAnimationFrame(() =>
          blurIn(
            [root, ...Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"))],
            45,
            0,
            1.4,
          ),
        );
        return () => cancelAnimationFrame(frame);
      }
      const leave = root.animate(
        [
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          { opacity: 0, transform: "translateY(-4px)", filter: "blur(6px)" },
        ],
        { duration: 160, easing: "ease-out", fill: "forwards" },
      );
      leave.onfinish = () => {
        setShown(false);
        leave.cancel();
      };
    }, [matches]);

    return (
      <div
        ref={setRefs}
        data-reveal-root
        data-icon-host
        className={cn(
          "group relative isolate flex min-h-[190px] flex-col overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60",
          "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
          "transition-shadow duration-700 motion-reduce:transition-none hover:shadow-[0_1px_2px_rgb(0_0_0/0.04),0_24px_48px_-24px_rgb(0_0_0/0.28)]",
          SOFT,
          !shown && "hidden",
          className,
        )}
        style={style}
        {...props}
      >
        <div className="flex h-full flex-1 flex-col gap-4 p-4 sm:gap-5 sm:p-5">
          {(icon || title || description) && (
            <div className="flex items-start gap-3">
              {icon && (
                <span
                  data-reveal
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-[#F7F7F6] text-foreground dark:bg-background/50 [&_svg]:size-4"
                >
                  {icon}
                </span>
              )}
              <div className="min-w-0 flex-1">
                {title && (
                  <h3
                    data-reveal
                    className={cn(
                      "font-semibold tracking-tight text-foreground text-balance",
                      highlight ? "text-base sm:text-xl" : "text-sm sm:text-base",
                    )}
                  >
                    {title}
                  </h3>
                )}
                {description && (
                  <p data-reveal className="mt-0.5 text-xs text-muted-foreground text-pretty sm:text-sm">
                    {description}
                  </p>
                )}
              </div>
            </div>
          )}
          {children && (
            <div data-reveal className="flex min-h-0 flex-1 flex-col">
              {children}
            </div>
          )}
        </div>
      </div>
    );
  },
);
MagicBentoCard.displayName = "MagicBentoCard";
