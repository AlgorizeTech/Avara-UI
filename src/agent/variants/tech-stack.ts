import type { PageVariants } from "./types";

/**
 * Tech stack: 3 looks of one registry item (`tech-stack`), chosen with the
 * `variant` prop. Claims come from
 * src/app/docs/[framework]/tech-stack/page.mdx.
 */
export const techStack: PageVariants = {
  slug: "tech-stack",
  intro: "The tools a product is built with, grouped by category: a tab per group, tiles with a name and a note, in three looks: tray, plain or marks.",
  whenNot: [
    {
      use: "Component Wall",
      slug: "component-wall",
      reason: "for a full hero that already includes a tech stack line",
    },
  ],
  gotchas: [
    "All three are looks of the one `tech-stack` item: install it once and set `variant` from the index.",
    "Compose it: a `TechStack` holds `TechStackGroup`s (give each a `title` for tabs) and each holds `TechStackTool`s, so your list of tools needs no particular shape. Four to eight tools per group read well.",
    "`interval` defaults to 0, so nothing turns by itself; set it for untitled groups in `marks`.",
    "Black logos need `dark:invert` on the `<img>` to stay visible in dark mode.",
  ],
  variants: [
    {
      id: "tray",
      label: "Tray",
      summary: "A white card with a sliding-pill tab per category and a gray well of tiles. The default.",
      bestFor: ["an Our stack section on an About or Product page", "grouping tools by category"],
      avoidIf: ["you only need a strip of logos"],
      traits: ["tabs", "tiles with notes", "default look"],
      item: "tech-stack",
      demo: "tech-stack",
      example: "Tabbed tray",
      props: { example: "tray" },
    },
    {
      id: "plain",
      label: "Plain",
      summary: "The same tabs and tiles with no card, for your own ground; tiles can be links.",
      bestFor: ["an integrations section", "a page that already has its own surface"],
      avoidIf: ["you want a card with a shadow"],
      traits: ["no card", "linked tiles"],
      item: "tech-stack",
      demo: "tech-stack",
      example: "Integrations",
      props: { example: "plain" },
      setProps: { variant: "plain" },
    },
    {
      id: "marks",
      label: "Marks",
      summary: "Only the logos under a centred label, groups taking turns by themselves.",
      bestFor: ["a Built with line in a hero or footer"],
      avoidIf: ["visitors may not recognise the logos without names"],
      traits: ["logos only", "auto-turning", "names as tooltips"],
      item: "tech-stack",
      demo: "tech-stack",
      example: "Logo strip",
      props: { example: "marks" },
      setProps: { variant: "marks" },
    },
  ],
};
