import type { PageVariants } from "./types";

/**
 * Infrastructure topology: one look, no variants. Claims come from
 * src/app/docs/[framework]/infrastructure-topology/page.mdx.
 */
export const infrastructureTopology: PageVariants = {
  slug: "infrastructure-topology",
  intro:
    "A service map: sources and destinations joined to a central gateway by soft animated beams, with a metric switch and per-service status.",
  gotchas: [
    "There is no `variant` prop. Change the services with `nodes`, the tabs with `metrics` and the centre with `hub`.",
  ],
  variants: [
    {
      id: "service-map",
      label: "Service map",
      summary: "Sources on the left, destinations on the right, one gateway between them, with a Traffic, Latency and Errors switch.",
      bestFor: ["an architecture overview", "a status page", "an integration hub"],
      avoidIf: ["you need a diagram you position yourself"],
      traits: ["animated beams", "metric tabs", "status per service", "route highlight"],
      item: "infrastructure-topology",
      demo: "infrastructure-topology",
      example: "Service map",
      props: {},
      setProps: {},
    },
  ],
};
