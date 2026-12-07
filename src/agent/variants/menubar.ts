import type { PageVariants } from "./types";

/**
 * Menubar: 2 looks of one registry item (`menubar`), chosen with the `variant`
 * prop. Claims come from src/app/docs/[framework]/menubar/page.mdx.
 */
export const menubar: PageVariants = {
  slug: "menubar",
  intro: "A menu bar with dropdown menus, either a floating white pill or a docked strip for the top of an app window.",
  gotchas: [
    "Both are looks of the one `menubar` item: install it once and set `variant`.",
    "`window` fills its container, so put it inside your own card.",
  ],
  variants: [
    {
      id: "floating",
      label: "Floating menubar",
      summary: "A white pill that floats over the page.",
      bestFor: ["editors and tools where the bar sits over content"],
      avoidIf: ["the bar should dock to the top of an app card"],
      traits: ["white pill", "default look"],
      item: "menubar",
      demo: "menubar",
      example: "Floating menubar",
    },
    {
      id: "window",
      label: "Window menubar",
      summary: "A full-width strip at the top of an app window, with the open menu as a raised chip.",
      bestFor: ["desktop-style app mockups and dashboards"],
      avoidIf: ["you want a free-standing bar"],
      traits: ["full-width strip", "docked", "gray track"],
      item: "menubar",
      demo: "menubar",
      example: "Window menubar",
      props: { variant: "window" },
      setProps: { variant: "window" },
    },
  ],
};
