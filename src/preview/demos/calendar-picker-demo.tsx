"use client";

import { useState } from "react";
import { Calendar } from "@/components/custom/blocks/CalendarPickerBlock";

export default function CalendarPickerDemo() {
  const [date, setDate] = useState<Date | undefined>(() => new Date());

  return (
    <div className="flex w-full justify-center">
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-xl border"
      />
    </div>
  );
}
