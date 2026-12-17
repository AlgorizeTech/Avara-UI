import {
  BookOpenIcon,
  ChartLineIcon,
  HistoryIcon,
  LayersIcon,
  LibraryIcon,
  LifeBuoyIcon,
  RocketIcon,
  ShieldCheckIcon,
  SparklesIcon,
  StoreIcon,
  UsersIcon,
  WorkflowIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";
import type { NavItem } from "@/components/custom/ui/navbar-kit";

// Sample menu for the Pill, Mega and Simple navbars. Replace it with your own:
// the bars read only the NavItem shape.
export const DEFAULT_NAV_ITEMS: NavItem[] = [
  {
    label: "Product",
    items: [
      { title: "Analytics", description: "Dashboards your whole team trusts", href: "#analytics", icon: <ChartLineIcon /> },
      { title: "Automations", description: "Replace repeat work with rules", href: "#automations", icon: <ZapIcon /> },
      { title: "Integrations", description: "Connect the tools you already use", href: "#integrations", icon: <WorkflowIcon /> },
      { title: "Security", description: "SSO, audit logs and data residency", href: "#security", icon: <ShieldCheckIcon /> },
      { title: "Collaboration", description: "Comments, mentions and shared views", href: "#collaboration", icon: <UsersIcon /> },
      { title: "Lumen AI", description: "Ask questions, get answers", href: "#ai", icon: <SparklesIcon />, badge: "New" },
    ],
    featured: {
      title: "What is new in Lumen 4",
      description: "Faster dashboards, scheduled reports and a rebuilt query editor.",
      cta: "Read the release notes",
      href: "#release",
    },
  },
  {
    label: "Solutions",
    items: [
      { title: "For startups", description: "Ship insights from day one", href: "#startups", icon: <RocketIcon /> },
      { title: "For enterprise", description: "Governance at any scale", href: "#enterprise", icon: <ShieldCheckIcon /> },
      { title: "For agencies", description: "Client reporting in minutes", href: "#agencies", icon: <LayersIcon /> },
      { title: "For e-commerce", description: "Track revenue by channel", href: "#ecommerce", icon: <StoreIcon /> },
    ],
  },
  {
    label: "Resources",
    items: [
      { title: "Documentation", description: "Guides and API reference", href: "#docs", icon: <BookOpenIcon /> },
      { title: "Learning hub", description: "Courses and templates", href: "#learn", icon: <LibraryIcon /> },
      { title: "Changelog", description: "Every release, in order", href: "#changelog", icon: <HistoryIcon /> },
      { title: "Help center", description: "Talk to a human", href: "#help", icon: <LifeBuoyIcon /> },
    ],
  },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
];

export const DEFAULT_PILL_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Solutions", href: "#solutions" },
  { label: "Pricing", href: "#pricing" },
  { label: "Customers", href: "#customers" },
  { label: "Docs", href: "#docs" },
];
