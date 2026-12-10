---
title: "Shadcn Tabs"
description: "Shadcn Tabs. Animated tabs with a sliding pill or underline indicator, a blurred panel swap, horizontal and vertical rails, pill, solid, soft."
url: https://avaraui.com/docs/nextjs/tabs
---

# Shadcn Tabs

Animated tabs with one indicator that glides between options, in six skins and two orientations, with a blurred panel swap.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/tabs.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/tabs
```

## Single card

One card holds everything: the tabs sit on top and the panel is an inset well directly under them, with no track and no gap between layers.

- Set `variant="card"` for a self-contained tab card. It ignores `color`.
- `tabs` is `{ id, label, icon?, badge?, disabled?, content }[]`. That is the whole data model.

```tsx
import { Tabs, type TabItem } from "@/components/custom/blocks/Tabs";
import { ActivityIcon, FolderIcon, LayoutGridIcon, UsersIcon } from "@/components/custom/ui/animated-icons";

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

export default function ProjectTabs() {
  return <Tabs tabs={tabs} variant="card" />;
}
```

## Liquid folder

A labelled rail whose active tab is a round-topped bump drawn with the panel's top edge. The leading edge snaps ahead, the trailing edge catches up, and the content slides in from the way you came. A hover pill follows the pointer.

- Import `LiquidTabs` from its own item, `liquid-tabs` (install steps below). It takes the same `tabs` as Tabs.
- `stretch` from 0 to 1 sets how loosely the trailing edge follows.

```tsx
import { LiquidTabs } from "@/components/custom/blocks/LiquidTabs";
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

export default function AccountSettings() {
  return <LiquidTabs tabs={tabs} />;
}
```

## Liquid orbs

A centred row of round icon tabs that shrinks on small screens. The chosen tab rises out of the panel as a blob, and the panel holds live controls: spring switches, check fields that draw their tick, and radio groups.

- Set `variant="orb"` for icon-only tabs. `label` becomes the accessible name.
- `content` is any React node, so state for the controls can live above the tabs and survive a switch.

```tsx
"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { LiquidTabs } from "@/components/custom/blocks/LiquidTabs";
import type { TabItem } from "@/components/custom/blocks/Tabs";
import { RadioButtonGroup } from "@/components/custom/blocks/RadioButtonBlock";
import {
  BellIcon,
  PaletteIcon,
  ShieldIcon,
  UserIcon,
} from "@/components/custom/ui/animated-icons";

const SPRING = "ease-[cubic-bezier(0.34,1.56,0.64,1)]";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** A switch: the knob springs across and stretches while pressed. */
function Switch({ checked, onChange, label }: { checked: boolean; onChange: (next: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "group relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors duration-300",
        SOFT,
        FOCUS,
        checked ? "bg-primary" : "bg-foreground/15",
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-[transform,width] duration-500 group-active:w-7 motion-reduce:transition-none",
          SPRING,
          checked ? "translate-x-5 group-active:translate-x-4" : "translate-x-0",
        )}
      />
    </button>
  );
}

/** A check field: the box fills and the tick draws itself in. */
function Check({ checked, onChange, label }: { checked: boolean; onChange: (next: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "grid size-6 shrink-0 cursor-pointer place-items-center rounded-lg transition-[background-color,transform] duration-300 active:scale-90 motion-reduce:transition-none",
        SPRING,
        FOCUS,
        checked ? "bg-primary text-primary-foreground" : "bg-foreground/10 text-transparent",
      )}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          style={{
            strokeDasharray: 24,
            strokeDashoffset: checked ? 0 : 24,
            transition: `stroke-dashoffset 320ms cubic-bezier(0.22,1,0.36,1) ${checked ? "80ms" : "0ms"}`,
          }}
        />
      </svg>
    </button>
  );
}

function Row({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-foreground/[0.03]">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{note}</p>
      </div>
      {children}
    </li>
  );
}

function Heading({ title, description }: { title: string; description: string }) {
  return (
    <>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </>
  );
}

export default function OrbSettings() {
  // State lives here, above the tabs, so a choice survives switching away and back.
  const [alerts, setAlerts] = useState({ updates: true, digest: true, mentions: false, marketing: false });
  const [privacy, setPrivacy] = useState({ profile: true, search: false, usage: true });
  const [account, setAccount] = useState({ twoFactor: true, receipts: true });
  const [theme, setTheme] = useState("system");
  const [density, setDensity] = useState("comfortable");

  const tabs: TabItem[] = [
    {
      id: "notifications",
      label: "Notifications",
      icon: BellIcon,
      content: (
        <div>
          <Heading title="Notifications" description="Choose what reaches your inbox." />
          <ul className="mt-4 space-y-1">
            <Row title="Product updates" note="New features and releases">
              <Switch label="Product updates" checked={alerts.updates} onChange={(v) => setAlerts({ ...alerts, updates: v })} />
            </Row>
            <Row title="Weekly digest" note="A Monday morning summary">
              <Switch label="Weekly digest" checked={alerts.digest} onChange={(v) => setAlerts({ ...alerts, digest: v })} />
            </Row>
            <Row title="Mentions" note="When someone tags you">
              <Switch label="Mentions" checked={alerts.mentions} onChange={(v) => setAlerts({ ...alerts, mentions: v })} />
            </Row>
            <Row title="Marketing" note="Offers and event invitations">
              <Switch label="Marketing" checked={alerts.marketing} onChange={(v) => setAlerts({ ...alerts, marketing: v })} />
            </Row>
          </ul>
        </div>
      ),
    },
    {
      id: "privacy",
      label: "Privacy",
      icon: ShieldIcon,
      content: (
        <div>
          <Heading title="Privacy" description="Decide what other people can see." />
          <ul className="mt-4 space-y-1">
            <Row title="Public profile" note="Anyone with the link can view it">
              <Check label="Public profile" checked={privacy.profile} onChange={(v) => setPrivacy({ ...privacy, profile: v })} />
            </Row>
            <Row title="Search engines" note="Let Google index your profile">
              <Check label="Search engines" checked={privacy.search} onChange={(v) => setPrivacy({ ...privacy, search: v })} />
            </Row>
            <Row title="Usage data" note="Help improve the product with anonymous stats">
              <Check label="Usage data" checked={privacy.usage} onChange={(v) => setPrivacy({ ...privacy, usage: v })} />
            </Row>
          </ul>
        </div>
      ),
    },
    {
      id: "appearance",
      label: "Appearance",
      icon: PaletteIcon,
      content: (
        <div className="space-y-6">
          <div>
            <Heading title="Appearance" description="How the workspace looks on this device." />
            <div className="mt-4">
              <RadioButtonGroup
                layout="inline"
                ariaLabel="Theme"
                value={theme}
                onValueChange={setTheme}
                options={[
                  { value: "light", label: "Light" },
                  { value: "dark", label: "Dark" },
                  { value: "system", label: "System" },
                ]}
              />
            </div>
          </div>
          <RadioButtonGroup
            label="Density"
            value={density}
            onValueChange={setDensity}
            options={[
              { value: "comfortable", label: "Comfortable", description: "More room around every row" },
              { value: "compact", label: "Compact", description: "Fit more on the screen" },
            ]}
          />
        </div>
      ),
    },
    {
      id: "account",
      label: "Account",
      icon: UserIcon,
      content: (
        <div>
          <Heading title="Account" description="Sign-in and billing preferences." />
          <ul className="mt-4 space-y-1">
            <Row title="Two-factor authentication" note="Ask for a code from your authenticator app">
              <Switch label="Two-factor authentication" checked={account.twoFactor} onChange={(v) => setAccount({ ...account, twoFactor: v })} />
            </Row>
            <Row title="Email me receipts" note="Sent to maya@northwind.studio">
              <Check label="Email me receipts" checked={account.receipts} onChange={(v) => setAccount({ ...account, receipts: v })} />
            </Row>
          </ul>
        </div>
      ),
    },
  ];

  return <LiquidTabs tabs={tabs} variant="orb" />;
}
```

## Pill

The house tab. A soft gray well with one raised pill that glides to the active tab, and a fainter pill that follows the pointer. Counts sit in a badge.

- Leave `variant="pill"` unset: it is the default.
- `badge` shows a count or tag after the label.

```tsx
import { Tabs, type TabItem } from "@/components/custom/blocks/Tabs";
import { ActivityIcon, FolderIcon, LayoutGridIcon, UsersIcon } from "@/components/custom/ui/animated-icons";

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

export default function ProjectTabs() {
  return <Tabs tabs={tabs} />;
}
```

## Underline

No track and no panel surface. A thin bar glides under the active label, which suits content that owns the page.

- Set `variant="underline"` for the editor-style rail.
- `color` tints the bar; the label stays foreground.

```tsx
import { Tabs, type TabItem } from "@/components/custom/blocks/Tabs";
import { ChartLineIcon, FileTextIcon, UsersIcon, WebhookIcon } from "@/components/custom/ui/animated-icons";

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

export default function AnalyticsTabs() {
  return <Tabs tabs={tabs} variant="underline" />;
}
```

## Vertical card

The single card with the rail beside the panel. Below `md` it stacks, so a phone still gets a readable list.

- Set `orientation="vertical"` for a settings-style rail. Every skin works both ways.

```tsx
import { Tabs, type TabItem } from "@/components/custom/blocks/Tabs";
import { BellIcon, CreditCardIcon, ShieldIcon, UserIcon } from "@/components/custom/ui/animated-icons";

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

export default function AccountSettings() {
  return <Tabs tabs={tabs} variant="card" orientation="vertical" />;
}
```

## Glass over a photo

A frosted track and panel that blur what is behind them. Give it a photo, or there is nothing to frost.

- Set `variant="glass"` and place it over an image. Without one, use `pill`.

```tsx
import { Tabs, type TabItem } from "@/components/custom/blocks/Tabs";
import { HomeIcon, PlaneIcon, SparklesIcon } from "@/components/custom/ui/animated-icons";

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

export default function TravelSearch() {
  return (
    <div
      className="rounded-[1.75rem] bg-cover bg-center p-4 sm:p-6"
      style={{ backgroundImage: 'url(https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg)' }}
    >
      <Tabs tabs={tabs} variant="glass" />
    </div>
  );
}
```

### Install Liquid Tabs

The two liquid examples come from their own item, `liquid-tabs`, which installs `tabs` with it.

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/liquid-tabs.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/liquid-tabs
```

## About Shadcn Tabs

**What it is.** `Tabs` is a tab rail over a panel. One indicator glides between tabs, a second, fainter one follows the pointer, and the panel pulls into focus when you switch. `variant` picks the skin (`pill`, `solid`, `soft`, `underline`, `glass`, `card`) and `orientation` runs the rail across the top or down the side.

**How it is built.** Plain React and Tailwind with no animation library: the indicators are measured and moved with CSS transitions on the Soft settle curve, and the panel swap and first-load entrance use the Web Animations API with a blur recipe. It follows the WAI-ARIA tab pattern (`tablist`, `tab`, `tabpanel`, arrow keys along the rail's axis, `Home` and `End`, disabled tabs skipped), reads theme tokens so every preset restyles it, and shows the end state under `prefers-reduced-motion`.

**When to use it.** Settings pages, project views, dashboards and docs where each option swaps a panel. The rail scrolls sideways instead of squashing when tabs outgrow the width, and text and padding step down on small screens. For a switch that only sets a value, with no panel, use [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group). For a livelier, liquid motion, see Liquid Tabs above.

## For AI agents

**When to use**

- Tabbed interfaces where each option swaps a panel of content, in a horizontal or vertical rail

**When not to use**

- A switch that only sets a value, with no panel: use [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group)
- Steps that must be completed in order: use [Stepper](https://avaraui.com/docs/nextjs/stepper)

**Agent notes**

- Named exports: `Tabs`, `type TabItem` from `@/components/custom/blocks/Tabs`. `VerticalTabs` is a deprecated wrapper from `@/components/custom/blocks/VerticalTabs` that maps the old variant names onto the new ones.
- Pass `tabs` as `{ id, label, icon?, badge?, disabled?, content }[]`. `icon` is a component (use one from `ui-animated-icons`); `content` is any React node.
- Six skins: ask the user which one they want, then set `variant`. Set `orientation="vertical"` for a side rail, `bare` when the panel holds its own surface.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/tabs

**When to use it.** Animated tabs with one indicator that glides between options: a raised pill, an accent pill, a tinted wash, an underline bar or frosted glass. The rail runs across the top, or beside the panel with `orientation="vertical"`.

**Gotchas:**

- All five are skins of the one `tabs` item: install it once and set `variant` from the index.
- Every skin works horizontally and vertically: set `orientation="vertical"` for a settings-style rail instead of asking for another design.
- `pill` and `glass` ignore `color`; `solid`, `soft` and `underline` take it (a theme name or any hex).
- `glass` needs something behind it to blur, such as a photo.
- Pass `bare` when the panel holds a component that draws its own surface.

### The 5 variants

1. **Pill** (`pill`): The house tab: a soft gray well with one raised white pill that glides to the active tab.
   - Live: https://avaraui.com/view/tabs/pill
   - Best for: project pages, settings and dashboards that should stay calm in any theme
   - Avoid if: you want the selected tab to carry an accent colour
   - Traits: sliding pill, soft well, ignores color, default look
   - Install: `npx shadcn@latest add @avara-ui/tabs`
   - Set these props: `{"variant":"pill"}`
   - Docs: https://avaraui.com/docs/nextjs/tabs
2. **Underline** (`underline`): No track and no panel surface: a thin bar glides under the active label.
   - Live: https://avaraui.com/view/tabs/underline
   - Best for: analytics, reports and docs where the content should own the page
   - Avoid if: the tabs sit in a crowded toolbar and need a visible container
   - Traits: sliding bar, no panel surface, editor style
   - Install: `npx shadcn@latest add @avara-ui/tabs`
   - Set these props: `{"variant":"underline"}`
   - Docs: https://avaraui.com/docs/nextjs/tabs
3. **Solid** (`solid`): The well track with an accent-filled pill that glides under the active label.
   - Live: https://avaraui.com/view/tabs/solid
   - Best for: inbox filters and view switches where the selection should be loud
   - Avoid if: the page already has a strong primary button next to the tabs
   - Traits: accent pill, takes color, readable on any hex
   - Install: `npx shadcn@latest add @avara-ui/tabs`
   - Set these props: `{"variant":"solid","color":"indigo"}`
   - Docs: https://avaraui.com/docs/nextjs/tabs
4. **Soft** (`soft`): No track: the active tab sits on a tinted wash with its label in the accent.
   - Live: https://avaraui.com/view/tabs/soft
   - Best for: package-manager switches and quiet sidebars
   - Avoid if: you need the selection to read from across the room
   - Traits: tinted wash, takes color, pairs with bare panels
   - Install: `npx shadcn@latest add @avara-ui/tabs`
   - Set these props: `{"variant":"soft","color":"emerald","bare":true}`
   - Docs: https://avaraui.com/docs/nextjs/tabs
5. **Glass** (`glass`): A frosted track and panel that blur whatever sits behind them.
   - Live: https://avaraui.com/view/tabs/glass
   - Best for: travel, media and hero sections with a photo behind the tabs
   - Avoid if: the background is flat, so there is nothing to frost
   - Traits: backdrop blur, needs a photo, ignores color
   - Install: `npx shadcn@latest add @avara-ui/tabs`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/tabs

## Props Reference

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| `tabs` | `TabItem[]` | Required | `{ id, label, icon?, badge?, disabled?, content }`. |
| `variant` | `"pill" \| "solid" \| "soft" \| "underline" \| "glass" \| "card"` | `"pill"` | The skin. |
| `color` | `string` | `"primary"` | Accent for `solid`, `soft` and `underline`: a theme name or any hex. `pill` and `glass` ignore it. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Which way the rail runs. Vertical stacks below `md`. |
| `defaultActiveId` | `string` | First enabled tab | The tab that opens first (uncontrolled). |
| `activeId` | `string` | `undefined` | The open tab (controlled). Pair with `onActiveChange`. |
| `onActiveChange` | `(id: string) => void` | `undefined` | Called when the user picks a tab. |
| `bare` | `boolean` | `false` | No panel surface or padding. |
| `className` | `string` | `undefined` | On the outer wrapper. |
| `railClassName` | `string` | `undefined` | On the tab rail. |
| `contentClassName` | `string` | `undefined` | On the panel, merged last. |

## Works with other components

- [Dialog](https://avaraui.com/docs/nextjs/dialog): put `variant="pill"` tabs in `DialogBody` for a settings dialog.
- [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group): choose it when the options set a value and no panel changes.
- [Stepper](https://avaraui.com/docs/nextjs/stepper): choose it when the sections must be completed in order.
- [Card](https://avaraui.com/docs/nextjs/card), [Table](https://avaraui.com/docs/nextjs/table) and [Form](https://avaraui.com/docs/nextjs/form) all fit inside a panel's `content`.

## How do I control which tab is open?

Pass `activeId` with `onActiveChange` and keep the id in your own state, for example to sync it with the URL. For an uncontrolled start, `defaultActiveId` opens a given tab first; without either, the first enabled tab opens.

## How does keyboard navigation work in Tabs?

The rail is a `tablist` and only the open tab is in the page tab order. `ArrowRight` and `ArrowLeft` move along a horizontal rail, `ArrowDown` and `ArrowUp` along a vertical one, `Home` and `End` jump to the ends, and disabled tabs are skipped. Selection follows focus.

## Which variants are available?

`variant` takes `"pill"`, `"solid"`, `"soft"`, `"underline"`, `"glass"` and `"card"`, and works with either `orientation`. `color` tints `solid`, `soft` and `underline`; `pill`, `glass` and `card` ignore it so they stay calm in every theme.

## What happened to VerticalTabs?

It was renamed to `Tabs`, and the old page URL redirects here. `VerticalTabs` still installs as a deprecated wrapper that maps the old variants (`default`, `minimal`, `bordered`, `segmented`, `elevated`) onto the new skins. Move to `Tabs` when you next touch the file.

## Why use animated icons in tabs?

Pass an icon from `ui-animated-icons` as `icon` and it plays on hover and focus of the whole tab, with no extra code. Any component that takes `className` works too; it just stays still.

---

Live previews and every example: https://avaraui.com/docs/nextjs/tabs
