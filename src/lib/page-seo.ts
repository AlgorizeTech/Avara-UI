/**
 * Search titles, descriptions and keywords for every docs page.
 *
 * Built from what the page already says — its sidebar group, its H1, the lead
 * paragraph under the H1 and the registry items it installs — so nothing here
 * can claim more than the page does. See SEO.md for the research behind the
 * patterns.
 *
 *   UI components     Shadcn <Name> Component for React & Tailwind - Avara UI
 *   Website sections  Shadcn <Name> Block for React & Tailwind - Avara UI
 *   Guides and hubs   hand-written below
 *
 * "Shadcn <Name>" leads because that is how people search for a registry
 * component ("shadcn accordion", "shadcn data table"), and the shadcn
 * registries that rank (ReUI, shadcn.io, shadcnblocks) title their pages that
 * way. Titles stay within 60 characters so the brand is not cut off.
 *
 * Node-only: reads the MDX source and the registry from disk.
 */

import { SITE_NAME } from "@/config/site";
import { type NavigationChild, navigation } from "@/constants/navigation";
import {
  animates,
  hasMotionTwin,
  installedItems,
  itemsByName,
  leadSentence,
  usesGsap,
} from "@/lib/docs-source";
import { LIBRARY_KEYWORDS } from "@/lib/metadata";

const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

/**
 * The name people search for, where the page's H1 is not it: the H1 carries a
 * marketing adjective ("Premium Animated List"), a gloss in brackets ("Dialog
 * (Modal)"), or names the demo rather than the component ("UX Engineered
 * Upload Flow" is a file upload).
 */
export const SEARCH_NAMES: Record<string, string> = {
  "ai-chat": "AI Chat",
  alert: "Alert",
  "animated-list": "Animated List",
  "animated-number": "Animated Number",
  "arc-process": "Arc Process",
  calendar: "Calendar",
  "chat-bubble": "Chat Bubble",
  "color-picker": "Color Picker",
  counter: "Counter",
  dialog: "Dialog",
  "file-upload": "File Upload",
  form: "Form",
  "star-rating": "Star Rating",
  kbd: "Kbd",
  "live-pulse-pill": "Live Pulse Pill",
  "qr-code-generator": "QR Code",
  select: "Select",
  skeleton: "Skeleton",
  sonner: "Sonner Toast",
  timeline: "Timeline",
  toast: "Toast",
  "voice-note": "Voice Note",
  "auth-forms": "Login & Signup Form",
  error: "Error Page",
  navbar: "Navbar",
  "not-found": "404 Page",
  pricing: "Pricing Section",
};

/**
 * Snippets for pages whose lead runs past what a search result shows, so the
 * description would otherwise be cut mid-sentence. Each one restates the
 * page's own lead, shorter — no claim here that the page does not make.
 * A description the page passes to docsPageMetadata still wins.
 */
const DESCRIPTIONS: Record<string, string> = {
  // Leads too vague to say what is on the page; these list its examples.
  carousel: "Carousel components for React and Tailwind: image slider, hero, 3D deck, radial wheel, curved arc, squircle, photo ring, honeycomb and cascade wall.",
  calendar: "A calendar dashboard with event management, filtering and month, week and day views, in default, minimal, glass and liquid-glass styles.",
  cart: "A shopping cart for online stores in three layouts: a slide-out drawer, a modal and a full cart page.",
  chart: "A custom charting component with bar, line, pie, donut and stacked bar charts, a traffic gauge, visitors by country and metric overview tabs.",
  chat: "A chat app interface with search filtering, simulated typing and replies, unread badges and auto-scroll, in default, minimal, glass and liquid-glass styles.",
  counter: "Four animated counters, each its own component: a scale picker, a countdown, a quantity stepper and circular progress.",
  "date-picker": "A dependency-free, animated date picker with a month and year jump, disabled past dates and a date-and-time mode.",
  drawer: "A panel that floats in from the edge and becomes a draggable bottom sheet on phones, with tabs and rows that slide a soft highlight.",
  "file-upload": "A file upload dropzone in three designs, an upload queue with progress and retry, and a folder drop target.",
  hero: "Hero sections for landing pages: honeycomb, carousel, fashion, support, collage, bento cascade, word-bounce, plus studio, SaaS, app-launch and editorial template heroes.",
  loader: "Soft, blurred loading indicators: spinner, orbit, dots, pulse, bar, shimmer text and a step-by-step status tray.",
  "live-pulse-pill": "An interactive live presence pill with animated soundwave pulse and modal participant roster for active calls, streams, spaces, and huddles.",
  navbar: "Four navbars: an e-commerce store header, a floating pill with a sliding indicator, a SaaS mega menu with a morphing panel, and a conventional bar with dropdowns.",
  pricing: "Pricing sections: tiered, dot-matrix, scale, elegant and bordered plan cards, a quote builder, a comparison table and a usage slider.",
  sidebar: "App sidebars that fold to an icon rail on desktop and open as a drawer on mobile, in categorized, grouped, compact, indicator and curved styles.",
  skeleton: "Soft, content-shaped skeleton loading placeholders for posts, product grids, profiles, dashboards, tables and chats, with a shimmer, pulse or static look and a blur swap to loaded content.",
  "social-links": "Social media icon links for X, GitHub, LinkedIn, YouTube, Instagram, Facebook, Discord, Dribbble and email, each named for screen readers.",
  "support-dashboard": "Helpdesk and support dashboards: a modern support desk with SLA timers, AI replies and a customer panel, plus a ticket workspace and table view in default, minimal and glass styles.",
  terminal: "A dependency-free terminal window in the macOS style for code in any language, in glass and minimal styles, with optional header controls.",
  "tilted-card": "A 3D tilt card with parallax, adjustable tilt strength, an optional glare and a lift on hover.",
  toast: "A toast notification system with typed variants, action buttons, custom durations and glow, glass, stacked and minimal styles.",
  "top-destinations": "Two travel destination showcases: scroll-driven rows of photo cards that drift in opposite directions, and a bento grid with glass price panels, category filters and a stat banner.",
  "tabs": "Animated tabs with a sliding pill or underline indicator, a blurred panel swap, horizontal and vertical rails, pill, solid, soft, underline and glass styles, and keyboard navigation.",
  // Leads that run past the snippet length, restated shorter.
  "world-map": "A React-Leaflet choropleth map for geographic data and user distributions, with no external map tiles. Leaflet loads after mount, so it is SSR safe.",
  "ribbon-drift": "A hero showcase card with two floating marquee ribbons, an animated gradient backdrop, a 3D illustration and a frosted glass promo card.",
  "ai-chat": "An AI chat interface with conversation history, typing indicators, editable titles, a model picker, file and @mention tools and voice dictation.",
  "animated-list": "An animated list: items rise and blur in, then fade, glide and reflow as they are added, removed or filtered.",
  "animated-number": "A number that counts up when it scrolls into view, then counts to each new value, with your own formatting.",
  "bento-showcase": "A six-card marketing bento grid: a hero with a live chat, case studies on a laptop, scrolling figures, plans on a phone and a team strip.",
  "book-appointment": "A booking page with a practitioner profile card, a short intake wizard and a day-and-time picker that confirms the appointment.",
  "book-flip": "A 3D book component with realistic page turns, spine shifts, centre-fold shadows, leaf peeking and a toolbar of page controls.",
  "booking-card": "A booking panel for any card: a week-paged strip of days, grouped time slots, a button that reads the choice back, and an animated confirmation.",
  button: "An animated button with a glowing line that runs around its border, a click ripple, loading states and colours that follow your theme.",
  "color-picker": "A short pill that blurs open into a colour picker: a studio with area, hue and opacity sliders, a tone palette grid and a draggable-stop CSS gradient editor.",
  "component-wall": "A landing hero for a component library: a headline that keeps one word changing, an install command and two actions between two walls of screenshots.",
  "cursor-animation": "A soft custom cursor component with eight effects: an image trail, a label pill, a frosted disc, a pixel trail, a name tag, a spotlight, a magnetic frame and a glow trail. Blurred, eased and pointer-only.",
  dashboard: "An admin dashboard page: totals, a period switch, an overview chart per metric, an activity feed, traffic sources, visitors by country and top authors.",
  "data-flow": "A section showing data sources feeding one central node that fans out to results, with measured connector curves that draw themselves in on scroll and carry a soft glow.",
  "design-components-folder": "A multi-tab folder showing live AI Chat, Analytics, Auth Form and Terminal components in a desktop window, animated with CSS transitions only.",
  dock: "A macOS-style dock that magnifies icons under the pointer, with label tooltips, active-app indicators, notification badges and a touch-safe mobile layout.",
  "draggable-card-list": "A drag-to-reorder list of rows or cards, with spring dragging and a keyboard-friendly grip, in a GSAP and a Motion build.",
  "kanban-board": "A React Kanban board with drag-and-drop cards between columns, built for shadcn/ui and Tailwind, in a GSAP and a Motion build, with keyboard moves.",
  error: "Full-page error screens in four designs (diagnostic terminal, illustrated 500, incident status board and maintenance countdown) for Next.js error.tsx boundaries, 503 pages and planned downtime.",
  flowchart: "A declarative flowchart with responsive column channels, node action anchors and connector lines that draw themselves in with plain CSS animation.",
  footer: "Nine responsive footer layouts for web apps, SaaS platforms, e-commerce stores and enterprise products.",
  gallery: "Six interactive gallery layouts: a 3D photo orbit ring, a 3D video sphere, a self-rearranging bento grid, a reel dial, a pill carousel and a curved arc.",
  "heart-signal": "A heart-rate readout in two designs: a vitals card with a live ECG trace and a compact strip that opens into it.",
  "image-compare": "A before-and-after image comparison slider with an elastic rope divider or a plain glide, an Original / Enhanced switch, touch, mouse and keyboard control.",
  "image-viewer": "Photo viewer in five layouts for product and gallery pages: hover-zoom gallery, magnifying lens, swipe carousel, mosaic and an inline zoom-and-pan viewer, with a full-screen lightbox.",
  "infrastructure-topology": "A service map showing traffic flowing between services and a central gateway, with animated beams, status and a metric switch.",
  "modern-scroll-stack": "A scroll-driven card stack in four layouts (deck, ledger, fan, pile): cards pin one after another and the buried ones shrink and dim.",
  "not-found": "Five animated full-page 404 designs: hyperspace, blueprint, search, broken link and map, with soft blur-in motion and links back into your site.",
  "particle-canvas": "A 2D canvas component that turns text into thousands of interactive particles that scatter from the pointer and follow your theme colour.",
  piano: "A playable piano with synthesised Web Audio sound, computer-keyboard key bindings, a volume slider and optional key labels.",
  "platform-grid": "A hairline feature grid of icon tiles and larger 2×2 feature cards, with a wave entrance on scroll, a pointer spotlight and per-tile hover tilt.",
  "product-details": "Four responsive product details sections for online stores, with bento hero layouts, glass cards and images that switch with the selected colour.",
  "profile-card": "A compact profile card with a pointer-reactive aurora cover, verified seal, expandable skill chips, counting stats, initials fallback and an animated Follow button.",
  "radio-button": "A calm, animated radio button group in list, grid and inline layouts, with logo marks, keyboard navigation and one selection shape that slides between options.",
  reviews: "Sixteen review and testimonial layouts: a drifting card marquee, spotlight quote, bento wall, rating summary, social post wall, editorial quotes, marquee, stacked carousel and more.",
  "secure-envelope": "An envelope card component: a pass slides out on hover and lifts onto the cover on click, with a thumb notch, crest seals and a 3D two-sided flip.",
  "split-flap": "A split-flap (Solari board) display with 3D flipping cards, split creases, hinge notches and synthesised click sounds.",
  "split-scroll-stepper": "A scroll-driven section of numbered accordion cards: the active step expands as you scroll while a sticky mockup beside it cross-fades to match.",
  "tech-stack": "A tabbed \"Our stack\" or integrations card: a sliding pill between categories, hoverable tool tiles that blur in, plus a logo-strip look for heroes and footers.",
  wallet: "Four wallet components: a pocket that fans three cards on hover, an Apple Wallet style card stack, a multi-currency balance card and a savings wallet with goal pots you move money between.",
  wizard: "A multi-step wizard card with a gliding step rail, selectable option cards, blur transitions and an animated height, in plain CSS and the Web Animations API.",
};

/** The name to build keywords from, where the title's reads badly in them ("&"). */
const KEYWORD_NAMES: Record<string, string> = {
  "auth-forms": "Login Form",
};

/** Keywords a page needs beyond the generated ones. */
const KEYWORDS: Record<string, string[]> = {
  "auth-forms": [
    "shadcn signup form",
    "free shadcn signup form",
    "shadcn auth form",
    "react register form",
    "next.js login page",
  ],
};

type Seo = { title: string; description?: string; keywords: string[] };

/** Guides and hub pages, written by hand. Descriptions left out use the page's own. */
const PAGE_SEO: Record<string, Seo> = {
  index: {
    title: `Introduction - Shadcn UI Component Registry - ${SITE_NAME}`,
    description: `What ${SITE_NAME} is, how its shadcn registry installs components into your project, and what your project needs.`,
    keywords: ["shadcn registry", "shadcn ui components", "shadcn cli", "react component library", "tailwind css components"],
  },
  mcp: {
    title: `Shadcn MCP Server Setup for AI Agents - ${SITE_NAME}`,
    description: `Connect Claude Code, Cursor, VS Code, Codex or OpenCode to the ${SITE_NAME} registry through the shadcn MCP server, and install components from a prompt.`,
    keywords: ["shadcn mcp", "shadcn mcp server", "mcp server", "claude code shadcn", "cursor shadcn", "ai coding agent ui components"],
  },
  blocks: {
    title: `Shadcn Blocks: Free Website Sections - ${SITE_NAME}`,
    description: `Free shadcn/ui blocks for React and Tailwind CSS: hero, pricing, footer, FAQ and app page sections you install with the shadcn CLI.`,
    keywords: [...LIBRARY_KEYWORDS, "shadcn blocks", "free shadcn blocks", "shadcn ui blocks", "shadcn hero blocks", "shadcn pricing section", "shadcn footer", "tailwind website sections", "react landing page sections"],
  },
  "gsap-components": {
    title: `Shadcn GSAP Components: Free & Animated - ${SITE_NAME}`,
    description: `Free shadcn/ui components animated with GSAP for React and Tailwind CSS. Many also ship a Motion build. Install them with the shadcn CLI.`,
    keywords: ["shadcn gsap components", "gsap react components", "gsap shadcn", "animated shadcn components", "free animated shadcn components", "gsap tailwind components", "gsap scrolltrigger react components", "gsap vs framer motion components"],
  },
  "motion-components": {
    title: `Shadcn Motion Components: Free & Animated - ${SITE_NAME}`,
    description: `Free shadcn/ui components animated with Motion (Framer Motion) for React and Tailwind CSS. Each is a twin of a GSAP build. Install them with the shadcn CLI.`,
    keywords: ["shadcn motion components", "framer motion shadcn", "framer motion react components", "motion react components", "animated shadcn components", "free animated shadcn components", "motion tailwind components", "gsap vs framer motion components"],
  },
  "agent-skills": {
    title: `Agent Skill for Shadcn UI Components - ${SITE_NAME}`,
    description: `Install a free agent skill so Claude Code, Cursor, Codex or Copilot plans, finds, installs and checks ${SITE_NAME} components without inventing props.`,
    keywords: ["shadcn agent skill", "claude code skill ui components", "cursor rules shadcn", "agents.md shadcn", "ai coding agent ui components", "shadcn registry ai"],
  },
  faq: {
    title: `FAQ: Free Shadcn UI Component Library - ${SITE_NAME}`,
    description: `What ${SITE_NAME} is, what it costs, how it differs from shadcn/ui, how to install it, and whether it works with Next.js, Vite and AI agents.`,
    keywords: [
      `what is ${SITE_NAME.toLowerCase()}`,
      `is ${SITE_NAME.toLowerCase()} free`,
      `${SITE_NAME.toLowerCase()} vs shadcn`,
      "shadcn registry faq",
      "free shadcn ui components",
      "shadcn components next js vite",
    ],
  },
  "all-components": {
    title: `All Shadcn UI Components & Blocks - ${SITE_NAME}`,
    description: `Browse every free shadcn/ui component and website section in ${SITE_NAME}, grouped by type and filterable by GSAP or Motion animation.`,
    keywords: [
      ...LIBRARY_KEYWORDS,
      "shadcn ui components",
      "shadcn components list",
      "shadcn components library",
      "shadcn components examples",
      "shadcn blocks",
      "free shadcn blocks",
      "animated shadcn components",
      "free animated shadcn components",
      "modern shadcn components",
      "smooth shadcn components",
      "beautiful shadcn components",
      "react components",
      "tailwind css components",
      SITE_NAME.toLowerCase(),
    ],
  },
  "third-party": {
    title: `Third-Party React Libraries with Shadcn UI - ${SITE_NAME}`,
    keywords: ["shadcn third party", "shadcn integration", "react libraries tailwind", "shadcn theme tokens"],
  },
  "third-party/carousel": {
    title: `Embla & Swiper Carousels with Shadcn UI - ${SITE_NAME}`,
    keywords: ["embla carousel shadcn", "swiper shadcn", "react carousel tailwind", "shadcn carousel"],
  },
  "third-party/charts": {
    title: `Recharts & Chart.js with Shadcn UI Tokens - ${SITE_NAME}`,
    keywords: ["recharts shadcn", "chart.js shadcn", "shadcn charts", "react charts tailwind"],
  },
  "third-party/tables": {
    title: `TanStack Table & AG Grid with Shadcn UI - ${SITE_NAME}`,
    keywords: ["tanstack table shadcn", "ag grid shadcn", "shadcn data table", "react data grid tailwind"],
  },
  "third-party/gallery": {
    title: `React Photo Album & Lightbox with Shadcn UI - ${SITE_NAME}`,
    keywords: ["react photo album", "yet another react lightbox", "shadcn gallery", "react lightbox tailwind"],
  },
  "third-party/select": {
    title: `react-select Styled for Shadcn UI - ${SITE_NAME}`,
    keywords: ["react-select shadcn", "react-select tailwind", "shadcn multi select", "searchable select react"],
  },
};

/** Where a slug sits in the sidebar. */
function findInSidebar(slug: string): { group: string; child: NavigationChild } | undefined {
  const walk = (children: NavigationChild[], group: string): { group: string; child: NavigationChild } | undefined => {
    for (const child of children) {
      if (child.slug === slug) return { group, child };
      const hit = child.children && walk(child.children, group);
      if (hit) return hit;
    }
  };
  for (const group of navigation) {
    const hit = walk(group.children, group.label);
    if (hit) return hit;
  }
}

/** Shortens to whole sentences, or failing that whole words, within the limit. */
export function clampDescription(text: string): string {
  if (text.length <= MAX_DESCRIPTION) return text;
  const head = text.slice(0, MAX_DESCRIPTION);
  const sentenceEnd = Math.max(head.lastIndexOf(". "), head.lastIndexOf("! "), head.lastIndexOf("? "));
  if (sentenceEnd > 80) return head.slice(0, sentenceEnd + 1);
  return `${head.slice(0, head.lastIndexOf(" ", MAX_DESCRIPTION - 1)).replace(/[,;:—–-]$/, "")}…`;
}

const firstSentence = (text: string) => text.split(/(?<=[.!?])\s+(?=[A-Z`])/)[0];

/** The first title that fits, or the shortest when none does. */
const fitTitle = (candidates: string[]) =>
  candidates.find((t) => t.length <= MAX_TITLE) ?? candidates[candidates.length - 1];

/**
 * The page's own summary, kept within the snippet length, plus one sentence
 * that is true of the page: it is free shadcn/ui code, and — only where the
 * page installs them — it animates with GSAP and ships a Motion build.
 */
function describe(summary: string, name: string, noun: string, gsap: boolean, motion: boolean): string {
  let base = summary.trim();
  if (base && !/[.!?…]$/.test(base)) base += ".";
  if (base.length > MAX_DESCRIPTION) {
    const first = firstSentence(base);
    base = first.length <= MAX_DESCRIPTION ? first : clampDescription(base);
  }
  // The page's name where it fits: Google bolds the words of the search in a
  // snippet, so "Free shadcn/ui Accordion component" answers the query on sight.
  const thing = SELF_DESCRIBING.test(name) ? name : `${name} ${noun}`;
  const suffixes = [
    ...(motion
      ? [
          `Free shadcn/ui ${thing} with GSAP and Motion builds.`,
          `Free shadcn/ui ${noun} with GSAP and Motion builds.`,
          "Shadcn/ui with GSAP and Motion builds.",
        ]
      : []),
    ...(gsap && !motion
      ? [
          `Free shadcn/ui ${thing} animated with GSAP.`,
          `Free shadcn/ui ${noun} animated with GSAP.`,
          "Shadcn/ui, animated with GSAP.",
        ]
      : []),
    `Free shadcn/ui ${thing} for React, Next.js and Tailwind CSS.`,
    `Free shadcn/ui ${thing} for React and Tailwind CSS.`,
    `Free shadcn/ui ${noun} for React and Tailwind CSS.`,
    `Free shadcn/ui ${thing}.`,
    `Free shadcn/ui ${noun}.`,
  ];
  const suffix = suffixes.find((s) => `${base} ${s}`.length <= MAX_DESCRIPTION);
  if (suffix) return `${base} ${suffix}`;

  // A summary this long leaves no room after it, so the keyword goes first, as
  // ReUI's do ("Browse 7 production-ready shadcn gantt components…"): a short
  // "Shadcn Dock component." opener, with the summary cut at its last whole
  // clause if it still does not fit.
  const first = firstSentence(base);
  for (const body of new Set([base, first])) {
    for (const opener of [`Shadcn ${thing}.`, `Shadcn ${name}.`]) {
      if (`${opener} ${body}`.length <= MAX_DESCRIPTION) return `${opener} ${body}`;
    }
  }
  const opener = `Shadcn ${name}.`;
  return `${opener} ${clauseWithin(first, MAX_DESCRIPTION - opener.length - 1)}`;
}

/** Shortens to the last whole clause that fits, so a list ends rather than trails off. */
function clauseWithin(text: string, max: number): string {
  if (text.length <= max) return text;
  const head = text.slice(0, max);
  const comma = head.lastIndexOf(", ");
  if (comma > 40) {
    let kept = head.slice(0, comma);
    // "…3 design variants: Default" names one item of a list; stop at the colon.
    const colon = kept.lastIndexOf(": ");
    if (colon > 40 && kept.length - colon < 25) kept = kept.slice(0, colon);
    return `${kept}.`;
  }
  return `${head.slice(0, head.lastIndexOf(" ")).replace(/[,;:—–-]$/, "")}…`;
}

/** Describes how a component looks, so it fits every page. */
const STYLE_WORDS = ["modern"];
/** Claim that it moves, so they go only on pages whose components do. */
const MOTION_WORDS = ["animated", "smooth"];

/**
 * Search terms a page answers: its name in the forms Google Autocomplete shows
 * people typing ("shadcn x component", "shadcn x examples", "x component react",
 * "tailwind x component"), the same with "free" and the style words, the
 * animation library only when it uses one, the sidebar's own synonyms ("login",
 * "sign up" for the auth forms) and what the library as a whole is searched for.
 *
 * "component" stays in the varied forms because the bare ones leave software:
 * "free accordion" is sheet music and "animated hero" a cartoon.
 */
function keywordsFor(
  name: string,
  kind: "component" | "block",
  { gsap, motion, moving }: { gsap: boolean; motion: boolean; moving: boolean },
  synonyms: string[] = [],
) {
  const n = name.toLowerCase();
  const typed = SELF_DESCRIBING.test(n);
  const thing = typed ? n : `${n} component`;
  // "animated shadcn animated timeline component" says nothing new.
  const words = [...(moving ? MOTION_WORDS : []), ...STYLE_WORDS].filter((word) => !n.includes(word));
  const terms = [
    `shadcn ${thing}`,
    `free shadcn ${thing}`,
    ...words.flatMap((word) => [`${word} shadcn ${thing}`, `free ${word} shadcn ${thing}`]),
    `shadcn ${n}`,
    `shadcn ${n} examples`,
    ...(kind === "block" && !typed ? [`shadcn ${n} block`, `shadcn ${n} section`, `react ${n} section`] : []),
    thing,
    `react ${thing}`,
    `${thing} react`,
    `nextjs ${thing}`,
    `tailwind ${thing}`,
    `react ${n} tailwind`,
    ...(typed ? [] : [`${n} ui component`]),
    ...(moving && !n.includes("animated") ? [`animated ${n} react`] : []),
    ...(gsap ? [`gsap ${n}`] : []),
    ...(motion ? [`framer motion ${n}`] : []),
    // The first few sidebar synonyms are what the page is also called; later
    // ones tend to describe a demo's content ("norway", "travel"), not the page.
    ...synonyms.slice(0, 4).map((s) => s.toLowerCase()),
    ...LIBRARY_KEYWORDS,
    SITE_NAME.toLowerCase(),
  ];
  return [...new Set(terms)];
}

/** Names that already say what kind of thing they are ("FAQ Section", "404 Page"). */
const SELF_DESCRIBING = /\b(sections?|blocks?|components?|forms?|pages?|dashboards?)$/i;

/**
 * Title, description and keywords for a docs page.
 *
 * `heading` is the page's H1 (or the title a page passes in), `description` a
 * description the page wrote for itself, which wins over the generated one.
 */
export function pageSeo(
  slug: string,
  heading: string,
  source: string,
  description?: string,
): Seo {
  const items = installedItems(source);
  const summary =
    description ??
    DESCRIPTIONS[slug] ??
    leadSentence(source) ??
    itemsByName.get(items[0] ?? "")?.description ??
    "";

  const hand = PAGE_SEO[slug];
  if (hand) return { ...hand, description: hand.description ?? (summary ? clampDescription(summary) : undefined) };

  const place = findInSidebar(slug);
  const kind =
    place?.group === "Website Sections" ? "block" : place?.group === "Ui Components" || items.length ? "component" : null;

  // Guides and anything else without components: the page's own name and words.
  if (!kind) {
    return {
      title: `${heading} - ${SITE_NAME}`,
      description: summary ? clampDescription(summary) : undefined,
      keywords: [],
    };
  }

  const name = (SEARCH_NAMES[slug] ?? heading).replace(/^Shadcn\s+/i, "");
  const gsap = items.some((item) => usesGsap(item));
  const motion = items.some(hasMotionTwin);
  // The code, or the page's own words for what the component does.
  const moving = items.some(animates) || /\b(animat|transition|spring|physics)/i.test(summary);
  const label = kind === "block" ? "Block" : "Component";
  // Leave the label off a name that already says what it is ("FAQ Section").
  const named = SELF_DESCRIBING.test(name) ? name : `${name} ${label}`;

  return {
    title: fitTitle([
      `Shadcn ${named} for React & Tailwind - ${SITE_NAME}`,
      `Shadcn ${named} for React - ${SITE_NAME}`,
      `Shadcn ${named} - ${SITE_NAME}`,
      `Shadcn ${name} - ${SITE_NAME}`,
    ]),
    description: summary ? describe(summary, name, kind, gsap, motion) : undefined,
    keywords: [
      ...new Set([
        ...(KEYWORDS[slug] ?? []),
        ...keywordsFor(KEYWORD_NAMES[slug] ?? name, kind, { gsap, motion, moving }, place?.child.keywords),
      ]),
    ],
  };
}
