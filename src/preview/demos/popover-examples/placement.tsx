"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";

const SIDES = ["top", "right", "bottom", "left"] as const;

export default function PlacementPopover() {
  return (
    <div className="mx-auto flex min-h-[440px] w-full max-w-xl flex-wrap content-center items-center justify-center gap-3 p-4 sm:p-6">
      {SIDES.map((side) => (
        <Popover key={side}>
          <PopoverTrigger className="rounded-full">
            <span className="flex h-10 items-center rounded-full bg-card px-5 text-sm font-medium capitalize text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50">
              {side}
            </span>
          </PopoverTrigger>
          <PopoverContent side={side} sideOffset={12} className="w-56">
            <PopoverHeader
              title={`Opens ${side}`}
              description="Flips if there is no room."
            />
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
