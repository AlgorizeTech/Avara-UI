import React from "react";
import DraggableCardList, { DraggableCardListProps } from "@/components/custom/motion/draggable-card-list";

export default function DraggableCardListMotionDemo(props: DraggableCardListProps) {
    return (
        <div className="w-full">
            <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
                <DraggableCardList {...props} />
            </div>
        </div>
    );
}
