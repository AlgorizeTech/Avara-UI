import type { PageVariants } from "./types";

/**
 * Not found (404): 4 looks of one registry item (`not-found`), chosen with the
 * `variant` prop. Claims come from
 * src/app/docs/[framework]/not-found/page.mdx.
 */
export const notFound: PageVariants = {
  slug: "not-found",
  intro:
    "A full-page 404 section in six looks: a component wall mosaic, an architectural blueprint, a hyperspace grid, a quantum hologram, a 3D perspective infinite horizon, and an aurora celestial singularity.",
  whenNot: [
    {
      use: "Error",
      slug: "error",
      reason: "for a runtime error page rather than a missing page",
    },
  ],
  gotchas: [
    "Each design is its own item (`not-found-hyperspace`, `not-found-animated-beam`, `not-found-quantum-hologram`, `not-found-kinetic-wireframe`, `not-found-aurora-glass`, `not-found-component-wall`): install only the one the user picks. The old `not-found` item with `variant` still works but installs all six.",
  ],
  variants: [
    {
      id: "component-wall",
      group: "Technical & Modern",
      label: "Component Wall Mosaic 404",
      summary: "A clean, aesthetic 404 mosaic of rounded component screenshots forming the digits 4, 0, 4 without text clutter.",
      bestFor: ["component libraries, design systems, creative portfolios, and visual showcase websites"],
      avoidIf: ["you want a minimalist monochrome CAD blueprint or terminal display"],
      traits: ["screenshot mosaic cards", "404 letterform arrangement", "Cloudinary component screenshots", "clean zero-text look"],
      item: "not-found-component-wall",
      demo: "not-found",
      example: "Component Wall Mosaic 404",
      props: { variant: "component-wall" },
    },
    {
      id: "aurora-glass",
      group: "Atmospheric & Sci-Fi",
      label: "Aurora celestial singularity",
      summary: "Clean cinematic 404 with hyperspace warp light streaks, horizon laser pulse, and an animated portal inside the 0.",
      bestFor: ["modern SaaS, design-led web apps, AI platforms, and animated showcase 404 pages"],
      avoidIf: ["you need a flat zero-shadow blueprint or minimal text-only layout"],
      traits: ["warp light streaks", "animated 0 portal", "horizon laser beam", "clean minimal CTAs"],
      item: "not-found-aurora-glass",
      demo: "not-found",
      example: "Aurora Celestial Singularity 404 (Ultra Animated)",
      props: { variant: "aurora-glass" },
    },
    {
      id: "blueprint",
      group: "Technical & Modern",
      label: "Architectural CAD blueprint",
      summary: "A zero-shadow modular CAD blueprint with a drafting ruler bar, protocol telemetry and a navigation directory.",
      bestFor: ["architecture, engineering and design-led sites"],
      avoidIf: ["you want a playful or cosmic 404"],
      traits: ["blueprint grid", "no shadows", "typographic drafting display", "navigation directory"],
      item: "not-found-animated-beam",
      demo: "not-found",
      example: "Architectural CAD Blueprint 404 (Zero Shadow)",
      props: { variant: "animated-beam-border" },
    },
    {
      id: "spatial-portal",
      group: "Technical & Modern",
      label: "Infinite Horizon Color 404",
      summary: "3D perspective moving grid runway with an animated chromatic 404, mirror reflection, and clean CTAs.",
      bestFor: ["modern SaaS, design-led web apps, developer platforms, and clean uncluttered 404 pages"],
      avoidIf: ["you prefer a flat CAD blueprint or terminal interface"],
      traits: ["3D perspective grid", "color-animated 404", "mirror reflection", "clean CTAs"],
      item: "not-found-kinetic-wireframe",
      demo: "not-found",
      example: "Infinite Horizon Animated Color 404",
      props: { variant: "spatial-portal" },
    },
    {
      id: "hyperspace",
      group: "Atmospheric & Sci-Fi",
      label: "Hyperspace",
      summary: "A celestial cosmic grid backdrop with ambient radial glow, a rotating compass badge and a serif status code.",
      bestFor: ["a classic, atmospheric 404 that fits most tech and product sites"],
      avoidIf: ["your brand is flat and light"],
      traits: ["masked cyber grid", "radial glow", "rotating compass", "customisable shortcuts"],
      item: "not-found-hyperspace",
      demo: "not-found",
      example: "Hyperspace 404 Section",
      props: { variant: "hyperspace" },
    },
    {
      id: "quantum-hologram",
      group: "Atmospheric & Sci-Fi",
      label: "Quantum hologram",
      summary: "A 3D gyroscopic orbital singularity with a chromatic glitch headline, audio frequency bars and HUD brackets.",
      bestFor: ["sci-fi, gaming and showpiece sites where the 404 can be a moment"],
      avoidIf: ["you want a calm, quick-to-read error page"],
      traits: ["3D orbital animation", "chromatic glitch headline", "radar telemetry", "most animated of the three"],
      item: "not-found-quantum-hologram",
      demo: "not-found",
      example: "Quantum Hologram 404 (Advanced Animated)",
      props: { variant: "quantum-hologram" },
    },
  ],
};
