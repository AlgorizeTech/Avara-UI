import type { ComponentType, LazyExoticComponent } from "react";

import { navigation } from "@/constants/navigation";
import { lazyRetry } from "@/preview/lazyRetry";
import { sandboxNames } from "@/preview/names";
import { sandboxRegistry } from "@/preview/registry";

/**
 * Catalog cards that show the REAL component instead of a drawn miniature.
 *
 * - `width`  the width in CSS px the component is laid out at. It is then
 *            measured and scaled down to fit the card whole, centred, never
 *            cropped, so this sets its proportions (a narrower width gives a
 *            taller, more compact layout), not its size on the card.
 * - `props`  passed to the demo, to pick the most telling example.
 */
export type CatalogPreviewSpec = {
  component: LazyExoticComponent<ComponentType<any>>;
  width: number;
  props?: Record<string, unknown>;
};

/**
 * A still image for a component that does not hold up as a live card: one that
 * needs a stage far wider than a card, or an interaction (a chosen
 * conversation, typed messages) to look like itself. Keep it a transparent
 * WebP cropped to what the component paints, so the card's own surface shows
 * around it. It is shown whole, never cropped.
 */
export type ImagePreviewSpec = { image: string; alt: string };

/** What a card's preview panel can show. */
export type PreviewSpec = CatalogPreviewSpec | ImagePreviewSpec;

/** Slugs whose docs page shows a demo registered under a different name. */
export const PREVIEW_NAME_OVERRIDES: Record<string, string> = {
  "auth-forms": "login-form",
  "file-upload": "upload",
  "fleet-tracker": "fleet",
  map: "store-locator",
  navigation: "navigation-menu",
  "qr-code-generator": "qr-code",
  "split-scroll-stepper": "scroll-accordion",
  "support-dashboard": "support",
};

/**
 * Slugs that keep their miniature even inside the live range: demos that open
 * overlays or fixed-position UI over the page, or that are too heavy to run
 * inside a card. Add a slug here when a card's preview misbehaves.
 */
const KEEP_MINIATURE = new Set<string>([]);

/** Component cards are laid out at a compact width; website sections at a desktop one. */
const DEFAULT_WIDTH = 720;
const SECTION_WIDTH = 1200;

/** Per-slug width, props or a card-specific scene; everything else uses the demo as is. */
const OVERRIDES: Record<string, Partial<CatalogPreviewSpec>> = {
  "action-buttons": {
    // A card-only scene: nine buttons in three even rows.
    component: lazyRetry(() => import("./catalog-scenes/ActionButtonsScene")),
    width: 760,
  },
  "agent-graph": { width: 1100 },
  "ai-chat": { width: 760 },
  alert: { width: 560 },
  // The 3D product card is the demo's first face; a narrow stage keeps it large in the card.
  "tilted-card": { width: 420, props: { face: "depth-product" } },
  "animated-list": { width: 640 },
  "animated-timeline": {
    // The docs demo is a scroller a card cannot scroll; this renders the timeline itself.
    component: lazyRetry(() => import("./catalog-scenes/AnimatedTimelineScene")),
    width: 760,
  },
  // The headline clips itself at its container, so it needs a stage wide enough to hold it.
  "animated-typography": { width: 1100 },
  "api-playground": { width: 900 },
  "apple-select": { width: 640 },
  // The split layout is landscape, so it fills a 2:1 card where the stacked form would not.
  "auth-forms": { width: 900, props: { variant: "split" } },
  "modern-scroll-stack": {
    // The docs demo is a scroller that rests on an empty block; this shows the settled stack.
    component: lazyRetry(() => import("./catalog-scenes/ModernScrollStackScene")),
    width: 760,
  },
  // Wide enough for the two-column layout (text beside the image), which is much shorter.
  "split-scroll-stepper": { width: 1200 },
  "video-accordion": {
    // The docs demo streams four large clips; the scene shows the posters only.
    component: lazyRetry(() => import("./catalog-scenes/VideoAccordionScene")),
    width: 760,
  },
};

const registeredDemos = new Set<string>(sandboxNames);

/** A registered demo by name, so a variant that names a missing one fails at build, not as a blank card. */
function registered(name: string): LazyExoticComponent<ComponentType<any>> {
  if (!registeredDemos.has(name)) throw new Error(`catalog-previews: no sandbox demo "${name}"`);
  return sandboxRegistry[name];
}

/** A card-only scene (see catalog-scenes/), for a variant the demo cannot show as is. */
const scene = (load: () => Promise<{ default: ComponentType<any> }>) => lazyRetry(load);

/**
 * The best-looking preview of a component, picked variant by variant. A page
 * with several good ones (Carousel) has several entries; the home page lists
 * them by key, and `SLUG_VARIANT` says which one stands for the page on the
 * all-components grid. Every grid that shows a variant uses this one entry, so
 * a component never looks different from one place to the next.
 */
export const PREVIEW_VARIANTS = {
  "accordion-inset": {
    component: registered("accordion"),
    width: 600,
    props: { variant: "inset", interaction: "single" },
  },
  "brand-bridge-hub": {
    component: scene(() => import("./catalog-scenes/BrandBridgeScene")),
    width: 640,
  },
  "card-folders": {
    image: "/assets/previews/folder-cards.webp",
    alt: "Three folder cards: a photograph in a thick frame with a folder-tab panel holding the number and title.",
  },
  "card-stack-fan": { component: registered("card-stack"), width: 640, props: { example: "fan" } },
  "carousel-3d": { component: registered("carousel-3d"), width: 720 },
  "carousel-photo-ring": { component: registered("orbit-carousel"), width: 900 },
  "carousel-radial": { component: registered("carousel"), width: 720, props: { carouselType: "radial" } },
  "cash-calendar": {
    image: "/assets/previews/cash-calendar.webp",
    alt: "The cash calendar: a month of sales and dues by day, a total card and a list of what is still to collect.",
  },
  "chart-donut": { component: registered("chart"), width: 560, props: { type: "donut" } },
  "chat-application": {
    image: "/assets/previews/chat-app.webp",
    alt: "The chat application: a contact list beside an open conversation of five messages.",
  },
  "chat-bubble-conversation": {
    component: scene(() => import("./catalog-scenes/ChatBubbleScene")),
    width: 520,
  },
  "collapsible-settings": { component: registered("collapsible"), width: 640, props: { layout: "settings" } },
  "designs-toolkit-roadmap": {
    component: scene(() => import("./catalog-scenes/DesignsToolkitRoadmapScene")),
    width: 980,
  },
  "falling-tags-arena": { component: registered("falling-tags"), width: 720 },
  "data-maps-density-dots": {
    component: registered("world-map"),
    width: 720,
    props: { variant: "dots", mapId: "map-dots" },
  },
  "flavour-carousel": { component: registered("flavour-carousel"), width: 1100 },
  folder: { component: registered("folder"), width: 640 },
  "gallery-pill-carousel": {
    component: registered("gallery"),
    width: 900,
    props: { variant: "pill-carousel", autoSlide: true },
  },
  "image-compare-elastic": {
    component: registered("image-compare"),
    width: 720,
    props: { variant: "elastic" },
  },
} satisfies Record<string, PreviewSpec>;

export type PreviewVariantKey = keyof typeof PREVIEW_VARIANTS;

/** The variant that stands for a docs page on the all-components grid. */
const SLUG_VARIANT: Record<string, PreviewVariantKey> = {
  accordion: "accordion-inset",
  "brand-bridge": "brand-bridge-hub",
  card: "card-folders",
  "card-stack": "card-stack-fan",
  carousel: "carousel-radial",
  "cash-calendar": "cash-calendar",
  chart: "chart-donut",
  chat: "chat-application",
  "chat-bubble": "chat-bubble-conversation",
  collapsible: "collapsible-settings",
  "designs-toolkit": "designs-toolkit-roadmap",
  "falling-tags": "falling-tags-arena",
  "flavour-carousel": "flavour-carousel",
  folder: "folder",
  gallery: "gallery-pill-carousel",
};

function buildPreviews(): Record<string, PreviewSpec> {
  const specs: Record<string, PreviewSpec> = {};
  for (const group of navigation) {
    if (group.label !== "Ui Components" && group.label !== "Website Sections") continue;
    for (const child of group.children) {
      if (!child.slug || KEEP_MINIATURE.has(child.slug)) continue;
      const variant = SLUG_VARIANT[child.slug];
      if (variant) {
        specs[child.slug] = PREVIEW_VARIANTS[variant];
        continue;
      }
      const demo = PREVIEW_NAME_OVERRIDES[child.slug] ?? child.slug;
      const override = OVERRIDES[child.slug];
      const component =
        override?.component ??
        (registeredDemos.has(demo) ? sandboxRegistry[demo] : undefined);
      if (!component) continue;
      specs[child.slug] = {
        component,
        width:
          override?.width ??
          (group.label === "Website Sections" ? SECTION_WIDTH : DEFAULT_WIDTH),
        props: override?.props,
      };
    }
  }
  return specs;
}

export const CATALOG_PREVIEWS: Record<string, PreviewSpec> = buildPreviews();
