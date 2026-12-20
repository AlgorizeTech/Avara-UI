---
title: "Shadcn Sidebar"
description: "Shadcn Sidebar. App sidebars that fold to an icon rail on desktop and open as a drawer on mobile, in categorized, grouped, compact, indicator and curved styles."
url: https://avaraui.com/docs/nextjs/sidebar
---

# Shadcn Sidebar

App sidebars that fold to an icon rail on desktop and open as a drawer on a phone.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/sidebar-indicator.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/sidebar-indicator
```

### Indicator

A primary bar marks the active row. Groups sit under sentence-case labels, with a gradient promo card at the bottom.

- `groups` holds the labelled groups; a divider is drawn between them. `badge` shows a count.
- `promo` takes `icon` for the round chip and `actionIcon` for the arrow after the label.

```tsx
"use client";

import { SidebarShellPage } from "@/preview/demos/sidebar-examples/shell-page";
import {
  IndicatorSidebar,
  IndicatorSidebarProvider,
  IndicatorSidebarTrigger,
  type IndicatorSidebarGroup,
} from "@/components/custom/blocks/SidebarIndicatorBlock";
import {
  ArrowUpRightIcon,
  CircleHelpIcon,
  LayoutGridIcon,
  MessageCircleIcon,
  PackageIcon,
  RocketIcon,
  SettingsIcon,
  ShoppingBagIcon,
  UserIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with your own routes. Nothing below is read by the component itself.
const GROUPS: IndicatorSidebarGroup[] = [
  {
    id: "main",
    label: "Main Menu",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <LayoutGridIcon /> },
      {
        id: "products",
        label: "Products",
        icon: <PackageIcon />,
        children: [
          { id: "products-all", label: "All products" },
          {
            id: "products-catalog",
            label: "Catalog",
            children: [
              { id: "products-categories", label: "Categories" },
              { id: "products-brands", label: "Brands" },
            ],
          },
          { id: "products-stock", label: "Stock" },
        ],
      },
      { id: "order", label: "Order", icon: <ShoppingBagIcon /> },
      { id: "customers", label: "Customers", icon: <UsersIcon /> },
      { id: "chat", label: "Chat", icon: <MessageCircleIcon />, badge: "16" },
    ],
  },
  {
    id: "other",
    label: "Other",
    items: [
      { id: "account", label: "Account", icon: <UserIcon /> },
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
      { id: "help", label: "Help Center", icon: <CircleHelpIcon /> },
    ],
  },
];

export default function SidebarIndicatorDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <IndicatorSidebarProvider className="min-h-[640px] overflow-hidden rounded-[1.4rem] bg-[#F7F7F6] dark:bg-background/50">
          <IndicatorSidebar
            groups={GROUPS}
            defaultActiveId="dashboard"
            brand={{ name: "Brand", logo: <span className="inline-grid size-5 place-items-center rounded-md bg-foreground text-[10px] font-bold text-background">B</span> }}
            promo={{
              title: "Start Premium Service",
              actionLabel: "Upgrade Now",
              icon: <RocketIcon />,
              actionIcon: <ArrowUpRightIcon />,
            }}
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
          />
          <SidebarShellPage leading={<IndicatorSidebarTrigger label="Open menu" className="bg-card" />} />
        </IndicatorSidebarProvider>
      </div>
    </div>
  );
}
```

## About Shadcn Sidebar Section

**What it is.** A family of app sidebars that share one structure: a brand, labelled groups with a sliding active pill, and a footer. Each folds to an icon rail on desktop, shows a collapsed icon's label in a [Tooltip](https://avaraui.com/docs/nextjs/tooltip), and becomes a drawer on a phone. `CategorizedSidebar` adds a workspace switcher and a profile bar; `CurvedWaveSidebar` keeps a curved wave rail.

**How it is built.** Plain React and CSS with theme tokens, with the library's Tooltip, and no animation library. The provider is the `@container/shell` the sidebar steps by, so it follows the width of the shell it sits in and not the window. Rail and drawer state live in a React context, so the trigger and the sidebar stay in sync with no wiring.

**When to use it.** Use it for the navigation of a dashboard or admin app. Pick `CategorizedSidebar` for workspaces with grouped routes and `CurvedWaveSidebar` for a rail with a curved edge.

## For AI agents

**When to use**

- The primary navigation of a dashboard, admin panel or SaaS app
- A collapsible rail that turns into a drawer on mobile

**When not to use**

- A top navigation bar for a marketing site: use [Navbar](https://avaraui.com/docs/nextjs/navbar)
- An on-page outline of headings: use [Table of Contents](https://avaraui.com/docs/nextjs/table-of-contents)

**Agent notes**

- `CategorizedSidebar` is its own item, `sidebar-categorized` (`@/components/custom/blocks/SidebarCategorizedBlock`). It is the `tint` skin of `GroupedSidebar` with a workspace switcher and `CompactSidebarFooter`, so both install with it. Pass `workspaces`, `groups`, `labels` and `user`; wrap it and the page in `CategorizedSidebarProvider` and put `CategorizedSidebarTrigger` in the content for the drawer.
- `CurvedWaveSidebar` is its own item, `sidebar-curved-wave` (`@/components/custom/blocks/SidebarCurvedWaveBlock`). It takes `WaveSidebarItem[]` and `labels`; wrap it in `CurvedWaveSidebarProvider` and put `CurvedWaveSidebarTrigger` in the content.
- `GroupedSidebar` is its own item, `sidebar-grouped` (`@/components/custom/blocks/SidebarGroupedBlock`). Wrap it and the content in `GroupedSidebarProvider`, and put `GroupedSidebarTrigger` in the content for the mobile drawer. Ask which sidebar the user wants before installing: they are separate items.
- `FloatingRailSidebar` is its own item, `sidebar-floating-rail` (`@/components/custom/blocks/SidebarFloatingRailBlock`). Wrap it and the page in `FloatingRailProvider` with the page background, and put `FloatingRailTrigger` in the content for the drawer.
- `PillRailSidebar` is its own item, `sidebar-pill-rail` (`@/components/custom/blocks/SidebarPillRailBlock`). Wrap it and the page in `PillRailProvider` with the page background, and put `PillRailTrigger` in the content for the drawer. Pills are `groups`; `footerItems` fills the last one.
- `IndicatorSidebar` is its own item, `sidebar-indicator` (`@/components/custom/blocks/SidebarIndicatorBlock`). It is the `indicator` skin of `GroupedSidebar`: wrap it and the page in `IndicatorSidebarProvider` and put `IndicatorSidebarTrigger` in the content for the drawer.
- `CompactSidebar` is its own item, `sidebar-compact` (`@/components/custom/blocks/SidebarCompactBlock`). It is the `solid` skin of `GroupedSidebar`, which installs with it. Pass `CompactSidebarFooter` as `footer` and handle `onThemeChange` yourself.

**Ask before you pick.** This page has 7 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 7 options as live previews: https://avaraui.com/view/sidebar

**When to use it.** App sidebars that fold to an icon rail and open as a drawer on a phone: a categorized dashboard sidebar and a curved wave rail.

**Gotchas:**

- `sidebar-categorized` and `sidebar-curved-wave` are separate items; install only the one the user picks. Both need their provider around the sidebar and the page, and the matching trigger in the page for the drawer.

### The 7 variants

1. **Categorized dashboard sidebar** (`categorized`): A SaaS sidebar with a workspace switcher, labelled categories, counter badges and a profile bar.
   - Live: https://avaraui.com/view/sidebar/categorized
   - Best for: a SaaS or admin dashboard with many sections
   - Avoid if: you want a slim icon-only rail
   - Traits: workspace switcher, labelled groups, counter badges, profile bar
   - Install: `npx shadcn@latest add @avara-ui/sidebar-categorized`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#categorized
2. **Curved wave rail** (`curved-wave`): A rail with S-curve contours, an elevated active tile and tooltip labels when folded.
   - Live: https://avaraui.com/view/sidebar/curved-wave
   - Best for: a compact app that wants a distinctive, organic navigation rail
   - Avoid if: you need a workspace switcher or a profile bar
   - Traits: icon rail, bezier S-curve, elevated active item, expands to labels
   - Install: `npx shadcn@latest add @avara-ui/sidebar-curved-wave`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#curved
3. **Grouped sidebar** (`grouped`): Small-caps group labels, count badges, a sliding active pill and an upgrade card.
   - Live: https://avaraui.com/view/sidebar/grouped
   - Best for: a dashboard with several labelled sections
   - Avoid if: you want a user card and theme switch at the bottom
   - Traits: group labels, sliding pill, upgrade card, icon rail
   - Install: `npx shadcn@latest add @avara-ui/sidebar-grouped`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#grouped
4. **Compact sidebar** (`compact`): A filled active row, a user card and a Light / Dark switch at the bottom.
   - Live: https://avaraui.com/view/sidebar/compact
   - Best for: a tool or logistics app that needs a theme switch in the sidebar
   - Avoid if: you need labelled groups
   - Traits: filled active row, user card, theme switch, icon rail
   - Install: `npx shadcn@latest add @avara-ui/sidebar-compact`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#compact
5. **Floating rail** (`floating-rail`): Separate rounded pills for theme, navigation and footer on a gray page.
   - Live: https://avaraui.com/view/sidebar/floating-rail
   - Best for: a light app shell where the sidebar floats on the page
   - Avoid if: the sidebar must sit flush against the page edge
   - Traits: floating pills, active circle, theme pill, icon rail
   - Install: `npx shadcn@latest add @avara-ui/sidebar-floating-rail`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#floating-rail
6. **Pill rail** (`pill-rail`): Vertical pills on a gray page with the active item in a primary circle.
   - Live: https://avaraui.com/view/sidebar/pill-rail
   - Best for: a minimal app shell with a few destinations
   - Avoid if: you need group labels or a promo card
   - Traits: vertical pills, primary circle, footer pill, icon rail
   - Install: `npx shadcn@latest add @avara-ui/sidebar-pill-rail`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#pill-rail
7. **Indicator sidebar** (`indicator`): A primary bar marks the active row, with sentence-case groups and a gradient promo card.
   - Live: https://avaraui.com/view/sidebar/indicator
   - Best for: a product dashboard with a clear upgrade prompt
   - Avoid if: you want a filled or tinted active row
   - Traits: left active bar, divided groups, promo card, icon rail
   - Install: `npx shadcn@latest add @avara-ui/sidebar-indicator`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#indicator

## Props Reference

### CategorizedSidebar

Import `{ CategorizedSidebar, CategorizedSidebarProvider, CategorizedSidebarTrigger }` from `@/components/custom/blocks/SidebarCategorizedBlock`. It takes the same props as `GroupedSidebar` except `brand`, `promo` and `footer`, plus the ones below.

| Prop | Type | Description |
| --- | --- | --- |
| `workspaces` | `CategorizedSidebarWorkspace[]` | The switcher entries (`id`, `name`, `badge`, `description`). Two or more show the switcher. Required. |
| `workspaceId` / `onWorkspaceChange` | `string` / `(workspace) => void` | Controlled workspace. `defaultWorkspaceId` leaves it uncontrolled. |
| `user` | `CategorizedSidebarUser` | Name, caption, image and online dot of the profile bar. Required. |
| `theme` / `onThemeChange` | `"light" \| "dark"` | The Light / Dark switch in the profile bar. The sidebar does not change the page theme itself. |

### CurvedWaveSidebar

Import `{ CurvedWaveSidebar, CurvedWaveSidebarProvider, CurvedWaveSidebarTrigger }` from `@/components/custom/blocks/SidebarCurvedWaveBlock`.

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `WaveSidebarItem[]` | Tiles with `id`, `label`, `icon` and an optional `badge` or `children`, nested to any depth. Required. |
| `labels` | `CurvedWaveSidebarLabels` | The toggle, drawer and navigation names. Required. |
| `activeRoute` / `onRouteChange` | `string` / `(id) => void` | Controlled selection. `defaultActiveRoute` leaves it uncontrolled. |
| `collapsed` / `mobileOpen` | `boolean` | Controlled rail and drawer, with `defaultCollapsed` and `on…Change` twins. |
| `waveColor` | `string` | Any CSS colour for the wave. Defaults to the primary token. |

### GroupedSidebar

Import `{ GroupedSidebar, GroupedSidebarProvider, GroupedSidebarTrigger }` from `@/components/custom/blocks/SidebarGroupedBlock`.

| Prop | Type | Description |
| --- | --- | --- |
| `groups` | `GroupedSidebarGroup[]` | Labelled groups of items. An item may carry a `badge` or `children`, which can nest again to any depth. Required. |
| `labels` | `GroupedSidebarLabels` | The toggle, drawer and navigation names. Required. |
| `brand` / `promo` / `footer` | `object` / `object` / `ReactNode` | Header mark, upgrade card and a bottom slot. The footer may be a function receiving `{ collapsed }`. |
| `activeId` / `onNavigate` | `string` / `(id, item) => void` | Controlled selection. `defaultActiveId` leaves it uncontrolled. |
| `collapsed` / `mobileOpen` | `boolean` | Controlled rail and drawer, with `defaultCollapsed` and `on…Change` twins. |

### CompactSidebar

Import `{ CompactSidebar, CompactSidebarFooter, CompactSidebarProvider, CompactSidebarTrigger }` from `@/components/custom/blocks/SidebarCompactBlock`. It takes the same props as `GroupedSidebar` except `promo`, plus the footer below.

| Prop | Type | Description |
| --- | --- | --- |
| `groups` / `labels` | `CompactSidebarGroup[]` / `CompactSidebarLabels` | Items (one unlabelled group is the usual shape) and the toggle, drawer and navigation names. Required. |
| `footer` | `ReactNode \| ({'{ collapsed }'}) => ReactNode` | Normally `CompactSidebarFooter`, which takes `user`, `labels` and `theme` / `defaultTheme` / `onThemeChange`. |
| `activeId` / `collapsed` / `mobileOpen` | `string` / `boolean` | Controlled, with `default…` and `on…Change` twins. |

## Works with other components

- Use it around [Dashboard](https://avaraui.com/docs/nextjs/dashboard) or [Support Dashboard](https://avaraui.com/docs/nextjs/support-dashboard) as the app shell.
- Add [Tooltip](https://avaraui.com/docs/nextjs/tooltip) labels to a collapsed rail; the sidebar installs it for you.
- For top-of-page navigation on a marketing site use [Navbar](https://avaraui.com/docs/nextjs/navbar).

## How do I collapse the sidebar?

Use the round toggle on the sidebar. Labels fade, the icons stay, and hovering a collapsed icon shows its label in a tooltip. `collapsed` and `onCollapsedChange` drive it from outside.

## What happens on a phone?

Below the shell's narrow width the sidebar becomes a drawer, opened with the provider's trigger and closed with its close button or Escape.

## Do I have to wire state between the parts?

No. The provider holds the state in a React context, so the trigger and the sidebar stay in sync.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

## How does the Grouped sidebar fold?

The round toggle shrinks it to an icon rail with tooltips. Below the shell's narrow width the rail gives way to a drawer opened by `GroupedSidebarTrigger`.

## How does the Compact sidebar switch the theme?

`CompactSidebarFooter` only reports the choice through `onThemeChange("light" | "dark")`. Wire it to your theme provider; pass `theme` to keep the switch in step with it. In the icon rail the switch is one round button.

---

Live previews and every example: https://avaraui.com/docs/nextjs/sidebar
