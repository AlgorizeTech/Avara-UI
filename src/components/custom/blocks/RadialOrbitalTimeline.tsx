"use client";

import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill, useInView, useSwapBlur } from "@/lib/animate";
import RadialOrbit, { type OrbitHub, type OrbitNode } from "@/components/custom/blocks/RadialOrbit";
import { LogoPlate } from "@/components/custom/ui/logo-plate";
import {
  ChevronDownIcon,
  CircleCheckIcon,
  ClockIcon,
  LoaderCircleIcon,
} from "@/components/custom/ui/animated-icons";

/* ─── Types ─────────────────────────────────────────────────────────────── */

export type OrbitStatus = "shipped" | "building" | "planned";

export interface OrbitMilestone {
  id: string;
  title: string;
  /** Free text shown as-is: "Mar 2026", "Q3", "Next week". */
  date: string;
  description: string;
  status: OrbitStatus;
  /** 0 to 100. Shown as a bar in the detail card. */
  progress?: number;
  /** An image URL (a brand logo) or any node. Missing: initials on a stable colour. */
  logo?: string | ReactNode;
  /** Ids of milestones this one connects to. They light up while it is active. */
  related?: string[];
}

export type { OrbitHub };

export interface RadialOrbitalTimelineProps {
  items?: OrbitMilestone[];
  eyebrow?: string;
  title?: string;
  description?: string;
  hub?: OrbitHub;
  /** One ring, or two (items alternate between the outer and inner ring). */
  rings?: 1 | 2;
  /** Slowly turns the rings. They stop while the pointer or focus is in the orbit. */
  autoRotate?: boolean;
  defaultActiveId?: string;
  onActiveChange?: (id: string) => void;
  className?: string;
}

/* ─── Lookup tables ─────────────────────────────────────────────────────── */

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const PILL_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

const STATUS = {
  shipped: { label: "Shipped", dot: "bg-emerald-500", Icon: CircleCheckIcon },
  building: { label: "Building", dot: "bg-amber-500", Icon: LoaderCircleIcon },
  planned: { label: "Planned", dot: "bg-muted-foreground/40", Icon: ClockIcon },
} as const;

type Filter = "all" | OrbitStatus;
const FILTERS: { value: Filter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "shipped", label: "Shipped" },
  { value: "building", label: "Building" },
  { value: "planned", label: "Planned" },
];

const DEFAULT_ITEMS: OrbitMilestone[] = [
  {
    id: "billing",
    title: "Billing",
    date: "Mar 2026",
    description: "Subscriptions, usage metering and hosted invoices, live on every plan.",
    status: "shipped",
    progress: 100,
    logo: "https://svgl.app/library/stripe.svg",
    related: ["slack"],
  },
  {
    id: "slack",
    title: "Slack alerts",
    date: "Jun 2026",
    description: "Release and incident alerts posted to the channels your team already reads.",
    status: "shipped",
    progress: 100,
    logo: "https://svgl.app/library/slack.svg",
    related: ["billing", "linear"],
  },
  {
    id: "linear",
    title: "Issue sync",
    date: "Sep 2026",
    description: "Two-way sync with Linear, so a shipped change closes the issue behind it.",
    status: "shipped",
    progress: 100,
    logo: "https://svgl.app/library/linear.svg",
    related: ["slack", "notion"],
  },
  {
    id: "notion",
    title: "Docs sync",
    date: "Nov 2026",
    description: "Changelog pages generated from releases and kept in step inside Notion.",
    status: "building",
    progress: 72,
    logo: "https://svgl.app/library/notion.svg",
    related: ["linear", "figma"],
  },
  {
    id: "figma",
    title: "Design tokens",
    date: "Dec 2026",
    description: "Pull colour and spacing tokens from Figma and open a pull request on change.",
    status: "building",
    progress: 45,
    logo: "https://svgl.app/library/figma.svg",
    related: ["notion", "calendar"],
  },
  {
    id: "calendar",
    title: "Release calendar",
    date: "Q1 2027",
    description: "Every launch date on one calendar your whole company can subscribe to.",
    status: "planned",
    progress: 15,
    logo: "https://svgl.app/library/google-calendar.svg",
    related: ["figma", "gmail"],
  },
  {
    id: "gmail",
    title: "Email digests",
    date: "Q1 2027",
    description: "A weekly summary of what shipped, written for people outside the team.",
    status: "planned",
    progress: 5,
    logo: "https://svgl.app/library/gmail.svg",
    related: ["calendar", "drive"],
  },
  {
    id: "drive",
    title: "File attachments",
    date: "Q2 2027",
    description: "Attach Drive files to a milestone and keep their access in step with the team.",
    status: "planned",
    progress: 0,
    logo: "https://svgl.app/library/drive.svg",
    related: ["gmail"],
  },
];

/* ─── Private parts ─────────────────────────────────────────────────────── */

function StatusChip({ status, className }: { status: OrbitStatus; className?: string }) {
  const { label, Icon } = STATUS[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium text-foreground sm:text-xs",
        WELL,
        className,
      )}
    >
      {status === "building" ? (
        <Icon animated={false} className="size-3.5 animate-spin text-amber-500 motion-reduce:animate-none" />
      ) : (
        <Icon
          className={cn("size-3.5", status === "shipped" ? "text-emerald-500" : "text-muted-foreground")}
        />
      )}
      {label}
    </span>
  );
}

function StatusDot({ status }: { status: OrbitStatus }) {
  return (
    <span className="relative inline-flex size-2 shrink-0">
      {status === "building" && (
        <span className="absolute inset-0 animate-ping rounded-full bg-amber-500/40 motion-reduce:animate-none" />
      )}
      <span className={cn("relative size-2 rounded-full", STATUS[status].dot)} />
    </span>
  );
}

/** One pill glides to the active option; a fainter one follows the pointer. */
function FilterSwitch({
  value,
  counts,
  onChange,
}: {
  value: Filter;
  counts: Record<Filter, number>;
  onChange: (value: Filter) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { containerProps, pillRef: hoverRef, hide } = useHoverPill<HTMLDivElement>();
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((prev) => (prev && prev.left === next.left && prev.width === next.width ? prev : next));
    };
    measure();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [value]);

  const onKeyDown = (e: KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = FILTERS[(index + (e.key === "ArrowRight" ? 1 : FILTERS.length - 1)) % FILTERS.length];
    hide();
    onChange(next.value);
    optionRefs.current[next.value]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role="radiogroup"
      aria-label="Filter milestones by status"
      className={cn(
        "relative flex max-w-full rounded-full p-1 text-xs font-medium [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:text-sm",
        WELL,
      )}
    >
      <span
        ref={hoverRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full bg-card transition-[left,width] duration-700 motion-reduce:transition-none",
            SOFT,
            PILL_SHADOW,
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {FILTERS.map((option, index) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              optionRefs.current[option.value] = el;
            }}
            type="button"
            role="radio"
            data-pill
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              "relative z-10 inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors duration-500 sm:px-4",
              SOFT,
              FOCUS,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
            <span className="text-[10px] tabular-nums text-muted-foreground sm:text-[11px]">
              {counts[option.value]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* ─── Component ─────────────────────────────────────────────────────────── */

export default function RadialOrbitalTimeline({
  items = DEFAULT_ITEMS,
  eyebrow = "Roadmap",
  title = "What we ship next",
  description = "Pick a milestone on the orbit, or from the list.",
  hub = { label: "2027", caption: "Roadmap" },
  rings = 2,
  autoRotate = true,
  defaultActiveId,
  onActiveChange,
  className,
}: RadialOrbitalTimelineProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const intro = useRef<Animation[]>([]);

  const [activeId, setActiveId] = useState(defaultActiveId ?? items[0]?.id ?? "");
  const [filter, setFilter] = useState<Filter>("all");
  const [expanded, setExpanded] = useState(false);
  // The scrollbar only exists once the list has finished growing, so it never flashes mid-animation.
  const [scrollable, setScrollable] = useState(false);
  const [mark, setMark] = useState<{ top: number; height: number } | null>(null);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

  const introSeen = useInView(rootRef, { amount: 0.15, once: true });

  const active = items.find((item) => item.id === activeId) ?? items[0];
  const visible = useMemo(
    () => items.filter((item) => filter === "all" || item.status === filter),
    [items, filter],
  );
  const nodes = useMemo<OrbitNode[]>(
    () =>
      items.map((item) => ({
        id: item.id,
        title: item.title,
        logo: item.logo,
        meta: `${STATUS[item.status].label}, ${item.date}`,
        live: item.status === "building",
      })),
    [items],
  );
  const mutedIds = useMemo(
    () => items.filter((item) => !visible.includes(item)).map((item) => item.id),
    [items, visible],
  );
  const counts = useMemo(
    () => ({
      all: items.length,
      shipped: items.filter((i) => i.status === "shipped").length,
      building: items.filter((i) => i.status === "building").length,
      planned: items.filter((i) => i.status === "planned").length,
    }),
    [items],
  );

  const toggleList = () => {
    const list = listRef.current;
    if (expanded) {
      setScrollable(false);
      setExpanded(false);
      list?.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      return;
    }
    setExpanded(true);
    if (prefersReducedMotion()) setScrollable(true);
  };

  const select = (id: string) => {
    setActiveId(id);
    onActiveChange?.(id);
  };

  const changeFilter = (next: Filter) => {
    hide();
    setFilter(next);
    const first = items.find((item) => next === "all" || item.status === next);
    const stays = active && (next === "all" || active.status === next);
    if (first && !stays) select(first.id);
  };

  const onListKey = (e: KeyboardEvent, index: number) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    e.preventDefault();
    const target = visible[(index + (e.key === "ArrowDown" ? 1 : visible.length - 1)) % visible.length];
    select(target.id);
    itemRefs.current[target.id]?.focus();
  };

  // The active row's pill: measured, then slid with a CSS transition.
  useLayoutEffect(() => {
    const measure = () => {
      const el = itemRefs.current[activeId];
      if (!el || !visible.some((item) => item.id === activeId)) return setMark(null);
      setMark((prev) =>
        prev && prev.top === el.offsetTop && prev.height === el.offsetHeight
          ? prev
          : { top: el.offsetTop, height: el.offsetHeight },
      );
    };
    measure();
    const list = listRef.current;
    if (!list || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeId, visible]);

  // A selection made on the orbit scrolls the list (not the page) to its row.
  useEffect(() => {
    const list = listRef.current;
    const row = itemRefs.current[activeId];
    if (!list || !row) return;
    const top = row.offsetTop;
    const bottom = top + row.offsetHeight;
    if (top >= list.scrollTop && bottom <= list.scrollTop + list.clientHeight) return;
    list.scrollTo({ top: top - 4, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [activeId, visible]);

  // First load, once: the copy blurs in after the orbit's hub and nodes.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion() || typeof root.animate !== "function") return;
    const made = Array.from(root.querySelectorAll<HTMLElement>("[data-intro]")).map((el, i) =>
      el.animate(
        [
          { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
          { opacity: 1, transform: "none", filter: "blur(0px)" },
        ],
        { duration: 450, delay: 240 + Math.min(i, 12) * 45, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", fill: "backwards" },
      ),
    );
    made.forEach((animation) => animation.pause());
    intro.current = made;
    return () => made.forEach((animation) => animation.cancel());
  }, []);

  useEffect(() => {
    if (introSeen) intro.current.forEach((animation) => animation.play());
  }, [introSeen]);

  // The visible rows blur in again when the filter changes.
  useSwapBlur(listRef, filter, 0, 1.4);

  useSwapBlur(detailRef, active?.id);

  if (!active) return null;

  const related = new Set(active.related ?? []);
  return (
    <div ref={rootRef} className={cn("mx-auto w-full max-w-5xl p-4 sm:p-6 lg:p-8", TRAY, className)}>
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0" data-intro>
          <p className="text-xs text-muted-foreground">{eyebrow}</p>
          <h3 className="mt-1 text-lg font-semibold tracking-tight text-foreground sm:text-2xl">{title}</h3>
          <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{description}</p>
        </div>
        <div data-intro className="min-w-0">
          <FilterSwitch value={filter} counts={counts} onChange={changeFilter} />
        </div>
      </header>

      <div className="mt-5 grid gap-5 sm:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)] lg:items-center lg:gap-8">
        {/* Orbit */}
        <RadialOrbit
          nodes={nodes}
          rings={rings}
          hub={hub}
          activeId={active.id}
          onActiveChange={select}
          relatedIds={active.related}
          mutedIds={mutedIds}
          autoRotate={autoRotate}
        />

        {/* Detail and list */}
        <div className="flex min-w-0 flex-col gap-4">
          <section
            ref={detailRef}
            aria-live="polite"
            data-intro
            className={cn("flex min-h-[15.5rem] flex-col gap-4 rounded-[1.25rem] p-4 sm:p-5", WELL)}
          >
            <div data-swap className="flex items-start gap-3">
              <LogoPlate
                title={active.title}
                logo={active.logo}
                className={cn("size-11 sm:size-12", SURFACE)}
              />
              <div className="min-w-0 flex-1">
                <h4 className="truncate text-sm font-semibold text-foreground sm:text-base">{active.title}</h4>
                <p className="text-xs text-muted-foreground">{active.date}</p>
              </div>
              <StatusChip status={active.status} className="bg-card dark:bg-background/60" />
            </div>
            <p data-swap className="text-xs leading-relaxed text-muted-foreground sm:text-sm">
              {active.description}
            </p>
            {active.progress !== undefined && (
              <div data-swap>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-medium tabular-nums text-foreground">{active.progress}%</span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/[0.07]">
                  <div
                    className={cn(
                      "h-full rounded-full bg-primary transition-[width] duration-700 motion-reduce:transition-none",
                      SOFT,
                    )}
                    style={{ width: `${active.progress}%` }}
                  />
                </div>
              </div>
            )}
            {related.size > 0 && (
              <div data-swap className="mt-auto flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs text-muted-foreground">Connected to</span>
                {items
                  .filter((item) => related.has(item.id))
                  .map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => select(item.id)}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-card py-1 pl-1 pr-2.5 text-[11px] font-medium text-foreground transition-transform duration-500 active:scale-[0.98] sm:text-xs dark:bg-background/60",
                        SOFT,
                        FOCUS,
                        SURFACE,
                      )}
                    >
                      <LogoPlate title={item.title} logo={item.logo} className="size-4" />
                      {item.title}
                    </button>
                  ))}
              </div>
            )}
          </section>

          <div className="flex flex-col gap-2">
          <div
            {...containerProps}
            ref={listRef}
            role="group"
            aria-label="Milestones"
            onTransitionEnd={(e) => {
              if (e.target === e.currentTarget && e.propertyName === "max-height" && expanded) setScrollable(true);
            }}
            className={cn(
              "relative flex flex-col transition-[max-height] duration-500 motion-reduce:transition-none [overscroll-behavior:contain] [scrollbar-width:thin] [scrollbar-color:color-mix(in_oklab,var(--foreground)_18%,transparent)_transparent]",
              SOFT,
              expanded ? "max-h-[18.25rem]" : "max-h-[12.25rem]",
              scrollable ? "[overflow-y:auto]" : "[overflow-y:hidden]",
            )}
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
            />
            {mark && (
              <span
                aria-hidden
                className={cn(
                  "pointer-events-none absolute inset-x-0 rounded-2xl transition-[top,height] duration-700 motion-reduce:transition-none",
                  SOFT,
                  WELL,
                )}
                style={{ top: mark.top, height: mark.height }}
              />
            )}
            {visible.map((item, index) => (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                type="button"
                data-pill
                data-swap
                data-intro
                aria-pressed={item.id === active.id}
                onClick={() => select(item.id)}
                onKeyDown={(e) => onListKey(e, index)}
                className={cn(
                  "relative z-10 flex cursor-pointer items-center gap-3 rounded-2xl px-2 py-1.5 text-left",
                  FOCUS,
                )}
              >
                <LogoPlate title={item.title} logo={item.logo} className={cn("size-8", SURFACE)} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">{item.title}</span>
                  <span className="block text-xs text-muted-foreground">{item.date}</span>
                </span>
                <StatusDot status={item.status} />
              </button>
            ))}
          </div>
          {visible.length > 4 && (
            <button
              type="button"
              data-intro
              aria-expanded={expanded}
              onClick={toggleList}
              className={cn(
                "group inline-flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full text-xs font-medium text-foreground transition-[background-color,transform] duration-500 hover:bg-[#EFEFED] active:scale-[0.98] sm:text-sm dark:hover:bg-background/70",
                SOFT,
                FOCUS,
                WELL,
              )}
            >
              {expanded ? "Show less" : `Show ${visible.length - 4} more`}
              <ChevronDownIcon
                className={cn("size-4 transition-transform duration-500", SOFT, expanded && "rotate-180")}
              />
            </button>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
