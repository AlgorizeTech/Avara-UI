"use client";

import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "motion/react";
import type { HTMLMotionProps, Variants } from "motion/react";
import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

export interface MasonryGridProps<T>
  extends Omit<HTMLMotionProps<"div">, "children"> {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  columnsClassName?: string;
  gapClassName?: string;
  animateIn?: boolean;
  staggerDelay?: number;
}

/** Power3 ease-out, the curve the GSAP build uses. */
const EASE_OUT = [0.215, 0.61, 0.355, 1] as const;

export function MasonryGrid<T extends { id: string | number }>({
  items,
  renderItem,
  columnsClassName = "columns-1 sm:columns-2 md:columns-3 lg:columns-4",
  gapClassName = "gap-6",
  animateIn = true,
  staggerDelay = 0.04,
  className,
  ...props
}: MasonryGridProps<T>) {
  const itemSpacingClass = gapClassName.replace("gap-", "mb-");
  const reduce = useReducedMotion();
  const animated = animateIn && !reduce;

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: staggerDelay, delayChildren: 0.08, duration: 0 },
    },
  };

  // Blur in from 14px below; the same recipe as the GSAP build.
  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 14, filter: "blur(10px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: { duration: 0.5, ease: EASE_OUT },
    },
  };

  return (
    <motion.div
      className={cn("w-full", columnsClassName, gapClassName, className)}
      variants={animated ? containerVariants : undefined}
      initial={animated ? "hidden" : "visible"}
      whileInView={animated ? "visible" : undefined}
      viewport={{ once: true, margin: "-50px" }}
      {...props}
    >
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          layout
          transition={{ layout: { type: "spring", stiffness: 380, damping: 36, mass: 0.9 } }}
          variants={animated ? itemVariants : undefined}
          // inline-block w-full stops margins collapsing and tiles breaking across columns.
          className={cn("break-inside-avoid inline-block w-full", itemSpacingClass)}
        >
          {renderItem(item, index)}
        </motion.div>
      ))}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// Ready-made pieces: a filter, a tile and the gallery that wires them together.
// ---------------------------------------------------------------------------

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const SURFACE =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

export interface MasonryItem {
  id: string | number;
  /** Used by the filter. Items without one only show under "All". */
  category?: string;
  title: string;
  /** Second line: an author, a place, a date. */
  subtitle?: string;
  /** A photo tile when set, a note tile otherwise. */
  image?: string;
  alt?: string;
  /** Photo width / height. Reserves the space so nothing shifts while it loads. Default 1. */
  ratio?: number;
  /** Note tile copy. */
  body?: string;
  /** Makes the whole tile a link. */
  href?: string;
}

export interface MasonryFilterProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  className?: string;
}

/** One pill that glides to the active option, plus a fainter one that follows the pointer. */
export function MasonryFilter({
  options,
  value,
  onChange,
  label = "Filter",
  className,
}: MasonryFilterProps) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const trackRef = useRef<HTMLDivElement>(null);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const keys = options.map((o) => o.value).join("|");

  useLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (!el) return;
      setPill((prev) =>
        prev && prev.left === el.offsetLeft && prev.width === el.offsetWidth
          ? prev
          : { left: el.offsetLeft, width: el.offsetWidth },
      );
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value, keys]);

  // Options reshuffled under the pointer.
  useEffect(() => hide, [keys, hide]);

  // Keep the active option in view when the track scrolls on small screens.
  useEffect(() => {
    const track = trackRef.current;
    const el = refs.current[value];
    if (!track || !el || track.scrollWidth <= track.clientWidth) return;
    track.scrollTo({
      left: el.offsetLeft - (track.clientWidth - el.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  }, [value]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const step = e.key === "ArrowRight" ? 1 : options.length - 1;
    const next = options[(index + step) % options.length];
    onChange(next.value);
    refs.current[next.value]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role="tablist"
      aria-label={label}
      className={cn(
        "relative flex max-w-full rounded-full p-1 text-xs font-medium [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:text-sm",
        WELL,
        className,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute top-0 left-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className={`pointer-events-none absolute inset-y-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 ${SOFT} motion-reduce:transition-none`}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {options.map((option, index) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            ref={(el) => {
              refs.current[option.value] = el;
            }}
            type="button"
            role="tab"
            data-pill
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(option.value)}
            onKeyDown={(e) => onKeyDown(e, index)}
            className={cn(
              `relative z-10 shrink-0 cursor-pointer rounded-full px-3 py-1.5 whitespace-nowrap transition-colors duration-500 ${SOFT} active:scale-[0.98] sm:px-4`,
              FOCUS,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export interface MasonryTileProps {
  item: MasonryItem;
  /** Swap in your framework's image, such as `next/image`. Defaults to `<img>`. */
  imageComponent?: React.ElementType;
  /** Swap in your framework's link. Defaults to `<a>`. */
  linkComponent?: React.ElementType;
  className?: string;
}

/** The tile shown on touch screens, where nothing can be hovered. */
const TOUCH = "[@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100 [@media(hover:none)]:blur-[0px]";

export function MasonryTile({
  item,
  imageComponent: Img = "img",
  linkComponent: Link = "a",
  className,
}: MasonryTileProps) {
  const [loaded, setLoaded] = useState(false);
  const Root: React.ElementType = item.href ? Link : "div";
  const rootProps = item.href ? { href: item.href } : {};

  return (
    <Root
      {...rootProps}
      className={cn(
        `group relative block w-full overflow-hidden rounded-[1.25rem] text-left ${SURFACE} transition-shadow duration-700 ${SOFT} hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] focus-within:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]`,
        FOCUS,
        className,
      )}
    >
      {item.image ? (
        <div className={cn("relative w-full", WELL)} style={{ aspectRatio: item.ratio ?? 1 }}>
          <Img
            ref={(el: HTMLImageElement | null) => {
              if (el?.complete && el.naturalWidth) setLoaded(true);
            }}
            src={item.image}
            alt={item.alt ?? item.title}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            className={cn(
              `absolute inset-0 size-full object-cover transition-[opacity,filter,transform] duration-700 ${SOFT} group-hover:scale-[1.04] motion-reduce:transition-none`,
              loaded ? "opacity-100" : "opacity-0 blur-[12px]",
            )}
          />
          <div
            aria-hidden
            className={`pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-0 transition-opacity duration-700 ${SOFT} group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100`}
          />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-3 text-white sm:p-4">
            <div
              className={`min-w-0 translate-y-3 opacity-0 blur-[8px] transition-[opacity,transform,filter] duration-700 ${SOFT} group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-[0px] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:blur-[0px] motion-reduce:transition-none ${TOUCH}`}
            >
              <p className="truncate text-sm font-medium">{item.title}</p>
              {item.subtitle && <p className="truncate text-xs text-white/70">{item.subtitle}</p>}
            </div>
            <span
              className={`flex size-8 shrink-0 translate-y-3 items-center justify-center rounded-full bg-card text-foreground opacity-0 blur-[8px] transition-[opacity,transform,filter] delay-[60ms] duration-700 ${SOFT} group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-[0px] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-focus-within:blur-[0px] motion-reduce:transition-none sm:size-9 ${TOUCH}`}
            >
              <ArrowUpRightIcon className="size-4" animated={Boolean(item.href)} />
            </span>
          </div>
        </div>
      ) : (
        <div className="flex flex-col gap-3 p-4 sm:gap-4 sm:p-5">
          {item.category && (
            <span className={`w-fit rounded-full px-2.5 py-1 text-[11px] font-medium text-muted-foreground sm:text-xs ${WELL}`}>
              {item.category}
            </span>
          )}
          <div className="space-y-1.5">
            <h3 className="text-base font-medium tracking-tight text-foreground text-balance sm:text-lg">
              {item.title}
            </h3>
            {item.body && (
              <p className="text-xs leading-relaxed text-muted-foreground sm:text-sm">{item.body}</p>
            )}
          </div>
          <div className="flex items-center justify-between gap-3">
            <span className="truncate text-xs text-muted-foreground">{item.subtitle}</span>
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-full text-foreground transition-colors duration-500 ${SOFT} group-hover:bg-primary group-hover:text-primary-foreground ${WELL}`}
            >
              <ArrowUpRightIcon className="size-4" animated={Boolean(item.href)} />
            </span>
          </div>
        </div>
      )}
    </Root>
  );
}

export interface MasonryGalleryProps
  extends Omit<MasonryGridProps<MasonryItem>, "items" | "renderItem"> {
  items: MasonryItem[];
  /** Order and labels of the filter. Defaults to every category found in `items`, in order. */
  categories?: string[];
  allLabel?: string;
  defaultCategory?: string;
  /** Hide the filter row entirely. */
  filterable?: boolean;
  imageComponent?: React.ElementType;
  linkComponent?: React.ElementType;
  /** Replace the default tile. */
  renderItem?: (item: MasonryItem, index: number) => React.ReactNode;
}

const ALL = "__all__";

export function MasonryGallery({
  items,
  categories,
  allLabel = "All",
  defaultCategory,
  filterable = true,
  imageComponent,
  linkComponent,
  renderItem,
  className,
  ...gridProps
}: MasonryGalleryProps) {
  const found = categories ?? Array.from(new Set(items.map((i) => i.category).filter(Boolean) as string[]));
  const options = [{ value: ALL, label: allLabel }, ...found.map((c) => ({ value: c, label: c }))];
  const [active, setActive] = useState(defaultCategory ?? ALL);
  // `shown` trails `active` so the old tiles can blur out before the new ones come in.
  const [shown, setShown] = useState(active);
  const [leaving, setLeaving] = useState(false);
  const [lockedHeight, setLockedHeight] = useState<number | null>(null);
  const stage = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const visible = shown === ALL ? items : items.filter((i) => i.category === shown);

  const choose = (next: string) => {
    if (next === active) return;
    timers.current.forEach(clearTimeout);
    setActive(next);
    // Hold the height so the page does not jump while the grid swaps.
    setLockedHeight(stage.current?.offsetHeight ?? null);
    if (prefersReducedMotion()) {
      setShown(next);
      setLockedHeight(null);
      return;
    }
    setLeaving(true);
    timers.current = [
      window.setTimeout(() => {
        setShown(next);
        setLeaving(false);
        timers.current.push(window.setTimeout(() => setLockedHeight(null), 60));
      }, 180),
    ];
  };

  return (
    <div className={cn("w-full space-y-4 sm:space-y-6", className)}>
      {filterable && (
        <div className="flex items-center justify-between gap-3">
          <MasonryFilter options={options} value={active} onChange={choose} label="Filter by category" />
          <span className="hidden shrink-0 text-xs text-muted-foreground tabular-nums sm:block">
            {visible.length} {visible.length === 1 ? "item" : "items"}
          </span>
        </div>
      )}
      <div
        ref={stage}
        role="tabpanel"
        aria-live="polite"
        style={{ minHeight: lockedHeight ?? 0 }}
        className={cn(
          `transition-[opacity,transform,filter,min-height] ${SOFT}`,
          leaving
            ? "-translate-y-1 opacity-0 blur-[6px] duration-200"
            : "duration-500",
          "motion-reduce:transition-none",
        )}
      >
        <MasonryGrid
          key={shown}
          items={visible}
          renderItem={
            renderItem ??
            ((item) => <MasonryTile item={item} imageComponent={imageComponent} linkComponent={linkComponent} />)
          }
          {...gridProps}
        />
      </div>
    </div>
  );
}
