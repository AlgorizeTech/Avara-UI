"use client";

import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import gsap from "gsap";
// gsap/dist: the plain "gsap/Flip" path clashes with types/flip.d.ts on case-insensitive file systems.
import { Flip } from "gsap/dist/Flip";
import { prefersReducedMotion, useBlurReveal } from "@/lib/animate";
import { springEase } from "@/components/custom/blocks/motion-curves";
import { Board } from "@/components/custom/kanban-board/board";
import {
    DEFAULT_COLUMNS,
    DEFAULT_ITEMS,
    type KanbanBoardProps,
    type KanbanCardItem,
} from "@/components/custom/kanban-board/parts";

export type { KanbanBoardProps, KanbanCardItem };
export type { KanbanColumn } from "@/components/custom/kanban-board/parts";

if (typeof window !== "undefined") {
    gsap.registerPlugin(Flip);
}

/** The glide of cards moving out of the way. */
const LAYOUT = springEase({ stiffness: 350, damping: 25 });
/** The spring that pulls a released card home. */
const RETURN_SPRING = { stiffness: 200, damping: 40 };

/** Columns of cards: a card dropped on another column moves there. */
export function KanbanBoard({
    items: initialItems = DEFAULT_ITEMS,
    columns = DEFAULT_COLUMNS,
    onReorder,
    title,
    subtitle,
    enableBadges = true,
    className,
    cardClassName,
}: KanbanBoardProps) {
    const [itemList, setItemList] = useState<KanbanCardItem[]>(initialItems);
    // Re-seed when the caller hands over a different array, without rendering the old one first.
    const [seededFrom, setSeededFrom] = useState(initialItems);
    if (seededFrom !== initialItems) {
        setSeededFrom(initialItems);
        setItemList(initialItems);
    }
    const root = useRef<HTMLDivElement>(null);
    useBlurReveal(root);

    // Every card that moves glides from its old spot to its new one (Flip pairs
    // the rebuilt card of a new column with its old self by `data-flip-id`).
    const commit = (next: KanbanCardItem[], el: HTMLElement | null) => {
        const cards = () => (el ? Array.from(el.querySelectorAll<HTMLElement>("[data-card-id]")) : []);
        const state = Flip.getState(cards());
        flushSync(() => setItemList(next));
        onReorder?.(next);
        if (prefersReducedMotion()) return;
        Flip.from(state, { targets: cards(), duration: LAYOUT.duration, ease: LAYOUT.ease, scale: false });
    };

    // A dropped card flies from the held copy to its slot and sets down.
    const settle = (el: HTMLElement, from: { x: number; y: number }) => {
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: "transform" });
        if (prefersReducedMotion()) return;
        const slot = el.getBoundingClientRect();
        const { duration, ease } = springEase(RETURN_SPRING);
        gsap.fromTo(
            el,
            { x: from.x - slot.left, y: from.y - slot.top, scale: 1.03, rotate: 2 },
            { x: 0, y: 0, scale: 1, rotate: 0, duration, ease, clearProps: "transform", overwrite: true },
        );
    };

    return (
        <Board
            rootRef={root}
            items={itemList}
            columns={columns}
            enableBadges={enableBadges}
            title={title}
            subtitle={subtitle}
            className={className}
            cardClassName={cardClassName}
            commit={commit}
            settle={settle}
        />
    );
}

export default KanbanBoard;
