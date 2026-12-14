---
title: "Shadcn Calendar"
description: "Shadcn Calendar. A calendar dashboard with event management, filtering and month, week and day views, in default, minimal, glass and liquid-glass styles."
url: https://avaraui.com/docs/nextjs/calendar
---

# Shadcn Calendar

Two calendars on one page, installed separately: `CalendarDashboard`, an interactive calendar dashboard with Month/Week/Day views, event creation/editing modals, filtering, and `default`, `minimal`, `glass`, and `liquid-glass` surfaces; and `CashCalendar`, a month view that totals the sales and dues logged against each day.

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

A month of sales and dues. Click a day to see its entries, or the plus to add one. Click an entry to edit it.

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

## About Shadcn Calendar

**What it is.** `CalendarDashboard` is a self-contained scheduling workspace. It has Month, Week and Day views, a sidebar that filters events by type (Pentest, Kick-Off) and platform (Google Meet, Slack, Discord), an add and edit event form, and a CSV export, in `default`, `minimal`, `glass` and `liquid-glass` variants.

**How it is built.** It is a client component built on `react-day-picker`. Events live in its own state, seeded once from `mockEvents`, and nothing is saved or sent anywhere. The `color` prop themes the active accents, and the root copies the `dark` class from the page.

**When to use it.** Use `CalendarDashboard` for a full event-management view or a scheduling demo.

**Cash Calendar.** `CashCalendar` shows where money lands across a month. Each day tile lists its sales and its dues, each behind a green or red dot, with the faces of the customers behind them. A day of only sales is soft green, only dues soft red, and a mixed day blends the two in the ratio of the amounts. The busiest day is filled with the accent colour, a rail adds up each week, and a switch narrows everything to sales or dues. A **sale** is money billed and collected; a **due** is a balance still to be collected. It is a separate install (`cash-calendar`) with its own props, so a project that only needs the event dashboard never receives it. It needs only the [Date Picker](https://avaraui.com/docs/reactjs/date-picker) and the shared animated icons, lays itself out from the width of its container (a drawer behind a menu button on a phone) and keeps entries in its own state, seeded once from `defaultEntries`.

**When to use Cash Calendar.** Use it for a sales, invoicing or collections view. To schedule meetings and events, use `CalendarDashboard`. For form date fields, use [Date Picker](https://avaraui.com/docs/reactjs/date-picker) or [Date Range Picker](https://avaraui.com/docs/reactjs/date-range-picker).

## For AI agents

**When to use**

- Full-featured event scheduling dashboards with Month/Week/Day views and built-in event modals (`default`, `minimal`, `glass`, `liquid-glass`)
- `CashCalendar`: a month view of sales and dues per day, with weekly totals, customer faces, a day detail popover and an add and edit form

**When not to use**

- Single date form inputs — use [Date Picker](https://avaraui.com/docs/reactjs/date-picker)
- Date range booking pickers — use [Date Range Picker](https://avaraui.com/docs/reactjs/date-range-picker)
- Meetings or events with `CashCalendar`, or money with `CalendarDashboard`: pick the one that matches the data

**Agent notes**

- Named export: `import { CalendarDashboard } from "@/components/custom/blocks/Calendar"`; the file also exports `LiquidGlassSvgFilter`, which the `liquid-glass` variant needs rendered once on the page
- `mockEvents` keys use un-padded `"YYYY-M-D"` (e.g. `"2026-4-5"`, not `"2026-04-05"`); each value is an array of `"pentest"` or `"kickoff"`
- Seeded events get fixed titles, times (09:00, 11:00, 14:00, 16:00, 18:00 by array position) and platforms; edit them in the UI, not through props
- `showEvents` (default `true`) and `showNotes` (default `false`) choose the content: both on adds an Events / Notes tab, one on shows that side only, both off is a plain date grid. Seed notes with `mockNotes`, keyed like `mockEvents`: `{ "2026-4-5": [{ title, description, time, type }] }` where `time` is `"HH:MM"` (default `"09:00"`) and `type` is `general` (default), `important`, `urgent`, `idea`, `reminder` or `followup`
- There is no `onChange` or save callback: added, edited and deleted events and notes exist only in component state
- Keep `mockEvents` outside the component or memoised. A new object on every render re-seeds the events and discards what the user added
- `className` is applied to the outer element, so you can cap its width there. Its default look is a white card on a soft shadow, so give it a stone ground such as `bg-[#F5F5F4]` to make the shadow read
- `CashCalendar` is a second registry item: `import { CashCalendar } from "@/components/custom/blocks/CashCalendar"` (also the default export). Install it with its own `cash-calendar` command; installing `calendar` does not add it
- Cash entries are `{ id, date, type, party, amount, note?, avatar? }`. `date` is a zero-padded local `"YYYY-MM-DD"` (unlike the un-padded `mockEvents` keys), `type` is `"sales" | "due"` and `amount` is a plain number in major units (`1200`, not cents)
- `defaultEntries` only seeds the first render. Added, edited and removed entries live in component state and are reported through `onEntriesChange`. Keep the seed array outside the component or memoised
- `users` is a list of `{ name, avatar? }` the form suggests; customers already in the entries are suggested too. Photos are URLs or data URLs
- Amounts and dates use `Intl` with `currency` (ISO 4217) and `locale`. Pass `today` (a `Date` or `"YYYY-MM-DD"`) when server and client may disagree about the date. The figure on a tile is the sum of sales and dues for that day, not net cash
- `CashCalendar` sizes itself from its container (sidebar beside the grid from about 900px wide, a drawer below) and renders its entry form into `document.body`

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/calendar

**When to use it.** A calendar dashboard with built-in event management, filtering, Month, Week and Day views and animated popover modals, in two looks: the default card and liquid glass.

**When to use something else:**

- [Date Picker](https://avaraui.com/docs/reactjs/date-picker): for choosing a single date in a form field rather than managing events.

**Gotchas:**

- Both are looks of the one `calendar` item: install it once and set `variant` from the index.
- Event seed data is keyed `"YYYY-M-D"` with un-padded month and day.
- `liquid-glass` is meant to sit on a coloured or photographic surface.

### The 2 variants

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

- Pair `variant="glass"` or `"liquid-glass"` with [Glass Panel](https://avaraui.com/docs/reactjs/glass-panel) surfaces.
- Use [Booking Card](https://avaraui.com/docs/reactjs/booking-card) for compact day-and-time appointment slots.
- Use [Date Picker](https://avaraui.com/docs/reactjs/date-picker) when a form only needs one date, not a whole schedule. It is also what `CashCalendar`'s entry form uses for the day.
- Use [Chart](https://avaraui.com/docs/reactjs/chart) beside `CashCalendar` for a trend over several months.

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
