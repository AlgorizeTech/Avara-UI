"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  DatePickerBlock,
  type DatePickerBlockProps,
} from "@/components/custom/blocks/DatePickerBlock";

/** Every example is the picker with props; the docs page passes them in. */
export default function DatePickerDemo(props: DatePickerBlockProps) {
  const [date, setDate] = useState<Date | null>(() => (props.inline ? new Date() : null));

  return (
    <div className="w-full">
      {/* The field sits at the top and the space below is left free for the popover. */}
      <div
        className={cn(
          "mx-auto w-full max-w-sm p-4 sm:p-6 md:p-8",
          !props.inline && (props.showTime ? "min-h-[46rem]" : "min-h-[36rem]"),
        )}
      >
        <DatePickerBlock
          {...props}
          value={date}
          onChange={setDate}
          error={props.error && !date ? props.error : undefined}
        />
      </div>
    </div>
  );
}
