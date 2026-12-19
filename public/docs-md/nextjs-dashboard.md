---
title: "Shadcn Dashboard"
description: "Shadcn Dashboard. An admin dashboard page: totals, a period switch, an overview chart per metric, an activity feed, traffic sources."
url: https://avaraui.com/docs/nextjs/dashboard
---

# Shadcn Dashboard

An admin dashboard home driven entirely by props.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/dashboard-commerce.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/dashboard-commerce
```

## Dashboard: Commerce

A top bar that folds into a menu, KPI tiles, a profit chart, a success gauge, orders and a sales breakdown.

- Pass `data` with the KPIs, profit series, success rate, order rows and sales shares.
- `labels` carries every string; narrow widths turn the navigation into a menu.

```tsx
"use client";

import {
  CommerceDashboard,
  type CommerceDashboardData,
  type CommerceLabels,
} from "@/components/custom/blocks/CommerceDashboardBlock";
import {
  ChartLineIcon,
  CoinsIcon,
  RotateCcwIcon,
  UsersIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const FACE =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg";

const thumb = (fill: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><rect width='64' height='64' rx='10' fill='#f1f1ef'/><rect x='18' y='14' width='28' height='36' rx='7' fill='${fill}'/><rect x='24' y='22' width='16' height='10' rx='3' fill='#fff' fill-opacity='.55'/></svg>`,
  );

const MONTHS = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const REVENUE = [38000, 52000, 41000, 30000, 49000, 83000, 47000, 36000];
const SALES = [61200, 75400, 68100, 52300, 73940, 91200, 70800, 59900];

const DATA: CommerceDashboardData = {
  brand: {
    name: "Brand",
    logo: <span className="inline-grid size-6 place-items-center rounded-md bg-foreground text-[11px] font-bold text-background">B</span>,
  },
  nav: [
    { id: "dashboard", label: "Dashboard" },
    { id: "sales", label: "Sales" },
    { id: "customers", label: "Customers" },
    { id: "reports", label: "Reports" },
    { id: "orders", label: "Orders" },
  ],
  user: { name: "Alex Morgan", role: "Admin", image: FACE },
  greeting: "Welcome, Alex",
  greetingEmoji: <span aria-hidden>👋</span>,
  subtitle: "An overview of customer insights, sales performance, and revenue analytics.",
  stats: [
    { id: "sales", label: "Total Sales", value: 12485, kind: "number", icon: <ChartLineIcon />, delta: 3.1, deltaCaption: "vs Last Week" },
    { id: "revenue", label: "Total Revenue", value: 68837, kind: "money", icon: <CoinsIcon />, delta: 2.4, deltaCaption: "vs Last Week" },
    { id: "customers", label: "Active Customers", value: 4263, kind: "number", icon: <UsersIcon />, delta: 1.8, deltaCaption: "New Customers" },
    { id: "refunds", label: "Refund Requests", value: 187, kind: "number", icon: <RotateCcwIcon />, delta: -0.6, deltaCaption: "vs Last Week" },
  ],
  profit: {
    title: "Total Profit Overview",
    total: 98643.24,
    delta: 8.4,
    legend: { sales: "Total Sales", revenue: "Total Revenue" },
    activeIndex: 4,
    series: MONTHS.map((label, i) => ({ label, fullLabel: `${label} 2026`, value: REVENUE[i], sales: SALES[i] })),
  },
  success: {
    title: "Success Rate",
    value: 72.5,
    caption: "Sales Growth",
    stats: [
      { id: "number", label: "Sales Number", value: 2543, kind: "number", icon: <ChartLineIcon />, delta: 4.2, deltaCaption: "" },
      { id: "revenue", label: "Total Revenue", value: 31400, kind: "money", icon: <WalletIcon />, delta: 5.1, deltaCaption: "" },
    ],
  },
  orders: {
    title: "Recent Orders",
    subtitle: "Keep track of all orders here",
    columns: { number: "Order ID", product: "Product Name", customer: "Customer", date: "Date", payment: "Payment", amount: "Amount", status: "Status", action: "Action" },
    categories: [
      { value: "wearables", label: "Wearables" },
      { value: "home", label: "Home Office" },
      { value: "audio", label: "Audio" },
    ],
    statuses: [
      { value: "completed", label: "Completed" },
      { value: "pending", label: "Pending" },
      { value: "cancelled", label: "Cancelled" },
    ],
    rows: [
      { id: "o1", number: "#10248", product: { name: "Smartwatch Pro X", imageSrc: thumb("#e11d48"), extra: "+3 other products" }, customer: "Shakil Ahmed", date: "2026-01-21", payment: "Mastercard", amount: 299, category: "wearables", status: "completed", statusLabel: "Completed" },
      { id: "o2", number: "#10246", product: { name: "Office Chair Deluxe", imageSrc: thumb("#3f3f46") }, customer: "Arafat Hossain", date: "2026-01-21", payment: "Visa", amount: 450, category: "home", status: "pending", statusLabel: "Pending" },
      { id: "o3", number: "#10247", product: { name: "Laptop Stand Ergonomic", imageSrc: thumb("#a1a1aa") }, customer: "Nusrat Jahan", date: "2026-01-22", payment: "PayPal", amount: 89.5, category: "home", status: "completed", statusLabel: "Completed" },
      { id: "o4", number: "#10245", product: { name: "Wireless Earbuds Max", imageSrc: thumb("#27272a"), extra: "+2 other products" }, customer: "Tania Akter", date: "2026-01-22", payment: "Mastercard", amount: 120, category: "audio", status: "cancelled", statusLabel: "Cancelled" },
    ],
  },
  sales: {
    title: "Sales Overview",
    segments: [
      { id: "organic", label: "Organic", value: 40.78 },
      { id: "referral", label: "Referral", value: 28.24 },
      { id: "direct", label: "Direct", value: 21.16 },
    ],
    columns: { product: "Product Name", percent: "Percent", earnings: "Earnings" },
    products: [
      { id: "p1", name: "EcoBottle Smart Flask", imageSrc: thumb("#2563eb"), percent: 40, earnings: 27000 },
      { id: "p2", name: "ZERO Wireless Earbuds", imageSrc: thumb("#18181b"), percent: 35, earnings: 23600 },
      { id: "p3", name: "ErgoFlex Standing Desk", imageSrc: thumb("#0ea5e9"), percent: 25, earnings: 16800 },
    ],
  },
};

const LABELS: CommerceLabels = {
  navigation: "Main navigation",
  openMenu: "Open menu",
  notifications: "Notifications",
  profile: "Your profile",
  exportReport: "Export Report",
  details: "Details",
  search: "Search",
  filter: "Filter",
  allCategories: "All Category",
  allStatuses: "All status",
  filterCategory: "Filter by category",
  selectAll: "Select all orders",
  selectRow: "Select order",
  emptyOrders: "No orders match.",
  profitChart: "Revenue by month",
  gauge: "Success rate",
  cardMenu: [
    { id: "export", label: "Export" },
    { id: "refresh", label: "Refresh" },
  ],
  rowMenu: [
    { id: "view", label: "View order" },
    { id: "refund", label: "Refund" },
  ],
  openMenuFor: "Open menu for",
};

export default function DashboardCommerceDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-[930px]">
        <CommerceDashboard data={DATA} labels={LABELS} locale="en-US" currency="USD" unreadNotifications />
      </div>
    </div>
  );
}
```

## About Shadcn Dashboard

**What it is.** An admin home on its own canvas: a greeting with all-time totals, a period switch, an overview chart with a tab per metric, an activity feed, traffic sources, visitors by country and top authors. Every number arrives through props, so you point it at your API.

**How it is built.** Plain React and CSS with theme tokens, built from the library's Toggle Group, Chart and Popover pieces, which install with it. The accent is mixed from `--primary`, so a theme preset repaints the section. The greeting and relative times read the visitor's clock after mount; pass `now` to pin them.

**When to use it.** Use it as the landing view of an admin app or SaaS back office. Give it the content column of your app shell. Its grid stacks on phones, pairs up on tablets and settles into the full layout from 1280px.

## For AI agents

**When to use**

- The home screen of an admin or analytics app, with metrics, a chart and an activity feed
- A demo of a product's back office

**When not to use**

- A support inbox: use [Support Dashboard](https://avaraui.com/docs/nextjs/support-dashboard)
- A single chart or table: use [Chart](https://avaraui.com/docs/nextjs/chart) or [Data Table](https://avaraui.com/docs/nextjs/data-table)

**Agent notes**

- Import `{ Dashboard }` from `@/components/custom/blocks/DashboardBlock`. It is one registry item.
- `LogisticsDashboard` is its own item, `dashboard-logistics` (`@/components/custom/blocks/LogisticsDashboardBlock`). It takes `data` and `labels`, both required. The route map loads MapLibre in the browser and needs network access to its tiles. The vehicle picture is the `imageSrc` you pass.
- `BankingDashboard` is its own item, `dashboard-banking` (`@/components/custom/blocks/BankingDashboardBlock`). It takes `data` and `labels`, both required. Pair it with `sidebar-floating-rail` and pass the drawer trigger as `leading`.
- `SalesDashboard` is its own item, `dashboard-sales` (`@/components/custom/blocks/SalesDashboardBlock`). It takes `data` and `labels`, both required. Pair it with `sidebar-indicator` and pass the drawer trigger as `leading`.
- `InvoiceDashboard` is its own item, `dashboard-invoice` (`@/components/custom/blocks/InvoiceDashboardBlock`). It takes `data`, `labels` and `icons`, all required, and has its own top navigation, so it needs no sidebar.
- `WalletDashboard` is its own item, `dashboard-wallet` (`@/components/custom/blocks/WalletDashboardBlock`). It takes `data` and `labels`, both required. Pair it with `sidebar-pill-rail` and pass the drawer trigger as `leading`.
- `CommerceDashboard` is its own item, `dashboard-commerce` (`@/components/custom/blocks/CommerceDashboardBlock`). It takes `data` and `labels`, both required, and has its own top navigation, so it needs no sidebar.
- `FinanceDashboard` is its own item, `dashboard-finance` (`@/components/custom/blocks/FinanceDashboardBlock`). Ask which dashboard the user wants and install only that item. It takes `data` and `labels`, both required, and holds no sample data.
- Pass the data as props. Give every metric the same buckets for a period: the built-in Export writes one CSV row per point. Pass `onExport` to produce your own report.
- `change[period]` badges show exactly what you give them; compute them on your side, or leave a period out for no badge.

**Ask before you pick.** This page has 1 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 1 options as live previews: https://avaraui.com/view/dashboard

**When to use it.** An admin analytics dashboard: period switch, metric tabs, a chart, an activity feed and breakdown panels.

**When to use something else:**

- [Support dashboard](https://avaraui.com/docs/nextjs/support-dashboard): for a helpdesk with tickets rather than analytics.

### The 1 variants

1. **Classic admin overview** (`classic`): Period switch, metric tabs, a chart that flips between columns and a trend line, and a filterable activity feed.
   - Live: https://avaraui.com/view/dashboard/classic
   - Best for: a conventional admin or analytics screen
   - Avoid if: you want translucent panes over a backdrop
   - Traits: period switch, metric tabs, column and trend chart, activity filter, gauge and barcode panels
   - Install: `npx shadcn@latest add @avara-ui/dashboard`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#admin-overview

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `userName` | `string` | — | The greeting uses the first name: “Good afternoon, Ayesha”. |
| `summary` | `ReactNode` | built from today | The line under the greeting. By default it reads the last `day` point of each metric: “So far today: 24 new users…”. |
| `totals` | `DashboardTotal[]` | `[]` | All-time counts beside the greeting — `{ label, value, icon? }`. The period switch never changes them. |
| `metrics` | `DashboardMetric[]` | `[]` | The overview tabs. See the shape below. |
| `activity` | `DashboardActivity[]` | `[]` | The feed, newest shown first, six per filter — `{ id, type: "user" \| "post" \| "payment" \| "message", title, subtitle?, status?, date, href? }`.`person` is set. |
| `sources` | `Partial<Record<DashboardPeriod, DashboardShare[]>>` | — | Visits by source — `{ id, label, value }`. The top three get their own colour; the rest fold into “Other”. |
| `signUps` | `Partial<Record<DashboardPeriod, number>>` | — | Sign-ups per period, for the visit-to-sign-up rate under the sources. Omit it to hide the rate. |
| `countries` | `Partial<Record<DashboardPeriod, DashboardShare[]>>` | — | Visits by country; add `code` (e.g. `"US"`) for the small badge. |
| `authors` | `Partial<Record<DashboardPeriod, DashboardAuthor[]>>` | — | Posts per author — `{ name, posts }`. The top five are ranked against the leader. |
| `defaultPeriod` | `"day" \| "week" \| "month"` | `"month"` | The period selected on first render. |
| `onExport` | `(period: DashboardPeriod) => void` | CSV download | Replaces the built-in CSV of the overview series for the selected period. |
| `links` | `{ activity?, traffic?, countries?, authors? }` | `{}` | Where each panel's round open button goes. A panel without a link shows none. |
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
