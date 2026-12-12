---
title: "Shadcn Cash Calendar"
description: "A month calendar for sales teams. Free shadcn/ui Cash Calendar component for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/cash-calendar
---

# Shadcn Cash Calendar

A month calendar for sales teams. Every day totals the **sales** and **dues** logged against it, a rail adds up each week, and a click on a day opens who is behind the number.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/cash-calendar.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/cash-calendar
```

## Cash calendar

Click a day to see its entries, or the plus to add one. Click an entry to edit it.

- Seed `defaultEntries` with one entry per payment: a `"YYYY-MM-DD"` date, a type of `"sales"` or `"due"`, a customer and an amount.
- `users` lists the customers the form suggests as you type, each with an optional photo.
- `onEntriesChange` receives the full list after every add, edit or remove, so you can save it.

```tsx
import { CashCalendar, type CashEntry, type CashEntryType, type CashUser } from "@/components/custom/blocks/CashCalendar";

const FACE = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/";

// Customers the entry form can suggest. avatar is optional: without one the customer shows as initials.
const users: CashUser[] = [
  { name: "Cobalt Freight", avatar: FACE + "v1790145142/pexels-photo-2043590-1790145143488.jpg" },
  { name: "Kestrel Foods", avatar: FACE + "v1790145139/pexels-photo-1036623-1790145143487.jpg" },
  { name: "Halcyon Studio", avatar: FACE + "v1790145139/pexels-photo-3775534-1790145143488.jpg" },
  { name: "Marlow & Sons", avatar: FACE + "v1790082180/pexels-photo-1520760-1790082180553.jpg" },
  { name: "Brightwater Co", avatar: FACE + "v1790145141/pexels-photo-6311475-1790145143489.jpg" },
  { name: "Juniper Dental", avatar: FACE + "v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  { name: "Northwind Retail" },
  { name: "Ardent Labs" },
  { name: "Harbor & Pine" },
  { name: "Orchid Interiors" },
  { name: "Linden Works" },
  { name: "Quartz Logistics" },
];

const avatarOf = (name: string) => users.find((u) => u.name === name)?.avatar;

const now = new Date();
const year = now.getFullYear();
const month = now.getMonth();
const pad = (n: number) => String(n).padStart(2, "0");

// [day of the month, type, customer, amount, note?]
const seed: [number, CashEntryType, string, number, string?][] = [
  [1, "sales", "Halcyon Studio", 4200, "Invoice paid"],
  [2, "sales", "Kestrel Foods", 6000, "Repeat order"],
  [3, "sales", "Northwind Retail", 3100],
  [5, "due", "Cobalt Freight", 5800, "Net 30"],
  [6, "sales", "Ardent Labs", 2400],
  [8, "sales", "Harbor & Pine", 11200, "Spring order"],
  [8, "due", "Juniper Dental", 3600, "Net 15"],
  [9, "due", "Juniper Dental", 6400, "Net 30"],
  [10, "sales", "Brightwater Co", 9800, "Final payment"],
  [10, "due", "Ardent Labs", 5200, "Net 15"],
  [10, "due", "Orchid Interiors", 3900],
  [11, "due", "Kestrel Foods", 13500, "Pallet 3 of 3"],
  [13, "due", "Halcyon Studio", 2800],
  [14, "due", "Marlow & Sons", 7200],
  [15, "sales", "Cobalt Freight", 22000, "Year-end payment"],
  [15, "sales", "Kestrel Foods", 14800, "Pallet 3 of 3"],
  [15, "due", "Halcyon Studio", 8200, "Promised by email"],
  [15, "due", "Marlow & Sons", 5000, "Net 30"],
  [15, "due", "Brightwater Co", 2000],
  [16, "due", "Juniper Dental", 10400],
  [17, "due", "Northwind Retail", 5900],
  [18, "due", "Brightwater Co", 18900, "Net 45"],
  [18, "due", "Orchid Interiors", 3700],
  [21, "due", "Ardent Labs", 4100],
  [22, "due", "Harbor & Pine", 2300],
  [23, "due", "Cobalt Freight", 5200],
  [24, "due", "Kestrel Foods", 3400],
  [25, "due", "Juniper Dental", 7600, "Net 30"],
  [28, "due", "Halcyon Studio", 8700],
  [29, "due", "Northwind Retail", 12500],
  [30, "due", "Brightwater Co", 9200],
];

// One entry per payment event. date is the local day as YYYY-MM-DD, built from today's month so the calendar is never empty.
const entries: CashEntry[] = seed
  .filter(([day]) => day <= new Date(year, month + 1, 0).getDate())
  .map(([day, type, party, amount, note], i) => ({
    id: "seed-" + i,
    date: year + "-" + pad(month + 1) + "-" + pad(day),
    type,
    party,
    amount,
    note,
    avatar: avatarOf(party),
  }));

export default function SalesCalendar() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-full">
        <CashCalendar
          currency="USD"
          weekStartsOn={1}
          color="primary"
          users={users}
          defaultEntries={entries}
          onEntriesChange={(next) => console.log("save", next)}
        />
      </div>
    </div>
  );
}
```

## About Shadcn Cash Calendar

**What it is.** `CashCalendar` shows where money lands across a month. Each day tile lists its sales and its dues, each behind a green or red dot, with the faces of the customers behind them. A day of only sales is soft green, only dues soft red, and a mixed day blends the two in the ratio of the amounts. Empty days are light gray and the busiest day is filled with the accent colour (the theme primary by default). A switch above the grid narrows everything to sales or dues.

**Sales and dues.** A **sale** is money billed and collected. A **due** is a balance still to be collected. The sidebar totals the month in a dot-matrix figure with a bar per week, then lists the customers behind sales or dues on a tab, four at a time (three on a phone) with a "View +n more" button for the rest.

**Adding entries.** The entry form is a short modal with no labels: the fields name themselves. The day comes from a [Date Picker](https://avaraui.com/docs/reactjs/date-picker), and "Add entry" in the header opens it. Customer and note suggestions appear once you start typing. A new customer starts with a drawn male face; click it to pick the female face or add an image. The note stays hidden behind an "Add a note" button. The amount is a plain number like `50000`, which the calendar shows as `50k`, `1.25m` or `2b`, with at most two decimals and a trailing `…` when digits were cut.

**How it is built.** It is a client component that needs only the [Date Picker](https://avaraui.com/docs/reactjs/date-picker) and the shared animated icons. Its tabs and Today control match the [Calendar](https://avaraui.com/docs/reactjs/calendar). Entries live in its own state, seeded once from `defaultEntries`. The layout follows the width of its own container, so the sidebar sits beside the grid when there is room and becomes a drawer behind a menu button on a phone.

**When to use it.** Use it for a sales, invoicing or collections view. To schedule meetings and events, use [Calendar](https://avaraui.com/docs/reactjs/calendar).

## For AI agents

**When to use**

- A month view of sales and dues per day, with weekly totals, customer faces, a day detail popover and an add and edit form

**When not to use**

- Scheduling meetings or events: use [Calendar](https://avaraui.com/docs/reactjs/calendar)
- Picking a date in a form: use [Date Picker](https://avaraui.com/docs/reactjs/date-picker)

**Agent notes**

- Named export: `import { CashCalendar } from "@/components/custom/blocks/CashCalendar"`; it is also the default export
- Entries are `{ id, date, type, party, amount, note?, avatar? }`. `date` is a zero-padded local `"YYYY-MM-DD"`, `type` is `"sales" | "due"` and `amount` is a plain number in major units (`1200`, not cents)
- `defaultEntries` only seeds the first render. Added, edited and removed entries live in component state and are reported through `onEntriesChange`. Keep the seed array outside the component or memoised
- `users` is a list of `{ name, avatar? }` the form suggests. Customers already in the entries are suggested too, so `users` only needs the ones with no entry yet. Photos are URLs or data URLs; an uploaded photo is shrunk to 160px and kept as a data URL
- Amounts and dates are formatted with `Intl`, using `currency` (ISO 4217) and `locale`. The dot-matrix total draws `$`, `€` and `£` as symbols and leaves any other symbol out of the dots. Pass `today` (a `Date` or `"YYYY-MM-DD"`) when server and client may disagree about the date. Buttons use the theme primary until `color` is set to any CSS colour
- The figure on a tile is the sum of sales and dues for that day, not net cash
- It sizes itself from its container: the sidebar sits beside the grid from about 900px wide and is a drawer below that. Set it on a stone ground such as `bg-[#F5F5F4]` so the white cards' shadows read
- The entry form renders into `document.body` so it covers the page

## Props Reference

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

- Use [Calendar](https://avaraui.com/docs/reactjs/calendar) for meetings and events rather than money.
- Use [Chart](https://avaraui.com/docs/reactjs/chart) beside it for a trend over several months.

## What do sales and due mean in CashCalendar?

A `sales` entry is an amount billed to a customer and collected. A `due` is a balance still to be collected. The component adds them up by type and by day. It does not match a due against the sale it belongs to.

## Where do entries added in CashCalendar get saved?

Nowhere on their own. Entries live in React state, seeded from `defaultEntries`. Save them from `onEntriesChange`, which receives the full list after every add, edit or remove, and pass the loaded list back as `defaultEntries` on the next visit.

## Can customers have photos in CashCalendar?

Yes. Give a `CashUser` or a `CashEntry` an `avatar` URL and the customer shows that photo on the tiles, in the day popover and in the form. Without one they show as coloured initials. In the form a new customer starts with a drawn face, which can be swapped for the female face or an uploaded photo.

## Why does CashCalendar show a different day on the server and the client?

By default it reads the current day from the clock when it renders, and a server in another time zone can land on a different day. Pass `today` with the date you want, for example `today="2026-12-01"`, and both sides agree.

---

Live previews and every example: https://avaraui.com/docs/nextjs/cash-calendar
