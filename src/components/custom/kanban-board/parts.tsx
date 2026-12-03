"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRightIcon, CalendarIcon } from "@/components/custom/ui/animated-icons";
import { TINT, hueOf } from "@/components/custom/draggable-card/parts";

/**
 * The look and the data of the Kanban board, shared by its GSAP and Motion
 * builds. Each build owns how a card moves; this owns how it looks.
 */

export interface KanbanCardItem {
  id: string | number;
  title: string;
  description?: string;
  date?: string;
  /** A short label, shown as a tinted chip. */
  badge?: string;
  /** Hue (0 to 360) of the badge. Defaults to one taken from the badge, so it stays the same. */
  hue?: number;
  linkText?: string;
  linkUrl?: string;
  /** The column the card sits in (a `KanbanColumn` id). Defaults to the first column. */
  column?: string;
}

export interface KanbanColumn {
  id: string;
  title: string;
}

export interface KanbanBoardProps {
  /** The cards, in order. Each card's `column` says where it sits. */
  items?: KanbanCardItem[];
  /** The columns, left to right (default: To do, In progress, Done). */
  columns?: KanbanColumn[];
  /** Called with the new order after every move. A moved card carries its new `column`. */
  onReorder?: (newItems: KanbanCardItem[]) => void;
  title?: string;
  subtitle?: string;
  /** Show the badge chips (default: true). */
  enableBadges?: boolean;
  className?: string;
  cardClassName?: string;
}

export const DEFAULT_ITEMS: KanbanCardItem[] = [
  { id: "1", title: "System performance audit", description: "Split the bundle, bring LCP under 0.8 s and drop unused assets.", date: "Aug 30", badge: "Performance", hue: 70, column: "todo" },
  { id: "2", title: "Security vulnerability patch", description: "Upgrade dependencies, sanitise input and rotate API tokens.", date: "Aug 31", badge: "Security", hue: 160, column: "todo" },
  { id: "3", title: "Component library release", description: "Publish 2.4 with dark mode tokens and accessible roles.", date: "Sep 2", badge: "Library", hue: 295, column: "doing" },
  {
    id: "4",
    title: "Database schema migration",
    description: "Run the zero-downtime index build and partition the events table.",
    date: "Sep 4",
    badge: "Database",
    hue: 250,
    linkText: "View migration plan",
    linkUrl: "#",
    column: "done",
  },
];

export const DEFAULT_COLUMNS: KanbanColumn[] = [
  { id: "todo", title: "To do" },
  { id: "doing", title: "In progress" },
  { id: "done", title: "Done" },
];

/** The column a card sits in: its own, or the first when it names none that exists. */
export function columnOf(item: KanbanCardItem, columns: KanbanColumn[]) {
  return columns.some((c) => c.id === item.column) ? (item.column as string) : columns[0]?.id;
}

/**
 * Puts a card at `index` among the other cards of a column (0 is the top),
 * giving it that column. The flat array keeps every column's order, so the
 * result is a new array and the item list stays the single source of truth.
 */
export function placeInColumn(
  items: KanbanCardItem[],
  columns: KanbanColumn[],
  id: string | number,
  columnId: string,
  index: number,
) {
  const moved = items.find((x) => x.id === id);
  if (!moved) return items;
  const rest = items.filter((x) => x.id !== id);
  const inColumn = rest.filter((x) => columnOf(x, columns) === columnId);
  const at = Math.max(0, Math.min(index, inColumn.length));
  const anchor = inColumn[at];
  const insertAt = anchor ? rest.indexOf(anchor) : inColumn.length ? rest.indexOf(inColumn[inColumn.length - 1]) + 1 : rest.length;
  const next = [...rest];
  next.splice(insertAt, 0, { ...moved, column: columnId });
  const same = next.length === items.length && next.every((x, i) => x === items[i]);
  return same ? items : next;
}

/** The classes of one card. `data-lifted` is set on the copy that follows the pointer; `data-dragging` marks the slot it left. */
export function kanbanCardShell() {
  return cn(
    "relative flex w-full select-none flex-col gap-1.5 rounded-[1.25rem] bg-card p-3.5 ring-1 ring-[#F7F7F6] dark:ring-border/60",
    "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_20px_-14px_rgba(0,0,0,0.2)] transition-[box-shadow,background-color,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "data-[dragging]:bg-foreground/5 data-[dragging]:shadow-none data-[dragging]:ring-0 data-[dragging]:*:invisible",
  );
}

/**
 * What is inside a card. The grip shares a row with the badge, so the text
 * below runs the full width of the card instead of sitting beside a gutter.
 */
export function KanbanCardContent({
  item,
  handle,
  enableBadges,
}: {
  item: KanbanCardItem;
  handle: React.ReactNode;
  enableBadges: boolean;
}) {
  const tint = { "--h": hueOf(item) } as React.CSSProperties;
  const showBadge = enableBadges && item.badge;

  return (
    <>
      <div data-reveal className="-mr-1 -mt-1 flex min-h-7 items-center justify-between gap-2">
        {showBadge ? (
          <span style={tint} className={cn("min-w-0 truncate rounded-full px-2.5 py-1 text-[11px] font-medium leading-none", TINT)}>
            {item.badge}
          </span>
        ) : (
          <span />
        )}
        {handle}
      </div>

      <h3 data-reveal className="text-pretty break-words text-[0.9375rem] font-medium leading-snug text-foreground">
        {item.title}
      </h3>
      {item.description && (
        <p data-reveal className="text-xs leading-relaxed text-muted-foreground">
          {item.description}
        </p>
      )}
      {item.date && (
        <span data-reveal className="mt-1 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <CalendarIcon className="size-3.5" animated={false} />
          {item.date}
        </span>
      )}
      {item.linkText && (
        <a
          data-reveal
          href={item.linkUrl || "#"}
          onClick={(e) => {
            if (!item.linkUrl || item.linkUrl === "#") e.preventDefault();
          }}
          className="group/link mt-2 flex items-center justify-between gap-2 rounded-xl bg-muted/60 py-1.5 pl-3 pr-1.5 text-xs font-medium text-foreground transition-colors duration-300 hover:bg-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <span className="min-w-0 truncate">{item.linkText}</span>
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-card text-muted-foreground ring-1 ring-border/60 transition-colors group-hover/link:text-foreground">
            <ArrowUpRightIcon className="size-3.5" />
          </span>
        </a>
      )}
    </>
  );
}
