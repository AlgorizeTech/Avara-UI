"use client";

import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  MoreHorizontalIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, prefersReducedMotion, useHoverPill, useSwapBlur } from "@/lib/animate";
import { cn } from "@/lib/utils";
import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";

// ==========================================
// STYLES
// ==========================================

export type PaginationVariant = "default" | "solid";
export type PaginationSize = "sm" | "md" | "lg";
export type PaginationLayout = "pages" | "compact";

/** The track every control sits in: a borderless soft gray well. */
const TRACK = "rounded-full bg-[#F7F7F6] dark:bg-background/50 p-1";
/** The same well, for a single control (a menu trigger, the jump field). */
const WELL =
  "rounded-full bg-[#F7F7F6] dark:bg-background/50 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] dark:hover:bg-background/70";
const HOVER_PILL = "pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const TRAY_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** The sliding indicator and the colour of the label above it. */
const skins: Record<PaginationVariant, { pill: string; active: string }> = {
  default: { pill: "bg-card", active: "text-foreground" },
  solid: { pill: "bg-primary", active: "text-primary-foreground" },
};

/** One cell of the track. Small screens always use the smallest step. */
const cells: Record<PaginationSize, string> = {
  sm: "size-7 text-xs",
  md: "size-7 text-xs sm:size-8 sm:text-sm",
  lg: "size-8 text-sm sm:size-10 sm:text-base",
};
const labelled: Record<PaginationSize, string> = {
  sm: "h-7 text-xs",
  md: "h-7 text-xs sm:h-8 sm:text-sm",
  lg: "h-8 text-sm sm:h-10 sm:text-base",
};

// ==========================================
// LOGIC
// ==========================================

type Slot = number | "dots-start" | "dots-end";

/**
 * The page numbers to show, always the same count (`2 * siblingCount + 5`) so
 * the track keeps its width while you move: first, last, the current page with
 * its siblings, and a gap on either side that is not already contiguous.
 */
export function getPaginationRange(current: number, total: number, siblingCount: number): Slot[] {
  const slots = siblingCount * 2 + 5;
  if (total <= slots) return Array.from({ length: total }, (_, i) => i + 1);

  const left = Math.max(current - siblingCount, 1);
  const right = Math.min(current + siblingCount, total);
  const gapStart = left > 2;
  const gapEnd = right < total - 2;
  const edge = 3 + 2 * siblingCount;

  if (!gapStart) return [...Array.from({ length: edge }, (_, i) => i + 1), "dots-end", total];
  if (!gapEnd) return [1, "dots-start", ...Array.from({ length: edge }, (_, i) => total - edge + i + 1)];
  return [1, "dots-start", ...Array.from({ length: right - left + 1 }, (_, i) => left + i), "dots-end", total];
}

const NARROW = "(max-width: 639px)";
const subscribeNarrow = (onChange: () => void) => {
  const query = window.matchMedia(NARROW);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};
const useNarrow = () =>
  useSyncExternalStore(subscribeNarrow, () => window.matchMedia(NARROW).matches, () => false);

/** Faces and chips on first load: scale and blur in one by one. */
function popIn(parts: HTMLElement[], stagger = 32, delay = 0) {
  if (prefersReducedMotion()) return;
  parts.forEach((part, i) => {
    if (typeof part.animate !== "function") return;
    part.animate(
      [
        { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
        { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
      ],
      { duration: 320, delay: delay + i * stagger, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", fill: "backwards" },
    );
  });
}

// ==========================================
// PAGINATION
// ==========================================

export interface PaginationProps extends React.ComponentProps<"nav"> {
  /** The current page, starting at 1. You own the state. */
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  /** Page numbers either side of the current page. Small screens use at most 1. Default 2. */
  siblingCount?: number;
  /** Show the previous and next buttons. Default true. */
  showEdges?: boolean;
  /** `default` slides a white pill under the active page; `solid` slides a primary one. */
  variant?: PaginationVariant;
  size?: PaginationSize;
  /** `pages` lists the numbers. `compact` shows Previous, "Page 3 of 12" and Next. */
  layout?: PaginationLayout;
  /** Adds a "Go to" field. `input` takes a typed number, `select` lists every page. */
  showPageJump?: boolean;
  pageJumpVariant?: "input" | "select";
  /** Adds a "Rows per page" menu. Pair it with `pageSize` and `onPageSizeChange`. */
  showPageSize?: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (pageSize: number) => void;
}

export function Pagination({
  className,
  currentPage,
  totalPages,
  onPageChange,
  siblingCount = 2,
  showEdges = true,
  variant = "default",
  size = "md",
  layout = "pages",
  showPageJump = false,
  pageJumpVariant = "input",
  showPageSize = false,
  pageSize = 10,
  pageSizeOptions = [10, 20, 50, 100],
  onPageSizeChange,
  ...props
}: PaginationProps) {
  const total = Math.max(1, Math.floor(totalPages));
  const page = Math.min(Math.max(1, Math.floor(currentPage)), total);
  const narrow = useNarrow();
  const range = useMemo(
    () => getPaginationRange(page, total, narrow ? Math.min(siblingCount, 1) : siblingCount),
    [page, total, siblingCount, narrow],
  );

  const navRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const seen = useRef<Set<string> | null>(null);
  const [mark, setMark] = useState<{ left: number; width: number } | null>(null);
  const [ready, setReady] = useState(false);
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  const skin = skins[variant];

  const go = (next: number) => {
    const target = Math.min(Math.max(next, 1), total);
    if (target !== page) onPageChange?.(target);
  };

  // The active pill: measured from the active option, re-measured on any resize.
  const rangeKey = range.join(",");
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || layout !== "pages") return;
    const measure = () => {
      const active = list.querySelector<HTMLElement>('[aria-current="page"]');
      const next = active ? { left: active.offsetLeft, width: active.offsetWidth } : null;
      setMark((prev) => (prev && next && prev.left === next.left && prev.width === next.width ? prev : next));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [page, rangeKey, size, layout, showEdges]);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // First load: the track's parts pop in one by one, then the extra controls blur in.
  useEffect(() => {
    const root = navRef.current;
    if (!root || seen.current) return;
    const parts = Array.from(root.querySelectorAll<HTMLElement>("[data-intro]"));
    popIn(parts);
    blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-late]")), 55, parts.length * 55 + 120, 1.7);
  }, []);

  // After that, only the numbers that were not there before pop in.
  useEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const parts = Array.from(list.querySelectorAll<HTMLElement>("[data-slot-key]"));
    const previous = seen.current;
    seen.current = new Set(parts.map((part) => part.dataset.slotKey as string));
    if (previous) popIn(parts.filter((part) => !previous.has(part.dataset.slotKey as string)), 40);
  }, [rangeKey, layout]);

  const statusRef = useRef<HTMLSpanElement>(null);
  useSwapBlur(statusRef, page, 0, 1.7);

  const edge = (dir: "prev" | "next") => {
    const isPrev = dir === "prev";
    const disabled = isPrev ? page <= 1 : page >= total;
    const Arrow = isPrev ? ChevronLeftIcon : ChevronRightIcon;
    return (
      <li role="listitem" className="contents">
        <button
          type="button"
          data-pill
          data-intro
          data-slot-key={dir}
          disabled={disabled}
          aria-label={isPrev ? "Previous page" : "Next page"}
          onClick={() => go(page + (isPrev ? -1 : 1))}
          className={cn(
            "relative z-10 inline-flex shrink-0 items-center justify-center gap-1 rounded-full text-muted-foreground transition-[color,transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
            FOCUS,
            layout === "compact" ? cn(labelled[size], "px-2.5 sm:px-3.5") : cells[size],
            !isPrev && layout === "compact" && "flex-row-reverse",
          )}
        >
          <Arrow className="size-4" />
          {layout === "compact" && <span className="max-sm:sr-only font-medium">{isPrev ? "Previous" : "Next"}</span>}
        </button>
      </li>
    );
  };

  return (
    <nav
      ref={navRef}
      aria-label="Pagination"
      className={cn("flex w-full flex-wrap items-center justify-center gap-x-4 gap-y-3", className)}
      {...props}
    >
      {showPageSize && (
        <PaginationPageSize
          data-late=""
          pageSize={pageSize}
          pageSizeOptions={pageSizeOptions}
          onPageSizeChange={onPageSizeChange}
        />
      )}

      <div className="order-first flex max-w-full justify-center sm:order-none">
        <ul
          {...containerProps}
          ref={listRef}
          className={cn("relative m-0 flex max-w-full list-none items-center gap-0.5", TRACK)}
        >
          <li role="presentation" className="contents">
            <span ref={pillRef} aria-hidden className={HOVER_PILL} />
            {layout === "pages" && mark && (
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute bottom-1 top-1 rounded-full motion-reduce:transition-none",
                  skin.pill,
                  SHADOW,
                  ready && "transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                )}
                style={{ left: mark.left, width: mark.width }}
              />
            )}
          </li>

          {showEdges && edge("prev")}

          {layout === "pages" ? (
            range.map((slot) =>
              typeof slot === "number" ? (
                <li key={slot} role="listitem" className="contents">
                  <button
                    type="button"
                    data-pill
                    data-intro
                    data-slot-key={slot}
                    aria-label={`Page ${slot}`}
                    aria-current={slot === page ? "page" : undefined}
                    onClick={() => go(slot)}
                    className={cn(
                      "relative z-10 inline-flex shrink-0 items-center justify-center rounded-full font-medium tabular-nums transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                      FOCUS,
                      cells[size],
                      slot === page ? skin.active : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {slot}
                  </button>
                </li>
              ) : (
                <li key={slot} role="listitem" aria-hidden className="contents">
                  <span
                    data-intro
                    data-slot-key={slot}
                    className={cn("relative z-10 inline-flex items-center justify-center text-muted-foreground", cells[size])}
                  >
                    <MoreHorizontalIcon animated={false} className="size-4" />
                  </span>
                </li>
              ),
            )
          ) : (
            <li role="listitem" className="contents">
              <span
                ref={statusRef}
                data-intro
                data-slot-key="status"
                aria-live="polite"
                className={cn("relative z-10 inline-flex items-center gap-1 px-2 text-xs tabular-nums text-muted-foreground sm:px-3 sm:text-sm", labelled[size])}
              >
                Page
                <span data-swap className="font-medium text-foreground">
                  {page}
                </span>
                of {total}
              </span>
            </li>
          )}

          {showEdges && edge("next")}
        </ul>
      </div>

      {showPageJump && (
        <PaginationPageJump
          data-late=""
          variant={pageJumpVariant}
          currentPage={page}
          totalPages={total}
          onPageChange={onPageChange}
        />
      )}
    </nav>
  );
}

// ==========================================
// SUMMARY
// ==========================================

export interface PaginationSummaryProps extends React.ComponentProps<"p"> {
  page: number;
  pageSize: number;
  totalItems: number;
  /** What the items are called. Default "results". */
  noun?: string;
}

/** "Showing 11–20 of 240 results", with the numbers blurring as they change. */
export function PaginationSummary({ page, pageSize, totalItems, noun = "results", className, ...props }: PaginationSummaryProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const start = totalItems === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(page * pageSize, totalItems);
  useSwapBlur(ref, `${start}-${end}`, 0, 1.7);
  return (
    <p ref={ref} aria-live="polite" className={cn("text-xs text-muted-foreground sm:text-sm", className)} {...props}>
      Showing{" "}
      <span data-swap className="inline-block font-medium tabular-nums text-foreground">
        {start}–{end}
      </span>{" "}
      of <span className="font-medium tabular-nums text-foreground">{totalItems}</span> {noun}
    </p>
  );
}

// ==========================================
// MENU (rows per page, jump to page)
// ==========================================

export interface PaginationMenuOption {
  value: number | string;
  label: string;
}

export interface PaginationMenuProps {
  value: number | string;
  options: PaginationMenuOption[];
  onChange?: (value: number | string) => void;
  ariaLabel: string;
  /** Which edge of the trigger the list lines up with. Default `start`. */
  align?: "start" | "end";
  className?: string;
}

/** A small listbox: a well trigger, a tray of options, one pill sliding under the pointer. */
export function PaginationMenu({ value, options, onChange, ariaLabel, align = "start", className }: PaginationMenuProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [up, setUp] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const openRef = useRef(false);
  const id = useId();
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const selected = options.find((option) => String(option.value) === String(value));

  const show = () => {
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect) setUp(window.innerHeight - rect.bottom < 260 && rect.top > 260);
    openRef.current = true;
    setMounted(true);
    setOpen(true);
  };
  const close = (refocus = false) => {
    openRef.current = false;
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  useEffect(() => {
    const list = listRef.current;
    if (open && list) {
      list.getAnimations().forEach((animation) => animation.cancel());
      if (!prefersReducedMotion() && typeof list.animate === "function") {
        list.animate(
          [
            { opacity: 0, transform: `translateY(${up ? -8 : 8}px)`, filter: "blur(8px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          ],
          { duration: 300, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
        );
        blurIn(Array.from(list.querySelectorAll<HTMLElement>("[data-arrive]")), 20, 80, 1.7);
      }
      (list.querySelector<HTMLElement>('[aria-selected="true"]') ?? list.querySelector<HTMLElement>("[role=option]"))?.focus();
    } else if (!open && mounted) {
      hide();
      if (!list || prefersReducedMotion() || typeof list.animate !== "function") {
        setMounted(false);
        return;
      }
      const leave = list.animate(
        [
          { opacity: 1, filter: "blur(0px)" },
          { opacity: 0, transform: `translateY(${up ? -4 : 4}px)`, filter: "blur(6px)" },
        ],
        { duration: 160, easing: "ease-out", fill: "forwards" },
      );
      leave.onfinish = () => {
        if (!openRef.current) setMounted(false);
      };
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) close();
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  const onListKey = (event: React.KeyboardEvent) => {
    const items = Array.from(listRef.current?.querySelectorAll<HTMLElement>("[role=option]") ?? []);
    const at = items.indexOf(document.activeElement as HTMLElement);
    const move = (to: number) => {
      event.preventDefault();
      items[(to + items.length) % items.length]?.focus();
    };
    if (event.key === "ArrowDown") move(at + 1);
    else if (event.key === "ArrowUp") move(at - 1);
    else if (event.key === "Home") move(0);
    else if (event.key === "End") move(items.length - 1);
    else if (event.key === "Escape") {
      event.preventDefault();
      close(true);
    } else if (event.key === "Tab") close();
  };

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => (open ? close() : show())}
        onKeyDown={(event) => {
          if ((event.key === "ArrowDown" || event.key === "ArrowUp") && !open) {
            event.preventDefault();
            show();
          }
        }}
        className={cn("inline-flex h-8 items-center gap-2 pl-3.5 pr-3 text-xs font-medium tabular-nums text-foreground active:scale-[0.98]", WELL, FOCUS)}
      >
        {selected?.label ?? String(value)}
        <span className={cn("inline-flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]", open && "rotate-180")}>
          <ChevronDownIcon className="size-3.5 text-muted-foreground" />
        </span>
      </button>

      {mounted && (
        <div
          ref={listRef}
          id={id}
          role="listbox"
          aria-label={ariaLabel}
          onKeyDown={onListKey}
          {...containerProps}
          className={cn(
            "absolute z-30 max-h-56 min-w-full w-max rounded-[1.25rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60 [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
            TRAY_SHADOW,
            align === "end" ? "right-0" : "left-0",
            up ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          <span ref={pillRef} aria-hidden className={HOVER_PILL.replace("rounded-full", "rounded-xl")} />
          {options.map((option) => {
            const active = String(option.value) === String(value);
            return (
              <button
                key={option.value}
                type="button"
                role="option"
                data-pill
                data-arrive
                aria-selected={active}
                tabIndex={-1}
                onClick={() => {
                  onChange?.(option.value);
                  close(true);
                }}
                className={cn(
                  "relative z-10 flex h-8 w-full items-center justify-between gap-4 rounded-xl px-3 text-left text-xs tabular-nums transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
                  active ? "font-medium text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {option.label}
                <span className="size-3.5">{active && <CheckIcon animateOnMount className="size-3.5" />}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ==========================================
// ROWS PER PAGE
// ==========================================

export interface PaginationPageSizeProps extends Omit<React.ComponentProps<"div">, "onChange"> {
  pageSize: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (pageSize: number) => void;
}

export function PaginationPageSize({
  className,
  pageSize,
  pageSizeOptions = [10, 20, 50, 100],
  onPageSizeChange,
  ...props
}: PaginationPageSizeProps) {
  return (
    <div className={cn("flex items-center gap-2 text-xs text-muted-foreground whitespace-nowrap", className)} {...props}>
      <span>
        Rows<span className="hidden sm:inline"> per page</span>
      </span>
      <PaginationMenu
        ariaLabel="Rows per page"
        value={pageSize}
        options={pageSizeOptions.map((n) => ({ value: n, label: String(n) }))}
        onChange={(next) => onPageSizeChange?.(Number(next))}
      />
    </div>
  );
}

// ==========================================
// GO TO PAGE
// ==========================================

export interface PaginationPageJumpProps extends Omit<React.ComponentProps<"form">, "onChange"> {
  currentPage: number;
  totalPages: number;
  onPageChange?: (page: number) => void;
  /** `input` takes a typed number, `select` lists every page. */
  variant?: "input" | "select";
}

export function PaginationPageJump({
  className,
  currentPage,
  totalPages,
  onPageChange,
  variant = "input",
  ...props
}: PaginationPageJumpProps) {
  const [draft, setDraft] = useState("");
  const fieldId = useId();
  const options = useMemo(
    () => Array.from({ length: totalPages }, (_, i) => ({ value: i + 1, label: `Page ${i + 1}` })),
    [totalPages],
  );

  const commit = (event: React.FormEvent) => {
    event.preventDefault();
    const target = Number.parseInt(draft, 10);
    if (Number.isNaN(target)) return;
    onPageChange?.(Math.min(Math.max(target, 1), totalPages));
    setDraft("");
  };

  return (
    <form
      onSubmit={commit}
      className={cn("flex items-center gap-2 text-xs text-muted-foreground whitespace-nowrap", className)}
      {...props}
    >
      <label htmlFor={fieldId}>Go to</label>
      {variant === "select" ? (
        <PaginationMenu
          ariaLabel="Go to page"
          align="end"
          value={currentPage}
          options={options}
          onChange={(next) => onPageChange?.(Number(next))}
        />
      ) : (
        <span
          className={cn(
            "inline-flex h-8 items-center gap-1 pl-3 pr-1 transition-[box-shadow,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-within:ring-2 focus-within:ring-ring/30",
            WELL,
          )}
        >
          <input
            id={fieldId}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={String(totalPages).length}
            value={draft}
            placeholder={String(currentPage)}
            onChange={(event) => setDraft(event.target.value.replace(/\D/g, ""))}
            className="w-9 bg-transparent text-center text-xs font-medium tabular-nums text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            aria-label="Go to page"
            disabled={draft === ""}
            className={cn(
              "inline-flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] disabled:opacity-55",
              FOCUS,
            )}
          >
            <ArrowRightIcon className="size-3.5" />
          </button>
        </span>
      )}
    </form>
  );
}
