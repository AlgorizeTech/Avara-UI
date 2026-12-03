"use client";

import { Component, useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
import { gsapTicker } from "@/components/custom/blocks/gsap-motion";
import { createSpringFollower, springEase, type SpringFollower } from "@/components/custom/blocks/motion-curves";
import {
    CardContent,
    DEFAULT_ITEMS,
    DragHandle,
    ListHeading,
    cardShell,
    listShell,
    moveItem,
    type DraggableCardItem,
    type DraggableCardListProps,
} from "@/components/custom/draggable-card/parts";

export type { DraggableCardItem, DraggableCardListProps };

/** Lift while dragging, and the glide of cards moving out of the way. */
const CARD_SPRING = { stiffness: 350, damping: 25 };
const LAYOUT = springEase(CARD_SPRING);
/** The spring that pulls a released card home. */
const RETURN_SPRING = { stiffness: 200, damping: 40 };

/** Drag and reorder only answer the primary pointer. */
const isPrimaryPointer = (e: PointerEvent) =>
    e.pointerType === "mouse" ? e.button === 0 : e.isPrimary !== false;

/** Pointer velocity (px/s) over the last 100ms, sampled like Motion's pan gesture. */
function panVelocity(history: { y: number; t: number }[]) {
    if (history.length < 2) return 0;
    const last = history[history.length - 1];
    let from = history[0];
    for (let i = history.length - 1; i >= 0; i--) {
        from = history[i];
        if (last.t - from.t > 100) break;
    }
    const time = (last.t - from.t) / 1000;
    if (time === 0) return 0;
    const v = (last.y - from.y) / time;
    return Number.isFinite(v) ? v : 0;
}

/** What each card element needs from the list: to be known, and to start a drag. */
interface Reorderer {
    register: (id: string, el: HTMLLIElement | null) => void;
    press: (id: string, e: PointerEvent) => void;
}

/** A card's motion: drag offset, layout-glide offset and lift, painted as one transform. */
interface CardMotion {
    el: HTMLLIElement;
    y: number;
    layoutY: number;
    scale: number;
    lift: SpringFollower;
}

function paintCard(m: CardMotion) {
    const offset = m.y + m.layoutY;
    m.el.style.transform = offset || m.scale !== 1 ? `translateY(${offset}px) scale(${m.scale})` : "none";
    // Above its neighbours while displaced by a drag, as Reorder.Item does.
    m.el.style.zIndex = m.y ? "1" : "unset";
    // The card rises off the list while it is held.
    m.el.toggleAttribute("data-lifted", m.y !== 0 || m.scale > 1.001);
}

interface SingleCardItemProps {
    reorder: Reorderer;
    item: DraggableCardItem;
    variant: "list" | "cards";
    dragHandlePosition: "right" | "left";
    enableBadges: boolean;
    cardClassName?: string;
    onMove: (id: string | number, dir: -1 | 1) => void;
}

function SingleCardItem({
    reorder,
    item,
    variant,
    dragHandlePosition,
    enableBadges,
    cardClassName,
    onMove,
}: SingleCardItemProps) {
    const id = String(item.id);
    const ref = useCallback((el: HTMLLIElement | null) => reorder.register(id, el), [reorder, id]);

    return (
        <li
            ref={ref}
            id={id}
            draggable={false}
            style={{ zIndex: "unset" }}
            // A mouse or pen drags from anywhere on the card. A finger drags by the grip only,
            // so the page still scrolls under it.
            onPointerDown={(e) => {
                if (e.pointerType !== "touch") reorder.press(id, e.nativeEvent);
            }}
            className={cn(cardShell(variant), "cursor-grab active:cursor-grabbing", cardClassName)}
        >
            <CardContent
                item={item}
                variant={variant}
                handlePosition={dragHandlePosition}
                enableBadges={enableBadges}
                handle={
                    <DragHandle
                        title={item.title}
                        onMove={(dir) => onMove(item.id, dir)}
                        onPointerDown={(e) => reorder.press(id, e.nativeEvent)}
                    />
                }
            />
        </li>
    );
}

interface DragSession {
    id: string;
    event: PointerEvent;
    pointerId: number;
    startX: number;
    startY: number;
    /** The card's drag offset when the drag began (plus any layout jump since). */
    origin: number;
    started: boolean;
    history: { y: number; t: number }[];
    /** Rendered size over layout size, so a list inside a scaled parent still
     *  follows the pointer 1:1 (pointer moves are in page pixels, the card
     *  moves in its own). */
    scale: number;
}

/**
 * Vertical drag-to-reorder, on the rules Motion's Reorder uses: a press stops
 * the card where it is; it starts following the pointer 1:1 once the pointer
 * has moved 3px; while moving down it swaps with the next card as soon as its
 * bottom edge passes that card's middle (moving up: its top edge, the previous
 * card's middle), one swap per move. The dragged card keeps its place under
 * the pointer across a swap, the others glide to their new slots, and on
 * release it springs home.
 */
function createReorderer() {
    // The reorderer owns its mutable state, so the component never touches it
    // during render; the list and callback are synced in after each commit.
    const cards = { current: new Map<string, CardMotion>() };
    const drag = { current: null as DragSession | null };
    const list = { current: [] as DraggableCardItem[] };
    const reorder = { current: (() => {}) as (items: DraggableCardItem[]) => void };

    const goHome = (m: CardMotion) => {
        gsap.killTweensOf(m, "y");
        const from = m.y;
        if (!from) return;
        // Settles once within 1px of home, where Motion's release spring stops.
        if (Math.abs(from) <= 1) {
            m.y = 0;
            paintCard(m);
            return;
        }
        const { duration, ease } = springEase({ ...RETURN_SPRING, restDelta: 1 / Math.abs(from) });
        gsap.to(m, { y: 0, duration, ease, onUpdate: () => paintCard(m) });
    };

    const swapIfPast = (id: string, offset: number, velocity: number) => {
        const items = list.current;
        const index = items.findIndex((i) => String(i.id) === id);
        if (index === -1) return;
        const dir = velocity > 0 ? 1 : -1;
        const next = items[index + dir];
        const card = cards.current.get(id)?.el;
        const other = next && cards.current.get(String(next.id))?.el;
        if (!card || !other) return;
        const otherCentre = other.offsetTop + other.offsetHeight / 2;
        const past =
            dir === 1
                ? card.offsetTop + card.offsetHeight + offset > otherCentre
                : card.offsetTop + offset < otherCentre;
        if (!past) return;
        const reordered = [...items];
        const [moved] = reordered.splice(index, 1);
        reordered.splice(index + dir, 0, moved);
        // Commit now, so the layout effect re-anchors the dragged card before
        // the next frame paints it one slot off.
        flushSync(() => reorder.current(reordered));
    };

    const move = (e: PointerEvent) => {
        const s = drag.current;
        if (!s || e.pointerId !== s.pointerId) return;
        const m = cards.current.get(s.id);
        if (!m) return;
        s.history.push({ y: e.pageY, t: performance.now() });
        const dy = (e.pageY - s.startY) / s.scale;
        if (!s.started) {
            if (Math.hypot(e.pageX - s.startX, dy) < 3) return;
            s.started = true;
            s.origin = m.y;
            m.lift.set(1.02);
        }
        m.y = s.origin + dy;
        paintCard(m);
        const velocity = panVelocity(s.history);
        if (velocity) swapIfPast(s.id, m.y, velocity);
    };

    const end = (e: PointerEvent) => {
        const s = drag.current;
        if (!s || e.pointerId !== s.pointerId) return;
        finish();
    };

    const detach = () => {
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", end);
        window.removeEventListener("pointercancel", end);
    };

    const finish = () => {
        const s = drag.current;
        drag.current = null;
        detach();
        const m = s && cards.current.get(s.id);
        if (!s || !m) return;
        if (s.started) m.lift.set(1);
        goHome(m);
    };

    const reorderer: Reorderer & {
        sync: (items: DraggableCardItem[], onReorder: (items: DraggableCardItem[]) => void) => void;
        snapshot: () => Map<string, number>;
        settle: (before: Map<string, number>) => void;
        destroy: () => void;
    } = {
        /** Latest list and reorder callback, for the next pointer move. */
        sync(items, onReorder) {
            list.current = items;
            reorder.current = onReorder;
            // Cards whose item is gone are dropped here, not when their ref detaches.
            const ids = new Set(items.map((i) => String(i.id)));
            cards.current.forEach((m, id) => {
                if (ids.has(id)) return;
                m.lift.destroy();
                gsap.killTweensOf(m);
                cards.current.delete(id);
            });
        },
        /** Where each card's layout box sits right now. */
        snapshot() {
            return new Map(
                Array.from(cards.current, ([id, m]) => [id, m.el.offsetTop] as const),
            );
        },
        /** After a commit: animate every card from its `before` slot to its new one. */
        settle(before) {
            cards.current.forEach((m, id) => {
                const was = before.get(id);
                if (was === undefined) return;
                const delta = was - m.el.offsetTop;
                if (!delta) return;
                const s = drag.current;
                if (s?.started && s.id === id) {
                    // The dragged card stays under the pointer: its jump to the
                    // new slot is folded into the drag offset.
                    s.origin += delta;
                    m.y += delta;
                    paintCard(m);
                    return;
                }
                // Everyone else glides from where they were to their new slot.
                gsap.killTweensOf(m, "layoutY");
                m.layoutY += delta;
                paintCard(m);
                gsap.to(m, {
                    layoutY: 0,
                    duration: LAYOUT.duration,
                    ease: LAYOUT.ease,
                    onUpdate: () => paintCard(m),
                });
            });
        },
        register(id, el) {
            // React detaches and re-attaches a ref while it hides and shows a tree
            // (mid-drag, for one). Ending the card's motion then would strand its
            // transform half-way, so a detach keeps it and a re-attach picks it up.
            if (!el) return;
            const old = cards.current.get(id);
            if (old) {
                old.el = el;
                paintCard(old);
                return;
            }
            const m: CardMotion = { el, y: 0, layoutY: 0, scale: 1, lift: null as unknown as SpringFollower };
            m.lift = createSpringFollower(
                1,
                (v) => {
                    m.scale = v;
                    paintCard(m);
                },
                { ...CARD_SPRING, ticker: gsapTicker },
            );
            cards.current.set(id, m);
        },
        press(id, e) {
            // The modern handle and the card both report the same press.
            if (drag.current?.event === e || !isPrimaryPointer(e)) return;
            if (drag.current) finish();
            const m = cards.current.get(id);
            if (!m) return;
            gsap.killTweensOf(m, "y");
            const scale = m.el.offsetHeight ? m.el.getBoundingClientRect().height / m.el.offsetHeight : 1;
            drag.current = {
                id,
                event: e,
                pointerId: e.pointerId,
                startX: e.pageX,
                startY: e.pageY,
                origin: m.y,
                started: false,
                history: [{ y: e.pageY, t: performance.now() }],
                scale: scale || 1,
            };
            window.addEventListener("pointermove", move);
            window.addEventListener("pointerup", end);
            window.addEventListener("pointercancel", end);
        },
        destroy() {
            drag.current = null;
            detach();
        },
    };
    return reorderer;
}

type ListProps = DraggableCardListProps & { variant: "list" | "cards" };

function ReorderList({
    items: initialItems = DEFAULT_ITEMS,
    variant,
    onReorder,
    title,
    subtitle,
    dragHandlePosition = "left",
    enableBadges = true,
    className,
    cardClassName,
}: ListProps) {
    const [itemList, setItemList] = useState<DraggableCardItem[]>(initialItems);
    // Re-seed when the caller hands over a different array. Doing it here
    // rather than in an effect avoids rendering the previous list first.
    const [seededFrom, setSeededFrom] = useState(initialItems);
    if (seededFrom !== initialItems) {
        setSeededFrom(initialItems);
        setItemList(initialItems);
    }
    const [announcement, setAnnouncement] = useState("");
    const root = useRef<HTMLDivElement>(null);
    useBlurReveal(root);

    const handleReorder = (newItems: DraggableCardItem[]) => {
        setItemList(newItems);
        if (onReorder) {
            onReorder(newItems);
        }
    };

    // The keyboard path: the grip moves its item with the arrow keys.
    const handleMove = (id: string | number, dir: -1 | 1) => {
        const next = moveItem(itemList, id, dir);
        if (next === itemList) return;
        handleReorder(next);
        const moved = next.find((i) => i.id === id);
        setAnnouncement(`${moved?.title} moved to position ${next.findIndex((i) => i.id === id) + 1} of ${next.length}`);
    };

    // ── Drag-to-reorder ──────────────────────────────────────────────────
    const [reorder] = useState(createReorderer);
    useEffect(() => () => reorder.destroy(), [reorder]);

    // Where each card's layout box sat before this render commits: the
    // snapshot a layout animation starts from. Taken by <BeforeCommit> just
    // before React mutates the DOM.
    const before = useRef(new Map<string, number>());
    const captureBefore = () => {
        before.current = reorder.snapshot();
    };
    useLayoutEffect(() => {
        reorder.sync(itemList, handleReorder);
        reorder.settle(before.current);
    });

    return (
        <BeforeCommit capture={captureBefore}>
            <div ref={root} data-reveal-root className={cn("mx-auto w-full max-w-xl select-none", className)}>
                <ListHeading title={title} subtitle={subtitle} />
                <ul className={listShell(variant)}>
                    {itemList.map((item) => (
                        <SingleCardItem
                            key={item.id}
                            reorder={reorder}
                            item={item}
                            variant={variant}
                            dragHandlePosition={dragHandlePosition}
                            enableBadges={enableBadges}
                            cardClassName={cardClassName}
                            onMove={handleMove}
                        />
                    ))}
                </ul>
                <p className="sr-only" aria-live="polite">
                    {announcement}
                </p>
            </div>
        </BeforeCommit>
    );
}

/**
 * Runs `capture` on every update, just before React touches the DOM (the
 * commit's before-mutation phase), so the list can record where its cards sat
 * before the new order lands. Renders nothing of its own.
 */
class BeforeCommit extends Component<{
    capture: () => void;
    children: React.ReactNode;
}> {
    getSnapshotBeforeUpdate() {
        this.props.capture();
        return null;
    }

    // Required alongside getSnapshotBeforeUpdate; the work happens in the list's layout effect.
    componentDidUpdate() {}

    render() {
        return this.props.children;
    }
}

export function DraggableCardList({ variant = "list", ...props }: DraggableCardListProps) {
    return <ReorderList {...props} variant={variant} />;
}

export default DraggableCardList;
