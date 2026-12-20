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
export type ImagePreviewSpec = {
  image: string;
  /** The same shot taken in dark mode. Shown instead of `image` when the site is dark. */
  imageDark?: string;
  alt: string;
  /** Shrinks the image inside its card (0.9 = 10% narrower). */
  scale?: number;
};

/** What a card's preview panel can show. */
export type PreviewSpec = CatalogPreviewSpec | ImagePreviewSpec;

/** Slugs whose docs page shows a demo registered under a different name. */
export const PREVIEW_NAME_OVERRIDES: Record<string, string> = {
  "audio-player": "audio-player-arc",
  "auth-forms": "login-form-ribbon-drift",
  "file-upload": "upload",
  "counter-section": "counter-scrub-cards",
  footer: "footer-animora",
  reviews: "reviews-chamfer",
  sidebar: "sidebar-categorized",
  "top-destinations": "destination-bento",
  waitlist: "waitlist-eclipse",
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
/** A desktop stage, for components whose layout changes below `lg`. Every website section uses it. */
const LARGE_WIDTH = 1280;

/** Per-slug width, props or a card-specific scene; everything else uses the demo as is. */
const OVERRIDES: Record<string, Partial<CatalogPreviewSpec>> = {
  "action-buttons": {
    // A card-only scene: nine buttons in three even rows.
    component: lazyRetry(() => import("./catalog-scenes/ActionButtonsScene")),
    width: 760,
  },
  "agent-graph": { width: 1100 },
  // The 3D product card is the demo's first face; a narrow stage keeps it large in the card.
  "tilted-card": { width: 420, props: { face: "depth-product" } },
  "animated-list": { width: 640 },
  // The headline clips itself at its container, so it needs a stage wide enough to hold it.
  "animated-typography": { width: 800 },
  piano: { width: LARGE_WIDTH },
  // Desktop layouts: these switch to a mobile arrangement below `lg`, so they are laid out on a large stage.
  "api-playground": { width: LARGE_WIDTH },
  "data-grid": { width: LARGE_WIDTH },
  "fleet-tracker": { width: LARGE_WIDTH },
  "glass-panel": { width: LARGE_WIDTH },
  "image-wall": { width: LARGE_WIDTH },
  "infrastructure-topology": { width: LARGE_WIDTH },
  "kanban-board": { width: LARGE_WIDTH },
  map: { width: LARGE_WIDTH },
  "qr-code-generator": { width: LARGE_WIDTH },
  "radial-orbital-timeline": { width: LARGE_WIDTH },
  resizable: { width: LARGE_WIDTH },
  table: { width: LARGE_WIDTH },
  "user-graph": { width: LARGE_WIDTH },
  "apple-select": { width: 640 },
  // The ribbon-drift panel is hidden below `lg`, so the login needs the large stage.
  "auth-forms": {
    width: LARGE_WIDTH,
    props: {
      heading: "Welcome back",
      lead: "Sign in to review your candidates, screening answers and interview recordings in one place.",
      image:
        "https://res.cloudinary.com/dygyhxplr/image/upload/v1791725870/upload/update27-2-1791725870473.webp",
    },
  },
  "image-viewer": { width: LARGE_WIDTH, props: { variant: "viewer", defaultImage: 2 } },
  newsletter: { width: LARGE_WIDTH, props: { variant: "portraits", rounded: true } },
  pricing: { props: { layout: "engagement" } },
  "not-found": { props: { variant: "broken-link" } },
  error: { props: { variant: "unplugged" } },
  "video-accordion": {
    // The docs demo streams four large clips; the scene shows the posters only, and hovers the second rail.
    component: lazyRetry(() => import("./catalog-scenes/VideoAccordionScene")),
    width: LARGE_WIDTH,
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
    imageDark: "/assets/previews/folder-cards-dark.webp",
    alt: "Three folder cards: a photograph in a thick frame with a folder-tab panel holding the number and title.",
  },
  "animated-timeline-cable": {
    image: "/assets/previews/animated-timeline-cable.webp",
    imageDark: "/assets/previews/animated-timeline-cable-dark.webp",
    alt: "The cable timeline: dated cards on a centre playhead, the current one in front.",
  },
  "avatar-stack-shift": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: 420,
    props: {
      demo: "avatar-stack",
      // The tooltip is portalled to the page, so it stays off in a card; the faces still shift.
      demoProps: { example: "avatar-group", showTooltip: false, max: 4 },
      steps: [{ at: 900, selector: "[data-slot=avatar-container]", index: 1, hover: true }],
      minHeight: 0,
    },
  },
  "card-stack-fan": { component: registered("card-stack"), width: LARGE_WIDTH, props: { example: "fan" } },
  "counter-scale-picker": { component: registered("scale-picker"), width: 520 },
  "invoice-default": {
    image: "/assets/previews/invoice-default.webp",
    imageDark: "/assets/previews/invoice-default-dark.webp",
    alt: "The default invoice: a sheet with the sender, the customer, line items and totals, at desktop width.",
  },
  "magic-bento-workspace": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: LARGE_WIDTH,
    props: {
      demo: "magic-bento",
      steps: [],
      minHeight: 0,
      // The search card closes the docs demo; the catalog shows the grid without it.
      className: "[&_[class*='lg:col-span-4']:has(input)]:hidden",
    },
  },
  "masonry-grid-compact": { component: registered("masonry-grid"), width: LARGE_WIDTH, props: { variant: "compact" } },
  "mobile-mockup-iphone-14": { component: scene(() => import("./catalog-scenes/MobileMockupScene")), width: 420 },
  "scroll-split-cards-split": {
    image: "/assets/previews/scroll-split-cards.webp",
    imageDark: "/assets/previews/scroll-split-cards-dark.webp",
    alt: "The scroll split cards mid-scroll: the panorama has split into three cards with a 4px gap.",
  },
  "secure-envelope-invite": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: 640,
    // The card slides out of the sleeve on hover, so the scene hovers it.
    props: { demo: "secure-envelope", demoProps: { preset: "custom" }, steps: [{ at: 900, hover: true }], minHeight: 0 },
  },
  "timeline-inset": {
    component: registered("timeline"),
    width: 640,
    props: { layout: "left", variant: "inset", data: "releases", filterable: true, expand: "single" },
  },
  "wallet-interactive": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: 520,
    props: {
      demo: "wallet",
      demoProps: {
        overallBalance: "$89,000.00",
        overallLabel: "Overall Balance",
        revealText: "Reveal balance",
        concealText: "Conceal balance",
      },
      // Hovering the wallet fans its cards out.
      steps: [{ at: 900, selector: "div.group.cursor-pointer", hover: true }],
      minHeight: 0,
    },
  },

  // The hero slug's demo is the generic one; the card shows the fashion hero, "Daring designs".
  "hero-daring-designs": { component: registered("fashion-hero"), width: LARGE_WIDTH, props: { rounded: true } },
  "product-details-pro-floating-card": {
    image: "/assets/previews/product-details-pro-floating-card.webp",
    imageDark: "/assets/previews/product-details-pro-floating-card-dark.webp",
    alt: "The pro floating product card: gallery, details and purchase options in one rounded card, at desktop width.",
  },
  "profile-page-split": {
    image: "/assets/previews/profile-page-split.webp",
    imageDark: "/assets/previews/profile-page-split-dark.webp",
    alt: "The split profile page: the identity column beside the overview column.",
  },
  "hover-peek-chatbot": {
    image: "/assets/previews/hover-peek-chatbot.webp",
    imageDark: "/assets/previews/hover-peek-chatbot-dark.webp",
    alt: "The chatbot hover peek: the popup open under the link with a question sent and the assistant's answer.",
  },
  "navbar-mega-nav": {
    image: "/assets/previews/navbar-mega-nav.webp",
    imageDark: "/assets/previews/navbar-mega-nav-dark.webp",
    alt: "The e-commerce mega nav with the Protein menu open: product cards, goal chips and a promo card.",
  },
  "dashboard-logistics": {
    image: "/assets/previews/dashboard-logistics.webp",
    imageDark: "/assets/previews/dashboard-logistics-dark.webp",
    alt: "The logistics overview dashboard: sidebar, order stats, package details, speed gauge, order timeline and route map.",
  },
  "support-ticket-workspace": {
    image: "/assets/previews/support-ticket-workspace.webp",
    imageDark: "/assets/previews/support-ticket-workspace-dark.webp",
    alt: "The support dashboard ticket workspace with a conversation selected: thread, reply box and contact details.",
  },
  "ai-chat-workspace": { component: registered("ai-chat-workspace"), width: LARGE_WIDTH },
  "cart-drawer": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: LARGE_WIDTH,
    // The cart lays its layer out with `fixed`; inside the card it is pinned to the card instead.
    props: {
      demo: "cart",
      steps: [{ at: 900 }],
      minHeight: 640,
      // The cart's own root is `relative`, so it goes static for the layer to pin to the card.
      className: "[&_.relative.justify-center]:static! [&_.fixed]:absolute! [&_.fixed>div:last-child]:h-full!",
    },
  },
  "data-table-team": {
    image: "/assets/previews/data-table-team.webp",
    imageDark: "/assets/previews/data-table-team-dark.webp",
    alt: "The team members data table: avatars, roles, status badges and monthly revenue per row.",
  },
  "cursor-animation-frosted-disc": {
    image: "/assets/previews/cursor-frosted-disc.webp",
    imageDark: "/assets/previews/cursor-frosted-disc-dark.webp",
    alt: "The frosted disc cursor grown over the word Design, blending with the text beneath it.",
  },
  "guest-morph-open": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: 640,
    props: { demo: "guest-morph", steps: [{ at: 900 }], minHeight: 0 },
  },
  "mailbox-split": {
    image: "/assets/previews/mailbox-split.webp",
    imageDark: "/assets/previews/mailbox-split-dark.webp",
    alt: "The split mailbox at desktop width: the message list beside an open message.",
  },
  "particle-canvas-repel": {
    image: "/assets/previews/particle-canvas.webp",
    imageDark: "/assets/previews/particle-canvas-dark.webp",
    alt: "The particle canvas with the pointer at its centre, the particles pushed away from it.",
  },
  "profile-card-aurora": {
    image: "/assets/previews/profile-card-aurora.webp",
    imageDark: "/assets/previews/profile-card-aurora-dark.webp",
    alt: "The aurora profile card: a pastel cover, the avatar, name and role, and a follow button.",
  },
  "range-slider-price": { component: registered("range-slider"), width: 520, props: { variant: "price" } },
  "scroll-stack-pile": {
    image: "/assets/previews/modern-scroll-stack.webp",
    imageDark: "/assets/previews/modern-scroll-stack-dark.webp",
    alt: "The modern scroll stack after the scroll has finished: the cards piled on top of each other.",
  },

  "carousel-3d": { component: registered("carousel-3d"), width: 720 },
  "carousel-photo-ring": { component: registered("orbit-carousel"), width: 900 },
  "carousel-radial": { component: registered("carousel"), width: 720, props: { carouselType: "radial" } },
  "chart-donut": { component: registered("chart"), width: 560, props: { type: "donut" } },
  "chat-application": {
    image: "/assets/previews/chat-app.webp",
    imageDark: "/assets/previews/chat-app-dark.webp",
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
  "falling-tags-arena": { component: registered("falling-tags"), width: 720, props: { variant: "soft" } },
  "data-maps-density-dots": {
    component: registered("world-map"),
    width: 720,
    props: { variant: "dots", mapId: "map-dots" },
  },
  "flavour-carousel": { component: registered("flavour-carousel"), width: LARGE_WIDTH },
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
  "kbd-cheat-sheet": { component: registered("kbd"), width: 560, props: { example: "sheet" } },
  "copy-button-snippet": { component: registered("copy-button"), width: 560, props: { example: "snippet" } },
  "theme-switcher-day-night": { component: registered("theme-switcher"), width: 420, props: { variant: "day-night" } },
  "calendar-cash": {
    image: "/assets/previews/cash-calendar.webp",
    imageDark: "/assets/previews/cash-calendar-dark.webp",
    alt: "The cash calendar: a month grid with a daily amount under each date.",
  },
  "color-picker-studio": { component: scene(() => import("./catalog-scenes/ColorPickerScene")), width: 480 },
  "date-picker-inline": { component: scene(() => import("./catalog-scenes/DatePickerScene")), width: 360 },
  "date-range-picker-inline": { component: scene(() => import("./catalog-scenes/DateRangePickerScene")), width: 760 },
  "form-multi-step": { component: registered("form"), width: 560, props: { demoType: "steps" } },
  "input-soft": { component: registered("input"), width: 480, props: { variant: "soft" } },
  "select-searchable": {
    image: "/assets/previews/select-searchable.webp",
    imageDark: "/assets/previews/select-searchable-dark.webp",
    alt: "A searchable select, open, with its first option under the pointer.",
  },
  "stepper-update": {
    image: "/assets/previews/stepper-update.webp",
    imageDark: "/assets/previews/stepper-update-dark.webp",
    alt: "The update-information stepper on its first step, at desktop width.",
    scale: 0.9,
  },
  "wizard-focus": { component: registered("wizard"), width: 800, props: { flow: "focus" } },
  "breadcrumb-truncated": { component: registered("breadcrumb"), width: 600, props: { variant: "classic", isLongPath: true, maxItems: 4 } },
  "command-palette-nested": { component: registered("command-palette"), width: 640, props: { variant: "nested" } },
  "context-menu-full": {
    image: "/assets/previews/context-menu-full.webp",
    imageDark: "/assets/previews/context-menu-full-dark.webp",
    alt: "A context menu opened on right-click, with labels, shortcuts and a disabled item.",
  },
  // Live, not a shot: the magnification follows the pointer, which a card never has, so it is switched off.
  "dock-terminal": { component: registered("dock"), width: 720, props: { magnification: 46 } },
  "menubar-floating": {
    image: "/assets/previews/menubar-floating.webp",
    imageDark: "/assets/previews/menubar-floating-dark.webp",
    alt: "The floating menubar with its File menu open.",
  },
  "navigation-menu-panels": {
    image: "/assets/previews/navigation-menu-panels.webp",
    imageDark: "/assets/previews/navigation-menu-panels-dark.webp",
    alt: "The navigation menu with the Product dropdown panel open, at desktop width.",
  },
  "pagination-page-select": {
    image: "/assets/previews/pagination-page-select.webp",
    imageDark: "/assets/previews/pagination-page-select-dark.webp",
    alt: "Pagination with a page select, on page 7 of 24.",
  },
  "table-of-contents-reader-card": {
    image: "/assets/previews/toc-reader-card.webp",
    imageDark: "/assets/previews/toc-reader-card-dark.webp",
    alt: "The reader-card table of contents beside a page, at desktop width.",
  },
  "tabs-liquid-folder": {
    image: "/assets/previews/tabs-liquid-folder.webp",
    imageDark: "/assets/previews/tabs-liquid-folder-dark.webp",
    alt: "Tabs with a liquid folder tab that flows between the open panel and the tab row.",
  },
  "split-stepper": {
    image: "/assets/previews/split-stepper.webp",
    imageDark: "/assets/previews/split-stepper-dark.webp",
    alt: "The split stepper at desktop width: steps on one side, a sticky panel on the other.",
  },
  "split-scroll-stepper": {
    image: "/assets/previews/split-scroll-stepper.webp",
    imageDark: "/assets/previews/split-scroll-stepper-dark.webp",
    alt: "The split scroll stepper at desktop width.",
  },
  "alert-inset": { component: scene(() => import("./catalog-scenes/AlertInsetScene")), width: 560 },
  "dialog-invoice": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: 640,
    props: {
      demo: "dialog",
      demoProps: { example: "invoice" },
      // The invoice dialog opens from its button, then the customer picker opens on top of it.
      steps: [{ at: 900 }, { at: 2800, text: "Choose customer" }],
      minHeight: 600,
    },
  },
  "drawer-order": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: 760,
    props: { demo: "drawer", demoProps: { example: "order" }, steps: [{ at: 900 }], minHeight: 560 },
  },
  "loader-grid": { component: scene(() => import("./catalog-scenes/LoaderGridScene")), width: 520 },
  "modal-update": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    // A desktop-sized stage, so the modal sits small in the card like it does on a large screen.
    width: 1200,
    props: { demo: "modal", demoProps: { example: "update" }, steps: [{ at: 900 }], minHeight: 620 },
  },
  "popover-account": {
    component: scene(() => import("./catalog-scenes/OverlayScene")),
    width: 560,
    props: { demo: "popover", demoProps: { example: "account" }, steps: [{ at: 900 }], minHeight: 480 },
  },
  "progress-uploads": { component: registered("progress"), width: 640, props: { example: "uploads" } },
  "skeleton-profile": { component: registered("skeleton"), width: 560, props: { example: "profile" } },
  "sonner-rich-collapsed": { component: scene(() => import("./catalog-scenes/SonnerStackScene")), width: 440 },
  "toast-types": { component: scene(() => import("./catalog-scenes/ToastTypesScene")), width: 440 },
  "tooltip-app-rail": { component: scene(() => import("./catalog-scenes/TooltipRailScene")), width: 420 },
} satisfies Record<string, PreviewSpec>;

export type PreviewVariantKey = keyof typeof PREVIEW_VARIANTS;

/** The variant that stands for a docs page on the all-components grid. */
const SLUG_VARIANT: Record<string, PreviewVariantKey> = {
  accordion: "accordion-inset",
  "animated-timeline": "animated-timeline-cable",
  "avatar-stack": "avatar-stack-shift",
  counter: "counter-scale-picker",
  invoice: "invoice-default",
  "magic-bento": "magic-bento-workspace",
  "masonry-grid": "masonry-grid-compact",
  "mobile-mockup": "mobile-mockup-iphone-14",
  "scroll-split-cards": "scroll-split-cards-split",
  "secure-envelope": "secure-envelope-invite",
  timeline: "timeline-inset",
  wallet: "wallet-interactive",
  alert: "alert-inset",
  dialog: "dialog-invoice",
  drawer: "drawer-order",
  loader: "loader-grid",
  modal: "modal-update",
  popover: "popover-account",
  progress: "progress-uploads",
  skeleton: "skeleton-profile",
  sonner: "sonner-rich-collapsed",
  toast: "toast-types",
  tooltip: "tooltip-app-rail",
  "brand-bridge": "brand-bridge-hub",
  card: "card-folders",
  "card-stack": "card-stack-fan",
  carousel: "carousel-radial",
  chart: "chart-donut",
  chat: "chat-application",
  "chat-bubble": "chat-bubble-conversation",
  collapsible: "collapsible-settings",
  "designs-toolkit": "designs-toolkit-roadmap",
  "falling-tags": "falling-tags-arena",
  "flavour-carousel": "flavour-carousel",
  folder: "folder",
  gallery: "gallery-pill-carousel",
  "kbd": "kbd-cheat-sheet",
  "copy-button": "copy-button-snippet",
  "theme-switcher": "theme-switcher-day-night",
  "calendar": "calendar-cash",
  "color-picker": "color-picker-studio",
  "date-picker": "date-picker-inline",
  "date-range-picker": "date-range-picker-inline",
  "form": "form-multi-step",
  "input": "input-soft",
  "select": "select-searchable",
  "stepper": "stepper-update",
  "wizard": "wizard-focus",
  "breadcrumb": "breadcrumb-truncated",
  "command-palette": "command-palette-nested",
  "context-menu": "context-menu-full",
  "dock": "dock-terminal",
  "menubar": "menubar-floating",
  "navigation": "navigation-menu-panels",
  "pagination": "pagination-page-select",
  "table-of-contents": "table-of-contents-reader-card",
  "tabs": "tabs-liquid-folder",
  "split-stepper": "split-stepper",
  "split-scroll-stepper": "split-scroll-stepper",
  "ai-chat": "ai-chat-workspace",
  cart: "cart-drawer",
  "data-table": "data-table-team",
  "cursor-animation": "cursor-animation-frosted-disc",
  "guest-morph": "guest-morph-open",
  mailbox: "mailbox-split",
  "particle-canvas": "particle-canvas-repel",
  "profile-card": "profile-card-aurora",
  "range-slider": "range-slider-price",
  "modern-scroll-stack": "scroll-stack-pile",
  hero: "hero-daring-designs",
  navbar: "navbar-mega-nav",
  dashboard: "dashboard-logistics",
  "support-dashboard": "support-ticket-workspace",
  "product-details": "product-details-pro-floating-card",
  "profile-page": "profile-page-split",
  "hover-peek": "hover-peek-chatbot",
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
          (group.label === "Website Sections" ? LARGE_WIDTH : DEFAULT_WIDTH),
        props: override?.props,
      };
    }
  }
  return specs;
}

export const CATALOG_PREVIEWS: Record<string, PreviewSpec> = buildPreviews();

/**
 * Every live preview is served from its own page (`/preview-card/<id>`) and
 * shown in an iframe the width of `spec.width`. The component then sees a real
 * desktop window, so viewport media queries and `window.innerWidth` hooks pick
 * the large layout even when the card is on a phone; the card only scales the
 * frame down. Ids are `v-<variant key>` and `s-<slug>`; a slug that shows a
 * variant reuses the variant's frame.
 */
export const PREVIEW_FRAMES: Record<string, CatalogPreviewSpec> = {};
const frameIds = new Map<PreviewSpec, string>();
function addFrames(prefix: string, entries: Record<string, PreviewSpec>) {
  for (const [key, spec] of Object.entries(entries)) {
    if (!("component" in spec) || frameIds.has(spec)) continue;
    frameIds.set(spec, `${prefix}-${key}`);
    PREVIEW_FRAMES[`${prefix}-${key}`] = spec;
  }
}
addFrames("v", PREVIEW_VARIANTS);
addFrames("s", CATALOG_PREVIEWS);

/** The frame id of a live preview. */
export function previewFrameId(spec: CatalogPreviewSpec): string | undefined {
  return frameIds.get(spec);
}
