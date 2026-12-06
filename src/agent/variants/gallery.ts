import type { PageVariants } from "./types";

/**
 * Gallery: 6 interactive layouts of one registry item (`gallery`), chosen with
 * the `variant` prop. Claims come from
 * src/app/docs/[framework]/gallery/page.mdx.
 */
export const gallery: PageVariants = {
  slug: "gallery",
  intro: "A visual showcase in five interactive layouts: a 3D photo orbit, a circular reel dial, a layered pill carousel, a curved arc carousel and a 3D video sphere.",
  whenNot: [
    {
      use: "Image Viewer",
      slug: "image-viewer",
      reason: "for one image at a time with zoom, a slider or a thumbnail strip rather than a showcase",
    },
  ],
  gotchas: [
    "All five are looks of the one `gallery` item: install it once and set `variant` from the index.",
    "Each look takes its own item shape: the reel `{ id, name, category, description, image }`, the pill carousel `{ id, image, tooltipText, link }`, the arc carousel `{ id, image, title, subtitle, link }` and the sphere `{ id, type, src, poster, title, description, link }`.",
  ],
  variants: [
    {
      id: "orbit-gallery",
      label: "Orbit gallery",
      group: "Revolving 3D",
      summary: "Photo cards revolve on a 3D circular ring; one full revolution takes `duration` seconds.",
      bestFor: ["a travel, nature or portfolio photo showcase with a hero moment"],
      avoidIf: ["you have only a few photos, since the ring spaces the cards evenly around"],
      traits: ["3D ring", "any number of cards", "accent colour or theme", "default look"],
      item: "gallery",
      demo: "gallery",
      example: "Orbit Gallery",
      props: { variant: "orbit-gallery" },
      setProps: { variant: "orbit-gallery" },
    },
    {
      id: "circular-reel",
      label: "Circular reel",
      group: "Revolving 3D",
      summary: "A scroll-driven circular dial of segmented items that idles in rotation and spins with the wheel or touch.",
      bestFor: ["a set of named items with a category and description, such as projects or services"],
      avoidIf: ["you want visitors to browse by clicking through rather than spinning"],
      traits: ["circular dial", "wheel and touch scroll", "idle rotation", "name, category and description per item"],
      item: "gallery",
      demo: "gallery",
      example: "Circular Reel",
      props: { variant: "circular-reel" },
      setProps: { variant: "circular-reel" },
    },
    {
      id: "video-sphere",
      label: "Video sphere",
      group: "Revolving 3D",
      summary: "Cards of images or video spread over a drifting 3D sphere; far cards blur, and a click can open a video modal.",
      bestFor: ["a showcase that mixes images and video clips"],
      avoidIf: ["you have few items, since a sphere needs many cards to look full"],
      traits: ["3D sphere", "images or videos", "depth blur", "optional video modal"],
      item: "gallery",
      demo: "gallery",
      example: "Video Sphere Gallery",
      props: { variant: "video-sphere" },
      setProps: { variant: "video-sphere" },
    },
    {
      id: "pill-carousel",
      label: "3D pill carousel",
      group: "Grid and carousels",
      summary: "Layered pill-shaped cards in 3D; they slide automatically and a click focuses one, ringed in your accent colour.",
      bestFor: ["a compact image carousel with a tooltip and link per card"],
      avoidIf: ["you need captions beyond a short tooltip"],
      traits: ["layered 3D pills", "auto slide or click-to-focus", "tooltip and link per card"],
      item: "gallery",
      demo: "gallery",
      example: "3D Pill Carousel",
      props: { variant: "pill-carousel", autoSlide: true },
      setProps: { variant: "pill-carousel" },
    },
    {
      id: "arc-carousel",
      label: "Arc carousel",
      group: "Grid and carousels",
      summary: "Cards on a 3D curved arc that drifts on its own and can be dragged and spun with momentum.",
      bestFor: ["a product, collection or project row with a title and subtitle per card"],
      avoidIf: ["it must stay still, or you want a plain grid"],
      traits: ["curved arc from concave to convex", "drag with momentum", "auto-drift (can be turned off)", "title, subtitle and link per card"],
      item: "gallery",
      demo: "gallery",
      example: "Arc Carousel Gallery",
      props: { variant: "arc-carousel", curve: -200 },
      setProps: { variant: "arc-carousel" },
    },
  ],
};
