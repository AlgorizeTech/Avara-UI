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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { BellIcon, ShieldIcon } from "@/components/custom/ui/animated-icons";

// Icon tile, text and the morphing plus/minus chip. The trigger is a "group",
// so the tile can follow its data-state with no state of your own.
function Header({ icon, title, note }) {
  return (
    <>
      <span className="flex items-center gap-4">
        <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-[background-color,color] duration-500 group-hover:text-primary group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground">
          {icon}
        </span>
        <span className="text-left">
          <span className="block text-[15px] font-medium text-foreground">{title}</span>
          <span className="block text-xs text-muted-foreground">{note}</span>
        </span>
      </span>
      <CollapsibleIndicator />
    </>
  );
}

export default function SettingsPanel() {
  return (
    <div className="w-full max-w-lg space-y-3">
      <Collapsible variant="card" defaultOpen>
        <CollapsibleTrigger>
          <Header icon={<BellIcon className="size-5" />} title="Push notifications" note="Manage your alert preferences" />
        </CollapsibleTrigger>

        {/* Direct children of CollapsibleContent blur in one after another. */}
        <CollapsibleContent>
          <label className="flex items-center justify-between py-1.5 text-sm font-medium text-foreground">
            Email alerts
            <input type="checkbox" defaultChecked className="size-4 accent-primary" />
          </label>
          <label className="flex items-center justify-between py-1.5 text-sm font-medium text-foreground">
            SMS alerts
            <input type="checkbox" className="size-4 accent-primary" />
          </label>
        </CollapsibleContent>
      </Collapsible>

      {/* Second card starts closed: defaultOpen is per instance. */}
      <Collapsible variant="card">
        <CollapsibleTrigger>
          <Header icon={<ShieldIcon className="size-5" />} title="Security & API" note="Tokens and authentication" />
        </CollapsibleTrigger>
        <CollapsibleContent>
          <p className="text-xs">Production key</p>
          <input
            type="password"
            value="sk_live_123456789"
            readOnly
            aria-label="Production key"
            className="mt-2 h-10 w-full rounded-full bg-foreground/5 px-4 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </CollapsibleContent>
      </Collapsible>
    </div>
  );
}
```

## Order summary

The total stays visible while the line items fold away.

```tsx
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { ShoppingBagIcon } from "@/components/custom/ui/animated-icons";

const lines = [
  { name: "Linen overshirt", note: "Sand, size M", price: 89 },
  { name: "Canvas tote, 2 pack", note: "Natural", price: 38 },
  { name: "Wool socks, 3 pack", note: "Charcoal, size L", price: 21 },
];
const shipping = 6;
const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function OrderSummary() {
  const subtotal = lines.reduce((sum, line) => sum + line.price, 0);
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + shipping + tax;

  return (
    <Collapsible variant="card" className="w-full max-w-lg">
      <CollapsibleTrigger>
        <span className="flex items-center gap-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-[background-color,color] duration-500 group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground">
            <ShoppingBagIcon className="size-5" />
          </span>
          <span className="text-left">
            <span className="block text-[15px] font-medium text-foreground">Order summary</span>
            <span className="block text-xs text-muted-foreground">{lines.length} items</span>
          </span>
        </span>
        {/* The total stays visible while the panel is closed. */}
        <span className="flex items-center gap-3">
          <span className="text-sm font-medium tabular-nums text-foreground">{money.format(total)}</span>
          <CollapsibleIndicator />
        </span>
      </CollapsibleTrigger>

      {/* Every direct child blurs in in turn, so keep each row its own element. */}
      <CollapsibleContent>
        {lines.map((line) => (
          <div key={line.name} className="flex items-center justify-between gap-4 py-1.5">
            <span>
              <span className="block text-sm font-medium text-foreground">{line.name}</span>
              <span className="block text-xs">{line.note}</span>
            </span>
            <span className="text-sm tabular-nums text-foreground">{money.format(line.price)}</span>
          </div>
        ))}
        <div className="mt-1 space-y-1 py-1.5 text-xs">
          <p className="flex justify-between">Shipping <span className="tabular-nums">{money.format(shipping)}</span></p>
          <p className="flex justify-between">Estimated tax <span className="tabular-nums">{money.format(tax)}</span></p>
        </div>
        <div className="mt-1 flex items-center justify-between rounded-full bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
          Total <span className="tabular-nums">{money.format(total)}</span>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
```

## Advanced filters

What is active stays readable while the panel is closed.

```tsx
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { RotateCcwIcon, SlidersHorizontalIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const categories = ["Sneakers", "Boots", "Loafers", "Sandals"];
const sizes = ["7", "8", "9", "10", "11"];

function Chip({ active, onClick, children }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-9 rounded-full px-4 text-sm font-medium transition-[background-color,color,box-shadow] duration-500",
        active
          ? "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
          : "bg-foreground/5 text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

const toggle = (set, value) => {
  const next = new Set(set);
  if (!next.delete(value)) next.add(value);
  return next;
};

export default function AdvancedFilters() {
  const [picked, setPicked] = useState(() => new Set(["Sneakers", "9"]));
  const [inStock, setInStock] = useState(true);
  const active = picked.size + (inStock ? 1 : 0);

  return (
    <Collapsible variant="card" defaultOpen className="w-full max-w-lg">
      <CollapsibleTrigger>
        <span className="flex items-center gap-4">
          <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-[background-color,color] duration-500 group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground">
            <SlidersHorizontalIcon className="size-5" />
          </span>
          <span className="text-left">
            <span className="block text-[15px] font-medium text-foreground">Advanced filters</span>
            <span className="block text-xs text-muted-foreground">Narrow down the catalogue</span>
          </span>
        </span>
        <span className="flex items-center gap-3">
          {/* What is active stays readable while the panel is folded. */}
          {active > 0 && (
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium tabular-nums text-primary">
              {active} active
            </span>
          )}
          <CollapsibleIndicator />
        </span>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <div>
          <p className="mb-2 text-xs">Category</p>
          <div className="flex flex-wrap gap-2">
            {categories.map((name) => (
              <Chip key={name} active={picked.has(name)} onClick={() => setPicked(toggle(picked, name))}>{name}</Chip>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <p className="mb-2 text-xs">Size</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => (
              <Chip key={size} active={picked.has(size)} onClick={() => setPicked(toggle(picked, size))}>{size}</Chip>
            ))}
          </div>
        </div>
        <label className="mt-3 flex items-center justify-between py-1.5 text-sm font-medium text-foreground">
          In stock only
          <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} className="size-4 accent-primary" />
        </label>
        <div className="mt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => { setPicked(new Set()); setInStock(false); }}
            className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors duration-500 hover:text-foreground"
          >
            <RotateCcwIcon className="size-4" />
            Clear all
          </button>
          <button type="button" className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors duration-500 hover:bg-primary/90">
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
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { SparklesIcon, ZapIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const DOT = { New: "bg-emerald-500", Improved: "bg-primary", Fixed: "bg-amber-500" };

const releases = [
  {
    version: "2.4.0", date: "Nov 24", title: "Saved views and shared filters", icon: <SparklesIcon className="size-5" />, latest: true,
    changes: [
      { tag: "New", text: "Save any filter combination as a view and share its link with your team." },
      { tag: "Fixed", text: "Exports no longer drop the last row of a view with 1,000 results." },
    ],
  },
  {
    version: "2.3.2", date: "Nov 9", title: "Faster dashboards", icon: <ZapIcon className="size-5" />,
    changes: [
      { tag: "Improved", text: "Charts load in about half the time on accounts with a year of history." },
    ],
  },
];

export default function ReleaseNotes() {
  return (
    <div className="w-full max-w-lg space-y-3">
      {/* Separate roots: each entry opens on its own, so several can be open at once. */}
      {releases.map((release) => (
        <Collapsible key={release.version} variant="card" defaultOpen={release.latest}>
          <CollapsibleTrigger>
            <span className="flex items-center gap-4">
              <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground transition-[background-color,color] duration-500 group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground">
                {release.icon}
              </span>
              <span className="text-left">
                <span className="block text-[15px] font-medium text-foreground">{release.title}</span>
                <span className="block text-xs text-muted-foreground">v{release.version}, {release.date}</span>
              </span>
            </span>
            <span className="flex items-center gap-3">
              {release.latest && (
                <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">Latest</span>
              )}
              <CollapsibleIndicator />
            </span>
          </CollapsibleTrigger>
          <CollapsibleContent>
            {release.changes.map((change) => (
              <p key={change.text} className="flex items-start gap-3 py-1.5 leading-relaxed">
                <span className="mt-[3px] inline-flex w-20 shrink-0 items-center gap-2 text-xs font-medium text-foreground">
                  <span className={cn("size-1.5 rounded-full", DOT[change.tag])} />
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
import { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import { ChevronDownIcon } from "@/components/custom/ui/animated-icons";

const team = [
  { name: "Ana Watson", role: "Owner", src: "/team/ana.jpg" },
  { name: "Tom Hardy", role: "Engineering", src: "/team/tom.jpg" },
  { name: "Mara Jade", role: "Design", src: "/team/mara.jpg" },
  { name: "Leo Silva", role: "Finance", src: "/team/leo.jpg" },
  { name: "June Carter", role: "Support", src: "/team/june.jpg" },
];
const VISIBLE = 3;

function Row({ member }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors duration-500 hover:bg-muted/50">
      <img src={member.src} alt="" className="size-9 rounded-full object-cover" />
      <span>
        <span className="block text-sm font-medium text-foreground">{member.name}</span>
        <span className="block text-xs text-muted-foreground">{member.role}</span>
      </span>
    </div>
  );
}

export default function TeamList() {
  // Controlled, so the trigger label can follow the state.
  const [open, setOpen] = useState(false);

  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="w-full max-w-sm rounded-[1.75rem] bg-card p-3 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]"
    >
      <p className="px-2 pb-2 pt-1 text-xs text-muted-foreground">Team · {team.length}</p>
      {team.slice(0, VISIBLE).map((member) => <Row key={member.name} member={member} />)}

      {/* The content comes first in the markup; the trigger sits below it. */}
      <CollapsibleContent>
        {team.slice(VISIBLE).map((member) => <Row key={member.name} member={member} />)}
      </CollapsibleContent>

      <CollapsibleTrigger className="mt-2 h-11 w-full justify-center gap-2 rounded-full bg-[#F7F7F6] text-sm font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70">
        {open ? "Show less" : "Show " + (team.length - VISIBLE) + " more"}
        <ChevronDownIcon animated={false} className="size-4 text-muted-foreground transition-transform duration-500 group-data-[state=open]:rotate-180" />
      </CollapsibleTrigger>
    </Collapsible>
  );
}
```

## File tree

A project explorer: folders nest, and each keeps its own open state.

- `defaultOpen` is per-level, so you can expand a branch without expanding its parent.

```tsx
import { useState } from "react";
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
} from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";

const project = [
  {
    name: "src",
    open: true,
    children: [
      { name: "app", open: true, children: [{ name: "layout.tsx" }, { name: "page.tsx" }] },
      { name: "components", children: [{ name: "Button.tsx" }, { name: "Collapsible.tsx" }] },
    ],
  },
  { name: "package.json" },
];

const ROW = "relative z-10 flex h-9 w-full items-center gap-2.5 rounded-xl px-2.5 text-left text-sm transition-colors duration-300";

// Collapsibles nest freely: every folder owns its own open state.
function Item({ node, path, selected, onSelect }) {
  if (!node.children) {
    const active = selected === path;
    return (
      <button
        type="button"
        data-pill
        onClick={() => onSelect(path)}
        className={cn(ROW, "pl-9", active ? "bg-[#F7F7F6] font-medium text-foreground dark:bg-muted" : "text-muted-foreground hover:text-foreground")}
      >
        <FileIcon className="size-4 shrink-0" />
        {node.name}
      </button>
    );
  }

  return (
    <Collapsible defaultOpen={node.open}>
      <CollapsibleTrigger data-pill className={cn(ROW, "justify-start text-foreground")}>
        <ChevronRightIcon animated={false} className="size-4 text-muted-foreground transition-transform duration-500 group-data-[state=open]:rotate-90" />
        {/* The closed and open folder trade places as the panel opens. */}
        <span className="grid size-4 *:col-start-1 *:row-start-1">
          <FolderIcon className="size-4 text-primary transition-[opacity,scale] duration-500 group-data-[state=open]:scale-75 group-data-[state=open]:opacity-0" />
          <FolderOpenIcon className="size-4 scale-75 text-primary opacity-0 transition-[opacity,scale] duration-500 group-data-[state=open]:scale-100 group-data-[state=open]:opacity-100" />
        </span>
        <span className="font-medium">{node.name}</span>
      </CollapsibleTrigger>
      {/* The before: rule draws this level's guide line under the chevron. */}
      <CollapsibleContent className="relative pl-6 before:absolute before:inset-y-1 before:left-4.5 before:w-px before:bg-foreground/10">
        {node.children.map((child) => (
          <Item key={child.name} node={child} path={path + "/" + child.name} selected={selected} onSelect={onSelect} />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

export default function FileTree() {
  const [selected, setSelected] = useState("src/app/page.tsx");
  // One highlight slides to the row under the pointer; hide it when a folder moves the rows.
  const { containerProps, pillRef, hide } = useHoverPill();

  return (
    <div {...containerProps} onClick={hide} className="relative w-full max-w-sm rounded-[1.75rem] bg-card p-2 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
      <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0" />
      {project.map((node) => (
        <Item key={node.name} node={node} path={node.name} selected={selected} onSelect={setSelected} />
      ))}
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
