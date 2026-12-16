import type { PageVariants } from "./types";

/**
 * Book appointment: one look. Claims come from
 * src/app/docs/[framework]/book-appointment/page.mdx.
 */
export const bookAppointment: PageVariants = {
  slug: "book-appointment",
  intro: "A booking page for a practitioner: a profile card beside a four-step wizard (visit, details, concern) that ends in a day and time booker.",
  gotchas: [
    "One look, one `book-appointment` item; there is no `variant` prop. `onBook` receives the whole appointment, not just the day and time.",
  ],
  variants: [
    {
      id: "clinic",
      label: "Clinic booking page",
      summary: "A profile card, an intake wizard and a calendar that confirms, on a soft tinted ground.",
      bestFor: ["a clinic, studio or consultant that needs a few details before the time"],
      avoidIf: ["you only need a day and time picker inside another panel"],
      traits: ["profile card", "step wizard", "day and time booker"],
      item: "book-appointment",
      demo: "book-appointment",
      example: "Clinic booking page",
      props: { rounded: true },
    },
  ],
};
