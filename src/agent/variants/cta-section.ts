import type { PageVariants } from "./types";

/**
 * CTA section: 5 designs, each its own registry item (`cta-section-<design>`).
 * The legacy `cta-section` router item (all designs plus `minimal` and `split`,
 * with its variant aliases) stays published for existing installs, but the docs
 * page has no preview for it, so it is not listed. Claims come from
 * src/app/docs/[framework]/cta-section/page.mdx.
 */
export const ctaSection: PageVariants = {
  slug: "cta-section",
  intro:
    "A closing call-to-action block. Five designs, from a newsletter card with a hanging sponsor tab to a promotional offer card to a mobile app showcase, a scroll-driven portal and a brand scorecard.",
  whenNot: [
    {
      use: "Pricing",
      slug: "pricing",
      reason: "when the next step is choosing a plan and the prices need to be shown",
    },
    {
      use: "Newsletter",
      slug: "newsletter",
      reason: "when the action is an email sign-up",
    },
  ],
  gotchas: [
    "Each design is its own `cta-section-<design>` item: install only the one you want. The developer waitlist is the separate `cta-signup` item.",
  ],
  variants: [
    {
      id: "developer-waitlist",
      group: "Sign-up",
      label: "Developer beta waitlist",
      summary: "A sign-up section for a developer tool beta, in its own `cta-signup` item with no `variant` prop.",
      bestFor: ["a beta or waitlist sign-up for a developer product"],
      avoidIf: ["you want a promotional offer or an app download close"],
      traits: ["sign-up form", "own item"],
      item: "cta-signup",
      demo: "cta-signup",
      example: "Developer tool beta waitlist",
    },
    {
      id: "subscribe-folder",
      group: "Sign-up",
      label: "Subscribe folder",
      summary: "A newsletter card with an email field, a liquid-fill Subscribe button and a logo marquee, under a folder-tab step.",
      bestFor: ["a newsletter or waitlist close with a row of sponsors or customers beneath it"],
      avoidIf: ["there is nothing to put on the tab and you only need a bare form"],
      traits: ["liquid-fill submit button", "folder-tab step with a concave curve", "blur-in copy"],
      item: "cta-section-subscribe-folder",
      demo: "cta-section-subscribe-folder",
      example: "Subscribe Folder",
    },
    {
      id: "offer-showcase",
      group: "Offers and apps",
      label: "Offer showcase",
      summary: "A central promotional offer card with an animated price count-up, flanked by moving image reels.",
      bestFor: ["a launch offer, lifetime deal or limited-time promotion"],
      avoidIf: ["you have no offer or price to promote", "you have no images for the reels"],
      traits: ["animated price count-up", "compare-at price and discount badge", "four moving image reels"],
      item: "cta-section-offer-showcase",
      demo: "cta-section-offer-showcase",
      example: "Offer Showcase",
    },
    {
      id: "tablet",
      group: "Offers and apps",
      label: "Tablet showcase",
      summary: "A headline and two buttons beside a tilted tablet that previews the product, on a soft card.",
      bestFor: ["a SaaS or tool close that should show the product beside the ask"],
      avoidIf: ["you have no product UI to hint at", "you want a bare email box"],
      traits: ["tilted tablet mockup", "primary and outlined buttons", "theme tokens only"],
      item: "cta-section-tablet",
      demo: "cta-section-tablet",
      example: "Tablet Showcase",
    },
    {
      id: "mobile-app",
      group: "Offers and apps",
      label: "Mobile app showcase",
      summary: "An upright Android phone mockup showing your app, with a serif italic highlight in the headline and store buttons.",
      bestFor: ["driving downloads of a mobile app"],
      avoidIf: ["you do not have a mobile app"],
      traits: ["Pixel 8 phone mockup", "App Store and Google Play buttons", "serif italic headline phrase"],
      item: "cta-section-mobile-app",
      demo: "cta-section-mobile-app",
      example: "Mobile App Showcase",
    },
    {
      id: "concentric-portal",
      group: "Interactive experiences",
      label: "Concentric portal",
      summary: "A scroll-driven circular lens that expands, ringed by slowly rotating orbital text.",
      bestFor: ["a memorable closing moment for a launch or event page"],
      avoidIf: ["you want a plain, quick-to-read call to action"],
      traits: ["scroll-scrubbed expansion", "rotating text orbits", "monospace orbit text"],
      item: "cta-section-concentric-portal",
      demo: "cta-section-concentric-portal",
      example: "Concentric Portal",
    },
    {
      id: "brand-pillars",
      group: "Interactive experiences",
      label: "Brand pillars",
      summary: "An interactive scorecard of brand pillars with live progress meters that recalculate as you choose.",
      bestFor: ["agencies and services that want to show what they offer before the ask"],
      avoidIf: ["you want a single headline and button"],
      traits: ["interactive pillars", "live score recalculation", "accent colour", "the original default design"],
      item: "cta-section-brand-pillars",
      demo: "cta-section-brand-pillars",
      example: "Brand Pillars",
    },
  ],
};
