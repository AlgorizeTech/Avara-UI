---
title: "Shadcn Date Picker"
description: "A dependency-free, animated date picker with a month and year jump, disabled past dates and a date-and-time mode. Free shadcn/ui Date Picker component."
url: https://avaraui.com/docs/nextjs/date-picker
---

# Shadcn Date Picker

A soft, animated date field: pick a day from a popover calendar with a month and year jump and an optional time row.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/date-picker.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/date-picker
```

## Inline

The calendar drawn on the page, with a month and year jump that scrolls.

- Set `inline` to draw the calendar on the page instead of in a popover.

```tsx
"use client";

import { useState } from "react";
import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock";

export default function InlineCalendar() {
  const [date, setDate] = useState<Date | null>(() => new Date());

  return (
    <DatePickerBlock
      value={date}
      onChange={setDate}
      inline
      label="Pick a day"
    />
  );
}
```

## Date picker

A pill field at the top; the calendar opens below it, or on the side with most room.

- Control it with `value` and `onChange`, a plain `Date | null`. Leave `value` out and it keeps its own state.

```tsx
"use client";

import { useState } from "react";
import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock";

export default function LaunchDate() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePickerBlock
      value={date}
      onChange={setDate}
      label="Launch date"
      helperText="Choose the day your next release goes live."
    />
  );
}
```

## Date and time

- Set `showTime` to add hour, minute and AM / PM controls. The popover stays open until Done.

```tsx
"use client";

import { useState } from "react";
import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock";

export default function LaunchDateTime() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePickerBlock
      value={date}
      onChange={setDate}
      showTime
      disablePast
      label="Launch date and time"
      helperText="Pick a day, set the time, then press Done."
    />
  );
}
```

## Future dates only

- Use `disablePast` to grey out earlier days. `minDate` and `maxDate` set any window.

```tsx
"use client";

import { useState } from "react";
import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock";

export default function FutureOnly() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePickerBlock
      value={date}
      onChange={setDate}
      disablePast
      label="Delivery date"
      helperText="Today and later only."
    />
  );
}
```

## Error

- Pass `error` to ring the field in red and replace the helper text.

```tsx
"use client";

import { useState } from "react";
import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock";

export default function RequiredDate() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePickerBlock
      value={date}
      onChange={setDate}
      label="Launch date"
      error={!date ? "Please choose a launch date." : undefined}
    />
  );
}
```

## Sunday start

- `weekStartsOn` set to `0` starts the week on Sunday.

```tsx
"use client";

import { useState } from "react";
import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock";

export default function SundayStart() {
  const [date, setDate] = useState<Date | null>(null);

  return (
    <DatePickerBlock
      value={date}
      onChange={setDate}
      weekStartsOn={0}
      label="Birthday"
      placeholder="Select your birthday"
    />
  );
}
```

## About Shadcn Date Picker

**What it is.** `DatePickerBlock` selects one date, or a date and time. The field is a soft pill; the calendar blurs in beside it with a month and year jump and a sliding highlight on the chosen day.

**How it is built.** Native `Date` and `Intl.DateTimeFormat`, so no date library. The popover opens below, above or beside the field, wherever there is room, and every part has a keyboard path. Motion switches off under `prefers-reduced-motion`.

**When to use it.** Use it for a single date or date and time. For a start and end, use [Date Range Picker](https://avaraui.com/docs/nextjs/date-range-picker).

## For AI agents

**When to use**

- A single date or date-and-time form field (`value: Date | null`, `onChange`)
- An always-visible month calendar for choosing one day (`inline`)

**When not to use**

- A start and end date or priced booking calendar: use [Date Range Picker](https://avaraui.com/docs/nextjs/date-range-picker)
- A full event schedule: use [Calendar](https://avaraui.com/docs/nextjs/calendar)

**Agent notes**

- Named export: `import { DatePickerBlock } from "@/components/custom/blocks/DatePickerBlock"`
- Controlled with `value` and `onChange`, or uncontrolled when `value` is omitted
- The old `variant`, `color` and `inputSize` props are gone; colours follow the theme tokens

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date \| null` | `undefined` | The selected date. Omit it and the picker keeps its own state. |
| `onChange` | `(date: Date) => void` | `undefined` | Fires when a day or the time changes. |
| `placeholder` | `string` | `"Pick a date"` | Field text while nothing is selected. |
| `label` | `string` | `undefined` | Label above the field. |
| `helperText` | `string` | `undefined` | Hint below the field. |
| `error` | `string` | `undefined` | Rings the field in red and replaces the helper text. |
| `disabled` | `boolean` | `false` | Fades the field and blocks interaction. |
| `disablePast` | `boolean` | `false` | Greys out every day before today. |
| `minDate` | `Date` | `undefined` | Earliest selectable day. With `disablePast`, the later one wins. |
| `maxDate` | `Date` | `undefined` | Latest selectable day. |
| `weekStartsOn` | `0 \| 1` | `1` | First day of the week: `1` Monday, `0` Sunday. |
| `showTime` | `boolean` | `false` | Adds hour, minute and AM / PM controls and a Done button. |
| `timeFormat` | `"12h" \| "24h"` | `"12h"` | 12-hour clock with AM / PM, or 24-hour. |
| `minuteStep` | `number` | `5` | Minute granularity of the stepper. |
| `inline` | `boolean` | `false` | Draws the calendar on the page instead of in a popover. |
| `locale` | `string` | `"en-US"` | Locale for month, weekday and date names. |
| `className` | `string` | `undefined` | Extra classes on the outer wrapper. |

## Works with other components

- Pair `DatePickerBlock` with [Input](https://avaraui.com/docs/nextjs/input), [Select](https://avaraui.com/docs/nextjs/select), and [Form](https://avaraui.com/docs/nextjs/form).
- Use [Date Range Picker](https://avaraui.com/docs/nextjs/date-range-picker) when users need both a start and end date.

## How do I enable time selection alongside the calendar?

Pass `showTime`. Hour and minute steppers and an AM / PM switch appear under the month, and the popover stays open until **Done**. The `Date` in `value` carries the time; `timeFormat="24h"` and `minuteStep` adjust the clock.

## How do I block past dates or limit `DatePickerBlock` to a date window?

Use `disablePast` to grey out every day before today, or `minDate` and `maxDate` for an inclusive window. With both `disablePast` and `minDate`, the later bound wins. Disabled days stay focusable but cannot be selected.

## Can `DatePickerBlock` start the week on Sunday?

Yes. Pass `weekStartsOn={0}`; the default is `1`, Monday. It applies to the popover and to `inline`.

## Does `DatePickerBlock` need date-fns or another date library?

No. It uses the native `Date` and `Intl.DateTimeFormat`, formatted in `locale` (`en-US` by default). It has no `next/*` imports, so it installs the same way in Next.js and Vite. `onChange` hands you a plain `Date`.

## How do I change the colour of the date picker?

It follows your theme tokens: the selected day and **Done** use `primary`, the field and tray use `card` and the soft well grey. Change them in your theme, or pick a preset on the Themes page.

## Is `DatePickerBlock` accessible to keyboard and screen-reader users?

The field is a native `button` with `aria-expanded`. In the calendar, arrow keys move by day and week, Home and End jump to the week's edges, and Page Up and Page Down change month (with Shift, year). Escape closes and returns focus to the field. Each day has a full-date `aria-label`. Motion becomes instant under `prefers-reduced-motion`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/date-picker
