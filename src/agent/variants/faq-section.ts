import type { PageVariants } from "./types";

/**
 * FAQ section: 2 layouts, each its own registry item (`faq-section`, `faq-two-column`). Claims come from
 * src/app/docs/[framework]/faq-section/page.mdx.
 */
export const faqSection: PageVariants = {
  slug: "faq-section",
  intro: "An animated FAQ section with an expandable question accordion, in two layouts.",
  gotchas: [
    "Each layout is its own item: install `faq-section` for the homepage layout or `faq-two-column` for the support layout, never both. `variant=\"two-column\"` on `faq-section` is a deprecated forward to `faq-two-column`.",
  ],
  variants: [
    {
      id: "homepage",
      label: "Homepage FAQ",
      summary: "A section header with a pill badge, an expandable question accordion and an interactive nature photography canvas.",
      bestFor: ["a landing page FAQ that should feel like part of the page's design"],
      avoidIf: ["you have no photography for the canvas"],
      traits: ["pill badge", "accordion", "photography canvas"],
      item: "faq-section",
      demo: "faq-section",
      example: "1. Homepage FAQ Section",
    },
    {
      id: "two-column",
      label: "Two-column support FAQ",
      summary: "A sticky left-hand headline with a support team contact card beside the question list.",
      bestFor: ["a support or help page with many questions and a person to contact"],
      avoidIf: ["you have only a few questions", "you have no support contact to show"],
      traits: ["sticky headline column", "support contact card", "accordion"],
      item: "faq-two-column",
      demo: "faq-section",
      example: "2. Two-Column Support FAQ",
      props: { variant: "two-column" },
    },
  ],
};
