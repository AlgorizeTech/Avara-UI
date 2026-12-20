"use client";

import { useActivePill, useBlurReveal, useHoverPill, useSwapBlur } from "@/lib/animate";
import {
  ArrowRightIcon,
  HeartIcon,
  MapPinIcon,
  StarIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React, { useRef, useState } from "react";

export interface DestinationBentoItem {
  id: string;
  title: string;
  /** Shown next to the pin, for example "Nusa Penida, Indonesia". */
  location: string;
  image: string;
  /** Used by the filter pills. Items without one only show under "All". */
  category?: string;
  /** Price text, for example "$224". */
  price?: string;
  /** Small unit under the price. */
  priceNote?: string;
  rating?: number;
  /** Shown with the rating on hover, for example "3 nights". */
  duration?: string;
  href?: string;
}

export interface DestinationBentoProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  /** The grid shows the first four items of the selected category. */
  items?: DestinationBentoItem[];
  allLabel?: string;
  showFilters?: boolean;
  defaultCategory?: string;
  /** Ids saved with the heart button when it first renders. */
  defaultSaved?: string[];
  statValue?: string;
  statLabel?: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
  onItemClick?: (item: DestinationBentoItem) => void;
  onSaveChange?: (savedIds: string[]) => void;
  linkComponent?: React.ElementType;
  imageComponent?: React.ElementType;
}

const GLASS =
  "bg-white/[0.14] backdrop-blur-xl backdrop-saturate-150 ring-1 ring-white/20";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Where each tile sits on the desktop grid (3 columns, 4 rows). */
const SLOTS = [
  "lg:col-start-1 lg:row-start-1 lg:row-span-3",
  "lg:col-start-2 lg:row-start-1 lg:row-span-3",
  "lg:col-start-3 lg:row-start-1 lg:row-span-2",
  "lg:col-start-3 lg:row-start-3 lg:row-span-2",
];

const SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

export const DEFAULT_DESTINATION_BENTO_ITEMS: DestinationBentoItem[] = [
  {
    id: "kelingking",
    title: "Kelingking Beach",
    location: "Nusa Penida, Indonesia",
    category: "Beach",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158812/photo-1721335916916-37c319adce3a-1790158812206.jpg",
    price: "$224",
    priceNote: "/ Person",
    rating: 4.9,
    duration: "5 nights",
  },
  {
    id: "interlaken",
    title: "Interlaken Holu",
    location: "Gentrisch, Switzerland",
    category: "Mountain",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506905925346-21bda4d32df4-1790146212208.jpg",
    price: "$318",
    priceNote: "/ Person",
    rating: 4.8,
    duration: "4 nights",
  },
  {
    id: "banff",
    title: "Spruce Mountain",
    location: "Banff, Canada",
    category: "Mountain",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
    price: "$224",
    priceNote: "/ Person",
    rating: 4.7,
    duration: "6 nights",
  },
  {
    id: "reykjavik",
    title: "Northern Lights",
    location: "Reykjavik, Iceland",
    category: "Adventure",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158815/photo-1593378026483-2a1fd46a35bd-1790158812215.jpg",
    price: "$412",
    priceNote: "/ Person",
    rating: 5,
    duration: "5 nights",
  },
  {
    id: "amalfi",
    title: "Amalfi Coast",
    location: "Positano, Italy",
    category: "Beach",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158811/photo-1663428520845-056989f8a664-1790158812204.jpg",
    price: "$365",
    priceNote: "/ Person",
    rating: 4.9,
    duration: "7 nights",
  },
  {
    id: "santorini",
    title: "Santorini Caldera",
    location: "Oia, Greece",
    category: "Beach",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790166049/photo-1527004013197-933c4bb611b3-1790166052225.jpg",
    price: "$289",
    priceNote: "/ Person",
    rating: 4.8,
    duration: "5 nights",
  },
  {
    id: "kyoto",
    title: "Arashiyama Grove",
    location: "Kyoto, Japan",
    category: "City",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg",
    price: "$301",
    priceNote: "/ Person",
    rating: 4.9,
    duration: "6 nights",
  },
  {
    id: "tokyo",
    title: "Shibuya Nights",
    location: "Tokyo, Japan",
    category: "City",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    price: "$342",
    priceNote: "/ Person",
    rating: 4.7,
    duration: "5 nights",
  },
  {
    id: "paris",
    title: "Left Bank",
    location: "Paris, France",
    category: "City",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
    price: "$276",
    priceNote: "/ Person",
    rating: 4.6,
    duration: "4 nights",
  },
  {
    id: "cape-town",
    title: "Table Mountain",
    location: "Cape Town, South Africa",
    category: "Adventure",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_900,c_limit/v1790158812/photo-1695496896465-9e59091a8ed1-1790158812205.jpg",
    price: "$258",
    priceNote: "/ Person",
    rating: 4.8,
    duration: "6 nights",
  },
];

function CategoryPills({
  categories,
  value,
  onChange,
}: {
  categories: string[];
  value: string;
  onChange: (category: string) => void;
}) {
  const { containerProps, pillRef: hoverRef } = useHoverPill<HTMLDivElement>();
  const activeRef = useActivePill();
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const step =
      event.key === "ArrowRight" || event.key === "ArrowDown"
        ? 1
        : event.key === "ArrowLeft" || event.key === "ArrowUp"
          ? -1
          : 0;
    if (!step) return;
    event.preventDefault();
    const next = (index + step + categories.length) % categories.length;
    onChange(categories[next]);
    buttons.current[next]?.focus();
  };

  return (
    <div className="max-w-full rounded-full bg-[#F7F7F6] p-1 [overflow-x:auto] [overflow-y:hidden] [scrollbar-width:none] dark:bg-background/50 [&::-webkit-scrollbar]:hidden">
      <div
        {...containerProps}
        role="radiogroup"
        aria-label="Filter destinations"
        className="relative flex w-max gap-1"
      >
        <span
          ref={hoverRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        <span
          ref={activeRef}
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-card opacity-0 shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
        />
        {categories.map((category, index) => {
          const active = category === value;
          return (
            <button
              key={category}
              ref={(node) => {
                buttons.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={active}
              tabIndex={active ? 0 : -1}
              data-pill
              data-active={active}
              onClick={() => onChange(category)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "relative z-10 rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors duration-500 active:scale-[0.98] sm:px-4 sm:text-sm",
                FOCUS,
                active
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {category}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function Tile({
  item,
  slot,
  saved,
  onToggleSave,
  onItemClick,
  linkComponent: Link,
  imageComponent: Img,
}: {
  item: DestinationBentoItem;
  slot: string;
  saved: boolean;
  onToggleSave: (id: string) => void;
  onItemClick?: (item: DestinationBentoItem) => void;
  linkComponent: React.ElementType;
  imageComponent: React.ElementType;
}) {
  return (
    <article
      data-reveal
      data-swap
      className={cn(
        "group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-muted sm:aspect-[4/5] lg:aspect-auto",
        SHADOW,
        slot,
      )}
    >
      <Img
        src={item.image}
        alt=""
        loading="lazy"
        className="absolute inset-0 -z-10 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] motion-reduce:transition-none"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-2/3 bg-gradient-to-t from-black/55 via-black/15 to-transparent"
      />

      {item.category && (
        <span
          className={cn(
            "absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-medium text-white sm:left-4 sm:top-4 sm:text-xs",
            GLASS,
          )}
        >
          {item.category}
        </span>
      )}

      <button
        type="button"
        aria-pressed={saved}
        aria-label={saved ? `Remove ${item.title} from saved` : `Save ${item.title}`}
        onClick={() => onToggleSave(item.id)}
        className={cn(
          "absolute right-3 top-3 z-10 grid size-9 place-items-center rounded-full text-white transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/25 active:scale-[0.94] sm:right-4 sm:top-4",
          GLASS,
          FOCUS,
          saved && "bg-white/90 text-rose-500 hover:bg-white",
        )}
      >
        <HeartIcon className={cn("size-4", saved && "fill-current")} />
      </button>

      <div
        className={cn(
          "m-2.5 rounded-[1.25rem] p-3 text-white transition-[background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:bg-white/[0.2] sm:m-3 sm:p-3.5",
          GLASS,
        )}
      >
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-base font-semibold leading-tight sm:text-lg">
              {item.href ? (
                <Link
                  href={item.href}
                  onClick={() => onItemClick?.(item)}
                  className={cn("outline-none", FOCUS, "after:absolute after:inset-0")}
                >
                  {item.title}
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => onItemClick?.(item)}
                  className={cn("max-w-full truncate text-left outline-none", FOCUS, "after:absolute after:inset-0")}
                >
                  {item.title}
                </button>
              )}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-[11px] text-white/80 sm:text-xs">
              <MapPinIcon className="size-3.5 shrink-0" animated={false} />
              <span className="truncate">{item.location}</span>
            </p>
          </div>
          {item.price && (
            <p className="shrink-0 text-right leading-tight">
              <span className="block text-lg font-semibold tabular-nums sm:text-xl">
                {item.price}
              </span>
              {item.priceNote && (
                <span className="block text-[11px] text-white/75 sm:text-xs">
                  {item.priceNote}
                </span>
              )}
            </p>
          )}
        </div>

        {(item.rating || item.duration) && (
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-within:grid-rows-[1fr] group-hover:grid-rows-[1fr] motion-reduce:transition-none">
            <div className="overflow-hidden">
              <p className="flex items-center gap-1.5 pt-2.5 text-xs text-white/90">
                {item.rating ? (
                  <>
                    <StarIcon className="size-3.5 fill-current" animated={false} />
                    <span className="tabular-nums">{item.rating.toFixed(1)}</span>
                  </>
                ) : null}
                {item.rating && item.duration ? (
                  <span aria-hidden="true">·</span>
                ) : null}
                {item.duration}
              </p>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

export function DestinationBento({
  eyebrow = "Top Destinations",
  title = "Where will you go next?",
  subtitle = "Hand-picked places travellers book again and again, with real prices per person.",
  items = DEFAULT_DESTINATION_BENTO_ITEMS,
  allLabel = "All",
  showFilters = true,
  defaultCategory,
  defaultSaved = [],
  statValue = "120+",
  statLabel = "Top Destination In Global",
  actionLabel = "Explore Destination",
  actionHref,
  onAction,
  onItemClick,
  onSaveChange,
  linkComponent: Link = "a",
  imageComponent: Img = "img",
  className,
  ...props
}: DestinationBentoProps) {
  const rootRef = useRef<HTMLElement>(null);
  const [category, setCategory] = useState(defaultCategory ?? allLabel);
  const [saved, setSaved] = useState<string[]>(defaultSaved);

  const categories = [
    allLabel,
    ...Array.from(
      new Set(items.map((item) => item.category).filter((c): c is string => !!c)),
    ),
  ];
  const active = categories.includes(category) ? category : allLabel;
  const visible = items
    .filter((item) => active === allLabel || item.category === active)
    .slice(0, SLOTS.length);

  useBlurReveal(rootRef);
  useSwapBlur(rootRef, active, 0, 1.3);

  const toggleSave = (id: string) => {
    const next = saved.includes(id) ? saved.filter((s) => s !== id) : [...saved, id];
    setSaved(next);
    onSaveChange?.(next);
  };

  const actionClass = cn(
    "inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-card px-5 text-sm font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_18px_-10px_rgba(0,0,0,0.3)] transition-[transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-card/90 active:scale-[0.98] sm:h-12 sm:px-6 sm:text-[15px]",
    FOCUS,
  );

  return (
    <section
      ref={rootRef}
      data-reveal-root
      className={cn("w-full text-foreground", className)}
      {...props}
    >
      <div className="mb-6 flex flex-col gap-5 sm:mb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p
            data-reveal
            className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F6] px-3 py-1 text-xs font-medium text-muted-foreground dark:bg-background/50"
          >
            <MapPinIcon className="size-3.5" animated={false} />
            {eyebrow}
          </p>
          <h2
            data-reveal
            className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.1]"
          >
            {title}
          </h2>
          <p
            data-reveal
            className="mt-3 text-pretty text-sm text-muted-foreground sm:text-base"
          >
            {subtitle}
          </p>
        </div>
        {showFilters && categories.length > 2 && (
          <div data-reveal className="min-w-0 max-w-full">
            <CategoryPills
              categories={categories}
              value={active}
              onChange={setCategory}
            />
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:h-[38rem] lg:grid-cols-[1fr_1fr_1.35fr] lg:grid-rows-4">
        {visible.map((item, index) => (
          <Tile
            key={item.id}
            item={item}
            slot={SLOTS[index]}
            saved={saved.includes(item.id)}
            onToggleSave={toggleSave}
            onItemClick={onItemClick}
            linkComponent={Link}
            imageComponent={Img}
          />
        ))}

        <div
          data-reveal
          className="flex flex-col items-start justify-between gap-4 rounded-[1.75rem] bg-primary p-5 text-primary-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] sm:col-span-2 sm:flex-row sm:items-center sm:p-6 lg:col-span-2 lg:col-start-1 lg:row-start-4 lg:p-5"
        >
          <div className="flex items-center gap-4">
            <span className="text-4xl font-semibold tabular-nums tracking-tight sm:text-5xl">
              {statValue}
            </span>
            <span className="max-w-[9rem] text-sm leading-snug text-primary-foreground/80">
              {statLabel}
            </span>
          </div>
          {actionHref ? (
            <Link href={actionHref} onClick={onAction} className={actionClass}>
              {actionLabel}
              <ArrowRightIcon className="size-4" />
            </Link>
          ) : (
            <button type="button" onClick={onAction} className={actionClass}>
              {actionLabel}
              <ArrowRightIcon className="size-4" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default DestinationBento;
