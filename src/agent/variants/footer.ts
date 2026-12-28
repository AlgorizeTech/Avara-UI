import type { PageVariants } from "./types";

/**
 * Footer: 15 designs, each its own registry item (`footer-<design>`, one
 * Footer<Design>Block file). Every design has a titled example with a live preview on the
 * docs page, which is the test for being listed here.
 *
 * Claims come from src/app/docs/[framework]/footer/page.mdx and
 * the Footer<Design>Block.tsx files. Do not add a "best for" the component cannot deliver.
 */
export const footer: PageVariants = {
  slug: "footer",
  intro:
    "The closing section of a page or app. Fifteen designs, each its own install, from a plain centred footer to a blueprint grid with liquid-ink type; each is a different layout, not a restyle.",
  whenNot: [
    {
      use: "Newsletter",
      slug: "newsletter",
      reason: "for a stand-alone sign-up section above the footer",
    },
    {
      use: "CTA Section",
      slug: "cta-section",
      reason: "for a closing call to action that is its own section rather than part of the footer",
    },
    {
      use: "Navbar",
      slug: "navbar",
      reason: "for the site header; the footer only carries links at the bottom of the page",
    },
  ],
  gotchas: [
    "Every design is its own item with its own component: `footer-snapshot` exports `FooterSnapshot`, and so on. There is no `variant` prop and no `footer` item; install only the design the user picks.",
    "Each design takes its content through its own prop: `sections` for the link columns of simple-centered, quantum-particle-beam, snapshot and modern-stack, `editorialCta` for `editorial-card`, `architecturalLiquid` for `architectural-liquid`, `wordmarkFooter` for `wordmark-glow`, `snapshot` for `snapshot` and `modern-stack`.",
    "The template footers (`footer-veloce` and so on) take `columns` as `FooterColumn[]`, not `sections`.",
  ],
  variants: [
    // --- Studio and brand: footers with a personality ------------------------
    {
      id: "editorial-card",
      group: "Product and studio",
      label: "Editorial tilted card footer",
      summary:
        "Grid studio footer with Newsletter, Colophon and Privacy tabs, a live clock, a globe badge and a tilted call-to-action.",
      bestFor: [
        "studios, agencies and portfolios that want a strong closing call to action",
        "a footer that carries a newsletter sign-up without a separate section",
      ],
      avoidIf: [
        "you need several columns of grouped links (it takes a flat menu list, not columns)",
        "you want a quiet footer that stays out of the way",
      ],
      traits: ["tabs", "live clock", "tilted card", "newsletter field", "interactive", "its own item `footer-editorial-card`"],
      item: "footer-editorial-card",
      demo: "footer-editorial-card",
      example: "Editorial Tilted Card Footer",
      props: {},
    },
    {
      id: "snapshot",
      group: "Product and studio",
      label: "Snapshot footer",
      summary:
        "Modern studio footer with sunken interactive cards, address and hours, and a say-hi sticker that lifts out on hover.",
      bestFor: [
        "small studios and agencies that want a warm, personal footer with an address and opening hours",
        "a footer that shows a few cards of news or notes",
      ],
      avoidIf: [
        "you want a plain list of links and nothing else",
        "you want no hover effects",
      ],
      traits: ["interactive cards", "sticker", "address and hours", "custom logo", "its own item `footer-snapshot`"],
      item: "footer-snapshot",
      demo: "footer-snapshot",
      example: "Snapshot Footer",
      props: {},
    },
    {
      id: "modern-stack",
      group: "Product and studio",
      label: "Modern stack footer",
      summary:
        "Studio footer made of multi-coloured cards with spring hover physics, in the style of a scroll stack.",
      bestFor: [
        "playful, colourful brands, creative studios and consumer products",
        "a footer that feels like part of the page's design rather than an afterthought",
      ],
      avoidIf: [
        "your brand is sober or single-colour, unless you set each card's `bgColor` and `textColor`",
        "you want a quiet footer",
      ],
      traits: ["multi-coloured cards", "spring hover", "interactive", "custom logo", "its own item `footer-modern-stack`"],
      item: "footer-modern-stack",
      demo: "footer-modern-stack",
      example: "Modern Stack Footer",
      props: {},
    },
    {
      id: "wordmark-glow",
      group: "Brand-led",
      label: "Wordmark glow footer",
      summary:
        "Brand footer with solution columns, contact details and a legal row, under a giant wordmark that bounces in on scroll.",
      bestFor: [
        "product and SaaS brands with a short name worth showing off",
        "a footer that needs full link columns, direct contact info and a legal row",
      ],
      avoidIf: [
        "you want a compact footer (the wordmark takes a lot of height)",
        "you have no brand name or logo to feature",
      ],
      traits: ["giant wordmark", "scroll reveal", "pointer glow", "link columns", "contact info", "legal row", "its own item `footer-wordmark-glow`"],
      item: "footer-wordmark-glow",
      demo: "footer-wordmark-glow",
      example: "Wordmark Glow Footer",
      props: {},
    },

    // --- Technical and animated: footers that make a statement ---------------
    {
      id: "architectural-liquid",
      group: "Brand-led",
      label: "Architectural blueprint and liquid ink footer",
      summary:
        "Blueprint grid with a 3D isometric brand cube, technical metrics and a wordmark that fills like liquid ink on hover.",
      bestFor: [
        "developer tools, AI and technical products that want a statement footer",
        "a footer with an email sign-up, address and directions link built in",
      ],
      avoidIf: [
        "you want a quiet footer that stays out of the way",
        "you need only a row of links and social icons",
      ],
      traits: ["blueprint grid", "3D cube", "liquid-ink wordmark", "email sign-up", "address", "interactive", "its own item `footer-architectural-liquid`"],
      item: "footer-architectural-liquid",
      demo: "footer-architectural-liquid",
      example: "Architectural Blueprint & Liquid Ink Footer",
      props: {},
    },

    // --- Clean: footers that stay out of the way -----------------------------
    {
      id: "simple-centered",
      group: "Clean and light",
      label: "Simple centred footer",
      summary:
        "Clean, spacious footer: a centred brand logo, navigation pills and a social row.",
      bestFor: [
        "most sites that need a standard, low-key footer",
        "portfolios, docs sites and small products",
      ],
      avoidIf: [
        "you want a footer that makes a statement or carries a sign-up form",
        "you need rich contact details in the footer",
      ],
      traits: ["centred", "navigation pills", "social row", "minimal", "custom logo", "its own item `footer-simple-centered`"],
      item: "footer-simple-centered",
      demo: "footer-simple-centered",
      example: "Simple Centered Footer",
      props: {},
    },
    {
      id: "quantum-particle-beam",
      group: "Clean and light",
      label: "Quantum particle beam footer",
      summary:
        "A footer card with a beam of light sweeping along its top edge, the brand, a social row and four link columns.",
      bestFor: [
        "product and developer sites that want a calm footer with a touch of motion",
        "a footer with several columns of grouped links",
      ],
      avoidIf: [
        "you want no motion at all (the beam stops under reduced motion, but is still there otherwise)",
        "you want a footer that carries a sign-up form or a large wordmark",
      ],
      traits: ["beam of light", "link columns", "social row", "custom logo", "its own item `footer-quantum-particle-beam`"],
      item: "footer-quantum-particle-beam",
      demo: "footer-quantum-particle-beam",
      example: "Quantum Particle Beam Lines Footer",
      props: {},
    },
    {
      id: "veloce",
      group: "Clean and light",
      label: "Veloce footer",
      summary:
        "Light footer with brand and email, link columns, socials and one soft legal bar.",
      bestFor: [
        "SaaS and agency sites that want a calm, light close",
        "a footer you can swap for another with the same link data",
      ],
      avoidIf: [
        "you want a bolder, brand-led finish",
        "you want to switch designs with a `variant` prop (this is its own item)",
      ],
      traits: ["light", "email link", "three groups", "back to top", "its own item `footer-veloce`"],
      item: "footer-veloce",
      demo: "footer-veloce",
      example: "Footer Veloce: light product footer",
      props: {},
    },
    {
      id: "roamio",
      group: "Clean and light",
      label: "Roamio directory footer",
      summary: "Three-column directory footer on a soft surface with legal links, privacy choices pill and locale controls.",
      bestFor: ["marketplace, travel and booking sites with a clean link directory"],
      avoidIf: ["you want a giant wordmark or newsletter form inside the footer"],
      traits: ["three link columns", "privacy choices pill", "language and currency controls"],
      item: "footer-roamio",
      demo: "footer-roamio",
      example: "Footer Roamio: three-column directory footer",
      props: {},
    },
    {
      id: "mailora",
      group: "Product and studio",
      label: "Mailora footer",
      summary:
        "Product footer with a soft inner panel of quick links and badges beside four link columns.",
      bestFor: [
        "software with a deep site map and a changelog",
        "a footer you can swap for another with the same link data",
      ],
      avoidIf: [
        "the site has only a handful of links",
        "you want to switch designs with a `variant` prop (this is its own item)",
      ],
      traits: ["inner panel", "quick links", "badge", "four columns", "its own item `footer-mailora`"],
      item: "footer-mailora",
      demo: "footer-mailora",
      example: "Footer Mailora: product footer with an inner panel",
      props: {},
    },
    {
      id: "animora",
      group: "Bold and editorial",
      label: "Animora footer",
      summary:
        "Studio footer: headline with email field, contact facts, link columns and a drifting wordmark.",
      bestFor: [
        "studios and agencies that invite contact",
        "a footer you can swap for another with the same link data",
      ],
      avoidIf: [
        "you want a light page to end light",
        "you want to switch designs with a `variant` prop (this is its own item)",
      ],
      traits: ["light and dark", "email field", "marquee", "contact facts", "its own item `footer-animora`"],
      item: "footer-animora",
      demo: "footer-animora",
      example: "Footer Animora: studio footer",
      props: {},
    },
    {
      id: "artora",
      group: "Bold and editorial",
      label: "Artora footer",
      summary:
        "Editorial footer: columns beside a large email, a mono note and a wordmark card.",
      bestFor: [
        "architecture and design studios",
        "a footer you can swap for another with the same link data",
      ],
      avoidIf: [
        "you need a newsletter field",
        "you want to switch designs with a `variant` prop (this is its own item)",
      ],
      traits: ["light and dark", "editorial", "large email", "address and hours", "its own item `footer-artora`"],
      item: "footer-artora",
      demo: "footer-artora",
      example: "Footer Artora: editorial footer",
      props: {},
    },
    {
      id: "avara",
      group: "Brand-led",
      label: "Avara footer",
      summary:
        "Brand-led footer: a huge wordmark rising letter by letter, statement, socials and keywords.",
      bestFor: [
        "craft, furniture and lifestyle brands",
        "a footer you can swap for another with the same link data",
      ],
      avoidIf: [
        "you need many link columns",
        "you want to switch designs with a `variant` prop (this is its own item)",
      ],
      traits: ["light and dark", "giant wordmark", "statement", "keyword list", "its own item `footer-avara`"],
      item: "footer-avara",
      demo: "footer-avara",
      example: "Footer Avara: brand-led wordmark footer",
      props: {},
    },
    {
      id: "marvella",
      group: "Brand-led",
      label: "Marvella footer",
      summary:
        "Fashion footer: address, socials, three shop columns, one call to action and a drifting name.",
      bestFor: [
        "clothing, jewellery and boutique stores",
        "a footer you can swap for another with the same link data",
      ],
      avoidIf: [
        "you want a quiet, small footer",
        "you want to switch designs with a `variant` prop (this is its own item)",
      ],
      traits: ["light and dark", "call to action", "marquee", "shop columns", "its own item `footer-marvella`"],
      item: "footer-marvella",
      demo: "footer-marvella",
      example: "Footer Marvella: fashion footer",
      props: {},
    },
    {
      id: "offgrid",
      group: "Bold and editorial",
      label: "Offgrid footer",
      summary:
        "Community footer: a headline with a pill email field, four columns and a giant rising name.",
      bestFor: [
        "outdoor, apparel and community brands",
        "a footer you can swap for another with the same link data",
      ],
      avoidIf: [
        "you want no sign-up field",
        "you want to switch designs with a `variant` prop (this is its own item)",
      ],
      traits: ["light and dark", "pill email field", "four columns", "giant wordmark", "its own item `footer-offgrid`"],
      item: "footer-offgrid",
      demo: "footer-offgrid",
      example: "Footer Offgrid: community footer with a pill email field",
      props: {},
    },
    {
      id: "orbique",
      group: "Bold and editorial",
      label: "Orbique footer",
      summary:
        "Arched footer: link columns, a start-a-conversation email, a facts card and a base wordmark.",
      bestFor: [
        "studios, galleries and luxury goods",
        "a footer you can swap for another with the same link data",
      ],
      avoidIf: [
        "you want a flat, square footer",
        "you want to switch designs with a `variant` prop (this is its own item)",
      ],
      traits: ["light and dark", "arch", "facts card", "giant wordmark", "its own item `footer-orbique`"],
      item: "footer-orbique",
      demo: "footer-orbique",
      example: "Footer Orbique: arched footer",
      props: {},
    },
  ],
};
