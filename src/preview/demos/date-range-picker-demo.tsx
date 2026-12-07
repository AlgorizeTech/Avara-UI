"use client";

import { useState } from "react";
import {
  DateRangePicker,
  type DateRange,
  type DateRangePickerProps,
} from "@/components/custom/date-range-picker";

/**
 * Every example is the picker with props; the docs page passes them in. `prices`
 * stands in for the `getPrice` function, which cannot travel in a props query.
 */
export default function DateRangePickerDemo({
  prices,
  ...props
}: DateRangePickerProps & { prices?: boolean }) {
  const [range, setRange] = useState<DateRange>(() => {
    if (!props.inline) return { from: null, to: null };
    const from = new Date();
    from.setDate(from.getDate() + 2);
    const to = new Date(from);
    to.setDate(to.getDate() + 6);
    return { from, to };
  });

  return (
    <div className="w-full">
      <div className={`mx-auto w-full p-4 sm:p-6 md:p-8 ${props.inline ? "max-w-3xl" : "max-w-xl"}`}>
        <DateRangePicker
          {...props}
          value={range}
          onChange={setRange}
          getPrice={prices ? (date) => (date.getDay() === 0 || date.getDay() === 6 ? "$120" : "$100") : undefined}
          error={props.error && !range.to ? props.error : undefined}
        />
      </div>
    </div>
  );
}
