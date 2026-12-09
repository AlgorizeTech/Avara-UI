import type { PageVariants } from "./types";

/**
 * Table of contents: 3 looks of one registry item (`table-of-contents`), chosen
 * with the `variant` prop. Claims come from
 * src/app/docs/[framework]/table-of-contents/page.mdx.
 */
export const tableOfContents: PageVariants = {
  slug: "table-of-contents",
  intro: "An \"On this page\" outline for long articles, docs and changelogs, with scroll spy and reading progress, in three looks.",
  whenNot: [
    {
      use: "Tabs",
      slug: "vertical-tabs",
      reason: "for switching between panels of content",
    },
    {
      use: "Sidebar",
      slug: "sidebar",
      reason: "for site or app navigation",
    },
  ],
  gotchas: [
    "All three are looks of the one `table-of-contents` item: install it once and set `variant`.",
    "Pass `headings` (each `id` must sit on a heading in the page) or `contentRef` to read them from an element; set `offset` to the height of any sticky header.",
  ],
  variants: [
    {
      id: "tray",
      label: "Tray",
      summary: "A white tray beside the article: a pill glides to the current section and a bar fills as you read.",
      bestFor: ["a docs page with a sticky side column", "long pages where reading progress helps"],
      avoidIf: ["the outline should stay quiet beside editorial text"],
      traits: ["card surface", "gliding pill", "progress bar", "folds into one bar on phones", "default look"],
      item: "table-of-contents",
      demo: "table-of-contents",
      example: "Docs page outline",
      props: { variant: "tray", source: "headings" },
      setProps: { variant: "tray" },
    },
    {
      id: "line",
      label: "Line",
      summary: "No card: a thin track beside the text with one marker that slides to the section you are reading.",
      bestFor: ["a blog post or changelog", "an outline that should stay quiet"],
      avoidIf: ["you want a visible card or panel around the outline"],
      traits: ["no surface", "track and sliding marker", "editorial feel"],
      item: "table-of-contents",
      demo: "table-of-contents",
      example: "Line (blog and changelog)",
      props: { variant: "line", source: "headings" },
      setProps: { variant: "line" },
    },
    {
      id: "well",
      label: "Reader card",
      summary: "The outline on a soft gray rail inside one card, the active row lifting as a white pill, article on white.",
      bestFor: ["an article card with its outline built in", "a reader or help-centre page"],
      avoidIf: ["there is no gray rail panel to place it on"],
      traits: ["draws no surface of its own", "needs a soft gray panel", "reads headings from the page"],
      item: "table-of-contents",
      demo: "table-of-contents",
      example: "Reader card (gray rail, white page)",
      props: { variant: "well", source: "page" },
      setProps: { variant: "well" },
    },
  ],
};
