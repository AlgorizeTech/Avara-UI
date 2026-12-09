import type { PageVariants } from "./types";

/**
 * Toast: 2 card skins of one registry item (`toast`), chosen with the
 * `variant` prop on `ToastProvider`. Types, actions, avatars, in-place updates
 * and stacking are props or behaviours, so those examples are not listed.
 * Claims come from src/app/docs/[framework]/toast/page.mdx.
 */
export const toast: PageVariants = {
  slug: "toast",
  intro: "A provider-and-hook notification system with stacked, blur-soft cards, in two skins: a white card and an inverted solid card.",
  gotchas: [
    "All three are looks of the one `toast` item: install it once and set `variant` on `ToastProvider`.",
    "The stack is always on (`expand` keeps it open); it is a prop, not a design.",
    "Types (`success`, `error`, `warning`, `info`, `loading`), `action` and `cancel` buttons, an `icon` slot and the duration are props on any skin.",
  ],
  variants: [
    {
      id: "default",
      label: "Default",
      group: "Surface",
      summary: "A white card lit by a soft shadow, with a tinted status chip and a countdown ring on the close button.",
      bestFor: ["notifications on a normal light or dark interface", "dashboards, settings and admin screens"],
      avoidIf: ["you want the toast to stand out sharply from the page"],
      traits: ["white card", "soft shadow", "status chip"],
      item: "toast",
      demo: "toast",
      example: "Toast",
      props: { variant: "default", example: "basic" },
      setProps: { variant: "default" },
    },
    {
      id: "solid",
      label: "Solid",
      group: "Surface",
      summary: "An inverted card, dark on light themes and light on dark, so the notification stands out.",
      bestFor: ["a calm interface where a notification must be noticed", "confirmations that should feel decisive"],
      avoidIf: ["you want the toast to blend into the page"],
      traits: ["inverted colours", "high contrast"],
      item: "toast",
      demo: "toast",
      example: "Solid",
      props: { variant: "solid", example: "types" },
      setProps: { variant: "solid" },
    },
  ],
};
