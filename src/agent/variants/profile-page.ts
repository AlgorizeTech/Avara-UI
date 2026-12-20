import type { PageVariants } from "./types";

/**
 * Profile page: 2 layouts, each its own registry item. Claims come from
 * src/app/docs/[framework]/profile-page/page.mdx and the two block files.
 */
export const profilePage: PageVariants = {
  slug: "profile-page",
  intro:
    "A person as a page, with Overview, Work and Activity tabs on one sliding pill and a follow button. Two layouts of the same `ProfileData`.",
  gotchas: [
    "The two layouts are separate items (`profile-page` and `profile-page-split`) that take the same `profile` object, so switching later means changing the import, not the data.",
  ],
  variants: [
    {
      id: "cover",
      label: "Cover and tabs",
      summary: "A cover banner with the avatar overlapping it, the follow button and the tabs below, across a full-width page.",
      bestFor: ["a creator, designer or member page that should feel personal and visual"],
      avoidIf: ["the page needs a sticky identity column beside long content"],
      traits: ["cover banner", "overlapping avatar", "single column", "uses the `profile-page` item"],
      item: "profile-page",
      demo: "profile-page",
      example: "Profile page: cover and tabs",
    },
    {
      id: "split",
      label: "Identity column and tabs",
      summary: "One soft card with a white identity card beside the tabs, stacking on a phone.",
      bestFor: ["a developer, maintainer or team-member profile inside an app or dashboard"],
      avoidIf: ["you want a banner image across the top"],
      traits: ["two columns", "sticky sidebar", "no cover image", "uses the `profile-page-split` item"],
      item: "profile-page-split",
      demo: "profile-page-split",
      example: "Profile page split: identity column",
    },
  ],
};
