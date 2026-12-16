---
title: "Shadcn Book Appointment"
description: "A booking page with a practitioner profile card, a short intake wizard and a day-and-time picker that confirms the appointment. Free shadcn/ui block."
url: https://avaraui.com/docs/nextjs/book-appointment
---

# Shadcn Book Appointment

A booking page that works like a real clinic's: a profile card for the practitioner, a short wizard for the visit and the patient's details, then a day and time booker that confirms.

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

Pick a visit, tell us about it, then choose a day and time.

- `practitioner` fills the profile card; `skills` and `stats` are its chips and numbers.
- `services` is the first step; the one marked `popular` leads.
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
  summary: "Careful, approachable and plain-spoken about heart care.",
  location: "Brooklyn, NY",
  skills: ["Hypertension", "Heart failure", "Preventive care", "ECG"],
  stats: [
    { label: "Patients", value: 2400, compact: true },
    { label: "Years", value: 14 },
    { label: "Rating", value: 4.8, decimals: 1 },
  ],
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
      practitioner={DOCTOR}
      services={SERVICES}
      slotGroups={SLOT_GROUPS}
      unavailable={(d) => d.getDay() === 0}
      onBook={async (appointment) => {
        await fetch("/api/book", { method: "POST", body: JSON.stringify(appointment) });
      }}
      className="max-w-6xl rounded-[36px]"
    />
  );
}
```

## About Shadcn Book Appointment

**What it is.** A booking page for a clinic, studio or consultant. The practitioner's [Profile Card](https://avaraui.com/docs/nextjs/profile-card) stays in view on the left. On the right a [Wizard](https://avaraui.com/docs/nextjs/wizard) asks for the visit, who it is for and what brings them in, then hands over to a [Booking Card](https://avaraui.com/docs/nextjs/booking-card) for the day and time. The three install together.

**How it is built.** Each step slides in after the last one leaves and the card grows to fit it. The last step shows what was chosen so far and sends the person back to change it; after booking, the confirmation covers the calendar and a summary of the visit sits under it. The page arrives with a short CSS blur-and-rise, needs no animation library of its own, and holds still under `prefers-reduced-motion`. Colours come from your theme tokens, so the Themes presets restyle all of it.

**When to use it.** Use it as the whole page of a one-person practice. Give it `max-w-6xl`; below `lg` the profile stacks above the form. Keep the service list to about six.

## For AI agents

**When to use**

- A clinic, salon, tutor or consultant page that ends in picking a day and time
- A booking that needs a few details first: the visit, the person and the reason

**When not to use**

- Only the day and time booker inside another panel: use [Booking Card](https://avaraui.com/docs/nextjs/booking-card)
- A multi-step form with no booking at the end: use [Wizard](https://avaraui.com/docs/nextjs/wizard)

**Agent notes**

- Import `{ BookAppointment }` from `@/components/custom/blocks/BookAppointmentBlock`. Required: `practitioner`, `slotGroups`. Pass `onBook` to receive the whole `Appointment`: `{ day, slot, service, mode, name, email, phone, patient, reason, since }`.
- On `practitioner`, `rating`, `reviews`, `summary`, `location`, `skills`, `stats` and `status` are optional. `services` is optional too; without it the first step only asks how to meet.
- There is one look. The page sits on a soft tinted ground and the cards are white; style it through theme tokens.

**Ask before you pick.** This page has 1 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 1 options as live previews: https://avaraui.com/view/book-appointment

**When to use it.** A booking page for a practitioner: a profile card beside a four-step wizard (visit, details, concern) that ends in a day and time booker.

**Gotchas:**

- One look, one `book-appointment` item; there is no `variant` prop. `onBook` receives the whole appointment, not just the day and time.

### The 1 variants

1. **Clinic booking page** (`clinic`): A profile card, an intake wizard and a calendar that confirms, on a soft tinted ground.
   - Live: https://avaraui.com/view/book-appointment/clinic
   - Best for: a clinic, studio or consultant that needs a few details before the time
   - Avoid if: you only need a day and time picker inside another panel
   - Traits: profile card, step wizard, day and time booker
   - Install: `npx shadcn@latest add @avara-ui/book-appointment`
   - Docs: https://avaraui.com/docs/nextjs/book-appointment#clinic-booking-page

## Props Reference

### BookAppointment

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `practitioner` | `Practitioner` | — | Who the page is about. See the shape below. |
| `slotGroups` | `&#123; label: string; slots: &#123; label: string; taken?: boolean &#125;[] &#125;[]` | — | Times on offer. The groups are joined, in order, into one line. |
| `onBook` | `(appointment: Appointment) => void \| Promise<void>` | — | Called on confirm with the day, time and everything the person told you. Return a promise to hold the busy state; a rejection returns to the form. |
| `unavailable` | `(day: Date) => boolean` | — | Days with nothing free — struck through, not selectable. |
| `services` | `&#123; name: string; duration: string; price?: string; description?: string; popular?: boolean &#125;[]` | — | The visits to choose from in the first step: name, duration, price as written and one line of detail. Mark one `popular` to lead the list. |
| `policies` | `string[]` | reschedule, privacy, reminder | Up to three short reassurances under the form, such as your cancellation policy. |
| `className` | `string` | — | Applied to the page shell. Any other prop is spread there too. |

### Practitioner

| Field | Type | Description |
| --- | --- | --- |
| `name` | `string` | Full name for the profile card, e.g. `&quot;Dr. Priya Nair, MD&quot;`. |
| `shortName` | `string` | How the page and confirmation refer to them, e.g. `&quot;Dr. Nair&quot;`. Falls back to `name`. |
| `specialties` | `string` | One line under the name. |
| `practice` | `string` | Where they work; shown under the profile and in the confirmation. |
| `photo`, `photoAlt` | `string` | The portrait. |
| `summary`, `location` | `string` | The bio on the card and the place shown with a pin. Both optional. |
| `skills` | `string[]` | Chips on the card; the first three show and the rest open from a &quot;+n&quot; chip. |
| `stats` | `&#123; label: string; value: number; decimals?: number; compact?: boolean &#125;[]` | Up to three numbers. The first one ticks up when someone presses Follow. Defaults to reviews and rating. |
| `rating`, `reviews` | `number` | Score out of 5 and the number of reviews; they build the default `stats`. |
| `status` | `string` | The line on the cover. Defaults to `&quot;Accepting new patients&quot;`. |

### Appointment

What `onBook` receives.

| Field | Type | Description |
| --- | --- | --- |
| `day`, `slot` | `Date`, `string` | The chosen day and the time as shown, e.g. `&quot;9:00 AM&quot;`. |
| `service` | `Service` | The visit picked in the first step; absent when you pass no `services`. |
| `mode` | `&quot;clinic&quot; \| &quot;video&quot;` | How they will meet. |
| `name`, `email`, `phone` | `string` | Who is coming. The phone number is optional. |
| `patient` | `&quot;new&quot; \| &quot;returning&quot;` | Whether they have been seen here before. |
| `reason`, `since` | `string` | What brings them in and, if they said, how long it has been going on. |

### BookingCard

The last step's own props — `BookingCard.Days`, `BookingCard.Times`, `BookingCard.Submit`, `BookingCard.Confirmation` — are documented on the [Booking Card](https://avaraui.com/docs/nextjs/booking-card) page.

## Works with other components

- Use [Booking Card](https://avaraui.com/docs/nextjs/booking-card) alone when you only need the days, times and confirmation inside your own panel.
- Build a different intake with [Wizard](https://avaraui.com/docs/nextjs/wizard); its option cards and fields are the ones used here.
- Pair with [FAQ Section](https://avaraui.com/docs/nextjs/faq-section) below it for insurance, cancellation and first-visit questions.

## Can I book without a backend?

Yes. `onBook` is optional; without it the button still runs and the confirmation still shows. Return a promise from it and the button stays busy until it settles: resolve to show the confirmation, throw to drop back to the form.

## What does the form ask for?

Four steps: the visit and how to meet, the person's name, email, optional phone and whether they have been seen before, what brings them in and for how long, then the day and time. Continue stays disabled until the required answers are valid, and a field only complains once it has been left. Edit the steps in `BookAppointmentBlock.tsx` to ask your own questions.

## Why does choosing a new day clear the time?

Availability changes with the day, so a slot picked for Monday would not be offered on Tuesday. The submit button stays disabled until both are chosen.

## Can people change the booking after confirming?

They can change the day and time: the confirmation's Change button returns to the calendar with the choice kept, and `onBook` runs again on the next confirm, so treat it as a reschedule on your side. The earlier steps are closed once a booking exists.

## Which days does it offer?

Days from today, built on the client so a server render never guesses the visitor's date. Use `unavailable` to strike through closed days.

## Can I use it without Next.js?

Yes. Nothing imports from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/book-appointment
