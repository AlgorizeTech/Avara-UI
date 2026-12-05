"use client";

import { useState } from "react";
import {
  DatePickerBlock,
  type DatePickerBlockProps,
} from "@/components/custom/blocks/DatePickerBlock";

/** Every example is the picker with props; the docs page passes them in. */
export default function DatePickerDemo(props: DatePickerBlockProps) {
  const [date, setDate] = useState<Date | null>(() => (props.inline ? new Date() : null));

  return (
    <div className="w-full">
      {/* The field sits at the top; the preview card is tall enough for the open calendar. */}
      <div className="mx-auto w-full max-w-xs">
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
