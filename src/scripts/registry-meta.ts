/**
 * Human-authored registry metadata.
 *
 * generate-registry.ts derives everything mechanical (names, file paths,
 * dependencies, targets) by parsing the source. It CANNOT derive prose.
 * Description, categories and post-install notes live here.
 *
 * Keys are the generated item name (kebab-case). Anything absent falls back to
 * a placeholder and is reported by `npm run generate:registry` so the gap is
 * visible rather than silently shipped.
 */

import { REGISTRY_NAMESPACE } from "../config/site";

export type ItemMeta = {
  /**
   * Overrides the title derived from the item name. Only needed when
   * kebab-to-title-case gets it wrong in a way the acronym list in
   * generate-registry.ts does not already cover.
   */
  title?: string;
  /** One sentence, present tense: what it does and when you'd reach for it. */
  description: string;
  /** Controlled vocabulary — see CATEGORIES below. Do not invent new ones ad hoc. */
  categories: string[];
  /** Post-install notes: exports, gotchas, required setup. Shown after `shadcn add`. */
  docs?: string;
  /**
   * Registry items the documented usage needs but the component source does not
   * import, so they cannot be derived from the imports the way everything else
   * is. Without these, `shadcn add <item>` succeeds and the copied usage then
   * fails to resolve the module.
   *
   * Only for genuine usage dependencies. A component merely shown on the same
   * page (see `carousel`) gets its own Installation block instead.
   */
  usageDependencies?: string[];
};

/** The controlled category vocabulary. Adding a term here is a deliberate act. */
export const CATEGORIES = [
  "actions",
  "authentication",
  "code",
  "commerce",
  "communication",
  "data-display",
  "dates",
  "feedback",
  "forms",
  "layout",
  "maps",
  "marketing",
  "media",
  "navigation",
  "overlays",
  "scroll",
  "typography",
  "utilities",
] as const;

/**
 * Name overrides where the mechanical kebab-case of the filename is wrong or
 * collides with another item.
 */
export const NAME_OVERRIDES: Record<string, string> = {
  // Filename → item name
  "ThreeDCarouselBlock.tsx": "carousel-3d",
  "Alerts.tsx": "alert",
  "CodeBlock.tsx": "code-block",
  "DataGrid.tsx": "data-grid",
  "DataMapsBlock.tsx": "world-map",
  "Ai-chat.tsx": "ai-chat",
  "AiChatWorkspace.tsx": "ai-chat-workspace",
  "Fleet-map.tsx": "fleet-map",
  "Support-dashboard.tsx": "support-dashboard",
  "FinanceDashboardBlock.tsx": "dashboard-finance",
  "LogisticsDashboardBlock.tsx": "dashboard-logistics",
  "BankingDashboardBlock.tsx": "dashboard-banking",
  "SalesDashboardBlock.tsx": "dashboard-sales",
  "InvoiceDashboardBlock.tsx": "dashboard-invoice",
  "CommerceDashboardBlock.tsx": "dashboard-commerce",
  "SidebarFloatingRailBlock.tsx": "sidebar-floating-rail",
  "WalletDashboardBlock.tsx": "dashboard-wallet",
  "SidebarPillRailBlock.tsx": "sidebar-pill-rail",
  "DesignComponentsFolder.tsx": "design-components-folder",
  "DesignFolderCards.tsx": "design-folder-cards",
  "DesignFolderScene.tsx": "design-folder-scene",
  "CounterSectionBlock.tsx": "counter-section",
  "CounterFeatureTilesBlock.tsx": "counter-feature-tiles",
  "CounterImpactCardsBlock.tsx": "counter-impact-cards",
  "CounterDividerGridBlock.tsx": "counter-divider-grid",
  "CounterTrendCardsBlock.tsx": "counter-trend-cards",
  "CounterScrubCardsBlock.tsx": "counter-scrub-cards",
  "CtaSectionBlock.tsx": "cta-section",
  "NavbarPillBlock.tsx": "navbar-pill",
  "NavbarMegaBlock.tsx": "navbar-mega",
  "NavbarSimpleBlock.tsx": "navbar-simple",
  "NavbarSimpleGlassBlock.tsx": "navbar-simple-glass",
  "NavbarRoamioBlock.tsx": "navbar-roamio",
  "WalletBlock.tsx": "wallet",
  "WalletStackBlock.tsx": "wallet-stack",
  "WalletBalanceBlock.tsx": "wallet-balance",
  "WalletPotsBlock.tsx": "wallet-pots",
  "FAQSectionBlock.tsx": "faq-section",
  "FAQTwoColumnBlock.tsx": "faq-two-column",
  "FAQVeloceBlock.tsx": "faq-veloce",
  "ConfidentialFolderBlock.tsx": "confidential-folder",
  "SecureEnvelopeBlock.tsx": "secure-envelope",
  "ScrollSplitCardsBlock.tsx": "scroll-split-cards",
  "DesignsToolkitBlock.tsx": "designs-toolkit",
  "VoiceNoteBlock.tsx": "voice-note",
  "ArcProcessBlock.tsx": "arc-process",
  "MeetTheMakersBlock.tsx": "meet-the-makers",
  "PrismMetricsBlock.tsx": "prism-metrics",
  "EditorialReelBlock.tsx": "editorial-reel",
  "DeckCascadeBlock.tsx": "deck-cascade",
  "TactileWalletBlock.tsx": "tactile-wallet",
  "CreatorCardsBlock.tsx": "creator-cards",
  "ProfileRevealCardBlock.tsx": "profile-reveal-card",
  "CalorieGoalCardBlock.tsx": "calorie-goal-card",
  "DailyAgendaCardBlock.tsx": "daily-agenda-card",
  "MemberAnalyticsCardBlock.tsx": "member-analytics-card",
  "VerificationStackBlock.tsx": "verification-stack",
  "ProcessTimelineBlock.tsx": "process-timeline",
  "ProcessStepperBlock.tsx": "process-stepper",
  "HoverPeekBlock.tsx": "hover-peek",
  "HoverPeekNewsletterBlock.tsx": "hover-peek-newsletter",
  "HoverPeekContactBlock.tsx": "hover-peek-contact",
  "HoverPeekChatBlock.tsx": "hover-peek-chat",
  "StoreLocatorBlock.tsx": "store-locator",
  "PropertyMapBlock.tsx": "property-map",
  "RouteMapBlock.tsx": "route-map",
  "DispatchMapBlock.tsx": "dispatch-map",
  "CoverageMapBlock.tsx": "coverage-map",
  "HeatMapBlock.tsx": "heat-map",
  "IncidentMapBlock.tsx": "incident-map",
};

export const META: Record<string, ItemMeta> = {
  "verification-stack": {
    title: "Verification Stack",
    description:
      "A tactile 3D perspective checklist stack with cylindrical scale and opacity falloff, color-coded icon badges, and smooth spring focus transitions.",
    categories: ["marketing", "layout"],
    docs: "Named exports: VerificationStack, DEFAULT_VERIFICATION_STEPS and the VerificationStepItem, VerificationStackProps types.",
  },
  "member-analytics-card": {
    title: "Member Analytics Card",
    description:
      "A tactile team and course-member analytics widget with gliding segmented filter pills, an interactive multi-stop gradient area chart, and a 5-slot bottom dock.",
    categories: ["marketing", "layout"],
    docs: "Named exports: MemberAnalyticsCard and the MemberAnalyticsCardProps type.",
  },
  "daily-agenda-card": {
    title: "Daily Agenda Card",
    description:
      "A tactile daily schedule and appointment widget with an interactive 7-day calendar strip, event cards with action menus, pill navigation dock, and quick-add event drawer.",
    categories: ["marketing", "layout"],
    docs: "Named exports: DailyAgendaCard and the AgendaEventItem, DailyAgendaCardProps types.",
  },
  "calorie-goal-card": {
    title: "Calorie Goal Card",
    description:
      "A tactile wellness and calorie-goal widget featuring a greeting header, animated kcal counter, stepped trend-band chart with ruler ticks, and a 5-item bottom action dock.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CalorieGoalCard and the CalorieGoalCardProps type.",
  },
  "profile-reveal-card": {
    title: "Profile Reveal Card",
    description:
      "A full-bleed portrait profile card with a frosted bottom mist at rest that smoothly retracts into a framed upper portrait on hover.",
    categories: ["marketing", "layout"],
    docs: "Named exports: ProfileRevealCard, DEFAULT_PROFILE_REVEAL and the ProfileRevealCardProps type.",
  },
  "creator-cards": {
    title: "Creator Cards",
    description:
      "A pair of dark and light creator profile cards with gradient banners, overlapping avatars, tool badges, and 3-column metrics.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CreatorCards, DEFAULT_CREATOR_CARDS and the CreatorCardData, CreatorCardStat, CreatorCardsProps types.",
  },
  "tactile-wallet": {
    title: "Tactile Wallet",
    description:
      "A soft tactile balance wallet block with floating contact avatars, recent transaction card, and glossy Receive / Send action dock.",
    categories: ["marketing", "layout"],
    docs: "Named exports: TactileWallet, DEFAULT_WALLET_CONTACTS, DEFAULT_WALLET_TRANSACTIONS and the WalletContact, WalletTransaction, TactileWalletProps types.",
  },
  "deck-cascade": {
    title: "Deck Cascade",
    description:
      "A tilted Swiss-editorial slide deck cascade with S-curve fanning, vertical drag, wheel scroll, and responsive sizing across all screens.",
    categories: ["marketing", "layout"],
    docs: "Named exports: DeckCascade, DEFAULT_DECK_SLIDES and the DeckSlideData, DeckSlideKind, DeckCascadeProps types. Props: slides, defaultIndex, accentColor, themeColor, className.",
  },
  "editorial-reel": {
    title: "Editorial Reel",
    description:
      "A 3D vertical cylindrical photo reel on a matte charcoal editorial canvas with vertical drag, wheel scroll, and live index updates.",
    categories: ["marketing", "layout"],
    docs: "Named exports: EditorialReel, DEFAULT_EDITORIAL_REEL_ITEMS and the EditorialReelItem, EditorialReelProps types. Props: items, defaultIndex, topLeftLines, topRightLines, rightMiddleLines, bottomRightLines, themeColor, className.",
  },
  "prism-metrics": {
    title: "Prism Metrics",
    description:
      "A WebGL lens-wrap metric carousel with six borderless analytics cards, hyperbolic edge flare, 16-tap optical smear, and RGB chromatic aberration.",
    categories: ["marketing", "layout"],
    docs: "Named exports: PrismMetrics, DEFAULT_PRISM_METRICS and the PrismMetricCardData, PrismMetricCardKind, PrismMetricsProps types. Props: cards, autoPlay, speed, themeColor, className.",
  },
  "meet-the-makers": {
    title: "Meet the Makers",
    description:
      "An editorial studio team section with four hanging ID cards suspended from a curved wire, with hover shimmer and 3D click-to-flip profiles.",
    categories: ["marketing", "layout"],
    docs: "Named exports: MeetTheMakers, DEFAULT_MAKERS and the MakerProfile, MeetTheMakersProps, MakerAvatarPreset types. Props: eyebrow, title, titleAccent, description, teamBadge, footerLeft, footerRight, members, themeColor, className.",
  },
  "hover-peek-newsletter": {
    title: "Hover Peek Newsletter",
    description:
      "An editorial statement where hovering a highlighted phrase blurs open a newsletter sign-up panel. Opens on hover, tap or keyboard focus.",
    categories: ["marketing", "forms", "typography"],
    docs: "Named exports: HoverPeekPopup (the statement, `popups` is `{ id, word, content, side? }[]`), the HoverPeekNewsletter panel (`onSubscribe` receives the email) and the types. Built on the Popover block: blur-and-rise entrance with rows arriving one by one, collision flipping, Escape and outside press close. The panel opens on hover, tap or focus and closes only on Escape, an outside press or its close button. `logo` takes an image URL or any node. Reduced motion shows the end state. Pulls in ui-hover-peek-popup-kit.",
  },
  "hover-peek-contact": {
    title: "Hover Peek Contact",
    description:
      "An editorial statement where hovering a highlighted phrase blurs open a contact form with logo chips for the channels people already use. Opens on hover, tap or keyboard focus.",
    categories: ["marketing", "forms", "typography"],
    docs: "Named exports: HoverPeekPopup (the statement, `popups` is `{ id, word, content, side? }[]`), the HoverPeekContact panel (`channels` is `{ id, label, logo, href }[]`, `onSubmit` receives `{ email, message }`) and the types. Built on the Popover block: blur-and-rise entrance with rows arriving one by one, collision flipping, Escape and outside press close. The panel opens on hover, tap or focus and closes only on Escape, an outside press or its close button. `logo` takes an image URL or any node. Reduced motion shows the end state. Pulls in ui-hover-peek-popup-kit.",
  },
  "hover-peek-chat": {
    title: "Hover Peek Chat",
    description:
      "An editorial statement where hovering a highlighted phrase blurs open a small chatbot with starter questions and a typing state. Opens on hover, tap or keyboard focus.",
    categories: ["marketing", "forms", "typography"],
    docs: "Named exports: HoverPeekPopup (the statement, `popups` is `{ id, word, content, side? }[]`), the HoverPeekChat panel (`suggestions`, and `getReply` returns the answer, sync or async) and the types. Built on the Popover block: blur-and-rise entrance with rows arriving one by one, collision flipping, Escape and outside press close. The panel opens on hover, tap or focus and closes only on Escape, an outside press or its close button. `logo` takes an image URL or any node. Reduced motion shows the end state. Pulls in ui-hover-peek-popup-kit.",
  },
  "hover-peek": {
    title: "Hover Peek",
    description:
      "An editorial manifesto typography section with interactive word hovers that blur a tilted deck of photos in under the cursor, then let them drift away.",
    categories: ["marketing", "layout", "typography"],
    docs: "Named exports: HoverPeek, DEFAULT_HOVER_PEEK_HIGHLIGHTS, DEFAULT_STATEMENT, HoverPeekHighlight, HoverPeekProps. Progressive card stacking on hover with alternating tilts, a soft blur-in and blur-out, keyboard focus and tap support, reduced motion, responsive card size and a theme colour accent.",
  },
  "arc-process": {
    title: "Arc Process",
    description:
      "A scroll-driven process section: milestones sit on a rotating arc, the progress stroke traces to the open step, and a card with its timing and summary hangs from the apex. Drag, scroll, use the arrow keys or the step dots.",
    categories: ["marketing", "layout", "scroll"],
    docs: "Named exports: ArcProcess, DEFAULT_ARC_STEPS, ARC_COLOR_PRESETS and the ArcProcessStep, ArcProcessProps types. Props: steps ({ id, stepNumber, title, description, icon, meta? }), badgeText, title, highlightWord, highlightShape, subtitle, themeColor, autoPlay, autoPlayInterval. Page scroll, wheel, drag, arrow keys and the dots all move the ring; auto-play pauses on hover and when off screen. Installs ui-process-kit and ui-animated-icons. No animation library.",
  },
  "comparison-timeline": {
    title: "Comparison Timeline",
    description:
      "A scroll-driven comparison of launch times: a playhead crosses a ruler of weeks while each competitor's lane fills block by block with the work it leaves out, and your own lane launches on day one. Phones get a comparison table.",
    categories: ["marketing", "layout", "scroll"],
    docs: "Named export: ComparisonTimeline, plus the ComparisonLane, ComparisonStep, ComparisonOurs and ComparisonTimelineLabels types. Props: lanes ({ id, name, mark?, color?, steps: { id, label, short?, description?, note?, icon?, duration, coverage? }[] }), ours ({ name, mark?, label?, milestones? }), eyebrow, title, highlight, description, footer, weekHours, dayHours, runway, stageHeight, labels. Step `duration` is in hours. Pins with position: sticky and is driven by GSAP ScrollTrigger on the nearest scrolling ancestor (or the window), so it needs real page height; `runway` sets how far the reader scrolls while it is pinned and `stageHeight` should match the scrolling viewport (default 100svh). Under prefers-reduced-motion it shows the finished timeline without pinning.",
    usageDependencies: ["button"],
  },
  "process-timeline": {
    title: "Process Timeline",
    description:
      "A vertical process timeline whose beam fills as you scroll. Each step lights up when the beam reaches it, with a checklist of deliverables and a timing label. One column on phones, alternating cards around the rail on desktop.",
    categories: ["marketing", "layout", "scroll"],
    docs: "Named exports: ProcessTimeline and the ProcessTimelineStep, ProcessTimelineProps types. Props: steps ({ id, stepNumber, title, description, icon, meta?, points? }), badgeText, title, highlightWord, highlightShape, subtitle, themeColor. When the whole list fits on screen the steps light up one after another instead of following the scroll. Installs ui-process-kit and ui-animated-icons. No animation library.",
  },
  "process-stepper": {
    title: "Process Stepper",
    description:
      "A tabbed how-it-works section: a row of progress bars above one panel with the step's copy, checklist and a stage for a screenshot or mock. The open step's bar fills while it plays, then the next step opens and its content blurs in piece by piece.",
    categories: ["marketing", "layout"],
    docs: "Named exports: ProcessStepper and the ProcessStepperStep, ProcessStepperProps types. Props: steps ({ id, stepNumber, title, description, icon, meta?, points?, visual? }), badgeText, title, highlightWord, highlightShape, subtitle, themeColor, defaultStep, autoPlay (default true), autoPlayInterval (default 6000). Tabs follow the ARIA tab pattern (arrow keys, Home, End). Auto-play pauses on hover, focus and when off screen, and is off under prefers-reduced-motion. Installs ui-process-kit and ui-animated-icons. No animation library.",
  },
  "voice-note": {
    title: "Voice Note",
    description:
      "A hold-to-record voice note pill that morphs into a live recorder and a scrubbable player, with slide-to-cancel, slide-up-to-lock and two looks: a calm default and an aurora glow that follows your voice.",
    categories: ["communication", "media", "actions"],
    docs: "Named exports: VoiceNote, VoiceNoteProps, VoiceNoteRecordResult, VoiceNoteVariant. Variants: default | aurora. Supports hold-to-record, slide-to-cancel, slide-up-to-lock, real or simulated audio capture, live waveform and playback with seeking.",
  },
  "modern-scroll-stack": {
    title: "Modern Scroll Stack",
    description:
      "A scroll-driven card stack in four layouts (deck, ledger, fan, pile) and two skins. Cards pin one after another, buried cards shrink and dim, and contents blur in as each card settles.",
    categories: ["scroll", "marketing", "data-display"],
    docs: "Named export: ModernScrollStack (also default export), DEFAULT_MODERN_SCROLL_STACK_ITEMS, ModernScrollStackItem, and ModernScrollStackProps.",
  },
  "not-found-hyperspace": {
    title: "Not Found Hyperspace",
    description:
      "A full-page 404 with light streaks that fly out of a soft glow behind a focus-pulled 404, plus buttons and a shortcuts pill track with a sliding hover pill.",
    categories: ["marketing", "layout", "feedback"],
    docs: "Named and default export: HyperspaceNotFoundSection and the HyperspaceNotFoundSectionProps type. Pass `code` (default \"404\"), `title`, `description`, `primaryAction` and `secondaryAction` ({ label, href?, onClick?, icon? }), `shortcutsTitle`, `shortcuts` ({ label, href?, onClick?, icon? }[]), `showShortcuts`, `color`, `linkComponent` and `className`. Installs ui-not-found-parts, ui-not-found-types and ui-animated-icons.",
  },
  "not-found-search": {
    title: "Not Found Search",
    description:
      "A full-page 404 with a search field and a suggestions card. Category tabs use a sliding pill, the rows filter as you type and share a sliding hover pill.",
    categories: ["marketing", "layout", "feedback", "forms"],
    docs: "Named and default export: SearchNotFoundSection and the SearchNotFoundSectionProps type. Pass `suggestions` (NotFoundSuggestion[]: { label, description?, href, category?, icon? }; each category becomes a tab), `placeholder`, `onSearch(query)` for the submit, `code`, `title`, `description`, `primaryAction`, `secondaryAction`, `color`, `linkComponent` and `className`. Installs ui-not-found-parts, ui-not-found-types and ui-animated-icons.",
  },
  "not-found-broken-link": {
    title: "Not Found Broken Link",
    description:
      "A full-page 404 with a plug and a socket that drift toward each other, the failed address in a small chip, and a shortcuts pill track.",
    categories: ["marketing", "layout", "feedback"],
    docs: "Named and default export: BrokenLinkNotFoundSection and the BrokenLinkNotFoundSectionProps type. Pass `path` (the failed address, shown struck through), `code`, `title`, `description`, `primaryAction`, `secondaryAction`, `shortcutsTitle`, `shortcuts`, `showShortcuts`, `color`, `linkComponent` and `className`. Installs ui-not-found-parts, ui-not-found-types and ui-animated-icons.",
  },
  "not-found-map": {
    title: "Not Found Map",
    description:
      "A full-page 404 over drifting topographic contours, with a dashed route that draws itself to a bobbing pin marked with a question mark. Good for shops, travel and delivery sites.",
    categories: ["marketing", "layout", "feedback"],
    docs: "Named and default export: MapNotFoundSection and the MapNotFoundSectionProps type. Pass `code`, `title`, `description`, `primaryAction`, `secondaryAction`, `shortcutsTitle`, `shortcuts`, `showShortcuts`, `color`, `linkComponent` and `className`. Installs ui-not-found-parts, ui-not-found-types and ui-animated-icons.",
  },
  "ui-not-found-parts": {
    description:
      "The shared pieces of the not-found designs: the section shell that pauses off screen, the blur-in entrance keyframes, the two action buttons and the shortcuts list with a sliding hover pill.",
    categories: ["marketing", "feedback"],
    docs: "Exports NotFoundShell, NotFoundActions, NotFoundShortcuts, rise, seeded and the NOT_FOUND_TRAY, NOT_FOUND_WELL and NOT_FOUND_EASE class strings. Not used on its own.",
  },
  "ui-not-found-types": {
    description:
      "The ShortcutItem, NotFoundAction and NotFoundSuggestion types and the shared props used by the not-found items.",
    categories: ["marketing", "feedback"],
    docs: "Type exports only: ShortcutItem, NotFoundAction, NotFoundSuggestion, NotFoundBaseProps and NotFoundShortcutProps. Not used on its own.",
  },
  "error-terminal": {
    title: "Error Terminal",
    description:
      "A full-page error screen as a soft diagnostic console, with Trace, Request and Runtime tabs on a sliding pill, one-click copy, and retry and home actions. Use it for developer tools and root error boundaries.",
    categories: ["marketing", "layout", "feedback"],
    docs: "Named and default export: ErrorTerminal and the ErrorTerminalProps type. Pass `errorCode` (default \"500\"), `title`, `description`, `errorDetails` (shown on the Trace tab), `errorId`, `onRetry`, `onHome`, `onSupport` and `className`. The copy button needs a secure context (HTTPS or localhost). No animation library; motion stops under prefers-reduced-motion.",
  },
  "error-unplugged": {
    title: "Error Unplugged",
    description:
      "A full-page error screen with an illustration of a cable pulled from its socket, a flickering spark and a large soft status number. Use it for a friendly 500 page in a consumer or SaaS app.",
    categories: ["marketing", "layout", "feedback"],
    docs: "Named and default export: ErrorUnplugged and the ErrorUnpluggedProps type. Pass `errorCode` (default \"500\"), `title`, `description`, `errorId` (shown as a copyable reference), `onRetry`, `onHome`, `onSupport` and `className`. It draws no surface of its own, so it sits on your page background. No animation library; motion stops under prefers-reduced-motion.",
  },
  "error-status-board": {
    title: "Error Status Board",
    description:
      "A full-page incident screen with a Services tab (health, 30-day bars, latency) and a Timeline tab on a sliding pill. Use it for a 503 page on a platform that publishes its own status.",
    categories: ["marketing", "layout", "feedback"],
    docs: "Named and default export: ErrorStatusBoard and the ErrorStatusBoardProps and IncidentUpdate types. Pass `services` (ServiceStatusItem[]: name, status, latency), `updates` (IncidentUpdate[]: time, label, state), `title`, `description`, `errorId` (the incident id), `onRetry`, `onHome`, `onSupport` (the subscribe action) and `className`. Both tabs stay mounted, so the card never changes height. No animation library; motion stops under prefers-reduced-motion.",
  },
  "error-maintenance": {
    title: "Error Maintenance",
    description:
      "A full-page maintenance screen with a live countdown, an animated server rack and a notify-me email field. Use it for planned downtime and 503 pages.",
    categories: ["marketing", "layout", "feedback"],
    docs: "Named and default export: ErrorMaintenance and the ErrorMaintenanceProps type. Pass `resumeAt` (Date, timestamp or ISO string; the countdown starts after mount), `errorCode` (default \"503\"), `title`, `description`, `onNotify(email)` (may be async), and `className`. No animation library; motion stops under prefers-reduced-motion.",
  },
  "ui-error-kit": {
    description:
      "The ServiceStatusItem type, shared base props, the copy and retry hook, the arrival and soft-loop hooks, and the status chip, copy chip and action row used by the four error items.",
    categories: ["marketing", "feedback"],
    docs: "Named exports: useErrorActions, useErrorArrival, useSoftLoop, ErrorActions, StatusChip, CopyChip, PulseDot, ERROR_TRAY, ErrorSectionBaseProps and the ServiceStatusItem type. Not used on its own.",
  },
  "secure-envelope": {
    description:
      "Deprecated all-in-one wrapper for the envelope designs. Install voucher-envelope, folder-envelope, smart-card-envelope, train-ticket-envelope or boarding-pass-envelope, or build your own on envelope.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Default and named export: SecureEnvelope (also ConfidentialFolder), which maps `cardDesign` and `data` onto the matching design. It re-exports Envelope and its parts, the five designs, their seal art, aliases and prop types, and therefore installs all of them. Import the per-design files in new code.",
  },
  envelope: {
    title: "Envelope",
    description:
      "A tinted sleeve with a double-sided card that slides out, lands on the sleeve and flips in 3D. Compose it from sleeve, card and face parts to reveal a ticket, pass, dossier or invitation.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named exports: Envelope, useEnvelope, the parts EnvelopeSleeve, EnvelopeCard, EnvelopeFront, EnvelopeBack, EnvelopeBadge, EnvelopeEmblem, EnvelopeTitle, EnvelopeBarcode, EnvelopeLabel, EnvelopeStat, EnvelopeStatList, EnvelopeStamp, EnvelopeBand, EnvelopePerforation, EnvelopeLiveDot, and the types. `interactionMode` is step-flip (default, three clicks) or auto-flip; `color`, `fill`, `sleeveTint`, `initialPeek` (capped at 14% of the sleeve), `hoverPeek` (30%) and `cardVariant` (adaptive | ivory) shape it. CSS transforms only; reduced motion skips the movement.",
  },
  "voucher-envelope": {
    title: "Voucher Envelope",
    description:
      "A reward voucher in a tinted sleeve with a classified crest. One click slides the card out and flips it to its terms.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named and default export: VoucherEnvelope, VOUCHER_DEFAULTS (the sample copy) and the VoucherEnvelopeProps type. Pass fields such as `sleeveTitle`, `frontTitle`, `highlightQuote`, `metrics` ({ label, value }[]), plus any `envelope` prop. Installs envelope and ui-envelope-seal.",
  },
  "folder-envelope": {
    title: "Folder Envelope",
    description:
      "A manila dossier folder stamped CONFIDENTIAL, with a hot pink card that slides out of it.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named and default export: FolderEnvelope, FOLDER_DEFAULTS and the FolderEnvelopeProps type. Pass fields such as `idNumber`, `tagline`, `stampBadge`, `dossierNumber`, `metrics`; `color` paints sleeve and card in one colour. Installs envelope and ui-envelope-seal.",
  },
  "smart-card-envelope": {
    title: "Smart Card Envelope",
    description:
      "A biometric identity card in a key-vault sleeve, with a chip, an NFC glyph and a clearance badge. Three clicks: open, flip to the signature side, close.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named and default export: SmartCardEnvelope, SMART_CARD_DEFAULTS, the circuit, chip and NFC art (CyberNexusSeal, SmartChipGlyph, NfcContactlessGlyph, CyberCircuitWatermark) and the SmartCardEnvelopeProps type. Pass fields such as `holderName`, `roleTitle`, `authLevel`, `securityKey`, `hashSignature`. Installs envelope.",
  },
  "train-ticket-envelope": {
    title: "Train Ticket Envelope",
    description:
      "A rail ticket with passenger, route and seat wells and a tear-off barcode stub. The back is the operator's face.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named and default export: TrainTicketEnvelope, TRAIN_TICKET_DEFAULTS, the Hyperbolt art (HyperboltTrainLogo, TrainWatermark, HyperboltSleeveSeal) and the TrainTicketEnvelopeProps type. Pass fields such as `passengerName`, `routeText` (split at the dash or arrow), `departureTime`, `seatNumber`, `trainNumber`. Installs envelope.",
  },
  "boarding-pass-envelope": {
    title: "Boarding Pass Envelope",
    description:
      "An airline boarding pass with large origin and destination codes, flight details and a stub. The back lists lounge, tier and baggage.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named and default export: BoardingPassEnvelope, BOARDING_PASS_DEFAULTS, the aviation art (AviationRadarSeal, FlightWingsLogo, AirplaneWatermark) and the BoardingPassEnvelopeProps type. Pass fields such as `passengerName`, `flightRoute` (split into two airport codes) or `origin` and `destination`, `flightNumber`, `gate`, `seatNumber`. Installs envelope.",
  },
  "ui-envelope-seal": {
    description:
      "The classified security crest drawn by the voucher and folder envelope items.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: ClassifiedSeal and OrbitalSpirograph (the same drawing under its old name). Not used on its own.",
  },
  "scroll-split-cards": {
    description:
      "A cinematic scroll-driven storytelling card component that splits a seamless panoramic image into three panels, expands gaps, flips 180° in 3D into editorial narratives, and glides away.",
    categories: ["scroll", "media", "marketing"],
    docs: "Named export: ScrollSplitCards.",
  },
  "confidential-folder": {
    description:
      "An interactive confidential folder sleeve with a card that slides out horizontally on hover and gracefully elevates on click.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named export: ConfidentialFolder, OrbitalSpirograph.",
  },
  "faq-section": {
    description:
      "A complete animated FAQ website section pairing an editorial header with a dynamic morphing nature photography canvas and an expandable question accordion.",
    categories: ["marketing", "layout"],
    docs: "Named export: FAQSection (also default export); AnimatedFAQBlock and the FAQItem type are also exported; the sample data FAQ_ITEMS lives in faq-section-data.ts, which installs alongside. The two-column layout is its own item, faq-two-column; `variant=\"two-column\"` still forwards to it (deprecated, one release), as do the TwoColumnFAQSection and DEFAULT_SUPPORT_TEAM re-exports.",
  },
  "faq-two-column": {
    description:
      "A two-column FAQ section: a sticky headline and support-team contact card on the left, an expandable question list on the right. Use it for help and support pages with many questions.",
    categories: ["marketing", "layout"],
    docs: "Named exports: TwoColumnFAQSection (also default), DEFAULT_SUPPORT_TEAM and the TwoColumnFAQItem type; sample data TWO_COLUMN_FAQ_ITEMS lives in faq-two-column-data.ts, which installs alongside. Items are text only ({ id, question, answer, category? }). `supportTeam` ({ name, src }[]) and `supportEmail` fill the contact card; pass an empty `supportTeam` to hide it. `defaultActiveId` sets the open question. No variants: it uses theme tokens.",
  },
  "faq-veloce": {
    description:
      "A centred FAQ section from the Veloce template: a two-line headline over a flat question list where any number of answers stay open, closed by a still-have-questions call-to-action card.",
    categories: ["marketing", "layout"],
    docs: "Named exports: FAQVeloceSection (also default) and the VeloceFAQItem type; sample data VELOCE_FAQ_ITEMS lives in faq-veloce-data.ts, which installs alongside. Items are { id, question, answer } and the answer can be any node. `title` breaks lines on `\\n`. `defaultOpenIds` sets which questions open first; any number can be open. The card takes `ctaEyebrow` (pass an empty string to drop the card), `ctaTitle`, `ctaLabel` and either `ctaHref` or `onCtaClick`; `ctaAction` replaces the button with your own node. No animation library: all motion is CSS.",
  },
  "ui-platform-grid-kit": {
    description:
      "The shared parts of the Platform Grid showcase items: a dependency-free entrance layer, the dark-mode flag, the flipping and counting numbers, and the looping icons.",
    categories: ["marketing", "utilities"],
    docs: "Not used on its own: the platform-grid-segments, -compose, -growth and -plans items import it. Named exports include m (div, span, p, h3, button, img, svg, path, circle with initial, animate, whileInView and transition props), useReducedMotion, useIsDark, AnimatedCounter, FlipCounter, LoopingAnimatedIcon, RadarIconBadge, AnimatedEyeIcon and AnimatedTransactionalIcon.",
  },
  "ui-faq-kit": {
    description:
      "The shared question list behind the FAQ items: one card per question, in the Accordion inset style, with the answer in a soft well. Installs with them; you rarely add it yourself.",
    categories: ["marketing", "utilities"],
    docs: "Not used on its own. Named exports: FAQList, FAQ_STYLES and the FAQ_WELL, FAQ_SURFACE, FAQ_EASE class tokens, plus the FAQListItem type. `FAQList` is controlled (`activeId`, `onChange`) and shows one open question at a time.",
  },
  "animated-faq": {
    description:
      "An FAQ section pairing an accordion of questions with a picture canvas that resizes and crossfades to each open answer. Use it for landing-page FAQs that should feel editorial rather than list-like.",
    categories: ["marketing", "layout"],
    docs: "Named export: AnimatedFAQBlock (also the default export); the sample data `FAQ_ITEMS` lives in animated-faq-data.ts, which installs alongside. All motion is CSS — no animation library. Its question tray and canvas come from the shared ui-faq-kit item.",
  },
  "animated-faq-visuals": {
    description:
      "Theme-adaptive interactive visual preview components (CLI terminal, token customizer, MIT license certificate, performance HUD) for animated FAQ sections.",
    categories: ["marketing", "data-display"],
    docs: "Exports: CLIInstallationVisual, ThemingVisual, LicensingVisual, PerformanceVisual.",
  },
  "card-stack": {
    description:
      "A layered deck of cards featuring fluid drag-to-discard gestures, button-driven directional slide animations, and realistic depth perspective. For a looping three-card fan, use card-fan.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named export: CardStack (also default) and the CardStackItem and CardStackProps types. Accepts items, visibleCards, swipeToDismiss, canDismissLastCard, loop, showHeader, and showNavigation. `layout=\"fan\"` (with `autoPlay` and `autoPlayInterval`) still works but is deprecated: it renders CardFan, which installs with this item. Installs ui-card-stack-kit.",
  },
  "card-fan": {
    description:
      "Three cards at once, the front one large between two smaller tilted ones. It loops forever, moves on by itself and pauses on hover and focus.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named export: CardFan (also default) and the CardFanProps type; CardStackItem is re-exported. Accepts items, title, defaultIndex, onCardChange, renderCard, cardClassName, showHeader, showNavigation, autoPlay (true) and autoPlayInterval (3200 ms). Click a side card or use the arrows to move; it has no swipe or dismiss props. Installs ui-card-stack-kit.",
  },
  "ui-card-stack-base": {
    description:
      "The card item type, card surface, round button, edge mask and intro timing shared by the card stack and card fan items, in both builds. Installs with them; you rarely add it yourself.",
    categories: ["data-display"],
    docs: "Not used on its own. Named exports: CardStackItem, CardLayout, ROUND_BUTTON, CARD_SURFACE, EDGE_MASK, INTRO_STAGGER and INTRO_COPY_DELAY.",
  },
  "ui-card-stack-kit": {
    description:
      "The GSAP card engine behind the card stack and card fan items: poses, the card with its drag, the deck that keeps leaving cards mounted, the counter and the done panel. Installs with them; you rarely add it yourself.",
    categories: ["data-display"],
    docs: "Not used on its own: the GSAP card-stack and card-fan items import it. Named exports: CardDeck, Counter, DonePanel, reveal, stopReveal and the DeckEntry type.",
  },
  wallet: {
    description:
      "An interactive fintech cardholder wallet component featuring 3 serially staggered cards, curved pocket scoop, bottom thumb cutout, and light/dark mode styling.",
    categories: ["data-display", "marketing", "actions"],
    docs: "Named export: Wallet. Accepts cards array, overallBalance, allowReveal, and autoRevealOnHover.",
  },
  "wallet-stack": {
    description:
      "An Apple Wallet style stack of payment cards drawn at real card size, with chip, contactless mark, number, holder and expiry. Closed, the cards overlap with a strip of each showing; tap one and it lifts to the top while the rest tuck under it. Top up and Freeze are liquid-fill buttons that confirm when done; recent activity sits below.",
    categories: ["data-display", "actions"],
    docs: "Named exports: WalletStack (also default), DEFAULT_STACK_CARDS and the WalletStackCard, WalletStackActivity, WalletStackAction and WalletStackProps types. Props: cards (id, name, balance as a number, currency, last4, holder, expiry, tag, gradient classes, tone, activity), defaultActiveId, issuer (the wordmark on every card), topUpAmount, onActiveChange, onAction ('top-up' | 'freeze'), hint. Cards use the ISO ID-1 ratio (85.6 x 53.98 mm) and scale with the container width. Escape closes the open card.",
  },
  "wallet-balance": {
    description:
      "A multi-currency account card in the Wise and Revolut style: a hide-balance toggle, a big balance that blurs between currencies on a sliding switch, and Add, Send and Transfer dialogs (built on the Dialog block) that validate, pour a liquid-fill button, move the money, end on a success screen and add the transaction to a list that scrolls after five rows.",
    categories: ["data-display", "actions"],
    docs: "Named exports: WalletBalance (also default), DEFAULT_WALLET_ACCOUNTS, DEFAULT_WALLET_CONTACTS, DEFAULT_WALLET_RATES and the WalletAccount, WalletTransaction, WalletContact, WalletBalanceEvent and WalletBalanceProps types. Props: defaultAccounts (id, currency, label, balance as a number, transactions with signed amounts), defaultAccountId, defaultHidden, contacts (id, name), rates (units per base currency, used by Transfer), source (text shown in Add money), onTransaction ({ type: 'add' | 'send' | 'transfer', ... }), onAccountChange. State is internal and starts from the default props. Installs dialog, liquid-fill-button and ui-wallet-parts.",
  },
  "wallet-pots": {
    description:
      "A savings wallet in the Monzo pots style: your available balance and goal pots. Tap a pot and a dialog opens with everything: pick an amount, move money in or out, fill the goal, edit or close it, and see its activity. Buttons pour liquid and end on a success screen. The last move can be undone. Lists scroll after five rows.",
    categories: ["data-display", "actions"],
    docs: "Named exports: WalletPots (also default), DEFAULT_WALLET_POTS and the WalletPot, WalletPotsEvent, WalletPotsDirection and WalletPotsProps types. Props: defaultPots (id, name, saved, goal), defaultBalance, currency (ISO code), amounts (the choices offered), onChange ({ type: 'move' | 'create' | 'edit' | 'close', ... }). State is internal and starts from the default props; an undo reports the reverse move. Amounts are numbers in major units and are formatted with Intl.NumberFormat. Installs dialog, liquid-fill-button and ui-wallet-parts.",
  },
  dashboard: {
    description:
      "An admin dashboard home: greeting with all-time totals, a period switch, an overview chart with a tab per metric, activity feed, traffic sources, visitors by country and top authors.",
    categories: ["data-display", "layout"],
    docs: "Named exports: Dashboard (also the default) and the DashboardMetric, DashboardPoint, DashboardTotal, DashboardActivity, DashboardShare, DashboardAuthor, DashboardLinks and DashboardPeriod types. Every number comes from props: `metrics` carry a series per period (day | week | month, oldest first) and an optional `change` per period; `sources`, `countries` and `authors` are keyed by period; `activity` items have a type of user | post | payment | message. Pass `linkComponent` (e.g. next/link) for the panel links and `onExport` to replace the built-in CSV. Composes toggle-group (segmented), chart and popover. Clock-dependent text renders after mount, so server and client markup agree.",
  },
  "counter-section": {
    description:
      "Growth cards: a stats section with one card per stat. The figures count up, roll or blur in when scrolled into view, and each card lifts on hover.",
    categories: ["marketing", "data-display"],
    docs: "Named export: CounterSection (also the default) plus the CounterStat, CounterEffect and CounterSectionProps types. effect: 'blur' (default) | 'roll' | 'count'. `stats` is CounterStat[]: value, prefix, suffix, decimals, label, sublabel, change, trend ('up' | 'down') and icon (an animated icon component). Optional eyebrow, heading and description; children render under the description, for a button. Installs animated-number and ui-counter-section-parts.",
  },
  "counter-feature-tiles": {
    description:
      "Stat tiles in a row, stacked on a phone. The first tile is solid primary with a huge figure, the others are frosted.",
    categories: ["marketing", "data-display"],
    docs: "Named export: CounterFeatureTiles (also the default) plus the CounterFeatureTilesProps, CounterStat and CounterEffect types. `stats` is CounterStat[] (value, prefix, suffix, decimals, label as the caption, icon); the first tile is the wide one when there are three. The first tile is the featured one. effect: 'blur' (default) | 'roll' | 'count'. Installs animated-number and ui-counter-section-parts.",
  },
  "counter-impact-cards": {
    description:
      "Picture cards: a big figure and a caption beside an illustration, with a tint rising from the bottom and a note along the edge. Three across on a desktop, stacked on a phone.",
    categories: ["marketing", "data-display"],
    docs: "Named export: CounterImpactCards (also the default) plus the CounterImpactStat, CounterImpactCardsProps and CounterEffect types. `stats` is CounterImpactStat[]: value, prefix, suffix, decimals, label, note and media (any node, usually an <img> or <svg>). The picture swaps sides on every other card. Optional heading and description. Installs animated-number and ui-counter-section-parts.",
  },
  "counter-divider-grid": {
    description:
      "A grid of figures divided by hairlines that fade out toward the edges, under a centred header. A soft highlight slides to the figure under the pointer.",
    categories: ["marketing", "data-display"],
    docs: "Named export: CounterDividerGrid (also the default) plus the CounterGridStat, CounterDividerGridProps and CounterEffect types. `stats` is CounterGridStat[]: value, prefix, suffix, decimals, label. Three columns from md (the prefix and suffix are drawn smaller, in the theme colour), one column on a phone. Optional badge, heading and description. effect: 'roll' (default) | 'blur' | 'count'. Installs animated-number and ui-counter-section-parts.",
  },
  "counter-trend-cards": {
    description:
      "Insight cards with a title, a period dropdown, a big figure, a curve that draws itself in and a round button. Three across on a desktop, stacked on a phone.",
    categories: ["marketing", "data-display"],
    docs: "Named export: CounterTrendCards (also the default) plus the CounterTrendStat, CounterTrendPeriod, CounterTrendShape, CounterTrendCardsProps and CounterEffect types. `stats` is CounterTrendStat[]: title, label, caption, value or periods ({ label, value }[], which fill the dropdown and drive the figure), defaultPeriod, shape ('plateau' | 'wave' | 'rise'), color (any CSS colour, default primary, chart-2, chart-1), href, prefix, suffix, decimals. ctaLabel names the round button. Installs animated-number, select and ui-counter-section-parts.",
  },
  "counter-scrub-cards": {
    description:
      "Metric cards with a tall figure and a curve in the corner. A dashed rule and a tooltip follow the pointer from point to point; the arrow keys do the same.",
    categories: ["marketing", "data-display"],
    docs: "Named export: CounterScrubCards (also the default) plus the CounterScrubStat, CounterScrubPoint, CounterScrubCardsProps and CounterEffect types. `stats` is CounterScrubStat[]: title, value, note, change, trend, period, tone ('positive' green | 'negative' red | 'neutral'), series ({ label, value }[], at least two points), defaultIndex, unit, prefix, suffix, decimals. The curve is a role=slider: pointer or Home, End and arrow keys read a point. Installs animated-number and ui-counter-section-parts.",
  },
  "ui-counter-section-parts": {
    description:
      "The counting figure, stat cell, change chip and section header shared by the counter sections. Installs with them; you rarely add it yourself.",
    categories: ["marketing", "data-display"],
    docs: "Not used on its own: the counter-* items import it. Exports StatFigure, StatCell, ChangeChip, CounterHeader, formatStat, columnsFor, TRAY and the CounterStat and CounterEffect types.",
  },
  "cta-section": {
    description:
      "The original call-to-action router: one component that picks any of the cta-section designs with `variant`, plus the minimal and split looks. Install a single cta-section-* design instead unless you need to switch designs at runtime.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CTASection, CtaSection, the design components (CtaSectionBrandPillars and friends, and their older names ConcentricPortalCta, OrbitalLensCta, OfferShowcaseCta, MobileAppCta) and the PillarItem type. Pulls in every cta-section-* design. Accepts variant ('subscribe-folder' | 'brand-pillars' | 'minimal' | 'split' | 'concentric-portal' | 'offer-showcase' | 'mobile-app'). 'subscribe-folder' takes badge, heading (use \n for a line break), subheading, ctaText, placeholder, footnote, sponsors ({ name, logo?, href? }), highlights ({ title, description, icon? }), image, color, successText and onSubscribe(email), which may be async: resolve to pour the confirmation, throw to stay on the form. Also accepts a pillars array, custom heading, statement, summary metrics, and active accent color.",
  },
  "cta-section-subscribe-folder": {
    description:
      "Call-to-action section, subscribe folder: a newsletter card with an email field, a liquid-fill Subscribe button, cycling highlight cards and a hanging sponsor tab.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CtaSectionSubscribeFolder and its CtaSectionSubscribeFolderProps type. Accepts badge, heading (use \n for a line break), subheading, ctaText, placeholder, footnote, sponsors ({ name, logo?, href? }), highlights ({ title, description, icon? }), image, color, successText and onSubscribe(email), which may be async: resolve to pour the confirmation, throw to stay on the form. Pulls in ui-cta-section-kit.",
  },
  "cta-section-offer-showcase": {
    description:
      "Call-to-action section, offer showcase: a promotional offer card with a price that counts up, flanked by moving reels of photos.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CtaSectionOfferShowcase and its CtaSectionOfferShowcaseProps type. Accepts badge, heading, subheading, price, compareAtPrice, currency, period, savingsText, ctaText, ctaHref, footnote, images or mediaItems, enableHoverSlowdown and color. Pulls in ui-cta-section-kit.",
  },
  "cta-section-tablet": {
    description:
      "Call-to-action section, tablet: a headline with two buttons beside a tilted tablet that shows your product, on a soft card.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CtaSectionTablet and its CtaSectionTabletProps type. Accepts heading (use \n for a line break; text after it is muted), subheading, primaryCtaText, primaryCtaHref, secondaryCtaText (empty hides the button), secondaryCtaHref, previewImage, avatars and className. Self-contained: no other registry items.",
  },
  "cta-section-concentric-portal": {
    description:
      "Call-to-action section, concentric portal: a circular lens that expands as you scroll, ringed by orbiting monospace text on a canvas.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CtaSectionConcentricPortal and its CtaSectionConcentricPortalProps type. Accepts heading, subheading, phrase, ctaText, ctaHref, autoRotate, scrollProgress and color. Pulls in ui-cta-section-kit.",
  },
  "cta-section-brand-pillars": {
    description:
      "Call-to-action section, brand pillars: an interconnected call to action with service cards and a synchronised scorecard with animated progress meters.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CtaSectionBrandPillars and its CtaSectionBrandPillarsProps type. Accepts a pillars array, statement, summaryText, summaryScore, ctaText, ctaHref, activePillarId, onPillarChange and color. Pulls in ui-cta-section-kit.",
  },
  "cta-section-mobile-app": {
    description:
      "Call-to-action section, mobile app showcase: an iPhone mockup that glides from the centre to the left on scroll while the headline and store badges appear on the right.",
    categories: ["marketing", "layout"],
    docs: "Named exports: CtaSectionMobileApp and its CtaSectionMobileAppProps type. Accepts badge, heading (use \n for a line break), headingAccent, subheading, appleStoreHref, googlePlayHref, showAppStoreBadges, userName, userAvatar, featuredWorkoutTitle, featuredWorkoutImage, workoutDuration, workoutCalories, phonePosition and cardBackground. Pulls in ui-cta-section-kit.",
  },
  "ui-cta-section-kit": {
    description:
      "The shared parts of the call-to-action designs: the CtaSectionProps, PillarItem, CtaHighlight and CtaSponsor types, the theme colour resolver, the animated number and the default pillars. Installs with a cta-section design; you rarely add it yourself.",
    categories: ["marketing", "layout"],
    docs: "Not used on its own: the cta-section* items import it. Exports resolveThemeColor, AnimatedNumber, DEFAULT_PILLARS and useIsomorphicLayoutEffect, plus the CtaSectionProps, CtaSectionVariant, PillarItem, CtaHighlight and CtaSponsor types.",
  },
  "cta-signup": {
    description:
      "A closing sign-up section with an email field that confirms in place, rating and avatar proof beside the button, and a live product preview with a drawing trend line and drifting joins.",
    categories: ["marketing", "forms", "layout"],
    docs: "Named exports: CtaSignup (also the default) and the CtaSignupProps, CtaSignupAudience, CtaSignupPreview, CtaSignupProof, CtaSignupTicker and CtaSignupSubmit types. Pass `audiences` ({ id, label, icon?, heading, accent?, description, points, action?, preview }); the switch shows from two and re-aims the copy, button and preview. `preview` is { title, metric, series, activity }. Other props: `badge`, `placeholder`, `note`, `proof` ({ avatars, rating?, label }), `ticker` (up to three { name, action, avatar? }), `successTitle` and `successMessage` ({email} is replaced). `onSubmit({ email, audience })` may be async: resolve to show the confirmation, throw to stay on the form with the message. Without `onSubmit` the form simulates a request. Composed from the pill-tabs, avatar-stack and animated-icons items, which install alongside it. Plain CSS keyframes, no animation library; reduced motion shows the end state.",
  },
  "homepage-hero": {
    description:
      "A feature-rich hero section with animated word text, interactive CLI copy badge, gradient action buttons, and feature list.",
    categories: ["marketing", "layout"],
  },
  "horizontal-rail": {
    description:
      "A horizontal sliding rail layout with smooth drag inertia, snapping cards, and navigation controls. Use it for showcasing products, media cards, or horizontal content.",
    categories: ["layout", "scroll", "media"],
  },
  // ---- Curated in Phase 3. Verified against source. ----
  "action-buttons": {
    description:
      "The old all-in-one action buttons item, kept so existing installs keep working. It re-exports the ten buttons and installs all of them. For a new project install one button by name instead.",
    categories: ["actions", "forms"],
    docs: "Deprecated wrapper. Named exports: AsyncButton, WaitlistButton, HoldToConfirm, SlideToConfirm, StarButton, FollowButton, SplitButton, AddToCart, PaymentButton, InteractiveButton, and their props types. Each lives in its own item (async-button, waitlist-button, hold-to-confirm, slide-to-confirm, star-button, follow-button, split-button, add-to-cart-button, payment-button, interactive-button), which installs with it.",
  },
  "async-button": {
    description:
      "A button that runs an async action: a spinner after a short delay, then a checkmark, then back. Use it for save, submit and refresh buttons.",
    categories: ["actions", "forms"],
    docs: "Named export: AsyncButton and the AsyncButtonProps type. `action` is `() => Promise<void>` and runs on click; `loadingDelay` (200 ms) holds the spinner back so fast actions skip it; `successDuration` (1500 ms) is how long the checkmark stays. Children are the idle label. Other button attributes pass through. Installs ui-action-button-kit.",
  },
  "waitlist-button": {
    description:
      "A button that expands into an inline email form and rolls the returned queue position in an odometer. Use it to join a waitlist without a modal.",
    categories: ["actions", "forms"],
    docs: "Named exports: WaitlistButton and the WaitlistButtonProps and WaitlistResult types. `action(email)` submits and may return `{ position }`, which the odometer rolls in; `label`, `submitLabel`, `placeholder`, `successLabel`, `successMessage` and `errorMessage` set the copy. A rejected action shows `errorMessage`. Installs ui-action-button-kit.",
  },
  "hold-to-confirm": {
    description:
      "A press-and-hold button with a hinged trash lid and a linear fill. Use it to confirm a destructive action such as delete.",
    categories: ["actions", "forms"],
    docs: "Named export: HoldToConfirm and the HoldToConfirmProps type. `action` runs once the hold completes; `holdDuration` is the hold time in ms (1200); an early release shows `hintLabel`. `label`, `pendingLabel`, `doneLabel` and `errorLabel` set the copy. It stays on the done state until `resetAfter` (ms) is set. Installs ui-action-button-kit.",
  },
  "star-button": {
    description:
      "A split counter button with a spring star or upvote icon and an odometer count. Use it for stars, likes and upvotes, including a live GitHub star count.",
    categories: ["actions", "forms"],
    docs: "Named export: StarButton and the StarButtonProps type. `icon` is star | upvote; `count` seeds the odometer; `repo` (owner/name) fetches the live GitHub star count and turns the button into a link, `href` overrides the link. `pressed`, `defaultPressed` and `onPressedChange` control the pressed state. Installs ui-action-button-kit.",
  },
  "follow-button": {
    description:
      "A follow button whose icon morphs between follow and following, with an unfollow label on hover. Use it on profile cards and people lists.",
    categories: ["actions", "forms"],
    docs: "Named export: FollowButton and the FollowButtonProps type. `following`, `defaultFollowing` and `onFollowingChange` control the state (the handler may return a promise); `name` feeds the accessible label; `followLabel`, `followingLabel` and `unfollowLabel` set the copy. Installs ui-action-button-kit.",
  },
  "split-button": {
    description:
      "A primary action button joined to an animated menu of modes, such as deploy targets. Use it when one action has a few variants.",
    categories: ["actions", "forms"],
    docs: "Named exports: SplitButton and the SplitButtonProps and SplitOption types. `options` are { value, label, description?, icon? }; `defaultValue` picks the first mode; `onAction(value)` runs the chosen option and may return a promise, which shows the running and done icons. `menuLabel` labels the menu trigger. Installs ui-action-button-kit.",
  },
  "add-to-cart-button": {
    description:
      "An add-to-cart button that drops a parcel into a basket and becomes a rolling quantity stepper. Use it on product cards and listings.",
    categories: ["commerce", "actions"],
    docs: "Named export: AddToCart and the AddToCartProps type (the item is add-to-cart-button, the export keeps the name AddToCart). `price` and `label` set the copy; `quantity`, `defaultQuantity` and `onQuantityChange` control the count (the handler may return a promise); `max` caps the stepper. Installs ui-action-button-kit.",
  },
  "payment-button": {
    description:
      "A checkout button that moves from idle through processing to paid, and shakes into a failed state on error. Use it for pay and purchase actions.",
    categories: ["commerce", "actions"],
    docs: "Named export: PaymentButton and the PaymentButtonProps type. `amount` and `label` set the idle text; `action` runs the payment and a rejected promise shows the failed state for `failedDuration` ms. `processingLabel`, `paidLabel` and `failedLabel` set the copy. It stays on paid until `resetAfter` (ms) is set. Installs ui-action-button-kit.",
  },
  "interactive-button": {
    description:
      "A download-style button with a live progress sweep or an indeterminate creep. Use it for downloads, exports and uploads that can report progress.",
    categories: ["actions", "forms"],
    docs: "Named export: InteractiveButton and the InteractiveButtonProps type. `action(progress)` runs on click; call `progress(0 to 1)` for a live percentage, or never call it for an indeterminate sweep. Children are the idle label; `loadingLabel`, `successLabel` and `successDuration` (1600 ms) set the rest. Installs ui-action-button-kit.",
  },
  "slide-to-confirm": {
    description:
      "A draggable slide-to-confirm track with an ink sweep, a spring return and pending, done and error labels. Use it for risky actions such as deploy.",
    categories: ["actions", "forms"],
    docs: "Named export: SlideToConfirm and the SlideToConfirmProps type. `action` runs when the thumb passes `threshold` (0.9 of the track); a rejected promise shows `errorLabel`. `label`, `pendingLabel` and `doneLabel` set the copy. It stays on done until `resetAfter` (ms) is set. Keyboard and `disabled` are supported. Installs ui-action-button-kit.",
  },
  "ui-action-button-kit": {
    description:
      "The shared GSAP helpers behind the action button items: reduced-motion hook, presence swap, pop-in, slide slot, glide and tween helpers. Installs with them; you rarely add it yourself.",
    categories: ["actions"],
    docs: "Not used on its own: the GSAP action button items import it. Named exports include Presence, PopIn, SlideSlot, slideSwap, blurSwap, usePrefersReducedMotion, useGlide, useInViewOnce, shake, tweenTo, transition, gEase, paymentSlotClass and swapSlotClass.",
  },
  button: {
    usageDependencies: ["icons"],
    description:
      "A button with variants, sizes, loading state, and a click ripple effect. Reach for it as the default action element anywhere in an interface.",
    categories: ["actions", "forms"],
    docs: "Default export. `variant` picks a surface (default | destructive | outline | secondary | ghost | link, plus the pricing, auth, glass, scenic and ribbon surfaces) or one of the animated looks; `size` is default | sm | lg; `loading` shows a spinner and disables it. The slide-*, icon and border variants, and `shards-control`, are deprecated here: they render through slide-button, icon-button, animated-border-button and shards-control, which install with it. Ripple keyframes are injected into document.head on mount, so no Tailwind config or global CSS changes are needed.",
  },
  "shards-control": {
    description:
      "A white, shadowed control tile for parameter panels: a colour picker, a select, a slider or a toggle, each with an optional sparkle, orbit, beacon or shimmer effect when it lands. Use it for settings and configurator panels.",
    categories: ["actions", "forms"],
    docs: "Named and default export: ShardsControl and the ShardsControlProps, ShardsEffect and ShardsEffectMode types. `controlType` is color | select | slider | toggle (select by default); `label` names the tile; `value` and `options` feed the select, `min`, `max` and `step` the slider, `checked` and `onCheckedChange` the toggle, `colorHex` and `onColorChange` the colour picker; `onValueChange` reports a select or slider change. `effect` is none | sparkle | orbit | beacon | shimmer, `effectMode` is once | continuous and `effectActive` says when a continuous effect runs. `color` sets the accent. Continuous effects stand still under reduced motion.",
  },
  "ui-button-kit": {
    description:
      "The spinner, size classes, base pill classes and click-ripple hook shared by the button, slide-button and the other animated button items. Installs with them; you rarely add it yourself.",
    categories: ["actions"],
    docs: "Not used on its own. Exports Loader2, ButtonSize, RIPPLE_COLOR, BASE_PLAIN, BASE_CLIPPED, BASE_WIPE, buttonSizeClasses and useButtonRipples. The ripple keyframes are injected into document.head once, on mount.",
  },
  "icon-button": {
    description:
      "A pill button whose icon moves on hover: it grows to fill the button from its centre, rotates, bounces or spins. Use it for actions where the icon carries the meaning.",
    categories: ["actions"],
    docs: "Named and default export: IconButton and the IconButtonProps and IconButtonEffect types. `effect` is expand | rotate | bounce | spin (expand by default). `size` is default | sm | lg; `loading` shows a spinner and disables it; `iconLeft` and `iconRight` are the icon slots, and the icon is what moves. `color` sets the accent. Other button attributes pass through. Installs ui-button-kit.",
  },
  "animated-border-button": {
    description:
      "A pill button with an animated border: a spinning conic beam, a travelling beam, a chasing light, a laser line, an expanding ring or a radar ping. Use it for the one call to action that should draw the eye.",
    categories: ["actions"],
    docs: "Named and default export: AnimatedBorderButton and the AnimatedBorderButtonProps and AnimatedBorderButtonEffect types. `effect` is spin-border | border-beam | border-chase | laser-border | border-expand | radar-ping (spin-border by default). `size` is default | sm | lg; `loading` shows a spinner and disables it; `iconLeft` and `iconRight` are icon slots; `color` sets the accent. Other button attributes pass through. Installs ui-button-kit.",
  },
  "slide-button": {
    description:
      "A pill button that slides something on hover: the icon, a background wipe from the left, top, bottom or right, or the label rolling up, down or in springy letters. Use it for calls to action that should move when pointed at.",
    categories: ["actions"],
    docs: "Named and default export: SlideButton and the SlideButtonProps and SlideButtonEffect types. `effect` is icon | icon-loop | bg | bg-top | bg-bottom | bg-right | text | text-down | text-bounce (icon by default). `size` is default | sm | lg; `loading` shows a spinner and disables it; `iconLeft` and `iconRight` are icon slots; `color` sets the accent. `text-bounce` splits string children into letters. Other button attributes pass through. `icon-loop` moves without hover and holds still under reduced motion. Installs ui-button-kit.",
  },
  card: {
    usageDependencies: ["product-card"],
    description:
      "A composable surface with header, title, description, content, and footer slots. Use it to group related content into a bounded block.",
    categories: ["layout"],
    docs: "Named exports: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter and the CardProps type; the code is in the ui-card-parts item, which installs alongside, and this file re-exports it. Deprecated: ProjectCard (also ShowcaseCard) and ProductCard are still re-exported for one release, so this item installs project-card and product-card too; import them from their own files in new code.",
  },
  tooltip: {
    description:
      "A soft, blurred tooltip as a white card or dark pill, with title, description, icon and key chips. Glides between neighbouring triggers. Use it for labels on icon-only controls and shortcut hints.",
    categories: ["overlays"],
    docs: "Named exports: TooltipProvider, Tooltip, TooltipTrigger, TooltipContent, TooltipArrow. Wrap a group in TooltipProvider so a neighbour opens at once and glides from the last. Use `<TooltipTrigger asChild>` so your button is the anchor. TooltipContent: `side`, `align`, `sideOffset`, `variant` (default | inverted), `title`, `description`, `icon`, `shortcut` (string | string[]), `showArrow`, `animated`. Flips when there is no room; a tap shows it briefly on touch. Animation uses the Web Animations API, no extra utilities needed. Renders through a portal at z-index 9999.",
  },
  skeleton: {
    description:
      "Soft, content-shaped loading placeholders with a calm blurred sweep, plus a swap that blurs the real content in. Use it to hold layout while cards, rows, tables and charts load.",
    categories: ["feedback"],
    docs: "Named exports: Skeleton, SkeletonText, SkeletonGroup, SkeletonSwap (SkeletonBlock is deprecated). Size each Skeleton with className. SkeletonGroup sets `animation` (shimmer | pulse | none) and a screen-reader `label`. SkeletonSwap takes `loading`, `skeleton` and children, and blurs between them; children marked data-arrive arrive one by one. Motion runs on the Web Animations API, so no global CSS is needed.",
  },
  "social-links": {
    description:
      "Brand-colour social links — X, GitHub, LinkedIn, YouTube, Instagram, Facebook, Discord, Dribbble, WhatsApp, Telegram, Gmail, email — as an icon row, a connect list, and share buttons that open as a menu, bubble, fan or dialog. Use it in footers, profiles and any post, photo, document or video that can be shared.",
    categories: ["navigation", "marketing"],
    usageDependencies: ["dialog"],
    docs: "Named exports: SocialLinks, SocialLinkList (plus the SocialLink and SocialNetwork types); SocialSharePopover, SocialShareFan and SocialCopyField are re-exported from social-share for one release (import them from SocialShareBlock in new code). `links` is { network, href, label?, handle? }[]; `tone` is brand (default, each mark in its colour) | mono. SocialLinks: `variant` is pill | tile | ghost | solid, `size` is sm | md | lg, `labels` names each icon. SocialLinkList: rows with `handle`. Links open in a new tab unless `external` is false; mailto links never do. Brand marks are inline SVG, so no icon package is needed.",
  },
  "social-share": {
    description:
      "Share buttons for a link: a bubble with a tail above any trigger (a list of apps or a row of icons), a round button that fans its links along an arc, and a read-only link field with a copy button. Use them on articles, photos, documents and videos.",
    categories: ["navigation", "marketing"],
    docs: "Named exports: SocialSharePopover, SocialShareFan, SocialCopyField. `links` is { network, href, label?, handle? }[] (put the share-intent URL in `href`); `tone` is brand (default) | mono. SocialSharePopover: `layout` list | row, `align`, `note`, `defaultOpen`, and an optional render-function trigger. SocialShareFan: `fanDirection`, `radius`. SocialCopyField: `url`. Links open in a new tab unless `external` is false. Brand marks are inline SVG, so no icon package is needed. For a share dialog, compose SocialCopyField with SocialLinks from social-links inside a Dialog.",
  },
  "ui-social-links-base": {
    description:
      "The inline brand marks, the network list, the link types and the class tables shared by the social links and social share items. Installs with them; you rarely add it yourself.",
    categories: ["navigation"],
    docs: "Not used on its own: social-links and social-share import it. Exports the NETWORKS map, the SocialLink, SocialNetwork, SocialTone and LinkBehaviour types, and the class tables and helpers (BRAND, markColor, linkProps, keyOf).",
  },
  progress: {
    description:
      "A themeable progress bar in three forms — a single bar, a multi-segment track, and a ring — with an optional labelled field wrapper. Use it for determinate operations where percentage complete is known.",
    categories: ["feedback"],
    docs: "Named exports: Progress, ProgressField, MultiProgress, ProgressSegment, CircularProgress (getThemeStyles lives in progress-theme.ts, useCountUp in progress-hooks.ts; both install alongside). Use ProgressField when you need a label and value readout; use Progress bare inside your own layout. MultiProgress holds ProgressSegment children that share its `max`, each with its own `color`, for breakdowns across one track. CircularProgress draws the same value as a ring — `circleSize` is the diameter, `barSize` the stroke, and children replace the centred percentage (a function child receives the counting value). Everything fills from zero on mount and tweens later changes via the useCountUp hook; `animate={false}` opts out and `duration` sets the mount run.",
  },
  toggle: {
    description:
      "A two-state pressed button in soft and solid looks, with logo support and a blurred check. Use it for independent on/off options such as a stack or feature picker.",
    categories: ["forms"],
    docs: "Named export: Toggle. Forwards a ref and accepts `pressed` / `onPressedChange` for controlled use, or `defaultPressed` for uncontrolled. `variant` is soft | solid, `size` sm | md | lg, `indicator` adds an animated check and `iconOnly` squares it for one logo (add an aria-label). Imports the check from ui-animated-icons.",
  },
  "book-flip": {
    description:
      "An interactive 3D Book Flip / Leaf Carousel component simulating realistic book page turns, open spreads, spine folds, and bottom leaf navigation controls.",
    categories: ["data-display", "utilities"],
    docs: "Supports leaves array prop, controlled currentIndex, keyboard navigation, and custom aspect ratios.",
  },
  "product-card": {
    description:
      "A reusable, prop-driven E-commerce Product Card supporting color swatches, badges, ratings, quick view, and action buttons.",
    categories: ["data-display", "commerce"],
    docs: "Supports variant=('standard' | 'compact' | 'horizontal'), title, price, colors, badge, rating, onAddToCart, onBuyNow, and onQuickView.",
  },
  "ui-card-parts": {
    description:
      "The Card surface and its parts (header, title, description, content, footer), plus the surface tokens that card-based items share.",
    categories: ["layout"],
    docs: "Named exports: Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter, CardProps and the class tokens SURFACE_SHADOW, WELL, WELL_HOVER, SOFT and FOCUS. `variant` is bordered (default) | default | flat; `interactive` lifts on hover; `reveal` (default true) blurs the card in once on scroll. The card item re-exports it from CardBlock.",
  },
  "project-card": {
    description:
      "A full-width two-column showcase card: a preview panel on the left, and on the right tags, a headline, a spec grid, action buttons and a copyable install command.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: ProjectCard (also ShowcaseCard) and the ProjectCardProps and ProjectCardSpec types. Props: title, image, slug, scope, badge1, badge2, description, specs ({ label, value }[]), ctaLabel, ctaHref, contactLabel, installCommand, onCtaClick and onContactClick. The install line is built from `scope` and `slug` unless you pass `installCommand`. Built on the ui-card-parts item, which installs alongside.",
  },
  "guest-favorite-card": {
    description:
      "A compact horizontal trust banner card featuring a laurel-framed Guest favorite badge, tagline, animated star rating, and review count.",
    categories: ["commerce", "marketing", "data-display"],
    docs: "Named exports: GuestFavoriteCard and the GuestFavoriteCardProps type. Accepts `badgeTitle`, `subtitle`, `rating`, `reviewCount`, `reviewLabel`, `showLaurel`, and `className`.",
  },
  "promo-banner-card": {
    description:
      "Horizontal promo banner cards with a left illustration, headline/subtitle, and a scenic-secondary pill action button.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: PromoBannerCard, PromoBannerRow, and the PromoBannerCardProps, PromoBannerRowProps and PromoBannerIllustration types. Accepts `items` (for PromoBannerRow) or `title`, `subtitle`, `actionLabel`, `icon`, `onAction`, and `className` (for PromoBannerCard).",
  },
  "stay-card": {
    description:
      "A standalone stay/listing card with optional image carousel (shown only for 2+ images), optional badge, favorite heart toggle, and gracefully omitted metadata fields.",
    categories: ["data-display", "commerce"],
    docs: "Named export: StayCard (also default-exported) and StayCardVariant (`\"compact\" | \"minimal\"`). All content props are optional: `variant`, `image` / `images`, `badge`, `title`, `subtitle`, `details`, `dates`, `price`, `priceSuffix`, `rating`, `reviewCount`, `ratingPosition`, `showFavorite`, `favorite`, `defaultFavorite`, `onFavoriteChange`, and `imageComponent`.",
  },
  "stay-carousel": {
    description:
      "A horizontal scrollable carousel of minimal StayCard listings with a section heading, arrow indicator, and previous/next navigation buttons.",
    categories: ["media", "commerce"],
    docs: "Named export: StayCarousel (also default-exported) and StayCarouselItem / StayCarouselProps types. Built on StayCard (`variant=\"minimal\"`). Props: `title`, `titleHref`, `onTitleClick`, `items`, `slideBy` (cards per click, default `1`), `showArrows`, `renderItem`, `rootClassName`, `trackClassName`, `cardClassName`, and `showTitleArrow`.",
  },
  "date-range-picker": {
    description:
      "A soft, animated start-to-end date picker: a pill field that opens a two-month calendar with a filled range band, gliding end pills and optional quick ranges. Use it for stays, reports and time off.",
    categories: ["forms", "utilities"],
    docs: "Named exports: DateRangePicker, DateRange, DateRangePreset. `value` is { from, to } (each Date | null) with `onChange`, or uncontrolled when omitted; `onComplete` fires once both ends are set. `months` (1 | 2) shows two side by side from 768 px up, `presets` (true or { label, range }[]) adds quick ranges, `getPrice` puts a note under each day. `inline` draws the calendar on the page; `disablePast`, `minDate`, `maxDate`, `weekStartsOn` and `locale` bound and localise it. One look, themed by tokens: there is no variant or color prop.",
  },
  "otp-input": {
    description:
      "A one-time-code card with no confirm button: the last digit starts the check, a right code glides into a verified confirmation, a wrong one shakes and clears. Boxed or underlined. Use it for email or SMS verification steps.",
    categories: ["forms", "authentication"],
    docs: "Named exports: OtpInput, OtpInputProps, OtpCopy, OtpVariant, OtpChannel. `copy` (Partial<OtpCopy>) replaces any line of text; the defaults sit in DEFAULT_COPY at the top of the file. `variant` is default | underline, `length` is 3 to 8, `channel` is email | phone, `destination` is masked on screen. `verify(code)` returns boolean | Promise<boolean>; without it every code passes (a demo), so always pass it. `onVerified`, `onResend`, `onContinue` and `onRememberDevice` are callbacks. One real input with autocomplete one-time-code sits under the boxes, so paste and SMS autofill work. CSS and Web Animations only, no animation library; pulls in ui-animated-icons and the useHoverPill hook.",
  },
  folder: {
    description:
      "A tactile folder — skeleton cards or your own photos tuck behind a frosted-glass pocket and fan out into an arc on hover. Use it for file groups, galleries and drag-and-drop upload targets.",
    categories: ["data-display"],
    docs: "Named exports: Folder, SkeletonCard (plus FolderFile / FolderProps types). `files` is { thumb?, name?, progress? }[]; without files, `peek` skeleton cards show. `color` tints body, pocket, icon and cards via OKLCH; `icon` is a lucide component. Hover, tap or focus opens the fan; past five files it pages with arrows or by dragging a card. `interactive` adds drag-and-drop + click-to-browse with `onFiles`, `progress` and `onRemoveFile`. Pulls in `tooltip` for file-name hovers.",
  },
  "conversation-timeline": {
    description:
      "A dense rail of thin marks, one per message, that expands into a labelled list on hover — a minimap for long chats. Use it beside a conversation to jump between messages.",
    categories: ["navigation", "communication"],
    docs: "Named export: ConversationTimeline (plus the TimelineCheckpoint type). `checkpoints` is `{ id, label, sublabel?, role? }[]`, `activeId` marks the selected row with `accent` and `onItemClick` receives a clicked id. `side` puts labels left or right; `rowHeight` / `collapsedRowHeight` set the expanded and resting row sizes, `visibleCount` caps rows before scrolling and `labelWidth` fixes the label column. Hover or focus expands it; touch devices stay expanded; respects prefers-reduced-motion.",
  },
  "copy-button": {
    description:
      "A clipboard button that confirms the copy in place — the icon pops to a check and the label swaps to \"Copied!\" — plus a read-only Copy Field for links, tokens and commands. Use it anywhere a value needs to be copied without a toast.",
    categories: ["actions", "forms"],
    docs: "Named exports: CopyButton, CopyField, CopySnippet; the useCopyToClipboard hook is exported from copy-button-hooks.ts, which installs alongside. `value` is the text copied; `label` / `copiedLabel` / `errorLabel` set the three states, `timeout` how long the confirmation lingers, `iconOnly` drops the label. Variants are solid | soft | chip | outline | ghost (chip: white pill, icon in its own well that fills on copy), sizes sm | md | lg, `color` a preset or hex. CopySnippet shows a command or a few lines in a tray (`value`, `title`, `prompt`). CopyField wraps a read-only input with the button beside it (or `inset` inside it) and forwards `buttonProps`. Falls back to execCommand where the Clipboard API is unavailable.",
  },
  "time-picker": {
    description:
      "Scrollable hour / minute / AM-PM columns for choosing a time of day, with themed selection and disabled ranges. A standalone time field, with its own scrolling columns.",
    categories: ["dates", "forms"],
    docs: "Named export: TimePicker. The setTime, roundToStep and formatTime helpers live in time-picker-utils.ts, which installs alongside. `value` is a Date whose day is preserved on change; `format` is 12h | 24h, `minuteStep` sets granularity, and `minTime` / `maxTime` disable times outside a window on that day. The date pickers' optional time row is a separate stepper inside `date-picker`, not this component.",
  },
  "selection-frame": {
    description:
      "That box Figma draws around a selected layer — corner handles and a crisp accent stroke — around any text span or block. Use it to spotlight a word, a card or a screenshot region in docs and marketing.",
    categories: ["typography"],
    docs: "Named export: SelectionFrame (also exports the FrameHandles and FrameLine types). Wrap any child; it is measured live with a ResizeObserver. `handles` is square | circle, `line` is solid | dashed | long, `dash` overrides the [dash, gap] pair, `animated` marches dashed/long strokes and pops the handles in, `color` is any CSS colour (Figma blue default), `radius` and `padding` are pixels, and `inline={false}` makes it block-level. Respects prefers-reduced-motion.",
  },
  "apple-select": {
    description:
      "An iOS-style text selection rendered from a fixed character range — translucent highlight with lollipop handles on either end. Use it in docs, tutorials and marketing copy to point at part of a sentence.",
    categories: ["typography"],
    docs: "Named export: AppleSelect. `text` is the full string and `selection` is a `[start, end]` character range (end exclusive, like String.slice) or an array of them for several phrases. The range is fixed by the author, not draggable. `color` takes any CSS colour, `handles={false}` drops the lollipops, and `animate` fades the highlight in on mount. Renders a <p> by default; `as=\"span\"` sets it inline inside your own paragraph. Other HTML attributes are forwarded to it.",
  },
  kbd: {
    description:
      "Raised keycaps for keyboard shortcuts: a single key, a platform-aware combination that shows Cmd on Mac and Ctrl elsewhere, and a cheat sheet with a Mac / Windows switch. Use it in menus, tooltips, search triggers and help screens.",
    categories: ["typography"],
    docs: "Named exports: Kbd (one key; size sm | md | lg, pressed), Shortcut (keys=\"mod+shift+k\" or an array; platform auto | mac | windows, listen presses the caps while real keys are held, animate) and ShortcutList (items of { label, keys }, title, platform, onPlatformChange). Display only: wire the real key handler yourself. Respects prefers-reduced-motion.",
  },
  pagination: {
    description:
      "A page navigator with previous/next controls and truncated page ranges. Use it for paged tables and result lists.",
    categories: ["navigation"],
    docs: "Renders framework-agnostic buttons, not router links, so wire navigation through your own handler.",
  },
  marquee: {
    description:
      "A continuously scrolling row or column of content that loops seamlessly. Use it for logo walls and testimonial strips.",
    categories: ["data-display"],
    docs: "Duplicate the children set to keep the loop seamless; supports reverse and vertical orientations.",
  },

  // ---- Phase 4A: forms & input controls ----
  input: {
    description:
      "A text input with label, helper text, error state, icon slots and password reveal. Reach for it as the default field in any form.",
    categories: ["forms"],
    docs: "Named export: InputBlock. Accepts type (text | password | email | number | search | tel | url), variant (default | soft | floating | password-strength | bare), inputSize, and a `color` for the focus ring (a theme name or any CSS colour). Also takes label, helperText, error, leftIcon/rightIcon, clearable, showCount and suggestions (autocomplete). Pass `error` to switch it into the invalid state; `helperText` renders below when there is no error. Use `bare` only inside a surface you already have.",
  },
  select: {
    usageDependencies: ["ui-brand-marks", "liquid-fill-button"],
    description:
      "A soft, animated select with logo rows, descriptions, search, groups and multi-select chips. Use it when a native <select> cannot carry enough structure.",
    categories: ["forms"],
    docs: "Named export: SelectBlock. `options` take { label, value, description?, leading?, group?, disabled? }; `leading` is any node (a BrandMark, an image) drawn on a small tile, and `group` renders headings. `value` accepts a string, or an array with `multiple`; `defaultValue` makes it uncontrolled. `variant` is default | well (lifted card, or a gray well inside a card), `size` is sm | md | lg, plus label, helperText, error, searchable, disabled and name. Colours come from theme tokens: there is no `color` prop. Several other blocks depend on this one.",
  },
  form: {
    usageDependencies: ["input"],
    description:
      "Form parts on a soft tray: fields in gray wells, errors that make room, a sliding choice control, multi-step progress and a success state. Use it to keep spacing and validation consistent across a form.",
    categories: ["forms"],
    docs: "Named exports: FormWrapper, FormField, FormError, FormInput, FormTextarea, FormChoices, FormSubmit, FormProgress, FormStep, FormSuccess. Layout, styling and motion only: bring your own state, via react-hook-form or otherwise (FormInput and FormTextarea forward the ref). FormField links its label, hint and error to its single child with id and aria attributes. FormSubmit takes `isSubmitting` and `loadingLabel`. FormStep blurs its children in when its key changes.",
  },
  "ui-date-picker-kit": {
    description:
      "Date maths, the blur-in motion, the sliding active pill and the soft tray styles shared by the date-picker and date-range-picker items. Installs with them; you rarely add it yourself.",
    categories: ["dates"],
    docs: "Named exports: SOFT, WELL, WELL_HOVER, WELL_ACTIVE, FIELD_HOVER, FOCUS, TRAY_SHADOW, PILL_SHADOW, HOVER_PILL, DATE_PICKER_CSS, date helpers (startOfDay, addDays, addMonths, isSameDay, isSameMonth, dayKey), enter, useSwapIn, useActivePill, ActivePill.",
  },
  "date-picker": {
    description:
      "A soft, animated single-date field with a popover or inline calendar, a month and year jump with a scrolling year list and an optional time row. Use it for one-off dates such as a deadline or birth date.",
    categories: ["forms", "dates"],
    docs: "Named export: DatePickerBlock. Controlled via `value: Date | null` and `onChange`, or uncontrolled when `value` is omitted. Set `inline` for an always-visible calendar, `showTime` (with `timeFormat`, `minuteStep`) for a date and time, and `disablePast`, `minDate`, `maxDate` to bound the days. Colours come from the theme tokens: there are no `variant`, `color` or `inputSize` props. For event display, use `calendar` instead.",
  },
  calendar: {
    description:
      "A calendar dashboard with Month, Week and Day views, events, notes, filters and CSV export. Reach for it when dates need to be seen in context rather than just entered.",
    categories: ["dates"],
    docs: "Named export: CalendarDashboard (default); the file also exports LiquidGlassSvgFilter and the CalendarNote, CalendarNoteSeed and CalendarEvent types. `Calendar` and `CalendarDayButton` are deprecated re-exports of `calendar-picker`, kept for one release. Variants are default | minimal | glass | liquid-glass. `mockEvents` is a Record<string, string[]> keyed by date for the event dots. `showEvents` (default true) and `showNotes` (default false) pick the content: both on adds an Events / Notes tab, both off is a plain date grid; seed notes with `mockNotes` (same date keys, `{ title, description?, time?, type? }[]`; type is general, important, urgent, idea, reminder or followup). Notes can be filtered by type and exported to CSV. Pulls in `select` and `dialog`, plus `calendar-picker` for the deprecated re-exports. For a plain date field, use `date-picker`.",
  },
  "calendar-picker": {
    description:
      "The shadcn date grid: a react-day-picker calendar styled with theme tokens, with a month and year dropdown option. Use it inside a form, popover or card to pick a day or a range.",
    categories: ["forms", "dates"],
    docs: "Named exports: Calendar, CalendarDayButton. Takes every react-day-picker prop (`mode`, `selected`, `onItemClick`, `captionLayout`, `numberOfMonths`, `disabled`) plus `buttonVariant` for the nav buttons. Needs react-day-picker, ui-button and ui-animated-icons. For a dashboard with events use `calendar`; for a date field with a popover use `date-picker`.",
  },
  "cash-calendar": {
    description:
      "A sales calendar that totals sales and dues for every day of the month, with customer faces, weekly totals, a day popover and an add and edit form. Use it to see where cash is coming in and what is still to be collected.",
    categories: ["dates", "data-display"],
    docs: "Named exports: CashCalendar (also the default), plus the CashEntry, CashEntryType, CashUser and CashCalendarProps types. Every entry is { id, date: 'YYYY-MM-DD', type: 'sales' | 'due', party, amount, note?, avatar? }. Seed with `defaultEntries` and `users` (the customers the form suggests); adds, edits and removes live in component state and are reported through `onEntriesChange`. Set `currency` (ISO 4217), `locale`, `weekStartsOn` (1 Monday, 0 Sunday), `color` (button fill, black and white by default) and, for stable server output, `today`. Composes date-picker and ui-animated-icons. For scheduling events rather than money, use `calendar`.",
  },
  "toggle-group": {
    description:
      "A set of toggle buttons behaving as either radio group or checkbox group. Use it for view switches and filter bars where all options should stay visible.",
    categories: ["forms", "actions"],
    docs: "Named exports: ToggleGroup, ToggleGroupItem, getThemeStyles (from toggle-group-theme.ts, which installs alongside). `type` is single | multiple; `value` is a string for single, an array for multiple. `variant` is segmented (default, a well track with one gliding card pill) | solid (accent pill) | chips (separate tinted chips that wrap); `color` (primary, indigo, rose, emerald, zinc or a hex) styles solid and chips only. A single group keeps its choice when clicked again unless `deselectable`, and moves it with the arrow keys. Direct-child SVGs such as brand-marks logos stay grey until their item is pressed. Uses the useHoverPill helper from animate.ts.",
  },
  "ui-toast-stack": {
    description:
      "The shared stacked toast card and viewport behind the toast and sonner items: blur-in cells, a countdown ring, swipe to dismiss and a sliding hover pill on the buttons.",
    categories: ["feedback", "utilities"],
    docs: "Named exports: ToastViewport, plus the ToastData, ToastType, ToastVariant, ToastPosition and ToastButton types. Not used on its own: it renders a newest-first `toasts` list with `onDismiss`, and `toast` (provider) and `sonner` (module store) both feed it. Props: position, variant (default | solid), expand, contained. Uses ui-animated-icons and the useHoverPill helper.",
  },
  "ui-login-form-kit": {
    description:
      "The shared sign-in form behind the minimal, glass and liquid-glass login items: fields, social buttons, remember-me, validation and the submit round trip.",
    categories: ["authentication", "utilities"],
    docs: "Named exports: LoginFormCard, LoginFormCardProps, LoginFormLook and the LoginColor, LoginProvider and LoginFormValues types. Not used on its own: `login-form-minimal`, `login-form-glass` and `login-form-liquid-glass` import it.",
  },
  "ui-register-form-kit": {
    description:
      "The shared sign-up form behind the minimal, glass and liquid-glass register items, and the checkbox the scenic one reuses: paired name fields, password confirmation, terms checkbox, validation and the submit round trip.",
    categories: ["authentication", "utilities"],
    docs: "Named exports: RegisterFormCard, RegisterFormCardProps, RegisterFormLook, Checkbox and the RegisterColor, RegisterProvider and RegisterFormValues types. Not used on its own: the `register-form-*` items import it.",
  },
  "ui-auth-flow-parts": {
    description:
      "The shared pieces behind the passwordless login and stepped register flows: the morphing-height card on an ambient stage, a one-time-code field with autofill and paste, the resend countdown and an animated success check.",
    categories: ["authentication", "utilities"],
    docs: "Named exports: AuthStage, AuthCard, StepBadge, CodeField, useCountdown, SuccessMark, Divider, ResendRow and the stagger, WELL and linkClass helpers. Not used on its own: `login-form-passwordless` and `register-form-stepped` import it. Keyframes ship inline and honour prefers-reduced-motion.",
  },
  "login-form-passwordless": {
    description:
      "A sign-in card that steps through passkey, social, emailed one-time code and password fallback, with a success state. Use it for a modern SaaS sign-in.",
    categories: ["authentication", "forms"],
    docs: "Named exports: LoginFormPasswordless (default) and LoginFormPasswordlessProps. Wire onRequestCode, onVerifyCode, onPasskey and onSubmit to your auth provider and throw to show a message; without them the card simulates the round trip (demo code 123456). `color` is a preset name or any CSS colour, `brandName`, `title` and `subtitle` set the copy, `passkey={false}` hides the passkey button, and `onSuccess` runs once any method signs the user in. Pulls in ui-auth-flow-parts.",
  },
  "register-form-stepped": {
    description:
      "A three-step sign-up card: account with a live password-strength meter, a use-case question, then email-code verification and a success state. Use it for a short sign-up on a phone.",
    categories: ["authentication", "forms"],
    docs: "Named exports: RegisterFormStepped (default), RegisterFormSteppedProps, RegisterFormSteppedValues and RegisterFormUseCase. onSubmit runs when step 2 is confirmed, onVerifyCode when the code is complete; throw to show a message. Without them the card simulates the round trip (demo code 123456). `useCases` replaces the answers on step 2 and arrives as values.useCase. Pulls in ui-auth-flow-parts.",
  },
  "ui-table-parts": {
    description:
      "The shared pieces behind the table and data-table items: the tray look, a sliding pill track, checkbox, round action button, search field, popover menu, floating selection bar, sortable header button, person and badge cells, and CSV export.",
    categories: ["data-display", "utilities"],
    docs: "Named exports: TableAction, TableMenu, TableSearch, TableCheckbox, TablePillTrack, TableSelectionBar, TableSortButton, TablePerson, TableBadge, downloadCsv, tableExportItems and the shared class constants. Not used on its own: `table` and `data-table` import it, and both re-export the pieces you need in a cell, so import them from the table you installed. `TableMenu` takes `items` ({ label, icon?, onItemClick, danger?, disabled?, checked?, separated?, hint? }); a `checked` item keeps the menu open. `downloadCsv(fileName, header, rows)` quotes text that starts with = + - @ so a spreadsheet never runs it as a formula.",
  },
  "ui-multi-select": {
    description:
      "A multi-select combobox with search, clearable chips, hierarchical options and optional portal rendering. Use it when users pick several values from a long list.",
    categories: ["forms", "utilities"],
    docs: "Named export: MultiSelect. Set `hierarchical` with nested `children` options for parent/child groups, and `portal` to escape a clipping overflow container. `isMulti` and `isClearable` are independent, so it also works as a searchable single select.",
  },
  upload: {
    description:
      "A drag-and-drop dropzone in three designs (card, one-line row, single image) and an upload queue with per-file progress, retry and remove. Use it for attachments and media uploads.",
    categories: ["forms", "feedback"],
    docs: "Named exports: Dropzone, UploadItem, formatBytes, formatTimeLeft. Dropzone takes `variant` (tray | inline | photo), `accept`, `maxSize` (MB, helper text only), `multiple`, `heading`, `hint` and `onClear` (photo) and reports files through `onFilesDrop`; it is focusable and opens the picker on Enter or Space. Render an UploadItem per file and drive its `status` and `progress` yourself; it calls `onRemove(id)` after its exit has played. No transport is included: wire it to your own upload call.",
  },
  "star-rating": {
    description:
      "Star ratings: a half-star picker card with a note, a review breakdown with a bar per level, a compact score pill and the StarRating row they are built from.",
    categories: ["forms", "data-display"],
    docs: "Named exports: StarRating, RatingPicker, RatingSummary, RatingChip. StarRating fills stars to any decimal (`rating`, `maxStars`, `size`, `activeColor` / `inactiveColor` as text classes); with `interactive` it is a keyboard slider (`step` or `allowHalf`, `onRatingChange`, `onHoverChange`). RatingPicker holds its own value (`title`, `labels`, `allowHalf`, `withComment`, `onChange`, `onSubmit({ rating, comment })`). RatingSummary takes `rating` and `distribution` (counts, five stars first). RatingChip takes `rating`, `count`, `label`.",
  },
  "range-slider": {
    description:
      "A single or dual-thumb slider with a live readout, a floating value bubble and step ticks. Use it for price filters, volume, quantities and any number in a range.",
    categories: ["forms", "data-display"],
    docs: "Named exports: RangeSlider (straight) and CircularRangeSlider (a full ring whose `children` sit in the middle). Neither draws a heading or readout: render those beside the slider. `value` / `defaultValue` is a number for one thumb or `[from, to]` for two (thumbs never cross); `onValueChange` returns the same shape. `min`, `max`, `step`, `format(value)` (bubble and aria-valuetext), `label` (accessible name only), `marks` (RangeSlider only; values labelled under the track; with 24 steps or fewer the track also shows a tick per step) and `disabled`. Each thumb is a role=slider: arrows step, PageUp/PageDown move a tenth, Home/End jump to the ends.",
  },
  "histogram-range-slider": {
    description:
      "A standalone price-range histogram slider card with distribution bars, dual circular thumbs, min/max labels, and a dynamic filtered-results action button.",
    categories: ["forms", "data-display"],
    docs: "Named export: HistogramRangeSlider (also default-exported). Props: `title`, `subtitle`, `value` / `defaultValue` (`[number, number]`), `min`, `max`, `step`, `histogram` (number[]), `onValueChange`, `formatValue`, `maxPlusSuffix`, `label`, `totalPlaces`, `placeCount`, `formatActionLabel`, `alwaysShowAction`, `onShowResults`, `accentColor`, and `disabled`.",
  },
  "heart-signal": {
    description:
      "A heart-rate readout in two designs: a vitals card with a live ECG trace and a compact strip that opens into it. Use it for health and fitness dashboards.",
    categories: ["data-display", "media"],
    docs: "Named export: HeartSignal. `variant` is monitor | strip; `bpm` is the rate you supply (it does not read a sensor), `live` lets the reading drift a few beats, `label` titles the monitor and `showStats` toggles its min, average and max. The strip opens into the monitor on press. Canvas trace that pauses off screen; honours reduced motion.",
  },
  "squircle-carousel": {
    description:
      "Horizontal flowing carousel where images are masked behind a barrel-distorted grid of rounded cubes with snap physics and smooth inertia.",
    categories: ["media", "scroll"],
    docs: "Named export: SquircleCarousel. Interactive drag with grab cursor, momentum physics, barrel fisheye distortion, and squircle grid masking.",
  },
  "flow-gallery": {
    description:
      "Horizontal and diagonal 3D cascading gallery stream with continuous downward auto-flow motion, drag inertia physics, and isometric perspective depth.",
    categories: ["media", "scroll"],
    docs: "Named export: FlowGallery. Interactive drag with grab cursor, continuous downward auto-flow, 3D isometric plane, and Next Themes adaptation.",
  },
  stepper: {
    usageDependencies: ["ui-brand-marks"],
    description:
      "A step tracker on a soft well with one sliding pill, brand-logo markers and blur-in panels, horizontal or vertical. Use it for onboarding, checkout and setup flows.",
    categories: ["navigation", "forms"],
    docs: "Named exports: Stepper, StepperContent. `steps` take { id, title, description?, logo?, content? } (logo is an image URL or node); `orientation` is horizontal | vertical; `showProgress` toggles the bar. Controlled via `currentStep` and `onStepChange` — the component displays progress but does not own it. For the full state machine, use `wizard`.",
  },
  "split-stepper": {
    description:
      "A two-column stepper with a sticky side panel and stacked cards that advance as you scroll. Use it for onboarding and feature walkthroughs on a landing page.",
    categories: ["navigation", "scroll", "marketing"],
    docs: "Named export: SplitStepper. `stickySide` places the pinned column left or right; `cardDepthScale` and `cardOffset` tune the stacked-card depth effect. Needs real page height to scroll through — it will look inert inside a short container.",
  },
  wizard: {
    description:
      "A multi-step wizard card with a gliding step rail, text fields, single and multiple choice cards, a review step and a success screen. Reach for it when onboarding or setup needs splitting across steps.",
    categories: ["forms", "navigation"],
    docs: "Named exports (Wizard takes `variant`: card | focus): Wizard, WizardProgress, WizardContainer, WizardStep, WizardTitle, WizardDescription, WizardInput, WizardTextarea, WizardOptionGroup, WizardOption, WizardNavigation, WizardSuccess, useWizard. Wizard owns the step state; each WizardStep (a form) takes `index`, `label` and an optional async `onNext`; gate Continue with `disabled` on WizardNavigation. `onComplete` fires when Continue is pressed on the last step. Unlike `stepper`, this manages navigation for you.",
  },
  "login-form-ribbon-drift": {
    description:
      "A split sign-in with drifting marquee ribbons, an ambient gradient glow and a promo card beside the form. Use it when the sign-in page doubles as a product showcase.",
    categories: ["authentication", "forms"],
    docs: "Named exports: LoginFormRibbonDrift (default), LoginFormRibbonDriftProps and the LoginFormValues type. Takes `heading`, `lead`, `image`, `promo`, `ribbonsTop`, `ribbonsBottom`, `forgotHref`, `registerHref`, `color`, `rounded`, `onSubmit` and `onGoogle`; the Google button shows only when `onGoogle` is set. The image panel is hidden below the lg breakpoint. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "login-form-minimal": {
    description:
      "A sign-in form with social buttons, password reveal and remember-me, with no card around it so the fields sit on your own background.",
    categories: ["authentication", "forms"],
    docs: "Named exports: LoginFormMinimal (default), LoginFormMinimalProps and the LoginFormValues type. Takes `title`, `subtitle`, `signupHref`, `forgotPasswordHref`, `color`, `onSubmit` (receives the validated credentials; without it the form simulates a round trip) and `onSocialSignIn`. Pulls in ui-login-form-kit. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "login-form-glass": {
    description:
      "A translucent sign-in card with social buttons, password reveal and remember-me, floating over a full-bleed photo.",
    categories: ["authentication", "forms"],
    docs: "Named exports: LoginFormGlass (default), LoginFormGlassProps and the LoginFormValues type. Takes `bgImage` for the backdrop photo plus `title`, `subtitle`, `signupHref`, `forgotPasswordHref`, `color`, `onSubmit` and `onSocialSignIn`. Pulls in ui-login-form-kit. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "login-form-liquid-glass": {
    description:
      "A sign-in card wrapped in layered liquid glass with animated displacement waves and specular edge highlights, floating over a full-bleed photo.",
    categories: ["authentication", "forms"],
    docs: "Named exports: LoginFormLiquidGlass (default), LoginFormLiquidGlassProps and the LoginFormValues type. Takes `bgImage` for the refracted photo, `rounded` for the card corners plus `title`, `subtitle`, `signupHref`, `forgotPasswordHref`, `color`, `onSubmit` and `onSocialSignIn`. Pulls in ui-login-form-kit and ui-liquid-glass. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "register-form-ribbon-drift": {
    description:
      "A split sign-up with drifting marquee ribbons, an ambient gradient glow and a promo card beside the form. Use it when the sign-up page doubles as a product showcase.",
    categories: ["authentication", "forms"],
    docs: "Named exports: RegisterFormRibbonDrift (default), RegisterFormRibbonDriftProps and the RegisterFormValues type. Takes `heading`, `lead`, `image`, `promo`, `ribbonsTop`, `ribbonsBottom`, `loginHref`, `termsHref`, `privacyHref`, `color`, `rounded`, `onSubmit` and `onGoogle`; the Google button shows only when `onGoogle` is set. The image panel is hidden below the lg breakpoint. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "register-form-minimal": {
    description:
      "A sign-up form with paired name fields, password confirmation and a terms checkbox, with no card around it so the fields sit on your own background.",
    categories: ["authentication", "forms"],
    docs: "Named exports: RegisterFormMinimal (default), RegisterFormMinimalProps and the RegisterFormValues type. Takes `title`, `subtitle`, `loginHref`, `termsHref`, `privacyHref`, `minPasswordLength` (client-side minimum), `color`, `onSubmit` (receives the validated fields; without it the form simulates a round trip) and `onSocialSignUp`. Pulls in ui-register-form-kit. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "register-form-scenic": {
    description:
      "A floating onboarding card over a full-bleed scenic photo: an interactive welcome, registration, email-code verification and a multi-step financial profile. Use it for consumer apps that want a gentle welcome before the form.",
    categories: ["authentication", "forms"],
    docs: "Named exports: RegisterFormScenic (default), RegisterFormScenicProps, ScenicStep and the RegisterFormValues type. Takes `bgImage`, `brandName`, `brandIcon`, `title`, `subtitle`, `getStartedLabel`, `alreadyAccountLabel`, `initialStep`, `loginHref`, `termsHref`, `privacyHref`, `minPasswordLength`, `color`, `onSubmit` and `onSocialSignUp`. Frosted card in light mode, charcoal in dark. Pulls in ui-register-form-kit. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "register-form-glass": {
    description:
      "A translucent sign-up card with paired name fields, password confirmation and a terms checkbox, floating over a full-bleed photo.",
    categories: ["authentication", "forms"],
    docs: "Named exports: RegisterFormGlass (default), RegisterFormGlassProps and the RegisterFormValues type. Takes `bgImage` for the backdrop photo plus `title`, `subtitle`, `loginHref`, `termsHref`, `privacyHref`, `minPasswordLength`, `color`, `onSubmit` and `onSocialSignUp`. Pulls in ui-register-form-kit. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "register-form-liquid-glass": {
    description:
      "A sign-up card wrapped in layered liquid glass with animated displacement waves and specular edge highlights, floating over a full-bleed photo.",
    categories: ["authentication", "forms"],
    docs: "Named exports: RegisterFormLiquidGlass (default), RegisterFormLiquidGlassProps and the RegisterFormValues type. Takes `bgImage` for the refracted photo, `rounded` for the card corners plus `title`, `subtitle`, `loginHref`, `termsHref`, `privacyHref`, `minPasswordLength`, `color`, `onSubmit` and `onSocialSignUp`. Pulls in ui-register-form-kit and ui-liquid-glass. Fields and buttons are the library's input and button items, which install alongside it. Validation is client-side presentation only: enforce it again on your server.",
  },
  "verify-badge": {
    usageDependencies: ["tooltip", "tabs"],
    description:
      "An animated verified seal with a self-drawing check, an optional label pill and tones for people, businesses and official accounts. Use it beside names and handles to mark a confirmed account.",
    categories: ["data-display"],
    docs: "Named export: VerifyBadge. `size` is sm | md | lg | xl, `tone` is primary | gold | emerald | slate and `color` takes any CSS colour and wins. `label` turns the seal into a pill whose `variant` is soft | well | solid. `animate` (default true) plays the entrance on mount and replays the check on hover and focus; `animate={false}` is fully still, and reduced motion skips it. Icon-only badges are role=img named Verified.",
  },

  // ---- Phase 4B: navigation & structure ----
  accordion: {
    description:
      "A data-driven accordion taking an array of items, with five distinct variants and an optional stack entrance that deals the items into place. Use it for FAQs and any list of collapsible sections.",
    categories: ["layout"],
    docs: "Named exports: Accordion, plus BrandLogoAccordion, DEFAULT_BRANDS and the BrandItem and BrandLogoAccordionProps types, which it only re-exports. Pass `accordionData` as { value, title, icon?, content } — content accepts a string array or a node. `type` is single | multiple; set `collapsible` to let the last open section close. Variants: default (open row lifts out as a card) | bordered (rail on the open row) | filled (open row inverts to primary) | elevated (cards, open one on a ring) | tray (one rounded tray, open row becomes a tile, animated SVG plus/minus chip) | tray (one rounded tray, open row becomes a tile, animated plus/minus chip) | inset (pill rows, answer in an inset well) | bracket (outlined rows, corner brackets open outward) | ghost (type and hairlines); default, tray, inset and bracket animate open and close with CSS keyframes that ship inside the component. `animation=\"stack\"` piles the items and deals them out on scroll-in via the Web Animations API; skipped under reduced motion. Wraps the `ui-accordion` Radix primitive. For a single section, `collapsible` is lighter. variant=\"brand-reveal\" is deprecated: it forwards to the brand-logo-accordion item (so this item installs it too); use BrandLogoAccordion from its own file in new code.",
  },
  "brand-logo-accordion": {
    description:
      "A horizontal brand logo reveal: hover or focus a logo and it opens into its caption and link, with optional autoplay. Use it to show clients or partners as a feature.",
    categories: ["layout", "marketing"],
    docs: "Named exports: BrandLogoAccordion, DEFAULT_BRANDS and the BrandItem and BrandLogoAccordionProps types. Pass `brands` ({ id, name, caption, index?, logo?, link?, linkText? }[]; `logo` is a node or the name of a built-in mark, and DEFAULT_BRANDS is the sample set). `title`, `defaultActiveId`, `height`, `autoplay`, `autoplayInterval` (ms), `pauseOnHover` and `onBrandChange` are optional. No animation library.",
  },
  "breadcrumb-flow": {
    description:
      "A composable breadcrumb whose items fade in and out as the route changes while the rest slide into place, with a hover, tap and keyboard disclosure for collapsed ancestors. Use it for apps whose path changes without a page reload.",
    categories: ["navigation"],
    docs: "Named exports: Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator, BreadcrumbEllipsis. Give each BreadcrumbItem a stable key (its route) and put its BreadcrumbSeparator inside it; items entering or leaving animate and the rest slide. `maxItems` on BreadcrumbList (min 3, Infinity disables) collapses the middle into BreadcrumbEllipsis, opened by hover, click, tap, Enter, Space or ArrowDown; Escape closes it. BreadcrumbLink takes a `render` prop for your router's Link. `labels` on Breadcrumb overrides the built-in strings. Honours prefers-reduced-motion. Zero runtime dependencies.",
  },
  breadcrumb: {
    description:
      "A breadcrumb trail with per-item icons and automatic collapsing when the path is long. Use it to show position in a deep hierarchy.",
    categories: ["navigation"],
    docs: "Named exports: BreadcrumbBlock, getThemeStyles (from breadcrumb-theme.ts, which installs alongside). `items` take { label, href?, icon? }; `maxItems` collapses the middle into an ellipsis past that count. Separator styles: classic | slash | solid | ghost. Renders next/link, so it needs edits outside Next.js.",
  },
  "navigation-menu": {
    description:
      "A floating pill nav with a sliding active pill, a hover pill and one dropdown panel that morphs between menus. Use it for a site header or section switcher.",
    categories: ["navigation"],
    docs: "Named exports: NavigationMenu, NavigationMenuList, NavigationMenuItem, NavigationMenuTrigger, NavigationMenuContent, NavigationMenuLink, NavigationMenuLabel, and, deprecated, the split flyout parts re-exported from navigation-menu-split (import them from NavigationMenuSplit in new code). Compose the parts; every NavigationMenuItem needs a unique `value`, and NavigationMenu takes `value`/`defaultValue`/`onValueChange` for the current page. All menus share one panel, so give NavigationMenuContent a width in className. There is no variant or color prop: the look follows the theme tokens.",
  },
  "navigation-menu-split": {
    description:
      "A split flyout for the navigation menu: rows on the left swap a gray well on the right, and on phones each row expands in place. Goes inside a NavigationMenuContent.",
    categories: ["navigation"],
    docs: "Named exports: NavigationMenuSplit (requires `defaultValue`), NavigationMenuSplitList, NavigationMenuSplitTrigger, NavigationMenuSplitPanes, NavigationMenuSplitPane. A row and its pane share a `value`. It reads the navigation menu's open state, so it must sit inside a NavigationMenuContent; install navigation-menu with it.",
  },
  "ui-navigation-menu-base": {
    description:
      "The class strings, arrival motion, context and helpers shared by the navigation menu and its split flyout. Installs with them; you rarely add it yourself.",
    categories: ["navigation"],
    docs: "Not used on its own: navigation-menu and navigation-menu-split import it. Exports the styles table, the arrival motion constants, NavContext and useNav, and the visible and mergeRefs helpers.",
  },
  menubar: {
    description:
      "A floating pill menu bar for app chrome, with a sliding open-menu pill, a hover pill, icon and shortcut rows, checks, radios and submenus. Use it for File/Edit/View command menus, not website links.",
    categories: ["navigation"],
    docs: "Named exports: Menubar, MenubarMenu, MenubarTrigger, MenubarContent, MenubarItem, MenubarCheckboxItem, MenubarRadioGroup, MenubarRadioItem, MenubarLabel, MenubarSeparator, MenubarSub, MenubarSubTrigger, MenubarSubContent. Every MenubarMenu needs a unique `value`; Menubar takes `value`/`defaultValue`/`onValueChange` for the open menu. Rows take `icon`, `shortcut`, `destructive` and `onItemClick` (call event.preventDefault() to keep the menu open). Once a menu is open, hovering another title switches to it. There is no variant or color prop: the look follows the theme tokens.",
  },
  "sidebar-categorized": {
    description:
      "A categorized dashboard sidebar with a workspace switcher, labelled groups with count badges, a sliding active pill, a profile bar with a Light / Dark switch, a round toggle that folds it into an icon rail, and a drawer on narrow shells. Use it beside a SaaS or admin dashboard.",
    categories: ["navigation", "layout"],
    docs: "Named exports: CategorizedSidebar, CategorizedSidebarProvider, CategorizedSidebarTrigger and the types CategorizedSidebarProps, CategorizedSidebarWorkspace, CategorizedSidebarGroup, CategorizedSidebarItem, CategorizedSidebarLabels, CategorizedSidebarUser. It is the `tint` skin of GroupedSidebar with a workspace switcher and CompactSidebarFooter (both install alongside). Wrap the page in CategorizedSidebarProvider. Pass `workspaces` ({ id, name, badge?, description? }[]; two or more show the switcher), `groups` (as GroupedSidebar: items with badge or children), `labels`, `user` ({ name, caption?, image?, online? }), `workspaceId` / `onWorkspaceChange`, `activeId` / `onNavigate`, `theme` / `onThemeChange`, `collapsed` / `defaultCollapsed` / `onCollapsedChange` and `mobileOpen` / `onMobileOpenChange`. From 768 px of shell width it is a rail that folds to icons; below that it is a drawer opened by CategorizedSidebarTrigger.",
  },
  "sidebar-grouped": {
    description:
      "A grouped application sidebar with small-caps group labels, count badges, a sliding active pill, an upgrade card and a round toggle that folds it into an icon rail. Becomes a drawer on narrow shells. Use it beside a dashboard.",
    categories: ["navigation", "layout"],
    docs: "Named exports: GroupedSidebar, GroupedSidebarProvider, GroupedSidebarTrigger and the types GroupedSidebarGroup, GroupedSidebarItem, GroupedSidebarProps. Wrap the page in GroupedSidebarProvider (it is the container the rail and drawer step by, and shares state through sidebar-context.ts). Pass `groups` ({ label?, items: { id, label, icon, href?, badge?, children? }[] }[]), `labels`, `brand`, `promo`, `footer`, `activeId` / `onNavigate`, `collapsed` / `defaultCollapsed` / `onCollapsedChange` and `mobileOpen` / `onMobileOpenChange`. From 768 px of shell width it is a rail that folds to icons; below that it is a drawer opened by GroupedSidebarTrigger.",
  },
  "sidebar-branch": {
    description:
      "The expandable level shared by the sidebars: a collapsible that opens by itself when the active link is inside it, stays closed in an icon rail, and nests to any depth. Installed with the sidebars; you rarely use it directly.",
    categories: ["navigation", "layout"],
    docs: "Named exports: SidebarBranch, hasActiveDescendant and the type SidebarTreeNode. Pass `node` (an item with optional `children`), `activeId`, `folded`, a `CollapsibleTrigger` as `trigger` and the nested list as children.",
  },
  "dashboard-finance": {
    description:
      "A finance overview page: top bar, greeting, account balance with currency switch and wallet tiles, two KPI cards, an earnings bar chart, savings goals and a transaction table, with dialogs to send and request money and add a wallet. Every figure arrives as props.",
    categories: ["data-display", "layout"],
    docs: "Named exports: FinanceDashboard and the types FinanceDashboardData, FinanceLabels, FinanceDashboardProps, FinanceAccount, FinanceWallet, FinanceStat, FinanceGoal, FinanceTransaction, FinanceSendPayload. Pass `data` (user, greeting, ISO date, accounts, wallets, stats, overview points, goals, rows) and `labels` (all fixed text). `locale` formats numbers and dates; `currency` / `period` / `statusFilter` are controlled or uncontrolled. Callbacks: onSend, onRequest, onAddWallet, onExport, onFilterChange, onRowAction, onCardAction, onSearch. `loading` shows skeletons; `overviewError` shows an alert in the chart card. It does not include the sidebar: put it next to `sidebar-grouped` inside its provider and pass the drawer trigger as `leading`.",
  },
  "sidebar-compact": {
    description:
      "A compact application sidebar with a filled active row, a user card and a Light / Dark switch at the bottom, a round toggle that folds it into an icon rail, and a drawer on narrow shells. Use it beside a dashboard.",
    categories: ["navigation", "layout"],
    docs: "Named exports: CompactSidebar, CompactSidebarFooter, CompactSidebarProvider, CompactSidebarTrigger and the types CompactSidebarGroup, CompactSidebarItem, CompactSidebarProps, CompactSidebarUser, CompactSidebarTheme. It is the `solid` skin of GroupedSidebar (installed alongside), so props and states are the same: `groups`, `labels`, `brand`, `activeId` / `onNavigate`, `collapsed` / `defaultCollapsed` / `onCollapsedChange`, `mobileOpen` / `onMobileOpenChange`. Pass CompactSidebarFooter as `footer` (a function receives `{ collapsed }`): it takes `user`, `labels` and `theme` / `defaultTheme` / `onThemeChange`; in the icon rail the switch becomes one round button. Wrap the page in CompactSidebarProvider; below 768 px of shell width the sidebar is a drawer opened by CompactSidebarTrigger.",
  },
  "dashboard-logistics": {
    description:
      "A logistics overview page: greeting with quick actions and a create-order dialog, three KPI cards with sparklines, package details with the receiver, an order card with route, steps and deliveries, a speed gauge, a route map and a vehicle card. Every figure arrives as props.",
    categories: ["data-display", "layout"],
    docs: "Named exports: LogisticsDashboard and the types LogisticsDashboardData, LogisticsLabels, LogisticsDashboardProps, LogisticsStat, LogisticsSeries, LogisticsOrderPayload, LogisticsRegion. Pass `data` (greeting, topActions, stats, package, order, speed, map, vehicle) and `labels` (all fixed text). Times are ISO date-times; `locale` formats numbers and times. `loading` shows skeletons; `errors` is a per-region alert map. Callbacks: onCreateOrder, onTopAction, onViewMore, onCall, onVehicleChange, onMapExpand, onDeliveriesOpenChange. The map is MapLibre, loaded in the browser, with tiles from OpenFreeMap. It does not include the sidebar: put it next to `sidebar-compact` inside its provider and pass the drawer trigger as `leading`. The vehicle picture is the `imageSrc` you supply.",
  },
  "sidebar-floating-rail": {
    description:
      "A floating icon rail of separate rounded pills: a theme switch, the main navigation with the active item in a foreground circle, and a footer pill. A toggle widens it into a labelled panel; a drawer takes over on narrow shells. Use it beside a dashboard on a gray page.",
    categories: ["navigation", "layout"],
    docs: "Named exports: FloatingRailSidebar, FloatingRailProvider, FloatingRailTrigger and the types FloatingRailItem, FloatingRailLabels, FloatingRailProps, FloatingRailTheme. Wrap the page in FloatingRailProvider (it is the `@container/shell` the rail and drawer step by, installed with sidebar-grouped) and give it the page background. Pass `items` (the main pill, in order), `footerItems`, `labels`, `activeId` / `onNavigate`, `theme` / `onThemeChange`, `collapsed` / `defaultCollapsed` / `onCollapsedChange` and `mobileOpen`. Put FloatingRailTrigger in the content for the drawer on phones.",
  },
  "sidebar-pill-rail": {
    description:
      "A rail of vertical rounded pills: any number of navigation pills with the active item in a primary circle, and a footer pill pinned to the bottom. A toggle widens it into a labelled panel; a drawer takes over on narrow shells.",
    categories: ["navigation", "layout"],
    docs: "Named exports: PillRailSidebar, PillRailProvider, PillRailTrigger and the types PillRailItem, PillRailLabels, PillRailProps. Wrap the page in PillRailProvider (it is the `@container/shell` the rail and drawer step by, installed with sidebar-grouped) and give it the page background. Pass `groups` (one array of items per pill), `footerItems`, `labels`, `activeId` / `onNavigate`, `collapsed` / `defaultCollapsed` / `onCollapsedChange`, `mobileOpen` and `offsetTop` (px above the first pill). Put PillRailTrigger in the content for the drawer on phones.",
  },
  "dashboard-wallet": {
    description:
      "A wallet overview page: floating top bar, greeting with a date range and an add-wallet dialog, a card face, weekly revenue, an engagement chart with pill bars and a period switch, a balance line with send and receive, credit with a payment group and a payment history table. Every figure arrives as props.",
    categories: ["data-display", "layout"],
    docs: "Named exports: WalletDashboard and the types WalletDashboardData, WalletLabels, WalletDashboardProps, WalletCardData, WalletEngagementDatum, WalletTransaction, WalletRegion, WalletNewWallet. Pass `data` (brand, nav, topActions, user, greeting, ranges, currencies, goal, revenue, engagement, balance, credit, history) and `labels` (all fixed text). `locale` formats numbers and dates; `currency` sets the currency. `activeNav`, `range`, `period` and `direction` are controlled or uncontrolled. Callbacks: onNavChange, onRangeChange, onPeriodChange, onDirectionChange, onTopAction, onUserMenu, onOpen, onAddWallet. `loading` shows skeletons; `errors` is a per-region alert map. It does not include the sidebar: put it next to `sidebar-pill-rail` inside its provider and pass the drawer trigger as `leading`.",
  },
  "dashboard-banking": {
    description:
      "A banking overview page: floating top bar with navigation and user menu, greeting, balance with currency switch and wallet tiles, four KPI tiles, a stacked hatched income chart, a spending limit, card faces and a selectable activities table with search and filter. Every figure arrives as props.",
    categories: ["data-display", "layout"],
    docs: "Named exports: BankingDashboard and the types BankingDashboardData, BankingLabels, BankingDashboardProps, BankingAccount, BankingWallet, BankingKpi, BankingCardData, BankingActivity, BankingRegion. Pass `data` (brand, nav, topActions, user, greeting, balance, kpis, income, limit, cards, activities) and `labels` (all fixed text). `locale` formats numbers and dates; `currency` sets the currency of the tiles, chart and rows. `activeNav`, `balanceCurrency`, `statusFilter` and `selectedIds` are controlled or uncontrolled. Callbacks: onNavChange, onTopAction, onUserMenu, onTransfer, onRequest, onWalletAction, onAddCard, onSearch, onFilterChange, onSelectionChange, onRowAction. `loading` shows skeletons; `errors` is a per-region alert map. It does not include the sidebar: put it next to `sidebar-floating-rail` inside its provider and pass the drawer trigger as `leading`.",
  },
  "sidebar-indicator": {
    description:
      "A sidebar with a primary bar on the left edge of the active row, sentence-case group labels split by a divider, count badges and a gradient promo card, a round toggle that folds it into an icon rail, and a drawer on narrow shells. Use it beside a dashboard.",
    categories: ["navigation", "layout"],
    docs: "Named exports: IndicatorSidebar, IndicatorSidebarProvider, IndicatorSidebarTrigger and the types IndicatorSidebarGroup, IndicatorSidebarItem, IndicatorSidebarProps, IndicatorSidebarPromo. It is the `indicator` skin of GroupedSidebar (installed with it), so props are the same minus `variant`. Wrap the page in IndicatorSidebarProvider; pass `promo` with `icon` (the round chip) and `actionIcon` (after the label).",
  },
  "dashboard-sales": {
    description:
      "A sales analytics page: header with export, notifications and a filter menu, three KPI cards with muted decimals, a hatched bar chart with an average line and a period select, a semi gauge, an activity heatmap and a selectable transactions table. Every figure arrives as data.",
    categories: ["data-display", "layout"],
    docs: "Named exports: SalesDashboard and the types SalesDashboardData, SalesLabels, SalesDashboardProps, SalesKpi, SalesActivity, SalesPerformance, SalesActiveUsers, SalesOrder, SalesRegion. Pass `data` (title, subtitle, topActions, kpis, activity, performance, users, transactions) and `labels` (all fixed text). `locale` formats numbers; `currency` sets the money. `period`, `statusFilter` and `selectedIds` are controlled or uncontrolled. Callbacks: onExport, onTopAction, onKpiOpen, onPeriodChange, onFilterChange, onSelectionChange, onBarSelect. `loading` shows skeletons; `errors` is a per-region alert map. It does not include the sidebar: put it next to `sidebar-indicator` inside its provider and pass the drawer trigger as `leading`.",
  },
  "dashboard-invoice": {
    description:
      "An invoicing home with no sidebar: a top bar whose navigation folds into a menu, a greeting with three stats, a date range and a new-invoice dialog, a currency balance chart with hatched bars, expandable email reminders, an invoice generator with a word counter, template cards and a sortable, filterable invoice table. Every figure arrives as data.",
    categories: ["data-display", "layout"],
    docs: "Named exports: InvoiceDashboard and the types InvoiceDashboardData, InvoiceLabels, InvoiceDashboardProps, InvoiceStat, InvoiceCurrency, InvoiceReminder, InvoiceTemplate, InvoiceRow, InvoiceRegion, InvoiceNewDraft. Pass `data` (brand, nav, user, greeting, stats, collaborators, balances, reminders, generator, templates, invoices), `labels` (all fixed text) and `icons` (settings, notifications, views, share, refresh, edit, remove, generate). `locale` formats numbers and dates. `activeNav`, `currency`, `filters` and `selectedIds` are controlled or uncontrolled. Callbacks: onNavigate, onRangeChange, onCurrencyChange, onReminderOpen, onGenerate, onTemplateUse, onCreate, onRowAction, onFilterChange, onSelectionChange. `loading` shows skeletons; `errors` is a per-region alert map. Below 768 px of its own width the navigation moves into a menu button.",
  },
  "dashboard-commerce": {
    description:
      "A commerce home with no sidebar: a top bar whose navigation folds into a menu, a greeting with an export button, four KPI tiles, a hatched profit chart with a two-row tooltip, a segmented success gauge, a searchable, filterable orders table and a sales overview with barcode bars. Every figure arrives as data.",
    categories: ["data-display", "layout"],
    docs: "Named exports: CommerceDashboard and the types CommerceDashboardData, CommerceLabels, CommerceDashboardProps, CommerceMetric, CommerceProfit, CommerceSuccess, CommerceOrder, CommerceSales, CommerceRegion, CommerceFilters. Pass `data` (brand, nav, user, greeting, subtitle, stats, profit, success, orders, sales) and `labels` (all fixed text and the card and row menu items). `locale` formats numbers and dates; `currency` sets the money. `activeNav`, `filters` and `selectedIds` are controlled or uncontrolled. Callbacks: onNavigate, onExport, onTopAction, onCardAction, onBarSelect, onFilterChange, onSelectionChange, onRowAction. `loading` shows skeletons; `errors` is a per-region alert map. Below 768 px of its own width the navigation moves into a menu button.",
  },
  "sidebar-curved-wave": {
    description:
      "A wave rail with an S-curve at both ends, an elevated active tile and badges. A round toggle folds it between icon tiles and tiles with labels, and it becomes a drawer on narrow shells. Use it as app navigation beside a dashboard.",
    categories: ["navigation", "layout"],
    docs: "Named exports: CurvedWaveSidebar, CurvedWaveSidebarProvider, CurvedWaveSidebarTrigger and the types WaveSidebarItem, CurvedWaveSidebarProps, CurvedWaveSidebarLabels. Wrap the page in CurvedWaveSidebarProvider (it is the `@container/shell` the rail steps by, installed with sidebar-grouped). Pass `items` ({ id, label, icon, badge?, badgeClassName?, href?, onClick? }), `labels`, `activeRoute` / `onRouteChange`, `waveColor` (any CSS colour, default the primary token), `collapsed` / `defaultCollapsed` / `onCollapsedChange` and `mobileOpen` / `onMobileOpenChange`. Folded, labels show in the tooltip item, which installs alongside. Put CurvedWaveSidebarTrigger in the content for the drawer on phones.",
  },
  navbar: {
    description:
      "A store navbar with an announcement strip, search dialog, mega menus with product cards and a promo, a cart popover with quantity steppers and a free-delivery bar, and a slide-in mobile menu. Use it as the header of an online shop.",
    categories: ["navigation", "commerce"],
    docs: "Named exports: NavbarBlock and the types NavbarProps, NavbarCategory, NavbarProduct, NavbarLinkGroup, NavbarPromo, NavbarLink, NavbarSearchItem, NavbarCartItem. Sample data (DEFAULT_CATEGORIES, DEFAULT_CART and more) lives in navbar-data.ts, which installs alongside: replace it or pass `categories`, `links`, `searchItems`, `cartItems`. Prices are numbers formatted with `currency`. The live cart is kept inside; `onCartChange` reports it. `color` themes the accent, `logo` replaces `logoText`, `announcement={null}` removes the strip. Links render through `linkComponent` (a plain `a` by default; pass next/link in Next.js) and images through `imageComponent`. Search is the dialog item, the cart is the popover item and the mobile menu is the drawer item; all install alongside. For app chrome use `navigation-menu`.",
  },
  "navbar-pill": {
    description:
      "A floating pill navbar: links in a well with one pill that glides to the active link, a fainter pill that follows the pointer, and a bar that narrows on scroll. Use it on a landing page or product site with up to six links.",
    categories: ["navigation", "marketing"],
    docs: "Named exports: NavbarPillBlock (also default) and the types NavbarPillProps, NavbarPillLink. Props: links ({ label, href }, about six at most), activeHref or defaultActiveHref with onActiveChange, cta, signIn, color, logoText or logo, sticky, linkComponent. The active link gets aria-current=page. Below md the links move into the mobile menu (the drawer item, installed with ui-navbar-kit). Sample links live in navbar-nav-data.tsx, which installs alongside.",
  },
  "navbar-mega": {
    description:
      "A SaaS navbar whose dropdowns share one panel that changes size and position as you move between sections, with icon rows and an optional featured card. Use it for a product site with several sections to browse.",
    categories: ["navigation", "marketing"],
    docs: "Named exports: NavbarMegaBlock (also default) and the type NavbarMegaProps. Props: items (NavItem: label, href for a link or items for a dropdown, optional featured card; each NavLeaf has title, description, href, icon, badge), signIn, cta, color, logoText or logo, sticky, linkComponent. Dropdowns open on hover, click, Enter or ArrowDown and close on Escape. Below md everything moves into the mobile menu. Sample items live in navbar-nav-data.tsx, which installs alongside.",
  },
  "navbar-simple": {
    description:
      "A conventional navbar: logo, links with Popover dropdowns, a quiet sign-in link and a call to action, with a slot for extras. Use it as the everyday header of a marketing site or docs.",
    categories: ["navigation", "marketing"],
    docs: "Named exports: NavbarSimpleBlock (also default) and the type NavbarSimpleProps. A solid bar. Props: items (NavItem), layout ('left' | 'center'), children (a slot at the right, for a theme switch), signIn, cta, color, logoText or logo, sticky, linkComponent. Dropdowns are the popover item and open on click. Below md the links move into the mobile menu. Sample items live in navbar-nav-data.tsx, which installs alongside.",
  },
  "navbar-simple-glass": {
    description:
      "A conventional navbar on a frosted surface that blurs the page scrolling under it: logo, links with Popover dropdowns, a quiet sign-in link and a call to action. Use it over imagery or a gradient.",
    categories: ["navigation", "marketing"],
    docs: "Named exports: NavbarSimpleGlassBlock (also default) and the type NavbarSimpleGlassProps. Props: items (NavItem), layout ('left' | 'center'), children (a slot at the right, for a theme switch), signIn, cta, color, logoText or logo, sticky, linkComponent. Dropdowns are the popover item and open on click. Below md the links move into the mobile menu. Sample items live in navbar-nav-data.tsx, which installs alongside. Pulls in ui-navbar-simple-kit.",
  },
  "navbar-saas": {
    description:
      "A SaaS navbar whose frosted glass is a pill around the centre links at the top of the page and grows into a full-width bar as it scrolls, with a gradient call to action at the right. Use it over a hero on a SaaS or product site.",
    categories: ["navigation", "marketing"],
    docs: "Named exports: NavbarSaasBlock (also default) and the types NavbarSaasProps, NavItem, NavLeaf and NavAction. Props: items (NavItem; dropdowns open on click), signIn, cta, children (a slot at the right, for a theme switch), logoText or logo, homeHref, sticky, scrolled, linkComponent. `scrolled` forces the bar or pill state; left out, the bar follows the page's scroll. Below md the links move into the drawer menu. Sample items live in navbar-nav-data.tsx, which installs alongside. Composed from the popover, ui-navbar-kit and ui-saas-cta-button items.",
  },
  "navbar-roamio": {
    description:
      "A travel-marketplace navbar with five illustrated category tabs, a morphing Where / When / Who search pill with date-range and flexible-month pickers, account and language modals, and a mobile search sheet.",
    categories: ["navigation", "commerce"],
    docs: "Named exports: NavbarRoamioBlock (also default), AuthModal, and the types NavbarRoamioProps, AirbnbTab. Props: brandName, homeHref, color, activeTab, onTabChange, alwaysCompact, nonSticky, hideAllTab, hideMobileCategories, hideMobileHeader, hideMobileBottomNav, onSearch, linkComponent. Composed from the roamio-navigation-menu, roamio-date-range-picker and modal items.",
  },
  "ui-roamio-navigation-menu": {
    description:
      "Controlled morphing navigation menu helper used exclusively by navbar-roamio for the Where / When / Who search pill.",
    categories: ["navigation", "utilities"],
    docs: "Not used on its own: navbar-roamio imports it.",
  },
  "ui-roamio-date-range-picker": {
    description:
      "Inline date-range picker helper with bare, hideHeader and vertical modes used exclusively by navbar-roamio.",
    categories: ["navigation", "utilities"],
    docs: "Not used on its own: navbar-roamio imports it.",
  },
  "navbar-nav-data": {
    description:
      "The sample menu behind the Pill, Mega and Simple navbars: a Product, Solutions and Resources menu with icons, plus five pill links. Installs with them; replace it with your own.",
    categories: ["navigation", "marketing"],
    docs: "Not used on its own. Named exports: DEFAULT_NAV_ITEMS (NavItem[], with dropdown rows, icons, badges and a featured card) and DEFAULT_PILL_LINKS ({ label, href }[]). Edit the data, or pass your own `items` or `links` to the navbars.",
  },
  "ui-navbar-simple-kit": {
    description:
      "The shared bar of the Simple navbars: logo, links with Popover dropdowns, actions and the phone menu, on a surface each design chooses. Installs with a Simple navbar; you rarely add it yourself.",
    categories: ["navigation", "marketing"],
    docs: "Not used on its own: navbar-simple and navbar-simple-glass import it. Named exports: NavbarSimpleEngine (takes a `surface` class string) and the NavbarSimpleProps type.",
  },
  "ui-saas-cta-button": {
    description:
      "The call-to-action pill of the SaaS hero and navbar: a label and a round icon chip, in a primary gradient or a card-coloured secondary. Installs with them; you rarely add it yourself.",
    categories: ["marketing", "utilities"],
    docs: "Not used on its own. Named export: SaasCtaButton and the SaasCtaButtonProps type. `href` renders a link (`linkComponent` takes your router's Link), otherwise a button; `variant` primary | secondary, `size` default | sm, `icon` replaces the arrow.",
  },
  "ui-navbar-kit": {
    description:
      "The shared parts of the Pill, Mega and Simple navbars: the NavItem types, class tokens, a scroll hook, the logo slot and the phone menu. Installs with them; you rarely add it yourself.",
    categories: ["navigation", "utilities"],
    docs: "Not used on its own. Named exports: NavMobileMenu, NavLogo, useScrolled, the NavItem, NavLeaf and NavAction types, and the NAV_* class tokens. NavMobileMenu renders a menu button that opens the drawer item, with dropdown items as an accordion.",
  },
  "command-palette": {
    description:
      "Deprecated all-in-one wrapper for the three command palettes. Install command-palette-linear, command-palette-nested or command-palette-ai instead.",
    categories: ["navigation", "actions"],
    docs: "Default and named export: CommandPalette, which renders the matching palette from `variant` (linear | nested | ai). It also re-exports CommandPaletteLinear, CommandPaletteNested, CommandPaletteAi, StatusIcon, PriorityIcon, DEFAULT_COMMAND_PALETTE_GROUPS, DEFAULT_NESTED_PALETTE_STATE and the types, and therefore installs all three. Import the per-palette files in new code.",
  },
  "command-palette-linear": {
    title: "Command Palette Linear",
    description:
      "An always-open command palette with instant search, grouped commands and shortcut keycaps. It sits in your layout like a card, with no trigger or overlay.",
    categories: ["navigation", "actions"],
    docs: "Named and default export: CommandPaletteLinear, DEFAULT_COMMAND_PALETTE_GROUPS and the CommandPaletteLinearProps, CommandPaletteGroupType types. Pass `groups` ({ heading, items: { id, label, icon?, tag?, shortcuts?, keywords?, onItemClick?, disabled? }[] }[]), `placeholder` and `onItemClick`. The palette registers no shortcut: wrap it in your own dialog and Ctrl+K listener to overlay it. Arrow keys move, Enter chooses. Installs ui-command-palette-parts.",
  },
  "command-palette-nested": {
    title: "Command Palette Nested",
    description:
      "An always-open command palette for one record, with drill-down Status, Assignee, Priority and Project sub-menus. Backspace or the back button returns.",
    categories: ["navigation", "actions"],
    docs: "Named and default export: CommandPaletteNested, StatusIcon, PriorityIcon, DEFAULT_NESTED_PALETTE_STATE and the CommandPaletteNestedProps, NestedPaletteState types. Pass `contextId`, `contextTitle`, `nestedState` with `onNestedStateChange` (keep it in React state; without it the palette keeps its own copy), `placeholder` and `onItemClick`. Installs ui-command-palette-parts.",
  },
  "command-palette-ai": {
    title: "Command Palette AI",
    description:
      "An always-open Ask AI palette: suggested questions, a skeleton, then a streamed answer with citations and sources. Answers come from a built-in knowledge base, not a model.",
    categories: ["navigation", "actions"],
    docs: "Named and default export: CommandPaletteAi and the CommandPaletteAiProps type. Pass `placeholder` and `onItemClick`. The answers (AI_KNOWLEDGE_BASE, AI_GOTO, the support row) are constants at the top of the file: replace them or connect your own backend. Installs ui-command-palette-parts.",
  },
  "ui-command-palette-parts": {
    description:
      "The tray shell, result list, search field, key hints and look constants shared by the three command palette items.",
    categories: ["navigation", "actions"],
    docs: "Named exports: Shell, ResultList, SearchField, Hints, KeyCap, Chip, BackButton, PALETTE_CSS, the surface constants and the CommandPaletteItemType, CommandPaletteVariant types. Not used on its own.",
  },
  "context-menu": {
    usageDependencies: ["ui-animated-icons"],
    description:
      "A right-click context menu that opens at the pointer, with items, separators and shortcut hints. Use it for secondary actions on a row or canvas object.",
    categories: ["overlays", "actions"],
    docs: "Named exports: ContextMenu, ContextMenuTrigger, ContextMenuContent, ContextMenuItem, ContextMenuSeparator, ContextMenuShortcut, ContextMenuLabel. The trigger suppresses the native browser menu inside its bounds. Positioned from pointer coordinates, so it opens where the user clicked rather than anchored to an element. Keyboard: Menu key, Shift+F10, Enter or Space opens it; arrows, Home, End and Enter move and choose; Escape closes. Put animated icons straight inside an item; `destructive` marks Delete-style rows.",
  },
  collapsible: {
    usageDependencies: ["ui-animated-icons"],
    description:
      "A show/hide disclosure with controlled and uncontrolled modes, a soft card look and a blur-in reveal. Use it for a single expandable region where a full accordion is overkill.",
    categories: ["layout"],
    docs: "Named exports: Collapsible, CollapsibleTrigger, CollapsibleContent, CollapsibleIndicator. Use `defaultOpen` for uncontrolled, or `open` with `onOpenChange` to drive it yourself. `variant` is `plain` (no surface, style it yourself) or `card` (soft tray, well-grey content panel). Put a `CollapsibleIndicator` (plus that turns into a minus) inside the trigger. Direct children of `CollapsibleContent` blur in one after another; closed content is `visibility:hidden`, so it leaves the tab order. For several linked sections, use `accordion`.",
  },
  "color-picker": {
    description:
      "A short pill that blurs open into a colour picker, in two styles: a studio (saturation area, hue and opacity sliders, typed value, presets and recents) and a tone palette grid. For a CSS gradient editor, use gradient-picker.",
    categories: ["forms", "utilities"],
    docs: "Named export: ColorPicker. `variant` is 'studio' (default) or 'palette'; 'gradient' still works but is deprecated and renders GradientPicker from the gradient-picker item, which installs with it. Pass `value` and `onChange` with a colour string in `format` ('hex', 'rgb' or 'hsl'). The panel grows in the page flow; set it with `open` / `defaultOpen` / `onOpenChange`. Studio also takes `swatches` and `showAlpha`; `showEyeDropper` applies to studio and palette.",
  },
  "gradient-picker": {
    description:
      "A short pill that blurs open into a CSS gradient editor: two to four draggable stops, linear, radial or conic, an angle slider and one-click CSS copy.",
    categories: ["forms", "utilities"],
    docs: "Named export: GradientPicker and the GradientPickerProps type. `value` and `onChange` are a CSS gradient string such as `linear-gradient(135deg, #8b5cf6 0%, #ec4899 100%)`; `defaultValue` seeds it. `label` names the collapsed pill. The panel grows in the page flow; set it with `open` / `defaultOpen` / `onOpenChange`. Installs ui-color-math.",
  },
  "ui-color-math": {
    description:
      "The colour model, parsing, drag sliders, motion CSS and pill shell shared by the colour-picker and gradient-picker items. Installs with them; you rarely add it yourself.",
    categories: ["forms", "utilities"],
    docs: "Not used on its own: the pickers import it. Named exports include the Hsva type, parseColor, formatColor, toHex, useColor, useDisclosure, Shell, Cell, ColorArea, HueSlider, TrackSlider, ColorField, Swatch and the ColorFormat, ColorPickerVariant and ColorPickerProps types.",
  },
  piano: {
    description:
      "An interactive Playable Piano component featuring Web Audio API synthesizers, physical keyboard keybindings (A-S-D-F-G-H-J-K-L-; and W-E-T-Y-U-O-P), master volume slider, and toggleable key indicators.",
    categories: ["media", "utilities"],
    docs: "Named export: Piano. Supports `defaultVolume` (0 to 1), `defaultShowKeys` (boolean), and `className`. Synthesizes real acoustic piano notes using native Web Audio API.",
  },
  resizable: {
    description:
      "Soft split panels you drag, collapse and glide between, with a pill grip, nested groups and keyboard control. Use it for editor and preview layouts, inboxes and adjustable sidebars.",
    categories: ["layout"],
    docs: "Named exports: ResizablePanelGroup, ResizablePanel, ResizableHandle. Sizes are percentages: `defaultSize`, `minSize`, `maxSize` per panel; `collapsible` snaps a panel shut. The group takes `direction`, `variant` ('cards' | 'seamless'), `onLayout` and a ref with getLayout/setLayout/reset. `withHandle` on the handle raises a grip chip. Groups nest. The group needs a parent with a set height.",
  },
  "scroll-area": {
    description:
      "A scroll container with a soft overlay scrollbar, edge fades, a sliding hover pill and a scrolling tab rail. Use it for lists, card rails and tables with a fixed size.",
    categories: ["layout", "scroll"],
    docs: "Named exports: ScrollArea, ScrollAreaTabs (ScrollAreaBlock is a deprecated alias). `variant` is default | well, `orientation` is vertical | horizontal | both; `autoHide`, `fade`, `hoverPill` (mark items `data-pill`) and `snap` are booleans. Needs a bounded height or width to scroll.",
  },
  tabs: {
    title: "Tabs",
    description:
      "Animated tabs with one indicator that glides between options, a blurred panel swap and a rail across the top or down the side. Use it for settings, project views and dashboards where each option swaps a panel.",
    categories: ["navigation", "layout"],
    docs: "Named exports: Tabs, type TabItem, getThemeStyles (from tabs-theme.ts, which installs alongside). `tabs` take { id, label, icon?, badge?, disabled?, content }. `variant` is pill (default) | solid | soft | underline | glass | card (one single card: rail on top, inset panel directly under); `color` (theme name or any hex) tints solid, soft and underline, while pill and glass ignore it. `orientation` is horizontal | vertical and stacks below md. Uncontrolled by default (`defaultActiveId`); pass `activeId` with `onActiveChange` to control it. `bare` drops the panel surface and padding. Full tablist semantics: arrow keys along the rail, Home/End, disabled tabs skipped. Pass icons from ui-animated-icons so they animate on hover. Motion is skipped under prefers-reduced-motion.",
  },
  "liquid-tabs": {
    title: "Liquid Tabs",
    description:
      "Liquid variant of Tabs: the active tab is a rounded bump that merges into the panel and stretches like liquid as it travels, with content that slides in from the direction of travel. Use it for settings, profiles and any panel that should feel hand-made.",
    categories: ["navigation", "layout"],
    docs: "Named export: LiquidTabs. `tabs` reuse the Tabs `TabItem` shape ({ id, label, icon?, badge?, disabled?, content }). `variant` is folder (labelled rail, default) | orb (centred round icon tabs; `label` becomes the aria-label). `stretch` (0 to 1, default 0.6) sets how loosely the trailing edge follows the leading one. Uncontrolled by default (`defaultActiveId`); pass `activeId` with `onActiveChange` to control it. The panel height tweens to its content. Full tablist semantics: arrow keys, Home/End, disabled tabs skipped. No animation library: the two edges are springs run on requestAnimationFrame, and prefers-reduced-motion jumps the bump.",
  },
  "vertical-tabs": {
    title: "Vertical Tabs (deprecated)",
    description:
      "Deprecated wrapper for Tabs that maps the old VerticalTabs variant names onto the new skins. Install tabs instead.",
    categories: ["navigation", "layout"],
    docs: "Deprecated: renamed to Tabs. Named export: VerticalTabs, which accepts the old variants (default | glass | minimal | bordered | underline | segmented | pill | soft | elevated) and renders them with Tabs. Import Tabs from tabs instead.",
  },

  item: {
    description:
      "Compose list rows and tiles from media, title, description, note and action parts, with a gliding hover pill and a soft blur entrance. Use it for member lists, settings, integrations and plan pickers.",
    categories: ["layout", "data-display"],
    docs: "Named exports: ItemGroup, ItemGroupLabel, Item, ItemMedia, ItemContent, ItemTitle, ItemDescription, ItemMeta, ItemActions. Compose the parts as children of Item. `variant` is plain | well | card, `orientation` horizontal | vertical, `size` default | sm. `onClick` or `href` makes the whole row one button or link (a stretched control, so buttons inside `ItemActions` stay valid); `linkComponent` takes a router Link. ItemMedia `variant` is icon | avatar | image, with `src`, `name` and `status` for avatars. Inside an ItemGroup, interactive plain rows share one hover pill from `@/lib/animate`, which installs alongside; `reveal` blurs each row in once. Motion is skipped under prefers-reduced-motion.",
  },
  icons: {
    description:
      "A set of 26 brand SVG icons — Google, GitHub, Apple, Microsoft, Slack, LinkedIn and more — as React components. Use them for social sign-in buttons and provider lists.",
    categories: ["media", "utilities"],
    docs: "Named exports include GoogleIcon, GitHubIcon, AppleIcon, MicrosoftIcon, SlackIcon, LinkedInIcon, TwitterIcon, FacebookIcon, EmailIcon. Inline SVG with no runtime dependency — not even `cn` — so this item installs standalone. Size via className; brand marks keep their own colours.",
  },
  "glass-folder-cards": {
    description:
      "A frosted-glass folder with generated liquid artwork behind it: the glass leans toward you on hover, opens on click to fan its files out, and a key adds new files or opens a menu. Use it for file collections, project archives and portfolio sections.",
    categories: ["data-display", "media"],
    docs: "Named export: GlassFolderCards (plus GlassFolderFile / GlassFolderArt types, ART_PRESETS). `files` is { name, meta?, art?, image?, href? }[] and is read once; the folder owns the list after that. `art` is a preset (aurora | ember | dusk | glacier | verdant), your own recipe, or `none`; `image` swaps in a picture. `tone` is light or dark glass, `action` is add | more | none, `labelPlacement` moves the label. `open` / `onOpenChange` control it. Artwork is painted into a canvas, so no image files. Self-contained: React only.",
  },
  "design-folder-cards": {
    description:
      "The Design folder with a photo on each of its eight cards, which spring out of the folder, retract one at a time and lift on hover. Use it on portfolio and gallery sections to showcase a collection of images.",
    categories: ["media", "marketing"],
    docs: "Named export: DesignFolderCards. `color` tints the folder; leave it unset to follow the theme. `images` takes up to eight URLs (fewer repeat; defaults to eight sample photos) and `imageComponent` swaps the `img` element. The motion is the same as `design-components-folder`, with CSS transitions only. For cards that link to docs pages, use `design-components-folder`.",
  },
  "design-folder-scene": {
    description:
      "The shared scene behind the Design folders: a scaled stage for cards, the folder with its wordmark, and the shared fan motion (`useFolderFan`, `FAN_CARDS`). Installed automatically with design-components-folder and design-folder-cards.",
    categories: ["media", "marketing"],
    docs: "Named export: DesignFolderScene. Not used on its own — it takes the cards as children, plus `color`, `className`, `stageRef` and `stageProps`. Also exports `useFolderFan` and the eight-card `FAN_CARDS` layout.",
  },

  // ---- Phase 4C: data display ----
  table: {
    description:
      "A calm, animated data table: sliding-pill filter tabs with live counts, search, sortable columns, a Columns menu, CSV export of all, filtered or selected rows, a gliding row highlight, row selection with a floating action popup and paging. Pass columns and rows; no variants to pick.",
    categories: ["data-display"],
    docs: "Named exports: Table, TablePerson, TableBadge, TableAction, TableMenu, downloadCsv and the types TableProps, TableColumn, TableTab, TableMenuItem. `Table` is data-driven: `rows` plus `columns` ({ key, header, cell?, sort?, align?, className?, label?, exportValue?, hideable? }). Optional props: `title`, `description`, `actions`, `tabs` ({ value, label, match? } - counts follow the search), `searchable`, `pageSize` (0 turns paging off), `exportable` and `exportFileName` (an Export menu: all rows, the rows left after search and tabs, or the selection), `columnToggle` (a Columns menu), `selectable` with `selectionActions(selected, clear)` and `onItemClickionChange` (the actions float up in a popup at the bottom), `getRowId` (defaults to `id`), `empty`. `sort` is `true` (sort by the key's field) or a function returning the value to sort by. `cell` receives the row, so nested API shapes need no mapping. State is internal and uncontrolled. Shared parts install alongside as ui-table-parts. For TanStack-powered filters, server-side paging and expandable rows, use `data-table`.",
  },
  "data-table": {
    description:
      "A TanStack Table v9 data table in the same soft tray: search, multi-select filter menus with counts, sortable columns, a Columns menu, CSV export of all, filtered or selected rows, row selection with a floating popup, expandable rows, and a server mode that hands your API the page, sort, search and filters.",
    categories: ["data-display"],
    docs: "Named exports: DataTable, createDataTableColumns, dataTableFeatures, plus TableAction, TableBadge, TableMenu, TablePerson, downloadCsv and the types DataTableProps, DataTableColumn, DataTableFilter, DataTableQuery, DataTableColumnMeta. Needs `@tanstack/react-table` v9 (installed with the item). Build columns with `createDataTableColumns<Row>()` (the v9 column helper bound to this table's features): `.accessor`, `.display`, `.columns([...])`. A column's `meta` takes { align, label, className }; use `filterFn: \"oneOf\"` on a column that a `filters` entry targets, and `enableHiding: false` or `enableSorting: false` on utility columns. Props: `data`, `columns`, `getRowId` (defaults to `id`), `title`, `description`, `actions`, `searchable`, `filters` ([{ column, title?, options? }], counts come from the rows), `columnToggle`, `exportable` and `exportFileName`, `selectable` with `selectionActions(rows, clear, ids)` and `onItemClickionChange(ids)`, `renderExpanded(row)` (adds an expand chevron), `pageSize`, `pageSizeOptions`, `empty`. Server mode: pass `query` ({ pageIndex, pageSize, sorting, search, filters }), `onQueryChange`, `rowCount` and one page of `data`; add `loading` for placeholders and `onExportAll` to fetch every row for the CSV. Keep `columns` and `data` stable references. Shared parts install alongside as ui-table-parts. For simple lists with tabs and no TanStack, use `table`.",
  },
  "data-grid": {
    description:
      "A soft, editable data grid with a gliding cell cursor, sliding status tabs, search, sortable columns and keyboard editing. Use it when people change values in place.",
    categories: ["data-display"],
    docs: "Named export: DataGrid (generic over the row shape). `columns` take { field, header, width?, type?, options?, currency?, readOnly?, sortable? }; `type` is text | person | number | currency | date | status, and a status column's `options` ({ value, label?, tone? }) also build the filter tabs. Pass `data` and `onChange`; edits are saved on Enter, Tab or click-away. Arrow keys move, Enter/F2 or typing edits, Escape cancels, Delete clears, Cmd/Ctrl+C copies and paste fills the cell. Keep `data` a stable reference. Needs `@/lib/animate` and `ui-animated-icons`, which install alongside. No animation library.",
  },
  chart: {
    description:
      "Animated bar, line, pie, donut, donut-with-legend and stacked-bar charts over one data array, with hover tooltips and no charting library. Use it for dashboard visuals.",
    categories: ["data-display"],
    docs: "Named exports: ChartBlock and the ChartDataPoint, ChartSeries, ChartColor, ChartType and ChartBlockProps types. `data` takes { label, value, color? }; switch presentation with `type` (bar | line | pie | donut | donut-legend | stacked-bar). Set `height` in pixels for the axis charts. Share charts shade `color` (theme accent) unless `colors` is given. Hand-drawn SVG with no chart library, so bundle cost is nil, but axes are simple (0 to a rounded maximum, no negatives). Deprecated: ChartBlock still accepts `type` traffic-sources | visitors-by-country | metrics-overview | multi-area | radar and forwards to series-chart, radar-chart, metrics-overview-chart, traffic-sources-chart and visitors-by-country-chart (so this item installs them too), and re-exports TrafficSourcesChart, VisitorsByCountryChart and MetricsOverviewChart. Import those from their own files in new code.",
  },
  "series-chart": {
    description:
      "Several series stacked as areas over shared labels, with a crosshair tooltip and a legend that toggles series. Use it for traffic or orders split by channel.",
    categories: ["data-display"],
    docs: "Named exports: SeriesChart and the SeriesChartProps, ChartSeries and ChartColor types. Pass `labels` and `series` ({ label, values[] }, one value per label, the first series on top). `color` is the accent, `height` defaults to 240, `showGrid`, `valuePrefix`, `valueSuffix`, `title` and `caption` are optional. It draws its own card.",
  },
  "radar-chart": {
    description:
      "A radar over shared axes with one tab per series and an optional dashed baseline. Use it to compare versions or scores across several measures.",
    categories: ["data-display"],
    docs: "Named exports: RadarChart and the RadarChartProps, ChartSeries and ChartColor types. Pass `labels` (the axes) and `series` ({ id?, label, values[] }, one tab each, the last opens first); `baseline` is a series drawn dashed, and axes where a version falls behind it are flagged. `color`, `title` and `caption` are optional. It draws its own card.",
  },
  "metrics-overview-chart": {
    description:
      "A tabbed overview of several metrics, each as columns or a trend, with total, average and change. Use it for the headline chart of a dashboard.",
    categories: ["data-display"],
    docs: "Named exports: MetricsOverviewChart, defaultOverviewMetrics and the MetricTabItem, MetricTabPoint and MetricsOverviewChartProps types. Pass `metrics` ({ id, label, icon?, currency?, change?, points: { label, value }[] }), `title`, `compareCaption`, `periodLabel`, `defaultMetricId` and `color`. Icons come from the ui-animated-icons item, which installs alongside. It draws its own card.",
  },
  "traffic-sources-chart": {
    description:
      "A semicircular tick gauge of visitor channels with a ranked legend and a sign-up conversion rate. Use it to show where traffic comes from.",
    categories: ["data-display"],
    docs: "Named exports: TrafficSourcesChart and the TrafficSourcesChartProps type. Pass `data` ({ label, value, color? }[]; a sample set is used when omitted), `signUps` for the conversion rate, `colors`, `color`, `title` and `caption`. It draws its own card.",
  },
  "visitors-by-country-chart": {
    description:
      "A proportional barcode of visitor share with ISO country badges and a ranked list. Use it to show where visitors are.",
    categories: ["data-display"],
    docs: "Named exports: VisitorsByCountryChart and the VisitorsByCountryChartProps type. Pass `data` ({ label, value, code }[], `code` is the 2-letter ISO code; a sample set is used when omitted), `showCodes`, `colors`, `color`, `title` and `caption`. It draws its own card.",
  },
  "ui-chart-kit": {
    description:
      "The shared plumbing behind the chart items: colour ramps, number formats, curve and scale maths, reveal hooks, tooltip, tabs, card, share legend and the axis chart core.",
    categories: ["data-display"],
    docs: "Not used on its own: the chart items import it. Named exports include Cartesian, ChartCard, SegmentedTabs, Tooltip, LegendList, makeShares, getThemeColor and the ChartDataPoint, ChartSeries and ChartColor types.",
  },
  timeline: {
    description:
      "A vertical event timeline with status states, icons and GSAP scroll reveal. Use it for order tracking and process status where each step is done, current or upcoming.",
    categories: ["data-display"],
    docs: "Named exports: TimelineBlock, getThemeStyles (from timeline-theme.ts, which installs alongside). Items take { id, title, date, description?, icon?, status } where status is completed | current | upcoming and drives the colour. `layout` places entries left | center | right. For entrance animation variety without status semantics, use `animated-timeline`.",
  },
  "animated-timeline": {
    description:
      "A timeline whose entries animate in on scroll, with five entrance styles. Use it on marketing pages for company history and roadmap sections.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: AnimatedTimelineBlock, getThemeStyles (from animated-timeline-theme.ts, which installs alongside). `animation` is fade-up | slide-in | zoom-in | flip-up | blur-in; `layout` is left | right | center. Uses IntersectionObserver rather than a motion library, so it has no runtime dependencies. For status-driven progress, use `timeline`.",
  },
  "timeline-cable": {
    description:
      "A horizontal timeline of cards on a centre playhead, with cables fanning to the cards beside it, year numerals and tick marks. Drag it or scroll the wheel to move. Use it to browse launches, releases or a project history.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: TimelineCableBlock (also uses timeline-scroll.ts, which installs alongside). `events` is { id, date, title, media?, meta? }[]; `date` is an ISO string or Date read in UTC, `media` fills the card's picture area and `meta` is the footer line. Move with a sideways drag, the mouse wheel or trackpad (vertical or sideways, only while there is somewhere to go, so the page scrolls on at either end; `wheel={false}` turns it off), arrow keys, Home/End or a click. `value` / `defaultValue` / `onValueChange` use event ids. `years`, `ruler` and `cables` toggle the decoration; `itemWidth` and `height` size it. Zero runtime dependencies.",
  },
  "timeline-steps": {
    description:
      "A scroll-linked step list: numbered nodes on a rail that fills with the accent colour as you scroll, with the step in focus kept sharp. Use it for a company history or a dated changelog.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: TimelineStepsBlock (also uses timeline-kit-theme.ts and timeline-scroll.ts, which install alongside). Items take { id, title, date?, description?, content?, action? }. It follows the scroll of its nearest scrolling ancestor, else the page; click a node to scroll to it. `defaultIndex` and `onIndexChange` read the step in focus. Zero runtime dependencies.",
  },
  "timeline-path": {
    description:
      "A scroll-linked timeline on a winding path that draws itself from stop to stop, with a glowing head and cards that light up as it arrives. Use it for a company or product milestone story.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: TimelinePathBlock (also uses timeline-kit-theme.ts and timeline-scroll.ts, which install alongside). Items take { id, title, date?, description?, icon? }. The path winds between two lanes from a 640px column up and hugs the left edge below that. It follows the scroll of its nearest scrolling ancestor, else the page. Zero runtime dependencies.",
  },
  "timeline-dial": {
    description:
      "A wheel timeline: entries ride an arc beside a ruler of tick marks while the focused one is detailed beside it. Use it for a company or product milestone section.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: TimelineDialBlock (also uses timeline-kit-theme.ts and timeline-scroll.ts, which install alongside). Items take { id, title, date, eyebrow?, description?, icon? }. Turn it by clicking an entry, the arrow buttons, the mouse wheel (only while there is somewhere to go), arrow keys or a vertical drag. `defaultIndex` and `onIndexChange` read the entry in focus. Zero runtime dependencies.",
  },
  "timeline-ruler": {
    description:
      "A date-ruler timeline: labels slide past a fixed wavy rail and the one at the bulge is detailed beside it, with a headline figure. Use it for monthly metrics or a dated activity log.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: TimelineRulerBlock (also uses timeline-kit-theme.ts and timeline-scroll.ts, which install alongside). Items take { id, date, title, value?, description?, image?, icon?, content? }; `value` is the large figure and `description` its caption. Move with a click, the round button (it wraps), the mouse wheel (only while there is somewhere to go), arrow keys or a vertical drag. Zero runtime dependencies.",
  },
  "radial-orbit": {
    description:
      "Logos on one or two slowly turning rings around a central hub. Use it for an integrations section, a partner ring or the circle in a roadmap; pass your own panel beside it.",
    categories: ["data-display", "marketing"],
    docs: "Default export: RadialOrbit, plus types OrbitNode and OrbitHub. `nodes` take { id, title, logo?, meta?, live? }; `logo` is an image URL or a node, and a missing one shows initials. Props: rings (1 | 2), hub, activeId / defaultActiveId / onActiveChange, relatedIds, mutedIds, autoRotate. Square and fluid: it fills its parent up to 30rem. No animation library; the rings use the Web Animations API.",
  },
  "radial-orbital-timeline": {
    description:
      "A roadmap on an orbit: logo milestones circle a central hub, with a sliding-pill status filter, a detail card and a list that share one selection. Use it for product roadmaps, integration plans and release overviews.",
    categories: ["data-display", "marketing"],
    docs: "Default export: RadialOrbitalTimeline, plus types OrbitMilestone and OrbitStatus. `items` take { id, title, date, description, status: \"shipped\" | \"building\" | \"planned\", progress?, logo?, related? }; `logo` is an image URL or a node, and a missing one shows initials. Props: rings (1 | 2), autoRotate, hub, eyebrow, title, description, defaultActiveId, onActiveChange. No animation library; icons come from ui-animated-icons.",
  },
  "user-graph": {
    description:
      "A user at the centre of an orbit of channels, with an orchestrator and a row of specialist agents beneath, joined by connectors that carry a travelling light. Use it to show an AI assistant, an omnichannel setup or a delegation map.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: UserGraph, plus types OrbitTool, SubApp and SubAgent. Props: color, orbitTools, subAgents, orchestrator, defaultSelectedTool, defaultSelectedAgentId, autoPlay, autoPlayInterval. Below 640px of container width it becomes a vertical timeline. Presentational: the layout is drawn for up to about five agents and a ring of channels, not a graph engine. Icons come from ui-animated-icons.",
  },
  "user-flow-graph": {
    description:
      "A user in the middle with inputs flowing in from the left and outputs flowing out to the right on measured curves, one connector lit at a time. Use it for integration pages, automation overviews and 'what connects to what' diagrams.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: UserFlowGraph, plus types FlowNode and FlowUser. `sources` and `targets` take { id, name, icon, detail? }; `icon` is any React component. Props: color, user, sources, targets, autoPlay, autoPlayInterval. Connectors are measured from the real layout, so any number of nodes works, and the graph stacks vertically below 560px of container width. Icons come from ui-animated-icons.",
  },
  "user-org-graph": {
    description:
      "A reporting tree of people cards joined by soft curves, where selecting someone lights the line up to the top and a chip folds each team away. Use it for org charts, team pages and 'who reports to whom' views.",
    categories: ["data-display", "marketing"],
    docs: "Named exports: UserOrgGraph, plus types OrgPerson and UserOrgGraphProps. `root` is one OrgPerson with its team nested in `children`; each takes { id, name, role, avatarUrl?, status?, badge? }. Props: color, root, defaultSelectedId, defaultCollapsedIds, onItemClick. A missing photo shows initials. A tree wider than its column stacks each team under its manager, joined by curves, instead of scrolling. Icons come from ui-animated-icons.",
  },
  "network-graph": {
    description:
      "A linked node graph with a hub, flowing links and neighbour highlighting on hover, as a still map or as rings that turn and stop on hover. Use it for team maps, integration hubs and relationship views.",
    categories: ["data-display", "marketing"],
    docs: "Named export: NetworkGraph. Takes `nodes` ({ id, label, role?, image?, icon?, fallback?, x?, y?, size? }) and `links` ({ source, target }). `hubId` centres a node; `layout` is web or orbit; `variant` is tray or bare; `flow` and `orbitSpeed` tune the motion.",
  },
  "agent-graph": {
    description:
      "A hierarchical multi-agent orchestration tree showing live status pills, token budgets, tool integrations, and handoff trails.",
    categories: ["data-display"],
    docs: "Named export: AgentGraph. Accepts `data` (an `AgentGraphNode` tree with `id`, `name`, `model?`, `status`, `message`, `tokensUsed`, `tokensMax`, `color`, `tools?`, `handoff?`, `children?`) and `animateIn`. The live animation is data: pass `script` (an AgentScript: `initial`, `steps` of { delay, beam, update }, `approved`) from agent-graph-script.ts, which exports ENGINEERING_SCRIPT and EDITORIAL_SCRIPT; without a script the graph is static and `liveAnimation` does nothing. `variant` is deprecated and only selects one of the two scripts. Fans out horizontally on desktop and collapses into an indented vertical tree on mobile.",
  },
  "footer-architectural-liquid": {
    description:
      "A blueprint drafting-grid footer: a 3D isometric brand cube, technical metrics, an email sign-up with address and directions, and a wordmark that fills like liquid ink on hover. Use it to close a developer tool or AI product site.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterArchitecturalLiquid and its FooterArchitecturalLiquidProps type, plus ArchitecturalLiquidFooterProps. Accepts `color`, `brandName`, `logo`, `copyrightText`, `heroTitle`, `blueprintWordmark` (default \"Avara UI\"), `wordmark`, `architecturalLiquid` (headline, subscribeText, addressLines, directionHref, businessEmail, inquiryEmail, navColumns, socials, legalLinks, copyrightText) and `className`. Adapts across mobile, tablet and desktop.",
  },
  "footer-editorial-card": {
    description:
      "A grid studio footer with Newsletter, Colophon and Privacy Policy tabs, a live clock, a wireframe globe badge and a tilted call-to-action card. Use it to close a studio, agency or portfolio site.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterEditorialCard and its FooterEditorialCardProps type, plus EditorialFooterProps. Accepts `color`, `brandName`, `logo`, `tagline`, `copyrightText`, `socialLinks`, `editorialCta` (headline, buttonText, buttonHref, onButtonClick, city, menuLinks, socialLinks, copyright, rightsText) and `className`. Adapts across mobile, tablet and desktop.",
  },
  "footer-simple-centered": {
    description:
      "A clean, spacious footer: a centred brand logo, a headline, navigation pills, a social row and a legal bar. Use it as the low-key closing section of most sites.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterSimpleCentered and its FooterSimpleCenteredProps type. Accepts `color`, `brandName`, `logo`, `tagline`, `copyrightText`, `sections` (FooterLinkSection[], flattened into the pills), `socialLinks` and `className`. Adapts across mobile, tablet and desktop.",
  },
  "footer-quantum-particle-beam": {
    description:
      "A footer card with a beam of light sweeping along its top edge, the brand and tagline, a social row, four link columns and a legal bar. The beam stops under reduced motion. Use it to close a product or developer site.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterQuantumParticleBeam and its FooterQuantumParticleBeamProps type. Accepts `color`, `brandName`, `logo`, `tagline`, `copyrightText`, `sections` (FooterLinkSection[]), `socialLinks` and `className`. Adapts across mobile, tablet and desktop.",
  },
  "footer-snapshot": {
    description:
      "A modern studio footer with sunken interactive cards, an address and opening hours, and a say-hi sticker that lifts out on hover. Use it to close a small studio or agency site.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterSnapshot and its FooterSnapshotProps type, plus SnapshotFooterContent, SnapshotCardData and SnapshotPhoto. Accepts `color`, `brandName`, `logo`, `copyrightText`, `sections` (FooterLinkSection[]), `socialLinks`, `snapshot` (headingLines, description, taglineLines, cards, address, hours, stickerText, legalLinks) and `className`. Adapts across mobile, tablet and desktop.",
  },
  "footer-modern-stack": {
    description:
      "A studio footer of multi-coloured cards inspired by a scroll stack, with spring hover physics. Each card takes its own bgColor and textColor. Use it to close a playful brand or creative studio site.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterModernStack and its FooterModernStackProps type, plus SnapshotFooterContent and SnapshotCardData. Accepts `color`, `brandName`, `logo`, `copyrightText`, `sections` (FooterLinkSection[]), `socialLinks`, `snapshot` (headingLines, description, taglineLines, cards, address, hours, stickerText, legalLinks) and `className`. Adapts across mobile, tablet and desktop.",
  },
  "footer-wordmark-glow": {
    description:
      "A brand footer with solution columns, direct contact info, a legal row and a giant wordmark that animates in with a staggered spring bounce on scroll. Use it to close a SaaS or product site with a short brand name.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterWordmarkGlow and its FooterWordmarkGlowProps type, plus WordmarkFooterProps and its column, contact and label types. Accepts `color`, `brandName`, `logo`, `tagline`, `copyrightText`, `wordmark` (default \"Avara UI\"), `wordmarkFooter` (columns, contact, social, legal, labels, copyright, bottomLine, tagline, wordmark) and `className`. Adapts across mobile, tablet and desktop.",
  },
  "footer-veloce": {
    description:
      "A light product footer: brand mark and email on the left, link columns and socials on the right, one soft bar with legal links and back to top. Use it to close a SaaS or agency site.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterVeloce (also default) and FooterVeloceProps. Props: brandName, tagline, email, columns (FooterColumn[]: title and links), socials (FooterSocial[]: network, href), legal, copyright, className.",
  },
  "footer-mailora": {
    description:
      "A product footer built around a soft inner panel with the brand, quick links with arrows and tinted social badges, beside four link columns and a back-to-top pill. Use it for software with a deep site map.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterMailora (also default) and FooterMailoraProps. Props: brandName, quickLinks, columns (a link may carry a `badge`), socials, copyright, className.",
  },
  "footer-animora": {
    description:
      "A studio footer: a headline with an email field, four contact facts, link columns with socials, and a wordmark that drifts across the base. Use it for studios, agencies and portfolios.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterAnimora (also default) and FooterAnimoraProps. Props: headline, contacts ({ label, lines[] }[]), columns, socials, marquee (the drifting text), copyright, legal, onSubscribe (called with the email), className. The marquee pauses off screen and stops under reduced motion.",
  },
  "footer-artora": {
    description:
      "An editorial footer: link columns beside a large email with an underline, a mono note, then a card with the wordmark, address, hours and a back-to-top button. Use it for architecture, design and creative studios.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterArtora (also default) and FooterArtoraProps. Props: brandName, invitation, email, columns, note, reading, address, hours, copyright, legal, className.",
  },
  "footer-avara": {
    description:
      "A brand-led footer: a huge wordmark rising letter by letter, two editorial paragraphs, a soft nav bar, an uppercase statement, social circles and a keyword list. Use it for craft, furniture and lifestyle brands.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterAvara (also default) and FooterAvaraProps. Props: wordmark, lead, paragraphs, navLinks, statement (one entry per line), statementLinks, socials, keywords, closing, closingLinks, className.",
  },
  "footer-marvella": {
    description:
      "A fashion footer: address and socials, three shop columns, one call to action card and an oversized name drifting across the base. Use it for clothing, jewellery and boutique stores.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterMarvella (also default) and FooterMarvellaProps. Props: address, email, socials, columns, blurb, ctaLabel, ctaHref, marquee, legal, className.",
  },
  "footer-offgrid": {
    description:
      "An outdoor-brand footer: a community headline with a pill email field, a four-column directory and a giant name that rises letter by letter. Use it for outdoor, apparel and community brands.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterOffgrid (also default) and FooterOffgridProps. Props: headline (one entry per line), columns, wordmark, onSubscribe (called with the email), className.",
  },
  "footer-orbique": {
    description:
      "A footer under an arch: link columns, a start-a-conversation email, three facts in a soft card and the brand name filling the base. Use it for studios, galleries and luxury goods.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterOrbique (also default) and FooterOrbiqueProps. Props: wordmark, invitation, email, columns, hours, address, directEmail, phone, legal, className.",
  },
  "footer-roamio": {
    description:
      "A clean three-column directory footer on a soft surface with a bottom legal row, Your Privacy Choices pill, language/currency selectors, and social links.",
    categories: ["marketing", "navigation", "layout"],
    docs: "Named exports: FooterRoamio (also default) and FooterRoamioProps / FooterRoamioColumn / FooterRoamioLink / FooterRoamioSocialLink / FooterRoamioLanguageOption / FooterRoamioCurrencyOption types. Uses Modal from ModalBlock for language/region and currency pickers. Props: columns, copyright, legalLinks, language, languageOptions, onLanguageChange, currency, currencyOptions, onCurrencyChange, socialLinks, className.",
  },
  "ui-footer-kit": {
    description:
      "The FooterColumn, FooterLink and FooterSocial types, the link list with a sliding hover highlight, the social row, the drifting marquee and the rising wordmark shared by the footer-* items. Installs with them; you rarely add it yourself.",
    categories: ["marketing", "navigation"],
    docs: "Not used on its own. Named exports: FooterLink, FooterColumn, FooterSocial, FooterLinkList, FooterSocials, FooterMarquee, FooterWordmark, useFooterReveal, DEFAULT_FOOTER_SOCIALS and the FOOTER_TRAY, FOOTER_WELL, FOOTER_EASE class tokens.",
  },
  "ui-footer-brand-kit": {
    description:
      "The default brand mark, the brand logo, the legal bar, the default social links and link type, and the pop-in animation shared by the footer-* designs. Installs with them; you rarely add it yourself.",
    categories: ["marketing", "navigation"],
    docs: "Not used on its own. Named exports: DefaultBrandIcon, BrandLogo, FooterLegalBar, FooterLinkSection, DEFAULT_SOCIAL_LINKS, DEFAULT_FOOTER_TAGLINE, CURRENT_YEAR and popIn.",
  },
  "ui-footer-snapshot-kit": {
    description:
      "The cards, hover physics and layout behind the footer-snapshot and footer-modern-stack designs. Installs with them; you rarely add it yourself.",
    categories: ["marketing", "navigation"],
    docs: "Not used on its own. Named exports: SnapshotFooter, SnapshotFooterRoot, FooterSnapshotProps, SnapshotFooterContent, SnapshotCardData, SnapshotPhoto, DEFAULT_SNAPSHOT_CARDS and DEFAULT_MODERN_STACK_CARDS.",
  },
  "booking-card": {
    usageDependencies: ["glass-panel"],
    description:
      "A booking panel for any card: one scrolling line of days and one of times, each with prev/next arrows, a button that reads back the choice, and a confirmation that draws itself in. Use it wherever a page ends in an appointment.",
    categories: ["forms", "dates"],
    docs: "Named export: BookingCard (plus the BookingSlot and Booking types). `BookingCard` is a compound component — put `BookingCard.Days`, `BookingCard.Times` (pass `slots`), `BookingCard.Submit` and `BookingCard.Confirmation` inside it in any layout; it holds the chosen day and slot and calls `onBook`. It draws no surface of its own: make it the padded inside of whatever panel it sits in so the confirmation reaches the edges. The selected day and slot, the submit and 'Add to calendar' buttons, the check mark and the focus rings use the `--primary` token.",
  },
  "liquid-fill-button": {
    description:
      "A button that runs a request: a spinner while it works, then liquid pours into it with a damped bounce and a message appears. Two tones, success and destructive. Use it for save, send and delete.",
    categories: ["actions", "forms"],
    docs: "Named export: LiquidFillButton (plus the LiquidFillButtonProps and LiquidFillStatus types). Pass `action` (return a promise to hold the loading state), `tone` (success | destructive), `loadingText`, `doneText`, `onDone` and `resetAfter`. Colours are theme tokens plus emerald and a darkened --destructive for the liquid. The liquid and the drawn check come from the ui/liquid-fill item, which installs alongside it.",
  },
  "bento-showcase": {
    description:
      "A six-card marketing bento on black: a hero with a live chat, a case-studies laptop, a headline, figures that scroll up, the plans on a phone, and a team strip that scrolls left. Use it as the showcase section of an agency or services landing page.",
    categories: ["marketing", "layout"],
    docs: "Named export: BentoShowcase, with parts Card, Hero, CaseStudies, Headline, Stats, Phone and Team. Composed from the marquee, chat-bubble, star-rating, mobile-mockup and button items, which install alongside it. Headlines are children — wrap the display phrase in <em> for the serif italic; `Card` takes a `tone` and grid placement via className.",
  },
  "book-appointment": {
    description:
      "A practitioner's page that ends in an appointment: a profile card beside a short intake wizard (visit, who it is for, what brings them in) that finishes in a day and time booker. Use it for clinics, salons, consultations.",
    categories: ["forms", "marketing"],
    docs: "Named export: BookAppointment. Composed from the profile-card, wizard and booking-card items, which install alongside it. Pass `practitioner`, `slotGroups` and `onBook` (it receives the day, time and every answer); `services` adds the first step's choices. One look; no variant prop.",
  },
  "data-flow": {
    usageDependencies: ["button", "star-rating", "icons", "ui-animated-icons"],
    description:
      "A sources → core → outputs section: platform cards on the left feed one node in the middle, which fans out to result cards on the right, with curved connectors that draw in on first view and then carry a soft travelling glow. Use it to explain a pipeline, an integration, or where an AI product's data comes from.",
    categories: ["marketing", "data-display"],
    docs: "Named export: DataFlow, with parts Source, Core, Output, Pill, Tag and Row. Composed from the flowchart and apple-select items, which install alongside it (`intro` + `highlights` render through AppleSelect); the docs example also uses star-rating and button inside its output cards. Chips and rows share one sliding hover pill. Connectors are measured from the cards at runtime (ResizeObserver), hidden below lg; `reveal` is in-view or immediate; `accent` pins the glow colour, otherwise it follows --primary.",
  },
  "platform-grid": {
    usageDependencies: ["icons"],
    description:
      "Everything a product offers as one hairline grid: small icon-and-name tiles and a few 2×2 features that show a piece of the product on a tilting card. Reveals as a wave from the centre, then a spotlight follows the pointer. Use it as the 'full platform' section of a product site.",
    categories: ["marketing", "navigation"],
    docs: "Named export: PlatformGrid, with parts Tile, Feature, Mock and Pill. Composed from the tilted-card item, which installs alongside it. Cells pack densely (grid-auto-flow: dense) so features stay square at 8, 6, 4, 3 or 2 columns; `reveal` is in-view or immediate; `fadeEdges` masks the outer columns; `accent` pins the hover/spotlight colour, otherwise it follows --primary. Tiles with `href` are links (`linkComponent` for a router Link).",
  },
  "platform-grid-segments": {
    description:
      "A bento of four cards on one soft tray: a live account figure with a device split and a dot map of active countries, a shared-workspace card with stacked faces, and a rollout form with removable segment tags and a reach meter you can click. Use it to show how a product targets and rolls out to audiences.",
    categories: ["marketing", "layout"],
    docs: "Named export: PlatformGridSegments. A sibling of platform-grid: same idea (what the platform does), a different layout. The figure counts up on first view, the dot map is the library's data-maps item and loads after mount, tags can be added and removed, and the reach meter loops until you click a step. Text is written inline in the component; edit it there. Light and dark follow the nearest `.dark`; cards enter with a short stagger and reduced motion shows the end state.",
  },
  "platform-grid-compose": {
    description:
      "Two rounded cards side by side: an AI writing assistant with a suggested headline, an approval row and an insert action, and a live-preview card with a view counter, a stack of members and a comment thread floating over it. Use it to show an assistant plus review workflow.",
    categories: ["marketing", "layout"],
    docs: "Named export: PlatformGridCompose. A sibling of platform-grid. The suggest button cycles three headlines, the view counter ticks up with flipping digits, and the icons draw themselves on a loop. Text is written inline in the component. Light and dark follow the nearest `.dark`; reduced motion shows the end state.",
  },
  "platform-grid-growth": {
    description:
      "A three-column bento: an illustrated intro card with a call to action, a tall centre card with a portrait, a floating bar chart and rating chips, and a stack of a happy-teams counter with a like button and a shared-workspace row. Use it to open a product page with proof points.",
    categories: ["marketing", "layout"],
    docs: "Named export: PlatformGridGrowth. A sibling of platform-grid. The counter flips its digits when you press the heart and every few seconds, the chart bars highlight on hover and the intro illustration floats. Composed from the avatar-stack item, which installs alongside it. Text is written inline in the component. Light and dark follow the nearest `.dark`; reduced motion shows the end state.",
  },
  "platform-grid-plans": {
    description:
      "An asymmetric four-card bento in two columns: flexible workspaces as a list of rows, targeted reach as five icon tiles, live analytics with a collage of mini cards, and team delivery with a cycling option picker and a form popover. Use it as the 'what you get' section of a product site.",
    categories: ["marketing", "layout"],
    docs: "Named export: PlatformGridPlans. A sibling of platform-grid. The option picker steps through its choices on a timer, chart bars highlight on hover and the icons replay on a loop. Text is written inline in the component. Light and dark follow the nearest `.dark`; cards fade in as they scroll into view and reduced motion shows the end state.",
  },
  "support-hero": {
    description:
      "A product hero on a soft grey ground: a headline that rises in word by word, one line and one call to action, then a bento of frosted cards — integrations, two figures that count up, two portraits and a team card with faces scattered over it. Use it as the opening section of a SaaS or AI product site.",
    categories: ["marketing", "layout"],
    docs: "Named export: SupportHero, with parts Card, Integrations, Stat, Photo and Team. Composed from the glass-panel, animated-typography and button items, which install alongside it. Cards land in one staggered pass after the headline (`reveal` in-view or immediate); Stats count up when on screen; hover lifts cards, zooms portraits and drifts the faces. `cta` takes a label plus `onClick` or `href`.",
  },
  "saas-hero": {
    description:
      "A SaaS product hero: a dismissible announcement bar, a laurel badge, a headline that blurs in word by word with a gradient last line, two pill calls to action and a stage where provider tiles feed a checklist card through dotted connectors with travelling dots. Use it as the opening section of a SaaS starter or platform site.",
    categories: ["marketing", "layout"],
    docs: "Named exports: SaasHero (also default), with the part SaasHero.Card, and the types SaasHeroProps, SaasHeroTile, SaasHeroAction and SaasHeroCardProps. Pass `announcement`, `badge` ({ title, byline, href }), `headline` (string[], one per line; the last takes the gradient), `description`, `primaryCta` and `secondaryCta` ({ label, href or onClick }) and `tiles` ({ left, right }, up to three { name, logo } per side). Children fill the stage: `SaasHero.Card` is the checklist card (`badge`, `title`, `description`, `author`, `count`, `countLabel`, `prompt`, `avatars`), or place any card. From lg the tiles join the card by dotted connectors; below it they become a row under the card. Composed from the glass-panel, avatar-stack, animated-number, ui-hero-reveal and ui-saas-cta-button items, which install alongside it. Colours follow the theme's primary. Dots and the count-up stop under reduced motion. `linkComponent` takes your router's Link.",
  },
  "blog-details": {
    description:
      "The page of one article: a breadcrumb, category pills, a title and an author line that settle in, a wide cover, a body that styles plain HTML, a back link, and a sticky sidebar with an author card and related articles. A thin bar fills as the page is read. Use it as the /blog/[slug] page of a product or marketing site.",
    categories: ["marketing", "layout"],
    docs: "Named export: BlogDetails (also default), with the parts Header, Layout, Article, Cover, Content, BackLink, Sidebar, AuthorCard and Related, and the types BlogDetailsProps, BlogDetailsHeaderProps, BlogDetailsAuthor, BlogDetailsCategory and BlogDetailsRelated. BlogDetails is the page frame; place `Header` then `Layout`. Header takes `title`, `breadcrumb` ({ label, href? }[]), `categories` ({ name, href? }[]), `author` ({ name, avatar?, href? }), `date`, `dateTime` and `progress` (the reading bar, default on). Layout holds an `Article` (with `Cover`, `Content` and `BackLink`) and an optional `Sidebar` (with `AuthorCard` and `Related`); an Article with no Sidebar is centred at reading width. Content styles plain HTML (p, h2, h3, ul, ol, blockquote, img, pre, a), so a CMS body or MDX renders without a typography plugin. Composed from the breadcrumb, glass-panel, avatar and ui-hero-reveal items, which install alongside it. Plain CSS; reduced motion shows the end state. `linkComponent` takes your router's Link on Header, BackLink, AuthorCard and Related.",
  },
  "circular-text": {
    description:
      "Words set on a circle, turning slowly, on a soft disc, gray well, solid or frosted glass, with room in the middle for a mark, a play button or a link. Use it for video badges, stamps and 'see the work' links.",
    categories: ["typography"],
    docs: "Named export: CircularText. `variant` plain | disc | soft | solid | aura sets what the ring sits on; `innerText` adds a second ring turning the other way. `text` repeats to fill the ring (or `repeat` times), `size` in px, `speed` seconds per turn (0 holds still), `direction`, `fontSize`/`tracking` in units of a 100-wide circle, `color` (follows the variant; currentColor follows the parent), `innerRing`, `hover=\"fill\"` floods the badge from the centre on hover/focus (ring text blur-crossfades to the contrasting ink; give the centre its own bg-primary chip and use `group-hover/ct:` classes), `reveal`/`delay` for the blur-in entrance. Children sit in the middle. Holds still under prefers-reduced-motion.",
  },
  "avatar-stack": {
    description:
      "A row of overlapping faces built from an avatars array: zoom or spread on hover, a name tooltip, a +N disc for the rest and a trailing action. Use it as the social-proof cue under a headline or beside a count.",
    categories: ["data-display"],
    docs: "Named export: AvatarStack (default). `avatars` are { src, alt?, name?, designation? }; `variant` default | zoom | spread; `type` default | tooltip | tooltip-arrow; `size` sm | md | lg | xl; `max` faces before the +N disc; `ringClassName` is the gap colour; `action` renders last at face size; `spreadOnHover` fans the faces apart under the pointer; `liftOnHover` raises the hovered face above its neighbours; `showTooltip` controls hover tooltips. `variant=\"shift\"` still works and installs avatar-group too; use avatar-group directly for that style.",
  },
  "avatar-group": {
    description:
      "A composable group of overlapping faces that lift on a spring when hovered, with one tooltip that glides between them. Use it for active viewers and team rows where you place each face yourself.",
    categories: ["data-display"],
    docs: "Named exports: AvatarGroup and AvatarGroupTooltipArrow; Avatar and AvatarGroupTooltip come from the avatar-stack-kit item. Place <Avatar> children inside <AvatarGroup>, each with an <img> and an optional <AvatarGroupTooltip designation>. `translate` is the lift (default -30%), `invertOverlap` keeps earlier faces on top, `showTooltip` turns the tooltip off, `transition` tunes the spring.",
  },
  "ui-avatar-stack-kit": {
    description:
      "The round Avatar and AvatarGroupTooltip parts shared by the avatar-stack and avatar-group items. Installs with them; you rarely add it yourself.",
    categories: ["data-display"],
    docs: "Named exports: Avatar, AvatarGroupTooltip, SIZES, ENTRANCE_CSS and the AvatarStackSize and AvatarProps types.",
  },
  "fashion-hero": {
    description:
      "A fashion hero: a bold headline between a turning video badge and a stack of faces, five staggered columns of looks on flat colour that tilt under the pointer, a call to action on the middle look, and a footer with a quote and the next story. Use it for a clothing store, a lookbook or an editorial landing page.",
    categories: ["marketing", "layout"],
    docs: "Named export: FashionHero (plus FashionHero.Look). Composed from the circular-text, avatar-stack, animated-typography, tilted-card and dialog items, which install alongside it. Pass `heading`, up to seven `looks` ({ src, alt, tone, blend?, position? }), `video` ({ badge, url }), `avatars` + `avatarsHref`, `cta`, `quote`, `teaser` and `linkComponent`; `accent` sets --primary, `reveal` is in-view or immediate.",
  },
  "component-wall": {
    description:
      "A landing hero for a component library: a headline that blurs in word by word and keeps one word turning, a lead, an install command that names whichever card a camera has just landed on, two actions, a line of trust and the tools it is built with in batches, centred between two walls of screenshots that never end, one camera resting high and the other low.",
    categories: ["marketing", "layout"],
    usageDependencies: ["tech-stack", "icons"],
    docs: "Named export: ComponentWall (plus the ComponentWallProps and ComponentWallItem types). Composed from the ui-component-wall-kit engine and the image-wall, animated-typography, copy-button, avatar-stack and star-rating items, which install alongside it, and takes a tech-stack in its `stack` slot. Pass `badge` ({ label, href? }), `heading` (a string, revealed word by word; write `{word}` where `headingWords` take turns every `wordInterval` ms, and name one word in `accent` for the primary colour), `description` (a string or inline JSX — it renders inside a <p>), `install` ({ command } — write `{item}` where the focused card's `slug` goes, e.g. `npx shadcn@latest add " + REGISTRY_NAMESPACE + "/{item}`), `primaryAction`/`secondaryAction` ({ label, href, icon? }), `trust` ({ text, avatars?, rating? }), `items` ({ title, image, slug? }[] — every screenshot sits in the same 493:332 frame; slug defaults to the title in kebab-case) and `stack` (a node — a <TechStack> of <TechStackGroup>s of <TechStackTool name icon />: the tools over the lower wall on desktop and under the band on phones; in the centred layout it closes the copy column, where the compact variant fits). `columns`, `interval` (ms the camera rests; 0 holds still), `order` (serial | shuffle), `zoom`, `intro` (ms the camera drifts with nothing in focus while the copy arrives; default 1800) and `onFocus` pass straight to the wall; the design is centred between two walls of screenshots, one camera resting high and the other low, taking turns; the second wall deals the same items from halfway through; the tools sit under the copy; zoom defaults to 0.9; below lg a single band of every card sits between the copy and the tools. Also takes `showMobileWall`, `persistentBackground` and `singleBackground`. `linkComponent` takes next/link. The headline uses your theme's font-serif, the command font-mono; colours are theme tokens.",
  },
  "component-wall-persistent-background": {
    description:
      "Component wall hero, persistent background design: the centred copy with both walls of screenshots kept behind it on every screen size, still and draggable, with the install line that names the card in focus.",
    categories: ["marketing", "layout"],
    usageDependencies: ["tech-stack", "icons"],
    docs: "Named export: ComponentWallPersistentBackground (plus the ComponentWallPersistentBackgroundProps and ComponentWallItem types). Composed from the ui-component-wall-kit engine and the image-wall, animated-typography, copy-button, avatar-stack and star-rating items, which install alongside it, and takes a tech-stack in its `stack` slot. Pass `badge` ({ label, href? }), `heading` (a string, revealed word by word; write `{word}` where `headingWords` take turns every `wordInterval` ms, and name one word in `accent` for the primary colour), `description` (a string or inline JSX — it renders inside a <p>), `install` ({ command } — write `{item}` where the focused card's `slug` goes, e.g. `npx shadcn@latest add " + REGISTRY_NAMESPACE + "/{item}`), `primaryAction`/`secondaryAction` ({ label, href, icon? }), `trust` ({ text, avatars?, rating? }), `items` ({ title, image, slug? }[] — every screenshot sits in the same 493:332 frame; slug defaults to the title in kebab-case) and `stack` (a node — a <TechStack> of <TechStackGroup>s of <TechStackTool name icon />: the tools over the lower wall on desktop and under the band on phones; in the centred layout it closes the copy column, where the compact variant fits). `columns`, `interval` (ms the camera rests; 0 holds still), `order` (serial | shuffle), `zoom`, `intro` (ms the camera drifts with nothing in focus while the copy arrives; default 1800) and `onFocus` pass straight to the wall; the design is centred, with both walls kept in the background layer behind the copy on every screen size instead of dropping below the buttons; `persistentBackground` is already set, so do not pass it. `linkComponent` takes next/link. The headline uses your theme's font-serif, the command font-mono; colours are theme tokens.",
  },
  "component-wall-clean-mobile": {
    description:
      "Component wall hero, clean mobile design: the centred copy between two walls of screenshots on desktop, with the walls hidden below lg so phones stay clean.",
    categories: ["marketing", "layout"],
    usageDependencies: ["tech-stack", "icons"],
    docs: "Named export: ComponentWallCleanMobile (plus the ComponentWallCleanMobileProps and ComponentWallItem types). Composed from the ui-component-wall-kit engine and the image-wall, animated-typography, copy-button, avatar-stack and star-rating items, which install alongside it, and takes a tech-stack in its `stack` slot. Pass `badge` ({ label, href? }), `heading` (a string, revealed word by word; write `{word}` where `headingWords` take turns every `wordInterval` ms, and name one word in `accent` for the primary colour), `description` (a string or inline JSX — it renders inside a <p>), `install` ({ command } — write `{item}` where the focused card's `slug` goes, e.g. `npx shadcn@latest add " + REGISTRY_NAMESPACE + "/{item}`), `primaryAction`/`secondaryAction` ({ label, href, icon? }), `trust` ({ text, avatars?, rating? }), `items` ({ title, image, slug? }[] — every screenshot sits in the same 493:332 frame; slug defaults to the title in kebab-case) and `stack` (a node — a <TechStack> of <TechStackGroup>s of <TechStackTool name icon />: the tools over the lower wall on desktop and under the band on phones; in the centred layout it closes the copy column, where the compact variant fits). `columns`, `interval` (ms the camera rests; 0 holds still), `order` (serial | shuffle), `zoom`, `intro` (ms the camera drifts with nothing in focus while the copy arrives; default 1800) and `onFocus` pass straight to the wall; the design is centred between two walls, with the walls hidden below lg so phones show only the copy and tools; `showMobileWall` is already false, so do not pass it. `linkComponent` takes next/link. The headline uses your theme's font-serif, the command font-mono; colours are theme tokens.",
  },
  "component-wall-single-background": {
    description:
      "Component wall hero, single background design: the centred copy over one continuous full-width wall of screenshots, hidden below lg so phones stay clean.",
    categories: ["marketing", "layout"],
    usageDependencies: ["tech-stack", "icons"],
    docs: "Named export: ComponentWallSingleBackground (plus the ComponentWallSingleBackgroundProps and ComponentWallItem types). Composed from the ui-component-wall-kit engine and the image-wall, animated-typography, copy-button, avatar-stack and star-rating items, which install alongside it, and takes a tech-stack in its `stack` slot. Pass `badge` ({ label, href? }), `heading` (a string, revealed word by word; write `{word}` where `headingWords` take turns every `wordInterval` ms, and name one word in `accent` for the primary colour), `description` (a string or inline JSX — it renders inside a <p>), `install` ({ command } — write `{item}` where the focused card's `slug` goes, e.g. `npx shadcn@latest add " + REGISTRY_NAMESPACE + "/{item}`), `primaryAction`/`secondaryAction` ({ label, href, icon? }), `trust` ({ text, avatars?, rating? }), `items` ({ title, image, slug? }[] — every screenshot sits in the same 493:332 frame; slug defaults to the title in kebab-case) and `stack` (a node — a <TechStack> of <TechStackGroup>s of <TechStackTool name icon />: the tools over the lower wall on desktop and under the band on phones; in the centred layout it closes the copy column, where the compact variant fits). `columns`, `interval` (ms the camera rests; 0 holds still), `order` (serial | shuffle), `zoom`, `intro` (ms the camera drifts with nothing in focus while the copy arrives; default 1800) and `onFocus` pass straight to the wall; the design is centred over one continuous full-width background wall, hidden below lg; `singleBackground` and `showMobileWall={false}` are already set, so do not pass them. `linkComponent` takes next/link. The headline uses your theme's font-serif, the command font-mono; colours are theme tokens.",
  },
  "component-wall-split": {
    description:
      "Component wall hero, split design: the copy on the left and one wall of screenshots filling the right, a camera gliding card to card with the install line following it.",
    categories: ["marketing", "layout"],
    usageDependencies: ["tech-stack", "icons"],
    docs: "Named export: ComponentWallSplit (plus the ComponentWallSplitProps and ComponentWallItem types). Composed from the ui-component-wall-kit engine and the image-wall, animated-typography, copy-button, avatar-stack and star-rating items, which install alongside it, and takes a tech-stack in its `stack` slot. Pass `badge` ({ label, href? }), `heading` (a string, revealed word by word; write `{word}` where `headingWords` take turns every `wordInterval` ms, and name one word in `accent` for the primary colour), `description` (a string or inline JSX — it renders inside a <p>), `install` ({ command } — write `{item}` where the focused card's `slug` goes, e.g. `npx shadcn@latest add " + REGISTRY_NAMESPACE + "/{item}`), `primaryAction`/`secondaryAction` ({ label, href, icon? }), `trust` ({ text, avatars?, rating? }), `items` ({ title, image, slug? }[] — every screenshot sits in the same 493:332 frame; slug defaults to the title in kebab-case) and `stack` (a node — a <TechStack> of <TechStackGroup>s of <TechStackTool name icon />: the tools over the lower wall on desktop and under the band on phones; in the centred layout it closes the copy column, where the compact variant fits). `columns`, `interval` (ms the camera rests; 0 holds still), `order` (serial | shuffle), `zoom`, `intro` (ms the camera drifts with nothing in focus while the copy arrives; default 1800) and `onFocus` pass straight to the wall; the design is the copy on the left and one wall filling the right, fading in under the copy; below lg the wall becomes a band under the copy and the tools follow it. Also takes `showMobileWall`. `linkComponent` takes next/link. The headline uses your theme's font-serif, the command font-mono; colours are theme tokens.",
  },
  "ui-component-wall-kit": {
    description:
      "The shared engine of the component wall heroes: the headline that blurs in word by word, the install line that follows the focused card, the actions, the trust line and the screenshot walls. Installs with a component wall design; you rarely add it yourself.",
    categories: ["marketing", "layout"],
    docs: "Not used on its own: the component-wall* items import it. Exports ComponentWallBase and the ComponentWallProps and ComponentWallItem types.",
  },
  "portfolio-showcase": {
    description:
      "An infinite continuous 2D draggable masonry canvas with momentum physics, smooth camera glide, and interactive project modal for creative portfolios.",
    categories: ["media", "marketing"],
    docs: "Named export: PortfolioShowcase (plus PortfolioItem type). Renders an edge-to-edge infinite masonry canvas with 4-directional kinetic drag, auto-glide camera, and full-details modal.",
  },
  "collage-hero": {
    description:
      "A playful hero: a badge whose name turns around a mark, a serif headline with two coloured words, hashtag pills, a five-column photo collage and a footer with a quote, a scroll pill and a watch-video trigger. Use it for a kindergarten, studio, school or any warm, busy place.",
    categories: ["marketing", "layout"],
    docs: "Named export: CollageHero (plus CollageHero.Badge and CollageHero.Photo). Composed from the button, circular-text and dialog items, which install alongside it. Pass `brand`, `heading` (with <em> for the coloured words), `tags`, `caption`, seven `photos`, `quote`, `scrollLabel`/`scrollTo` and `video` ({ text, url }). `accent` sets --primary for the section, `highlight` the second colour; `reveal` is in-view or immediate.",
  },
  "flavour-carousel": {
    description:
      "A product hero for anything that comes in flavours: the product stands in a mountain of powder against a moss backdrop and its flavours flank it on four tilted cream tiles. It rises from behind the powder spinning and settles; then every five seconds, or on a click, the chosen tile slides into the cup and the cup cross-fades to that flavour without moving; a glow takes the flavour's colour, a price pill and add-to-cart hang under the cup. One component for both themes: in dark mode the tiles go translucent black.",
    categories: ["marketing", "commerce", "media"],
    docs: "Named export: FlavourCarousel. Composed from the button item, which installs alongside it. Pass `flavours` ({ name, price?, tint?, product, tile }[] — every product image must share the same crop), `heading`, `interval` in ms (0 turns autoplay off), `initial`, `reveal` (in-view, immediate or none), `onChange` and `onAdd` (omit it to hide the cart button) with `addLabel`. `backgroundImage` is the backdrop and `foregroundImage` the transparent powder cutout laid in front of the cup (`foregroundHeight` of the stage tall); without them the scene is drawn from `background`, `mound` ([light, dark]) and `paper`.",
  },
  "veloce-hero": {
    description:
      "A SaaS and marketing hero: a loud upper-case headline with three icon chips, two actions and a three-column bento of a guide card, a portrait with floating figures and two proof cards. Use it for a growth, analytics or agency product.",
    categories: ["marketing", "layout"],
    docs: "Named export: VeloceHero. Pass `headingStart`, `headingEnd`, `headingLine`, `description`, `primaryAction`, `secondaryAction`, `guide` ({ title, text, action, image }), `portrait` ({ src, alt }, a cut-out), `floating` ({ pill, reachLabel, reachValue, campaigns, visits }), `proof` ({ title, text }[]) and `avatars`. Composed from the ui-hero-reveal and animated-icons items, which install alongside it. Plain CSS keyframes, no animation library; reduced motion shows the end state. `linkComponent` takes your router's Link.",
  },
  "orbique-hero": {
    description:
      "A studio hero on a near-black ground: an atmospheric photograph fading into the page, a proof row with faces, a large headline with a softer second line and two preview cards. Use it for a design or branding studio.",
    categories: ["marketing", "layout"],
    docs: "Named export: OrbiqueHero. Pass `backdrop`, `heading`, `headingAccent`, `description`, `proof` ({ label, location }), `avatars` ({ src, name }[]), `cards` (two { src, alt }) and `cta`. The call to action takes the theme's primary. Composed from the ui-hero-reveal and animated-icons items, which install alongside it. Plain CSS keyframes, no animation library; reduced motion shows the end state. `linkComponent` takes your router's Link.",
  },
  "animora-hero": {
    description:
      "A creative studio hero in a rounded frame: a full-bleed looping video, a display headline, a line with a connected pill action, a frosted offer badge and a quiet foot with a scroll cue and social links. Use it for a studio or portfolio.",
    categories: ["marketing", "layout"],
    docs: "Named export: AnimoraHero. Pass `video` (a short muted loop), `poster`, `heading` (a newline breaks the line), `description`, `cta`, `offer` ({ title, text, label, href }), `scrollLabel`, `copyright` and `socials` ({ label, href, icon }[]). Under reduced motion the video is replaced by `poster` when one is given. Composed from the ui-hero-reveal and animated-icons items, which install alongside it. Plain CSS keyframes, no animation library; reduced motion shows the end state. `linkComponent` takes your router's Link.",
  },
  "artora-hero": {
    description:
      "A monochrome agency hero on a Swiss grid: a studio card beside a huge tight-tracked headline, a hairline, an editorial statement and a three-card strip with crosshair corners whose last tile is the call to action.",
    categories: ["marketing", "layout"],
    docs: "Named export: ArtoraHero. Pass `badge`, `heading` (string[], one per line), `year`, `studio` ({ src, alt, caption, meta }), `proof` ({ label, avatars }), `statement`, `tiles` (two { src, alt, label }) and `cta`. Images are greyscale and take colour on hover. Composed from the ui-hero-reveal and animated-icons items, which install alongside it. Plain CSS keyframes, no animation library; reduced motion shows the end state. `linkComponent` takes your router's Link.",
  },
  "wordmark-hero": {
    description:
      "An interiors and lifestyle hero on a warm dark ground: a giant wordmark across the foot, a portrait card that overlaps it and lifts on hover, a headline and a stack of links, and a foot with a caption, an accent tile and a pill action.",
    categories: ["marketing", "layout"],
    docs: "Named export: WordmarkHero. Pass `wordmark` (short; it is sized to the width), `heading`, `words` ({ label, href }[]), `pills`, `portrait`, `caption` ({ avatar, name, text }), `accent` ({ src, alt }) and `cta`. Composed from the ui-hero-reveal and animated-icons items, which install alongside it. Plain CSS keyframes, no animation library; reduced motion shows the end state. `linkComponent` takes your router's Link.",
  },
  "marvella-hero": {
    description:
      "An editorial fashion hero: oversized type behind a bottom-anchored model, a dashed grid, a scroll tag, a chamfered call-to-action card and metadata in both lower corners. With several models they dissolve into one another in a CSS loop.",
    categories: ["marketing", "layout"],
    docs: "Named export: MarvellaHero. Pass `word`, `models` ({ src, alt }[], cut-outs on transparent; more than one cross-fades), `interval` in seconds, `description`, `category`, `stat`, `avatars`, `cta`, `scrollLabel` and `year`. Composed from the ui-hero-reveal and animated-icons items, which install alongside it. Plain CSS keyframes, no animation library; reduced motion shows the end state. `linkComponent` takes your router's Link.",
  },
  "ui-hero-reveal": {
    description:
      "The blur-and-rise entrance the template heroes share: a Reveal wrapper that staggers its children in 70 ms steps on the Soft settle curve. Installs with them; you rarely add it yourself.",
    categories: ["marketing", "layout"],
    docs: "Not used on its own: the veloce, orbique, animora, artora, wordmark and marvella heroes import it. Exports Reveal ({ as, step, from: up | left | right | pop | fade }), HeroRevealStyles and HERO_REVEAL_CSS. Reduced motion shows the finished state.",
  },
  "honeycomb-hero": {
    description:
      "A travel hero on a dark ground that shifts colour: a light line over a huge white word whose letters turn the theme's primary where they cross the photographs, and a honeycomb of hexagonal photographs with a primary hexagonal call to action set among them. The large hexagon is the slide on screen; its photograph fills the background, tinted with that photograph's own tone, so the whole section changes colour as, every four seconds or on the arrows at the foot, every hexagon moves one step along the ring, endlessly.",
    categories: ["marketing", "layout"],
    docs: "Named export: HoneycombHero. Pass `title` and `titleAccent` (its letters that cross the photographs take `titleOverlapColor`, the primary by default), `subtitle`, `primaryActionLabel` (a \\n breaks the line; a compass sits above it in the hexagon) and `primaryActionHref`, `images` ({ src, alt, tone? }[] in queue order — nine cells are visible; tone is the deep colour behind everything while that photograph is featured), `socialLinks`, `interval` in ms (0 turns autoplay off) and `onChange`. The overlapping letters, rule, arrows and call to action follow the theme's primary (the hexagon's compass and label primary-foreground); `accent` sets --primary for the section, `background` is the tone for photographs without one (a deep shade of the primary by default); `linkComponent` takes next/link.",
  },
  gallery: {
    title: "Gallery",
    description:
      "Deprecated wrapper: the five interactive galleries behind one `variant` prop. Installs all five; use orbit-gallery, circular-reel, pill-carousel, arc-carousel or video-sphere-gallery to take just one.",
    categories: ["media", "scroll", "layout"],
    docs: "Deprecated wrapper. Named exports: Gallery (default; `variant` orbit | circular-reel | pill-carousel | arc-carousel | video-sphere, plus the old aliases), OrbitGallery (alias of Gallery), and every export of the five items (CircularReel, ThreeDPillCarousel, ArcCarouselGallery, VideoSphereGallery, the item types and DEFAULT_* data). Prefer the one-item-per-gallery installs.",
  },
  "orbit-gallery": {
    title: "Orbit Gallery",
    description:
      "Photo cards revolving on a 3D circular ring, upright and paused on hover. Use it for a travel, nature or portfolio hero moment.",
    categories: ["media", "scroll", "layout"],
    docs: "Named exports: OrbitGallery (default) and OrbitGalleryProps, DEFAULT_HIGHLIGHTS. `images` are the cards on the ring in orbit order (any count, evenly spaced); `duration` is the seconds for one revolution (36); `color` is a preset name or any CSS colour. Extra props go to the <section>. Installs ui-gallery-kit.",
  },
  "circular-reel": {
    title: "Circular Reel",
    description:
      "A scroll-driven circular dial of segmented items that idles in a slow rotation and spins with the wheel or touch. Use it for named projects or services with a category and description.",
    categories: ["media", "scroll", "layout"],
    docs: "Named exports: CircularReelSection (the dial in its section wrapper, what the docs example renders), CircularReel (the bare dial), the CircularReelItem and CircularReelProps types and DEFAULT_CIRCULAR_REEL_ITEMS. `items` are { id, name, category, description, image, href }; `idleRotationSpeed` (degrees per second), `scrollSensitivity`, `ringThickness` (10 to 60), `grayscale` and `autoPlay` tune it; `color` is the accent. Installs ui-gallery-kit.",
  },
  "pill-carousel": {
    title: "Pill Carousel",
    description:
      "Layered pill-shaped cards in 3D that slide on their own; a click focuses one, ringed in your accent colour. Use it for a compact image carousel with a tooltip and link per card.",
    categories: ["media", "scroll", "layout"],
    docs: "Named exports: PillCarouselSection (the carousel in its section wrapper, what the docs example renders), ThreeDPillCarousel (the bare carousel), the PillCarouselItem and PillCarouselProps types and DEFAULT_PILL_CAROUSEL_ITEMS. `items` are { id, image, tooltipText, link }; `autoSlide` (false changes cards only on click), `autoPlayInterval`, `cardBorderRadius`, `activeBorderWidth`, `activeBorderColor`, `transitionDuration`, `hoverScale`, `hoverBrightness` and the tooltip colours tune it; `color` is the accent. Installs ui-gallery-kit.",
  },
  "arc-carousel": {
    title: "Arc Carousel",
    description:
      "Cards on a curved 3D arc that drifts on its own and spins with momentum when dragged. Use it for a product, collection or project row with a title and subtitle per card.",
    categories: ["media", "scroll", "layout"],
    docs: "Named exports: ArcCarouselSection (the arc in its section wrapper, what the docs example renders), ArcCarouselGallery (the bare arc), the ArcCarouselItem and ArcCarouselProps types and DEFAULT_ARC_CAROUSEL_ITEMS. `items` are { id, image, title, subtitle, link }; `curve` runs from -300 (concave) to 300 (convex), `cardSize`, `cardHeight`, `gap`, `perspective`, `autoScrollSpeed`, `autoSlide`, `dragSpeed`, `inertia` and `borderRadius` tune it; `color` is the accent. Installs ui-gallery-kit.",
  },
  "video-sphere-gallery": {
    title: "Video Sphere Gallery",
    description:
      "Images and video clips spread over a drifting 3D sphere; far cards blur and a click opens a popup preview. Use it for a showcase that mixes photos and clips.",
    categories: ["media", "scroll", "layout"],
    docs: "Named exports: VideoSphereSection (the sphere in its section wrapper, what the docs example renders), VideoSphereGallery (the bare sphere), the VideoSphereItem and VideoSphereGalleryProps types and DEFAULT_VIDEO_SPHERE_ITEMS. `items` are { id, type (\"image\" | \"video\"), src, poster, title, description, link }; `radius`, `itemCount`, `autoRotateSpeed`, `itemWidth`, `itemHeight`, `blurStrength`, `unmuteOnHover`, `maxConcurrentVideos`, `enablePopup`, `popupWidth`, `popupHeight` and `onCardClick` tune it; `color` is the accent. Installs ui-gallery-kit.",
  },
  "ui-gallery-kit": {
    description:
      "The accent-colour helpers and the OrbitHighlight type shared by the five gallery items. Installs with them; you rarely add it yourself.",
    categories: ["media"],
    docs: "Named exports: galleryAccentStyle, reelAccentStyle, OrbitHighlight. Uses parseColor, relLuminance and ensureContrast from lib/accent.",
  },
  "bento-cascade-hero": {
    title: "Bento Cascade Hero",
    description:
      "An infinite vertical bento marquee hero section that loops seamlessly on the browser compositor. Staggered multi-column cards, rich media tiles, soft edge fade masks, and responsive motion with zero visible reset jumps.",
    categories: ["marketing", "layout", "scroll"],
    docs: "Named export: BentoCascadeHero (also available as variant='bento-cascade' in HeroBlock). Pass `title`, `titleAccent`, `subtitle`, `badgeText`, `primaryActionLabel`, `secondaryActionLabel`, `cards`, `images`, `speed`, and `pauseOnHover`.",
  },
  "hero-bento-cascade": {
    title: "Bento Cascade Hero",
    description:
      "An infinite vertical bento marquee hero section that loops seamlessly on the browser compositor. Staggered multi-column cards, rich media tiles, soft edge fade masks, and responsive motion with zero visible reset jumps.",
    categories: ["marketing", "layout", "scroll"],
    docs: "Named export: BentoCascadeHero (also available as variant='bento-cascade' in HeroBlock). Pass `title`, `titleAccent`, `subtitle`, `badgeText`, `primaryActionLabel`, `secondaryActionLabel`, `cards`, `images`, `speed`, and `pauseOnHover`.",
  },
  "hero-carousel": {
    description:
      "A full-bleed photo hero with a queue of cards: the front card is the slide on screen, the ones behind it are what comes next. Every five seconds or on a click the queue slides forward, the photograph behind crossfades and the headline and caption follow. A glass panel carries the faces of past guests, an intro and the call to action.",
    categories: ["marketing", "layout"],
    docs: "Named export: HeroCarousel. Composed from the avatar-stack item, which installs alongside it. Pass `slides` ({ image, alt, title, description?, heading?, position? }), `eyebrow`, `heading`, `intro`, `avatars` + `avatarsLabel`, `cta` ({ label, href }) and `linkComponent`. `interval` is the autoplay gap in ms (0 turns it off), `accent` sets --primary, `reveal` is in-view or immediate, `onChange` reports the front slide.",
  },
  newsletter: {
    description:
      "A sign-up section in three layouts: readers' faces drifting around a centred form, a panel with a pointer glow and a ticker of who just joined, or the form beside a fanned stack of recent issues. The form becomes a thank-you when your promise resolves.",
    categories: ["marketing", "forms"],
    docs: "Named export: Newsletter, with parts Heading, Intro, Form, Proof, Ticker and Issues. Composed from the input, button, marquee and tilted-card items, which install alongside it. `variant` is portraits | spotlight | issues, each styled for light and dark mode; `portraits` takes up to four faces; `Form` takes `onSubscribe(email)` (a promise holds the busy state), `action`, `successTitle`/`successText`; `accent` pins the glow and button colour; `reveal` is in-view or immediate.",
  },
  "newsletter-issues": {
    description:
      "A sign-up section with the form and copy on the left and the latest issues fanned on the right, on a white ground. The stack spreads on hover, and the form becomes a thank-you when your promise resolves.",
    categories: ["marketing", "forms"],
    docs: "Named exports: NewsletterIssues (also the default), with parts Heading, Intro, Form, Proof and Issues, plus the NewsletterIssuesProps, NewsletterIssue, NewsletterFormProps and NewsletterProofProps types. It is the newsletter item locked to its Issues layout, so it takes no `variant`; the newsletter item installs alongside it, with the input, button and tilted-card items. `Issues` takes `items` ({ title, date, excerpt, cover?, tag? }[]): the first is the card in front, the next two sit behind it. `Form` takes `onSubscribe(email)` (a promise holds the busy state), `action`, `successTitle`/`successText`; `accent` pins the colour; `reveal` is in-view or immediate. For the Motion library install newsletter-issues-motion.",
  },
  "newsletter-crowd": {
    description:
      "A sign-up on a soft panel: a group photograph rising out of the top edge, a headline over its fade, a pill form with the button inside, a privacy line and a slow row of company logos. The form becomes a thank-you when your promise resolves.",
    categories: ["marketing", "forms"],
    docs: "Named exports: NewsletterCrowd (also default) and NewsletterCrowdProps. Composed from the marquee and ui-hero-reveal items, which install alongside it. Pass `image` (a studio group photo on a white or light ground: it is multiplied into the panel, and inverted in dark mode), `imageAlt`, `title`, `description`, `placeholder`, `action`, `note`, `logos` ({ name, mark? }[]) and `onSubscribe(email)` (a promise holds the busy state; resolve for the thank-you, throw an Error to show its message). `successTitle`/`successText` set the thank-you. Plain CSS, no animation library; reduced motion shows the finished state.",
  },
  waitlist: {
    description:
      "A pre-launch sign-up in three layouts: a compact card, a brand mark with a live countdown over the form, or a pill on a soft ground with the faces already in and a bar of the spots claimed. The form becomes the reader's place in line — a number that counts up, and an invite link to copy — when your promise resolves.",
    categories: ["marketing", "forms"],
    docs: "Named export: Waitlist, with parts Mark, Countdown, Heading, Intro, Form, Proof and Spots. Composed from the countdown, input, button, avatar-stack, progress and copy-button items, which install alongside it. `variant` is card | launch | queue, each styled for light and dark mode; `Countdown` takes a `date` and is the countdown item's slide variant; `Form` takes `onJoin(email)` — resolve a number to show it as the place in line, throw an Error to show its message — plus `action`, `shareUrl`, `note` and the success copy; `Spots` takes `claimed` and `total`; `accent` pins the colour; `reveal` is in-view or immediate.",
  },
  "waitlist-queue": {
    description:
      "A pre-launch sign-up as a pill on a soft ground, with the faces already in line under it and a bar of early spots claimed. The form becomes the reader's place in line — a number that counts up, and an invite link to copy — when your promise resolves.",
    categories: ["marketing", "forms"],
    docs: "Named exports: WaitlistQueue (also the default), with parts Heading, Intro, Form, Proof and Spots, plus the WaitlistQueueProps, WaitlistFormProps, WaitlistProofProps and WaitlistSpotsProps types. It is the waitlist item locked to its queue layout, so it takes no `variant`; the waitlist item installs alongside it, with the countdown, input, button, avatar-stack, progress and copy-button items. `Form` takes `onJoin(email)` — resolve a number to show it as the place in line, throw an Error to show its message — plus `action`, `shareUrl`, `note` and the success copy; `Spots` takes `claimed` and `total`; `accent` pins the colour; `reveal` is in-view or immediate.",
  },
  "waitlist-pass": {
    description:
      "A referral waitlist in one card: the pitch and field beside a ladder of rewards, then the reader's place in line, their invite link and share buttons once they join. Use it when each friend invited should move people up.",
    categories: ["marketing", "forms"],
    docs: "Named export: WaitlistPass, with the WaitlistTier and WaitlistMember types. Composed from the input, button, avatar-stack and copy-button items, which install alongside it. `tiers` are the rewards (`title`, `description`, `referrals`); `onJoin(email)` resolves `{ position, referrals, shareUrl }` or throws an Error whose message shows under the field; `onRefresh(member)` powers Check my spot and returns the same shape. `avatars` and `proof` add the faces line, `placesPerReferral` the line under the number, `shareText` the message in the Post, WhatsApp and Email links; `accent` pins the colour; `reveal` is in-view or immediate.",
  },
  "waitlist-eclipse": {
    description:
      "A full-bleed coming-soon scene: a dark stage with silk ridges and drifting stars, a pill badge, a gradient headline, a frosted glass sign-up panel and round social links. Use it as the whole page of a launch teaser.",
    categories: ["marketing", "forms"],
    docs: "Named export: WaitlistEclipse, with the WaitlistSocial type and the InstagramIcon, DiscordIcon, TikTokIcon and FigmaIcon marks. Composed from the input item. The scene is always dark and drawn with fixed colours. `badge`, `title`, `heading` and `description` are the copy; `onJoin(email)` may resolve a number shown as the place in line, or throw an Error whose message shows under the field; `socials` is `{ label, href, icon }[]`; `successTitle`/`successText` set the thank-you; `reveal` is in-view or immediate.",
  },
  "glass-panel": {
    description:
      "A frosted surface in four shapes and the aurora ground it sits on. Use it for glass bento layouts, profile and booking pages — or flip it to solid cards with one prop.",
    categories: ["layout"],
    docs: "Named exports: GlassBackdrop, GlassPanel (plus SurfaceVariant, GlassShape types); useSurface is exported from glass-panel-context.ts, which installs alongside. `GlassBackdrop` washes three `aurora` colours behind a 12-column grid (`gridClassName` for row heights and gaps) and sets `variant` (glass | solid) for every `GlassPanel` inside; panels take `shape` (slab, tile, disc, capsule), `interactive`, and Tailwind column spans.",
  },
  "account-menu": {
    description:
      "A morphing account pill and card with a live status picker, quick action tiles, workspace switcher, optional storage meter, and two-step sign out.",
    categories: ["navigation", "data-display"],
    docs: "Named exports: AccountMenu (also default-exported), plus AccountMenuProps, AccountStatus, and AccountWorkspace types. Supports showModal (default true) and showStorage (default false) props.",
  },
  "profile-card": {
    description:
      "A compact person card with a pointer-reactive pastel aurora cover, verified seal, expandable skill chips, counting stats, and an animated Follow button.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ProfileCard (also default-exported), plus ProfileCardProps, ProfileCardVariant and ProfileStat types. `variant` is aurora (the only look); `avatar={null}` shows initials. AccountMenu is re-exported from the same file.",
  },
  "radio-button": {
    description:
      "A calm, animated radio group in three layouts (list, grid, inline) with logo marks and one selection shape that slides to the chosen option.",
    categories: ["actions", "layout"],
    docs: "Named export: RadioButtonGroup (also default-exported), plus RadioButtonGroupProps, RadioButtonOption and RadioButtonLayout types. `layout` is list | grid | inline; `columns` (2 | 3) is for grid. Options take value, label, description, meta, metaNote, badge, logo and disabled. `logo` is a built-in mark name from ui/brand-marks (visa, mastercard, paypal, bank, starter, pro, team, react, nextjs, vite, vue) or any element. Controlled when `value` is set. Arrow keys, Home and End move the selection. CSS and Web Animations only, no animation library; pulls in ui-animated-icons, ui-brand-marks and the useHoverPill hook.",
  },
  "ui-brand-marks": {
    description:
      "Small logo marks for payment methods, plans and frameworks, drawn as plain SVG in brand colours. Install it only for your own option rows.",
    categories: ["utilities"],
    docs: "Named exports: BrandMark and the BrandMarkName type. Render <BrandMark name=\"visa\" className=\"size-5\" />. The plan marks (starter, pro, team) are original artwork.",
  },
  "profile-page": {
    description:
      "A profile page with a soft cover banner, an overlapping avatar, a follow button and Overview, Work and Activity tabs on one sliding pill. Use it for member, creator and portfolio pages.",
    categories: ["layout", "marketing"],
    docs: "Named exports: ProfilePage, DEFAULT_PROFILE and the ProfileData type. `profile` takes name, handle, role, company, bio, about, avatar (photo URL, initials fallback), cover (image URL, a theme gradient without it), verified, status, location, website, joined, stats ({ value, label }[]), skills (string[]), links, projects (title, summary, status, hue, icon, href) and activity (text, when, icon). With no `profile` it shows a finished sample. Also takes defaultTab (overview | work | activity), onFollowChange, onMessage, onShare and className. profile-page-parts.tsx installs alongside and exports the building blocks (ProfileAvatar, ProfileCover, ProfileActions, ProfileStats, ProfileMeta, ProfileStatus, ProfileTabs). Pulls in tabs, verify-badge, ui-animated-icons and the useHoverPill and useBlurReveal helpers; CSS and Web Animations only.",
  },
  "profile-page-parts": {
    description:
      "The building blocks the profile pages share: avatar, cover, follow actions, stats, meta row, status chip and the Overview, Work and Activity tabs. Install it to rebuild a profile page your own way.",
    categories: ["layout", "utilities"],
    docs: "Named exports: ProfileData (and ProfileStat, ProfileLink, ProfileProject, ProfileActivityItem), DEFAULT_PROFILE, ProfileAvatar, ProfileCover, ProfileStatus, ProfileMeta, ProfileStats, ProfileActions, ProfileTabs, and the WELL and TRAY class strings. It installs automatically with profile-page and profile-page-split.",
  },
  "profile-page-split": {
    description:
      "A profile page with a sticky identity column beside Overview, Work and Activity tabs on one sliding pill. Use it for developer, maintainer and team-member pages.",
    categories: ["layout", "marketing"],
    docs: "Named exports: ProfilePageSplit and its props type. Takes the same `profile` (ProfileData), defaultTab, onFollowChange, onMessage, onShare and className as profile-page, and shows a finished sample with no `profile`. The identity column sticks on screens from 1024 px up and stacks above the tabs below that. profile-page-parts.tsx installs alongside. Pulls in tabs, verify-badge, ui-animated-icons and the useHoverPill and useBlurReveal helpers.",
  },
  "product-details-modal": {
    description:
      "A split room and listing quick-view modal built with Modal and ImageViewerEye, featuring a vertical room switcher rail, amenities grid, scrollable description and sticky reserve footer.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsModal and the ProductDetailsModalProps, RoomListingOption, RoomAmenity and RoomAmenityIconName types. Accepts `rooms`, `isOpen`, `onClose`, `onReserve`, `defaultRoomIndex`, `hideTrigger` and `className`.",
  },
  "product-details-color-sync": {
    description:
      "Product details section, colour swatch synced gallery layout: a hero photo that follows the chosen colour swatch, with the price in the header and inner or side HD zoom. Includes the Description, Specification and Reviews tabs.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsColorSync and its ProductDetailsColorSyncProps type, plus the AddedItem, ProductColor, ProductReview and ProductSpec types. Accepts `title`, `price`, `originalPrice`, `description`, `badge`, `rating`, `reviewsCount`, `images`, `colors`, `sizes`, `stock`, `highlights`, `specs`, `reviews`, `breakdown`, `onAddToCart` and `className`. Accepts `zoomMode` (inner or side) as well. Ships a sample shoe so the first render is complete. Pulls in ui-product-details-kit.",
  },
  "product-details-split-gallery": {
    description:
      "Product details section, split gallery layout: a thumbnail rail beside a big photo with arrows and a counter, and a sticky buy column with delivery notes. Includes the Description, Specification and Reviews tabs.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsSplitGallery and its ProductDetailsSplitGalleryProps type, plus the AddedItem, ProductColor, ProductReview and ProductSpec types. Accepts `title`, `price`, `originalPrice`, `description`, `badge`, `rating`, `reviewsCount`, `images`, `colors`, `sizes`, `stock`, `highlights`, `specs`, `reviews`, `breakdown`, `onAddToCart` and `className`.  Ships a sample shoe so the first render is complete. Pulls in ui-product-details-kit.",
  },
  "product-details-floating-card": {
    description:
      "Product details section, floating card layout: one compact card with the photo and the buy options side by side, and thumbnails floating over the photo. Includes the Description, Specification and Reviews tabs.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsFloatingCard and its ProductDetailsFloatingCardProps type, plus the AddedItem, ProductColor, ProductReview and ProductSpec types. Accepts `title`, `price`, `originalPrice`, `description`, `badge`, `rating`, `reviewsCount`, `images`, `colors`, `sizes`, `stock`, `highlights`, `specs`, `reviews`, `breakdown`, `onAddToCart` and `className`.  Ships a sample shoe so the first render is complete. Pulls in ui-product-details-kit.",
  },
  "product-details-bento-showcase": {
    description:
      "Product details section, bento showcase layout: a full-bleed hero photo with the story over it, and a column of buy tiles beside it. Includes the Description, Specification and Reviews tabs.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsBentoShowcase and its ProductDetailsBentoShowcaseProps type, plus the AddedItem, ProductColor, ProductReview and ProductSpec types. Accepts `title`, `price`, `originalPrice`, `description`, `badge`, `rating`, `reviewsCount`, `images`, `colors`, `sizes`, `stock`, `highlights`, `specs`, `reviews`, `breakdown`, `onAddToCart` and `className`.  Ships a sample shoe so the first render is complete. Pulls in ui-product-details-kit.",
  },
  "product-details-pro-color-sync": {
    description:
      "Pro product details section, colour swatch synced gallery layout: a colour swatch swaps the photo, with a stock bar, a sliding size pill and live delivery dates; inner or side zoom. A calm, shadow-lit, conversion-first page with a savings and delivery summary and a sticky buy bar on phones.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsProColorSync and its ProductDetailsProColorSyncProps type, plus the ProductAddToBag, ProductProColor, ProductSpec, ProductReview, ProductBundleItem, ProductRelated and ProductQuestion types. Accepts `title`, `price`, `originalPrice`, `description`, `badge`, `rating`, `reviewsCount`, `images`, `colors`, `sizes`, `soldOutSizes`, `stock`, `specs`, `reviews`, `breakdown`, `onAddToBag` and `className`. Accepts `zoomMode` (inner or side) as well. The saving and percentage off are worked out from `price` and `originalPrice`. Pulls in ui-product-details-pro-kit and ui-animated-icons.",
  },
  "product-details-pro-split-gallery": {
    description:
      "Pro product details section, split gallery layout: a swipeable slider with arrows, dots and a counter beside one buy tray, with bought together, specs, reviews, Q&A and related products below. A calm, shadow-lit, conversion-first page with a savings and delivery summary and a sticky buy bar on phones.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsProSplitGallery and its ProductDetailsProSplitGalleryProps type, plus the ProductAddToBag, ProductProColor, ProductSpec, ProductReview, ProductBundleItem, ProductRelated and ProductQuestion types. Accepts `title`, `price`, `originalPrice`, `description`, `badge`, `rating`, `reviewsCount`, `images`, `colors`, `sizes`, `soldOutSizes`, `stock`, `specs`, `reviews`, `breakdown`, `onAddToBag` and `className`. Also accepts `bundle`, `related` and `questions` for the store sections under the tray. The saving and percentage off are worked out from `price` and `originalPrice`. Pulls in ui-product-details-pro-kit and ui-animated-icons.",
  },
  "product-details-pro-floating-card": {
    description:
      "Pro product details section, floating card layout: gallery, thumbnails and buy options in one floating tray. A calm, shadow-lit, conversion-first page with a savings and delivery summary and a sticky buy bar on phones.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsProFloatingCard and its ProductDetailsProFloatingCardProps type, plus the ProductAddToBag, ProductProColor, ProductSpec, ProductReview, ProductBundleItem, ProductRelated and ProductQuestion types. Accepts `title`, `price`, `originalPrice`, `description`, `badge`, `rating`, `reviewsCount`, `images`, `colors`, `sizes`, `soldOutSizes`, `stock`, `specs`, `reviews`, `breakdown`, `onAddToBag` and `className`.  The saving and percentage off are worked out from `price` and `originalPrice`. Pulls in ui-product-details-pro-kit and ui-animated-icons.",
  },
  "product-details-pro-bento-showcase": {
    description:
      "Pro product details section, bento showcase layout: a full-bleed hero photo with the story over it, and a compact buy tray beside it. A calm, shadow-lit, conversion-first page with a savings and delivery summary and a sticky buy bar on phones.",
    categories: ["commerce", "marketing", "layout"],
    docs: "Named exports: ProductDetailsProBentoShowcase and its ProductDetailsProBentoShowcaseProps type, plus the ProductAddToBag, ProductProColor, ProductSpec, ProductReview, ProductBundleItem, ProductRelated and ProductQuestion types. Accepts `title`, `price`, `originalPrice`, `description`, `badge`, `rating`, `reviewsCount`, `images`, `colors`, `sizes`, `soldOutSizes`, `stock`, `specs`, `reviews`, `breakdown`, `onAddToBag` and `className`.  The saving and percentage off are worked out from `price` and `originalPrice`. Pulls in ui-product-details-pro-kit and ui-animated-icons.",
  },
  "image-viewer-eye": {
    description:
      "A 1 + 4 mosaic image viewer with a minimal circular eye icon button in the bottom-right corner.",
    categories: ["media", "commerce", "data-display"],
    docs: "Named exports: ImageViewerEye and the ImageViewerEyeProps and ImageViewerEyeImage types. Accepts `images` (`{ src, alt? }[]`), `onEyeClick`, `onImageClick`, and `className`.",
  },
  "image-viewer": {
    description:
      "A photo viewer in five layouts: a gallery with hover zoom and a sliding thumbnail rail, a magnifying lens, a swipe-first carousel, a mosaic, and an inline zoom-and-pan viewer. All open a full-screen lightbox with wheel, pinch and double-click zoom.",
    categories: ["media", "commerce", "data-display"],
    docs: "Named export: ImageViewer. Accepts `variant` (5 variants: gallery, lens, carousel, mosaic, viewer), `images` (URLs or `{ src, alt }`), `defaultImage`, `enableLightbox`, `zoomLevel` and `lensShape` (circle or square) for the lens variant, `onImageChange`, `className`. The lightbox supports keyboard (Esc, arrows, + - 0), swipe, drag to pan and focus return.",
  },
  "ui-image-stage": {
    description:
      "The parts of the image viewer: a zoomable and pannable photo stage, a thumbnail rail with a sliding ring, and the full-screen zoom lightbox. Installs with the image viewer item; you rarely add it yourself.",
    categories: ["media"],
    docs: "Not used on its own: image-viewer imports it. Named exports: Stage (wheel, drag, pinch and double-click zoom), Filmstrip (thumbnails with one sliding ring), Lightbox (full-screen zoom with keyboard, swipe and focus return), plus the shared surface tokens and the useIntro and useImageSwap motion hooks.",
  },
  flowchart: {
    description:
      "A node-and-connector flow diagram with highlightable paths and GSAP transitions. Use it to explain a pipeline or decision flow.",
    categories: ["data-display"],
    docs: "Named exports: Flowchart, FlowCanvas, FlowNode, FlowConnection, useFlowchart. Nodes declare `connectedPaths`; setting the active path highlights every node and connection on it. Positions are authored by you — there is no auto-layout. `layout=\"fluid\"` drops the fixed canvas so connections can be drawn over your own layout; `FlowConnection` takes `dashed`, `flowDash`, `glow` and `drawDuration`.",
  },
  invoice: {
    description:
      "An editable, printable invoice sheet with line items, tax and totals in three designs: a clean default tray, an asymmetric split and a modern geometric one, with blur-in arrival, a sliding Preview / Edit switch, print and download. Use it for billing summaries and client statements.",
    categories: ["commerce", "data-display"],
    docs: "Named exports: Invoice, getThemeStyles (from invoice-theme.ts, which installs alongside). `InvoiceData` carries invoiceNumber, parties, dates and an `items` array of { item, description?, hours|qty, unitPrice?, total }. Totals are strings you supply and are not recalculated. Variants: default | split | geometric.",
  },
  cart: {
    description:
      "A shopping cart with quantity controls, variant details and totals, rendered as drawer, modal, popover or full page. Use it for the cart step of a storefront.",
    categories: ["commerce"],
    docs: "Named exports: CartBlock, getThemeStyles (from cart-theme.ts, which installs alongside), and the CartItem type. Switch presentation with `type` (drawer | modal | popover | page) without changing the item data. Pass the products in from the parent via `initialItems` — the component ships no sample data and renders its empty state without them. Items carry { id, name, price, quantity, gradient, size?, color? }; quantity and removal are handled internally. The trigger animates itself: a periodic tilt-and-ring nudge while the cart has items and has never been opened, a spring on press, and a badge pop whenever the count grows — all skipped under prefers-reduced-motion.",
  },
  "api-playground": {
    description:
      "An interactive API request builder with method selector, headers, query params and a response viewer. Use it in developer documentation so readers can try endpoints inline.",
    categories: ["code", "data-display"],
    docs: "Named exports: ApiPlaygroundBlock, getThemeStyles (from api-playground-theme.ts, which installs alongside), and the types ApiPlaygroundRequest, ApiMockHandler, ApiResponse. Methods GET | POST | PUT | PATCH | DELETE are colour-coded. Ships a mock response by default — pass a `mockHandler`, or wire it to a real fetch. Depends on `select`. Sending real requests from the browser is subject to CORS.",
  },
  "mobile-mockup": {
    description:
      "Device frames for iPhone (5 through 18 Pro Max), Samsung, Pixel, iPad and Android tablets that wrap a screenshot, video or live children. Use them to present an app on a marketing page.",
    categories: ["media", "marketing"],
    docs: "Named exports: Iphone18ProMaxMockup, Iphone17ProMaxMockup, Iphone16ProMockup, Iphone14ProMaxMockup, Iphone12ProMaxMockup, Iphone5Mockup, SamsungS26UltraMockup, SamsungS24UltraMockup, GooglePixel8Mockup, GooglePixel10Mockup, IpadProMockup, AndroidTabletMockup. Each takes `src`, `videoSrc`, or arbitrary children rendered inside the screen. Also exports MockupFit, which wraps one frame and scales it down to its container's width (never up) so a tablet fits a phone screen. Pure CSS — no images to ship. For ready-made screen content, see ui-mockup-screens.",
  },
  "image-wall": {
    description:
      "A wall of screenshots that never ends, and a camera hanging over it: it rests zoomed in on one card, then every few seconds pulls back, glides to the next and settles on it. Use it wherever a set of images should keep showing itself — a hero, a gallery band, a showcase.",
    categories: ["media", "marketing"],
    docs: "Named export: ImageWall (plus the WallItem type). Pass `items` ({ title, image }[] — every image is cropped from its top edge into the same 493:332 frame) and give it a height with `className`; it fills its box. `columns` sets the tile, `interval` the rest between flights in ms (0 holds still), `order` is serial (card by card) or shuffle (every card once per round, at random), `zoom` the resting scale — a box under 420px tall eases it down to 0.72 so a few cards fit, one under 640px wide to 0.5 so the flight between cards stays visible on a phone; `intro` (ms) drifts the camera, pulled back with nothing in focus, before its first landing; `anchor` ({ x?, y? }, shares of the box, default the middle) is where the resting card sits; `onFocus` reports the card in view. The camera holds while hovered, while the tab is hidden and while off screen; under prefers-reduced-motion it cuts instead of flying.",
  },
  "image-compare": {
    description:
      "A before/after image slider whose divider swings like a rope (or glides straight), with an Original / Enhanced switch. Use it for retouching, redesign and product comparison sections.",
    categories: ["media"],
    docs: "Named export: ImageCompare. `variant` is elastic (rope divider that bows and swings back) or plain (straight). `beforeImage` (left) and `afterImage` (right) take URLs, with `beforeLabel` / `afterLabel` for the switch and alt text, and `initialPosition` as a 0-100 percentage of the frame showing the before image. Both images should share an aspect ratio. It fills the width of its parent.",
  },
  "tech-stack": {
    usageDependencies: ["icons"],
    description:
      "The tools a product is built with: a tray with a tab per category and a soft well of tiles, a pill that glides to the active tab, another that follows the pointer, and tiles that blur in one after another. Use it for an \"Our stack\" or integrations section, or as a logo strip in a hero or footer.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: TechStack, TechStackGroup and TechStackTool. Compose it: <TechStack label description variant interval> holds <TechStackGroup title> children, each holding <TechStackTool name icon note? href? /> (icon is any node — an inline SVG or an <img>; give black logos dark:invert). When every group has a title the tabs appear. `variant` is tray (white card), plain (no card) or marks (logos only under a centred label, no tabs). `interval` (ms, default 0) makes groups take turns by themselves, only while on screen and not hovered; with prefers-reduced-motion the swap is a cut. Tiles reflow with container queries (1, 2, 3, 4 columns). Four to eight tools per group read well. Colours are theme tokens.",
  },
  "table-of-contents": {
    description:
      "An \"On this page\" outline for long articles and docs: a pill that glides to the section being read, a reading progress bar, blurred row arrivals, and a bar that folds away on phones. Three looks: a shadowed tray, a quiet line and a well for a gray rail.",
    categories: ["navigation", "scroll"],
    docs: "Named export: TableOfContentsBlock (plus types TOCHeading, TOCVariant). Renders the outline only, not the article. Pass `headings` ({ id, title, level 1-3 }, each id on a heading in the page) or `contentRef` to read h2-h4 from an element (ids are added when missing). `variant` is tray (card), line (track and marker) or well (no surface; lifts the active row as a white pill on a soft gray panel you provide). `collapsible` folds it into a bar below 768px (mobile, default), always, or never. Put it in a sticky column and set `offset` to the height of any sticky header. Also `showProgress`, `sidebarTitle`, `activeId` and `onItemClickHeading`.",
  },

  // ---- Phase 4D: overlays, feedback & messaging ----
  dialog: {
    usageDependencies: ["tabs"],
    description:
      "A centred dialog that grows out of its trigger button over a blurred veil, and becomes a draggable bottom sheet on phones. Its parts arrive top to bottom. Use it for confirmations, short forms, settings with tabs.",
    categories: ["overlays"],
    docs: "Named exports: Dialog, DialogTrigger, DialogClose, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogBody, DialogFooter. One look, no variants. `size` on DialogContent is sm | md | lg; `closeButton={false}` drops the corner X. DialogHeader takes `icon` and `tone` (default | danger | success). DialogTrigger and DialogClose take `variant`: primary | soft | danger | plain (plain adds no styling). Uncontrolled by default; pass `open` with `onOpenChange` to control it, which also fires on Escape and a veil click, so refuse a dismissal there while async work runs. `swapKey` on DialogBody and DialogFooter blurs their content in again when it changes. Mark the field to focus first with `data-autofocus`. Dialogs nest: render one inside another's content and Escape reaches only the topmost. For tabs inside a dialog, compose Tabs variant=\"pill\" in DialogBody. For a side panel use `drawer`; for a layer you drive entirely yourself, use `modal`.",
  },
  modal: {
    description:
      "A controlled modal with seven ready skins (standard, confirmation, form, fullscreen, glass, liquid-glass, custom) that grows out of the button that opened it. Use it for confirmations, forms, settings and any popup where you hold the open state.",
    categories: ["overlays"],
    docs: "Named exports: Modal, ModalHeader, ModalBody, ModalFooter, plus the ModalProps and ModalSectionProps types. Modal is controlled: pass `isOpen` and `onClose`. KEEP THE OPENING ANIMATION: create a ref for your trigger button (`const triggerRef = useRef<HTMLElement | null>(null)`), set it on the button that opens the modal (`ref={triggerRef}`) and pass it as `triggerRef`. The panel then leaves that button, swells into the modal and shrinks back on close; without `triggerRef` it falls back to a plain blur-and-rise. Never replace Modal with a hand-built overlay or a bare `dialog` to avoid wiring it. `variant` is standard | confirmation | form | fullscreen | glass | liquid-glass | custom. Pass `title`, `description`, `confirmText` and `cancelText` for the preset layout (confirmation also takes `onConfirm`, fullscreen takes `deleteText` and `onDelete`); with none of them and no `variant` it is `custom` and renders only your children. Keep the `variant` and its look; restyle with `contentClassName`. `hideCloseButton` drops the X; pass `ariaLabel` whenever the title is not a plain string. The form example uses `select`. For a trigger-driven dialog with uncontrolled open state, use `dialog`.",
    usageDependencies: ["select"],
  },
  drawer: {
    description:
      "A panel that floats in from the edge over a soft, blurred veil, and becomes a draggable bottom sheet on phones. Includes tabs with a sliding pill and rows with a sliding hover highlight. Use it for details, notifications, menus and filters.",
    categories: ["overlays"],
    docs: "Named exports: Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerDescription, DrawerBody, DrawerFooter, DrawerClose, DrawerTabs, DrawerSection, DrawerItem. No variants: `side` is right (default) or left on a wide screen, and under 640 px it is a bottom sheet with a drag handle (pull or flick to dismiss). Uncontrolled via DrawerTrigger, or controlled with `open` and `onOpenChange`. A modal dialog: focus moves in and is trapped, Escape closes, focus returns. DrawerTabs is a sliding-pill switch; DrawerBody `swapKey` blurs content in when it changes.",
  },
  "ui-overlay": {
    description:
      "The well and focus classes, settle curve, controlled-state hook, bottom-sheet test and dismiss thresholds shared by overlay items such as the drawer. Installs with them; you rarely add it yourself.",
    categories: ["overlays"],
    docs: "Not used on its own: drawer imports it. Exports WELL, WELL_HOVER, FOCUS, SETTLE, SETTLE_CLASS, FOCUSABLE, DISMISS_DISTANCE, DISMISS_VELOCITY, isSheet, useControllable and useIsoLayoutEffect.",
  },
  "ui-pill-button": {
    description:
      "The rounded primary, soft or plain button used by overlay triggers and close buttons. Installs with the drawer; you rarely add it yourself.",
    categories: ["overlays"],
    docs: "Not used on its own: drawer imports it. Exports pillClass(variant) and the PillButtonProps type (variant is primary, soft or plain).",
  },
  "ui-product-details-pro-kit": {
    description:
      "The shared engine of the Pro product details layouts: gallery state, swipe, zoom, lightbox, size pill, stock bar, buy row, store sections and the sticky buy bar. Installs with a Pro product details layout; you rarely add it yourself.",
    categories: ["commerce"],
    docs: "Not used on its own: the product-details-pro-* items import it. Exports the useProductDetailsPro hook, which returns the parts a layout arranges (stage, thumbs, priceRow, buyRow, frame and so on), plus SURFACE, TRAY and the ProductDetailsProBaseProps, ProductStoreProps, ProductProColor, ProductSpec and ProductReview types.",
  },
  "ui-product-details-kit": {
    description:
      "The shared parts of the product details layouts: cart state, swatches, size picker, price tag, stock bar, lightbox, and the Description, Specification and Reviews tabs. Installs with product details; you rarely add it yourself.",
    categories: ["commerce"],
    docs: "Not used on its own: the product-details-* items import it. Named exports include ProductDetailsFrame, useProductBuy, StoreBar, Swatches, SizePicker, PriceTag, BuyButton, Lightbox and ProductTabs, plus the ProductColor, ProductSpec and ProductReview types.",
  },
  "ui-hover-peek-popup-kit": {
    description:
      "The shared parts of the Hover Peek popup items: the statement with its bold phrases, the panel shell, header and form helpers. Installs with a Hover Peek popup item; you rarely add it yourself.",
    categories: ["marketing", "overlays"],
    docs: "Not used on its own: hover-peek-newsletter, hover-peek-contact and hover-peek-chat import it. Named exports: HoverPeekPopup, HoverPeekPopupItem, HoverPeekPopupProps, PanelHeader, Swap, ui, SETTLE and wait.",
  },
  "ui-pill-tabs": {
    description:
      "A tab strip where one pill slides to the active tab and a fainter pill follows the pointer. Installs with the drawer; you rarely add it yourself.",
    categories: ["navigation", "overlays"],
    docs: "Not used on its own: drawer imports it. Named export: PillTabs with tabs ({ value, label, icon?, count? }), value, defaultValue, onValueChange and className. Arrow keys, Home and End move between tabs.",
  },
  "ui-pill-track": {
    description:
      "A row of options with one pill that glides to the selected one and a fainter pill that follows the pointer. Installs with the dashboards; you rarely add it yourself.",
    categories: ["navigation"],
    docs: "Not used on its own: the dashboards import it. Named export: PillTrack. Each option is a direct child that is `relative z-10`, has `data-pill`, and sets `data-active=\"true\"` when selected. Props: `activeClassName` and `hoverClassName` style the two pills, `as` swaps the wrapper element (for example `nav`), `className`.",
  },
  popover: {
    description:
      "A soft floating panel that blurs in from its trigger, with a sliding hover highlight, logo-ready rows and tabs. Use it for account menus, integration lists and small inboxes.",
    categories: ["overlays"],
    docs: "Named exports: Popover, PopoverTrigger, PopoverContent, PopoverHeader, PopoverLabel, PopoverList, PopoverItem, PopoverTabs, PopoverSeparator, PopoverFooter, PopoverClose. No variants. The panel is positioned by CSS inside a box the size of the trigger (no portal), so it follows the trigger on scroll. Uncontrolled, or controlled with `open` and `onOpenChange`. `side` and `align` set the preferred placement; `avoidCollisions` flips it near a viewport edge. PopoverItem takes `leading` (logo, face or icon), `label`, `description`, `trailing`, `destructive` and `closeOnSelect`; items inside a PopoverList share one sliding hover highlight. Positioning is hand-rolled, not Floating UI. For hover labels use `tooltip`, for right-click use `context-menu`.",
  },
  alert: {
    description:
      "An inline alert with six types, four visual styles, an action slot and optional dismiss. Use it for form-level and page-level messages that stay in the layout.",
    categories: ["feedback"],
    docs: "Named exports: Alert, AlertAction. `type` is neutral | info | success | warning | danger | loading; `variant` is default | soft | glass | solid. Put an `AlertAction` in `action` for a button on the right, and set `dismissible` with `onDismiss` to make it closable. Glass needs an image or gradient behind it. For transient messages, use `toast` or `sonner`.",
  },
  toast: {
    description:
      "A stacked, blur-soft toast system driven by a provider and a `useToast` hook: status types, Undo and Reply buttons, avatars, in-place loading updates, two skins and six positions. Use it for transient confirmations triggered from anywhere in the tree.",
    categories: ["feedback"],
    docs: "Named exports: ToastProvider (ToastBlock.tsx) and useToast (toast-context.ts, which installs alongside). Wrap your app in ToastProvider, then call `toast()` from useToast. `toast({ title, description, type, action, cancel, icon, meta, duration, id })` returns the id; pass it back as `id` to update a toast in place. Types: success | error | warning | info | loading | default; `variant` is default | solid. Toasts always stack, newest in front; `expand` on the provider keeps the stack open, otherwise hover, focus or tap fans it out. `duration: Infinity` or 0 requires manual dismissal; hovering pauses the timer. The card and stack come from the shared `toast-stack` UI file. `sonner` does the same job with a module-level API and no provider.",
  },
  sonner: {
    description:
      "A stacked, blur-soft toast notifier driven by a module-level `toast()` function rather than a React context: status types, promise toasts, Undo and Reply buttons, avatars, two skins and six positions. Use it when you want to fire notifications from outside the component tree.",
    categories: ["feedback"],
    docs: "Named exports: Toaster (SonnerBlock.tsx); toast, toastState, createToastStore (sonner-store.ts). Mount Toaster once, then call `toast()` from anywhere, including non-React code, since state lives in a module singleton. `toast.success|error|warning|info|loading` set the type, `toast.promise(p, { loading, success, error })` turns one toast into its result, and options take `description`, `action`, `cancel`, `icon`, `meta`, `duration` and `id`. `variant` is default | solid. Set `expand` to keep the stack open, otherwise hover, focus or tap fans it out. For a provider and hook API, use `toast`.",
  },
  loader: {
    description:
      "A soft, blurred loading indicator in eight looks: spinner, orbit, dots, pulse, bar, a shimmering label and a step-by-step status tray with a sliding pill. Use it for inline and full-panel pending states.",
    categories: ["feedback"],
    docs: "Named exports: LoaderBlock, getThemeColor. `variant` picks the look, `size` is sm | md | lg | xl, and `text` renders a caption beneath. `steps` takes a string[] and an optional `step` index. CSS keyframes only, with reduced motion honoured. For content-shaped placeholders, use `skeleton`.",
  },
  "live-pulse-pill": {
    description:
      "An interactive live presence pill with animated soundwave pulse and modal participant roster for active calls, streams, spaces, and huddles.",
    categories: ["data-display", "actions", "communication"],
    docs: "Named exports: LivePulsePill, SoundWaveBars, DEFAULT_LIVE_PARTICIPANTS. Features light/dark theme adaptability, active speaker indicators, participant counts, and centered popup modal dialog.",
  },
  "ui-codeblocks": {
    description:
      "A compact code surface with syntax colouring and a copy button, used inside the docs site. Install it for a lightweight code display without tabs.",
    categories: ["code"],
    docs: "Named export: CodeBlocks. The minimal internal code viewer — for multi-file tabs and filename headers, use `code-block`; for CLI commands, use `terminal`. Installs `ui-code-renderer` alongside it, which brings in Shiki.",
  },
  "ui-code-renderer": {
    description:
      "Shiki-backed syntax highlighting for a single snippet, with matched light and dark themes, a shared cached highlighter and a non-shifting fallback while a cold snippet resolves.",
    categories: ["code"],
    docs: "Named export: CodeRenderer, plus `warmHighlighter` and `prefetchHighlight` for callers that know a snippet before it is shown — prefetching one makes its first paint already highlighted, with no unstyled flash. Takes `code` and a Shiki `lang`. One Shiki instance and one markup cache are shared by every block on the page. A snippet that is still cold renders inside `pre.shiki-pending`; style that class to match your `.shiki` metrics so the swap does not shift the page. Pulled in automatically by `ui-codeblocks` — install it directly only if you are building your own code surface.",
  },
  "code-block": {
    description:
      "A soft, animated code block with a sliding file switcher, line numbers, line highlights and one-click copy. Use it in documentation to show a snippet, several files or install commands.",
    categories: ["code"],
    docs: "Named exports: CodeBlock, CodeTab, LineMark. Pass `code` + `language` (default tsx) + `fileName`, or `tabs` ({ code, language?, fileName?, label?, marks? }) for several files behind a sliding pill. `marks` is a { [line]: \"add\" | \"remove\" | \"focus\" } map; `maxLines` (default 16) folds long files; line numbers are off for shell. Highlighting is a built-in tokenizer, not Shiki or Prism — good for snippets, not a full editor. Motion is GSAP; icons come from `ui-animated-icons`.",
  },
  terminal: {
    description:
      "A calm, animated terminal for install commands, dev sessions and short code samples, with sliding-pill tabs, blur-in lines, an optional typing animation and a prompt-aware copy button.",
    categories: ["code"],
    docs: "Named exports: TerminalBlock, TerminalTab (type). Pass `code`, or `tabs` ({ label, code, language?, filename? }[]) for a sliding-pill tab bar. Lines starting with `$ ` are commands and the rest is output; copy takes only the commands. `typing` plays the session out with a replay button. `language` defaults to bash; shell languages show prompts, anything else is highlighted as code with line numbers by a built-in tokenizer, not Shiki. Variants: default | glass | minimal. `color` is a preset or any CSS colour. For multi-file source use `code-block`.",
  },
  chat: {
    description:
      "A complete messaging interface with contact list, conversation pane and composer. Use it as the shell for a support or direct-messaging feature.",
    categories: ["communication"],
    docs: "Named exports: ChatApp, plus Contact and CurrentUser types. A full application layout rather than a single element — it ships demo contacts and messages you replace with your own data. Variants: default | minimal | glass. For individual message bubbles, use `chat-bubble`.",
  },
  "chat-bubble": {
    description:
      "Message bubble primitives with sent/received styling, grouping-aware corners, avatars and read receipts. Use them to build a custom message thread.",
    categories: ["communication"],
    docs: "Named exports: ChatBubble, ChatAvatar, ChatMessage, ChatTimestamp. `layout` is default | group-top | group-middle | group-bottom and adjusts the corner radii so consecutive messages from one sender read as a block. `status` renders sent | delivered | read ticks. These are the pieces `chat` assembles.",
  },
  "ai-chat": {
    description:
      "An AI assistant interface with thread history sidebar, streaming-style responses and a prompt composer. Use it as the front end for an LLM feature.",
    categories: ["communication"],
    docs: "Named exports: AIChat, plus ChatThread, Message, ChatModel, EffortOption, ComposerTool, SendPayload and UploadHandler types. Responses are mocked — wire `onSend` ({ content, attachments, model, effort, tools }) to your endpoint and `uploadFile` (file, onProgress, signal) to your storage. The composer ships with a + menu (`tools`: one upload row opens the picker, the rest insert @Label mentions), drag-and-drop attachments (rocket progress indicator), a `models` picker, a Faster↔Smarter `efforts` slider that lights the prompt bar at the top level, and mic dictation via getUserMedia + the Web Speech API with graceful fallbacks. Variants: default | minimal | glass | liquid-glass. `size=\"compact\"` has no history sidebar and opens as a hero with `heroTitle` over the prompt bar until the first message (`showSidebar={false}` does the same for any variant); `variant=\"compact\"` still works but is deprecated.",
  },
  "ui-ai-composer-base": {
    description:
      "The upload, model and effort types, surface tokens, formatBytes, the composer look context and the dictation hook shared by the AI chat items in both builds. Installs with them; you rarely add it yourself.",
    categories: ["communication"],
    docs: "Not used on its own. Named exports include WELL, SURFACE_SHADOW, ModelTier, PendingAttachment, ComposerEffort, Theme, ComposerLookContext, formatBytes and useVoiceInput.",
  },
  "ui-ai-composer-kit": {
    description:
      "The GSAP composer parts behind ai-chat and ai-chat-workspace: attachment chips with the rocket upload indicator, the effort slider, the Premium and Pro flourishes, the listening wave and the motion CSS. Installs with them; you rarely add it yourself.",
    categories: ["communication"],
    docs: "Not used on its own. Named exports include AttachmentChips, AttachmentChip, RocketProgress, EffortSlider, MaxEffortGlow, TierBadge, TIERS, ListeningWave and MOTION_CSS.",
  },
  "ai-chat-workspace": {
    title: "AI Chat Workspace",
    description:
      "A full AI workspace: sidebar with history, Library, Discover and Templates, and a prompt bar with a model switcher, research, web search, image and reasoning modes, effort, files and voice. It opens on an empty screen and answers in a streamed, step-by-step style.",
    categories: ["communication"],
    docs: "Named export: AIChatWorkspace, plus WorkspaceThread, WorkspaceMessage, WorkspaceModel, WorkspaceEffort, WorkspaceModes, WorkspaceConnector, WorkspaceCard, WorkspaceKnowledgeItem, WorkspaceSendPayload and WorkspaceUploadHandler types. A separate install from `ai-chat`, not a `variant` of it. It starts on the empty screen (title and prompt bar); the first message creates a thread and streams a reply. Wire `onSend` ({ content, attachments, model, effort, modes, connectors, knowledge, language }) to your endpoint and `generateReply` (payload) => string to your model; `uploadFile` (file, onProgress, signal) takes real uploads. Replies are simulated until you pass `generateReply`. The pill in the prompt bar is the model picker (`models`: pro and premium tiers play a flourish); the chip button is the effort slider; research, image and bulb are `modes` (`defaultModes`). `connectors` ({ id, label, logo }) fill the apps strip under the prompt bar and unlock on Pro (`defaultPlan`, `onUpgrade`). `user` ({ name, email, avatarUrl }) fills the account menu (View profile calls `onProfile`, Settings opens the built-in toggles, Sign out calls `onSignOut`). Discover, Library and Templates are real screens fed by `exploreCards`, `knowledgeBase` and `templates`. Colour: `color` is primary (theme tokens, the default) | indigo | rose | emerald | zinc | any hex.",
  },
  mailbox: {
    description:
      "A calm, animated mail client: folders and labels, a message list with hover actions, a reader with a reply bar, search, keyboard shortcuts, undo and a compose dialog that grows out of its button.",
    categories: ["communication"],
    docs: "Named exports: Mailbox (also the default), plus MailboxMessage, MailboxLabel, MailboxAttachment, MailboxFolder, MailboxTone and MailboxProps types. Pass `initialMessages` (read once); `onChange` gets the full list after every change and `onSend` the message a compose or reply produced. No variants: it uses theme tokens and its layout follows its own container width (one pane, then list plus reader from 48rem, then the sidebar from 64rem). Compose is the Dialog block, which installs alongside it. Honours prefers-reduced-motion.",
  },
  "ui-rich-composer": {
    description:
      "A Gmail-style message box: a toolbar over an editable area (bold, italic, underline, strike, size, colour, alignment, lists, quote, link, emoji, undo) with attachments, and the sanitiser that keeps only that formatting. Installs with the mailbox; you can also use it alone for comment boxes and notes.",
    categories: ["communication"],
    docs: "Named exports: RichComposer, cleanHtml, sizeLabel. RichComposer is uncontrolled: `defaultHtml` seeds it, `onHtml` receives the HTML, `files` and `onFiles` hold attachments, `editorRef` points at the editable div, `compact` shortens it and `placeholder` sets the hint. Run the HTML through cleanHtml(html) before you store or render it; it keeps b, i, u, s, lists, quote, links, font and a short list of safe styles.",
  },
  email: {
    description:
      "Deprecated: replaced by the mailbox item. A thin EmailApp wrapper that maps the old Email data onto Mailbox and ignores variant and color.",
    categories: ["communication"],
    docs: "Deprecated. Named exports: EmailApp (default) and the old Email, EmailLabel and Attachment types. It renders Mailbox, so install `mailbox` for new work.",
  },

  // ---- Phase 4E: marketing & landing blocks ----
  hero: {
    description:
      "A prop-driven hero section supporting revolving 3D orbit ring, spring word bounce, pet-shop, facility CAD grid and cyclone radar variants.",
    categories: ["marketing"],
    docs: "Named export: HeroBlock. Everything is a prop — `variant` switches between 'orbit', 'bounce', 'pet-shop', 'facility' and 'vortex', with interactive animations, theme color support, and responsive layouts.",
  },
  "video-player": {
    description:
      "A video hero with thumbnail and glow that plays in a modal, inline in the card, or directly on load — behind a YouTube embed or a native HTML5 video.",
    categories: ["marketing", "media"],
    docs: "Named export: VideoPlayer. `videoUrl` and `thumbnailUrl` drive it; `playbackMode` is modal | inline | direct and `source` is youtube | video (a native <video>). `aspectRatio` is 16/9 | 21/9 | 4/3 | 1/1 and `modalSize` is md | lg | xl | full. `onPlay` and `onClose` hook into analytics. In modal and inline the media only loads on click, so it stays off the initial page weight; `direct` renders it immediately and honours `autoPlay` / `muted` / `loop`.",
  },
  "ui-media-overlay": {
    description:
      "The title and subtitle laid over a video frame: at the foot before playback, at the top on hover once it has started. Installs with the video player items; you rarely add it yourself.",
    categories: ["media"],
    docs: "Not used on its own: video-player, video-player-plyr and video-player-jw import it. Named export: MediaOverlay with title, subtitle and hasPlayed.",
  },
  "audio-player": {
    title: "Audio Player",
    description:
      "An audio player with artwork, transport, scrubber and volume, in a hero card or a compact bar.",
    categories: ["marketing", "media"],
    docs: "Named export: AudioPlayer. `audioUrl` and `artworkUrl` drive it; `variant` is hero | bar. Built on a plain <audio> element with no player library, so it adds no npm weight beyond the icons. Playback state mirrors the element's own events, which keeps it correct when a media key changes it. `skipSeconds` sizes the jump buttons (0 hides them) and the accent follows `--theme-color`.",
  },
  "audio-player-deck": {
    title: "Audio Player Deck",
    description:
      "A neumorphic audio deck with a volume knob, a bass knob, a live waveform and a raised seek plate. The waveform and the play button follow the real loudness.",
    categories: ["media"],
    docs: "Named export: AudioPlayerDeck. `tracks` is { title, artist, src }[] and the playlist chip opens a list of them; `defaultVolume` and `defaultBass` are 0 to 1. The knobs are sliders: drag around the dial or use the arrow keys. Bass is a 200 Hz low shelf on a Web Audio graph and volume is the audio element's own. The waveform reads a Web Audio analyser, so serve the files with CORS headers; without them it keeps playing and animates a synthesised level. Power, Mute, EQ (bypasses the bass shelf), like, shuffle and repeat are all wired. The card is drawn at 860 px wide and scales down to fit. Pulls in ui-audio-kit and ui-animated-icons.",
  },
  "audio-player-arc": {
    title: "Audio Player Arc",
    description:
      "A phone-sized player where tracks fan out around a dial over a blurred cover, with an arched seek line and a glass transport blob. The cover and play ring swell with the loudness.",
    categories: ["media"],
    docs: "Named export: AudioPlayerArc. `tracks` is { title, artist, src, cover }[]; the dial turns to the active track and a click on a label selects it. `defaultIndex` picks the starting track and `onClose` shows the corner chevron. Drag or use arrow keys on the arc to seek. Loudness comes from a Web Audio analyser, so serve the audio with CORS headers; without them a synthesised level drives the effect. Drawn at 257 px wide and scaled up to 1.4x or down to fit. Pulls in ui-audio-kit and ui-animated-icons.",
  },
  "audio-player-vinyl": {
    title: "Audio Player Vinyl",
    description:
      "A collectible mix card: a grey frame, a spinning cover disc with a hole, a curator pill, a handwritten title and three round controls. The disc swells with the loudness.",
    categories: ["media"],
    docs: "Named export: AudioPlayerVinyl. `tracks` is { title, artist, src, cover }[]; the first word of the title is set small and the rest large in a script face. `curator` is { name, handle, avatarUrl }, `tag`, `mixLabel`, `year` and `brand` set the printed text, and `onShare` runs from the share button. The script face is a system font stack (Segoe Script, Snell Roundhand, Bradley Hand, cursive), so it differs by platform. Serve the audio with CORS for real loudness. Pulls in ui-audio-kit and ui-animated-icons.",
  },
  "audio-player-glass": {
    title: "Audio Player Glass",
    description:
      "A refractive glass card over a dark scene: thumbnail, title, equaliser glyph, hairline seek and a ringed play button. The scene and equaliser breathe with the loudness.",
    categories: ["media"],
    docs: "Named export: AudioPlayerGlass. `tracks` is { title, artist, src, cover }[]; rewind and forward jump 10 seconds and step to the neighbouring track near the ends. `scene` (default true) draws the dark backdrop; turn it off to lay the card over your own. The lens uses an SVG displacement filter inside `backdrop-filter`, which only Chromium supports; other browsers get a plain blur. Serve the audio with CORS for real loudness. Pulls in ui-audio-kit and ui-animated-icons.",
  },
  "video-player-plyr": {
    title: "Video Player (Plyr)",
    description:
      "A hero video player built on Plyr — one accessible, skinnable control bar in front of HTML5 files, YouTube and Vimeo alike.",
    categories: ["media"],
    docs: "Named export: PlyrPlayer. Requires the `plyr` package, which the CLI installs. `provider` is html5 | youtube | vimeo and `mediaType` is video | audio; `accentColor` sets Plyr's `--plyr-color-main`, and `controls` takes Plyr's control-name array. Plyr is imported dynamically inside an effect, so the component server-renders cleanly. Its control icons come from Plyr's CDN sprite by default — set `iconUrl` to a self-hosted `plyr.svg` if the page must not reach a third-party host.",
  },
  "video-player-native": {
    title: "Video Player (Native)",
    description:
      "A dependency-free video player with Avara's own floating control bar: chapter timeline, hover time, speed menu, captions, picture-in-picture, fullscreen and keyboard shortcuts.",
    categories: ["media"],
    docs: "Named export: NativePlayer. Built on a plain <video> element with no player library; the controls are the component's own. `src` is a file the browser plays (mp4, webm, ogg), `chapters` splits the timeline and names the section, `tracks` takes WebVTT captions, `skipSeconds` sizes the jump buttons (0 hides them). Controls blur away while the video plays untouched and return on pointer, focus or pause. Keys: Space or K play, J and L skip, arrows seek and set volume, M mute, F fullscreen, C captions, 0 to 9 jump, Home and End. For YouTube or Vimeo use the main `video-player` or Plyr items.",
  },
  "video-player-jw": {
    title: "Video Player (JW Player)",
    description:
      "A hero video player built on JW Player, with colour skin presets and a native fallback for when the licensed library is unavailable.",
    categories: ["media"],
    docs: "Named exports: JwPlayer, JW_DEMO_LIBRARY_URL, plus the JwSkinConfig and JwSkinPreset types. No npm dependency — the JW library is a licensed remote script loaded from `libraryUrl`. It defaults to JW's public documentation library, which is fine to evaluate against but must be replaced with your own `https://cdn.jwplayer.com/libraries/<PLAYER_ID>.js` before shipping; a self-hosted build also needs `licenseKey`. `skin` picks a colour preset (default | midnight | neon | sunset | minimal), `skinConfig` takes a raw JW skin object, and `skinUrl` / `skinName` point at a custom stylesheet. If the library fails to load the component falls back to a native <video> rather than a black box.",
  },
  "pricing": {
    description:
      "Deprecated: the original all-in-one pricing file. It re-exports the nine pricing items (pricing-cards, pricing-scale, pricing-dot-pattern, pricing-plans-pro, pricing-builder, pricing-table, pricing-slider, pricing-typographic, pricing-plans) so old imports keep working for one release. Install the one you use instead.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingCards, PricingBuilder, PricingTable, PricingSlider, PricingTypographic, PricingPlans, PricingScale, PricingDotPattern, PricingPlansPro and their types. Deprecated wrapper: PricingCards still forwards variant=\"dot-pattern\" | \"scale\" | \"plans-pro\" to the matching item, and every layout still accepts (and ignores) the old `variant` prop. Import from the per-design files in new code.",
  },
  "pricing-cards": {
    description:
      "Tiered pricing cards with a monthly and annual toggle and a popular-plan highlight. Use it for the classic two-to-four plan pricing section.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingCards (also default) and the Plan, PricingData and PricingCardsProps types. Pass `data` ({ tabs: [{ id, label, plans }] }, each plan with id, title, subtitle, price, period, buttonText, popular, icon and features); one tab hides the toggle. `color` themes badges and buttons, `counting` animates prices, `linkComponent` defaults to <a>. The popular card tilts through the tilted-card item, which installs alongside with button and toggle-group. Pulls in ui-pricing-cards-kit.",
  },
  "pricing-elegant-cards": {
    description:
      "Tiered pricing cards with a monthly and annual toggle, a lighter type scale and an accent border on the popular plan. Use it for a quieter, refined pricing section.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingElegantCards (also default) and the Plan, PricingData and PricingCardsProps types. Pass `data` ({ tabs: [{ id, label, plans }] }, each plan with id, title, subtitle, price, period, buttonText, popular, icon and features); one tab hides the toggle. `color` themes badges and buttons, `counting` animates prices, `linkComponent` defaults to <a>. Pulls in ui-pricing-cards-kit.",
  },
  "pricing-bordered-cards": {
    description:
      "Tiered pricing cards with a monthly and annual toggle, square corners, thick borders and offset shadows. Use it for a bold, neo-brutalist pricing section.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingBorderedCards (also default) and the Plan, PricingData and PricingCardsProps types. Pass `data` ({ tabs: [{ id, label, plans }] }, each plan with id, title, subtitle, price, period, buttonText, popular, icon and features); one tab hides the toggle. `color` themes badges and buttons, `counting` animates prices, `linkComponent` defaults to <a>. Pulls in ui-pricing-cards-kit.",
  },
  "pricing-builder": {
    description:
      "A quote builder: pick modules and watch the total update. Use it for custom or modular pricing.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingBuilder and the PricingBuilderModule and PricingBuilderProps types. Pass `modules` ({ id, ... } priced add-ons), `defaultSelected`, `basePrice`, `title`, `subtitle`, `badgeText` and `buttonText`. `color` themes it and `counting` animates the total.",
  },
  "pricing-table": {
    description:
      "A feature comparison table across plans. Use it when plans differ by many features.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingTable and the TableFeature, TableSection, PricingTableData and PricingTableProps types. Pass `data` (plans plus sections of features). `color`, `counting`, `linkComponent`, `title`, `subtitle` and `badgeText` are optional.",
  },
  "pricing-slider": {
    description:
      "A usage slider that prices by volume. Use it for usage-based plans such as views or requests.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingSlider and PricingSliderProps. Props: basePrice, pricePerStep, minViews, maxViews, buttonText, title, subtitle, badgeText, color, counting and className.",
  },
  "pricing-typographic": {
    description:
      "An editorial price menu set in large type with grouped packages. Use it for a text-led pricing page.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingTypographic and the PricingTypographicPlan, PricingTypographicGroups, PricingTypographicPackages and PricingTypographicProps types. Pass `packages` (grouped plans). `color`, `counting` and `linkComponent` are optional.",
  },
  "pricing-plans": {
    description:
      "An interactive service checklist that totals the chosen services. Use it when buyers assemble a package from services.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingPlans and the PricingServiceOption and PricingPlansProps types. Pass `services`, `defaultActiveIds`, `ctaText` and `ctaHref`, plus the brand panel copy (`brandTitle`, `brandSubtitle`, `brandDescription`, `highlightText`). `color`, `counting` and `linkComponent` are optional.",
  },
  "pricing-scale": {
    description:
      "Two-panel scaling cards with a monthly and annual switch and a footer call to action. Use it for creator and studio style tiers.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingScale and the ScalePlanItem and PricingScaleProps types. Pass `plans` ({ monthly: ScalePlanItem[], annually: ScalePlanItem[] }), `monthlyLabel`, `annuallyLabel`, `annualDiscountText` and the footer copy and link. `color`, `counting` and `linkComponent` are optional.",
  },
  "pricing-dot-pattern": {
    description:
      "Dot-matrix gradient pricing cards. Use it for a bold, graphic pricing row.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingDotPattern and the DotPatternPlanItem and PricingDotPatternProps types. Pass `plans` (DotPatternPlanItem[]), `title`, `subtitle` and `badgeText`. `color`, `counting` and `linkComponent` are optional.",
  },
  "pricing-plans-pro": {
    description:
      "Selectable plans with a billing-cycle toggle and a team-seat stepper that scales the price. Use it for per-seat SaaS pricing.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingPlansPro and the PlansProItem and PricingPlansProProps types. Pass `plans`, `defaultBillingCycle`, `defaultSelectedPlanId`, `defaultUsers`, `minUsers`, `maxUsers` and `scalePriceWithUsers`; `layoutMode` is responsive | horizontal | vertical and `compact` tightens it. `onOrder` receives { plan, billingCycle, users, totalPrice }; `orderHref` sets the button link.",
  },
  "pricing-spotlight": {
    description:
      "Modern three-plan pricing grid with a sliding billing switch, a pointer-following glow and an inverted recommended plan. Use it for a SaaS pricing page.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingSpotlight and the SpotlightPlan and PricingSpotlightProps types. Pass `plans` (id, title, description, monthlyPrice, yearlyPrice, priceLabel, usage, featuresTitle, features, buttonText, href, featured, badge). Write `description` as who the plan is for and when to upgrade. `defaultBilling`, `yearlySaveText`, `currency`, `period` and `footnote` set the copy. `color` themes the accent, `counting` animates prices, `linkComponent` defaults to <a>. Light and dark follow the theme tokens.",
  },
  "pricing-engagement": {
    description:
      "Square agency pricing tiers with a social-proof row, a monthly/annual switch and a dark featured card. Use it for studio and agency retainers.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingEngagement and the EngagementPlan, EngagementAvatar and PricingEngagementProps types. Pass `plans` (badge, popularBadge, index, monthlyPrice, yearlyPrice, period, fixedTitle, description, features, buttonText, href, featured), `avatars`, `rating`, `proofText`, `titleLines` and `label`. `featuredImage` is an optional photo behind the dark card. `color`, `counting` and `linkComponent` are optional. Light and dark follow the theme tokens.",
  },
  "pricing-retainer": {
    description:
      "Three monthly retainer tiers that slide in one by one, with a proposal-only tier and a dark featured card. Use it for consultancies and design studios.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: PricingRetainer and the RetainerTier and PricingRetainerProps types. Pass `tiers` (title, subtitle, features, price, period, buttonText, href, featured); leave out `price` for a quoted tier. `label`, `titleLines`, `currency` and `featuredImage` set the copy and art. `color`, `counting` and `linkComponent` are optional. Light and dark follow the theme tokens.",
  },
  "ui-pricing-cards-kit": {
    description:
      "The shared engine of the tiered pricing card designs: the billing-cycle tabs, plan cards, feature lists and the skin shape each design fills in. Installs with a pricing cards item; you rarely add it yourself.",
    categories: ["commerce", "marketing"],
    docs: "Not used on its own: pricing-cards, pricing-elegant-cards and pricing-bordered-cards import it. Named exports: PricingCardsEngine, PricingCardsSkin, PricingCardsProps, PricingData, Plan and PricingTheme.",
  },
  "ui-pricing-theme": {
    description:
      "The shared accent colour engine behind every pricing item: it turns a `color` prop into the Tailwind classes and CSS variables for badges, gradients, glows and buttons.",
    categories: ["commerce", "marketing"],
    docs: "Named exports: getThemeStyles and the PricingColor type. Not used on its own: the pricing-* items import it. `color` is \"primary\" (the theme token, default), indigo | rose | emerald | zinc, or a hex colour.",
  },
  "ui-pricing-parts": {
    description:
      "The shared animated price counter used by every pricing item.",
    categories: ["commerce", "marketing"],
    docs: "Named export: AnimatedPrice. Not used on its own: the pricing-* items import it. It counts up to `value` unless `counting` is false.",
  },
  "floating-contact-button": {
    description:
      "A floating contact launcher that opens a chat panel with quick replies or a menu of contact channels. Use it for support and sales entry points on marketing sites.",
    categories: ["communication", "marketing"],
    docs: "Named export: FloatingContactButtonBlock. `variant` is chat | menu; `position` is bottom-right | bottom-left; `containerMode` fixed pins it to the viewport while absolute scopes it to a parent. Chat takes `initialMessages`, `suggestions`, `autoReply` (or false) and `onSendMessage`; menu takes `channels` ({ id, label, description, icon, href, onItemClick }). `title`, `subtitle`, `avatarUrl`, `team` (face photos, none by default) and `launcherLabel` brand it; no photos or contact details ship in the defaults. Messages are local: connect your own backend. Colours follow the theme's primary.",
  },
  "theme-switcher": {
    description:
      "A light/dark toggle in icon, pill, dropdown, day-night or appearance-cards form, with a circular reveal that grows out of the control. Use it in a navbar or settings panel.",
    categories: ["utilities", "actions"],
    docs: "Named exports: ThemeSwitcher (the dispatcher) and the five switchers it picks from, ThemeSwitcherIcon, ThemeSwitcherPill, ThemeSwitcherDropdown, ThemeSwitcherDayNight and ThemeSwitcherCards, for importing one directly. Variants: icon | pill | dropdown | day-night | cards — pill, dropdown and cards include a system option; icon and day-night toggle light/dark only. Switching runs a circular View-Transition reveal from the clicked control; the CSS it needs is injected by the component, so nothing goes in globals.css. `reveal={false}` for an instant switch. Requires `next-themes` with a ThemeProvider mounted above it; without one it renders but will not change the theme.",
  },
  "design-components-folder": {
    description:
      "An animated folder that opens to fan out component preview cards. Use it on portfolio and feature pages to reveal a collection on interaction.",
    categories: ["media", "marketing"],
    docs: "Named exports: DesignComponentsFolder, DEFAULT_FOLDER_CARDS and the FolderCard and FolderCardTone types. `cards` (up to eight { id, href, title, subtitle, file, tone, preview }) replaces the shipped cards; the default links point at this site's docs, so pass your own or set `disableLinks`. CSS transitions drive the card fan-out. `color` tints the folder. For the same folder with a photo on each card, use `design-folder-cards`.",
  },
  "memories-card": {
    description:
      "A swipeable stack of photo cards with location, date and tag metadata. Use it for travel, gallery and testimonial carousels.",
    categories: ["media", "marketing"],
    docs: "Named export: MemoriesCard. `items` take { id, title, location, date, image, description?, tag? }; `onCardChange` reports the active index. Drag or click to advance the stack.",
  },
  "support-dashboard": {
    description:
      "A help-desk dashboard with a three-pane ticket workspace or a table view over the same tickets, in default, minimal and glass styles. Use it as the agent-facing side of a support product.",
    categories: ["communication", "data-display"],
    docs: "Named exports: SupportDashboard, plus Ticket, TicketContact, TicketSLA, TicketMessage and SupportData types. `layout` switches between chat and table views over the same ticket data, `variant` is default, minimal or glass, and `color` sets the accent. Replies and notes, status, assignee and priority edits, and new tickets all work in the component; replace the demo data wholesale. Uses theme tokens and no animation library. Shared parts install alongside as ui-table-parts.",
  },
  "support-dashboard-glass": {
    description:
      "The help-desk ticket workspace as a frosted glass card floating over a photo, with the chat or table layout over the same tickets. Use it as the agent-facing side of a support product on an atmospheric background.",
    categories: ["communication", "data-display"],
    docs: "Named exports: SupportDashboardGlass (also the default), plus the SupportData, Ticket, TicketContact, TicketSLA, TicketMessage, SupportColor and SupportLayout types. It takes the same props as support-dashboard except `variant`: `data`, `layout` (chat or table), `color`, `rounded`, and `bgImage` for the photo behind the card. Installs alongside support-dashboard, which holds the shared ticket engine.",
  },
  "support-desk": {
    description:
      "A modern support inbox: a prioritised ticket queue with SLA timers, a conversation with reply and internal-note modes, AI summary and suggested reply, macros, and a customer panel. Use it as the agent-facing side of a SaaS helpdesk.",
    categories: ["communication", "data-display"],
    docs: "Named exports: SupportDesk (also the default), plus DeskTicket, DeskMessage, DeskCustomer, DeskAgent, DeskMacro, DeskStatus, DeskPriority, DeskChannel and SupportDeskProps types. Pass `initialTickets` (read once) and `user`; `agents` fills the Assign menu and `macros` the composer's Macros menu (`{{name}}` becomes the customer's first name). A ticket's `dueIn` is minutes to its SLA target (negative is overdue), `aiSummary` and `aiReply` come from your own AI. The New ticket button opens a dialog (customer, email, subject, channel, priority, message), adds the ticket to the open queue, ordered by its priority, with a response timer and shows an Undo bar; `onCreate` gets the ticket. `onChange` gets the full list after every change and `onSend` the message a reply or note produced. The first reply claims an unassigned ticket and a reply to a solved one reopens it. J and K move, E solves, Ctrl Enter sends. Layout follows its own container width (one pane, then queue plus thread from 48rem, then the customer panel from 64rem). Uses theme tokens and no animation library. Shared parts install alongside as ui-table-parts.",
  },
  // ---- Phase 4F: motion, scroll & domain-specific ----
  "animated-list": {
    description:
      "A list whose items rise and blur in one after another, then fade in, fade out and glide as items are added, removed or filtered. Use it for feeds, bills and any list that changes.",
    categories: ["data-display", "scroll"],
    docs: "Named exports: AnimatedList, AnimatedListItem. AnimatedList renders a ul (`as` for ol or div) and owns only the motion; AnimatedListItem renders an li (`as=\"div\"` inside a div list) and takes any content. Give every item a stable `key`: it decides what counts as added, removed or moved. Titles, filters and totals live outside the list. `staggerDelay` and `duration` tune the entrance. Avoid transform utilities on the item itself, since the motion owns its transform. GSAP build; honours prefers-reduced-motion.",
  },
  "guest-morph": {
    description:
      "A pill of overlapping faces that morphs into a guest list when pressed. Replies are grouped as Going, Maybe and Pending, and the card has an invite form that adds a pending invite. Use it for an event, a shared plan or any list of people who have answered.",
    categories: ["data-display", "forms"],
    docs: "Named export: GuestMorph (plus the Guest type). `title` is the event's name; `guests` is the starting list of { id, name, status: going | maybe | pending, note?, since? }. The Invite button opens an email field: `onInvite(email)` runs first, and a returned promise that rejects shows its message instead of adding the invite; a valid, new address is added as Pending and can be cancelled. `onChange` receives the list after every invite or cancel. GSAP build with a Motion twin (guest-morph-motion, shared layoutId morph); Escape, the close button or a press outside folds the card back, and focus moves with it. Honours prefers-reduced-motion.",
  },
  "animated-number": {
    description:
      "A number that counts up when it scrolls into view, then counts from where it is to each new value. Use it for totals, balances and statistics that change.",
    categories: ["data-display", "typography"],
    docs: "Named export: AnimatedNumber. `value` is the target; `format` turns the running number into text (a currency string, say) and defaults to toLocaleString; `duration` is in seconds. Screen readers get the final value, not the count. GSAP build; honours prefers-reduced-motion. For a stat card with a label, use `counter-section`.",
  },
  "animated-typography": {
    description:
      "Headings and paragraphs that animate in with one effect: scramble, colour reveal, wave, flip, spring, spotlight, split, underline, blur rise or colour wipe. Use it for section titles that should draw the eye once. Also forwards the old rotating-word and entrance values to rotating-text and text-entrance, so it installs those too.",
    categories: ["typography", "marketing"],
    docs: "Named exports: AnimatedTypographyBlock, getThemeStyles (from animated-typography-theme.ts, which installs alongside). `as` picks the tag (h1-h6, p, span, blockquote) so semantics stay correct whatever the effect. `variant` is one of ten effects (matrix-scramble, color-reveal, wavy-float, 3d-perspective-flip, elastic-spring, spotlight-reveal, split-stagger, underline-draw, blur-rise, color-wipe); blur-rise and color-wipe take rich `children` in place of `text`. `bare` hands the type to `className` for composing into a section heading, and `play={false}` holds a reveal until it is wanted. No runtime dependencies: CSS and timers only. Deprecated: variant=\"letter-bounce\" | \"typewriter\" | \"word-flip\" | \"blur-swap\" forwards to RotatingText and variant=\"char-rise\" | \"wave\" | \"spin-in\" | \"blur-in-up\" to TextEntrance (with words, interval, prefixPosition, index and renderWord); use the rotating-text and text-entrance items for them.",
  },
  "rotating-text": {
    description:
      "A line of text where one word is swapped for the next on a timer: letters bounce, a caret types and deletes, words flip or blur through. Use it for \"Build beautiful ...\" value propositions.",
    categories: ["typography", "marketing"],
    docs: "Named exports: RotatingText, RotatingTextProps, RotatingTextEffect, PrefixPosition. `effect` is letter-bounce, typewriter, word-flip or blur-swap. `words` are cycled between `titlePrefix` and `titleSuffix`, one every `interval` ms (2400; the typewriter holds a finished word 1800), or `index` shows words[index] when something else keeps time; plain strings animate letter by letter, other nodes move whole. `text` stays what screen readers announce. `prefixPosition` is fixed (the text before the words holds still) or fluid (it re-centres as the word changes; the default for the typewriter). Also takes as, color, align, size, delay, speed, bare and play. Installs ui-typography-frame.",
  },
  "text-entrance": {
    description:
      "Text that enters once, letter by letter or word by word, from a small rise, a wave, a spin or a blur. Use it for a headline that arrives as the page loads.",
    categories: ["typography", "marketing"],
    docs: "Named exports: TextEntrance, TextEntranceProps, TextEntranceEffect. `effect` is char-rise (letters fade up over half a second), wave, spin-in (letters scale up while turning) or blur-in-up (words lift out of a blur). `renderWord(word, index)` swaps what a word renders as on blur-in-up while keeping its entrance. Also takes as, color, align, size, delay, speed, bare and play (false renders the text at rest). Springs are solved once into CSS linear() easings; no runtime dependencies. Installs ui-typography-frame.",
  },
  "ui-typography-frame": {
    description:
      "The tag, colour, size and screen-reader copy that the animated-typography, rotating-text and text-entrance items render into. Installs with them; you rarely add it yourself.",
    categories: ["typography"],
    docs: "Named exports: TypographyFrame, TypographyBaseProps, TypographyTag, TypographyColor, TypographyAlign.",
  },
  "text-animation": {
    description:
      "Deprecated: Text Animation is now part of Animated Typography. This item only keeps old installs compiling; install animated-typography instead.",
    categories: ["typography", "marketing"],
    docs: "Deprecated. Named export: TextAnimation, a thin wrapper that maps its seven variants onto AnimatedTypographyBlock (typewriter becomes char-rise, blur-reveal blur-rise, pop-in elastic-spring, flip 3d-perspective-flip; wave, spin-in and blur-in-up keep their names). `duration` and `delay` are seconds. Use `animated-typography` directly: it has the same effects plus `renderWord`.",
  },
  "scale-picker": {
    description:
      "A big figure over a scale you scroll, drag or arrow-key through. Use it to pick an age, size, weight or any number in a range.",
    categories: ["forms", "data-display"],
    docs: "Named export: ScalePicker (plus getThemeStyles from counter-theme.ts, which installs alongside). Props: min, max, initialValue, label, suffix (the unit under the figure), color (a theme name, a hex code or `inherit`) and onChange(value). One scroll gesture moves one notch, a harder scroll steps one at a time; the page scrolls on once an end is reached. It is a role=\"slider\": Arrow keys, PageUp/PageDown, Home and End work. The count is internal; there is no controlled `value` prop.",
  },
  "quantity-stepper": {
    description:
      "A plus and minus quantity control in four layouts. Use it for cart quantities, seats and guest counts.",
    categories: ["forms", "commerce"],
    docs: "Named export: QuantityStepper (plus getThemeStyles from counter-theme.ts, which installs alongside). `variant` is default (pill) | soft | vertical | card (a quantity card with an `n of max` chip and a meter). `min` and `max` clamp the value and disable the buttons at each end; `initialValue` is where it starts, `label` captions it, `color` takes a theme name, a hex code or `inherit`, and `onChange(value)` fires on each change. The count is internal; there is no controlled `value` prop.",
  },
  countdown: {
    description:
      "A countdown to a date as a tray of cells or compact slide tiles. Use it for launches, sales and event deadlines.",
    categories: ["dates", "marketing"],
    docs: "Named export: Countdown (plus getThemeStyles from counter-theme.ts, which installs alongside). `variant` is default (a tray with one cell per unit under a clock pill) | slide (compact tiles for a coloured ground; the same countdown the waitlist item uses). `targetDate` is a Date, ISO string or timestamp (three days from mount if left out); `label` captions it and `doneLabel` replaces the label once the date has passed. Figures read `--` until the first client tick so server and client paint the same. `color` takes a theme name, a hex code or `inherit`.",
  },
  "circular-progress": {
    description:
      "An animated SVG ring that fills to a percentage with the figure counting up in the middle. Use it for storage, goal and completion readouts.",
    categories: ["data-display", "feedback"],
    docs: "Named export: CircularProgress (plus getThemeStyles from counter-theme.ts, which installs alongside). `value` is a percentage, clamped to 0-100 for the ring; `suffix` (e.g. \"%\") sits beside the figure, `label` captions it and `color` takes a theme name, a hex code or `inherit`. Display-only.",
  },
  carousel: {
    description:
      "Deprecated: the original all-in-one carousel file. It re-exports the five slider items (image-carousel, carousel-hero, thumbnail-carousel, radial-carousel, fluid-glass-slider) and keeps the default `Carousel` with its `variant` prop working for one release. Install the one you use instead.",
    categories: ["media", "navigation"],
    docs: "Named exports: ImageCarousel, HeroCarousel (now CarouselHero in carousel-hero), CustomCarousel (now ThumbnailCarousel in thumbnail-carousel), RadialCarousel, FanCarousel, FluidGlassSlider and their types, plus a default Carousel that takes `variant` (image | hero | thumbnails | radial | glass | fluid). Import the per-design files in new code.",
  },
  "image-carousel": {
    description:
      "A plain image slider: arrows, dots with a sliding indicator, swipe and optional autoplay. Use it for product shots and photo galleries when you only have images.",
    categories: ["media", "navigation"],
    docs: "Named exports: ImageCarousel and the ImageCarouselProps type. `images` is a flat array of URL strings (or Next.js StaticImageData with `imageComponent`); `autoPlay` (off by default) advances every `autoPlayInterval` ms (3000); `showArrows` and `showDots` are on by default; `rootClassName` replaces the default root classes, height included. Images render through a plain <img>; pass `imageComponent` (for example next/image) to swap it. Shares ui/carousel-kit and ui-animated-icons, which install with it.",
  },
  "carousel-hero": {
    description:
      "A full-bleed image slider with a title and a line of copy over it and a row of image cards; click a card to make it the background. Use it for a landing-page banner that changes its message per slide.",
    categories: ["media", "marketing"],
    docs: "Named exports: CarouselHero, CarouselHeroProps, CarouselHeroSlide (also exported as HeroCarousel, HeroCarouselProps and HeroSlide from the deprecated carousel item). `slides` is { img, title?, des? }[]; `autoPlay` (off by default) uses `autoPlayInterval` (3000); `rootClassName`, `textContainerClassName`, `titleClassName` and `descriptionClassName` restyle it. The image is a CSS background, so give URL strings. Not the same as hero-carousel, the photo hero with a card queue. Shares ui/carousel-kit and ui-animated-icons.",
  },
  "thumbnail-carousel": {
    description:
      "One large image with copy over it and a rail of thumbnails that slides to the active one, on the bottom, left or right. Use it for product or destination galleries where people jump to a slide.",
    categories: ["media", "navigation"],
    docs: "Named exports: ThumbnailCarousel, ThumbnailCarouselProps, ThumbnailCarouselItem (also exported as CustomCarousel, CustomCarouselProps and CustomItem from the deprecated carousel item). `items` is { img, title?, des? }[] (not `images`); `imageButtonPosition` is bottom (default) | left | right; autoplay is on by default every `interval` ms (5000), `autoPlay={false}` turns it off. The main image is a CSS background, so give URL strings. Shares ui/carousel-kit and ui-animated-icons.",
  },
  "radial-carousel": {
    description:
      "Cards on a 360-degree 3D wheel around a central hub, with drag momentum and a play/pause hub; the same file also holds a fanned looping deck. Use it for a featured-items showcase that should feel dimensional.",
    categories: ["media", "navigation"],
    docs: "Named exports: RadialCarousel, FanCarousel and the RadialCarouselProps, RadialCarouselItem, FanCarouselProps and FanCarouselItem types. `items` is { title, category, rating, img, price? }[]; `stepAngle` sets the rotation between cards (default 360 / items.length); `autoPlay` (off) uses `autoPlayInterval` (3500). FanCarousel takes the same props and lays the cards in a fan. Shares ui/carousel-kit and ui-animated-icons.",
  },
  "fluid-glass-slider": {
    description:
      "A liquid-glass distortion slider with cursor tracking, glass overlays and a progress bar, autoplaying every five seconds. Use it for a premium landing-page banner with big imagery.",
    categories: ["media", "marketing"],
    docs: "Named exports: FluidGlassSlider, FluidGlassSliderProps, FluidGlassSlide. `slides` is { id, image, title, subtitle }[] (it has sample slides by default); `className` sizes it. Autoplay is fixed at 5000 ms and the previous and next buttons disable at the ends. CSS and the Web Animations API only; installs ui-animated-icons.",
  },
  "ui-carousel-kit": {
    description:
      "The surface constants, the sliding dot rail, the cross-fading backdrop and the active-item measuring hook shared by the image, hero, thumbnail, radial and fluid glass carousels. Installs with them; you rarely add it yourself.",
    categories: ["media"],
    docs: "Not used on its own: the carousel items import it. Exports SOFT, SURFACE_SHADOW, TRAY_SHADOW, RAISED_SHADOW, TRAY, FOCUS, ROUND_BUTTON, PILL_SLIDE, the ImgSrc type and srcOf, useActiveBox, DotRail and Backdrop.",
  },
  "carousel-3d": {
    description:
      "A perspective carousel where cards rotate through depth, with drag and autoplay. Use it for portfolio and gallery sections that need presence.",
    categories: ["media", "marketing"],
    docs: "Named exports: ThreeDCarousel, CarouselItem. `items` take { id, title, category, image, description? }. `autoPlay` with `autoPlayInterval` advances it; dragging pauses. Renders a plain <img>, so it works outside Next.js.",
  },
  "orbit-carousel": {
    description:
      "A ring of photographs standing in a circle in 3D that turns one card per step, with arrows, autoplay and click-to-bring-forward. Use it for galleries and showcases that should feel dimensional.",
    categories: ["media", "marketing"],
    docs: "Named export: OrbitCarousel. `items` take { image, title, subtitle?, alt? }; fewer than eight are repeated so the ring closes. `interval` is the autoplay gap in ms (0 turns it off); it pauses on hover and stays still under reduced motion. `onChange` reports the front item. Renders a plain <img>.",
  },
  "cascade-carousel": {
    description:
      "Columns of photograph cards in bento heights that scroll forever, each against its neighbour, with soft edges and a pause button. Use it as an ambient photo wall.",
    categories: ["media", "marketing"],
    docs: "Named export: CascadeCarousel. `items` take { image, title? }; `columns` is 2, 3 or 4 (a narrow screen shows two) and `speed` is the seconds one column takes to scroll once. It stops on hover (`pauseOnHover`), while off screen and under reduced motion. Renders a plain <img>.",
  },
  "honeycomb-carousel": {
    description:
      "Photographs in hexagons: a large feature cell with six around it on a real hexagonal lattice, moving one place along the ring each step. Use it for a distinctive photo showcase.",
    categories: ["media", "marketing"],
    docs: "Named export: HoneycombCarousel. `items` take { image, title, subtitle?, alt? }; fewer than seven are repeated so every cell is filled. `interval` is the autoplay gap in ms (0 turns it off); it pauses on hover and stays still under reduced motion. `onChange` reports the featured item. Renders a plain <img>.",
  },
  "curved-carousel": {
    description:
      "A continuously scrolling carousel whose cards follow a curved arc path. Use it for logo walls and showcase strips that should feel ambient.",
    categories: ["media", "marketing"],
    docs: "Named exports: CurvedCarousel, CurvedCarouselCard. `layout` is arc-sweep (default) | infinite-marquee (`variant` is the deprecated old name). `speed` sets the drift rate and `autoPlay` toggles motion. Loops continuously rather than paging, so it suits decorative rows more than navigable content.",
  },
  dock: {
    description:
      "A macOS-style dock where icons magnify as the pointer approaches. Use it for app launchers and playful navigation bars.",
    categories: ["navigation"],
    docs: "Named exports: Dock, DockItem. `items` take { id, label, icon, onClick?, isActive?, badge? }. `magnification` sets peak scale and `distance` the falloff radius. Pointer-driven — on touch devices it degrades to a plain icon row.",
  },
  "draggable-card-list": {
    description:
      "Reorder a list by dragging, with spring dragging and a keyboard-friendly grip. Two designs: rows in one tray, or separate cards with an icon chip. Use it for backlogs, priority lists and roadmaps. For columns, see the Kanban Board.",
    categories: ["data-display", "layout"],
    docs: "Named exports: DraggableCardList, DraggableCardItem (from draggable-card-list.tsx; the look lives in draggable-card/parts.tsx, which installs alongside). Accepts `items` ({ id, title, description, date, badge, hue, icon, linkText, linkUrl }), `variant` (list | cards, default list), `onReorder`, `title`, `subtitle`, `dragHandlePosition` (left | right) and `enableBadges`. The grip is a button: Arrow Up and Arrow Down reorder the item.",
  },
  "kanban-board": {
    description:
      "A Kanban board with drag-and-drop cards between columns, spring dragging and a keyboard-friendly grip. Use it for task boards, sprint boards and status pipelines.",
    categories: ["data-display", "layout"],
    docs: "Named exports: KanbanBoard, KanbanCardItem, KanbanColumn (from kanban-board.tsx; the look lives in kanban-board/parts.tsx and the drag engine in kanban-board/board.tsx, which install alongside). Accepts `items` ({ id, title, description, date, badge, hue, linkText, linkUrl, column }), `columns` ({ id, title }[], default To do, In progress, Done), `onReorder`, `title`, `subtitle` and `enableBadges`. A card sits in the column named by its `column`, and a moved card comes back from `onReorder` with its new `column`. The grip is a button: Arrow Up and Arrow Down reorder within a column, Arrow Left and Arrow Right move the card to the next column.",
  },
  "infrastructure-topology": {
    description:
      "A service map: sources and destinations joined to a central gateway by soft animated beams, with a metric switch and per-service status. Use it for architecture overviews, status pages and integration hubs.",
    categories: ["data-display", "layout"],
    docs: "Named export: InfrastructureTopology. Accepts `title`, `description`, `hub` ({ name, detail, icon }), `nodes` ({ id, name, detail, icon, side: in | out, status: healthy | degraded | down, values }), `metrics` ({ id, label }), `defaultMetric`, `animated`, `interactive`. Each node's `values` is keyed by metric id. Hover, focus or click a service to light its route.",
  },
  "magic-bento": {
    description:
      "A bento grid of soft cards that blur in, wash with the pointer and filter with a sliding pill switch. Use it for feature grids on a landing page.",
    categories: ["layout", "marketing"],
    docs: "Named exports: MagicBento, MagicBentoCard. Cards take `icon`, `title`, `description`, `category`, `highlight` and children for a visual; span cards with your own `col-span-*` / `row-span-*`. Pass `filters` ({ value, label }[], value `all` shows everything) to MagicBento for the pill switch. Ask the user whether they want it.",
  },
  "masonry-grid": {
    description:
      "A masonry gallery of photo and note tiles with a blur-in entrance and hover captions, plus the plain MasonryGrid layout for your own tiles.",
    categories: ["layout", "media"],
    docs: "Named exports: MasonryGallery, MasonryGrid, MasonryTile and the MasonryItem type. MasonryGallery takes `items` ({ id, category?, title, subtitle?, image?, ratio?, body?, href? }); an image makes a photo tile and a body a note tile. MasonryGrid alone is generic over your items with `renderItem`; column count and gaps come from `columnsClassName` and `gapClassName`. CSS columns fill top-to-bottom per column, so visual order differs from DOM order.",
  },
  "ribbon-drift": {
    description:
      "A hero showcase card with two angled infinite marquee ribbons, a drifting ambient gradient, central 3D artwork and a frosted promo card. Use it for sign-in side panels and launch heroes.",
    categories: ["marketing", "media", "data-display"],
    docs: "Default export: RibbonDriftBlock (also RibbonDriftCard) and the RibbonDriftProps and RibbonDriftColor types. Pass `ribbonsTop` and `ribbonsBottom` (string[]), `promo`, `image`, `badge`, `logo`, `brandName`, `speed` (seconds per pass, default 48) and `color`. Deprecated: variant=\"cross-logos\" forwards to RibbonLogos, which this item re-exports (with CrossRibbonLogos and the brand icons) and therefore installs too; use the ribbon-logos item for it.",
  },
  "ribbon-logos": {
    description:
      "Two criss-crossing marquee ribbons of brand logos over a frosted, softly drifting gradient. Use it for a trusted-by strip with presence.",
    categories: ["marketing", "media", "data-display"],
    docs: "Named exports: RibbonLogos (also CrossRibbonLogos), eleven brand icons (GoogleBrandIcon and others), defaultRibbonLogosTop, defaultRibbonLogosBottom and the RibbonBrandItem and RibbonLogosProps types. Pass `logosTop` and `logosBottom` ({ name, logo, href? }[]), `title`, `bgColor`, `angle`, `speed` (seconds per pass, default 48), `pauseOnHover`, `color` and `rounded`. Ribbons pause on hover and stand still under prefers-reduced-motion.",
  },
  "ui-ribbon-kit": {
    description:
      "The accent colour map, corner radius helper and ribbon keyframes shared by the ribbon-drift and ribbon-logos items.",
    categories: ["marketing", "media"],
    docs: "Named exports: colorMap, formatRadius, ribbonKeyframes and the RibbonDriftColor type. Not used on its own.",
  },
  "brand-bridge": {
    description:
      "An interactive integrations card where brand tiles flank a central hub with a rotating colour ring, magnetic gradient wires, glowing comets, and a reactive 2D particle field.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: BrandBridge, BRANDS, DEFAULT_BRANDS (also default-exported as BrandBridge) and the BridgeBrand & BrandBridgeProps types. Autoplay connects brands one by one in random order, pauses on hover, and stops permanently when any tile is clicked.",
  },
  "tilted-card": {
    description:
      "A card that tilts in 3D toward the pointer with a moving glare highlight. Use it to make a single feature or product card feel tactile.",
    categories: ["media", "marketing"],
    docs: "Named export: TiltedCard. Wraps arbitrary children; tune `tiltIntensity`, `glareOpacity` and `scaleOnHover`. Pointer-driven, so it is inert on touch — keep the content readable without the effect.",
  },
  "fan-stack": {
    description:
      "Overlapping cards in a tilted diagonal cascade, dealt out of one pile into place as the stack scrolls into view. Use it for a short numbered sequence — steps, phases, a three-part system.",
    categories: ["scroll", "marketing"],
    docs: "Named exports: FanStack, FanStackCard, FanStackTitle, FanStackStep, FanStackDescription, FanStackPoints, FanStackPoint, FanStackThumb (plus the FanStackTone and FanStackThumbSide types). Compose cards as children — any number works; each card's `tone` (muted | light | accent) and its thumb's `side` (right | left | top) default by position. `FanStackThumb` takes your own `<img>` or framework image as its child. Colours derive from `--primary`. The cascade is a container query: below 768px of width the cards become a CSS sticky stack, each sliding over the last (`stickyTop` clears a fixed header). The deal is scrubbed by scroll (`scrub` seconds of lag, 0 to lock it); pass `scrollerRef` when it scrolls inside a container. The deal is skipped under prefers-reduced-motion.",
  },
  "scroll-stack": {
    description:
      "Cards that stack and scale as the page scrolls, revealing each in turn. Use it for step-by-step feature walkthroughs.",
    categories: ["scroll", "marketing"],
    docs: "Named exports: ScrollStack, StackItem. `items` take { id, title, description?, content?, color?, icon? }; `depthScale` and `cardGap` tune the stack. Pass `scroller` when the page scrolls inside a container rather than the window. No runtime dependencies.",
  },
  "scroll-accordion-showcase": {
    description:
      "A scroll-linked accordion pairing expanding text steps with a synced image panel. Use it for long-form product explainers.",
    categories: ["scroll", "marketing"],
    docs: "Named export: ScrollAccordionShowcase. `displayMode` is both | text-only | image-only; items carry stepNumber, tags and an image. The open step persists via `localStorageKey`. Needs real page height to advance.",
  },
  "split-scroll-stack": {
    description:
      "A two-column scroll stack with a pinned side panel and cards that advance alongside it. Use it for feature tours that pair narrative with visuals.",
    categories: ["scroll", "marketing"],
    docs: "Named export: SplitScrollStack. `stickySide` pins left or right; `cardDepthScale` and `cardOffset` tune the stack. Driven by GSAP ScrollTrigger, so it needs real page height — it will look inert in a short container. Same family as `split-stepper`.",
  },
  "sticky-scroll-stack": {
    description:
      "A sticky section whose panels swap content as you scroll, supporting list, image, split and custom layouts. Use it for feature sections with varied content per step.",
    categories: ["scroll", "marketing"],
    docs: "Named export: StickyScrollStack. Each item sets `contentType` (list | image | split | custom) so steps need not share a shape. Uses next/image, so it needs edits outside Next.js.",
  },
  "horizontal-scroll-stack": {
    description:
      "A section that converts vertical scrolling into horizontal card movement with a progress indicator. Use it for process timelines and step sequences.",
    categories: ["scroll", "marketing"],
    docs: "Named export: HorizontalScrollStack. Items take { id, number, title, description, icon? }. Pins the section and maps scroll progress to horizontal travel, so it needs enough page height to complete — and it takes over scrolling while pinned, which is worth testing on touch.",
  },
  "video-accordion": {
    description:
      "Labelled video rails that expand on hover, tap or arrow keys to play, with an optional autoplay reel and a soft tray skin. Use it for product feature showcases and portfolio reels.",
    categories: ["media", "marketing"],
    docs: "Named exports: VideoAccordion, AccordionPanel. Panels take { id, title, description, videoSrc, posterUrl? }; `defaultActiveId` sets the initially open one, `variant` is default | tray, `autoPlay` with `autoPlayInterval` (ms) cycles the panels with a progress bar. Videos are muted until the user presses the mute toggle, load metadata only, and pause off screen. Depends on the animated icon set.",
  },
  "video-reviews": {
    description:
      "A wall of equal-size customer review tiles that play a muted video on hover, focus or tap, with the quote, stars and reviewer row staying put. Use it for testimonial and social-proof sections.",
    categories: ["media", "marketing"],
    docs: "Named exports: VideoReviews, VideoReview. Reviews take { id, name, role, quote, videoSrc, posterUrl?, avatarUrl?, rating? }. Tiles never resize: hover, keyboard focus or a tap plays that tile's video and blurs its quote away, one at a time, and pauses off screen. Videos start muted with a mute toggle on the playing tile. Missing avatars fall back to initials. Depends on the animated icon set.",
  },
  "cursor-animation": {
    description:
      "Deprecated all-in-one wrapper for the seven cursor effects. Install image-trail-cursor, label-cursor, disc-cursor, pixel-trail-cursor, name-tag-cursor, magnetic-cursor or glow-trail-cursor instead.",
    categories: ["utilities", "marketing"],
    docs: "Named and default export: CursorAnimation, which renders the matching effect from `variant` (image-trail | label | cursor | pixel-trail | name-tag | magnetic | glow-trail; `images`, `distance`, `label`, `name` and `columns` pass through). It also re-exports ImageTrailCursor, LabelCursor, DiscCursor, PixelTrailCursor, NameTagCursor, MagneticCursor and GlowTrailCursor, and therefore installs all seven. Import the per-effect files in new code.",
  },
  "image-trail-cursor": {
    title: "Image Trail Cursor",
    description:
      "Photos blur in along the pointer's path, drift along its heading and fade away, behind a soft pointer arrow. Use it on portfolio and agency heroes.",
    categories: ["utilities", "marketing"],
    docs: "Named and default export: ImageTrailCursor and the ImageTrailCursorProps type. Pass `images` (string[], eight bundled photos by default), `distance` (px of pointer travel between photos, default 96), `label` (pill text beside the pointer, default \"Explore\", empty hides it), `children` (replaces the demo content) and `className`. GSAP moves everything; mouse and pen only, and under prefers-reduced-motion the system cursor stays.",
  },
  "label-cursor": {
    title: "Label Cursor",
    description:
      "A soft pointer that opens into a pill naming whatever you hover. Use it for View, Play or Drag captions over cards and media.",
    categories: ["utilities", "marketing"],
    docs: "Named and default export: LabelCursor and the LabelCursorProps type. Put `data-cursor-label=\"View project\"` on any element inside it; the nearest ancestor with the attribute wins. Pass `children` to replace the demo content and `className` for the root. Yields to elements that set their own cursor.",
  },
  "disc-cursor": {
    title: "Disc Cursor",
    description:
      "A spring-follow dot that inverts what is under it and scales up over any element marked data-cursor-grow. Use it as a custom cursor that grows over headings and links.",
    categories: ["utilities", "marketing"],
    docs: "Named and default export: DiscCursor and the DiscCursorProps type. Put `data-cursor-grow` on any element inside it. Pass `children` to replace the demo content and `className` for the root. Yields to elements that set their own cursor.",
  },
  "pixel-trail-cursor": {
    title: "Pixel Trail Cursor",
    description:
      "Hard squares in the theme colour strike under the pointer and dissolve behind it in a blur. Use it on a playful or retro card or hero.",
    categories: ["utilities", "marketing"],
    docs: "Named and default export: PixelTrailCursor and the PixelTrailCursorProps type. Pass `columns` (squares across the frame, default 20; rows follow the height and the grid coarsens past 4200 cells), `children` and `className`.",
  },
  "name-tag-cursor": {
    title: "Name Tag Cursor",
    description:
      "A pointer with a name tag that trails a beat behind, like a shared editor. Use it on collaboration pages.",
    categories: ["utilities", "marketing"],
    docs: "Named and default export: NameTagCursor and the NameTagCursorProps type. Pass `name` (tag text, default \"Maya\"), `children` and `className`. Installs ui-animated-icons for the demo content.",
  },
  "magnetic-cursor": {
    title: "Magnetic Cursor",
    description:
      "A dot that opens into a frame around any element marked data-cursor-magnet and pulls that element toward the pointer. Use it on buttons and links.",
    categories: ["utilities", "marketing"],
    docs: "Named and default export: MagneticCursor and the MagneticCursorProps type. Put `data-cursor-magnet` on any element inside it; the element leans about a third of the way toward the pointer and springs back. Pass `children` and `className`.",
  },
  "glow-trail-cursor": {
    title: "Glow Trail Cursor",
    description:
      "A tapering comet of soft dots chases the pointer, each following the one before it, and fades to nothing. Use it on dark, atmospheric heroes.",
    categories: ["utilities", "marketing"],
    docs: "Named and default export: GlowTrailCursor and the GlowTrailCursorProps type. Pass `children` to replace the demo content and `className` for the root.",
  },
  "ui-cursor-stage": {
    description:
      "The rounded stage, pointer watcher and arrow shared by the seven cursor items.",
    categories: ["utilities"],
    docs: "Named exports: CursorStage, watchPointer, Arrow, ArrowLayer, the shadow constants and the LayerProps and Point types. Not used on its own.",
  },
  "ui-fluid-glass-slider": {
    description:
      "A glass-morphism slide viewer with fluid GSAP transitions between panels. Use it for hero galleries with a soft, liquid feel.",
    categories: ["media"],
    docs: "Named export: FluidGlassSlider. Slides take { id, image, title, subtitle }. Installs standalone with no registry dependencies — not even `utils`.",
  },
  "fleet-map": {
    description:
      "A live fleet tracking view pairing a map with a searchable vehicle list and status filters, on the vector map used by the Map blocks or on Leaflet. Use it for logistics and delivery dashboards.",
    categories: ["maps", "data-display"],
    docs: "Named exports: FleetTracker, Vehicle. `fleetData` take { id, location, lat, lng, status, speed? } with status active | idle | maintenance. `variant` is `maplibre` (default, vector map), `default` or `minimal` (Leaflet). **Import Leaflet's CSS yourself** — `import \"leaflet/dist/leaflet.css\"` — or the map renders as broken tiles. Leaflet touches `window`, so load it client-side only.",
  },
  "maps": {
    title: "Maps",
    description:
      "Deprecated: replaced by the store-locator, property-map, route-map, dispatch-map, coverage-map, heat-map and incident-map items. A thin wrapper that maps the old `variant` values onto them.",
    categories: ["maps", "data-display"],
    docs: "Default export: Maps. Deprecated. Pass `variant` (route-planner | property-listings | live-tracking | store-locator | fleet-dispatch | coverage-zones | heatmap | incident-monitor) and it renders the matching new component. Install the one you need directly instead.",
  },
  "store-locator": {
    description:
      "A store finder with a type filter, a searchable-feeling list and a MapLibre map that fly to each other. Use it for pickup points, branches, lockers and service centres.",
    categories: ["maps", "data-display"],
    docs: "Default export: StoreLocator (also DEFAULT_STORES and the Store type). `stores` take { id, name, category, address, distance?, hours?, open?, lngLat: [lng, lat] }; the filter tabs come from `category`. Uses OpenFreeMap tiles, so no API key. Props: `color`, `center`, `zoom`, `height` (md and up), `lightStyleUrl`, `darkStyleUrl`, `onItemClick`. The locate button asks the browser for position and falls back to `center`.",
  },
  "neighborhood-map": {
    description:
      "A neighborhood explorer map with a floating search pill, 6-category picker, scrollable nearby places list, place detail card, and a dotted walking/driving ETA route.",
    categories: ["maps", "data-display"],
    docs: "Named exports: NeighborhoodMap, DEFAULT_NEIGHBORHOOD_PLACES, and the NeighborhoodMapProps, NeighborhoodPlace, NeighborhoodCategory and NeighborhoodCategoryId types. Accepts `anchor`, `address`, `places`, `placeholder`, `zoom`, `height`, `lightStyleUrl`, `darkStyleUrl`, and `className`.",
  },
  "property-map": {
    description:
      "A real-estate map with price-pill markers, a type filter and a saved-listing card. Use it for rentals, sales and any price-tagged map search.",
    categories: ["maps", "data-display"],
    docs: "Default export: PropertyMap (also DEFAULT_PROPERTIES and the Property type). `properties` take { id, price, title, neighborhood, specs, kind, lngLat: [lng, lat] }; `price` is shown as given. Props: `color`, `center`, `zoom`, `height`, `lightStyleUrl`, `darkStyleUrl`, `onItemClick`. Saving a listing is local state; wire it up through `onItemClick` if you need to persist.",
  },
  "route-map": {
    description:
      "A route on a map with stop markers, an ETA card and an optional live courier moving along the path. Use it for delivery tracking and trip previews.",
    categories: ["maps", "data-display"],
    docs: "Default export: RouteMap (also DEFAULT_ROUTE_STOPS, DEFAULT_ROUTE_PATH, RouteStop). `stops` take { id, label, detail?, lngLat }; `path` is the ordered [lng, lat] line from origin to destination. `live` animates a courier along it (about 40 s a loop, still under reduced motion); without it the planned route shows. `durationMin` drives the ETA text. The path is yours to supply: fetch it from a routing API.",
  },
  "dispatch-map": {
    description:
      "A dispatch view of vehicle units with status filters and a unit card. Use it for couriers, field crews and regional logistics.",
    categories: ["maps", "data-display"],
    docs: "Default export: DispatchMap (also DEFAULT_UNITS and the DispatchUnit, UnitStatus types). `units` take { id, label, driver, status: 'en-route' | 'delivering' | 'loading' | 'idle', etaMin?, lngLat }; `route` is an optional corridor line. Positions are as given: update `units` to move them. For a searchable vehicle list beside the map, use fleet-map.",
  },
  "coverage-map": {
    description:
      "Service-area polygons with capacity badges and a tile per zone. Use it for delivery zones, coverage areas and regional capacity.",
    categories: ["maps", "data-display"],
    docs: "Default export: CoverageMap (also DEFAULT_ZONES and the CoverageZone type). `zones` take { id, name, capacity (0 to 100), color (hex), polygon: [lng, lat][] } with the ring closed (first point repeated). Selecting a zone frames it. Props: `color`, `center`, `zoom`, `height`, `lightStyleUrl`, `darkStyleUrl`, `onItemClick`.",
  },
  "heat-map": {
    description:
      "A density heat layer with tabs for time periods and a low-to-high legend. Use it for demand, pickups, footfall and activity hotspots.",
    categories: ["maps", "data-display"],
    docs: "Default export: HeatMap (also DEFAULT_HEAT_LAYERS and the HeatLayer, HeatPoint types). `layers` take { id, label, points: { lngLat, intensity: 0 to 1 }[] }; one tab per layer, and a single layer hides the tabs. `unit` names what is counted. The ramp starts from `color` and warms to amber and red; `color` must be a hex value.",
  },
  "incident-map": {
    description:
      "An incident map that merges nearby alerts into numbered bubbles, with severity filters. Use it for operations monitoring and alert dashboards.",
    categories: ["maps", "data-display"],
    docs: "Default export: IncidentMap (also DEFAULT_INCIDENTS and the Incident, IncidentSeverity types). `incidents` take { id, title, severity: 'critical' | 'warning' | 'info', time, lngLat }. Nearby points merge on screen (about 64 px) and split as you zoom; a bubble takes the colour of its worst incident. `time` is shown as given.",
  },
  "world-map": {
    description:
      "A choropleth world map colouring countries by metric, with fill and dot variants. Use it for geographic analytics and regional breakdowns.",
    categories: ["maps", "data-display"],
    docs: "Named exports: DataMaps, DataPoint. `dataPoints` take { id, name, active, new, color?, flag? } keyed by country id; `variant` is fill | dots, with `center` and `zoom` for the initial view. **Import Leaflet's CSS yourself** and supply your own GeoJSON. Uses next/image, so it needs edits outside Next.js.",
  },
  "qr-code-generator": {
    description:
      "A QR code renderer with square, rounded and dot patterns, a centre logo and a blur-in reveal. Use it for sharing links, tickets and pairing codes.",
    categories: ["utilities"],
    docs: "Named export: QrCodeGenerator. `value` is the encoded string; `level` is L | M | Q | H (default M) and is applied as given, so the scanned text equals `value`. `shape` is square | rounded | dots, `logo` is an image URL that is cut out of the centre (it lifts L and M to Q), `animate` plays the blur-in. Keep `bgColor` and `fgColor` high-contrast or scanners will fail. Renders SVG using uqr.",
  },
  "qr-code-studio": {
    description:
      "A QR code studio with link, text, Wi-Fi and contact tabs, pattern, colour and logo controls, and PNG, SVG and copy actions. Use it where users make their own codes.",
    categories: ["utilities"],
    docs: "Named export: QrCodeStudio. Props: `defaultType` (link | text | wifi | contact), `defaultUrl`, `className`. Wi-Fi codes use the WIFI: payload and contacts a vCard 3.0, which phone cameras open natively. The code takes the theme primary colour. The preview sits on a white plate on purpose so exports stay scannable in dark mode. Built on QrCodeGenerator.",
  },
  "qr-code-reader": {
    description:
      "A soft drop zone that reads a QR code from a dropped, browsed or pasted image, then shows the text with copy and open actions. Use it for import and check-in flows.",
    categories: ["utilities"],
    docs: "Named export: QrCodeReader. `onRead` fires with the decoded string once per successful read. It reads still images only (no camera), entirely in the browser via jsQR, and shows copy and open actions (open only for http and https text). The component calls the latest `onRead`, so an inline handler is fine.",
  },


  // ---- Shared primitives (src/components/custom/ui) ----
  // accordion / avatar / badge / button / sheet / slider are derived from
  // shadcn/ui (MIT, Copyright (c) 2023 shadcn). See THIRD-PARTY-NOTICES.md.
  // The attribution is repeated in each item's `docs` so it reaches the
  // consumer at install time, not only in a file in our repo.
  "ui-logo-plate": {
    description:
      "A round plate for a brand logo: an image URL or any node, or the title's initials on a stable colour. Install it for your own logo rows and orbits.",
    categories: ["utilities"],
    docs: "Named export: LogoPlate. Props: title, logo (string URL or node, optional), className for the size (size-10). Without a logo it shows initials on a hue derived from the title.",
  },
  "ui-liquid-fill": {
    description:
      "Liquid poured into a button as its done state: a level that surges and settles, two drifting waves that calm down, and a check that draws itself. Install it only for your own success buttons.",
    categories: ["utilities"],
    docs: "Named exports: LiquidFill, LiquidCheck. Place LiquidFill inside a relative, overflow-hidden parent and set the liquid colour with a text-* class; it runs once when it mounts, so mount it when the state becomes done.",
  },
  "ui-liquid-glass": {
    description:
      "The liquid glass surface behind the glass variants: an SVG refraction filter, a background layer and a wrapper. Install it only if you want the effect on your own elements.",
    categories: ["utilities"],
    docs: "Named exports: LiquidGlassWrapper, LiquidGlassBackground, LiquidGlassSvgFilter. Render LiquidGlassSvgFilter once on the page so the wrappers can reference its filter.",
  },
  "ui-accordion": {
    description:
      "The Radix-backed accordion primitive that the higher-level Accordion block composes. Install it only if you want the unstyled base directly.",
    categories: ["utilities"],
    docs: "Named exports: Accordion, AccordionItem, AccordionTrigger, AccordionContent. This is the internal primitive — most projects want the `accordion` item instead. Derived from shadcn/ui (MIT, Copyright (c) 2023 shadcn).",
  },
  "ui-avatar": {
    description:
      "The Radix avatar primitive with image and fallback slots. Used for user representation in the chat, support and dashboard blocks.",
    categories: ["utilities"],
    docs: "Named exports: Avatar, AvatarImage, AvatarFallback. Derived from shadcn/ui (MIT, Copyright (c) 2023 shadcn).",
  },
  "ui-map-kit": {
    description:
      "The shared MapLibre building blocks behind the map components: a lazy map canvas, React markers, line and heat layers, zoom controls and the sliding pill filter. Used by the library's maps.",
    categories: ["maps", "utilities"],
    docs: "Named exports: MapCanvas, MapMarker, MapLine, MapFit, MapControls, PillTabs, BlurIn, Dot, useGeoLayer, useMapCamera, useMapMoved, resolveAccent, withAlpha and the surface class constants. Parts must render inside MapCanvas, which mounts them once the basemap style has loaded. Needs `maplibre-gl`; tiles come from OpenFreeMap (no key).",
  },
  "ui-audio-kit": {
    description:
      "The audio engine behind the designed audio players: one hook that owns the audio element, a Web Audio loudness analyser with a safe fallback, a slider helper and a fit-to-width scaler.",
    categories: ["utilities"],
    docs: "Named exports: useAudioPlayer, useFrameLoop, sliderProps, useFitScale, formatTime, clamp, approach and the AudioTrack and Sample types. `useAudioPlayer({ src, loop, onEnded })` returns the props to spread on an <audio>, playback state, seek, skip, volume, mute, `setBass` (dB) and `sample(count)` for per-frame loudness. The analyser only attaches once the file has loaded with CORS, so a file without headers plays normally and `sample` returns a synthesised level instead of silence.",
  },
  "ui-animated-icons": {
    description:
      "The Lucide icon set with a short motion on each icon, played when its button, link or tab is hovered or focused. Used by the library's components in place of static icons.",
    categories: ["utilities"],
    docs: "Named exports: one component per icon (ChevronDownIcon, CheckIcon, BellIcon …), plus the IconProps and IconComponent types. They take the same props as a Lucide icon (size, strokeWidth, color, className) plus `animated` (default true) and `animateOnMount`. Motion runs on the Web Animations API, so it adds no npm package and works inside GSAP and Motion components alike; it stands still under prefers-reduced-motion. To add an icon, copy its node list from lucide-react into a defineIcon() call.",
  },
  "ui-process-kit": {
    description:
      "Shared parts of the process family: the step data shape, accent colour resolver, the animated section heading with its hand-drawn underline, the Tray and well surfaces, and reduced-motion and in-view hooks. Installed with Arc Process, Process Timeline and Process Stepper.",
    categories: ["utilities"],
    docs: "Named exports: ProcessHeading, ProcessStep, ProcessIcon, ProcessHighlightShape, resolveProcessColor, PROCESS_COLOR_PRESETS, PROCESS_TRAY, PROCESS_SURFACE, PROCESS_WELL, PROCESS_KEYFRAMES, usePrefersReducedMotion and useInView. Parts read their accent from the --process-accent CSS variable.",
  },
  "ui-dashboard-kit": {
    description:
      "Shared parts of the dashboard items: a card with header and loading, empty and error states, a stat tile, icon chip and round icon button, hatch textures, hatched bars, semi and tick gauges, a heatmap, mini and area charts, barcode bars, striped progress, a card face, a route card with its step timeline, a flag badge and locale-aware money, percent and date helpers.",
    categories: ["data-display"],
    docs: "Not used on its own: the dashboard items import it. Named exports: DashCard, StatTile, IconChip, RoundIconButton, HatchPattern, hatchBackground, HatchedBarChart, SemiGauge, TickGauge, Heatmap, MiniChart, AreaLineChart, BarcodeBars, StripedProgress, CreditCard, RouteCard, StepTimeline, TickRings, FlagBadge, Money, Percent, formatCurrency, formatNumber, formatPercent, formatDate and useControllableState. Every label, number and series arrives as a prop; sizes follow the container with container queries.",
  },
  "ui-dashboard-menus": {
    description:
      "The top-bar menus the dashboard items share: an account popover with a face, plan chip and entries, a notifications popover with tabs, and a search dialog that opens the nested command palette from the trigger you draw.",
    categories: ["data-display"],
    docs: "Not used on its own: the dashboard items import it. Named exports: DashboardAccountMenu (user, items, onSelect), DashboardNotifications (tabs, onOpenItem), DashboardSearch (render prop with open and ref), TopActionMenu (gives a top-bar button the menu its id calls for) and DEFAULT_ACCOUNT_ITEMS.",
  },
  "ui-wallet-parts": {
    description:
      "Shared parts of the wallet family: a face with initials on a stable hue, a sliding option switch, a labelled text field, amount helpers, a liquid submit button, the success view of a dialog, and the Tray, well and focus class strings. Installed with Wallet Stack, Wallet Balance and Wallet Pots.",
    categories: ["utilities"],
    docs: "Named exports: WalletFace, WalletSwitch (options, value, onChange, label: a radiogroup with one gliding pill), WalletField (a labelled input in a well with prefix, trailing and error), currencySymbol, parseAmount, WalletSubmit (validate, onCommit plus LiquidFillButton props) with useWalletResult, WalletSuccess (title, description, details, buttons as children), WALLET_TRAY, WALLET_WELL, WALLET_WELL_BUTTON, WALLET_LIQUID_PRIMARY, WALLET_LIQUID_WELL and WALLET_FOCUS.",
  },
  "ui-graph-kit": {
    description:
      "Shared parts of the user graphs: a face with an initials fallback and a status dot, the accent colour variables, the Tray and well surfaces, and the connector with its travelling light. Installed with UserGraph, UserFlowGraph and UserOrgGraph.",
    categories: ["utilities"],
    docs: "Named exports: GraphFace, GraphLink, accentVars, GRAPH_KEYFRAMES, TRAY, WELL, WELL_DEEP and the GraphStatus type. Render GRAPH_KEYFRAMES in a <style> tag once per graph; GraphLink draws a connector inside an <svg> and expects pathLength-based dashes from those keyframes.",
  },
  "ui-mockup-picker": {
    description:
      "A model dropdown with two sliding pills: a faint one that follows the pointer and a lighter one resting on the chosen option. Used by the mobile-mockup gallery to switch devices.",
    categories: ["utilities"],
    docs: "Named export: MockupPicker (plus MockupPickerOption and MockupPickerProps). Pass `options` ({ value, label, note? }[]), `value` and `onChange`; `label` names the control for assistive tech. Arrow keys, Home, End, Enter and Escape work, an outside press closes, and the list blurs in. Uses `useHoverPill` from `@/lib/animate` and ui-animated-icons. No animation library.",
  },
  "ui-mockup-screens": {
    description:
      "Three app screens that fill a device mockup: a wallet (WalletScreen), a fitness view (HealthScreen) and a tablet dashboard (DashboardScreen). Each blurs its parts in top to bottom.",
    categories: ["utilities"],
    docs: "Named exports: WalletScreen, HealthScreen, DashboardScreen. Each fills its frame (h-full w-full), takes an optional `className`, uses a fixed type scale and the ui-animated-icons set, and skips its motion under prefers-reduced-motion. Pair with the mobile-mockup frames.",
  },
  "ui-badge": {
    description:
      "A small status label primitive with CVA-driven variants. Used internally by pricing blocks.",
    categories: ["utilities"],
    docs: "Derived from shadcn/ui (MIT, Copyright (c) 2023 shadcn).",
  },
  "ui-button": {
    description:
      "A minimal CVA button primitive with Radix Slot support for `asChild`. Used internally by the Calendar and pricing blocks.",
    categories: ["utilities"],
    docs: "This is the internal primitive, not the main `button` item. Prefer `button` unless you specifically need the Slot-based base. Derived from shadcn/ui (MIT, Copyright (c) 2023 shadcn).",
  },
  "ui-sheet": {
    description:
      "The Radix dialog-based sheet primitive that slides in from a screen edge. Used for drawers and mobile navigation panels.",
    categories: ["utilities"],
    docs: "Named exports: Sheet, SheetTrigger, SheetContent, SheetHeader, SheetFooter, SheetTitle, SheetDescription. Derived from shadcn/ui (MIT, Copyright (c) 2023 shadcn).",
  },
  "ui-slider": {
    description:
      "The Radix slider primitive used by pricing blocks for usage-based tier selection.",
    categories: ["utilities"],
    docs: "Derived from shadcn/ui (MIT, Copyright (c) 2023 shadcn).",
  },
  "ui-card": {
    description:
      "The card surface primitive that other blocks compose.",
    categories: ["utilities"],
    docs: "NOTE: installs to components/ui/card.tsx and will overwrite a shadcn `card` already present. Review before installing into an existing project.",
  },
  reviews: {
    description:
      "Deprecated: the original all-in-one reviews file. It forwards ReviewsBlock's variant values to the five reviews items (reviews-marquee, reviews-stacked, reviews-logo-carousel, reviews-loom, reviews-switcher) and re-exports them, so old imports keep working for one release. Install the one you use instead.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsBlock (default), ReviewsMarquee, ReviewsStacked, ReviewsLogoCarousel, ReviewsLoom, ReviewsSwitcher and the ReviewItem, ReviewsVariant and ReviewsProps types. `variant` is up-down-vertical-marquee (default) | stacked-carousel | logo-carousel | testimonial-loom | interactive-testimonial-switcher | testimonial-switcher; both switcher values render ReviewsSwitcher. Import the per-layout files in new code.",
  },
  "reviews-marquee": {
    description:
      "Four columns of review cards scrolling up and down, with a client testimonials badge and heading. Use it for a lively wall of short quotes.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsMarquee and the ReviewsMarqueeProps and ReviewItem types. Pass `reviews` ({ id, name, role, avatar?, rating, content }[]; sample reviews when omitted), `title`, `subtitle`, `marqueeSpeed` (seconds per loop, default 100) and `className`. Columns pause on hover. No animation library.",
  },
  "reviews-stacked": {
    description:
      "Portrait review cards stacked in 3D that roll forward on a spring, with arrows and autoplay. Use it for three to five featured quotes.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsStacked and the ReviewsStackedProps and ReviewItem types. Pass `reviews`, `title`, `subtitle`, `autoSlide` (default true), `autoSlideInterval` (ms, default 4000) and `className`. Motion is a spring-driven CSS transform; no animation library.",
  },
  "reviews-logo-carousel": {
    description:
      "A row of company logo tabs; pick one and its quote card swaps in beside a portrait. Use it for testimonials tied to known customers.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsLogoCarousel and the ReviewsLogoCarouselProps and ReviewItem types. Pass `reviews` (each with `company` and an optional `logo` node), `title`, `subtitle`, `marqueeSpeed` (seconds per loop, default 100) and `className`. No animation library.",
  },
  "reviews-loom": {
    description:
      "A 3D envelope that opens, slides a ruled testimonial letter out and settles it on the front with a postmark. Use it for a few personal testimonials.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsLoom and the ReviewsLoomProps and ReviewItem types. Pass `reviews` (each can add `highlight`), `autoSlide` (default true), `marqueeSpeed` (default 100) and `className`. Four envelope stages play in turn and a mini envelope per review picks one. No animation library.",
  },
  "reviews-switcher": {
    description:
      "A spotlight testimonial card with a thumbnail row, a swipeable quote and an optional video play modal. Use it when some testimonials are videos.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsSwitcher and the ReviewsSwitcherProps and ReviewItem types. Pass `reviews` (each can add `duration` and `videoUrl`; sample reviews when omitted), `title`, `subtitle` and `className`. Drag or click to switch; a review with `videoUrl` opens a modal player. No animation library.",
  },
  "reviews-editorial": {
    description:
      "A square portrait that slides in beside a large quote whose lines arrive out of order, with a preview of the next story. Use it for a few long, editorial quotes.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsEditorial and the ReviewsEditorialProps and ReviewItem types. Pass `reviews` ({ id, name, role?, avatar?, rating, content }[]; sample reviews when omitted), `label` (the small text under the portrait) and `className`. Prev and next buttons, dots and a next-story preview step through the list. Taken from a template on this site, rebuilt on theme tokens. No animation library.",
  },
  "reviews-counter": {
    description:
      "A three-line quote with a 01/05 counter, a stack of grayscale faces that name themselves on hover and a tall portrait. Use it for a refined agency or studio page.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsCounter and the ReviewsCounterProps and ReviewItem types. Pass `reviews` ({ id, name, role?, avatar?, rating, content }[]; sample reviews when omitted), `title` and `caption` and `className`. Prev and next buttons step through the list. Taken from a template on this site, rebuilt on theme tokens. No animation library.",
  },
  "reviews-chamfer": {
    description:
      "A portrait cut with a chamfered corner, a large quote, pagination dots and two headline numbers worked out from the reviews. Use it for a fashion or product brand.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsChamfer and the ReviewsChamferProps and ReviewItem types. Pass `reviews` ({ id, name, role?, avatar?, rating, content }[]; sample reviews when omitted), no other props and `className`. A next button and dots step through the list; the average rating and review count are computed from `reviews`. Taken from a template on this site, rebuilt on theme tokens. No animation library.",
  },
  "reviews-atelier": {
    description:
      "A small square portrait with a pill arrow, a large quote that arrives line by line and a quiet proof row with a face stack. Use it for a minimal studio page.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsAtelier and the ReviewsAtelierProps and ReviewItem types. Pass `reviews` ({ id, name, role?, avatar?, rating, content }[]; sample reviews when omitted), `proof` (the line next to the face stack) and `className`. Pill arrows step through the list. Taken from a template on this site, rebuilt on theme tokens. No animation library.",
  },
  "reviews-arc": {
    description:
      "Three cards on a tilted arc: the middle one leads and arrows or a tap on a neighbour slide the next in. Use it for consumer and service brands.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsArc and the ReviewsArcProps and ReviewItem types. Pass `reviews` ({ id, name, role?, avatar?, rating, content }[]; sample reviews when omitted), `title` and `subtitle` and `className`. Arrows, a tap on a side card, or Enter on it move the arc; on small screens long quotes fold behind See more. Taken from a template on this site, rebuilt on theme tokens. No animation library.",
  },
  "reviews-stagger": {
    description:
      "Soft cards in a slow right-to-left loop with every other card dropped lower. Pauses on hover. Use it as a quiet row of proof under a headline.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsStagger and the ReviewsStaggerProps and ReviewItem types. Pass `reviews` ({ id, name, role?, avatar?, rating, content }[]; sample reviews when omitted), `title` and `duration` (seconds per loop, default 40) and `className`. A CSS loop; it pauses on hover or focus and scrolls by hand under reduced motion. Taken from a template on this site, rebuilt on theme tokens. No animation library.",
  },
  "reviews-inset": {
    description:
      "Full review cards, one per customer, drifting upward like a marquee (hover to pause), each with the review in a soft well and a result chip. Use it for many reviews beside a heading and an average rating.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsInset and the ReviewsInsetProps and ReviewItem types. Pass `reviews` ({ id, name, role, avatar?, rating, content, title?, metric?, verified? }[]; sample reviews when omitted), `title`, `subtitle`, `speed` (pixels per second, default 28) and `className`. Every card is fully shown; the list drifts upward in a CSS loop and pauses on hover or focus. Under reduced motion it stops and scrolls by hand. Built on the Accordion inset look, with the animated icons, no animation library.",
  },
  "reviews-spotlight": {
    description:
      "One large quote at a time with the result the customer got beside it, and a rail of faces whose active pill fills as the timer runs. Use it for a few strong results-led quotes.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsSpotlight and the ReviewsSpotlightProps and ReviewItem types. Pass `reviews` (each can add `metric` { value, label }), `title`, `subtitle`, `autoSlide` (default true), `autoSlideInterval` (ms, default 7000) and `className`. Autoplay pauses on hover and focus and is off under reduced motion; the rail is a tablist with arrow-key support. Quotes stack in one grid cell so the height never jumps. No animation library.",
  },
  "reviews-bento": {
    description:
      "A bento wall of mixed tiles: a large featured quote, the average rating with faces, a result stat and short quotes. Use it for a landing page proof section.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsBento and the ReviewsBentoProps and ReviewItem types. Pass `reviews`, `title`, `subtitle`, `totalReviews` (the count shown on the rating tile when it is larger than reviews.length) and `className`. The first review fills the featured tile, the first other review with a `metric` fills the stat tile, and the next four fill the quote tiles. No animation library.",
  },
  "reviews-guest-favorite": {
    description:
      "A laurel-framed guest favorite rating showcase with 5-to-1 overall rating distribution bars and a 6-category breakdown row.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsGuestFavorite and the ReviewsGuestFavoriteProps, RatingDistributionItem, RatingCategoryItem and GuestFavoriteIconName types. Pass `rating`, `title`, `subtitle`, `distribution` (levels 5 down to 1 with percentage), `categories` (label, score and built-in icon key or custom React node), `showLaurel` and `className`. No animation library.",
  },
  "reviews-summary": {
    description:
      "A product-page review block: the average, a bar per star level that filters the list, a sliding sort control and review rows with a helpful vote. Use it where buyers decide.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsSummary and the ReviewsSummaryProps and ReviewItem types. Pass `reviews` (each can add `title`, `date` as YYYY-MM-DD, `verified` and `helpful`), `title`, `listHeight` (default 28rem, the review list scrolls inside it) and `className`. The bars count whole-star ratings from `reviews` and filter on press; sort is Newest, Most helpful or Highest; a helpful vote is local state, wire it to your API if you store votes. Composed from the pill-tabs item. No animation library.",
  },
  "reviews-wall": {
    description:
      "A masonry wall of posts and reviews from X, LinkedIn and the web, with linked cards and a show more button. Use it for a wall of love.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewsWall, DEFAULT_POSTS and the ReviewsWallProps, ReviewPost and ReviewPostSource types. Posts take { id, name, message, source? (x | linkedin | web), handle?, avatar?, rating?, url?, profile? }; only id, name and message are required and a card drops the row it has no data for. `highlight` bolds a word wherever a message mentions it, `initialCount` (default 6) sets how many show before Show more. With `url` the whole card opens the post; URLs in a message become links, and @mentions on X posts link to x.com. Composed from the shared review-parts item. No animation library.",
  },
  "ui-review-parts": {
    description:
      "The surfaces, Face, Stars, blur-in Reveal and heading shared by the newer reviews items.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: REVIEW_TRAY, REVIEW_SURFACE, Face, Stars, Reveal, ReviewsIntro and initialsOf. Not used on its own: the reviews-* items import it.",
  },
  "ui-review-item": {
    description:
      "The review shape, its sample data, the review card and the section heading shared by the reviews items.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: ReviewItem, DEFAULT_REVIEWS, ReviewCard and ReviewsHeading. Not used on its own: the reviews-* items import it.",
  },
  "ui-review-swap": {
    description:
      "The blur swap motion shared by the stacked and logo review carousels: keyframes, easing curves and the useWaitSwap hook.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: EASE_OUT, EXPO_OUT, SWAP_KEYFRAMES, SwapMotion and useWaitSwap. Not used on its own: reviews-stacked and reviews-logo-carousel import it.",
  },
  "particle-canvas": {
    description:
      "A text-to-particle canvas: your text rasterised into thousands of dots that scatter from the pointer and spring back. Use it for a hero word that reacts to the cursor or touch.",
    categories: ["media", "data-display"],
    docs: "Named exports: ParticleCanvas (default) and the ParticleCanvasProps type. Props: content, particleSize, particleGap, speed, interactive, color (a preset name, hex or CSS colour), backgroundColor, fontSize, fontFamily and className. Rasterises the text on an offscreen canvas with a rAF physics loop. Deprecated: variant=\"wordmark-glow\" forwards to WordmarkGlowCanvas, which this item re-exports and therefore installs too; use the wordmark-glow-canvas item for it.",
  },
  "wordmark-glow-canvas": {
    description:
      "A giant bottom-anchored wordmark in the theme colour whose letters rise on scroll, with a glow inside the letters that follows the pointer. Use it along the bottom of a page or footer.",
    categories: ["media", "data-display"],
    docs: "Named exports: WordmarkGlowCanvas and the WordmarkGlowProps type. Props: content (default \"AlgorizeTech\"), color (a preset name, hex or CSS colour; default the theme primary), className and style. DOM text, not a canvas: the text scales to the container width between 16px and 340px, letters spring in one by one on scroll and stand still under prefers-reduced-motion.",
  },
  "split-flap": {
    title: "Split-Flap Display",
    description:
      "An authentic, physics-driven Split-Flap Display component simulating retro-mechanical flap cards, 3D perspective flips, and synthesized click sounds in three skins (soft, ivory, flip clock) that follow the theme primary colour, plus a live clock mode.",
    categories: ["data-display", "media"],
    docs: "Named exports: SplitFlap, SPLIT_FLAP_CHARSET. Default export: SplitFlap. Variants: soft | ivory | flip-clock. `clock` shows the live local time with seconds. Characters follow --primary unless `color` is set. Features 3D mechanical rotateX animation, Web Audio API sound generator, and responsive size presets.",
  },
  "top-destinations": {
    title: "Top Destinations",
    description:
      "A dual-row scroll-driven destination showcase with opposite-direction scroll-scrubbed parallax travel, full-bleed photography, and interactive hover details.",
    categories: ["marketing", "data-display", "scroll"],
    docs: "Named exports: TopDestinations, TopDestinationsCard, DEFAULT_DESTINATIONS (plus DestinationItem type). Accepts items array or row1Items/row2Items, scrollOffset, and scrollerRef.",
  },
  "destination-bento": {
    title: "Destination Bento",
    description:
      "A bento grid of destination photos with frosted-glass info panels (name, location, price per person), a sliding category filter, a save heart on every card and a primary-colour stat banner with an Explore button.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: DestinationBento (also default), DEFAULT_DESTINATION_BENTO_ITEMS and the DestinationBentoItem and DestinationBentoProps types. Props: items (id, title, location, image, category, price, priceNote, rating, duration, href), eyebrow, title, subtitle, showFilters, allLabel, defaultCategory, defaultSaved (ids), statValue, statLabel, actionLabel, actionHref, onAction, onItemClick, onSaveChange, linkComponent, imageComponent. The grid shows the first four items of the chosen category. CSS only for motion; no animation library.",
  },
  "falling-tags": {
    title: "Falling Tags",
    description:
      "A physics playground where tags float, fall under gravity, collide and can be grabbed and thrown, in three looks: soft, tinted and solid.",
    categories: ["marketing", "data-display"],
    docs: "Named exports: FallingTagsBlock (default), FallingTagItem, FallingTagVariant. `variant` is soft | tinted | solid; `tags` takes strings or { id, label, icon, hue, bg, text, className }; gravity, bounce, friction, hoverDuration and height tune the arena; `showControls` adds Drop again, Scatter and Float.",
  },
  "designs-toolkit": {
    title: "Designs Toolkit",
    description:
      "A pinned resource toolkit grid featuring authentic 3D pushpins, staggered cards, brand icon badges, and connected corkboard path lines. Installs both boards; use designs-toolkit-grid or roadmap-board to take just one.",
    categories: ["marketing", "data-display"],
    docs: "Deprecated wrapper. Named exports: DesignsToolkitBlock (default; `variant` grid | roadmap), ToolkitItem. Prefer designs-toolkit-grid or roadmap-board.",
  },
  "designs-toolkit-grid": {
    title: "Designs Toolkit Grid",
    description:
      "A pinned resource corkboard: staggered cards with glossy 3D pushpins, brand badges and bold numbering, joined by dashed paths. Use it for a curated list of tools or resources.",
    categories: ["marketing", "data-display"],
    docs: "Named export: DesignsToolkitGrid (plus the brand logos and item sets such as DribbbleLogo and CREATIVE_TOOLKIT_ITEMS). `items` are ToolkitItem[] ({ number, title, description, icon, accentColor, pinColor, onClick }, from ui-pin-board); `showDashedLine`, `showGrid` and `showLines` toggle the decoration; `animated`, `autoStartOnView` and `animationDuration` control the card emergence.",
  },
  "roadmap-board": {
    title: "Roadmap Board",
    description:
      "A winding roadmap of pinned cards on an alternating S-curve with notebook ruled lines and a closing partner note. Use it for steps, milestones or a process that reads as a path.",
    categories: ["marketing", "data-display"],
    docs: "Named export: RoadmapBoard (plus ROADMAP_TOOLKIT_ITEMS). `items` are ToolkitItem[] (from ui-pin-board), five fit the path; `footerNote` ({ avatar?, text?, highlightText? }) is the closing badge; `showDashedLine` and `showLines` toggle the path and ruled lines; `animated`, `autoStartOnView` and `animationDuration` control the sequence.",
  },
  "ui-pin-board": {
    description:
      "The ToolkitItem and FooterNote types and the reveal helpers shared by the designs-toolkit-grid and roadmap-board items. Installs with them; you rarely add it yourself.",
    categories: ["data-display"],
    docs: "Named exports: ToolkitItem, FooterNote, SOFT, NO_MOTION, reveal, pinDrop, usePostMount.",
  },
  "solar-snapshot-hero": {
    title: "Solar Snapshot Hero",
    description:
      "A lightweight interactive hero section featuring a pointer-following sun orb, animated action buttons, an avatar stack, and a click-to-capture Polaroid screenshot stack in the bottom-right where each captured frame auto-clears after 10 seconds.",
    categories: ["marketing", "layout", "media"],
    docs: "Named exports: SolarSnapshotHero (default), DEFAULT_SOLAR_AVATARS, SolarSnapshotItem, and SolarSnapshotHeroProps.",
  },
};

