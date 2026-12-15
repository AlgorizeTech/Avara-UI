"use client";

import { useState } from "react";

import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock";

/** The Date Picker catalog card's scene: the inline calendar alone, no label, no spare space below. */
export default function DatePickerScene() {
  const [date, setDate] = useState<Date | null>(() => new Date());

  return (
    <div className="h-fit w-fit">
      <DatePickerBlock inline value={date} onChange={setDate} />
    </div>
  );
}
