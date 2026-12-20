import type { PageVariants } from "./types";

/**
 * Component wall: 5 designs, each its own registry item (no `layout` prop to
 * set). The edge-to-edge wall with no copy moved to its own page,
 * `portfolio-showcase`, on 2026-11-09. Claims come from
 * src/app/docs/[framework]/component-wall/page.mdx.
 */
export const componentWall: PageVariants = {
  slug: "component-wall",
  intro:
    "A landing hero for a library or product: a wall of screenshot cards that a camera glides across, with an install command that follows the card it lands on. Five designs, each its own install.",
  whenNot: [
    {
      use: "Portfolio Showcase",
      slug: "portfolio-showcase",
      reason: "for an edge-to-edge draggable wall with no copy over it, where the wall itself is the content",
    },
  ],
  gotchas: [
    "Each design is its own registry item; install only the one you want. They share one engine, `ui-component-wall-kit`.",
  ],
  variants: [
    {
      id: "center",
      group: "Centred copy",
      label: "Centred copy between two walls",
      summary: "The copy sits in the middle with a wall of cards on each side; two cameras take turns gliding to a card.",
      bestFor: ["a library or product launch hero that wants the copy centred and the product shown on both sides"],
      avoidIf: ["you want the copy on one side only"],
      traits: ["two walls", "auto-sliding cameras", "install line follows the card", "uses the `component-wall` item"],
      item: "component-wall",
      demo: "component-wall",
      example: "Build interactive interfaces",
      props: { interval: true, intervalTime: 5500, draggable: false, highlightFocus: true },
    },
    {
      id: "persistent-background",
      group: "Centred copy",
      label: "Centred with walls behind the copy",
      summary: "The centred hero with the walls kept behind the copy on every screen, still and draggable.",
      bestFor: ["a hero where the screenshots are atmosphere behind the copy, on phones too"],
      avoidIf: ["you want phones to show a clean hero with no wall"],
      traits: ["walls behind the copy on all screens", "draggable", "cameras held still"],
      item: "component-wall-persistent-background",
      demo: "component-wall-persistent-background",
      example: "Centred with persistent background",
      props: { interval: false, draggable: true, highlightFocus: true },
    },
    {
      id: "clean-mobile",
      group: "Other layouts",
      label: "Centred, walls hidden on phones",
      summary: "The centred hero with the walls hidden below lg, so phones show only the copy and tools.",
      bestFor: ["a hero that must stay light and fast on phones while desktop keeps both walls moving"],
      avoidIf: ["phones should still show the screenshots"],
      traits: ["two walls on desktop", "no wall below lg", "draggable"],
      item: "component-wall-clean-mobile",
      demo: "component-wall-clean-mobile",
      example: "Clean mobile view (no background animation)",
      props: { interval: true, intervalTime: 5500, draggable: true, highlightFocus: true },
    },
    {
      id: "single-background",
      group: "Other layouts",
      label: "One full-width background wall",
      summary: "One full-width wall behind the centred copy, hidden below lg.",
      bestFor: ["a cinematic hero with a single backdrop of screenshots"],
      avoidIf: ["you want a wall on each side of the copy"],
      traits: ["one background wall", "no wall below lg", "draggable"],
      item: "component-wall-single-background",
      demo: "component-wall-single-background",
      example: "Clean mobile view with single full-width background wall",
      props: { interval: true, intervalTime: 5500, draggable: true, highlightFocus: true },
    },
    {
      id: "split",
      group: "Other layouts",
      label: "Copy beside one wall",
      summary: "The copy on the left and a single wall filling the right, fading in under the copy.",
      bestFor: ["a conventional two-column hero with the wall as the visual"],
      avoidIf: ["you want the copy centred"],
      traits: ["one wall", "one camera", "wall becomes a band under the copy on small screens"],
      item: "component-wall-split",
      demo: "component-wall-split",
      example: "Copy beside the wall",
      props: { interval: true, intervalTime: 5500, draggable: false, highlightFocus: true },
    },
  ],
};
