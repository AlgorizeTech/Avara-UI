"use client";

import { LiquidTabs, type LiquidTabsVariant } from "@/components/custom/blocks/LiquidTabs";
import type { TabItem } from "@/components/custom/blocks/Tabs";
import {
  BellIcon,
  CreditCardIcon,
  ShieldIcon,
  UserIcon,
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

const tabs: TabItem[] = [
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
          { title: "Recovery codes", note: "8 unused", meta: "View" },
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
        ]}
      />
    ),
  },
];

export default function LiquidTabsDemo({ variant = "folder", stretch }: { variant?: LiquidTabsVariant; stretch?: number }) {
  return (
    <div className="w-full">
      <div className={`mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8`}>
        <LiquidTabs tabs={tabs} variant={variant} stretch={stretch} />
      </div>
    </div>
  );
}
