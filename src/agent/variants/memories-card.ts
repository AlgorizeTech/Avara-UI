import type { PageVariants } from "./types";

/**
 * Memories card: 2 looks of one registry item (`memories-card`), chosen with the
 * `variant` prop. The Motion build is an engine choice, not a look. Claims come
 * from src/app/docs/[framework]/memories-card/page.mdx.
 */
export const memoriesCard: PageVariants = {
  slug: "memories-card",
  intro: "A fanned photo deck with pointer tilt and drag-to-cycle, for galleries, trips and keepsakes, with the caption either under the photo or on it.",
  gotchas: [
    "Both are looks of the one `memories-card` item: install it once and set `variant`.",
    "Each item needs `id`, `title` and `image`; `tag`, `location`, `date` and `description` are optional.",
  ],
  variants: [
    {
      id: "default",
      label: "Caption below",
      summary: "White trays with the title and chips under the photo.",
      bestFor: ["photos that should stay fully visible", "captions with a longer description"],
      avoidIf: ["you want the photo edge to edge with text on it"],
      traits: ["caption under photo", "white tray"],
      item: "memories-card",
      demo: "memories-card",
      example: "Tracking the active card",
    },
    {
      id: "overlay",
      label: "Text on the image",
      summary: "Photo runs edge to edge, with title and chips set on it over a soft blur.",
      bestFor: ["bold, photo-led galleries"],
      avoidIf: ["the photos are busy or low contrast at the bottom"],
      traits: ["edge-to-edge photo", "text overlay"],
      item: "memories-card",
      demo: "memories-card",
      example: "Text on the image",
      props: { variant: "overlay" },
      setProps: { variant: "overlay" },
    },
  ],
};
