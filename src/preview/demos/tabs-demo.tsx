"use client";

import {
  Tabs,
  type TabItem,
  type TabsOrientation,
  type TabsVariant,
} from "@/components/custom/blocks/Tabs";
import { LiquidTabs } from "@/components/custom/blocks/LiquidTabs";
import OrbSettings from "./tabs-examples/orb-settings";
import {
  ActivityIcon,
  AtSignIcon,
  BellIcon,
  ChartLineIcon,
  CreditCardIcon,
  FileTextIcon,
  FolderIcon,
  HomeIcon,
  InboxIcon,
  LayoutGridIcon,
  MailIcon,
  PlaneIcon,
  ShieldIcon,
  SparklesIcon,
  UserIcon,
  UsersIcon,
  WebhookIcon,
} from "@/components/custom/ui/animated-icons";

type Row = { title: string; note: string; meta: string };

function Panel({ title, description, items }: { title: string; description: string; items: Row[] }) {
  return (
    <div>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      <ul className="mt-4 space-y-1">
        {items.map((item) => (
          <li key={item.title} className="flex items-center justify-between gap-3 rounded-2xl px-3 py-2">
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-foreground">{item.title}</p>
              <p className="truncate text-xs text-muted-foreground">{item.note}</p>
            </div>
            <span className="shrink-0 text-xs text-muted-foreground">{item.meta}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const project: TabItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: LayoutGridIcon,
    content: (
      <Panel
        title="Checkout redesign"
        description="Ship the new cart and payment flow before the March release."
        items={[
          { title: "Cart drawer", note: "Design review done", meta: "Done" },
          { title: "Payment step", note: "In development · Maya Chen", meta: "In progress" },
          { title: "Order confirmation", note: "Waiting on copy", meta: "Blocked" },
        ]}
      />
    ),
  },
  {
    id: "activity",
    label: "Activity",
    icon: ActivityIcon,
    badge: 12,
    content: (
      <Panel
        title="Recent activity"
        description="Everything that changed in the last 24 hours."
        items={[
          { title: "Maya Chen merged “Payment step”", note: "Pull request #482", meta: "2h ago" },
          { title: "Leo Park commented on “Cart drawer”", note: "“Can we soften the shadow?”", meta: "5h ago" },
          { title: "Ana Ruiz uploaded 3 files", note: "Checkout / Exports", meta: "Yesterday" },
        ]}
      />
    ),
  },
  {
    id: "files",
    label: "Files",
    icon: FolderIcon,
    badge: 48,
    content: (
      <Panel
        title="Files"
        description="Design sources and exports for this project."
        items={[
          { title: "checkout-flow.fig", note: "Figma · 14.2 MB", meta: "Edited today" },
          { title: "brand-guidelines.pdf", note: "PDF · 3.8 MB", meta: "Mar 2" },
          { title: "cart-prototype.mp4", note: "Video · 86 MB", meta: "Feb 27" },
        ]}
      />
    ),
  },
  {
    id: "members",
    label: "Members",
    icon: UsersIcon,
    content: (
      <Panel
        title="Team"
        description="Three people have access to this project."
        items={[
          { title: "Maya Chen", note: "Product designer", meta: "Owner" },
          { title: "Leo Park", note: "Frontend engineer", meta: "Editor" },
          { title: "Ana Ruiz", note: "Copywriter", meta: "Editor" },
        ]}
      />
    ),
  },
];

const settings: TabItem[] = [
  {
    id: "profile",
    label: "Profile",
    icon: UserIcon,
    content: (
      <Panel
        title="Profile"
        description="How you appear to teammates and in shared documents."
        items={[
          { title: "Display name", note: "Maya Chen", meta: "Edit" },
          { title: "Email", note: "maya@northwind.studio", meta: "Change" },
          { title: "Time zone", note: "(GMT+6) Dhaka", meta: "Edit" },
        ]}
      />
    ),
  },
  {
    id: "notifications",
    label: "Notifications",
    icon: BellIcon,
    content: (
      <Panel
        title="Notifications"
        description="Choose what reaches your inbox."
        items={[
          { title: "Product updates", note: "New features and releases", meta: "On" },
          { title: "Weekly digest", note: "A Monday morning summary", meta: "On" },
          { title: "Mentions", note: "When someone tags you", meta: "Off" },
        ]}
      />
    ),
  },
  {
    id: "security",
    label: "Security",
    icon: ShieldIcon,
    content: (
      <Panel
        title="Security"
        description="Keep your account protected."
        items={[
          { title: "Two-factor authentication", note: "Authenticator app", meta: "Enabled" },
          { title: "Active sessions", note: "3 devices signed in", meta: "Manage" },
          { title: "Password", note: "Changed 4 months ago", meta: "Update" },
        ]}
      />
    ),
  },
  {
    id: "billing",
    label: "Billing",
    icon: CreditCardIcon,
    content: (
      <Panel
        title="Billing"
        description="Your plan and payment method."
        items={[
          { title: "Pro plan", note: "$24 per seat, billed monthly", meta: "Change" },
          { title: "Visa ending 4242", note: "Expires 08/28", meta: "Edit" },
          { title: "Invoices", note: "Last: Feb 1, $96.00", meta: "View" },
        ]}
      />
    ),
  },
];

const analytics: TabItem[] = [
  {
    id: "overview",
    label: "Overview",
    icon: ChartLineIcon,
    content: (
      <Panel
        title="Overview"
        description="Traffic and revenue for the last 30 days."
        items={[
          { title: "Revenue", note: "$48,290 · up 12.4%", meta: "vs last month" },
          { title: "Sessions", note: "128,430 · up 8.1%", meta: "vs last month" },
          { title: "Conversion rate", note: "3.42% · down 0.3%", meta: "vs last month" },
        ]}
      />
    ),
  },
  {
    id: "reports",
    label: "Reports",
    icon: FileTextIcon,
    badge: 3,
    content: (
      <Panel
        title="Reports"
        description="Scheduled exports for your team."
        items={[
          { title: "Weekly revenue summary", note: "Every Monday, 9:00", meta: "Active" },
          { title: "Churn analysis", note: "First of the month", meta: "Active" },
          { title: "Campaign attribution", note: "Runs on demand", meta: "Paused" },
        ]}
      />
    ),
  },
  {
    id: "customers",
    label: "Customers",
    icon: UsersIcon,
    content: (
      <Panel
        title="Customers"
        description="Your highest-value accounts."
        items={[
          { title: "Northwind Studio", note: "Pro · 14 seats", meta: "$4,200" },
          { title: "Lumen Labs", note: "Team · 8 seats", meta: "$2,880" },
          { title: "Harbor & Co", note: "Pro · 5 seats", meta: "$1,500" },
        ]}
      />
    ),
  },
  {
    id: "integrations",
    label: "Integrations",
    icon: WebhookIcon,
    content: (
      <Panel
        title="Integrations"
        description="Tools connected to your workspace."
        items={[
          { title: "Stripe", note: "Payments", meta: "Connected" },
          { title: "Slack", note: "Alerts in #growth", meta: "Connected" },
          { title: "HubSpot", note: "CRM sync", meta: "Not connected" },
        ]}
      />
    ),
  },
];

const inbox: TabItem[] = [
  {
    id: "all",
    label: "All",
    icon: InboxIcon,
    badge: 24,
    content: (
      <Panel
        title="All messages"
        description="Newest first."
        items={[
          { title: "Leo Park", note: "Re: Cart drawer spacing", meta: "9:41" },
          { title: "Stripe", note: "Your February invoice is ready", meta: "8:02" },
          { title: "Ana Ruiz", note: "Copy for the confirmation page", meta: "Yesterday" },
        ]}
      />
    ),
  },
  {
    id: "unread",
    label: "Unread",
    icon: MailIcon,
    badge: 8,
    content: (
      <Panel
        title="Unread"
        description="Eight messages are waiting for you."
        items={[
          { title: "Maya Chen", note: "Can you review the payment step?", meta: "10:12" },
          { title: "GitHub", note: "Build failed on main", meta: "9:55" },
        ]}
      />
    ),
  },
  {
    id: "mentions",
    label: "Mentions",
    icon: AtSignIcon,
    badge: 3,
    content: (
      <Panel
        title="Mentions"
        description="Where your name came up."
        items={[
          { title: "Leo Park", note: "@you can you look at the spacing?", meta: "Tue" },
          { title: "Ana Ruiz", note: "@you the copy is ready for review", meta: "Mon" },
        ]}
      />
    ),
  },
  {
    id: "archived",
    label: "Archived",
    icon: FolderIcon,
    content: (
      <Panel
        title="Archived"
        description="Out of sight, not out of mind."
        items={[
          { title: "Q4 planning notes", note: "Archived Jan 12", meta: "Restore" },
          { title: "Old onboarding thread", note: "Archived Dec 3", meta: "Restore" },
        ]}
      />
    ),
  },
];

const COMMANDS = [
  ["npm", "npx shadcn@latest add button"],
  ["pnpm", "pnpm dlx shadcn@latest add button"],
  ["yarn", "yarn dlx shadcn@latest add button"],
  ["bun", "bunx --bun shadcn@latest add button"],
] as const;

const install: TabItem[] = COMMANDS.map(([id, command]) => ({
  id,
  label: id,
  content: (
    <pre className="[overflow-x:auto] rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3.5 text-[13px] leading-6 text-foreground dark:bg-background/50">
      {command}
    </pre>
  ),
}));

const explore: TabItem[] = [
  {
    id: "stays",
    label: "Stays",
    icon: HomeIcon,
    content: (
      <Panel
        title="Stays"
        description="Homes and hotels with free cancellation."
        items={[
          { title: "Seaside loft", note: "Cox's Bazar · 2 guests", meta: "$86 / night" },
          { title: "Garden villa", note: "Sylhet · 4 guests", meta: "$120 / night" },
        ]}
      />
    ),
  },
  {
    id: "experiences",
    label: "Experiences",
    icon: SparklesIcon,
    content: (
      <Panel
        title="Experiences"
        description="Things to do, led by locals."
        items={[
          { title: "Sunrise kayak tour", note: "3 hours · small group", meta: "$34" },
          { title: "Street food walk", note: "Old Dhaka · 2.5 hours", meta: "$22" },
        ]}
      />
    ),
  },
  {
    id: "flights",
    label: "Flights",
    icon: PlaneIcon,
    content: (
      <Panel
        title="Flights"
        description="Nonstop fares from Dhaka."
        items={[
          { title: "Dhaka to Singapore", note: "Nonstop · 4h 20m", meta: "$312" },
          { title: "Dhaka to Bangkok", note: "Nonstop · 2h 45m", meta: "$198" },
        ]}
      />
    ),
  },
];

const PHOTO =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";

type SceneId = "project" | "settings" | "analytics" | "inbox" | "install" | "explore" | "card" | "card-vertical" | "liquid-folder" | "liquid-orb";

const SCENES: Record<
  SceneId,
  { tabs: TabItem[]; variant: TabsVariant; liquid?: "folder" | "orb"; orientation?: TabsOrientation; color?: string; bare?: boolean; width: string }
> = {
  project: { tabs: project, variant: "pill", width: "max-w-4xl" },
  settings: { tabs: settings, variant: "pill", orientation: "vertical", width: "max-w-3xl" },
  analytics: { tabs: analytics, variant: "underline", width: "max-w-3xl" },
  inbox: { tabs: inbox, variant: "solid", color: "indigo", width: "max-w-3xl" },
  install: { tabs: install, variant: "soft", color: "emerald", bare: true, width: "max-w-3xl" },
  explore: { tabs: explore, variant: "glass", width: "max-w-3xl" },
  card: { tabs: project, variant: "card", width: "max-w-3xl" },
  "card-vertical": { tabs: settings, variant: "card", orientation: "vertical", width: "max-w-3xl" },
  "liquid-folder": { tabs: settings, variant: "pill", liquid: "folder", width: "max-w-3xl" },
  "liquid-orb": { tabs: settings, variant: "pill", liquid: "orb", width: "max-w-2xl" },
};

export default function TabsDemo({
  scene = "project",
  variant,
  orientation,
  color,
}: {
  scene?: SceneId;
  variant?: TabsVariant;
  orientation?: TabsOrientation;
  color?: string;
}) {
  const s = SCENES[scene] ?? SCENES.project;
  const rail = s.liquid === "orb" ? (
    <OrbSettings />
  ) : s.liquid ? (
    <LiquidTabs tabs={s.tabs} variant={s.liquid} />
  ) : (
    <Tabs
      tabs={s.tabs}
      variant={variant ?? s.variant}
      orientation={orientation ?? s.orientation}
      color={color ?? s.color}
      bare={s.bare}
    />
  );
  return (
    <div className="w-full">
      <div className={`mx-auto w-full ${s.width} p-4 sm:p-6 md:p-8`}>
        {scene === "explore" ? (
          <div
            className="rounded-[1.75rem] bg-cover bg-center p-4 sm:p-6"
            style={{ backgroundImage: `url(${PHOTO})` }}
          >
            {rail}
          </div>
        ) : (
          rail
        )}
      </div>
    </div>
  );
}
