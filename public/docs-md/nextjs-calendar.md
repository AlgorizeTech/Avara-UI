---
title: "Shadcn Calendar"
description: "Shadcn Calendar. A calendar dashboard with event management, filtering and month, week and day views, in default, minimal, glass and liquid-glass styles."
url: https://avaraui.com/docs/nextjs/calendar
---

# Shadcn Calendar

Three calendars on one page, installed separately: `Calendar`, a plain date grid for forms; `CalendarDashboard`, an interactive calendar dashboard with Month/Week/Day views, event creation/editing modals, filtering, and `default`, `minimal`, `glass`, and `liquid-glass` surfaces; and `CashCalendar`, a month view that totals the sales and dues logged against each day.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/calendar-picker.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/calendar-picker
```

## Calendar picker

A plain date grid for forms, popovers and cards.

- Pass `mode="single"` with `selected` and `onSelect`; `"range"` and `"multiple"` work too, as in react-day-picker.

```tsx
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
```

## About Shadcn Calendar

**What it is.** `CalendarDashboard` is a self-contained scheduling workspace. It has Month, Week and Day views, a sidebar that filters events by type (Pentest, Kick-Off) and platform (Google Meet, Slack, Discord), an add and edit event form, and a CSV export, in `default`, `minimal`, `glass` and `liquid-glass` variants.

**How it is built.** It is a client component with its own grid and state. Events live in its own state, seeded once from `mockEvents`, and nothing is saved or sent anywhere. The `color` prop themes the active accents, and the root copies the `dark` class from the page.

**When to use it.** Use `CalendarDashboard` for a full event-management view or a scheduling demo.

**Calendar picker.** `Calendar` (the `calendar-picker` item) is the shadcn date grid: a `react-day-picker` calendar in theme tokens, for choosing a day or range in a form, popover or card. It has no events.

**Cash Calendar.** `CashCalendar` shows where money lands across a month. Each day tile lists its sales and its dues, each behind a green or red dot, with the faces of the customers behind them. A day of only sales is soft green, only dues soft red, and a mixed day blends the two in the ratio of the amounts. The busiest day is filled with the accent colour, a rail adds up each week, and a switch narrows everything to sales or dues. A **sale** is money billed and collected; a **due** is a balance still to be collected. It is a separate install (`cash-calendar`) with its own props, so a project that only needs the event dashboard never receives it. It needs only the [Date Picker](https://avaraui.com/docs/nextjs/date-picker) and the shared animated icons, lays itself out from the width of its container (a drawer behind a menu button on a phone) and keeps entries in its own state, seeded once from `defaultEntries`.

**When to use Cash Calendar.** Use it for a sales, invoicing or collections view. To schedule meetings and events, use `CalendarDashboard`. For form date fields, use [Date Picker](https://avaraui.com/docs/nextjs/date-picker) or [Date Range Picker](https://avaraui.com/docs/nextjs/date-range-picker).

## For AI agents

**When to use**

- Full-featured event scheduling dashboards with Month/Week/Day views and built-in event modals (`default`, `minimal`, `glass`, `liquid-glass`)
- `Calendar` (`calendar-picker`): a plain date grid to pick a day or range, no events
- `CashCalendar`: a month view of sales and dues per day, with weekly totals, customer faces, a day detail popover and an add and edit form

**When not to use**

- Single date form inputs — use [Date Picker](https://avaraui.com/docs/nextjs/date-picker)
- Date range booking pickers — use [Date Range Picker](https://avaraui.com/docs/nextjs/date-range-picker)
- Meetings or events with `CashCalendar`, or money with `CalendarDashboard`: pick the one that matches the data

**Agent notes**

- Named export: `import { CalendarDashboard } from "@/components/custom/blocks/Calendar"`; the file also exports `LiquidGlassSvgFilter`, which the `liquid-glass` variant needs rendered once on the page
- `mockEvents` keys use un-padded `"YYYY-M-D"` (e.g. `"2026-4-5"`, not `"2026-04-05"`); each value is an array of `"pentest"` or `"kickoff"`
- Seeded events get fixed titles, times (09:00, 11:00, 14:00, 16:00, 18:00 by array position) and platforms; edit them in the UI, not through props
- `showEvents` (default `true`) and `showNotes` (default `false`) choose the content: both on adds an Events / Notes tab, one on shows that side only, both off is a plain date grid. Seed notes with `mockNotes`, keyed like `mockEvents`: `{ "2026-4-5": [{ title, description, time, type }] }` where `time` is `"HH:MM"` (default `"09:00"`) and `type` is `general` (default), `important`, `urgent`, `idea`, `reminder` or `followup`
- There is no `onChange` or save callback: added, edited and deleted events and notes exist only in component state
- Keep `mockEvents` outside the component or memoised. A new object on every render re-seeds the events and discards what the user added
- `className` is applied to the outer element, so you can cap its width there. Its default look is a white card on a soft shadow, so give it a stone ground such as `bg-[#F5F5F4]` to make the shadow read
- `Calendar` and `CalendarDayButton` live in their own item: `import { Calendar } from "@/components/custom/blocks/CalendarPickerBlock"`, installed with `calendar-picker`. The old import from `blocks/Calendar` still works for one release (a deprecated re-export, so installing `calendar` also installs `calendar-picker`); new code should install `calendar-picker` alone when it only needs the grid
- `CashCalendar` is a second registry item: `import { CashCalendar } from "@/components/custom/blocks/CashCalendar"` (also the default export). Install it with its own `cash-calendar` command; installing `calendar` does not add it
- Cash entries are `{ id, date, type, party, amount, note?, avatar? }`. `date` is a zero-padded local `"YYYY-MM-DD"` (unlike the un-padded `mockEvents` keys), `type` is `"sales" | "due"` and `amount` is a plain number in major units (`1200`, not cents)
- `defaultEntries` only seeds the first render. Added, edited and removed entries live in component state and are reported through `onEntriesChange`. Keep the seed array outside the component or memoised
- `users` is a list of `{ name, avatar? }` the form suggests; customers already in the entries are suggested too. Photos are URLs or data URLs
- Amounts and dates use `Intl` with `currency` (ISO 4217) and `locale`. Pass `today` (a `Date` or `"YYYY-MM-DD"`) when server and client may disagree about the date. The figure on a tile is the sum of sales and dues for that day, not net cash
- `CashCalendar` sizes itself from its container (sidebar beside the grid from about 900px wide, a drawer below) and renders its entry form into `document.body`

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/calendar

**When to use it.** Three calendars: an events dashboard with Month, Week and Day views (in a default card or liquid glass), a plain date grid for forms, and a month of sales and dues.

**When to use something else:**

- [Date Picker](https://avaraui.com/docs/nextjs/date-picker): for choosing a single date in a form field rather than managing events.

**Gotchas:**

- The two dashboard looks are one `calendar` item: install it once and set `variant` from the index. The date grid (`calendar-picker`) and the cash month (`cash-calendar`) are separate items: install only the one the user picks.
- Event seed data is keyed `"YYYY-M-D"` with un-padded month and day.
- `liquid-glass` is meant to sit on a coloured or photographic surface.

### The 4 variants

1. **Default** (`default`): The full dashboard in its own card, with the accent colour on active states, buttons and focus rings.
   - Live: https://avaraui.com/view/calendar/default
   - Best for: a calendar page on a normal background
   - Avoid if: it should sit flush inside another layout
   - Traits: card chrome, default look, named or hex accent colour
   - Install: `npx shadcn@latest add @avara-ui/calendar`
   - Set these props: `{"variant":"default"}`
   - Docs: https://avaraui.com/docs/nextjs/calendar#calendar-dashboard
2. **Liquid glass** (`liquid-glass`): A physical fluid-glass distortion with layered refraction filters and specular bevels.
   - Live: https://avaraui.com/view/calendar/liquid-glass
   - Best for: a showpiece calendar over rich imagery
   - Avoid if: you want a restrained look or a plain background
   - Traits: refraction filters, specular bevels
   - Install: `npx shadcn@latest add @avara-ui/calendar`
   - Set these props: `{"variant":"liquid-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/calendar#liquid-glass
3. **Date grid** (`date-grid`): A plain react-day-picker month in theme tokens, to pick a day or range with no events.
   - Live: https://avaraui.com/view/calendar/date-grid
   - Best for: a date choice inside a form, popover or card
   - Avoid if: you need events, notes or a schedule; you want a field with a popover (use Date Picker)
   - Traits: react-day-picker, single, multiple or range, no events
   - Install: `npx shadcn@latest add @avara-ui/calendar-picker`
   - Docs: https://avaraui.com/docs/nextjs/calendar#calendar-picker
4. **Cash calendar** (`cash`): A month of sales and dues per day, with weekly totals, customer faces and an entry form.
   - Live: https://avaraui.com/view/calendar/cash
   - Best for: a sales, invoicing or collections view
   - Avoid if: you are scheduling meetings or events
   - Traits: currency totals, green and red day tints, add and edit form
   - Install: `npx shadcn@latest add @avara-ui/cash-calendar`
   - Docs: https://avaraui.com/docs/nextjs/calendar#cash-calendar

## Props Reference

### CalendarDashboard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mockEvents` | `Record<string, string[]>` | `{}` | A dictionary mapping string dates (`"YYYY-M-D"`) to an array of event types (`"pentest"` or `"kickoff"` ). |
| `mockNotes` | `Record<string, {"{ title: string; description?: string }"}[]>` | `{}` | Initial notes, on the same `"YYYY-M-D"` keys as `mockEvents`. A date can hold any number of notes. Each has a `title`, an optional `description`, an optional `time` (`"HH:MM"`, default `"09:00"`) and an optional `type`: `"general"` (default), `"important"`, `"urgent"`, `"idea"`, `"reminder"` or `"followup"`. |
| `showEvents` | `boolean` | `true` | Shows events, with the filters, the add form and the export. |
| `showNotes` | `boolean` | `false` | Shows notes. With `showEvents` also on, an Events / Notes tab appears before Day / Week / Month. With both off, the calendar is a plain date grid. |
| `variant` | `"default" \| "minimal" \| "glass" \| "liquid-glass"` | `"default"` | Applies overarching structural layouts, including borders, padding, and grid-gaps. |
| `className` | `string` | `undefined` | Extra classes for the outer element. |
| `color` | `"default" \| string` | `"default"` | Accent for the Add button, active states and focus rings. The default is the theme primary; pass any CSS colour to change it. |

### Calendar (calendar-picker)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `mode`, `selected`, `onSelect` | `react-day-picker props` | none | Every react-day-picker prop is passed through: `"single"`, `"multiple"` or `"range"` selection, `disabled`, `numberOfMonths`. |
| `captionLayout` | `"label" \| "dropdown"` | `"label"` | A plain month title, or month and year dropdowns. |
| `buttonVariant` | `Button variant` | `"ghost"` | Style of the previous and next buttons. |
| `showOutsideDays` | `boolean` | `true` | Shows the days of the neighbouring months. |

### CashCalendar

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultEntries` | `CashEntry[]` | `[]` | The entries to start with. |
| `users` | `CashUser[]` | `[]` | Customers the entry form suggests, besides those already in the entries. |
| `onEntriesChange` | `(entries: CashEntry[]) => void` | `undefined` | Called with the full list after an entry is added, edited or removed. |
| `currency` | `string` | `"USD"` | ISO 4217 code used for every amount. |
| `locale` | `string` | `"en-US"` | BCP 47 locale for dates and amounts. |
| `weekStartsOn` | `0 \| 1` | `1` | First column of the grid: Monday (1) or Sunday (0). |
| `today` | `Date \| string` | the current day | Treats this day as today. Pass it for stable server and test output. |
| `color` | `string` | `"default"` | Fill of the Add entry button and the form's buttons. The default is the theme primary; pass any CSS colour to change it. |
| `title` | `string` | `"Cash calendar"` | The accessible name of the calendar. It is not shown. |
| `className` | `string` | `undefined` | Extra classes for the outer element. |

## Works with other components

- Pair `variant="glass"` or `"liquid-glass"` with [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel) surfaces.
- Use [Booking Card](https://avaraui.com/docs/nextjs/booking-card) for compact day-and-time appointment slots.
- Use [Date Picker](https://avaraui.com/docs/nextjs/date-picker) when a form only needs one date, not a whole schedule. It is also what `CashCalendar`'s entry form uses for the day.
- Use [Chart](https://avaraui.com/docs/nextjs/chart) beside `CashCalendar` for a trend over several months.

## What date key format does CalendarDashboard mockEvents expect?

`mockEvents` uses un-padded `"YYYY-M-D"` keys, such as `"2026-3-9"` rather than `"2026-03-09"`. Each key maps to an array of `"pentest"` or `"kickoff"`. The component pads the month and day itself when it builds events, so a padded key also works, but the un-padded form is the documented one.

## How do I add notes to the calendar?

Pass `showNotes`. On its own with `showEvents={false}` the calendar shows only notes. With both on, an Events / Notes tab appears before the Day, Week and Month tabs. A note has a title, a description, a date, a time and a type (general, important, urgent, idea, reminder or follow-up). The Month view shows a chip per note, tinted by type, and a click opens the day's full list to edit or delete. Week and Day list each date's notes as cards, and the sidebar filters them by type. Export downloads a `calendar_notes.csv` with the columns ID, Title, Description, Date, Time and Type. Like events, notes live in state, seeded from `mockNotes`, and are not saved anywhere.

## Where do events added in CalendarDashboard get saved?

Nowhere. Events live in React state, seeded from `mockEvents`, and the component has no `onChange` or persistence callback. A refresh returns to the seed. To store them, edit the file to call your API in `handleSaveEvent` and `deleteEvent`, and pass the loaded events back as `mockEvents`.

## How do I switch between month, week and day views in the calendar?

The header has Day, Week and Month buttons, and the calendar opens on Month. The view is internal state with no prop, so you cannot start on Week or Day without editing the file. The previous and next buttons move by one month, week or day to match the current view, and Today jumps back to the current date. Week and Day open scrolled to 8 AM. A day or hour with more than two events shows two and folds the rest into a View +N more button that lists them all.

## Can I export events from CalendarDashboard?

Yes. The Export button downloads a `calendar_events.csv` with the columns ID, Title, Date, Time, Type and Platform, generated in the browser. It writes every event, including ones hidden by the sidebar type and platform filters.

## Why does the liquid-glass variant need LiquidGlassSvgFilter?

The `liquid-glass` layers use `filter: url(#glass-blur)`, an SVG displacement filter that `LiquidGlassSvgFilter` defines. Render `<LiquidGlassSvgFilter />` once next to `<CalendarDashboard variant="liquid-glass" />`, as the example does, and place the pair over an image or pattern so the distortion shows.

## What do sales and due mean in CashCalendar?

A `sales` entry is an amount billed to a customer and collected. A `due` is a balance still to be collected. The component adds them up by type and by day. It does not match a due against the sale it belongs to.

## Where do entries added in CashCalendar get saved?

Nowhere on their own. Entries live in React state, seeded from `defaultEntries`. Save them from `onEntriesChange`, which receives the full list after every add, edit or remove, and pass the loaded list back as `defaultEntries` on the next visit.

## Can customers have photos in CashCalendar?

Yes. Give a `CashUser` or a `CashEntry` an `avatar` URL and the customer shows that photo on the tiles, in the day popover and in the form. Without one they show as coloured initials. In the form a new customer starts with a drawn face, which can be swapped for the female face or an uploaded photo.

## Why does CashCalendar show a different day on the server and the client?

By default it reads the current day from the clock when it renders, and a server in another time zone can land on a different day. Pass `today` with the date you want, for example `today="2026-12-01"`, and both sides agree.

## Where did the Cash Calendar page go?

It moved onto this page. The old Cash Calendar address redirects here, and `cash-calendar` is still its own install command, separate from `calendar`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/calendar
