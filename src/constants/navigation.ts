import { docsHref, type Framework } from "@/lib/framework";

/**
 * Navigation stores the page slug, never a full href.
 *
 * Docs live under `/docs/<framework>/<slug>`, so a stored href would pin every
 * entry to one framework and quietly send a reader back to it. Consumers compose
 * with `docsHref(framework, slug)` instead, and match active state on the slug —
 * see src/lib/framework.ts.
 */
export type NavigationChild = {
  label: string;
  /** Path below the framework segment, e.g. "accordion" or "counter". */
  slug?: string;
  href?: string;
  /**
   * Small tag after the label. `"New"` and `"Updated"` are time-limited: pair
   * them with `addedOn` / `updatedOn` and they disappear on their own after
   * BADGE_DAYS. Any badge without a date stays until it is removed by hand.
   */
  badge?: string;
  /** The day the page shipped, "YYYY-MM-DD". Drives the `"New"` badge's expiry. */
  addedOn?: string;
  /** The day the page last changed, "YYYY-MM-DD". Drives the `"Updated"` badge's expiry. */
  updatedOn?: string;
  /**
   * Extra search terms for the command palette, which otherwise indexes nothing
   * but the label. Needed where a page is known by names its label does not
   * contain — "Auth Forms" is what a reader searching "login" or "sign up" is
   * looking for, and neither word appears in the label or the slug.
   */
  keywords?: string[];
  /** Separate installations the page offers; set only when there are two or more. */
  previews?: number;
  children?: NavigationChild[];
};

export type NavigationItem = {
  label: string;
  children: NavigationChild[];
};

/**
 * The link for a navigation entry.
 *
 * `slug` is the normal case and follows the reader's framework. `href` is the
 * escape hatch for anything that is not a framework-scoped docs page — an
 * external link, or a path outside `/docs/<framework>/`. An entry carrying
 * neither is inert rather than a broken link.
 */
export const navHref = (
  // Structural on purpose: the search registry carries the same two link fields
  // under a different shape, and there is no reason for it to grow a `label`
  // just to reuse this.
  item: { slug?: string; href?: string },
  framework: Framework,
) => (item.slug ? docsHref(framework, item.slug) : (item.href ?? "#"));

/** How long a page keeps its "New" / "Updated" badge after `addedOn` / `updatedOn`. */
export const BADGE_DAYS = 7;

/**
 * The clock the "New" badges are judged against. The site is a static export
 * and every consumer reads `navigation` at module scope, so this has to be one
 * value shared by the server and the client bundle — the build time, stamped
 * into NEXT_PUBLIC_BUILD_TIME by next.config.ts. A badge therefore expires at
 * the first build after its window closes, and no reader ever sees a badge
 * that the markup they were served did not have.
 */
const badgeClock =
  Date.parse(process.env.NEXT_PUBLIC_BUILD_TIME ?? "") || Date.now();

export const isFreshlyAdded = (date?: string) =>
  !!date && badgeClock - Date.parse(date) < BADGE_DAYS * 24 * 60 * 60 * 1000;

/** Page slug -> live preview count, stamped at build time by next.config.ts. */
const previewCounts: Record<string, number> = JSON.parse(
  process.env.NEXT_PUBLIC_PREVIEW_COUNTS || "{}",
);

const resolveEntries = (items: NavigationItem[]): NavigationItem[] =>
  items.map((group) => ({
    ...group,
    children: group.children.map((child) => {
      const expired =
        (child.badge === "New" && child.addedOn && !isFreshlyAdded(child.addedOn)) ||
        (child.badge === "Updated" && child.updatedOn && !isFreshlyAdded(child.updatedOn));
      const previews = child.slug ? previewCounts[child.slug] : undefined;
      return expired || previews
        ? { ...child, ...(expired && { badge: undefined }), previews }
        : child;
    }),
  }));

const rawNavigation: NavigationItem[] = [
  {
    label: "Getting Started",
    children: [
      { label: "Introduction", slug: "index" },
      {
        label: "Installation",
        slug: "installation",
      },
      { label: "Quick Start", slug: "first-app" },
      { label: "MCP", slug: "mcp" },
      { label: "Agent Skill", slug: "agent-skills" },
      { label: "FAQ", slug: "faq" },
    ],
  },
  // A "Core Features" group used to sit here, linking to 13 inherited Next.js
  // tutorial pages (routing, data fetching, deployment, …). Those documented the
  // framework rather than this library and have been removed, so the commented
  // block went with them — see PRODUCTION-READINESS.md.
  {
    label: "Components",
    children: [
      { label: "All Components", slug: "all-components", badge: "All" },
      { label: "Blocks", slug: "blocks" },
      { label: "GSAP Components", slug: "gsap-components" },
      { label: "Motion Components", slug: "motion-components" },
    ],
  },
  {
    label: "Ui Components",
    children: [
      {
        label: "Accordion",
        slug: "accordion",
        keywords: ["accordion", "faq", "collapsible list", "brand logo", "brand reveal", "logo showcase", "client logos"],
      },
      { label: "Action Button", slug: "action-buttons", keywords: ["action button", "async button", "waitlist", "hold to confirm", "star button", "follow button", "split button", "add to cart", "payment button", "download button", "slide to confirm"] },
      { label: "Agent Graph", slug: "agent-graph" },
      { label: "Ai-Chat", slug: "ai-chat", badge: "Updated", updatedOn: "2026-12-30" },
      { label: "Alert", slug: "alert" },
      { label: "Animated List", slug: "animated-list" },
      { label: "Animated Number", slug: "animated-number" },
      { label: "Animated Timeline", slug: "animated-timeline" },
      {
        label: "Animated Typography",
        slug: "animated-typography",
        keywords: ["rotating text", "rotating words", "word rotator", "typewriter", "text entrance", "letter animation", "kinetic typography", "text effects"],
      },
      { label: "Api Playground", slug: "api-playground" },
      { label: "Apple Select", slug: "apple-select" },
      { label: "Audio Player", slug: "audio-player" },
      {
        label: "Avatar Stack",
        slug: "avatar-stack",
        keywords: ["avatar", "avatars", "avatar group", "shift", "faces", "group", "stack", "overlap", "social proof", "people"],
      },
      { label: "Book Flip", slug: "book-flip" },
      {
        label: "Booking Card",
        slug: "booking-card",
        keywords: ["booking", "appointment", "schedule", "calendar", "slots", "time picker", "reservation"],
      },
      {
        label: "Brand Bridge",
        slug: "brand-bridge",
        keywords: ["brand bridge", "integrations", "hub", "logos", "wires", "comets", "particles", "connect"],
      },
      { label: "Breadcrumb", slug: "breadcrumb" },
      { label: "Buttons", slug: "button", keywords: ["control tile", "parameter tile", "shards control", "slide button", "sliding icon button", "text roll button", "icon button", "icon spin button", "icon bounce button", "animated border button", "spinning border button", "border beam button", "laser border button"] },
      {
        label: "Calendar",
        slug: "calendar",
        keywords: ["calendar picker", "date grid", "react-day-picker", "day picker", "cash calendar", "sales calendar", "revenue", "receivables", "due", "payments", "invoices", "cash flow", "events", "scheduler"],
      },
      {
        label: "Card",
        slug: "card",
        badge: "New",
        addedOn: "2026-12-29",
        keywords: ["card", "product card", "project card", "showcase card", "blog card", "article card", "stat card", "shop tile", "boarding pass", "notched", "promo banner"],
      },
      {
        label: "Card Stack",
        slug: "card-stack",
        keywords: ["card stack", "cards", "swipe", "drag", "stack", "discard", "deck", "layered", "card fan", "fan", "looping carousel", "autoplay cards"],
      },
      {
        label: "Carousel",
        slug: "carousel",
        badge: "New",
        addedOn: "2026-12-29",
        keywords: ["curved carousel", "arc carousel", "squircle carousel", "3d carousel", "radial carousel", "marquee carousel", "image carousel", "thumbnail carousel", "hero carousel", "fan carousel", "fluid glass slider", "glass slider", "image slider"],
      },
      { label: "Cart", slug: "cart" },
      {
        label: "Chart",
        slug: "chart",
        keywords: ["chart", "bar", "line", "pie", "donut", "stacked bar", "multi-area", "area", "radar", "metrics overview", "traffic sources", "visitors by country", "gauge", "analytics"],
      },
      { label: "Chat", slug: "chat" },
      { label: "Chat Bubble", slug: "chat-bubble" },
      {
        label: "Circular Text",
        slug: "circular-text",
        keywords: ["circular", "circle", "text", "rotating", "spinning", "badge", "stamp", "textpath", "ring"],
      },
      { label: "Code Block", slug: "code-block" },
      { label: "Collapsible", slug: "collapsible" },
      { label: "Color Picker", slug: "color-picker" },
      {
        label: "Command Palette",
        slug: "command-palette",
        keywords: [
          "command palette",
          "linear",
          "spotlight",
          "search or jump to",
          "ctrl k",
          "cmd k",
          "quick actions",
          "shortcut",
          "nested palette",
          "ask ai",
          "ai search",
          "sub menu",
        ],
      },
      { label: "Components Folder", slug: "design-components-folder" },
      { label: "ContextMenu", slug: "context-menu" },
      { label: "Conversation Timeline", slug: "conversation-timeline" },
      { label: "Copy Button", slug: "copy-button" },
      { label: "Counter", slug: "counter" },
      {
        label: "Cursor Animation",
        slug: "cursor-animation",
        keywords: [
          "cursor",
          "pointer",
          "image trail",
          "label cursor",
          "disc cursor",
          "pixel trail",
          "name tag",
          "magnetic",
          "glow trail",
          "custom cursor",
        ],
      },
      { label: "Data Grid", slug: "data-grid" },
      { label: "Data Table", slug: "data-table", badge: "New", addedOn: "2026-12-13" },
      { label: "Date Picker", slug: "date-picker" },
      { label: "Date Range Picker", slug: "date-range-picker" },
      {
        label: "Designs Toolkit",
        slug: "designs-toolkit",
        keywords: [
          "toolkit",
          "pinned cards",
          "resources",
          "tools",
          "design toolkit",
          "freepik",
          "pinterest",
          "dribbble",
          "pushpin",
          "roadmap",
          "corkboard",
          "milestones",
        ],
      },
      { label: "Dialog", slug: "dialog" },
      { label: "Dock", slug: "dock" },
      { label: "Draggable Card List", slug: "draggable-card-list" },
      { label: "Drawer", slug: "drawer" },
      {
        label: "Falling Tags",
        slug: "falling-tags",
        keywords: [
          "falling tags",
          "physics",
          "gravity",
          "tags",
          "interactive",
          "bounce",
          "skills",
          "stack",
          "throw",
          "drag",
        ],
      },
      { label: "File Upload", slug: "file-upload" },
      { label: "Fleet Tracker", slug: "fleet-tracker" },
      { label: "Floating ContactButton", slug: "floating-contact-button" },
      { label: "Flow Gallery", slug: "flow-gallery" },
      { label: "Flowchart", slug: "flowchart" },
      {
        label: "Folder",
        slug: "folder",
        badge: "Updated",
        updatedOn: "2026-12-13",
        keywords: [
          "folder", "glass folder", "glass folder cards", "frosted glass", "file folder", "files", "archive", "liquid art",
        ],
      },
      { label: "Form", slug: "form" },
      {
        label: "Gallery",
        slug: "gallery",
        keywords: ["gallery", "orbit", "reel", "pill carousel", "arc carousel", "video sphere", "cards", "3d", "revolving"],
      },
      {
        label: "Glass Panel",
        slug: "glass-panel",
        keywords: ["glass", "glassmorphism", "frosted", "aurora", "bento", "panel", "card", "backdrop"],
      },
      { label: "Guest Morph", slug: "guest-morph", badge: "New", addedOn: "2026-11-28", keywords: ["guest", "invite", "rsvp", "event", "people", "pill", "morph", "pending"] },
      { label: "Heart Signal", slug: "heart-signal" },
      { label: "Image Compare", slug: "image-compare" },
      {
        label: "Image Viewer",
        slug: "image-viewer",
        badge: "New",
        addedOn: "2026-12-29",
        keywords: ["image", "viewer", "zoom", "magnifier", "gallery", "product", "e-commerce", "lens", "lightbox", "slider", "mosaic eye"],
      },
      {
        label: "Image Wall",
        slug: "image-wall",
        keywords: ["image", "wall", "carousel", "screenshots", "camera", "zoom", "gallery", "grid", "masonry", "showcase"],
      },
      { label: "Infrastructure Topology", slug: "infrastructure-topology" },
      { label: "Input", slug: "input" },
      { label: "Invoice", slug: "invoice" },
      { label: "Item", slug: "item" },
      { label: "Kanban Board", slug: "kanban-board", badge: "New", addedOn: "2026-12-03" },
      { label: "Kbd", slug: "kbd" },
      { label: "Live Pulse Pill", slug: "live-pulse-pill" },
      { label: "Loader", slug: "loader" },
      { label: "Magic Bento", slug: "magic-bento" },
      {
        label: "Mailbox",
        slug: "mailbox",
        badge: "New",
        addedOn: "2026-12-07",
        keywords: ["mailbox", "mail", "mails", "email", "emails", "e-mail", "inbox", "webmail", "gmail", "outlook", "messages", "message list", "compose", "reply", "folders", "labels", "starred", "archive", "trash", "email client", "mail client", "email dashboard", "support inbox"],
      },
      { label: "Map", slug: "map", badge: "New", addedOn: "2026-12-29", keywords: ["map", "maps", "store", "locator", "property", "route", "dispatch", "coverage", "heat", "incident", "maplibre"] },
      { label: "Marquee", slug: "marquee" },
      { label: "Masonry Grid", slug: "masonry-grid" },
      { label: "Memories Card", slug: "memories-card" },
      { label: "Menubar", slug: "menubar" },
      { label: "Mobile Mockups", slug: "mobile-mockup" },
      { label: "Modal", slug: "modal" },
      {
        label: "Modern Scroll Stack",
        slug: "modern-scroll-stack",
        keywords: [
          "modern scroll stack",
          "scroll stack",
          "service cards",
          "sticky cards",
          "card fan",
          "stacked cards",
          "scroll animation",
        ],
      },
      { label: "Navigation Menu", slug: "navigation", badge: "Updated", updatedOn: "2026-12-07", keywords: ["navigation", "navigation menu", "nav menu", "mega menu", "header", "dropdown", "site nav"] },
      { label: "Network Graph", slug: "network-graph", badge: "Updated", updatedOn: "2026-12-07" },
      { label: "OTP Input", slug: "otp-input", badge: "Updated", updatedOn: "2026-12-08", keywords: ["otp", "one time code", "verification", "2fa", "sms", "email code", "verify"] },
      { label: "Pagination", slug: "pagination", badge: "Updated", updatedOn: "2026-12-08" },
      {
        label: "Particle Canvas",
        slug: "particle-canvas",
        badge: "Updated",
        updatedOn: "2026-12-08",
        keywords: ["particle", "particles", "text particles", "repel", "wordmark", "wordmark glow", "glow", "big text", "footer wordmark"],
      },
      { label: "Playable Piano", slug: "piano" },
      { label: "Popover", slug: "popover", badge: "Updated", updatedOn: "2026-12-08" },
      {
        label: "Profile Card",
        slug: "profile-card", badge: "Updated", updatedOn: "2026-12-08",
        keywords: ["profile card", "creator card", "user card", "aurora", "follow", "bio", "avatar"],
      },
      { label: "Progress", slug: "progress", badge: "Updated", updatedOn: "2026-12-08" },
      { label: "QR Code", slug: "qr-code-generator", badge: "Updated", updatedOn: "2026-12-08" },
      { label: "Radial Orbit", slug: "radial-orbit", badge: "Updated", updatedOn: "2026-12-08" },
      {
        label: "Radio Button",
        slug: "radio-button", badge: "Updated", updatedOn: "2026-12-08",
        keywords: ["radio", "radio button", "radio group", "plan selector", "options", "grid"],
      },
      { label: "Range Slider", slug: "range-slider", badge: "New", addedOn: "2026-12-29", keywords: ["slider", "range", "price", "filter", "volume", "dual", "thumb"] },
      { label: "Resizable", slug: "resizable", badge: "Updated", updatedOn: "2026-12-08" },
      {
        label: "Ribbon Drift",
        slug: "ribbon-drift", badge: "Updated", updatedOn: "2026-12-09",
        keywords: [
          "ribbon drift",
          "ribbon card",
          "marquee ribbon",
          "ambient drift",
          "promo card",
          "showcase card",
          "hero card",
          "drift card",
          "ribbon logos",
          "cross ribbon",
          "brand logos",
          "trusted by",
        ],
      },
      { label: "Scroll Area", slug: "scroll-area", badge: "Updated", updatedOn: "2026-12-08" },
      {
        label: "Scroll Split Cards",
        slug: "scroll-split-cards",
        keywords: [
          "scroll split cards",
          "split cards",
          "scroll cards",
          "triptych",
          "3d flip",
          "scroll animation",
          "panorama split",
        ],
      },
      {
        label: "Scroll Stack",
        slug: "scroll-stack", badge: "Updated", updatedOn: "2026-12-09",
        keywords: ["fan stack", "card cascade", "deal cards", "stacked cards", "scroll stack"],
      },
      {
        label: "Secure Envelope",
        slug: "secure-envelope", badge: "Updated", updatedOn: "2026-12-09",
        keywords: [
          "voucher envelope",
          "folder envelope",
          "smart card envelope",
          "train ticket",
          "secure envelope",
          "envelope",
          "confidential folder",
          "folder",
          "sleeve",
          "card",
          "ticket",
          "boarding pass",
          "coupon",
          "interactive card",
          "slide out",
          "secret",
          "document",
        ],
      },
      { label: "Select", slug: "select", badge: "Updated", updatedOn: "2026-12-08" },
      { label: "Selection Frame", slug: "selection-frame", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Skeleton", slug: "skeleton", badge: "Updated", updatedOn: "2026-12-10" },
      {
        label: "Social Links",
        slug: "social-links", badge: "Updated", updatedOn: "2026-12-10",
        keywords: ["social", "share", "follow", "github", "linkedin", "x", "twitter", "instagram", "youtube", "brand icons"],
      },
      { label: "Sonner", slug: "sonner", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Split Scroll Stepper", slug: "split-scroll-stepper", badge: "Updated", updatedOn: "2026-12-10" },
      { label: "Split Stepper", slug: "split-stepper", badge: "Updated", updatedOn: "2026-12-10" },
      {
        label: "Split-Flap Display",
        slug: "split-flap", badge: "Updated", updatedOn: "2026-12-10",
        keywords: [
          "split-flap",
          "split flap",
          "solari board",
          "flip display",
          "airport board",
          "departure board",
          "railway clock",
          "mechanical flip",
          "ticker",
          "3d flip",
        ],
      },
      { label: "Star Rating", slug: "star-rating", badge: "New", addedOn: "2026-12-03" },
      { label: "Stepper", slug: "stepper", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Table", slug: "table", badge: "Updated", updatedOn: "2026-12-13" },
      { label: "Table of Contents", slug: "table-of-contents", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Tabs", slug: "tabs", badge: "Updated", updatedOn: "2026-12-10" },
      {
        label: "Tech Stack",
        slug: "tech-stack", badge: "Updated", updatedOn: "2026-12-13",
        keywords: ["tech stack", "built with", "tools", "logos", "logo strip", "brands", "technologies", "powered by"],
      },
      { label: "Terminal", slug: "terminal", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Theme Switcher", slug: "theme-switcher", badge: "Updated", updatedOn: "2026-12-10" },
      { label: "Tilted Card", slug: "tilted-card", badge: "Updated", updatedOn: "2026-12-10" },
      { label: "Timeline", slug: "timeline", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Toast", slug: "toast", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Toggle", slug: "toggle", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Toggle Group", slug: "toggle-group", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Tooltip", slug: "tooltip", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "User Graph", slug: "user-graph", badge: "Updated", updatedOn: "2026-12-10" },
      { label: "Verify Badge", slug: "verify-badge", badge: "Updated", updatedOn: "2026-12-09" },
      { label: "Video Accordion", slug: "video-accordion", badge: "Updated", updatedOn: "2026-12-13" },
      { label: "Video Player", slug: "video-player", badge: "Updated", updatedOn: "2026-12-13" },
      {
        label: "Voice Note",
        slug: "voice-note", badge: "Updated", updatedOn: "2026-12-10",
        keywords: [
          "voice note",
          "voice",
          "audio record",
          "hold to record",
          "mic",
          "microphone",
          "speech",
          "waveform",
          "sound",
        ],
      },
      {
        label: "Wallet",
        slug: "wallet",
        badge: "Updated",
        updatedOn: "2026-12-13",
        keywords: [
          "wallet", "cards", "credit card", "fintech", "payment",
          "staggered", "scoop", "reveal balance", "euros", "pounds",
          "emv chip", "interactive", "hover animation",
          "apple wallet", "card stack", "freeze card", "multi-currency", "balance", "wise", "revolut",
          "savings", "pots", "goals", "budget", "monzo", "transfer",
        ],
      },
      { label: "Wizard", slug: "wizard", badge: "Updated", updatedOn: "2026-12-10" },
      { label: "World Map", slug: "world-map", badge: "Updated", updatedOn: "2026-12-10" },
    ],
  },
  {
    label: "Website Sections",
    children: [
      {
        label: "Arc Process",
        slug: "arc-process",
        badge: "Updated",
        updatedOn: "2026-12-20",
        keywords: [
          "process timeline",
          "process stepper",
          "how it works",
          "vertical timeline",
          "scroll timeline",
          "step tabs",
          "onboarding steps",
          "roadmap",
          "arc process",
          "curved process",
          "curved stepper",
          "orbit features",
          "circular timeline",
          "scroll process",
          "why choose us",
          "founder led",
          "milestones",
          "orbit",
        ],
      },
      {
        label: "Comparison Timeline",
        slug: "comparison-timeline",
        badge: "New",
        addedOn: "2026-12-24",
        keywords: [
          "comparison",
          "compare",
          "launch timeline",
          "why choose us",
          "versus",
          "competitors",
          "scroll timeline",
          "time to launch",
          "race",
          "alternatives",
        ],
      },
      {
        label: "Auth Forms",
        slug: "auth-forms", badge: "Updated", updatedOn: "2026-12-16",
        keywords: [
          "login",
          "log in",
          "sign in",
          "signin",
          "register",
          "registration",
          "sign up",
          "signup",
          "auth",
          "authentication",
        ],
      },
      {
        label: "Bento Showcase",
        slug: "bento-showcase",
        keywords: ["bento", "showcase", "marketing", "grid", "marquee", "scroll", "outsourcing", "agency", "landing"],
      },
      {
        label: "Book Appointment",
        slug: "book-appointment", badge: "Updated", updatedOn: "2026-12-16",
        keywords: ["booking", "appointment", "schedule", "calendar", "slots", "doctor", "clinic", "reservation"],
      },
      {
        label: "Component Wall",
        slug: "component-wall",
        keywords: ["hero", "wall", "screenshots", "camera", "zoom", "library", "landing", "showcase", "grid"],
      },
      {
        label: "Portfolio Showcase",
        slug: "portfolio-showcase",
        keywords: ["portfolio", "showcase", "masonry", "infinite canvas", "draggable", "gallery"],
      },
      {
        label: "Dashboard",
        slug: "dashboard", badge: "Updated", updatedOn: "2026-12-17",
        keywords: [
          "dashboard", "admin", "overview", "analytics", "metrics", "kpi",
          "chart", "activity", "feed", "traffic", "sources", "countries",
          "authors", "stats", "greeting", "home", "finance", "wallet", "balance", "savings", "transactions", "logistics", "orders", "shipments", "delivery", "route", "map", "tracking", "speed", "sales", "analytics", "revenue", "heatmap", "gauge", "banking", "bank", "cards", "credit card", "income", "spending limit", "activities", "invoice", "invoices", "billing", "clients", "reminders", "templates", "commerce", "ecommerce", "orders", "profit", "success rate", "barcode", "wallet dashboard", "payment history", "engagement", "pill rail",
        ],
      },
      {
        label: "Counter Section",
        slug: "counter-section", badge: "Updated", updatedOn: "2026-12-16",
        keywords: [
          "counter", "stats", "metrics", "numbers", "kpi",
          "revenue", "satisfaction", "odometer", "ticker", "roll", "blur",
          "social proof", "tabs", "period", "trust strip", "growth", "cards",
        ],
      },
      {
        label: "CTA Section",
        slug: "cta-section",
        keywords: [
          "cta", "call to action", "brand pillars", "pillars", "scorecard",
          "conversion", "marketing", "features", "framer", "services",
          "signup", "sign up", "email capture", "waitlist", "early access", "closing section",
        ],
        badge: "Updated",
        updatedOn: "2026-12-16",
      },
      {
        label: "Flavour Carousel",
        slug: "flavour-carousel",
        keywords: ["carousel", "flavour", "flavor", "matcha", "product", "hero", "cup", "drink", "cart", "picker", "ring"],
      },
      {
        label: "Data Flow",
        slug: "data-flow", badge: "Updated", updatedOn: "2026-12-16",
        keywords: ["data", "flow", "pipeline", "sources", "diagram", "connectors", "ai", "intelligence", "process"],
      },
      {
        label: "Footer",
        slug: "footer",
        badge: "New",
        addedOn: "2026-12-29",
        keywords: [
          "footer", "site footer", "marquee footer", "wordmark footer", "newsletter footer",
          "veloce", "mailora", "animora", "artora", "avara", "marvella", "offgrid", "orbique",
          "template footer", "studio footer", "agency footer", "fashion footer", "dark footer",
        ],
      },
      {
        label: "FAQ Section",
        slug: "faq-section", badge: "Updated", updatedOn: "2026-12-20",
        keywords: [
          "faq",
          "faq section",
          "two column faq",
          "support card",
          "frequently asked questions",
          "accordion",
          "questions",
          "answers",
          "queries",
          "help",
          "support",
          "nature",
          "canvas",
          "veloce faq",
          "template faq",
          "multi open accordion",
        ],
      },
      {
        label: "Error",
        slug: "error", badge: "Updated", updatedOn: "2026-12-20",
        keywords: [
          "error",
          "error section",
          "error page",
          "500",
          "404",
          "exception",
          "crash",
          "something went wrong",
          "terminal",
          "diagnostic",
          "unplugged",
          "illustration",
          "status board",
          "incident",
          "503",
          "maintenance",
          "countdown",
          "error terminal",
        ],
      },
      {
        label: "Not Found",
        slug: "not-found", badge: "Updated", updatedOn: "2026-12-19",
        keywords: [
          "not found",
          "not found section",
          "404",
          "404 page",
          "lost in hyperspace",
          "hyperspace",
          "search 404",
          "broken link",
          "map",
          "missing route",
          "page not found",
        ],
      },
      {
        label: "Hero",
        slug: "hero", badge: "Updated", updatedOn: "2026-12-16",
        keywords: [
          "hero", "landing", "banner", "above the fold",
          "honeycomb", "hexagon", "mosaic", "norway", "travel", "nature",
          "carousel", "slider", "tour", "queue", "glass", "autoplay",
          "fashion", "lookbook", "editorial", "clothing", "store", "tilt",
          "support", "ai", "saas", "saas hero", "connectors", "announcement", "bento", "counter", "cta",
          "veloce", "orbique", "animora", "artora", "wordmark", "marvella", "template", "studio", "agency", "interiors", "video hero",
          "collage", "kindergarten", "school", "photos", "badge", "video", "playful",
          "typing", "typewriter", "bounce", "pet shop", "doctor", "healthcare",
        ],
      },
      {
        label: "Hover Peek",
        slug: "hover-peek",
        keywords: [
          "hover peek",
          "card stack",
          "image peek",
          "typography hover",
          "editorial typography",
          "manifesto",
          "nature deck",
          "hover images",
          "tilted cards",
          "stacking cards",
          "hover popup",
          "hover card",
          "popup newsletter",
          "popup contact",
          "chatbot popup",
          "subscribe",
        ],
        badge: "Updated",
        updatedOn: "2026-12-20",
      },
      {
        label: "Navbar",
        slug: "navbar", badge: "New", addedOn: "2026-12-29",
        keywords: ["navbar", "header", "mega menu", "mega nav", "ecommerce", "store", "cart", "search", "pill navbar", "floating navbar", "saas", "glass", "scroll", "dropdown", "navigation", "top bar"],
      },
      {
        label: "Platform Grid",
        slug: "platform-grid", badge: "Updated", updatedOn: "2026-12-20",
        keywords: ["platform", "grid", "features", "tiles", "bento", "tools", "catalog", "spotlight"],
      },
      {
        label: "Pricing Section",
        slug: "pricing", badge: "Updated", updatedOn: "2026-12-20",
        keywords: ["pricing", "plans", "price cards", "pricing table", "pricing slider", "quote builder", "comparison", "typographic", "dot pattern", "scale", "plans pro", "seats", "billing"],
      },
      {
        label: "Product Details",
        slug: "product-details",
        badge: "New",
        addedOn: "2026-12-29",
        keywords: ["product details", "room details", "modal", "quick view", "amenities", "reserve"],
      },
      {
        label: "Profile Page",
        slug: "profile-page",
        badge: "Updated",
        updatedOn: "2026-12-17",
        keywords: ["profile", "user profile", "profile page", "member", "team", "creator", "portfolio", "cover", "banner", "avatar", "follow", "tabs", "split", "sidebar", "identity", "developer", "maintainer"],
      },
      { label: "Orbital Timeline", slug: "radial-orbital-timeline", badge: "New", addedOn: "2026-12-08" },
      {
        label: "Review Section",
        slug: "reviews",
        badge: "New",
        addedOn: "2026-12-29",
        keywords: ["reviews", "testimonials", "guest favorite", "inset", "spotlight", "bento", "wall of love", "editorial quote", "arc carousel", "staggered marquee", "portrait testimonial", "rating summary", "social posts", "review filter", "marquee", "stacked cards", "logo carousel", "envelope", "loom", "testimonial switcher", "video testimonial"],
      },
      {
        label: "Sidebar Section",
        slug: "sidebar",
        keywords: ["sidebar", "curved", "wave", "rail", "icon rail", "categorized", "workspace switcher", "grouped", "drawer", "collapsible", "upgrade card", "compact", "user card", "theme switch", "light dark", "indicator", "active bar", "promo card", "floating", "pill", "pills", "floating rail", "pill rail"],
        badge: "Updated",
        updatedOn: "2026-12-17",
      },
      {
        label: "Support Dashboard",
        slug: "support-dashboard",
        badge: "Updated",
        keywords: ["support dashboard", "support desk", "helpdesk", "help desk", "ticket", "tickets", "inbox", "sla", "zendesk", "intercom", "customer support", "ai reply", "macros"],
      },
      {
        label: "Blog Details",
        slug: "blog-details", badge: "New", addedOn: "2026-12-24",
        keywords: ["blog", "blog details", "blog post", "article", "single post", "reading progress", "author", "related articles", "sidebar", "breadcrumb", "saas blog"],
      },
      {
        label: "Newsletter",
        slug: "newsletter", badge: "Updated", updatedOn: "2026-12-20",
        keywords: ["newsletter", "subscribe", "signup", "email", "mailing list"],
      },
      {
        label: "Top Destinations",
        slug: "top-destinations",
        badge: "Updated",
        updatedOn: "2026-12-17",
        keywords: [
          "top destinations",
          "destination bento",
          "destination showcase",
          "destinations",
          "travel",
          "marquee",
          "parallax",
          "scroll",
          "cards",
          "tourism",
          "vacation",
          "showcase",
        ],
      },
      {
        label: "Waitlist",
        slug: "waitlist",
        keywords: ["waitlist", "waitlist pass", "referral", "invite", "rewards", "early access", "coming soon", "launch", "countdown", "signup", "email", "pre-launch", "queue"],
        badge: "Updated",
      },
    ],
  },
  {
    label: "Third Party Integration",
    children: [
      {
        label: "Overview",
        slug: "third-party",
        keywords: ["integration", "third party", "library", "ecosystem"],
      },
      {
        label: "Carousels",
        slug: "third-party/carousel",
        keywords: ["embla", "swiper", "slider", "slideshow"],
      },
      {
        label: "Charts",
        slug: "third-party/charts",
        keywords: ["recharts", "chart.js", "chartjs", "graph", "plot"],
      },
      {
        label: "Data Tables",
        slug: "third-party/tables",
        keywords: ["tanstack", "react-table", "ag grid", "aggrid", "datagrid"],
      },
      {
        label: "Gallery & Lightbox",
        slug: "third-party/gallery",
        keywords: [
          "lightbox",
          "photoswipe",
          "react-photo-album",
          "yet another react lightbox",
          "masonry",
        ],
      },
      {
        label: "Select",
        slug: "third-party/select",
        keywords: ["react-select", "select2", "combobox", "autocomplete", "multiselect"],
      },
    ],
  },
];

/** The sidebar tree with time-limited badges and preview counts resolved. */
export const navigation: NavigationItem[] = resolveEntries(rawNavigation);
