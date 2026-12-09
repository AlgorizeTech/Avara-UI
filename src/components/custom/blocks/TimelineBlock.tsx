"use client";

import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  CheckIcon,
  ChevronDownIcon,
} from "@/components/custom/ui/animated-icons";
import React, {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { getThemeStyles } from "./timeline-theme";

// ==========================================
// TYPES
// ==========================================
export type TimelineColor =
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | (string & {});
/**
 * `default` rows in one tray, `inset` one card per entry with the current one
 * in the accent colour, `minimal` no surface, `glass` frosted over a photo.
 */
export type TimelineVariant = "default" | "inset" | "glass" | "minimal";
export type TimelineLayout = "left" | "center" | "right";
export type TimelineStatus =
  | "completed"
  | "current"
  | "upcoming"
  | (string & {});

export interface TimelineItemType {
  id: string | number;
  title: string;
  date: string;
  description?: string;
  icon?: React.ElementType;
  /** Detail that opens under the entry. Giving it makes the entry expandable. */
  content?: React.ReactNode;
  /** A control that sits under the entry, such as a button. */
  action?: React.ReactNode;
  status?: TimelineStatus;
  /** Starts open. Only meaningful with `content`. */
  defaultOpen?: boolean;
}

export interface TimelineBlockProps
  extends React.HTMLAttributes<HTMLDivElement> {
  items: TimelineItemType[];
  color?: TimelineColor;
  variant?: TimelineVariant;
  layout?: TimelineLayout;
  /** Blur-in entrance, and the line filling in from entry to entry. */
  animate?: boolean;
  /** Shows an All / Completed / Current / Upcoming switch above the list. */
  filterable?: boolean;
  /** `single` closes the open entry when another opens, like an accordion. */
  expand?: "multiple" | "single";
}

// ==========================================
// SKINS: every colour and surface lives here, the markup never branches on variant
// ==========================================
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

interface Tone {
  title: string;
  muted: string;
  well: string;
}

interface Skin extends Tone {
  shell: string;
  /** The surface around one entry. Empty when entries share the shell. */
  card: string;
  /** The current entry sits in a soft well inside its card (inset cards). */
  currentWell?: string;
  header: string;
  panel: string;
  gap: string;
  hoverPill: string;
  rail: string;
  nodeIdle: string;
  switchTrack: string;
  switchPill: string;
  switchText: string;
  switchTextActive: string;
}

const TRAY =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SURFACE =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const PLAIN_SWITCH = {
  switchTrack: WELL,
  switchPill:
    "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
  switchText: "text-muted-foreground hover:text-foreground",
  switchTextActive: "text-foreground",
};
const PLAIN_TONE = {
  title: "text-foreground",
  muted: "text-muted-foreground",
  well: WELL,
};
const ROW = {
  card: "",
  header: "px-2.5 py-2 @md/tlcard:px-3 @md/tlcard:py-2.5",
  panel: "mx-2.5 mb-1 mt-1 @md/tlcard:mx-3",
  gap: "pb-1.5",
};

const SKINS: Record<TimelineVariant, Skin> = {
  default: {
    ...PLAIN_TONE,
    ...PLAIN_SWITCH,
    ...ROW,
    shell: `rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:p-5 ${TRAY}`,
    hoverPill: "bg-foreground/[0.05]",
    rail: "bg-foreground/[0.08]",
    nodeIdle: `${WELL} text-muted-foreground`,
  },
  minimal: {
    ...PLAIN_TONE,
    ...PLAIN_SWITCH,
    ...ROW,
    shell: "",
    hoverPill: "bg-foreground/[0.05]",
    rail: "bg-foreground/[0.08]",
    nodeIdle: `${WELL} text-muted-foreground`,
  },
  inset: {
    ...PLAIN_TONE,
    ...PLAIN_SWITCH,
    switchTrack: "bg-card " + SURFACE,
    switchPill: `${WELL}`,
    shell: "",
    card: `rounded-[1.75rem] bg-card ${SURFACE}`,
    currentWell: WELL,
    header: "px-3.5 py-3 @md/tlcard:px-5 @md/tlcard:py-4",
    panel: "mx-2 mb-2 mt-0.5",
    gap: "pb-3",
    hoverPill: "hidden",
    rail: "bg-foreground/[0.1]",
    nodeIdle: `bg-card text-muted-foreground ${SURFACE}`,
  },
  glass: {
    title: "text-white",
    muted: "text-white/70",
    well: "bg-white/10",
    ...ROW,
    shell: `rounded-[1.75rem] bg-white/10 p-2 ring-1 ring-white/15 backdrop-blur-xl sm:p-5 ${TRAY}`,
    hoverPill: "bg-white/10",
    rail: "bg-white/20",
    nodeIdle: "bg-white/15 text-white/70 backdrop-blur-md",
    switchTrack: "bg-white/10",
    switchPill: "bg-white/25 shadow-sm",
    switchText: "text-white/70 hover:text-white",
    switchTextActive: "text-white",
  },
};

const NODE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

// ==========================================
// ENTRANCE: top to bottom, each row left to right, blurred
// ==========================================
/** GSAP's power3.out, sampled into a CSS `linear()` curve. */
const EASE_POWER3_OUT =
  "linear(0, .0963, .1855, .2679, .3439, .4138, .478, .5367, .5904, .6392, .6836, .7237, .7599, .7924, .8215, .8474, .8704, .8907, .9085, .924, .9375, .9491, .959, .9674, .9744, .9802, .985, .9888, .9919, .9943, .9961, .9974, .9984, .9991, .9995, .9998, .9999, 1, 1, 1, 1)";

function playEntrance(list: HTMLElement): () => void {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {};
  }
  const animations: Animation[] = [];
  list.querySelectorAll<HTMLElement>("[data-row]").forEach((row, r) => {
    row.querySelectorAll<HTMLElement>("[data-arrive]").forEach((el, c) => {
      const isNode = el.dataset.arrive === "node";
      animations.push(
        el.animate(
          [
            {
              opacity: 0,
              transform: isNode ? "scale(0.5)" : "translateY(14px)",
              filter: `blur(${isNode ? 6 : 10}px)`,
            },
            { opacity: 1, transform: "none", filter: "blur(0px)" },
          ],
          {
            duration: 500,
            delay: 60 * r + 55 * c,
            easing: EASE_POWER3_OUT,
            fill: "backwards",
          },
        ),
      );
    });
  });
  return () => animations.forEach((a) => a.cancel());
}

// ==========================================
// FILTER SWITCH: one pill glides to the active option
// ==========================================
type Filter = "all" | "completed" | "current" | "upcoming";

const FILTER_LABELS: Record<Filter, string> = {
  all: "All",
  completed: "Completed",
  current: "Current",
  upcoming: "Upcoming",
};

function FilterSwitch({
  value,
  options,
  onChange,
  skin,
}: {
  value: Filter;
  options: { value: Filter; count: number }[];
  onChange: (value: Filter) => void;
  skin: Skin;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { containerProps, pillRef: hoverPillRef } =
    useHoverPill<HTMLDivElement>();
  const [pill, setPill] = useState<{ left: number; width: number } | null>(
    null,
  );

  useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((p) =>
        p && p.left === next.left && p.width === next.width ? p : next,
      );
    };
    measure();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [value, options.length]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : options.length - 1;
    const next = options[(index + step) % options.length];
    onChange(next.value);
    optionRefs.current[next.value]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role="radiogroup"
      aria-label="Filter timeline by status"
      className={cn(
        "relative mb-4 flex max-w-full self-start rounded-full p-1 text-xs font-medium [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:text-sm",
        skin.switchTrack,
      )}
    >
      <span
        ref={hoverPillRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute left-0 top-0 rounded-full opacity-0",
          skin.hoverPill,
        )}
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full transition-[left,width] duration-700 motion-reduce:transition-none",
            SOFT,
            skin.switchPill,
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {options.map((option, index) => {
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
              "relative z-10 flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:px-3.5",
              active ? skin.switchTextActive : skin.switchText,
            )}
          >
            {FILTER_LABELS[option.value]}
            <span className="tabular-nums opacity-60">{option.count}</span>
          </button>
        );
      })}
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================
type EntryId = string | number;

export const TimelineBlock = forwardRef<HTMLDivElement, TimelineBlockProps>(
  (
    {
      items,
      color = "primary",
      variant = "default",
      layout = "left",
      animate = true,
      filterable = false,
      expand = "multiple",
      className,
      ...props
    },
    ref,
  ) => {
    const { theme, style } = getThemeStyles(color as string);
    const skin = SKINS[variant];
    const listRef = useRef<HTMLDivElement>(null);
    const {
      containerProps,
      pillRef,
      hide: hideHoverPill,
    } = useHoverPill<HTMLDivElement>();
    const [filter, setFilter] = useState<Filter>("all");
    const [open, setOpen] = useState<Set<EntryId>>(() => {
      const start = items.filter((i) => i.defaultOpen && i.content);
      return new Set((expand === "single" ? start.slice(0, 1) : start).map((i) => i.id));
    });
    // The line fills in after the first paint, so the fill can transition.
    const [ready, setReady] = useState(!animate);

    const toggle = (id: EntryId) =>
      setOpen((prev) => {
        const next = new Set(expand === "single" ? [] : prev);
        if (!prev.has(id)) next.add(id);
        else next.delete(id);
        return next;
      });

    const count = (s: Filter) =>
      s === "all"
        ? items.length
        : items.filter((i) => (i.status || "completed") === s).length;
    const filterOptions = (
      ["all", "completed", "current", "upcoming"] as Filter[]
    )
      .filter((s) => s === "all" || count(s) > 0)
      .map((value) => ({ value, count: count(value) }));
    const activeFilter = filterOptions.some((o) => o.value === filter)
      ? filter
      : "all";
    const visible =
      activeFilter === "all"
        ? items
        : items.filter((i) => (i.status || "completed") === activeFilter);

    useEffect(() => {
      setReady(true);
    }, []);

    useEffect(() => {
      hideHoverPill();
      if (!animate || !listRef.current) return;
      return playEntrance(listRef.current);
    }, [animate, activeFilter, items, variant, layout, color, hideHoverPill]);

    return (
      // Every breakpoint below is a container query: the timeline usually sits
      // in a constrained column, so the window says nothing about its room.
      <div
        ref={ref}
        className={cn(
          "@container/timeline flex w-full flex-col",
          skin.shell,
          className,
        )}
        style={style}
        {...props}
      >
        {filterable && filterOptions.length > 2 && (
          <FilterSwitch
            value={activeFilter}
            options={filterOptions}
            onChange={setFilter}
            skin={skin}
          />
        )}
        <div
          {...containerProps}
          ref={listRef}
          key={activeFilter}
          className="relative"
        >
          <span
            ref={pillRef}
            aria-hidden
            className={cn(
              "pointer-events-none absolute left-0 top-0 rounded-[1.25rem] opacity-0",
              skin.hoverPill,
            )}
          />
          {visible.map((item, index) => (
            <TimelineNode
              key={item.id}
              item={item}
              index={index}
              isLast={index === visible.length - 1}
              theme={theme}
              skin={skin}
              layout={layout}
              ready={ready}
              open={open.has(item.id)}
              onToggle={() => toggle(item.id)}
            />
          ))}
        </div>
      </div>
    );
  },
);
TimelineBlock.displayName = "TimelineBlock";

// ==========================================
// ENTRY
// ==========================================
function TimelineNode({
  item,
  index,
  isLast,
  theme,
  skin,
  layout,
  ready,
  open,
  onToggle,
}: {
  item: TimelineItemType;
  index: number;
  isLast: boolean;
  theme: Record<string, string>;
  skin: Skin;
  layout: TimelineLayout;
  ready: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const Icon = item.icon;
  const hasContent = Boolean(item.content);
  const status = item.status || "completed";
  const completed = status === "completed";
  const current = status === "current";
  const upcoming = status === "upcoming";

  // On inset cards the current entry is a white card with its contents in a
  // soft gray well: two tones, no accent fill. Text on the well needs no panel.
  const inWell = current && skin.currentWell;
  const tone: Tone = inWell ? { ...skin, well: "" } : skin;

  // Wide rails only. Below the `lg` container width the rail is always on the
  // left, so a narrow column never has to split in two.
  const cardOnLeft =
    layout === "right" || (layout === "center" && index % 2 === 0);
  const dateAside = layout === "center";

  const grid =
    layout === "right"
      ? "@lg/timeline:grid-cols-[1fr_2.25rem]"
      : layout === "center"
        ? "@2xl/timeline:grid-cols-[1fr_2.25rem_1fr]"
        : "@lg/timeline:grid-cols-[2.25rem_1fr]";
  const nodeCol =
    layout === "left"
      ? "@lg/timeline:col-start-1"
      : layout === "center"
        ? "@2xl/timeline:col-start-2"
        : "@lg/timeline:col-start-2";
  const cardCol =
    layout === "left"
      ? "@lg/timeline:col-start-2"
      : layout === "right"
        ? "@lg/timeline:col-start-1 @lg/timeline:text-right"
        : cardOnLeft
          ? "@2xl/timeline:col-start-1 @2xl/timeline:text-right"
          : "@2xl/timeline:col-start-3";
  const asideCol = cardOnLeft
    ? "@2xl/timeline:col-start-3 @2xl/timeline:justify-start"
    : "@2xl/timeline:col-start-1 @2xl/timeline:justify-end";
  // Classes that depend on where the rail goes wide: center waits for 2xl.
  const rev = dateAside
    ? "@2xl/timeline:flex-row-reverse"
    : "@lg/timeline:flex-row-reverse";
  const textEnd = dateAside
    ? "@2xl/timeline:text-right"
    : "@lg/timeline:text-right";
  const actionEnd = dateAside
    ? "@2xl/timeline:flex @2xl/timeline:justify-end"
    : "@lg/timeline:flex @lg/timeline:justify-end";

  const dateChip = cn(
    "whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-medium tabular-nums sm:text-xs",
    current
        ? cn(theme.bg, theme.on)
        : cn(skin.well, skin.muted),
  );
  const Tag = hasContent ? "button" : "div";

  return (
    <div
      data-row
      className={cn(
        "grid grid-cols-[2.25rem_1fr] gap-x-2.5 @lg/timeline:gap-x-5",
        grid,
      )}
    >
      {/* Node and the line down to the next entry */}
      <div
        className={cn(
          "relative col-start-1 row-start-1 flex justify-center pt-2.5",
          nodeCol,
        )}
      >
        <span
          data-arrive="node"
          className={cn(
            "relative z-10 flex size-9 shrink-0 items-center justify-center rounded-full",
            completed
              ? cn(theme.bg, theme.on)
              : current
                ? cn("bg-card", theme.text)
                : skin.nodeIdle,
            !upcoming && NODE_SHADOW,
          )}
        >
          {current && (
            <span
              aria-hidden
              className="absolute inset-0 -z-10 animate-ping rounded-full motion-reduce:animate-none"
              style={{
                background:
                  "color-mix(in oklab, currentColor 26%, transparent)",
              }}
            />
          )}
          {Icon ? (
            <Icon className="size-4" />
          ) : completed ? (
            <CheckIcon className="size-4" />
          ) : (
            <span
              className={cn(
                "rounded-full bg-current",
                current ? "size-2.5" : "size-2 opacity-40",
              )}
            />
          )}
        </span>
        {!isLast && (
          <span
            aria-hidden
            className={cn(
              "absolute -bottom-1.5 left-1/2 top-[3.125rem] w-0.5 -translate-x-1/2 overflow-hidden rounded-full",
              skin.rail,
            )}
          >
            <span
              className={cn(
                "block size-full origin-top transition-transform duration-700 motion-reduce:transition-none",
                SOFT,
                theme.bg,
                completed && ready ? "scale-y-100" : "scale-y-0",
              )}
              style={{ transitionDelay: `${index * 90 + 250}ms` }}
            />
          </span>
        )}
      </div>

      {/* The date, opposite the card (center layout only) */}
      {dateAside && (
        <div
          data-arrive
          className={cn(
            "col-start-2 row-start-1 hidden items-start pt-[1.1875rem] @2xl/timeline:flex",
            asideCol,
          )}
        >
          <span className={dateChip}>{item.date}</span>
        </div>
      )}

      {/* Card */}
      <div
        className={cn(
          "@container/tlcard col-start-2 row-start-1 min-w-0",
          skin.gap,
          cardCol,
          upcoming &&
            `opacity-60 transition-opacity duration-500 ${SOFT} hover:opacity-100 focus-within:opacity-100`,
        )}
      >
        <div
          className={cn(
            "relative",
            skin.card,
            inWell && "p-2",
          )}
        >
          <div className={cn(inWell && cn("rounded-[1.25rem]", skin.currentWell))}>
          <Tag
            {...(hasContent
              ? {
                  type: "button" as const,
                  "aria-expanded": open,
                  onClick: onToggle,
                }
              : {})}
            data-pill
            className={cn(
              "relative z-10 flex w-full items-start justify-between gap-3 rounded-[1.25rem] text-left",
              skin.header,
              cardOnLeft && cn(rev, textEnd),
              hasContent &&
                "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            )}
          >
            <span data-arrive className="block min-w-0 flex-1">
              {/* Small screens: the date sits above the title, so there is no
                  chip row and no empty gutter beside the text. */}
              <span
                className={cn(
                  "mb-0.5 block text-[11px] font-medium tabular-nums @md/tlcard:hidden",
                  dateAside && "@2xl/timeline:hidden",
                  current ? theme.text : tone.muted,
                )}
              >
                {item.date}
              </span>
              <span
                className={cn(
                  "block text-sm font-medium sm:text-[0.9375rem]",
                  tone.title,
                )}
              >
                {item.title}
              </span>
              {item.description && (
                <span
                  className={cn(
                    "mt-0.5 block text-xs leading-relaxed sm:text-sm",
                    tone.muted,
                  )}
                >
                  {item.description}
                </span>
              )}
            </span>
            <span
              data-arrive
              className={cn(
                "flex shrink-0 items-center gap-1.5",
                cardOnLeft && rev,
              )}
            >
              <span
                className={cn(
                  dateChip,
                  "hidden @md/tlcard:inline-block",
                  dateAside && "@2xl/timeline:hidden",
                )}
              >
                {item.date}
              </span>
              {hasContent && (
                <ChevronDownIcon
                  className={cn(
                    "mt-0.5 size-4 transition-transform duration-500",
                    SOFT,
                    tone.muted,
                    open && "rotate-180",
                  )}
                />
              )}
            </span>
          </Tag>

          {item.action && (
            <div
              data-arrive
              className={cn(
                "px-3 pb-2 pt-0.5",
                cardOnLeft && actionEnd,
              )}
            >
              {item.action}
            </div>
          )}

          {hasContent && (
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-[450ms]",
                SOFT,
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div
                  inert={!open}
                  className={cn(
                    "rounded-[1.25rem] p-3 text-left text-sm transition-[opacity,filter,transform] duration-500",
                    SOFT,
                    skin.panel,
                    tone.well,
                    tone.title,
                    open
                      ? "translate-y-0 opacity-100 [filter:none]"
                      : "translate-y-2 opacity-0 blur-[6px]",
                  )}
                >
                  {item.content}
                </div>
              </div>
            </div>
          )}
          </div>
        </div>
      </div>
    </div>
  );
}
