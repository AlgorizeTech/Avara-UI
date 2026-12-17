---
title: "Shadcn Dashboard"
description: "Shadcn Dashboard. An admin dashboard page: totals, a period switch, an overview chart per metric, an activity feed, traffic sources."
url: https://avaraui.com/docs/nextjs/dashboard
---

# Shadcn Dashboard

An admin dashboard home in three looks, driven entirely by props.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/dashboard-logistics.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/dashboard-logistics
```

## Dashboard: Logistics overview

Orders, package details, a route with its steps, a speed gauge, a map and a vehicle card. Create an order, open the deliveries or fold the sidebar.

- Pass `data` with the greeting, KPI series, package, order steps, speed, map route and vehicle. Times are ISO date-times.
- `labels` carries every string, including the create-order dialog.

```tsx
"use client";

import {
  LogisticsDashboard,
  type LogisticsDashboardData,
  type LogisticsLabels,
} from "@/components/custom/blocks/LogisticsDashboardBlock";
import {
  CompactSidebar,
  CompactSidebarFooter,
  CompactSidebarProvider,
  CompactSidebarTrigger,
  type CompactSidebarGroup,
} from "@/components/custom/blocks/SidebarCompactBlock";
import {
  BellIcon,
  BoxIcon,
  ChevronsRightIcon,
  GiftIcon,
  GlobeIcon,
  HomeIcon,
  MailIcon,
  MessageCircleIcon,
  RouteIcon,
  SearchIcon,
  SettingsIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const SIDEBAR_GROUPS: CompactSidebarGroup[] = [
  {
    id: "main",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <HomeIcon /> },
      { id: "orders", label: "Orders", icon: <TruckIcon /> },
      { id: "shipments", label: "Shipments", icon: <RouteIcon /> },
      { id: "map", label: "Map Overview", icon: <GlobeIcon /> },
      { id: "messages", label: "Messages", icon: <MailIcon />, badge: "2" },
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
    ],
  },
];

const LABELS: LogisticsLabels = {
  createOrder: "Create new order",
  loading: "Loading",
  viewMore: "View more",
  receiver: "Receiver",
  callReceiver: "Call",
  departure: "Departure",
  arrival: "Arrival",
  completed: "Completed",
  deliveries: "Deliveries",
  emptyDeliveries: "No deliveries yet",
  routeProgress: "Route progress",
  speedRings: "Speed",
  vehiclePrevious: "Previous vehicle",
  vehicleNext: "Next vehicle",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  fullscreen: "Full screen",
  dialog: {
    title: "Create new order",
    description: "Add the receiver and the route. The order is queued for dispatch.",
    receiver: "Receiver",
    receiverPlaceholder: "Full name",
    origin: "From",
    destination: "To",
    weight: "Weight (lbs)",
    cancel: "Cancel",
    action: "Create order",
  },
};

// A neutral stand-in for the vehicle illustration. Pass your own image URL as `imageSrc`.
const VEHICLE_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 170"><ellipse cx="140" cy="150" rx="112" ry="9" fill="#000" opacity=".08"/><rect x="118" y="38" width="130" height="86" rx="16" fill="#d9d9de"/><rect x="118" y="38" width="130" height="14" rx="7" fill="#c4c4cb"/><path d="M14 124V82c0-26 22-46 52-46s52 20 52 46v42z" fill="#ececf0"/><path d="M30 80c0-18 16-32 36-32s36 14 36 32z" fill="#3a3a44"/><rect x="14" y="100" width="104" height="24" rx="8" fill="#c9c9d1"/><circle cx="58" cy="128" r="20" fill="#4a4a55"/><circle cx="58" cy="128" r="8" fill="#a3a3ad"/><circle cx="200" cy="128" r="20" fill="#4a4a55"/><circle cx="200" cy="128" r="8" fill="#a3a3ad"/></svg>`,
)}`;

const DATA: LogisticsDashboardData = {
  greeting: { title: "Welcome back, Jordan!", subtitle: "You have 1 new delivered parcels." },
  topActions: [
    { id: "notifications", label: "Notifications", icon: <BellIcon /> },
    { id: "search", label: "Search", icon: <SearchIcon /> },
    { id: "chat", label: "Chat", icon: <MessageCircleIcon /> },
  ],
  stats: [
    {
      id: "orders",
      label: "This month order",
      icon: <GiftIcon />,
      value: 132,
      change: 25,
      series: {
        type: "bars",
        values: [8, 24, 18, 30, 40],
        labels: ["Jun", "Jul", "Aug", "Sep", "Oct"],
        ariaLabel: "Orders per month",
      },
    },
    {
      id: "weight",
      label: "Average weight",
      icon: <BoxIcon />,
      value: 32,
      unit: "lbs",
      change: -12,
      series: {
        type: "range",
        values: [[10, 24], [8, 28], [6, 20], [14, 30], [18, 36], [16, 40]],
        labels: ["04", "05", "06", "07", "08", "09"],
        ariaLabel: "Weight range per day",
      },
    },
    {
      id: "distance",
      label: "Average distance",
      icon: <ChevronsRightIcon />,
      value: 872,
      unit: "mi",
      series: {
        type: "dots",
        values: [3, 6, 4, 8, 5, 10],
        labels: ["04", "05", "06", "07", "08", "09"],
        ariaLabel: "Distance per day",
      },
    },
  ],
  package: {
    title: "Package Details",
    subtitle: ["Electronics", "In progress"],
    measures: [
      { id: "weight", label: "Weight", value: 28, unit: "lbs" },
      { id: "width", label: "Width", value: 10.2, unit: "in" },
      { id: "length", label: "Length", value: 8.5, unit: "in" },
    ],
    receiver: {
      name: "Marco Reyes",
      phone: "+1 800 456 2456",
      image:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
    },
  },
  order: {
    title: "Order Info",
    id: "LGX4523",
    origin: { code: "NYC", at: "2026-06-08T14:33:00" },
    destination: { code: "PHI", at: "2026-06-08T16:13:00" },
    icon: <TruckIcon animated={false} strokeWidth={1.4} />,
    progress: 0.6,
    progressLabel: "1 : 40",
    steps: [
      { id: "receipt", label: "Receipt", at: "2026-06-08T10:07:00" },
      { id: "preparation", label: "Preparation", at: "2026-06-08T13:18:00" },
      { id: "dispatch", label: "Dispatch", at: "2026-06-08T14:33:00" },
      { id: "receiving", label: "Receiving", at: "2026-06-08T16:13:00" },
    ],
    activeStep: 2,
    deliveries: [
      { id: "d1", label: "Parcel 1 of 3", detail: "Newark, NJ", at: "2026-06-08T15:05:00" },
      { id: "d2", label: "Parcel 2 of 3", detail: "Trenton, NJ", at: "2026-06-08T15:40:00" },
      { id: "d3", label: "Parcel 3 of 3", detail: "Philadelphia, PA", at: "2026-06-08T16:13:00" },
    ],
  },
  speed: {
    title: "Speed Statistic",
    value: 65,
    average: 58,
    max: 120,
    unit: "miles / hour",
    currentLabel: "Current Speed",
    averageLabel: "Average Speed",
  },
  map: {
    title: "Map Overview",
    center: [-74.596, 40.359],
    zoom: 6.67,
    markers: [
      { id: "nyc", label: "NYC", lngLat: [-74.006, 40.7128], kind: "origin" },
      { id: "phi", label: "PHI", lngLat: [-75.166, 39.9443], kind: "destination" },
    ],
    done: [
      [-74.4755, 40.3559], [-74.4134, 40.4191], [-74.3167, 40.5346], [-74.1648, 40.6552], [-74.0612, 40.7023], [-74.006, 40.7128],
    ],
    remaining: [
      [-75.166, 39.9443], [-74.9934, 40.0342], [-74.8898, 40.1187], [-74.8208, 40.1187], [-74.7448, 40.0818], [-74.5998, 40.1715], [-74.517, 40.2454], [-74.4755, 40.3559],
    ],
    distance: { travelled: 44.7, total: 93.9, unit: "mi" },
  },
  vehicle: {
    title: "Wheeled Robot Trailer",
    model: "WRT-67 Max",
    specs: [
      { id: "payload", label: "Payload", value: "568 lbs" },
      { id: "volume", label: "Load Volume", value: "70 243 in³" },
      { id: "length", label: "Load Length", value: "24 in" },
      { id: "width", label: "Load Width", value: "12 in" },
    ],
    imageSrc: VEHICLE_IMAGE,
    imageAlt: "Wheeled robot trailer",
  },
};

export default function DashboardLogisticsDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[880px]">
        <CompactSidebarProvider className="overflow-hidden rounded-[1.4rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <CompactSidebar
            groups={SIDEBAR_GROUPS}
            defaultActiveId="orders"
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
            brand={{
              name: "Cargoly",
              logo: <span aria-hidden className="size-[18px] rounded-full border-[5px] border-primary" />,
            }}
            footer={({ collapsed }) => (
              <CompactSidebarFooter
                collapsed={collapsed}
                user={{
                  name: "Jordan Lee",
                  caption: "Austin, TX",
                  image:
                    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
                  online: true,
                }}
                labels={{ light: "Light", dark: "Dark", theme: "Theme" }}
                onThemeChange={(theme) => document.documentElement.classList.toggle("dark", theme === "dark")}
              />
            )}
          />
          <LogisticsDashboard
            data={DATA}
            labels={LABELS}
            locale="en-US"
            leading={<CompactSidebarTrigger label="Open menu" />}
          />
        </CompactSidebarProvider>
      </div>
    </div>
  );
}
```

## About Shadcn Dashboard

**What it is.** An admin home on its own canvas: a greeting with all-time totals, a period switch, an overview chart with a tab per metric, an activity feed, traffic sources, visitors by country and top authors. Every number arrives through props, so you point it at your API. Three looks read the same props: `classic`, `glass` and `liquid-glass`.

**How it is built.** Plain React and CSS with theme tokens, built from the library's Toggle Group, Chart, Popover and Liquid Glass pieces, which install with it. The accent is mixed from `--primary`, so a theme preset repaints the section. The glass look uses a sheen and colour blobs rather than `backdrop-filter`, and its panes go solid under reduced transparency. The greeting and relative times read the visitor's clock after mount; pass `now` to pin them.

**When to use it.** Use it as the landing view of an admin app or SaaS back office. Give it the content column of your app shell. Its grid stacks on phones, pairs up on tablets and settles into the full layout from 1280px.

## For AI agents

**When to use**

- The home screen of an admin or analytics app, with metrics, a chart and an activity feed
- A demo of a product's back office

**When not to use**

- A support inbox: use [Support Dashboard](https://avaraui.com/docs/nextjs/support-dashboard)
- A single chart or table: use [Chart](https://avaraui.com/docs/nextjs/chart) or [Data Table](https://avaraui.com/docs/nextjs/data-table)

**Agent notes**

- Import `{ Dashboard }` from `@/components/custom/blocks/DashboardBlock`. It is one registry item; pick the look with `variant` (`"classic" | "glass" | "liquid-glass"`) and ask the user which one first.
- `LogisticsDashboard` is its own item, `dashboard-logistics` (`@/components/custom/blocks/LogisticsDashboardBlock`). It takes `data` and `labels`, both required. The route map loads MapLibre in the browser and needs network access to its tiles. The vehicle picture is the `imageSrc` you pass.
- `FinanceDashboard` is its own item, `dashboard-finance` (`@/components/custom/blocks/FinanceDashboardBlock`). Ask which dashboard the user wants and install only that item. It takes `data` and `labels`, both required, and holds no sample data.
- Pass the data as props. Give every metric the same buckets for a period: the built-in Export writes one CSV row per point. Pass `onExport` to produce your own report.
- `change[period]` badges show exactly what you give them; compute them on your side, or leave a period out for no badge.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/dashboard

**When to use it.** An admin analytics dashboard: period switch, metric tabs, a chart, an activity feed and breakdown panels. Three looks of the same dashboard.

**When to use something else:**

- [Support dashboard](https://avaraui.com/docs/nextjs/support-dashboard): for a helpdesk with tickets rather than analytics.

**Gotchas:**

- All three are looks of the one `dashboard` item: install it once and set `variant` from the index (the classic look needs none). All three read the same `metrics`, `activity`, `sources`, `countries` and `authors` data.

### The 3 variants

1. **Classic admin overview** (`classic`): Period switch, metric tabs, a chart that flips between columns and a trend line, and a filterable activity feed.
   - Live: https://avaraui.com/view/dashboard/classic
   - Best for: a conventional admin or analytics screen
   - Avoid if: you want translucent panes over a backdrop
   - Traits: period switch, metric tabs, column and trend chart, activity filter, gauge and barcode panels
   - Install: `npx shadcn@latest add @avara-ui/dashboard`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#admin-overview
2. **Glass dashboard** (`glass`): Milky glass panes on a soft canvas; the same data re-presented with a payments table and shortcut tiles.
   - Live: https://avaraui.com/view/dashboard/glass
   - Best for: a softer dashboard that sits over a gradient or image
   - Avoid if: you want flat, dense panels
   - Traits: milky glass panes, capsule columns, half ring, optional payments table and shortcut tiles
   - Install: `npx shadcn@latest add @avara-ui/dashboard`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#glass
3. **Liquid glass dashboard** (`liquid-glass`): Fluid refractive glass from SVG displacement filters, with specular highlights and an ambient backdrop.
   - Live: https://avaraui.com/view/dashboard/liquid-glass
   - Best for: a showpiece dashboard where the glass effect is part of the brand
   - Avoid if: you want a plain, dense working screen
   - Traits: liquid glass, SVG displacement filters, specular highlights, ambient backdrop
   - Install: `npx shadcn@latest add @avara-ui/dashboard`
   - Set these props: `{"variant":"liquid-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#liquid-glass

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"classic" \| "glass" \| "liquid-glass"` | `"classic"` | The look. All variants read the same props. `liquid-glass` wraps the dashboard in fluid SVG displacement filters, specular highlights, and refractive glass backdrops using `LiquidGlassWrapper`, `LiquidGlassBackground`, and `LiquidGlassSvgFilter`. |
| `userName` | `string` | — | The greeting uses the first name: “Good afternoon, Ayesha”. |
| `summary` | `ReactNode` | built from today | The line under the greeting. By default it reads the last `day` point of each metric: “So far today: 24 new users…”. |
| `totals` | `DashboardTotal[]` | `[]` | All-time counts beside the greeting — `{ label, value, icon?, metric?, href? }`. The period switch never changes them. In glass, `metric` (a metric id) adds what the current period brought and `href` adds an open button. |
| `metrics` | `DashboardMetric[]` | `[]` | The overview tabs. See the shape below. |
| `activity` | `DashboardActivity[]` | `[]` | The feed, newest shown first, six per filter — `{ id, type: "user" \| "post" \| "payment" \| "message", title, subtitle?, status?, date, href?, person?, avatar? }`. Glass groups it by type into four steps, three rows each, with an avatar when `person` is set. |
| `sources` | `Partial<Record<DashboardPeriod, DashboardShare[]>>` | — | Visits by source — `{ id, label, value }`. The top three get their own colour; the rest fold into “Other”. |
| `signUps` | `Partial<Record<DashboardPeriod, number>>` | — | Sign-ups per period, for the visit-to-sign-up rate under the sources. Omit it to hide the rate. |
| `countries` | `Partial<Record<DashboardPeriod, DashboardShare[]>>` | — | Visits by country; add `code` (e.g. `"US"`) for the small badge. |
| `authors` | `Partial<Record<DashboardPeriod, DashboardAuthor[]>>` | — | Posts per author — `{ name, posts, avatar? }`. The top five are ranked against the leader; glass shows the top eight in the activity pane's notch. |
| `payments` | `DashboardPayment[]` | — | Glass only: the recent payments table, newest six — `{ id, amount, currency, method, status?, person?, avatar?, date }`. Leave it out to hide the pane. |
| `defaultPeriod` | `"day" \| "week" \| "month"` | `"month"` | The period selected on first render. |
| `onExport` | `(period: DashboardPeriod) => void` | CSV download | Replaces the built-in CSV of the overview series for the selected period. |
| `links` | `{ activity?, traffic?, countries?, authors?, payments? }` | `{}` | Where each panel's round open button goes. A panel without a link shows none. |
| `linkComponent` | `ElementType` | `"a"` | Renders the panel links and activity titles — pass `next/link` in a Next.js app. |
| `now` | `Date` | the visitor's clock | Pins “now” for the greeting, the date and the activity times. |

### DashboardMetric

| Field | Type | Description |
| --- | --- | --- |
| `id` / `label` | `string` | A stable key and the tab label. |
| `icon` | `ReactNode` | Shown beside the label from the `sm` breakpoint. |
| `noun` | `[string, string]` | Singular and plural for the summary line, e.g. `["new user", "new users"]`. |
| `currency` | `string` | An ISO code such as `"USD"`; the metric then formats as money. |
| `series` | `Record<"day" \| "week" \| "month", { label, shortLabel?, fullLabel?, value }[]>` | Oldest first. `shortLabel` is used on phones, `fullLabel` in the tooltip and for screen readers. |
| `change` | `Partial<Record<DashboardPeriod, number \| null>>` | Percent change of the current point against the one before (`12.5` is +12.5%). |

### FinanceDashboard

The Finance overview item. Import `{ FinanceDashboard }` from `@/components/custom/blocks/FinanceDashboardBlock`.

| Prop | Type | Description |
| --- | --- | --- |
| `data` | `FinanceDashboardData` | User, accounts, wallets, stats, overview series per period, goals and transactions. Required. |
| `labels` | `FinanceLabels` | Every visible string. Required. |
| `locale` | `string` | BCP 47 tag for numbers and dates. Defaults to the browser's. |
| `currency` / `period` / `statusFilter` | `string` / `string` / `FinanceTransactionStatus[]` | Controlled values. Each has a `default…` twin and an `on…Change` callback. |
| `loading` / `overviewError` | `boolean` / `string` | Skeleton bodies, or an alert in place of the chart. |
| `leading` | `ReactNode` | Placed before the search field, usually the sidebar's drawer trigger. |
| `onSend` / `onRequest` / `onAddWallet` | `(payload) => void` | Fired from the money dialogs. Also `onSearch`, `onExport`, `onTopAction`, `onUserMenu`, `onCardAction`, `onRowAction` and `onGoalToggle`. |
| `linkComponent` / `imageComponent` | `ElementType` | Defaults to `a` and `img`. |

### LogisticsDashboard

The Logistics overview item. Import `{ LogisticsDashboard }` from `@/components/custom/blocks/LogisticsDashboardBlock`.

| Prop | Type | Description |
| --- | --- | --- |
| `data` | `LogisticsDashboardData` | Greeting, top actions, three KPI series, package, order with steps and deliveries, speed, map route and vehicle. Required. |
| `labels` | `LogisticsLabels` | Every visible string, including the dialog. Required. |
| `locale` | `string` | BCP 47 tag for numbers and times. Defaults to the browser's. |
| `loading` / `errors` | `boolean` / `Partial<Record<LogisticsRegion, string>>` | Skeleton bodies, or an alert in place of one region (`stats`, `package`, `order`, `speed`, `map`, `vehicle`). |
| `deliveriesOpen` | `boolean` | Controlled deliveries row, with `defaultDeliveriesOpen` and `onDeliveriesOpenChange`. |
| `leading` | `ReactNode` | Placed before the greeting, usually the sidebar's drawer trigger. |
| `onCreateOrder` / `onTopAction` / `onCall` | `(payload) => void` | Fired from the dialog, the round buttons and the call button. Also `onViewMore`, `onVehicleChange` and `onMapExpand`. |
| `linkComponent` / `imageComponent` | `ElementType` | Defaults to `a` and `img`. |

## Works with other components

- Wrap it in [Sidebar Section](https://avaraui.com/docs/nextjs/sidebar) for app navigation around the content column. `FinanceDashboard` pairs with the Grouped sidebar.
- `LogisticsDashboard` pairs with the Compact sidebar on the [Sidebar Section](https://avaraui.com/docs/nextjs/sidebar) page.
- Use [Support Dashboard](https://avaraui.com/docs/nextjs/support-dashboard) for the helpdesk side of the same app.
- The trend line is the [Chart](https://avaraui.com/docs/nextjs/chart) and the period switches are [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group).

## Which dashboard look should I use?

Use `classic` for solid panels on a light canvas, `glass` for milky panes over soft colour blobs, and `liquid-glass` for refractive glass. All three take the same props.

## How do I feed it my own numbers?

Pass your metrics, activity, sources, countries and authors as props. The layout, empty states and narrow-screen stacking take care of themselves.

## How does the CSV export work?

It writes one row per point with a column per metric, so give every metric the same buckets for a period. Pass `onExport` to produce your own file instead.

## Why do the greeting and times appear after load?

They read the visitor's clock after mount so the server render and the browser agree. Pass `now` to pin a time for tests or screenshots.

## How do I draw my own route on the Logistics map?

Set `data.map.center` and `zoom`, then pass the driven part as `done` and the rest as `remaining`, both as `[lng, lat]` lists. The arrow sits where `done` ends. Markers come from `data.map.markers`.

## Why is the text in the Logistics dashboard so small?

From a 672 px column up it follows the reference density, with 5 to 10 px detail type. Below that every size steps up, and phone widths use 12 to 16 px. Keep the dashboard in a column of about 700 to 900 px.

## How do I use the Finance overview with my API?

Map your response to `data`, show `loading` while it fetches, and pass `overviewError` when the chart series fails. Handle `onSend`, `onRequest` and `onRowAction` to call your endpoints.

## How do I translate or re-currency it?

Pass your strings through `labels` and a `locale`. Money is formatted with `Intl`, using each wallet's own currency code.

---

Live previews and every example: https://avaraui.com/docs/nextjs/dashboard
