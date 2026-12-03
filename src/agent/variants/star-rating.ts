import type { PageVariants } from "./types";

/**
 * Star rating: 3 designs in one registry item (`star-rating`), each its own
 * export. Claims come from src/app/docs/[framework]/star-rating/page.mdx.
 */
export const starRating: PageVariants = {
  slug: "star-rating",
  intro: "Star ratings: a picker that collects a score and a note, a review breakdown and a compact score pill.",
  gotchas: [
    "All three are exports of the one `star-rating` item: `RatingPicker`, `RatingSummary` and `RatingChip`. `StarRating` is the row of stars they share.",
  ],
  variants: [
    {
      id: "picker",
      label: "Rating picker",
      summary: "A card: hover to preview a score and its word, click to pick, then add a note and send.",
      bestFor: ["collecting a rating after a booking, order or support chat"],
      avoidIf: ["you only show an existing score"],
      traits: ["half steps", "labels per score", "note and send", "thank-you state"],
      item: "star-rating",
      demo: "star-rating",
      example: "Rating picker",
      props: {"variant": "picker"},
      setProps: {"component": "RatingPicker"},
    },
    {
      id: "summary",
      label: "Rating summary",
      summary: "The average, its stars and a bar per level that fills as the card scrolls into view.",
      bestFor: ["a product or reviews page header"],
      avoidIf: ["you want to collect a rating"],
      traits: ["average score", "distribution bars", "reveals on scroll"],
      item: "star-rating",
      demo: "star-rating",
      example: "Rating summary",
      props: {"variant": "summary"},
      setProps: {"component": "RatingSummary"},
    },
    {
      id: "chip",
      label: "Rating chip",
      summary: "A compact score pill with a star chip, the stars and a count.",
      bestFor: ["product cards and page headers"],
      avoidIf: ["you need the breakdown"],
      traits: ["one pill", "count"],
      item: "star-rating",
      demo: "star-rating",
      example: "Rating chip",
      props: {"variant": "chip"},
      setProps: {"component": "RatingChip"},
    },
  ],
};
