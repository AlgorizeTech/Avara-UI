"use client";

import { useId, useRef, useState } from "react";
import { LayoutGroup, animate, motion } from "motion/react";
import { prefersReducedMotion, useBlurReveal } from "@/lib/animate";
import { Board } from "@/components/custom/kanban-board/board";
import {
    DEFAULT_COLUMNS,
    DEFAULT_ITEMS,
    type KanbanBoardProps,
    type KanbanCardItem,
} from "@/components/custom/kanban-board/parts";

export type { KanbanBoardProps, KanbanCardItem };
export type { KanbanColumn } from "@/components/custom/kanban-board/parts";

const CARD_SPRING = { type: "spring", stiffness: 350, damping: 25 } as const;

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
    const group = useId();

    const commit = (next: KanbanCardItem[]) => {
        setItemList(next);
        onReorder?.(next);
    };

    // A dropped card flies from the held copy to its slot and sets down. The
    // individual transform properties leave Motion's own layout transform alone.
    const settle = (el: HTMLElement, from: { x: number; y: number }) => {
        if (prefersReducedMotion()) return;
        const slot = el.getBoundingClientRect();
        animate(
            el,
            {
                translate: [`${from.x - slot.left}px ${from.y - slot.top}px`, "0px 0px"],
                scale: [1.03, 1],
                rotate: ["2deg", "0deg"],
            },
            { type: "spring", stiffness: 200, damping: 40 },
        );
    };

    // Cards glide to their new place, even into another column (`layoutId`
    // pairs the rebuilt card with its old self).
    return (
        <LayoutGroup id={group}>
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
                CardTag={motion.li}
                cardProps={(item) => ({ layout: true, layoutId: String(item.id), transition: CARD_SPRING })}
            />
        </LayoutGroup>
    );
}

export default KanbanBoard;
