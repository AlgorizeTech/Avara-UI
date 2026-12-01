import type { PageVariants } from "./types";

/**
 * Calendar: 2 looks of one registry item (`calendar`), chosen with the
 * `variant` prop. Claims come from src/app/docs/[framework]/calendar/page.mdx.
 */
export const calendar: PageVariants = {
  slug: "calendar",
  intro: "A calendar dashboard with built-in event management, filtering, Month, Week and Day views and animated popover modals, in two looks: the default card and liquid glass.",
  whenNot: [
    {
      use: "Date Picker",
      slug: "date-picker",
      reason: "for choosing a single date in a form field rather than managing events",
    },
  ],
  gotchas: [
    "Both are looks of the one `calendar` item: install it once and set `variant` from the index.",
    "Event seed data is keyed `\"YYYY-M-D\"` with un-padded month and day.",
    "`liquid-glass` is meant to sit on a coloured or photographic surface.",
  ],
  variants: [
    {
      id: "default",
      label: "Default",
      group: "Solid",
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
      group: "Glass",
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
  ],
};
