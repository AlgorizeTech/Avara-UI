import type { PageVariants } from "./types";

/**
 * Dashboard: one look (`dashboard`). Claims come from
 * src/app/docs/[framework]/dashboard/page.mdx.
 */
export const dashboard: PageVariants = {
  slug: "dashboard",
  intro: "An admin analytics dashboard: period switch, metric tabs, a chart, an activity feed and breakdown panels.",
  whenNot: [
    {
      use: "Support dashboard",
      slug: "support-dashboard",
      reason: "for a helpdesk with tickets rather than analytics",
    },
  ],
  variants: [
    {
      id: "classic",
      label: "Classic admin overview",
      summary: "Period switch, metric tabs, a chart that flips between columns and a trend line, and a filterable activity feed.",
      bestFor: ["a conventional admin or analytics screen"],
      avoidIf: ["you want translucent panes over a backdrop"],
      traits: ["period switch", "metric tabs", "column and trend chart", "activity filter", "gauge and barcode panels"],
      item: "dashboard",
      demo: "dashboard",
      example: "Admin overview",
    },
  ],
};
