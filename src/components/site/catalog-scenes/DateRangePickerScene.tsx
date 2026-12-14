"use client";

import { useState } from "react";

import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";

/**
 * The Date Range Picker catalog card's scene: the inline picker with a stay that
 * starts late this month and ends early next, so the band crosses both months.
 */
export default function DateRangePickerScene() {
  const [range, setRange] = useState<DateRange>(() => {
    const now = new Date();
    return {
      from: new Date(now.getFullYear(), now.getMonth(), 20),
      to: new Date(now.getFullYear(), now.getMonth() + 1, 8),
    };
  });

  return (
    <div className="h-fit w-fit">
      <DateRangePicker inline value={range} onChange={setRange} />
    </div>
  );
}
