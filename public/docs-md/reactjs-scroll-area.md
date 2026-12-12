---
title: "Shadcn Scroll Area"
description: "Shadcn Scroll Area. A scroll container with a soft overlay scrollbar, edge fades that melt into the surface, a hover pill that glides between rows."
url: https://avaraui.com/docs/nextjs/scroll-area
---

# Shadcn Scroll Area

A scroll container with a soft overlay scrollbar, edge fades that melt into the surface, a hover pill that glides between rows, and a tab rail with a sliding pill.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/scroll-area.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/scroll-area
```

## Hover pill list

A tray list with a slim thumb that fades in with a blur, soft fades on the edges that hold more, and one pill that glides to the row under the pointer.

- `hoverPill` adds one highlight that slides to the item marked `data-pill`.
- `className` carries the height; without one there is nothing to scroll.

```tsx
import { ScrollArea } from "@/components/custom/blocks/ScrollAreaBlock";

const logo = (slug: string, hex: string) => `https://cdn.simpleicons.org/${slug}/${hex}`;

function Tile({ src }: { src: string }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.18)]">
      <img src={src} alt="" className="size-5 object-contain" />
    </span>
  );
}

const apps = [
  { name: "Stripe", note: "Payments and invoices", logo: logo("stripe", "635BFF"), on: true },
  { name: "Figma", note: "Design files and tokens", logo: logo("figma", "F24E1E"), on: true },
  { name: "Notion", note: "Docs and wikis", logo: logo("notion", "000000"), on: false },
  { name: "Linear", note: "Issues and cycles", logo: logo("linear", "5E6AD2"), on: true },
  { name: "Discord", note: "Team messaging", logo: logo("discord", "5865F2"), on: true },
  { name: "GitHub", note: "Repos and pull requests", logo: logo("github", "181717"), on: true },
  { name: "Vercel", note: "Deploys and previews", logo: logo("vercel", "000000"), on: false },
  { name: "Shopify", note: "Storefront and orders", logo: logo("shopify", "7AB55C"), on: false },
  { name: "Supabase", note: "Database and auth", logo: logo("supabase", "3FCF8E"), on: true },
  { name: "Framer", note: "Sites and prototypes", logo: logo("framer", "0055FF"), on: false },
];

export default function ListExample() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
          <div className="px-3 pb-2 pt-3">
            <p className="text-sm font-medium text-foreground">Connected apps</p>
            <p className="text-xs text-muted-foreground">{apps.filter((a) => a.on).length} of {apps.length} on</p>
          </div>
          <ScrollArea hoverPill className="h-[320px] rounded-[1.25rem]" contentClassName="px-1 pb-1">
            {apps.map((app) => (
              <div
                key={app.name}
                data-reveal
                data-pill
                className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-2"
              >
                <Tile src={app.logo} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">{app.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{app.note}</p>
                </div>
                <span
                  className={
                    app.on
                      ? "inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F6] px-2.5 py-1 text-xs text-foreground dark:bg-background/50"
                      : "inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F6] px-2.5 py-1 text-xs text-muted-foreground opacity-60 dark:bg-background/50"
                  }
                >
                  <span className={app.on ? "size-1.5 rounded-full bg-emerald-500" : "size-1.5 rounded-full bg-muted-foreground/50"} />
                  {app.on ? "On" : "Off"}
                </span>
              </div>
            ))}
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}
```

## Scrolling tabs

A tab rail that scrolls sideways when it runs out of room. One pill slides to the active tab and a fainter one follows the pointer.

- `ScrollAreaTabs` wraps a horizontal `ScrollArea` and brings the active tab into view.

```tsx
import { useRef, useState } from "react";
import { ScrollAreaTabs } from "@/components/custom/blocks/ScrollAreaBlock";
import { useSwapBlur } from "@/lib/animate";

const logo = (slug: string, hex: string) => `https://cdn.simpleicons.org/${slug}/${hex}`;

function Tile({ src }: { src: string }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.18)]">
      <img src={src} alt="" className="size-5 object-contain" />
    </span>
  );
}

const tabs = [
  { value: "stripe", label: "Stripe", logo: logo("stripe", "635BFF") },
  { value: "figma", label: "Figma", logo: logo("figma", "F24E1E") },
  { value: "linear", label: "Linear", logo: logo("linear", "5E6AD2") },
  { value: "discord", label: "Discord", logo: logo("discord", "5865F2") },
  { value: "github", label: "GitHub", logo: logo("github", "181717") },
  { value: "supabase", label: "Supabase", logo: logo("supabase", "3FCF8E") },
  { value: "vercel", label: "Vercel", logo: logo("vercel", "000000") },
  { value: "framer", label: "Framer", logo: logo("framer", "0055FF") },
];

const about: Record<string, string> = {
  stripe: "Charge cards, send invoices and reconcile payouts without leaving the dashboard.",
  figma: "Pull colours, type and spacing tokens straight from your design files.",
  linear: "Turn feedback into issues and keep cycles in step with what ships.",
  discord: "Post deploys, alerts and approvals to the channels your team already reads.",
  github: "Link pull requests to tasks and watch checks land in real time.",
  supabase: "Query your database and manage auth users from one place.",
  vercel: "Open a preview for every branch and promote it with one click.",
  framer: "Publish marketing pages that stay in sync with your product.",
};

export default function TabsExample() {
  const [value, setValue] = useState("stripe");
  const panel = useRef<HTMLDivElement>(null);
  useSwapBlur(panel, value);
  const current = tabs.find((t) => t.value === value)!;
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
          <ScrollAreaTabs tabs={tabs} value={value} onValueChange={setValue} aria-label="Integrations" />
          <div ref={panel} className="flex items-start gap-3 px-1 pb-1 pt-5">
            <span data-swap><Tile src={current.logo} /></span>
            <div className="min-w-0">
              <p data-swap className="text-sm font-medium text-foreground">{current.label}</p>
              <p data-swap className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{about[value]}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## Snap rail

A horizontal rail of cards that snaps to each card. A mouse wheel pans it sideways and hands the page back at either end.

- Set `orientation="horizontal"` and `snap`, then give each item `snap-start`.
- Use `variant="well"` for a groove with a lifted thumb, like the sliding pill.

```tsx
import { ScrollArea } from "@/components/custom/blocks/ScrollAreaBlock";

const logo = (slug: string, hex: string) => `https://cdn.simpleicons.org/${slug}/${hex}`;

function Tile({ src }: { src: string }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.18)]">
      <img src={src} alt="" className="size-5 object-contain" />
    </span>
  );
}

const releases = [
  { name: "Stripe", version: "v14.2", note: "Billing portal links", logo: logo("stripe", "635BFF") },
  { name: "Figma", version: "v9.0", note: "Variables sync", logo: logo("figma", "F24E1E") },
  { name: "Linear", version: "v3.8", note: "Cycle reports", logo: logo("linear", "5E6AD2") },
  { name: "Discord", version: "v5.1", note: "Threaded alerts", logo: logo("discord", "5865F2") },
  { name: "GitHub", version: "v2.7", note: "Check annotations", logo: logo("github", "181717") },
  { name: "Supabase", version: "v1.9", note: "Row level previews", logo: logo("supabase", "3FCF8E") },
];

export default function SnapExample() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
          <p className="px-3 pb-2 pt-3 text-sm font-medium text-foreground">Latest releases</p>
          <ScrollArea
            orientation="horizontal"
            snap
            className="rounded-[1.25rem]"
            contentClassName="flex gap-2 px-1 pb-5"
            variant="well"
          >
          {releases.map((r) => (
            <article
              key={r.name}
              data-reveal
              className="w-[12rem] shrink-0 snap-start rounded-[1.25rem] bg-[#F7F7F6] p-4 dark:bg-background/50 sm:w-[14rem]"
            >
              <Tile src={r.logo} />
              <p className="mt-4 text-sm font-medium text-foreground">{r.name}</p>
              <p className="text-xs text-muted-foreground">{r.note}</p>
              <span className="mt-4 inline-flex rounded-full bg-card px-2.5 py-1 text-xs text-foreground">
                {r.version}
              </span>
            </article>
          ))}
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}
```

## Both axes

A wide table that scrolls in both directions, with fades on every edge that still has content.

- Set `orientation="both"` to scroll either way; the bars share the corner without overlapping.

```tsx
import { ScrollArea } from "@/components/custom/blocks/ScrollAreaBlock";

const logo = (slug: string, hex: string) => `https://cdn.simpleicons.org/${slug}/${hex}`;

const columns = ["Free", "Starter", "Pro", "Team", "Business", "Enterprise"];
const rows = [
  { name: "Projects", cells: ["3", "10", "50", "200", "1,000", "Unlimited"] },
  { name: "Members", cells: ["1", "3", "10", "25", "100", "Unlimited"] },
  { name: "Storage", cells: ["1 GB", "10 GB", "100 GB", "500 GB", "2 TB", "Custom"] },
  { name: "Integrations", cells: ["2", "5", "15", "40", "All", "All"] },
  { name: "History", cells: ["7 days", "30 days", "90 days", "1 year", "3 years", "Custom"] },
  { name: "Support", cells: ["Docs", "Email", "Email", "Priority", "Priority", "Dedicated"] },
];

export default function GridExample() {
  return (
    <ScrollArea
      orientation="both"
      className="h-[300px] rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
      contentClassName="p-3"
      variant="well"
    >
      <table className="w-max min-w-full border-separate border-spacing-0 text-left text-xs sm:text-sm">
        <thead>
          <tr>
            <th className="px-3 py-2 font-normal text-muted-foreground">Plan</th>
            {columns.map((c) => (
              <th key={c} className="px-4 py-2 font-medium text-foreground">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} data-reveal>
              <td className="whitespace-nowrap rounded-l-2xl px-3 py-3 text-muted-foreground">{row.name}</td>
              {row.cells.map((cell, i) => (
                <td key={columns[i]} className="whitespace-nowrap px-4 py-3 text-foreground">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollArea>
  );
}
```

## About Shadcn Scroll Area

**What it is.** `ScrollArea` is a scroll container with a slim overlay scrollbar, soft edge fades and an optional sliding hover pill. `ScrollAreaTabs` is a tab rail built on it, with one pill that glides to the active tab.

**How it is built.** Scrolling stays native, so touch, wheel, keyboard and find-in-page work, and the scrollbar is drawn on top: a draggable thumb that fades in with a blur while you scroll or hover. Styling uses theme tokens only, the pill comes from `useHoverPill`, the entrance from `useBlurReveal`, and transitions drop to zero under `prefers-reduced-motion`.

**When to use it.** Use it for lists, feeds, tab rails, card rails and tables with a fixed height or width. Pass a height, and match `ground` to the surface behind so the fades blend.

## For AI agents

**When to use**

- A bounded list, rail or table that should scroll with a soft, consistent scrollbar and edge fades.
- A row of tabs that must scroll on small screens (`ScrollAreaTabs`).

**When not to**

- Very large datasets: pair it with a virtualizer. Page-level scrolling: leave the browser scrollbar alone.
- Tabs that show panels: use [Tabs](https://avaraui.com/docs/reactjs/tabs).

**Agent notes**

- Import: `import { ScrollArea, ScrollAreaTabs } from "@/components/custom/blocks/ScrollAreaBlock"`. The old `ScrollAreaBlock` name still works, but `color`, `hideTrack` and the `minimal` and `glass` variants are gone.
- Always give the area a height (or width). For `hoverPill`, mark each item `data-pill` and `relative z-10`. For `snap`, give items `snap-start`. Mark items `data-reveal` for the entrance.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/scroll-area

**When to use it.** A scroll container with a soft overlay scrollbar and edge fades, in two skins: a bare thumb, or a groove with a lifted thumb.

**Gotchas:**

- Both are looks of the one `scroll-area` item: install it once and set `variant`.
- The container needs a height or width, or there is nothing to scroll.
- Direction is `orientation`; the sliding hover pill is `hoverPill`; `ScrollAreaTabs` is a scrolling tab rail from the same file.

### The 2 variants

1. **Default** (`default`): A bare thumb that fades in with a blur while you hover or scroll.
   - Live: https://avaraui.com/view/scroll-area/default
   - Best for: lists and feeds inside a card or tray; chat threads and menus
   - Avoid if: the bar must always be visible against a busy background
   - Traits: thumb only, auto-hides, edge fades
   - Install: `npx shadcn@latest add @avara-ui/scroll-area`
   - Set these props: `{"variant":"default"}`
   - Docs: https://avaraui.com/docs/nextjs/scroll-area#hover-pill-list
2. **Well** (`well`): A soft groove with a lifted thumb, matching the sliding pill look.
   - Live: https://avaraui.com/view/scroll-area/well
   - Best for: card rails and tables; areas where the bar should read as a control
   - Avoid if: the area is narrow and the groove would crowd the content
   - Traits: groove behind the thumb, lifted pill thumb
   - Install: `npx shadcn@latest add @avara-ui/scroll-area`
   - Set these props: `{"variant":"well"}`
   - Docs: https://avaraui.com/docs/nextjs/scroll-area#snap-rail

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "well"` | `"default"` | Scrollbar skin: a bare thumb, or a groove with a lifted thumb. |
| `orientation` | `"vertical" \| "horizontal" \| "both"` | `"vertical"` | Which axes scroll. |
| `ground` | `"card" \| "background"` | `"card"` | Colour the edge fades melt into. |
| `autoHide` | `boolean` | `true` | Fade the bar out until the pointer is over the area or it scrolls. |
| `scrollbar` | `boolean` | `true` | Draw the bar. Turn off for touch rails. |
| `fade` | `boolean` | `true` | Fade the edges that still have content beyond them. |
| `hoverPill` | `boolean` | `false` | One highlight slides to the hovered `data-pill` item. |
| `pillClassName` | `string` |  | Classes for that highlight. |
| `reveal` | `boolean` | `true` | Blur `data-reveal` children in once when the area scrolls into view. |
| `wheelToHorizontal` | `boolean` | `true` | Horizontal only: the wheel pans sideways and hands back at the ends. |
| `snap` | `boolean` | `false` | CSS scroll snapping; items carry `snap-start`. |
| `contentClassName` | `string` |  | Classes for the wrapper around the children (padding, gap). |
| `ref` | `Ref<HTMLDivElement>` |  | The scrolling viewport. |

`ScrollAreaTabs` takes `tabs` (`{ value, label, logo? }[]`), `value`, `onValueChange`, `className` and `aria-label`.

## Works with other components

- Put a long [Item](https://avaraui.com/docs/reactjs/item) list inside it, or use it in [Resizable](https://avaraui.com/docs/reactjs/resizable) panes and [Command Palette](https://avaraui.com/docs/reactjs/command-palette) lists.
- Choose [Tabs](https://avaraui.com/docs/reactjs/tabs) when the tabs control panels; use `ScrollAreaTabs` for a compact scrolling rail.

## How do I make a scroll area with a custom scrollbar in React?

Wrap the content in `ScrollArea` and give it a height, for example `className="h-80"`. The viewport scrolls natively and the thumb is drawn over it, so no browser-specific CSS is needed.

## Why is my ScrollArea not scrolling?

It needs a height (or a width for `orientation="horizontal"`). Horizontal content also needs to be wider than the area, which `ScrollArea` handles by sizing its content wrapper to `w-max`.

## How do I stop the scrollbar hiding?

Set `autoHide={false}`. By default the bar fades in with a blur while you hover or scroll and fades out about a second later.

## How do the edge fades match my background?

They blend into `ground`: `"card"` for areas on `bg-card`, `"background"` for areas on the page. Turn them off with `fade={false}`.

## How do I get the pill that follows the pointer?

Set `hoverPill`, then mark each row `data-pill` with `relative z-10`. Call it on tab rails and menus, not on grids of separate cards.

---

Live previews and every example: https://avaraui.com/docs/nextjs/scroll-area
