import type { PageVariants } from "./types";

/**
 * Video accordion (slug `video-accordion`): 2 looks of one registry item
 * (`video-accordion`), chosen with the `variant` prop. Claims come from
 * src/app/docs/[framework]/video-accordion/page.mdx.
 */
export const videoAccordion: PageVariants = {
  slug: "video-accordion",
  intro: "A row of video rails where the hovered or focused one opens with its caption: bare on the page, or in a soft white tray with a frosted caption card.",
  gotchas: [
    "Both are looks of the one `video-accordion` item: install it once and set `variant` (`default` or `tray`).",
    "`autoPlay` (a stories-style reel with a progress bar) is a prop, not a separate look.",
    "Every panel needs a `posterUrl`.",
  ],
  variants: [
    {
      id: "default",
      label: "Rails",
      summary: "Bare video rails on the page: the active one expands with its caption over the footage.",
      bestFor: ["a full-bleed gallery or hero strip over a dark or photographic section"],
      avoidIf: ["you want the reel framed in a card-like shell"],
      traits: ["bare rails", "default look"],
      item: "video-accordion",
      demo: "video-accordion",
      example: "Opened on load",
      props: { defaultActiveId: "wildlife" },
    },
    {
      id: "tray",
      label: "Tray",
      summary: "The rails sit in a soft white shell, and the caption lifts onto a frosted card.",
      bestFor: ["light pages and product tours that want a contained, polished reel"],
      avoidIf: ["the page is dark and the white shell would clash"],
      traits: ["white shell", "frosted caption card"],
      item: "video-accordion",
      demo: "video-accordion",
      example: "Tray",
      props: { variant: "tray", defaultActiveId: "ocean" },
      setProps: { variant: "tray" },
    },
  ],
};
