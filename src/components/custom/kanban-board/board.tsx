"use client";

import React, { useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { cn } from "@/lib/utils";
import { GripVerticalIcon } from "@/components/custom/ui/animated-icons";
import { DragHandle, ListHeading } from "@/components/custom/draggable-card/parts";
import {
  KanbanCardContent,
  columnOf,
  kanbanCardShell,
  placeInColumn,
  type KanbanCardItem,
  type KanbanColumn,
} from "@/components/custom/kanban-board/parts";

/**
 * The board, without an animation library. It follows the pointer, works out
 * which column and slot the held card is over, and asks for the move. The GSAP
 * and Motion builds only supply how the cards glide (`commit`) and how a
 * dropped card settles (`settle`).
 *
 * The held card is a copy that floats above the page. The real card stays in
 * its slot as a gap, because React rebuilds a card that moves to another
 * column, which would end a drag made on the card itself.
 */

/** `detach` is this while no drag is live, so a press can tell. */
const noop = () => {};

interface Held {
  id: string;
  /** Where the floating copy sits, in viewport pixels. */
  x: number;
  y: number;
  width: number;
  height: number;
}

interface Session {
  id: string;
  pointerId: number;
  startX: number;
  startY: number;
  /** Pointer position inside the card, so the copy keeps the grip under the pointer. */
  grabX: number;
  grabY: number;
  width: number;
  height: number;
  started: boolean;
  last: { x: number; y: number };
  /** The latest pointer position, for the scroll loop. */
  pointer: { x: number; y: number };
}

interface DragOptions {
  items: KanbanCardItem[];
  columns: KanbanColumn[];
  /** The held card now belongs at `index` among the other cards of `columnId`. */
  onMove: (id: string, columnId: string, index: number) => void;
  /** The drag ended: `el` is the card in its slot, `from` where the copy was let go. */
  onDrop: (el: HTMLElement, from: { x: number; y: number }) => void;
  /** The scrolling lane of columns. It scrolls by itself while a card is held near its edge. */
  lane: React.RefObject<HTMLElement | null>;
}

/** How close to the lane's edge (px) the pointer starts scrolling it, and the fastest scroll (px per frame). */
const EDGE = 56;
const SCROLL_MAX = 14;

function useBoardDrag(options: DragOptions) {
  const [held, setHeld] = useState<Held | null>(null);
  const [overColumn, setOverColumn] = useState<string | null>(null);
  const columnEls = useRef(new Map<string, HTMLElement>());
  const latest = useRef(options);
  const detach = useRef<() => void>(noop);

  useEffect(() => {
    latest.current = options;
  });
  useEffect(() => () => detach.current(), []);

  const columnRef = (id: string) => (el: HTMLElement | null) => {
    if (el) columnEls.current.set(id, el);
    else columnEls.current.delete(id);
  };

  /** Finds the column under the pointer and the slot the copy's middle is at. */
  const retarget = (s: Session, pointerX: number, centreY: number) => {
    let target: string | null = null;
    let nearest = Infinity;
    columnEls.current.forEach((el, id) => {
      const r = el.getBoundingClientRect();
      const gap = pointerX < r.left ? r.left - pointerX : pointerX > r.right ? pointerX - r.right : 0;
      if (gap < nearest) {
        nearest = gap;
        target = id;
      }
    });
    if (!target) return;
    setOverColumn(target);

    const others = Array.from(columnEls.current.get(target)?.querySelectorAll<HTMLElement>("[data-card-id]") ?? []).filter(
      (el) => el.dataset.cardId !== s.id,
    );
    const index = others.filter((el) => {
      const r = el.getBoundingClientRect();
      return r.top + r.height / 2 < centreY;
    }).length;

    const { items, columns, onMove } = latest.current;
    const mine = items.find((i) => String(i.id) === s.id);
    if (!mine) return;
    const here = columnOf(mine, columns);
    const at = items.filter((i) => columnOf(i, columns) === here).findIndex((i) => String(i.id) === s.id);
    if (here === target && at === index) return;
    onMove(s.id, target, index);
  };

  const press = (e: React.PointerEvent) => {
    const card = (e.target as HTMLElement).closest<HTMLElement>("[data-card-id]");
    if (!card || (e.pointerType === "mouse" && e.button !== 0) || e.isPrimary === false) return;
    // The grip and the card both report the same press.
    if (detach.current !== noop) return;
    const rect = card.getBoundingClientRect();
    const s: Session = {
      id: card.dataset.cardId as string,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      grabX: e.clientX - rect.left,
      grabY: e.clientY - rect.top,
      width: rect.width,
      height: rect.height,
      started: false,
      last: { x: rect.left, y: rect.top },
      pointer: { x: e.clientX, y: e.clientY },
    };
    let frame = 0;

    /** Scrolls the lane while the pointer is near its edge, then finds the slot again, because the columns moved under it. */
    const autoScroll = () => {
      frame = requestAnimationFrame(autoScroll);
      const lane = latest.current.lane.current;
      if (!lane) return;
      const r = lane.getBoundingClientRect();
      const toLeft = EDGE - (s.pointer.x - r.left);
      const toRight = EDGE - (r.right - s.pointer.x);
      const speed = Math.min(1, Math.max(toLeft, toRight, 0) / EDGE) * SCROLL_MAX * (toLeft > toRight ? -1 : 1);
      if (!speed) return;
      const before = lane.scrollLeft;
      lane.scrollLeft += speed;
      if (lane.scrollLeft !== before) retarget(s, s.pointer.x, s.last.y + s.height / 2);
    };

    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== s.pointerId) return;
      if (!s.started) {
        if (Math.hypot(ev.clientX - s.startX, ev.clientY - s.startY) < 3) return;
        s.started = true;
        frame = requestAnimationFrame(autoScroll);
      }
      s.pointer = { x: ev.clientX, y: ev.clientY };
      s.last = { x: ev.clientX - s.grabX, y: ev.clientY - s.grabY };
      setHeld({ id: s.id, ...s.last, width: s.width, height: s.height });
      retarget(s, ev.clientX, s.last.y + s.height / 2);
    };
    const end = (ev: PointerEvent) => {
      if (ev.pointerId !== s.pointerId) return;
      detach.current();
      if (!s.started) return;
      flushSync(() => {
        setHeld(null);
        setOverColumn(null);
      });
      const el = Array.from(columnEls.current.values())
        .flatMap((c) => Array.from(c.querySelectorAll<HTMLElement>("[data-card-id]")))
        .find((c) => c.dataset.cardId === s.id);
      if (el) latest.current.onDrop(el, s.last);
    };
    detach.current = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      detach.current = noop;
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  };

  return { held, overColumn, columnRef, press };
}

export interface BoardProps {
  items: KanbanCardItem[];
  columns: KanbanColumn[];
  enableBadges: boolean;
  title?: string;
  subtitle?: string;
  className?: string;
  cardClassName?: string;
  /** Applies a new item order. The builds wrap it to animate the cards that move. */
  commit: (next: KanbanCardItem[], root: HTMLElement | null) => void;
  /** Settles a dropped card from where it was let go into its slot. */
  settle: (el: HTMLElement, from: { x: number; y: number }) => void;
  /** The element of a card: `li` by default, a Motion `li` for the Motion build. */
  CardTag?: React.ElementType;
  cardProps?: (item: KanbanCardItem) => Record<string, unknown>;
  rootRef?: React.Ref<HTMLDivElement>;
}

export function Board({
  items,
  columns,
  enableBadges,
  title,
  subtitle,
  className,
  cardClassName,
  commit,
  settle,
  CardTag = "li",
  cardProps,
  rootRef,
}: BoardProps) {
  const root = useRef<HTMLDivElement | null>(null);
  const lane = useRef<HTMLDivElement | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const refocus = useRef<string | null>(null);

  const { held, overColumn, columnRef, press } = useBoardDrag({
    items,
    columns,
    onMove: (id, columnId, index) => commit(placeInColumn(items, columns, id, columnId, index), root.current),
    onDrop: settle,
    lane,
  });

  // A card that changes column is rebuilt, so the grip that had focus gets it back.
  useEffect(() => {
    const id = refocus.current;
    if (!id) return;
    refocus.current = null;
    root.current?.querySelector<HTMLElement>(`[data-card-id="${CSS.escape(id)}"] button`)?.focus();
  });

  const columnItems = (columnId: string) => items.filter((i) => columnOf(i, columns) === columnId);

  /** The keyboard path: Arrow Up/Down within a column, Arrow Left/Right to the next one. */
  const step = (item: KanbanCardItem, axis: "row" | "column", dir: -1 | 1) => {
    const id = String(item.id);
    const here = columnOf(item, columns);
    const list = columnItems(here);
    const at = list.findIndex((i) => i.id === item.id);
    const col = axis === "column" ? columns[columns.findIndex((c) => c.id === here) + dir] : undefined;
    const target = axis === "column" ? col?.id : here;
    const index = axis === "column" ? Math.min(at, columnItems(col?.id ?? here).length) : at + dir;
    if (!target || (axis === "row" && (index < 0 || index >= list.length))) return;
    const next = placeInColumn(items, columns, item.id, target, index);
    if (next === items) return;
    refocus.current = id;
    commit(next, root.current);
    const name = columns.find((c) => c.id === target)?.title;
    setAnnouncement(`${item.title} moved to ${name}, position ${index + 1} of ${columnItems(target).length + (target === here ? 0 : 1)}`);
  };

  const heldItem = held && items.find((i) => String(i.id) === held.id);

  return (
    <div
      ref={(el) => {
        root.current = el;
        if (typeof rootRef === "function") rootRef(el);
        else if (rootRef) rootRef.current = el;
      }}
      data-reveal-root
      className={cn("@container/board mx-auto w-full max-w-4xl select-none", className)}
    >
      <ListHeading title={title} subtitle={subtitle} />
      {/* One lane that scrolls sideways: each column is most of the width, so the next one peeks in, and from
          the board's own width up the columns share the row. It follows the board's width, not the screen's. */}
      <div
        ref={lane}
        data-held={held ? "" : undefined}
        className="-mx-1 flex items-start gap-3 px-1 pb-2 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden snap-x snap-proximity scroll-px-1 overscroll-x-contain data-[held]:snap-none @[44rem]/board:gap-4"
      >
        {columns.map((column) => {
          const list = columnItems(column.id);
          return (
            <section
              key={column.id}
              ref={columnRef(column.id)}
              aria-label={column.title}
              data-over={overColumn === column.id || undefined}
              className="w-[min(82%,20rem)] shrink-0 snap-start rounded-[1.75rem] bg-[#F7F7F6] p-3 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[over]:bg-[#EFEFED] dark:bg-background/50 dark:data-[over]:bg-background/70 @[44rem]/board:w-auto @[44rem]/board:min-w-[14rem] @[44rem]/board:flex-1"
            >
              <header data-reveal className="mb-3 flex items-center justify-between px-1.5 pt-0.5">
                <h3 className="text-sm font-semibold text-foreground">{column.title}</h3>
                <span className="rounded-full bg-card px-2 py-0.5 text-xs font-medium tabular-nums text-muted-foreground">{list.length}</span>
              </header>
              <ul className="flex min-h-20 flex-col gap-2.5">
                {list.length === 0 && (
                  <li aria-hidden className="grid h-20 place-items-center rounded-[1.25rem] bg-foreground/[0.04] text-xs text-muted-foreground">
                    No cards
                  </li>
                )}
                {list.map((item) => (
                  <CardTag
                    key={item.id}
                    data-card-id={String(item.id)}
                    data-flip-id={String(item.id)}
                    data-dragging={held?.id === String(item.id) || undefined}
                    draggable={false}
                    // A mouse or pen drags from anywhere on the card. A finger drags by the grip only,
                    // so the page still scrolls under it.
                    onPointerDown={(e: React.PointerEvent) => {
                      if (e.pointerType !== "touch") press(e);
                    }}
                    className={cn(kanbanCardShell(), "cursor-grab active:cursor-grabbing", cardClassName)}
                    {...cardProps?.(item)}
                  >
                    <KanbanCardContent
                      item={item}
                      enableBadges={enableBadges}
                      handle={
                        <DragHandle
                          title={item.title}
                          className="size-7 pointer-coarse:size-9"
                          onMove={(dir) => step(item, "row", dir)}
                          onShift={(dir) => step(item, "column", dir)}
                          onPointerDown={press}
                        />
                      }
                    />
                  </CardTag>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
      {held && heldItem && typeof document !== "undefined" &&
        createPortal(<HeldCard held={held} item={heldItem} enableBadges={enableBadges} cardClassName={cardClassName} />, document.body)}
    </div>
  );
}

/** The copy that follows the pointer. It tilts and lifts the moment it appears. */
function HeldCard({
  held,
  item,
  enableBadges,
  cardClassName,
}: {
  held: Held;
  item: KanbanCardItem;
  enableBadges: boolean;
  cardClassName?: string;
}) {
  const [lifted, setLifted] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setLifted(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-50 cursor-grabbing"
      style={{ width: held.width, height: held.height, transform: `translate(${held.x}px, ${held.y}px)` }}
    >
      <div
        data-lifted
        className={cn(
          kanbanCardShell(),
          "h-full origin-center shadow-[0_24px_48px_-20px_rgb(0_0_0/0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          lifted && "scale-[1.03] rotate-2 motion-reduce:rotate-0",
          cardClassName,
        )}
      >
        <KanbanCardContent
          item={item}
          enableBadges={enableBadges}
          handle={
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground dark:bg-background/50">
              <GripVerticalIcon className="size-4" />
            </span>
          }
        />
      </div>
    </div>
  );
}
