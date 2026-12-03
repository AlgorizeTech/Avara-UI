import React from "react";
import KanbanBoard, { KanbanBoardProps } from "@/components/custom/motion/kanban-board";

export default function KanbanBoardMotionDemo(props: KanbanBoardProps) {
    return (
        <div className="w-full">
            <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
                <KanbanBoard {...props} />
            </div>
        </div>
    );
}
