import type { PageVariants } from "./types";

/**
 * Calendar: three calendars, each its own registry item: the events dashboard
 * (`calendar`, two looks chosen with `variant`), the date grid (`calendar-picker`)
 * and the sales and dues month (`cash-calendar`). Claims come from src/app/docs/[framework]/calendar/page.mdx.
 */
export const calendar: PageVariants = {
  slug: "calendar",
  intro: "Three calendars: an events dashboard with Month, Week and Day views (in a default card or liquid glass), a plain date grid for forms, and a month of sales and dues.",
  whenNot: [
    {
      use: "Date Picker",
      slug: "date-picker",
      reason: "for choosing a single date in a form field rather than managing events",
    },
  ],
  gotchas: [
    "The two dashboard looks are one `calendar` item: install it once and set `variant` from the index. The date grid (`calendar-picker`) and the cash month (`cash-calendar`) are separate items: install only the one the user picks.",
    "Event seed data is keyed `\"YYYY-M-D\"` with un-padded month and day.",
    "`liquid-glass` is meant to sit on a coloured or photographic surface.",
  ],
  variants: [
    {
      id: "default",
      label: "Default",
      group: "Events dashboard",
      summary: "The full dashboard in its own card, with the accent colour on active states, buttons and focus rings.",
      bestFor: ["a calendar page on a normal background"],
      avoidIf: ["it should sit flush inside another layout"],
      traits: ["card chrome", "default look", "named or hex accent colour"],
      item: "calendar",
      demo: "calendar",
      example: "Calendar dashboard",
      props: { variant: "default" },
      setProps: { variant: "default" },
    },
    {
      id: "liquid-glass",
      label: "Liquid glass",
      group: "Events dashboard",
      summary: "A physical fluid-glass distortion with layered refraction filters and specular bevels.",
      bestFor: ["a showpiece calendar over rich imagery"],
      avoidIf: ["you want a restrained look or a plain background"],
      traits: ["refraction filters", "specular bevels"],
      item: "calendar",
      demo: "calendar",
      example: "Liquid Glass",
      props: { variant: "liquid-glass" },
      setProps: { variant: "liquid-glass" },
    },
    {
      id: "date-grid",
      label: "Date grid",
      group: "Month views",
      summary: "A plain react-day-picker month in theme tokens, to pick a day or range with no events.",
      bestFor: ["a date choice inside a form, popover or card"],
      avoidIf: ["you need events, notes or a schedule", "you want a field with a popover (use Date Picker)"],
      traits: ["react-day-picker", "single, multiple or range", "no events"],
      item: "calendar-picker",
      demo: "calendar-picker",
      example: "Calendar picker",
    },
    {
      id: "cash",
      label: "Cash calendar",
      group: "Month views",
      summary: "A month of sales and dues per day, with weekly totals, customer faces and an entry form.",
      bestFor: ["a sales, invoicing or collections view"],
      avoidIf: ["you are scheduling meetings or events"],
      traits: ["currency totals", "green and red day tints", "add and edit form"],
      item: "cash-calendar",
      demo: "cash-calendar",
      example: "Cash calendar",
    },
  ],
};
