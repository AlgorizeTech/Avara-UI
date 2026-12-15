import type { PageVariants } from "./types";

/**
 * Particle canvas: 2 looks, each its own registry item (`particle-canvas` for
 * the repel particles, `wordmark-glow-canvas` for the wordmark). The old
 * `variant="wordmark-glow"` still works but installs both. Claims come from
 * src/app/docs/[framework]/particle-canvas/page.mdx.
 */
export const particleCanvas: PageVariants = {
  slug: "particle-canvas",
  intro: "A 2D canvas that turns text into thousands of interactive particles in your theme colour, in two looks: particles that scatter from the pointer, or a bottom-aligned wordmark banner with a glow.",
  gotchas: [
    "Each look is its own item (`particle-canvas` renders `ParticleCanvas`, `wordmark-glow-canvas` renders `WordmarkGlowCanvas`): install only the one the user picks. The old `variant=\"wordmark-glow\"` on `ParticleCanvas` still works but installs both.",
    "The text comes from the `content` prop in both looks.",
  ],
  variants: [
    {
      id: "repel",
      label: "Text particle repel",
      summary: "The text is made of dots that scatter away from the pointer and spring back to their positions.",
      bestFor: ["a hero or showcase where a headline word should react to the cursor or touch"],
      avoidIf: ["you want a quiet, static wordmark"],
      traits: ["thousands of particles", "pointer repulsion", "touch support"],
      item: "particle-canvas",
      demo: "particle-canvas",
      example: "Text Particle Repel",
      props: { variant: "repel", content: "AlgorizeTech" },
    },
    {
      id: "wordmark-glow",
      label: "Wordmark glow",
      summary: "A bottom-aligned wordmark whose letters spring in on scroll, with a glow inside them that follows the cursor.",
      bestFor: ["a large wordmark along the bottom of a page or footer area"],
      avoidIf: ["you want the text itself to break apart under the pointer"],
      traits: ["bottom-aligned banner", "scroll-triggered spring letters", "theme-colour letters", "glow only inside the letters", "light follows the pointer"],
      item: "wordmark-glow-canvas",
      demo: "particle-canvas",
      example: "Wordmark Glow Canvas",
      props: { variant: "wordmark-glow", content: "AlgorizeTech" },
    },
  ],
};
