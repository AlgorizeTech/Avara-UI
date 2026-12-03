import type { PageVariants } from "./types";

/**
 * Falling Tags: 3 looks of one registry item (`falling-tags`), chosen with the
 * `variant` prop. Gravity, bounce and hover time are physics tuning, so they
 * are not separate variants. Claims come from
 * src/app/docs/[framework]/falling-tags/page.mdx.
 */
export const fallingTags: PageVariants = {
  slug: "falling-tags",
  intro: "A physics arena where tags float in, drop under gravity, collide and pile up, and can be grabbed and thrown. The look is a variant: soft, tinted or solid.",
  whenNot: [
    { use: "Tech Stack", slug: "tech-stack", reason: "you want a static strip of tool logos, not a physics toy" },
    { use: "Particle Canvas", slug: "particle-canvas", reason: "you want decorative particles with no collision physics" },
  ],
  gotchas: [
    "All of them are looks of the one `falling-tags` item: install it once and set `variant` from the index.",
    "`gravity`, `bounce` and `hoverDuration` tune the physics, not the design.",
  ],
  variants: [
    {
      id: "soft",
      label: "Soft",
      summary: "White pills with a colour dot on a soft gray arena, with optional Drop again, Scatter and Float controls.",
      bestFor: ["a portfolio skills section", "a calm, premium look"],
      avoidIf: ["the brand needs bold colour blocks"],
      traits: ["white pills", "colour dot", "optional controls", "drag and throw"],
      item: "falling-tags",
      demo: "falling-tags",
      example: "Soft",
      props: {"variant": "soft", "showControls": true},
      setProps: {"variant": "soft"},
    },
    {
      id: "tinted",
      label: "Tinted",
      summary: "Each tag in a pastel of its own, held steady by its label.",
      bestFor: ["a varied, friendly topic cloud"],
      avoidIf: ["you want one consistent colour"],
      traits: ["pastel per tag", "stable hue per label"],
      item: "falling-tags",
      demo: "falling-tags",
      example: "Tinted",
      props: {"variant": "tinted"},
      setProps: {"variant": "tinted"},
    },
    {
      id: "solid",
      label: "Solid",
      summary: "Bold pills in the theme's primary colour and the page foreground, taking turns.",
      bestFor: ["a brand-coloured capability section"],
      avoidIf: ["you want a quiet look"],
      traits: ["primary and foreground pills", "raised shadow", "follows the theme"],
      item: "falling-tags",
      demo: "falling-tags",
      example: "Solid",
      props: {"variant": "solid"},
      setProps: {"variant": "solid"},
    },
  ],
};
