import type { PageVariants } from "./types";

/**
 * Image compare: 2 looks of one registry item (`image-compare`), chosen with
 * the `variant` prop. Claims come from
 * src/app/docs/[framework]/image-compare/page.mdx.
 */
export const imageCompare: PageVariants = {
  slug: "image-compare",
  intro: "A before-and-after image comparison with a draggable divider and an Original / Enhanced switch. The divider either swings like a rope or glides straight.",
  gotchas: [
    "Both are looks of the one `image-compare` item: install it once and set `variant` from the index.",
    "Both images are cropped to one frame, so they should share an aspect ratio.",
  ],
  variants: [
    {
      id: "elastic",
      label: "Elastic",
      summary: "The divider is a rope: the handle leads, the ends trail and swing back on release.",
      bestFor: ["a playful, premium reveal that invites dragging"],
      avoidIf: ["you want the divider to stay perfectly straight"],
      traits: ["rope divider", "bounce on release", "default look"],
      item: "image-compare",
      demo: "image-compare",
      example: "Elastic",
      props: { variant: "elastic" },
      setProps: { variant: "elastic" },
    },
    {
      id: "plain",
      label: "Plain",
      summary: "A straight divider that glides to the pointer with no swing.",
      bestFor: ["precise comparisons such as retouching or UI before and after"],
      avoidIf: ["you want the divider to feel physical"],
      traits: ["straight divider", "soft glide"],
      item: "image-compare",
      demo: "image-compare",
      example: "Plain",
      props: { variant: "plain" },
      setProps: { variant: "plain" },
    },
  ],
};
