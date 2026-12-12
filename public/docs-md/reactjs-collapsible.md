---
title: "Shadcn Collapsible"
description: "A soft, dependency-free disclosure panel: the height eases open, the content blurs in, and it nests freely. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/collapsible
---

# Shadcn Collapsible

A soft, dependency-free disclosure panel: the height eases open, the content blurs in, and it nests freely.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/collapsible.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/collapsible
```

## Settings panel

- `variant` `card` gives the soft tray and a well-grey content panel; `plain` has no surface.

```tsx
import React, { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { BellIcon, ShieldIcon, RefreshCwIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Icon tile, note and title for a trigger, with the morphing chip on the right. */
function Header({
  icon,
  title,
  note,
  aside,
}: {
  icon: React.ReactNode;
  title: string;
  note: string;
  /** Always-visible detail to the left of the chip, such as a total or a count. */
  aside?: React.ReactNode;
}) {
  return (
    <>
      <span className="flex min-w-0 items-center gap-4">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground",
            "transition-[background-color,color,box-shadow] duration-500",
            SOFT,
            "group-hover:bg-primary/10 group-hover:text-primary",
            "group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground group-data-[state=open]:shadow-lg group-data-[state=open]:shadow-primary/30",
          )}
        >
          {icon}
        </span>
        <span className="min-w-0 text-left">
          <span className="block truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
            {title}
          </span>
          <span className="block text-xs text-muted-foreground">{note}</span>
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-3">
        {aside}
        <CollapsibleIndicator />
      </span>
    </>
  );
}

function Switch({
  on,
  onChange,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-6 w-10 shrink-0 rounded-full transition-colors duration-500",
        SOFT,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        on ? "bg-primary" : "bg-foreground/15",
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 size-5 rounded-full bg-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-500",
          SOFT,
          on && "translate-x-4",
        )}
      />
    </button>
  );
}

function SettingRow({
  title,
  note,
  defaultChecked = false,
}: {
  title: string;
  note: string;
  defaultChecked?: boolean;
}) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-1.5">
      <span>
        <span className="block text-sm font-medium text-foreground">{title}</span>
        <span className="block text-xs text-muted-foreground">{note}</span>
      </span>
      <Switch on={on} onChange={setOn} />
    </label>
  );
}

export default function SettingsPanel() {
  return (
    <div className="space-y-3">
      <Collapsible variant="card" defaultOpen>
        <CollapsibleTrigger>
          <Header
            icon={<BellIcon className="size-5" />}
            title="Push notifications"
            note="Manage your alert preferences"
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SettingRow title="Email alerts" note="Summaries and mentions" defaultChecked />
          <SettingRow title="SMS alerts" note="Only for urgent incidents" />
        </CollapsibleContent>
      </Collapsible>

      <Collapsible variant="card">
        <CollapsibleTrigger>
          <Header
            icon={<ShieldIcon className="size-5" />}
            title="Security & API"
            note="Tokens and authentication"
          />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p className="text-xs">Production key</p>
          <div className="mt-2 flex gap-2">
            <input
              type="password"
              value="sk_live_123456789"
              readOnly
              aria-label="Production key"
              className="h-10 min-w-0 flex-1 rounded-full bg-foreground/[0.05] px-4 text-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
            <button
              type="button"
              className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-500 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <RefreshCwIcon className="size-4" />
              Roll
            </button>
          </div>
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
```

## Order summary

The total stays visible while the line items fold away.

```tsx
import React from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { ShoppingBagIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Icon tile, note and title for a trigger, with the morphing chip on the right. */
function Header({
  icon,
  title,
  note,
  aside,
}: {
  icon: React.ReactNode;
  title: string;
  note: string;
  /** Always-visible detail to the left of the chip, such as a total or a count. */
  aside?: React.ReactNode;
}) {
  return (
    <>
      <span className="flex min-w-0 items-center gap-4">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground",
            "transition-[background-color,color,box-shadow] duration-500",
            SOFT,
            "group-hover:bg-primary/10 group-hover:text-primary",
            "group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground group-data-[state=open]:shadow-lg group-data-[state=open]:shadow-primary/30",
          )}
        >
          {icon}
        </span>
        <span className="min-w-0 text-left">
          <span className="block truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
            {title}
          </span>
          <span className="block text-xs text-muted-foreground">{note}</span>
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-3">
        {aside}
        <CollapsibleIndicator />
      </span>
    </>
  );
}

const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

const ORDER_LINES = [
  { name: "Linen overshirt", note: "Sand, size M", price: 89 },
  { name: "Canvas tote, 2 pack", note: "Natural", price: 38 },
  { name: "Wool socks, 3 pack", note: "Charcoal, size L", price: 21 },
];

export default function OrderSummary() {
  const subtotal = ORDER_LINES.reduce((sum, line) => sum + line.price, 0);
  const shipping = 6;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;

  return (
    <Collapsible variant="card">
      <CollapsibleTrigger>
        <Header
          icon={<ShoppingBagIcon className="size-5" />}
          title="Order summary"
          note={`${ORDER_LINES.length} items`}
          aside={
            <span className="text-sm font-medium tabular-nums text-foreground">
              {money.format(subtotal + shipping + tax)}
            </span>
          }
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        {ORDER_LINES.map((line) => (
          <div key={line.name} className="flex items-center justify-between gap-4 py-1.5">
            <span>
              <span className="block text-sm font-medium text-foreground">{line.name}</span>
              <span className="block text-xs">{line.note}</span>
            </span>
            <span className="text-sm tabular-nums text-foreground">{money.format(line.price)}</span>
          </div>
        ))}
        <div className="mt-1 space-y-1 py-1.5 text-xs">
          <p className="flex justify-between">
            Shipping <span className="tabular-nums">{money.format(shipping)}</span>
          </p>
          <p className="flex justify-between">
            Estimated tax <span className="tabular-nums">{money.format(tax)}</span>
          </p>
        </div>
        <div
          className={cn(
            "mt-1 flex items-center justify-between rounded-full bg-card px-4 py-2.5 text-sm font-medium text-foreground",
            SURFACE_SHADOW,
          )}
        >
          Total
          <span className="tabular-nums">{money.format(subtotal + shipping + tax)}</span>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## Advanced filters

What is active stays readable while the panel is closed.

```tsx
import React, { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { RotateCcwIcon, SlidersHorizontalIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Icon tile, note and title for a trigger, with the morphing chip on the right. */
function Header({
  icon,
  title,
  note,
  aside,
}: {
  icon: React.ReactNode;
  title: string;
  note: string;
  /** Always-visible detail to the left of the chip, such as a total or a count. */
  aside?: React.ReactNode;
}) {
  return (
    <>
      <span className="flex min-w-0 items-center gap-4">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground",
            "transition-[background-color,color,box-shadow] duration-500",
            SOFT,
            "group-hover:bg-primary/10 group-hover:text-primary",
            "group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground group-data-[state=open]:shadow-lg group-data-[state=open]:shadow-primary/30",
          )}
        >
          {icon}
        </span>
        <span className="min-w-0 text-left">
          <span className="block truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
            {title}
          </span>
          <span className="block text-xs text-muted-foreground">{note}</span>
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-3">
        {aside}
        <CollapsibleIndicator />
      </span>
    </>
  );
}

function Switch({
  on,
  onChange,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-6 w-10 shrink-0 rounded-full transition-colors duration-500",
        SOFT,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        on ? "bg-primary" : "bg-foreground/15",
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 size-5 rounded-full bg-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-500",
          SOFT,
          on && "translate-x-4",
        )}
      />
    </button>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-9 rounded-full px-4 text-sm font-medium transition-[background-color,color,box-shadow] duration-500",
        SOFT,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        active
          ? "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
          : "bg-foreground/[0.05] text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

const toggled = (set: Set<string>, value: string) => {
  const next = new Set(set);
  if (!next.delete(value)) next.add(value);
  return next;
};

const CATEGORIES = ["Sneakers", "Boots", "Loafers", "Sandals"];
const SIZES = ["7", "8", "9", "10", "11"];

export default function AdvancedFilters() {
  const [categories, setCategories] = useState(() => new Set(["Sneakers"]));
  const [sizes, setSizes] = useState(() => new Set(["9"]));
  const [inStock, setInStock] = useState(true);
  const active = categories.size + sizes.size + (inStock ? 1 : 0);

  return (
    <Collapsible variant="card" defaultOpen>
      <CollapsibleTrigger>
        <Header
          icon={<SlidersHorizontalIcon className="size-5" />}
          title="Advanced filters"
          note="Narrow down the catalogue"
          aside={
            active > 0 ? (
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium tabular-nums text-primary">
                {active} active
              </span>
            ) : null
          }
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div>
          <p className="mb-2 text-xs">Category</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((name) => (
              <Chip key={name} active={categories.has(name)} onClick={() => setCategories(toggled(categories, name))}>
                {name}
              </Chip>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <p className="mb-2 text-xs">Size</p>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <Chip key={size} active={sizes.has(size)} onClick={() => setSizes(toggled(sizes, size))}>
                {size}
              </Chip>
            ))}
          </div>
        </div>
        <label className="mt-3 flex cursor-pointer items-center justify-between gap-4 py-1.5">
          <span className="text-sm font-medium text-foreground">In stock only</span>
          <Switch on={inStock} onChange={setInStock} />
        </label>
        <div className="mt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setCategories(new Set());
              setSizes(new Set());
              setInStock(false);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors duration-500 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <RotateCcwIcon className="size-4" />
            Clear all
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors duration-500 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Show results
          </button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## Release notes

Separate roots, so several entries can be open at once.

```tsx
import React from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { SparklesIcon, ShieldCheckIcon, ZapIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Icon tile, note and title for a trigger, with the morphing chip on the right. */
function Header({
  icon,
  title,
  note,
  aside,
}: {
  icon: React.ReactNode;
  title: string;
  note: string;
  /** Always-visible detail to the left of the chip, such as a total or a count. */
  aside?: React.ReactNode;
}) {
  return (
    <>
      <span className="flex min-w-0 items-center gap-4">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground",
            "transition-[background-color,color,box-shadow] duration-500",
            SOFT,
            "group-hover:bg-primary/10 group-hover:text-primary",
            "group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground group-data-[state=open]:shadow-lg group-data-[state=open]:shadow-primary/30",
          )}
        >
          {icon}
        </span>
        <span className="min-w-0 text-left">
          <span className="block truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
            {title}
          </span>
          <span className="block text-xs text-muted-foreground">{note}</span>
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-3">
        {aside}
        <CollapsibleIndicator />
      </span>
    </>
  );
}

const CHANGE_DOT = { New: "bg-emerald-500", Improved: "bg-primary", Fixed: "bg-amber-500" } as const;

const RELEASES: {
  version: string;
  date: string;
  title: string;
  icon: React.ReactNode;
  latest?: boolean;
  changes: { tag: keyof typeof CHANGE_DOT; text: string }[];
}[] = [
  {
    version: "2.4.0",
    date: "Nov 24",
    title: "Saved views and shared filters",
    icon: <SparklesIcon className="size-5" />,
    latest: true,
    changes: [
      { tag: "New", text: "Save any filter combination as a view and share its link with your team." },
      { tag: "Improved", text: "Search results keep their scroll position when you come back to them." },
      { tag: "Fixed", text: "Exports no longer drop the last row of a view with 1,000 results." },
    ],
  },
  {
    version: "2.3.2",
    date: "Nov 9",
    title: "Faster dashboards",
    icon: <ZapIcon className="size-5" />,
    changes: [
      { tag: "Improved", text: "Charts load in about half the time on accounts with a year of history." },
      { tag: "Fixed", text: "Date ranges that cross a daylight saving change now show every day." },
    ],
  },
  {
    version: "2.3.0",
    date: "Oct 21",
    title: "Single sign-on",
    icon: <ShieldCheckIcon className="size-5" />,
    changes: [
      { tag: "New", text: "Sign in with your company identity provider over SAML." },
      { tag: "New", text: "Admins can require SSO for every member of a workspace." },
    ],
  },
];

export default function ReleaseNotes() {
  return (
    <div className="space-y-3">
      {RELEASES.map((release) => (
        <Collapsible key={release.version} variant="card" defaultOpen={release.latest}>
          <CollapsibleTrigger>
            <Header
              icon={release.icon}
              title={release.title}
              note={`v${release.version}, ${release.date}`}
              aside={
                release.latest ? (
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    Latest
                  </span>
                ) : null
              }
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            {release.changes.map((change) => (
              <p key={change.text} className="flex items-start gap-3 py-1.5 leading-relaxed">
                <span className="mt-[3px] inline-flex w-20 shrink-0 items-center gap-2 text-xs font-medium text-foreground">
                  <span className={cn("size-1.5 rounded-full", CHANGE_DOT[change.tag])} />
                  {change.tag}
                </span>
                <span>{change.text}</span>
              </p>
            ))}
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  );
}
```

## Team list with show more

The first rows always show; the trigger sits below and unfolds the rest.

- `open` with `onOpenChange` lets the trigger label follow the state.

```tsx
import React, { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { ChevronDownIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

const FACE = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/";

type Member = {
  name: string;
  role: string;
  status: "online" | "away" | "pending";
  src?: string;
};

const TEAM: Member[] = [
  { name: "Ana Watson", role: "Owner", status: "online", src: FACE + "v1790145139/pexels-photo-1036623-1790145143487.jpg" },
  { name: "Tom Hardy", role: "Engineering", status: "online", src: FACE + "v1790145142/pexels-photo-2043590-1790145143488.jpg" },
  { name: "Mara Jade", role: "Design", status: "away", src: FACE + "v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  { name: "Leo Silva", role: "Finance", status: "online", src: FACE + "v1790145139/pexels-photo-3775534-1790145143488.jpg" },
  { name: "June Carter", role: "Support", status: "away", src: FACE + "v1790082180/pexels-photo-1520760-1790082180553.jpg" },
  { name: "Priya Nair", role: "Invite sent", status: "pending" },
];

const VISIBLE_MEMBERS = 3;

/** A stable hue per name, so a person keeps their colour everywhere. */
const hueOf = (name: string) =>
  [...name].reduce((hue, char) => hue + char.charCodeAt(0) * 17, 0) % 360;

function Face({ member }: { member: Member }) {
  if (member.src) {
    return <img src={member.src} alt="" loading="lazy" className="size-9 shrink-0 rounded-full object-cover" />;
  }
  const pending = member.status === "pending";
  return (
    <span
      aria-hidden
      style={pending ? undefined : { background: `oklch(0.62 0.15 ${hueOf(member.name)})` }}
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-medium",
        pending ? "border border-dashed border-muted-foreground/50 text-muted-foreground" : "text-white",
      )}
    >
      {member.name.split(" ").map((part) => part[0]).join("")}
    </span>
  );
}

function Status({ status }: { status: Member["status"] }) {
  if (status === "pending") return <span className="text-xs text-muted-foreground">Pending</span>;
  return (
    <span className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="relative flex size-2">
        {status === "online" && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
        )}
        <span
          className={cn("relative size-2 rounded-full", status === "online" ? "bg-emerald-500" : "bg-muted-foreground/40")}
        />
      </span>
      {status === "online" ? "Online" : "Away"}
    </span>
  );
}

function MemberRow({ member }: { member: Member }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors duration-500 hover:bg-muted/50",
        SOFT,
        member.status === "pending" && "opacity-60",
      )}
    >
      <Face member={member} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">{member.name}</span>
        <span className="block text-xs text-muted-foreground">{member.role}</span>
      </span>
      <Status status={member.status} />
    </div>
  );
}

export default function TeamList() {
  const [open, setOpen] = useState(false);
  const hidden = TEAM.length - VISIBLE_MEMBERS;

  return (
    <div className="mx-auto w-full max-w-md">
      <Collapsible open={open} onOpenChange={setOpen} className={cn("p-3", TRAY)}>
        <p className="px-2 pb-2 pt-1 text-xs text-muted-foreground">Team · {TEAM.length}</p>
        {TEAM.slice(0, VISIBLE_MEMBERS).map((member) => (
          <MemberRow key={member.name} member={member} />
        ))}
        <CollapsibleContent>
          {TEAM.slice(VISIBLE_MEMBERS).map((member) => (
            <MemberRow key={member.name} member={member} />
          ))}
        </CollapsibleContent>
        <CollapsibleTrigger
          className={cn(
            "mt-2 h-11 w-full justify-center gap-2 rounded-full bg-[#F7F7F6] text-sm font-medium text-foreground dark:bg-background/50",
            "transition-colors duration-500 hover:bg-[#EFEFED] dark:hover:bg-background/70",
            SOFT,
          )}
        >
          {open ? "Show less" : `Show ${hidden} more`}
          <ChevronDownIcon
            animated={false}
            className={cn(
              "size-4 text-muted-foreground transition-transform duration-500",
              SOFT,
              "group-data-[state=open]:rotate-180",
            )}
          />
        </CollapsibleTrigger>
      </Collapsible>
    </div>
  );
}
```

## File tree

A project explorer: folders nest, and each keeps its own open state.

- `defaultOpen` is per-level, so you can expand a branch without expanding its parent.

```tsx
import React, { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import {
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  GitBranchIcon,
} from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

type TreeNode = {
  name: string;
  status?: "modified" | "new";
  open?: boolean;
  children?: TreeNode[];
};

const PROJECT: TreeNode[] = [
  {
    name: "src",
    open: true,
    children: [
      {
        name: "app",
        open: true,
        children: [
          { name: "layout.tsx" },
          { name: "page.tsx", status: "modified" },
          { name: "globals.css" },
        ],
      },
      {
        name: "components",
        children: [
          { name: "Button.tsx" },
          { name: "Card.tsx", status: "new" },
          { name: "Collapsible.tsx", status: "modified" },
        ],
      },
      { name: "lib", children: [{ name: "utils.ts" }] },
    ],
  },
  { name: "public", children: [{ name: "logo.svg" }] },
  { name: "package.json", status: "modified" },
  { name: "README.md" },
];

const STATUS_DOT = { modified: "bg-amber-500", new: "bg-emerald-500" } as const;

const countFiles = (nodes: TreeNode[]): number =>
  nodes.reduce((sum, node) => sum + (node.children ? countFiles(node.children) : 1), 0);

const countChanges = (nodes: TreeNode[]): number =>
  nodes.reduce(
    (sum, node) => sum + (node.children ? countChanges(node.children) : node.status ? 1 : 0),
    0,
  );

const TREE_ROW =
  "relative z-10 flex h-9 w-full items-center gap-2.5 rounded-xl px-2.5 text-left text-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring";

function TreeItem({
  node,
  path,
  selected,
  onSelect,
}: {
  node: TreeNode;
  path: string;
  selected: string;
  onSelect: (path: string) => void;
}) {
  if (!node.children) {
    const dot = node.name.lastIndexOf(".");
    const active = selected === path;
    return (
      <button
        type="button"
        data-pill
        aria-current={active ? "true" : undefined}
        onClick={() => onSelect(path)}
        className={cn(
          TREE_ROW,
          "pl-9 transition-[color,background-color] duration-500",
          SOFT,
          active
            ? "bg-[#F7F7F6] font-medium text-foreground dark:bg-muted"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <FileIcon className="size-4 shrink-0" />
        <span className="min-w-0 truncate">
          {node.name.slice(0, dot)}
          <span className="opacity-55">{node.name.slice(dot)}</span>
        </span>
        {node.status && (
          <span className={cn("ml-auto size-1.5 shrink-0 rounded-full", STATUS_DOT[node.status])}>
            <span className="sr-only">{node.status}</span>
          </span>
        )}
      </button>
    );
  }

  return (
    <Collapsible defaultOpen={node.open}>
      <CollapsibleTrigger data-pill className={cn(TREE_ROW, "justify-start text-foreground")}>
        <ChevronRightIcon
          animated={false}
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-500",
            SOFT,
            "group-data-[state=open]:rotate-90",
          )}
        />
        {/* The closed and open folder share one cell and trade places as it opens. */}
        <span className="grid size-4 shrink-0 *:col-start-1 *:row-start-1">
          <FolderIcon
            className={cn(
              "size-4 text-primary transition-[opacity,scale,filter] duration-500",
              SOFT,
              "group-data-[state=open]:scale-75 group-data-[state=open]:opacity-0 group-data-[state=open]:blur-[2px]",
            )}
          />
          <FolderOpenIcon
            className={cn(
              "size-4 scale-75 text-primary opacity-0 blur-[2px] transition-[opacity,scale,filter] duration-500",
              SOFT,
              "group-data-[state=open]:scale-100 group-data-[state=open]:opacity-100 group-data-[state=open]:[filter:none]",
            )}
          />
        </span>
        <span className="font-medium">{node.name}</span>
        <span className="ml-auto text-xs tabular-nums text-muted-foreground">
          {countFiles(node.children)}
        </span>
      </CollapsibleTrigger>
      {/* The before: rule draws this level's guide line under the chevron. */}
      <CollapsibleContent className="relative pl-6 before:absolute before:inset-y-1 before:left-4.5 before:w-px before:bg-foreground/10">
        {node.children.map((child) => (
          <TreeItem
            key={child.name}
            node={child}
            path={path + "/" + child.name}
            selected={selected}
            onSelect={onSelect}
          />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

export default function FileTree() {
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const [selected, setSelected] = useState("src/app/page.tsx");
  const changes = countChanges(PROJECT);

  return (
    <div className="mx-auto w-full max-w-md">
      {/* Folders opening or closing move the rows under the pointer, so hide the pill then. */}
      <div {...containerProps} onClick={hide} className={cn("relative p-2", TRAY)}>
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0"
        />
        <div className="flex items-center justify-between gap-3 px-2.5 pb-2.5 pt-2">
          <span className="text-[15px] font-medium tracking-[-0.01em] text-foreground">avara-ui</span>
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F6] px-2.5 py-1 text-xs text-muted-foreground dark:bg-background/50">
              <GitBranchIcon className="size-3.5" />
              main
            </span>
            <span className="text-xs tabular-nums text-muted-foreground">{changes} changes</span>
          </span>
        </div>
        {PROJECT.map((node) => (
          <TreeItem key={node.name} node={node} path={node.name} selected={selected} onSelect={setSelected} />
        ))}
      </div>
    </div>
  );
}
```

## About Shadcn Collapsible

**What it is.** `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` and `CollapsibleIndicator` make a composable expand/collapse panel that nests to any depth (file trees, settings drawers). The `card` variant is a borderless white tray with a well-grey content panel and a plus that turns into a minus.

**How it is built.** `CollapsibleContent` eases `grid-template-rows` from `0fr` to `1fr` over 560 ms, so no height is measured in JavaScript and no animation library is needed. Its direct children blur in 45 ms apart once the panel has started to grow, and leave quickly. The CSS ships inside the component and honours `prefers-reduced-motion`. The examples use icons from the `ui-animated-icons` item, which installs with it.

**When to use it.** Use `Collapsible` for single disclosures or nested file trees. For coordinated multi-item FAQ lists, use [Accordion](https://avaraui.com/docs/reactjs/accordion).

## For AI agents

**When to use**

- Single expandable panels: settings, order summaries, advanced filters, release notes, a "show more" list, or nested file trees (`defaultOpen` per level)

**When not to use**

- Multi-item FAQ or exclusive-open sections — use [Accordion](https://avaraui.com/docs/reactjs/accordion)

**Agent notes**

- Named exports: `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` from `@/components/custom/blocks/CollapsibleBlock`
- `CollapsibleTrigger` and `CollapsibleContent` read the root's context and throw if rendered outside a `Collapsible`.
- Closed content stays mounted but is `visibility:hidden`, so it is out of the tab order. Lazy-load heavy children yourself.
- Direct children of `CollapsibleContent` cascade in one after another; give each row its own element rather than wrapping them all in one.
- `variant` is `plain` (default, no surface) or `card`. Put `CollapsibleIndicator` inside a `CollapsibleTrigger`.
- Style the open state with the `data-state="open"` / `"closed"` attribute that the root, trigger and content all carry; the trigger also sets `aria-expanded`.

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Collapsible` | `open` | `boolean` | `undefined` | The controlled open state of the collapsible. Must be used in conjunction with `onOpenChange`. |
| `Collapsible` | `defaultOpen` | `boolean` | `false` | The initial open state of the collapsible when it is first rendered. Used for uncontrolled state management. |
| `Collapsible` | `variant` | `"plain" \| "card"` | `"plain"` | `card` adds the soft white tray, the well-grey content panel and trigger hover. `plain` carries no surface. |
| `Collapsible` | `onOpenChange` | `(open: boolean) => void` | `undefined` | Event handler called when the open state of the collapsible changes. |
| `Collapsible` | `disabled` | `boolean` | `false` | When true, prevents the user from interacting with the `CollapsibleTrigger`. |
| All Components | `className` | `string` | `undefined` | Standard Tailwind CSS overrides for customized styling or spacing. |

## Works with other components

- Pair `Collapsible` inside [Card](https://avaraui.com/docs/reactjs/card) or [Sidebar](https://avaraui.com/docs/reactjs/sidebar) navigation trees.
- Use [Accordion](https://avaraui.com/docs/reactjs/accordion) when you want a styled multi-row FAQ list.

## Can Collapsible panels be nested inside each other?

Yes. Each `Collapsible` creates its own context and open state, from `defaultOpen` or the controlled `open` prop. A `CollapsibleTrigger` therefore only toggles its nearest parent `Collapsible`, so a file tree can expand a child folder without opening or closing its parent.

## How do I control a Collapsible from my own state?

Pass `open` together with `onOpenChange`. Once `open` is defined the component is controlled and never updates itself, so the panel only moves when your handler changes the value. Leave `open` undefined and set `defaultOpen` for the uncontrolled mode, where the root keeps its own state.

## How do I change the trigger label or icon when the panel is open?

Style from the `data-state` attribute. The trigger is already a `group` and carries `data-state="open"` or `"closed"`, so a class such as `group-data-[state=open]:rotate-90` on a chevron inside it works without any state of your own. `CollapsibleIndicator` does this for you. The trigger also sets `aria-expanded` and `aria-controls` for assistive technology.

## What happens to the content when a Collapsible is closed?

It stays in the DOM. `CollapsibleContent` keeps its children mounted, collapses the grid row to `0fr`, fades the children out and sets `aria-hidden`. Once the close animation ends it also becomes `visibility:hidden`, so inputs and links inside a closed panel cannot take keyboard focus. Heavy children are still mounted, so render those conditionally.

## What does the disabled prop do on Collapsible?

It blocks toggling. With `disabled` on the root, the trigger renders as a disabled button at 60% opacity and `onOpenChange` is not called, even in controlled mode. The root and trigger also expose `data-disabled`, so you can style that state. It does not force the panel open or closed.

## Does Collapsible need Next.js or extra packages?

No. The file has no `next/*` imports and has no npm dependencies of its own, so it works in Vite and any other React app. The registry item pulls in `utils` and the `ui-animated-icons` set used by the examples. It is marked `"use client"`, which Next.js needs because it uses state and context.

---

Live previews and every example: https://avaraui.com/docs/nextjs/collapsible
