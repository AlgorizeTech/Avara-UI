import type { PageVariants } from "./types";

/**
 * Components folder: 2 items over one shared folder scene (`design-folder-scene` installs with
 * either). `design-components-folder` fans out eight component previews you can replace through
 * `cards`; `design-folder-cards` fans out eight photos. Claims come from
 * src/app/docs/[framework]/design-components-folder/page.mdx.
 */
export const designComponentsFolder: PageVariants = {
  slug: "design-components-folder",
  intro:
    "An animated folder that fans out eight cards. Find out whether each card is a miniature component preview with a link, or just a photo.",
  gotchas: [
    "`design-components-folder` takes a `cards` array (id, href, title, subtitle, file, tone, preview); the default cards link to this site's docs, so pass your own or set `disableLinks`.",
    "`design-folder-cards` takes `images` (up to eight URLs) and has no links.",
  ],
  variants: [
    {
      id: "components",
      label: "Components folder",
      summary: "The folder fans out eight component preview cards in little windows, each a link.",
      bestFor: ["a landing page or docs home that shows off a component library"],
      avoidIf: ["you only have photos to show"],
      traits: ["preview cards", "links", "cards array"],
      item: "design-components-folder",
      demo: "design-components-folder",
      example: "Design components folder",
    },
    {
      id: "photos",
      label: "Folder with photo cards",
      summary: "The same folder and motion, with a photo on each of the eight cards.",
      bestFor: ["a gallery, a portfolio or a team page"],
      avoidIf: ["you want cards that link to pages with a title"],
      traits: ["photos", "images array", "no links"],
      item: "design-folder-cards",
      demo: "design-folder-cards",
      example: "Folder cards",
    },
  ],
};
