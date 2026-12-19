---
title: "Shadcn Sidebar"
description: "A composable sidebar that handles the mobile flyout and the desktop collapse, with a collapsed icon-rail variant. Free shadcn/ui Sidebar block."
url: https://avaraui.com/docs/nextjs/sidebar
---

# Shadcn Sidebar

A composable app sidebar with a collapsing rail on desktop and a flyout on mobile.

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
      { id: "products", label: "Products", icon: <PackageIcon /> },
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
      <div className="mx-auto w-full max-w-[880px]">
        <IndicatorSidebarProvider className="min-h-[34rem] overflow-hidden rounded-[1.4rem] bg-[#F7F7F6] dark:bg-background/50">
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
          <div className="min-w-0 flex-1 p-4">
            <IndicatorSidebarTrigger label="Open menu" className="bg-card" />
            <div className="mt-3 h-44 rounded-[20px] bg-card" />
            <div className="mt-3 grid grid-cols-2 gap-3">
              <div className="h-28 rounded-[20px] bg-card" />
              <div className="h-28 rounded-[20px] bg-card" />
            </div>
          </div>
        </IndicatorSidebarProvider>
      </div>
    </div>
  );
}
```

## About Shadcn Sidebar Section

**What it is.** A sidebar built from parts: `SidebarProvider`, `Sidebar`, `SidebarHeader`, `SidebarContent`, `SidebarGroup`, `SidebarItem` and `SidebarFooter`, plus ready layouts `CategorizedSidebar` and `CurvedWaveSidebar`. It collapses to an icon rail on desktop, and a collapsed icon shows its label in a [Tooltip](https://avaraui.com/docs/nextjs/tooltip). On a phone it becomes a dismissible flyout.

**How it is built.** Plain React and CSS with theme tokens, with the library's Tooltip, and no animation library. A React context inside `SidebarProvider` holds the open state, so the trigger, the groups and the mobile flyout stay in sync with no wiring. `variant` takes `attached` or `floating`.

**When to use it.** Use it for the navigation of a dashboard or admin app. Use `CategorizedSidebar` for a workspace with grouped routes, and `CurvedWaveSidebar` for a compact icon rail with a curved indicator.

## For AI agents

**When to use**

- The primary navigation of a dashboard, admin panel or SaaS app
- A collapsible rail that turns into a flyout on mobile

**When not to use**

- A top navigation bar for a marketing site: use [Navbar](https://avaraui.com/docs/nextjs/navbar)
- An on-page outline of headings: use [Table of Contents](https://avaraui.com/docs/nextjs/table-of-contents)

**Agent notes**

- Import the parts from `@/components/custom/blocks/SidebarBlock`. Wrap everything in `SidebarProvider`; the trigger and the mobile trigger read it.
- `CategorizedSidebar` takes route groups (`SidebarRouteGroup[]`) and workspaces. `CurvedWaveSidebar` takes `WaveSidebarItem[]`; it is its own item (`sidebar-curved-wave`, import from `@/components/custom/blocks/SidebarCurvedWaveBlock`) and needs no other sidebar part.
- `Sidebar` takes `variant="attached" | "floating"`. Groups take `collapsible` and `defaultOpen`.
- `GroupedSidebar` is its own item, `sidebar-grouped` (`@/components/custom/blocks/SidebarGroupedBlock`). Wrap it and the content in `GroupedSidebarProvider`, and put `GroupedSidebarTrigger` in the content for the mobile drawer. Ask which sidebar the user wants and install only that item.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/sidebar

**When to use it.** A collapsible app sidebar: a composable shell, a categorized dashboard layout and a curved wave rail.

**Gotchas:**

- `sidebar` ships the composable shell and the categorized dashboard layout; `sidebar-curved-wave` is its own item for the curved rail. Install only the one the user picks.

### The 3 variants

1. **Categorized dashboard sidebar** (`categorized`): A SaaS sidebar with a workspace switcher, collapsible category groups, counter badges and a user footer.
   - Live: https://avaraui.com/view/sidebar/categorized
   - Best for: a SaaS or admin dashboard with many sections
   - Avoid if: you want a slim icon-only rail
   - Traits: workspace switcher, collapsible groups, counter badges, profile footer
   - Install: `npx shadcn@latest add @avara-ui/sidebar`
   - Set these props: `{"variant":"categorized"}`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#categorized-dashboard-sidebar
2. **Curved wave rail** (`curved-wave`): A floating icon rail with smooth S-curve contours, an elevated active squircle and tooltip labels.
   - Live: https://avaraui.com/view/sidebar/curved-wave
   - Best for: a compact app that wants a distinctive, organic navigation rail
   - Avoid if: you need text labels always visible
   - Traits: icon rail, bezier S-curve, elevated active item, tooltips
   - Install: `npx shadcn@latest add @avara-ui/sidebar-curved-wave`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#curved
3. **Composable sidebar** (`attached`): A plain shell you compose from header, groups and items, with an icon-rail collapsed state.
   - Live: https://avaraui.com/view/sidebar/attached
   - Best for: an app that wants its own sections inside a standard collapsible sidebar
   - Avoid if: you want the ready-made categorized dashboard layout
   - Traits: SidebarProvider, groups and items, collapsible to a rail
   - Install: `npx shadcn@latest add @avara-ui/sidebar`
   - Set these props: `{"variant":"attached"}`
   - Docs: https://avaraui.com/docs/nextjs/sidebar#sidebar
- `FloatingRailSidebar` is its own item, `sidebar-floating-rail` (`@/components/custom/blocks/SidebarFloatingRailBlock`). Wrap it and the page in `FloatingRailProvider` with the page background, and put `FloatingRailTrigger` in the content for the drawer. Items and their order are data.
- `PillRailSidebar` is its own item, `sidebar-pill-rail` (`@/components/custom/blocks/SidebarPillRailBlock`). Wrap it and the page in `PillRailProvider` with the page background, and put `PillRailTrigger` in the content for the drawer. Pills are `groups`; `footerItems` is the bottom pill.
- `IndicatorSidebar` is its own item, `sidebar-indicator` (`@/components/custom/blocks/SidebarIndicatorBlock`). It is the `indicator` skin of `GroupedSidebar`: wrap it and the page in `IndicatorSidebarProvider` and put `IndicatorSidebarTrigger` in the content for the drawer.
- `CompactSidebar` is its own item, `sidebar-compact` (`@/components/custom/blocks/SidebarCompactBlock`). It is the `solid` skin of `GroupedSidebar`, which installs with it. Pass `CompactSidebarFooter` as `footer` and handle `onThemeChange` yourself.

## Props Reference

| Component | Prop | Type | Description |
| --- | --- | --- | --- |
| `SidebarProvider` | `defaultExpanded` | `boolean` | Sets the initial desktop state. Defaults to `true`. |
| `SidebarProvider` | `color` | `string` | Applies the UI kit's theme color to active items. (e.g. `"indigo"`, `"rose"`). |
| `Sidebar` | `variant` | `"attached" \| "floating"` | Determines if the sidebar is pinned flat against the edge (attached) or acts like an elevated, floating island panel. |
| `SidebarBrand` | `icon` | `ReactNode` | The logo icon. The text children passed to this component will automatically hide with a smooth transition when the sidebar collapses. |
| `SidebarGroup` | `label` | `string` | Optional uppercase header text for a cluster of links. Automatically hides when the sidebar collapses. |
| `SidebarItem` | `icon` | `ReactNode` | The icon graphic placed on the left side of the item. Automatically centers when collapsed. |
| `SidebarItem` | `active` | `boolean` | Highlights the item using the Provider's selected theme `color`. |
| `CategorizedSidebar` | `groups` | `SidebarRouteGroup[]` | Array of categories/groups with label, collapsible state, and route items (id, label, icon, badge). |
| `CategorizedSidebar` | `workspace` | `SidebarWorkspace` | Workspace details including name, plan badge (Pro/Free), privacy, user name, and email. |
| `CategorizedSidebar` | `activeRoute` | `string` | The ID of the currently selected route. |
| `CategorizedSidebar` | `onRouteChange` | `(routeId: string) => void` | Callback fired when a route is clicked. |
| `CurvedSidebar` | `items` | `WaveSidebarItem[]` | Array of navigation items with id, label, icon, and optional badge/badgeClassName. |
| `CurvedSidebar` | `activeRoute` | `string` | The ID of the currently selected route. |
| `CurvedSidebar` | `onRouteChange` | `(routeId: string) => void` | Callback fired when an item is clicked. |
| `CurvedSidebar` | `waveColor` | `string` | Optional custom color class. Defaults to theme primary. |
| All Components | `className` | `string` | Standard Tailwind overrides for layout, margin, or padding. |

### GroupedSidebar

Import `{ GroupedSidebar, GroupedSidebarProvider, GroupedSidebarTrigger }` from `@/components/custom/blocks/SidebarGroupedBlock`.

| Prop | Type | Description |
| --- | --- | --- |
| `groups` | `GroupedSidebarGroup[]` | Labelled groups of items. An item may carry a `badge` or `children`. Required. |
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

Place a `SidebarTrigger` in the header. Labels hide and the icons centre, and hovering a collapsed icon shows its label in a tooltip.

## What happens on a phone?

Below the mobile breakpoint the sidebar becomes a dismissible flyout, opened with `MobileSidebarTrigger` and closed with the close button in the header.

## Do I have to wire state between the parts?

No. `SidebarProvider` holds the state in a React context, so the trigger, groups and mobile flyout stay in sync.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

## How does the Grouped sidebar fold?

The round toggle shrinks it to an icon rail with tooltips. Below the shell's narrow width the rail gives way to a drawer opened by `GroupedSidebarTrigger`.

## How does the Compact sidebar switch the theme?

`CompactSidebarFooter` only reports the choice through `onThemeChange("light" | "dark")`. Wire it to your theme provider; pass `theme` to keep the switch in step with it. In the icon rail the switch is one round button.

---

Live previews and every example: https://avaraui.com/docs/nextjs/sidebar
