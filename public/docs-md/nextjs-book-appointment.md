---
title: "Shadcn Book Appointment"
description: "A booking section with a practitioner's portrait, a day-and-time slot picker and a services price list that confirms the appointment. Free shadcn/ui block."
url: https://avaraui.com/docs/nextjs/book-appointment
---

# Shadcn Book Appointment

A complete booking page: a portrait and introduction beside a day and time booker, then a services price list.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/book-appointment.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/book-appointment
```

## Clinic booking page

Pick a day and a time, then press Book.

- `practitioner` fills the portrait, score and introduction.
- `services` is the price list underneath; the one marked `popular` leads.
- `slotGroups` are the times on offer; mark one `taken` to strike it through.
- Return a promise from `onBook` to keep the button busy until the booking settles.

```tsx
"use client";

import { BookAppointment } from "@/components/custom/blocks/BookAppointmentBlock";

const DOCTOR = {
  name: "Dr. Priya Nair, MD",
  shortName: "Dr. Nair",
  specialties: "Cardiology and general internal medicine",
  practice: "Riverside Heart & Medical Group",
  photo:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_687,c_limit/v1790145142/photo-1638202993928-7267aad84c31-1790145143494.jpg",
  photoAlt: "Portrait of Dr. Priya Nair wearing a lab coat and stethoscope",
  rating: 4.8,
  reviews: 38,
  summary: "Careful, approachable and plain-spoken about heart care.",
  location: "Brooklyn, NY",
};

const BG_IMAGE =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg";

const SERVICES = [
  { name: "First consultation", description: "A full history, exam and a written plan.", duration: "45 min", price: "From $180", popular: true },
  { name: "Follow-up visit", description: "Review results and adjust treatment.", duration: "30 min", price: "From $110" },
  { name: "ECG and blood pressure review", description: "Same-day tracing, read in the room.", duration: "20 min", price: "From $75" },
  { name: "Video check-in", description: "A short call from home.", duration: "15 min", price: "From $60" },
];

const SLOT_GROUPS = [
  {
    label: "Morning",
    slots: [{ label: "9:00 AM" }, { label: "10:00 AM" }, { label: "11:00 AM", taken: true }],
  },
  {
    label: "Afternoon",
    slots: [{ label: "12:00 PM" }, { label: "1:00 PM" }, { label: "2:00 PM" }, { label: "3:00 PM", taken: true }],
  },
];

export default function BookAppointmentPage() {
  return (
    <BookAppointment
      bgImage={BG_IMAGE}
      practitioner={DOCTOR}
      services={SERVICES}
      slotGroups={SLOT_GROUPS}
      unavailable={(d) => d.getDay() === 0}
      onBook={async ({ day, slot }) => {
        await fetch("/api/book", { method: "POST", body: JSON.stringify({ day, slot }) });
      }}
      className="max-w-5xl rounded-[36px]"
    />
  );
}
```

## Solid

The same page on white cards with an ordinary shadow.

- Set `variant="solid"` for plain white cards with no photo or aurora.

```tsx
"use client";

import { BookAppointment } from "@/components/custom/blocks/BookAppointmentBlock";

const DOCTOR = {
  name: "Dr. Priya Nair, MD",
  shortName: "Dr. Nair",
  specialties: "Cardiology and general internal medicine",
  practice: "Riverside Heart & Medical Group",
  photo:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_687,c_limit/v1790145142/photo-1638202993928-7267aad84c31-1790145143494.jpg",
  photoAlt: "Portrait of Dr. Priya Nair wearing a lab coat and stethoscope",
  rating: 4.8,
  reviews: 38,
  summary: "Careful, approachable and plain-spoken about heart care.",
  location: "Brooklyn, NY",
};

const SERVICES = [
  { name: "First consultation", description: "A full history, exam and a written plan.", duration: "45 min", price: "From $180", popular: true },
  { name: "Follow-up visit", description: "Review results and adjust treatment.", duration: "30 min", price: "From $110" },
  { name: "ECG and blood pressure review", description: "Same-day tracing, read in the room.", duration: "20 min", price: "From $75" },
  { name: "Video check-in", description: "A short call from home.", duration: "15 min", price: "From $60" },
];

const SLOT_GROUPS = [
  {
    label: "Morning",
    slots: [{ label: "9:00 AM" }, { label: "10:00 AM" }, { label: "11:00 AM", taken: true }],
  },
  {
    label: "Afternoon",
    slots: [{ label: "12:00 PM" }, { label: "1:00 PM" }, { label: "2:00 PM" }, { label: "3:00 PM", taken: true }],
  },
];

export default function BookAppointmentPage() {
  return (
    <BookAppointment
      variant="solid"
      practitioner={DOCTOR}
      services={SERVICES}
      slotGroups={SLOT_GROUPS}
      unavailable={(d) => d.getDay() === 0}
      onBook={async ({ day, slot }) => {
        await fetch("/api/book", { method: "POST", body: JSON.stringify({ day, slot }) });
      }}
      className="max-w-5xl rounded-[36px]"
    />
  );
}
```

## About Shadcn Book Appointment

**What it is.** A booking page for a clinic, studio or consultant: the practitioner's portrait with their name, score and a line about them over its foot, and a day and time booker level with it, then a services price list with durations and starting prices. It is built from [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel), [Star Rating](https://avaraui.com/docs/nextjs/star-rating) and [Booking Card](https://avaraui.com/docs/nextjs/booking-card), which install with it.

**How it is built.** The two panels arrive in turn with a short CSS blur-and-rise and the portrait eases up on hover; no animation library is needed, and both hold still under `prefers-reduced-motion`. Days and slots are radio groups, taken slots and closed days are disabled, and colours come from your theme tokens, so `variant="glass"` and `variant="solid"` both follow the Themes presets.

**When to use it.** Use it as the whole page of a one-person practice; keep the list to about six services. Give it `max-w-5xl`; below `md` the portrait stacks above the booker.

## For AI agents

**When to use**

- A clinic, salon, tutor or consultant page that ends in picking a day and time
- A person or place shown large, next to a booker

**When not to use**

- Only the day and time booker inside another panel: use [Booking Card](https://avaraui.com/docs/nextjs/booking-card)
- A plain star score or review list: use [Star Rating](https://avaraui.com/docs/nextjs/star-rating)

**Agent notes**

- Import `{ BookAppointment }` from `@/components/custom/blocks/BookAppointmentBlock`. Required: `practitioner`, `slotGroups`. Pass `onBook` to receive `{ day, slot }`.
- `rating`, `reviews`, `summary` and `location` on `practitioner` are optional; so are `services` (`{ name, duration, price?, description?, popular? }`); with none the price list is not drawn.
- The user must pick a look: ask whether they want `glass` (default, optional `bgImage`) or `solid`, then set `variant`.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/book-appointment

**When to use it.** A booking page for a practitioner: portrait beside a day and time booker, then a services price list. Two surface treatments.

**Gotchas:**

- Both are looks of the one `book-appointment` item: install it once and set `variant` from the index (the glass look needs none). The booker itself is the same in both.

### The 2 variants

1. **Glass booking page** (`glass`): The booking page on frosted panels over an aurora backdrop.
   - Live: https://avaraui.com/view/book-appointment/glass
   - Best for: a clinic, studio or practice that wants a soft, atmospheric page
   - Avoid if: you want flat white cards
   - Traits: frosted panels, aurora backdrop, day and time booker
   - Install: `npx shadcn@latest add @avara-ui/book-appointment`
   - Docs: https://avaraui.com/docs/nextjs/book-appointment#clinic-booking-page
2. **Solid booking page** (`solid`): The same booking on white cards with an ordinary shadow; no glass and no aurora.
   - Live: https://avaraui.com/view/book-appointment/solid
   - Best for: a clean, conventional page where blur effects would distract
   - Avoid if: you want the soft glass atmosphere
   - Traits: white cards, ordinary shadow, no aurora
   - Install: `npx shadcn@latest add @avara-ui/book-appointment`
   - Set these props: `{"variant":"solid"}`
   - Docs: https://avaraui.com/docs/nextjs/book-appointment#solid

## Props Reference

### BookAppointment

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `practitioner` | `Practitioner` | — | Who the page is about. See the shape below. |
| `slotGroups` | `&#123; label: string; slots: &#123; label: string; taken?: boolean &#125;[] &#125;[]` | — | Times on offer. The groups are joined, in order, into one line. |
| `onBook` | `(booking: &#123; day: Date; slot: string &#125;) => void \| Promise<void>` | — | Called on confirm. Return a promise to hold the busy state; a rejection returns to the form. |
| `unavailable` | `(day: Date) => boolean` | — | Days with nothing free — struck through, not selectable. |
| `services` | `&#123; name: string; duration: string; price?: string; description?: string; popular?: boolean &#125;[]` | — | The price list under the portrait and booker: name, duration, price as written, and one line of detail. Mark one `popular` to lead the list. |
| `bookingHeading` | `string` | `&quot;Schedule a visit&quot;` | Heading over the booking panel. |
| `variant` | `&quot;glass&quot; \| &quot;solid&quot;` | `&quot;glass&quot;` | Frosted panels over a photo or an aurora, or solid cards with a shadow. |
| `bgImage` | `string` | — | A photograph shown behind the glass panels instead of the aurora. Ignored by `solid`. |
| `aurora` | `[string, string, string]` | violet, teal, amber | The three colours washed behind the glass when there is no `bgImage`. Ignored by `solid`. |
| `className` | `string` | — | Applied to the page shell. Any other prop is spread there too. |

### Practitioner

| Field | Type | Description |
| --- | --- | --- |
| `name` | `string` | Full name for the heading, e.g. `&quot;Dr. Priya Nair, MD&quot;`. |
| `shortName` | `string` | How the confirmation refers to them, e.g. `&quot;Dr. Nair&quot;`. Falls back to `name`. |
| `specialties` | `string` | One line under the name. |
| `practice` | `string` | Where they work; appended to the confirmation. |
| `photo`, `photoAlt` | `string` | The portrait and its alt text. |
| `rating`, `reviews` | `number` | Overall score out of 5 and the number of reviews behind it. Both optional. |
| `summary` | `string` | A sentence or two, shown over the portrait. Optional. |
| `location` | `string` | Shown with a pin under the summary. Optional. |

### BookingCard

The booking panel's own props — `onBook`, `BookingCard.Days`, `BookingCard.Times`, `BookingCard.Submit`, `BookingCard.Confirmation` — are documented on the [Booking Card](https://avaraui.com/docs/nextjs/booking-card) page.

## Works with other components

- Use [Booking Card](https://avaraui.com/docs/nextjs/booking-card) alone when you only need the days, times and confirmation inside your own panel.
- Pair with [FAQ Section](https://avaraui.com/docs/nextjs/faq-section) below it for insurance, cancellation and first-visit questions.
- Pick [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel) directly to build a different layout on the same frosted surface.

## Can I book without a backend?

Yes. `onBook` is optional; without it the button still runs and the confirmation still shows. Return a promise from it and the button stays busy until it settles: resolve to show the confirmation, throw to drop back to the form.

## Why does choosing a new day clear the time?

Availability changes with the day, so a slot picked for Monday would not be offered on Tuesday. The submit button stays disabled until both are chosen, then reads the choice back (*Book now, Wed 25 at 9:00 AM*) so nobody confirms blind.

## Which days does it offer?

Seven days starting today, built on the client so a server render never guesses the visitor's date. The previous arrow never reaches into the past. Use `unavailable` to strike through closed days.

## Do I have to use a photo background?

No. `bgImage` is only used by `variant="glass"` and replaces the aurora; without it the three `aurora` colours show. `variant="solid"` ignores both and uses plain cards.

## Can I use it without Next.js?

Yes. The portrait is a plain `img` and nothing imports from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/book-appointment
