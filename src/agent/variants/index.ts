import { agentGraph } from "./agent-graph";
import { audioPlayer } from "./audio-player";
import { authForms } from "./auth-forms";
import { componentWall } from "./component-wall";
import { counterSection } from "./counter-section";
import { ctaSection } from "./cta-section";
import { dashboard } from "./dashboard";
import { faqSection } from "./faq-section";
import { sidebar } from "./sidebar";
import { fileUpload } from "./file-upload";
import { footer } from "./footer";
import { hero } from "./hero";
import { loader } from "./loader";
import { newsletter } from "./newsletter";
import { notFound } from "./not-found";
import { pricing } from "./pricing";
import { productDetails } from "./product-details";
import { profilePage } from "./profile-page";
import { reviews } from "./reviews";
import { scrollStack } from "./scroll-stack";
import { supportDashboard } from "./support-dashboard";
import { videoPlayer } from "./video-player";
import { waitlist } from "./waitlist";
import { tabs } from "./tabs";
import { accordion } from "./accordion";
import { card } from "./card";
import { chart } from "./chart";
import { gallery } from "./gallery";
import { imageCompare } from "./image-compare";
import { toast } from "./toast";
import { themeSwitcher } from "./theme-switcher";
import { chat } from "./chat";
import { calendar } from "./calendar";
import { colorPicker } from "./color-picker";
import { actionButtons } from "./action-buttons";
import { button } from "./button";
import { cardStack } from "./card-stack";
import { aiChat } from "./ai-chat";
import { dataMaps } from "./world-map";
import { draggableCardList } from "./draggable-card-list";
import { rangeSlider } from "./range-slider";
import { floatingContactButton } from "./floating-contact-button";
import { starRating } from "./star-rating";
import { heartSignal } from "./heart-signal";
import { imageViewer } from "./image-viewer";
import { navigation } from "./navigation";
import { input } from "./input";
import { invoice } from "./invoice";
import { item } from "./item";
import { fleetTracker } from "./fleet-tracker";
import { map } from "./map";
import { modernScrollStack } from "./modern-scroll-stack";
import { particleCanvas } from "./particle-canvas";
import { scrollArea } from "./scroll-area";
import { splitFlap } from "./split-flap";
import { terminal } from "./terminal";
import { counter } from "./counter";
import { designsToolkit } from "./designs-toolkit";
import { animatedTypography } from "./animated-typography";
import { glassPanel } from "./glass-panel";
import { otpInput } from "./otp-input";
import { progress } from "./progress";
import { select } from "./select";
import { socialLinks } from "./social-links";
import { techStack } from "./tech-stack";
import { timeline } from "./timeline";
import { breadcrumb } from "./breadcrumb";
import { toggleGroup } from "./toggle-group";
import { tableOfContents } from "./table-of-contents";
import { ribbonDrift } from "./ribbon-drift";
import { error } from "./error";
import { alert } from "./alert";
import { carousel } from "./carousel";
import { animatedTimeline } from "./animated-timeline";
import { brandBridge } from "./brand-bridge";
import { cursorAnimation } from "./cursor-animation";
import { profileCard } from "./profile-card";
import { radioButton } from "./radio-button";
import { secureEnvelope } from "./secure-envelope";
import { commandPalette } from "./command-palette";
import { avatarStack } from "./avatar-stack";
import { designComponentsFolder } from "./design-components-folder";
import { fallingTags } from "./falling-tags";
import { memoriesCard } from "./memories-card";
import { menubar } from "./menubar";
import { videoAccordion } from "./video-accordion";
import { hoverPeek } from "./hover-peek";
import { navbar } from "./navbar";
import { platformGrid } from "./platform-grid";
import { topDestinations } from "./top-destinations";
import type { PageVariants } from "./types";

export type { PageVariants, Variant } from "./types";

/** Every docs page that has a variants file. Add new pages here. */
export const pageVariants: PageVariants[] = [
  agentGraph,
  animatedTimeline,
  error,
  hero,
  footer,
  pricing,
  scrollStack,
  fileUpload,
  videoPlayer,
  audioPlayer,
  authForms,
  profilePage,
  componentWall,
  supportDashboard,
  counterSection,
  ctaSection,
  reviews,
  productDetails,
  newsletter,
  waitlist,
  notFound,
  dashboard,
  faqSection,
  sidebar,
  loader,
  tabs,
  accordion,
  card,
  chart,
  gallery,
  imageCompare,
  toast,
  themeSwitcher,
  chat,
  calendar,
  colorPicker,
  actionButtons,
  button,
  cardStack,
  aiChat,
  dataMaps,
  draggableCardList,
  rangeSlider,
  floatingContactButton,
  starRating,
  heartSignal,
  imageViewer,
  navigation,
  input,
  invoice,
  item,
  fleetTracker,
  map,
  modernScrollStack,
  particleCanvas,
  scrollArea,
  splitFlap,
  terminal,
  counter,
  designsToolkit,
  animatedTypography,
  glassPanel,
  otpInput,
  progress,
  select,
  socialLinks,
  techStack,
  timeline,
  breadcrumb,
  toggleGroup,
  tableOfContents,
  ribbonDrift,
  alert,
  carousel,
  brandBridge,
  cursorAnimation,
  profileCard,
  radioButton,
  secureEnvelope,
  commandPalette,
  avatarStack,
  designComponentsFolder,
  fallingTags,
  memoriesCard,
  menubar,
  videoAccordion,
  hoverPeek,
  navbar,
  platformGrid,
  topDestinations,
];

/**
 * Pages confirmed to offer a single option: the agent installs them without
 * asking. Add a page here only after reading it (AGENT-WORKFLOW-PLAN.md,
 * section 7). `check:variants` rejects a page that is here and also has a file.
 */
export const NO_CHOICE_NEEDED: string[] = [
  "blocks/creator-cards",
  "blocks/tactile-wallet",
  "blocks/deck-cascade",
  "blocks/editorial-reel",
  "blocks/prism-metrics",
  "blocks/meet-the-makers",
  // One look, one `book-appointment` item, no `variant` prop.
  "book-appointment",
  // Two different components (glass folder cards and a folder tile), each with its own item and
  // props, not alternative designs of one (audited 2026-12-13).
  "folder",
  // Four different widgets (cardholder, card stack, balance, savings pots) with their own items:
  // they do different jobs (audited 2026-12-13).
  "wallet",
  // Three different diagrams (an assistant hub, a flow and an org chart), each with its own item and
  // one example: they do different jobs, not alternative designs of one (audited 2026-12-10).
  "user-graph",
  // `variant` only recolours the sliding pill (card or primary); one design (audited 2026-12-08).
  "pagination",
  // One design (the board); the Motion build behaves identically, so it is an engine choice,
  // not a look (audited 2026-12-03).
  "kanban-board",
  // One example, one `<Installation>`, no `variant` prop (confirmed 2026-11-09).
  "data-flow",
  // Two items on the page, but they do different jobs (render vs scan), not
  // alternative designs of one section (audited 2026-11-09).
  "qr-code-generator",
  // One look and one `<Installation>`; sorting, tabs, search, paging and
  // selection are props, not variants (audited 2026-12-05).
  "table",
  // Scroll rows and a bento grid: different structure, data and motion, each its own item
  // (audited 2026-12-17).
  // One example and one `<Installation>` each, no `variant` prop (audited 2026-11-09).
  "bento-showcase",
  "flavour-carousel",
  // One example and one `<Installation>`; the `variant: "masonry-portfolio"` it
  // sets is the only look (audited 2026-11-10).
  "portfolio-showcase",
  // Its variants are placeholder shapes (card, profile, text, rectangle, circle, custom) matched
  // to the content that is loading, plus pulse or no animation as a state. The shape follows the UI
  // being loaded, not a design preference to ask the user about (audited 2026-11-10).
  "skeleton",
  // Its two examples are scroll-pacing profiles of one cinematic layout (default or slow
  // transition), a setting rather than two designs (audited 2026-11-10).
  "scroll-split-cards",
  // Its examples are states of one picker (an error, disabled past dates, a time column), all props
  // (audited 2026-11-10).
  "date-picker",
  // One design offering customizable theme color, soundwave waves, and interactive modal roster.
  "live-pulse-pill",
  // Interactive rotating semicircle dome process with orbital milestone nodes (single design layout).
  "arc-process",
  // Editorial typography manifesto section with 8-card stacking nature images on hover.
  // Its two examples are the same surface-neutral card inside a plain card and a
  // liquid-glass panel: the surface comes from the container, nothing inside the card changes
  // (audited 2026-11-25).
  "booking-card",
  // One service-map look; the nodes, metric tabs and hub are props, not designs.
  "infrastructure-topology",
  // One wall: the filter row and the gap are props, and `MasonryGrid` alone is the same
  // layout for your own tiles, not another design (audited 2026-12-06).
  "masonry-grid",
  "blocks/profile-reveal-card",
  "blocks/calorie-goal-card",
  "blocks/daily-agenda-card",
  "blocks/member-analytics-card",
  "blocks/verification-stack",
];

/**
 * Pages not classified yet. `check:variants` prints this list as a warning,
 * not a failure, so the build stays green while the roll-out (Phases 5A, 5B,
 * 5C) runs. When a page gets a variants file or moves to NO_CHOICE_NEEDED,
 * delete it from here. Tier 3 pages are audited first: they may end up in
 * NO_CHOICE_NEEDED.
 */
export const PENDING_ROLLOUT: { slug: string; tier: 1 | 2 | 3 }[] = [
  // Tier 3: UI components with `variant` props (audit first)
  ...(
    [
      // Found by check:variants on 2026-11-09 (examples with a `variant` prop);
      // not in the original Tier 3 list.
    ] as const
  ).map((slug) => ({ slug, tier: 3 as const })),
];
