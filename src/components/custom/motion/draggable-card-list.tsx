"use client";

import { useRef, useState } from "react";
import { Reorder, useDragControls } from "motion/react";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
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

interface SingleCardItemProps {
    item: DraggableCardItem;
    variant: "list" | "cards";
    dragHandlePosition: "right" | "left";
    enableBadges: boolean;
    cardClassName?: string;
    onMove: (id: string | number, dir: -1 | 1) => void;
}

function SingleCardItem({
    item,
    variant,
    dragHandlePosition,
    enableBadges,
    cardClassName,
    onMove,
}: SingleCardItemProps) {
    const controls = useDragControls();
    const [lifted, setLifted] = useState(false);

    return (
        <Reorder.Item
            as="li"
            value={item}
            id={String(item.id)}
            dragListener={false}
            dragControls={controls}
            onDragStart={() => setLifted(true)}
            onDragEnd={() => setLifted(false)}
            // Driven by `lifted`, not whileDrag: whileDrag's release is dropped when the card
            // ends in a new slot, leaving it enlarged.
            initial={false}
            animate={{ scale: lifted ? 1.02 : 1 }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            data-lifted={lifted || undefined}
            // A mouse or pen drags from anywhere on the card. A finger drags by the grip only,
            // so the page still scrolls under it.
            onPointerDown={(e) => {
                if (e.pointerType !== "touch") controls.start(e);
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
                        onPointerDown={(e) => controls.start(e)}
                    />
                }
            />
        </Reorder.Item>
    );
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
    // Re-seed when the caller hands over a different array, without rendering the old list first.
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
        onReorder?.(newItems);
    };

    // The keyboard path: the grip moves its item with the arrow keys.
    const handleMove = (id: string | number, dir: -1 | 1) => {
        const next = moveItem(itemList, id, dir);
        if (next === itemList) return;
        handleReorder(next);
        const moved = next.find((i) => i.id === id);
        setAnnouncement(`${moved?.title} moved to position ${next.findIndex((i) => i.id === id) + 1} of ${next.length}`);
    };

    return (
        <div ref={root} data-reveal-root className={cn("mx-auto w-full max-w-xl select-none", className)}>
            <ListHeading title={title} subtitle={subtitle} />
            <Reorder.Group as="ul" axis="y" values={itemList} onReorder={handleReorder} className={listShell(variant)}>
                {itemList.map((item) => (
                    <SingleCardItem
                        key={item.id}
                        item={item}
                        variant={variant}
                        dragHandlePosition={dragHandlePosition}
                        enableBadges={enableBadges}
                        cardClassName={cardClassName}
                        onMove={handleMove}
                    />
                ))}
            </Reorder.Group>
            <p className="sr-only" aria-live="polite">
                {announcement}
            </p>
        </div>
    );
}

export function DraggableCardList({ variant = "list", ...props }: DraggableCardListProps) {
    return <ReorderList {...props} variant={variant} />;
}

export default DraggableCardList;
