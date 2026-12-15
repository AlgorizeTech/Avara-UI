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
npx shadcn@latest add https://avaraui.com/r/sidebar.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/sidebar
```

### Sidebar

Wrap the shell in `SidebarProvider`, then compose header, groups and footer.

- `color` on the provider themes every active item below it.
- `active` on a `SidebarItem` is what highlights it in that colour.
- `label` on a `SidebarGroup` is the uppercase cluster header — it hides itself when collapsed.

```tsx
"use client";

import {
  MobileSidebarTrigger,
  Sidebar,
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/custom/blocks/SidebarBlock";
import { Bell, CreditCard, HelpCircle, Hexagon, LayoutDashboard, LogOut, Search, Settings, Users } from "lucide-react";
import { useState } from "react";

export default function AppLayout() {
  const [activeRoute, setActiveRoute] = useState("Dashboard");

  return (
    <div className="w-full h-[680px] border border-border rounded-2xl overflow-hidden relative">
      <SidebarProvider color="primary" defaultExpanded={true} className="min-h-full h-full">
        <Sidebar variant="attached">
          <SidebarHeader>
            <SidebarBrand
              icon={
                <Hexagon className="w-6 h-6 text-primary" fill="currentColor" />
              }
            >
              Nexus UI
            </SidebarBrand>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup label="Platform">
              <SidebarItem
                icon={<LayoutDashboard className="w-5 h-5" />}
                active={activeRoute === "Dashboard"}
                onClick={() => setActiveRoute("Dashboard")}
              >
                Dashboard
              </SidebarItem>
              <SidebarItem
                icon={<Users className="w-5 h-5" />}
                active={activeRoute === "Customers"}
                onClick={() => setActiveRoute("Customers")}
              >
                Customers
              </SidebarItem>
              <SidebarItem
                icon={<CreditCard className="w-5 h-5" />}
                active={activeRoute === "Billing"}
                onClick={() => setActiveRoute("Billing")}
              >
                Billing
              </SidebarItem>
            </SidebarGroup>

            <SidebarGroup label="Support">
              <SidebarItem icon={<HelpCircle className="w-5 h-5" />}>
                Help Center
              </SidebarItem>
              <SidebarItem icon={<Settings className="w-5 h-5" />}>
                Settings
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarItem icon={<LogOut className="w-5 h-5" />}>
              Log out
            </SidebarItem>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col min-w-0 bg-background">
          <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-background">
            <div className="flex items-center gap-3">
              <MobileSidebarTrigger className="md:hidden" />
              <SidebarTrigger />
              <h1 className="text-lg font-semibold text-foreground">
                Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Search className="w-5 h-5 text-muted-foreground" />
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div className="w-8 h-8 rounded-full bg-muted" />
            </div>
          </header>

          <main className="flex-1 p-6 overflow-y-auto">
            <div className="w-full h-32 border-2 border-dashed border-border rounded-xl flex items-center justify-center text-muted-foreground">
              Main Content Area
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="w-full h-48 bg-muted rounded-xl" />
              <div className="w-full h-48 bg-muted rounded-xl" />
            </div>
          </main>
        </div>
      </SidebarProvider>
    </div>
  );
}
```

### Collapsed rail

- Set `defaultExpanded={false}` to boot straight into the icon rail — item icons centre themselves and labels become hover tooltips.

```tsx
"use client";

import {
  MobileSidebarTrigger,
  Sidebar,
  SidebarBrand,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarHeader,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/custom/blocks/SidebarBlock";
import { Bell, CreditCard, HelpCircle, Hexagon, LayoutDashboard, LogOut, Search, Settings, Users } from "lucide-react";
import { useState } from "react";

export default function RailLayout() {
  const [activeRoute, setActiveRoute] = useState("Dashboard");

  return (
    <div className="w-full h-[680px] border border-border rounded-2xl overflow-hidden relative">
      <SidebarProvider color="primary" defaultExpanded={false} className="min-h-full h-full">
        <Sidebar variant="attached">
          <SidebarHeader>
            <SidebarBrand
              icon={
                <Hexagon className="w-6 h-6 text-primary" fill="currentColor" />
              }
            >
              Nexus UI
            </SidebarBrand>
          </SidebarHeader>

          <SidebarContent>
            <SidebarGroup label="Platform">
              <SidebarItem
                icon={<LayoutDashboard className="w-5 h-5" />}
                active={activeRoute === "Dashboard"}
                onClick={() => setActiveRoute("Dashboard")}
              >
                Dashboard
              </SidebarItem>
              <SidebarItem
                icon={<Users className="w-5 h-5" />}
                active={activeRoute === "Customers"}
                onClick={() => setActiveRoute("Customers")}
              >
                Customers
              </SidebarItem>
              <SidebarItem
                icon={<CreditCard className="w-5 h-5" />}
                active={activeRoute === "Billing"}
                onClick={() => setActiveRoute("Billing")}
              >
                Billing
              </SidebarItem>
            </SidebarGroup>

            <SidebarGroup label="Support">
              <SidebarItem icon={<HelpCircle className="w-5 h-5" />}>
                Help Center
              </SidebarItem>
              <SidebarItem icon={<Settings className="w-5 h-5" />}>
                Settings
              </SidebarItem>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter>
            <SidebarItem icon={<LogOut className="w-5 h-5" />}>
              Log out
            </SidebarItem>
          </SidebarFooter>
        </Sidebar>

        <div className="flex-1 flex flex-col min-w-0 bg-background">
          <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-background">
            <div className="flex items-center gap-3">
              <MobileSidebarTrigger className="md:hidden" />
              <SidebarTrigger />
              <h1 className="text-lg font-semibold text-foreground">
                Dashboard
              </h1>
            </div>
            <div className="flex items-center gap-4">
              <Search className="w-5 h-5 text-muted-foreground" />
              <Bell className="w-5 h-5 text-muted-foreground" />
              <div className="w-8 h-8 rounded-full bg-muted" />
            </div>
          </header>

          <main className="flex-1 p-6 overflow-y-auto">
            <div className="w-full h-32 border-2 border-dashed border-border rounded-xl flex items-center justify-center text-muted-foreground">
              Main Content Area
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <div className="w-full h-48 bg-muted rounded-xl" />
              <div className="w-full h-48 bg-muted rounded-xl" />
            </div>
          </main>
        </div>
      </SidebarProvider>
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

---

Live previews and every example: https://avaraui.com/docs/nextjs/sidebar
