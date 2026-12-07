---
title: "Shadcn Date Range Picker"
description: "A soft, animated start-to-end picker: two months side by side, a band that fills between the ends, and optional quick ranges. Free shadcn/ui component."
url: https://avaraui.com/docs/nextjs/date-range-picker
---

# Shadcn Date Range Picker

A soft, animated start-to-end picker: two months side by side, a band that fills between the ends, and optional quick ranges.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/date-range-picker.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/date-range-picker
```

## Inline

Two months on the page. The band fills between the ends and the two end pills glide as you pick.

- Set `inline` to draw the calendar on the page instead of in a popover.

```tsx
"use client";

import { useState } from "react";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";

export default function StayCalendar() {
  const [range, setRange] = useState<DateRange>(() => {
    const from = new Date();
    from.setDate(from.getDate() + 2);
    const to = new Date(from);
    to.setDate(to.getDate() + 6);
    return { from, to };
  });

  return (
    <DateRangePicker
      value={range}
      onChange={setRange}
      inline
      label="Choose your dates"
    />
  );
}
```

## Date range picker

A pill field; the calendar grows out of it. The second click closes it.

- Control it with `value` and `onChange`, a `{ from, to }` pair of `Date | null`. Leave `value` out and it keeps its own state.

```tsx
"use client";

import { useState } from "react";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";

export default function StayDates() {
  const [range, setRange] = useState<DateRange>({ from: null, to: null });

  return (
    <DateRangePicker
      value={range}
      onChange={setRange}
      label="Stay dates"
      helperText="Pick a check-in day, then a check-out day."
    />
  );
}
```

## Presets

Quick ranges beside the calendar, above it on a phone. One pill glides to the one that matches.

- Set `presets` to `true` for Today to Last month, or pass your own `{ label, range }` list.

```tsx
"use client";

import { useState } from "react";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";

export default function ReportPeriod() {
  const [range, setRange] = useState<DateRange>({ from: null, to: null });

  return (
    <DateRangePicker
      value={range}
      onChange={setRange}
      presets
      label="Report period"
      helperText="Choose a quick range, or pick your own days."
    />
  );
}
```

## Prices

A small rate under every day, for stays and fares.

- Pass `getPrice` a function from a `Date` to a string, a number or `null`.

```tsx
"use client";

import { useState } from "react";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";

export default function PricedStay() {
  const [range, setRange] = useState<DateRange>(() => {
    const from = new Date();
    from.setDate(from.getDate() + 2);
    const to = new Date(from);
    to.setDate(to.getDate() + 6);
    return { from, to };
  });

  return (
    <DateRangePicker
      value={range}
      onChange={setRange}
      inline
      disablePast
      getPrice={(date) => (date.getDay() === 0 || date.getDay() === 6 ? "$120" : "$100")}
      label="Choose your stay"
    />
  );
}
```

## One month

- Set `months` to `1` for a narrow column. Screens under 768 px always show one month.

```tsx
"use client";

import { useState } from "react";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";

export default function Vacation() {
  const [range, setRange] = useState<DateRange>({ from: null, to: null });

  return (
    <DateRangePicker
      value={range}
      onChange={setRange}
      months={1}
      disablePast
      label="Time off"
    />
  );
}
```

## About Shadcn Date Range Picker

**What it is.** `DateRangePicker` selects a start and an end day. The field is a soft pill; the calendar blurs in below it with two months, a Start and End tabs that fill in place, and a band that fills between the two ends.

**How it is built.** Native `Date` and `Intl.DateTimeFormat`, so no date library. The two end pills and the preset highlight glide to their targets, a fainter pill follows the pointer, and a lighter band previews the range under the cursor. Colours come from theme tokens, and motion switches off under `prefers-reduced-motion`.

**When to use it.** Use it for stays, reports, time off and any filter that needs a start and an end. Two months show from 768 px up; below that it shows one with smaller type. For a single day, use [Date Picker](https://avaraui.com/docs/nextjs/date-picker).

## For AI agents

**When to use**

- A start and end date in a form, filter or booking flow (`value: { from, to }`, `onChange`)
- A range with quick presets (`presets`) or a price under each day (`getPrice`)

**When not to use**

- A single date or date and time: use [Date Picker](https://avaraui.com/docs/nextjs/date-picker)
- A day-and-time appointment slot: use [Booking Card](https://avaraui.com/docs/nextjs/booking-card)

**Agent notes**

- Named exports: `DateRangePicker`, `type DateRange`, `type DateRangePreset` from `@/components/custom/date-range-picker`
- Controlled with `value` and `onChange`, or uncontrolled when `value` is omitted. `onChange` fires on every click, so the first click of a range arrives with `to: null`; `onComplete` fires once both ends are set.
- It has one look and no `variant` or `color` prop; the old `variant`, `color`, `showTime` and `defaultFrom` props are gone. Ask the user whether they want a popover field (default) or `inline`, and whether to add `presets` or `getPrice`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `{ from: Date \| null; to: Date \| null }` | `undefined` | The selected range. Omit it and the picker keeps its own state. |
| `onChange` | `(range: DateRange) => void` | `undefined` | Fires on every click and on Clear. |
| `onComplete` | `(range: { from: Date; to: Date }) => void` | `undefined` | Fires once both ends are chosen, or a preset is applied. |
| `months` | `1 \| 2` | `2` | Months side by side from 768 px up. Narrower screens show one. |
| `presets` | `boolean \| DateRangePreset[]` | `false` | Quick ranges beside the calendar. `true` gives Today, Yesterday, Last 7 days, Last 30 days, This month and Last month. |
| `getPrice` | `(date: Date) => string \| number \| null` | `undefined` | A small price or note under each day. |
| `placeholder` | `string` | `"Select dates"` | Field text while nothing is selected. |
| `label` | `string` | `undefined` | Label above the field. |
| `helperText` | `string` | `undefined` | Hint below the field. |
| `disabled` | `boolean` | `false` | Fades the field and blocks interaction. |
| `disablePast` | `boolean` | `false` | Greys out every day before today. |
| `minDate` | `Date` | `undefined` | Earliest selectable day. With `disablePast`, the later one wins. |
| `maxDate` | `Date` | `undefined` | Latest selectable day. |
| `weekStartsOn` | `0 \| 1` | `1` | First day of the week: `1` Monday, `0` Sunday. |
| `locale` | `string` | `"en-US"` | Locale for month, weekday and date names. |
| `inline` | `boolean` | `false` | Draws the calendar on the page instead of in a popover. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Fires when the popover opens or closes. |
| `className` | `string` | `undefined` | Extra classes on the outer wrapper. |

## Works with other components

- Pair `DateRangePicker` with [Table](https://avaraui.com/docs/nextjs/table) in its `actions` to filter rows by period.
- Use [Date Picker](https://avaraui.com/docs/nextjs/date-picker) when the user picks only one day.
- Reach for [Booking Card](https://avaraui.com/docs/nextjs/booking-card) when the choice is a day and a time slot, not a span.

## How do I show a price under each day in `DateRangePicker`?

Pass `getPrice={(date) => ...}`, returning a string, a number or `null` for that day. Days that are disabled show no price.

## How do I read the selected range?

Pass `value` and `onChange`. `onChange` receives `{ from, to }`, each a `Date` or `null`, and fires on every click, so the first click of a range gives `to: null`. Use `onComplete` to act once both ends exist.

## How do I block past dates or limit the range to a window?

Set `disablePast`, or `minDate` and `maxDate` (both inclusive). Disabled days are struck through and cannot be picked. When `disablePast` and `minDate` are both set, the later bound wins. Presets that fall outside the window are disabled too.

## Is `DateRangePicker` accessible to keyboard users?

The field is a `button` with `aria-expanded`. In the grid, arrow keys move by day and week, Home and End jump to the week's edges, Page Up and Page Down change month (with Shift, year), and Enter picks. The Start and End tabs are a `radiogroup`, Escape closes and returns focus to the field, and each day has a full-date `aria-label`.

## Does it need a date library and work in Vite?

No library: it uses the native `Date` and `Intl.DateTimeFormat`, so `locale` changes every name. It imports nothing from `next/*`, so it installs the same way in Next.js and Vite.

---

Live previews and every example: https://avaraui.com/docs/nextjs/date-range-picker
