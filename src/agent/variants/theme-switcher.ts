import type { PageVariants } from "./types";

/**
 * Theme switcher: 5 layouts of one registry item (`theme-switcher`), chosen
 * with the `variant` prop. Claims come from
 * src/app/docs/[framework]/theme-switcher/page.mdx.
 */
export const themeSwitcher: PageVariants = {
  slug: "theme-switcher",
  intro: "An animated dark-mode toggle built on `next-themes`, in five layouts: a compact icon, a segmented pill, a dropdown menu, a day-night sky switch and appearance preview cards.",
  gotchas: [
    "All three are looks of the one `theme-switcher` item: install it once and set `variant` from the index.",
    "`dropdown`, `pill` and `cards` offer the `system` option, so users can follow their OS setting; `icon` and `day-night` toggle light and dark only.",
  ],
  variants: [
    {
      id: "icon",
      label: "Icon",
      summary: "A compact icon button that toggles the theme: the default and the usual choice for a navbar.",
      bestFor: ["a navbar or any tight space"],
      avoidIf: ["you want users to see the current mode spelled out or pick a system setting"],
      traits: ["icon only", "default look"],
      item: "theme-switcher",
      demo: "theme-switcher",
      example: "Icon",
      props: { variant: "icon" },
      setProps: { variant: "icon" },
    },
    {
      id: "day-night",
      label: "Day night",
      summary: "A sky switch: the sun slides into a moon while the sky dims. Light and dark only.",
      bestFor: ["a navbar or landing page that wants a playful, memorable toggle"],
      avoidIf: ["users need the `system` option"],
      traits: ["two states", "illustrated"],
      item: "theme-switcher",
      demo: "theme-switcher",
      example: "Day night",
      props: { variant: "day-night" },
      setProps: { variant: "day-night" },
    },
    {
      id: "cards",
      label: "Cards",
      summary: "Three preview tiles that show each theme as a miniature app, with a soft colour overlay that glides to the selection.",
      bestFor: ["an appearance section of a settings page"],
      avoidIf: ["space is tight, as in a navbar"],
      traits: ["preview tiles", "includes `system`"],
      item: "theme-switcher",
      demo: "theme-switcher",
      example: "Cards",
      props: { variant: "cards" },
      setProps: { variant: "cards" },
    },
    {
      id: "pill",
      label: "Pill",
      summary: "A segmented control with a sliding indicator that shows the current mode explicitly.",
      bestFor: ["a settings page where the mode should be visible and selectable"],
      avoidIf: ["space is tight, as in a navbar"],
      traits: ["segmented control", "sliding indicator"],
      item: "theme-switcher",
      demo: "theme-switcher",
      example: "Pill",
      props: { variant: "pill" },
      setProps: { variant: "pill" },
    },
    {
      id: "dropdown",
      label: "Dropdown",
      summary: "A menu of modes, and the only layout with the `system` option.",
      bestFor: ["letting users defer to their operating system's theme"],
      avoidIf: ["you want a one-click toggle"],
      traits: ["menu", "includes `system`"],
      item: "theme-switcher",
      demo: "theme-switcher",
      example: "Dropdown",
      props: { variant: "dropdown" },
      setProps: { variant: "dropdown" },
    },
  ],
};
