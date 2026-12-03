"use client";

import React from "react";
import { cn } from "@/lib/utils";
import {
  ArrowUpRightIcon,
  CalendarIcon,
  DatabaseIcon,
  GaugeIcon,
  GripVerticalIcon,
  LayersIcon,
  ShieldCheckIcon,
} from "@/components/custom/ui/animated-icons";

/**
 * The look and the data shared by the GSAP and Motion builds of the draggable
 * card list. Each build owns how a card moves; this owns how it looks.
 */

export interface DraggableCardItem {
  id: string | number;
  title: string;
  description?: string;
  date?: string;
  /** A short label, shown as a tinted chip. */
  badge?: string;
  /** Hue (0 to 360) of the badge and the icon chip. Defaults to one taken from the badge, so it stays the same. */
  hue?: number;
  /** Shown in a tinted chip on the `cards` variant. */
  icon?: React.ReactNode;
  linkText?: string;
  linkUrl?: string;
}

export type DraggableCardVariant = "list" | "cards";

export interface DraggableCardListProps {
  /** The items, in order. */
  items?: DraggableCardItem[];
  /** `list` is rows in one tray, `cards` separate cards with an icon (default: "list"). */
  variant?: DraggableCardVariant;
  /** Called with the new order after every move. */
  onReorder?: (newItems: DraggableCardItem[]) => void;
  title?: string;
  subtitle?: string;
  /** Side of the grip (default: "left"). */
  dragHandlePosition?: "right" | "left";
  /** Show the badge chips (default: true). */
  enableBadges?: boolean;
  className?: string;
  cardClassName?: string;
}

const ICON = "size-5";

export const DEFAULT_ITEMS: DraggableCardItem[] = [
  {
    id: "1",
    title: "System performance audit",
    description: "Split the bundle, bring LCP under 0.8 s and drop unused assets.",
    date: "Aug 30",
    badge: "Performance",
    hue: 70,
    icon: <GaugeIcon className={ICON} />,
  },
  {
    id: "2",
    title: "Security vulnerability patch",
    description: "Upgrade dependencies, sanitise input and rotate API tokens.",
    date: "Aug 31",
    badge: "Security",
    hue: 160,
    icon: <ShieldCheckIcon className={ICON} />,
  },
  {
    id: "3",
    title: "Component library release",
    description: "Publish 2.4 with dark mode tokens and accessible roles.",
    date: "Sep 2",
    badge: "Library",
    hue: 295,
    icon: <LayersIcon className={ICON} />,
  },
  {
    id: "4",
    title: "Database schema migration",
    description: "Run the zero-downtime index build and partition the events table.",
    date: "Sep 4",
    badge: "Database",
    hue: 250,
    icon: <DatabaseIcon className={ICON} />,
    linkText: "View migration plan",
    linkUrl: "#",
  },
];

export const hueOf = (item: { hue?: number; badge?: string; title: string }) => {
  if (item.hue !== undefined) return item.hue;
  const text = item.badge ?? item.title;
  let h = 0;
  for (let i = 0; i < text.length; i++) h = (h * 31 + text.charCodeAt(i)) % 360;
  return h;
};

/** Moves an item one place up (-1) or down (1). */
export function moveItem(items: DraggableCardItem[], id: string | number, dir: -1 | 1) {
  const i = items.findIndex((x) => x.id === id);
  const j = i + dir;
  if (i === -1 || j < 0 || j >= items.length) return items;
  const next = [...items];
  [next[i], next[j]] = [next[j], next[i]];
  return next;
}

export const TINT =
  "bg-[oklch(0.95_0.045_var(--h))] text-[oklch(0.36_0.1_var(--h))] dark:bg-[oklch(0.34_0.07_var(--h))] dark:text-[oklch(0.92_0.05_var(--h))]";

export const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** The classes of one card's shell. `data-lifted` is set while it is being dragged. */
export function cardShell(variant: DraggableCardVariant) {
  return cn(
    "relative flex w-full select-none items-start gap-3 transition-[box-shadow,background-color,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
    variant === "cards" &&
      cn("rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:p-5", "data-[lifted]:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]"),
    variant === "list" &&
      cn("rounded-[1.25rem] px-3 py-3.5 hover:bg-muted/50 sm:px-4", "data-[lifted]:bg-card data-[lifted]:ring-1 data-[lifted]:ring-[#F7F7F6] dark:data-[lifted]:ring-border/60", "data-[lifted]:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]"),
  );
}

/** The grip. It is also the keyboard way to reorder: Arrow Up and Arrow Down move the item (Arrow Left and Right too, when `onShift` is given). */
export function DragHandle({
  title,
  onMove,
  onShift,
  onPointerDown,
  className,
}: {
  title: string;
  onMove: (dir: -1 | 1) => void;
  /** Arrow Left and Arrow Right: on a Kanban board, move the card to the neighbouring column. */
  onShift?: (dir: -1 | 1) => void;
  onPointerDown?: (e: React.PointerEvent<HTMLButtonElement>) => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      aria-label={`Reorder ${title}. Use the ${onShift ? "arrow keys" : "up and down arrow keys"}.`}
      onPointerDown={onPointerDown}
      onKeyDown={(e) => {
        if (e.key === "ArrowUp" || e.key === "ArrowDown") {
          e.preventDefault();
          onMove(e.key === "ArrowUp" ? -1 : 1);
        } else if (onShift && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
          e.preventDefault();
          onShift(e.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className={cn("grid size-9 shrink-0 cursor-grab touch-none place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-foreground active:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50", className)}
    >
      <GripVerticalIcon className="size-4" />
    </button>
  );
}

/** What is inside a card, in the order it arrives: icon, text, meta, badge. */
export function CardContent({
  item,
  variant,
  handle,
  handlePosition,
  enableBadges,
}: {
  item: DraggableCardItem;
  variant: DraggableCardVariant;
  handle: React.ReactNode;
  handlePosition: "left" | "right";
  enableBadges: boolean;
}) {
  const hue = hueOf(item);
  const tint = { "--h": hue } as React.CSSProperties;
  const badge =
    enableBadges && item.badge ? (
      <span data-reveal style={tint} className={cn("shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium leading-none", TINT)}>
        {item.badge}
      </span>
    ) : null;

  return (
    <>
      {handlePosition === "left" && <span data-reveal>{handle}</span>}

      {variant === "cards" && item.icon && (
        <span data-reveal style={tint} className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", TINT)}>
          {item.icon}
        </span>
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3
            data-reveal
            className="min-w-0 text-pretty break-words text-sm font-medium leading-snug text-foreground sm:text-[0.9375rem]"
          >
            {item.title}
          </h3>
          {badge}
        </div>
        {item.description && (
          <p data-reveal className="mt-1 text-xs leading-relaxed text-muted-foreground">
            {item.description}
          </p>
        )}
        {(item.date || item.linkText) && (
          <div data-reveal className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            {item.date && (
              <span className="inline-flex items-center gap-1.5">
                <CalendarIcon className="size-3.5" animated={false} />
                {item.date}
              </span>
            )}
            {item.linkText && (
              <a
                href={item.linkUrl || "#"}
                onClick={(e) => {
                  if (!item.linkUrl || item.linkUrl === "#") e.preventDefault();
                }}
                className="group/link ml-auto inline-flex items-center gap-1 font-medium text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                {item.linkText}
                <ArrowUpRightIcon className="size-3.5" />
              </a>
            )}
          </div>
        )}
      </div>

      {handlePosition === "right" && <span data-reveal>{handle}</span>}
    </>
  );
}

/** The heading above the list. */
export function ListHeading({ title, subtitle }: { title?: string; subtitle?: string }) {
  if (!title) return null;
  return (
    <div className="mb-4 px-1">
      <h2 data-reveal className="text-lg font-semibold tracking-tight text-foreground">
        {title}
      </h2>
      {subtitle && (
        <p data-reveal className="mt-0.5 text-sm text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/** The list's own surface: a tray for rows, nothing for separate cards. */
export const listShell = (variant: DraggableCardVariant) =>
  variant === "list" ? cn("flex flex-col gap-0.5 p-2", TRAY) : "flex flex-col gap-3";
