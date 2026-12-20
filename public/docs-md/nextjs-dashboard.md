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
npx shadcn@latest add https://avaraui.com/r/dashboard.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/dashboard
```

## Admin overview

Switch Daily, Weekly and Monthly, open a metric tab, and hover the gauge or a legend row to light up a share.

- Pass `metrics` with one series per period (`day`, `week`, `month`), oldest first. The last point is the current one and wears the accent.
- `links` give each panel a round open button. Pass `linkComponent={Link}` from `next/link` in a Next.js app.

```tsx
"use client";

import { useTheme } from "next-themes";
import {
  CompactSidebar,
  CompactSidebarFooter,
  CompactSidebarProvider,
  CompactSidebarTrigger,
  type CompactSidebarGroup,
} from "@/components/custom/blocks/SidebarCompactBlock";
import {
  ChartColumnBigIcon,
  CircleHelpIcon,
  FileTextIcon,
  LayoutGridIcon,
  MailIcon,
  SettingsIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";

import {
  CreditCard,
  FileText,
  Mail,
  PenLine,
  UserPlus,
  UsersRound,
  Wallet,
} from "lucide-react";
import {
  Dashboard,
  type DashboardActivity,
  type DashboardAuthor,
  type DashboardMetric,
  type DashboardPeriod,
  type DashboardPoint,
  type DashboardShare,
  type DashboardTotal,
} from "@/components/custom/blocks/DashboardBlock";

// Replace everything below with your API's numbers — the section only reads props.

const DAYS = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"];
const WEEKS = ["Sep 1", "Sep 8", "Sep 15", "Sep 22", "Sep 29"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];

/** One series per period from plain numbers, oldest first. */
const series = (
  day: number[],
  week: number[],
  month: number[],
): Record<DashboardPeriod, DashboardPoint[]> => ({
  day: day.map((value, i) => ({ label: DAYS[i] ?? "", shortLabel: DAYS[i]?.charAt(0), value })),
  week: week.map((value, i) => ({
    label: WEEKS[i] ?? "",
    shortLabel: WEEKS[i]?.split(" ")[1],
    fullLabel: `Week of ${WEEKS[i]}`,
    value,
  })),
  month: month.map((value, i) => ({ label: MONTHS[i] ?? "", shortLabel: MONTHS[i]?.charAt(0), value })),
});

const TOTALS: DashboardTotal[] = [
  { label: "Total users", value: 12480, icon: <UsersRound /> },
  { label: "Published posts", value: 1284, icon: <FileText /> },
  { label: "Messages received", value: 3906, icon: <Mail /> },
  { label: "Completed payments", value: 8215, icon: <CreditCard /> },
];

const METRICS: DashboardMetric[] = [
  {
    id: "users",
    label: "New users",
    icon: <UserPlus />,
    noun: ["new user", "new users"],
    series: series(
      [38, 42, 29, 51, 47, 58, 24],
      [212, 248, 231, 265, 96],
      [820, 910, 1040, 980, 1120, 1210, 1185, 1302, 1094],
    ),
    change: { day: 12.5, week: 6.8, month: 9.1 },
  },
  {
    id: "posts",
    label: "Posts",
    icon: <PenLine />,
    noun: ["post", "posts"],
    series: series(
      [6, 9, 4, 7, 8, 11, 3],
      [34, 41, 38, 45, 12],
      [120, 134, 151, 142, 160, 171, 166, 184, 149],
    ),
    change: { day: -4.2, week: 3.1, month: 5.6 },
  },
  {
    id: "messages",
    label: "Messages",
    icon: <Mail />,
    noun: ["message", "messages"],
    series: series(
      [22, 18, 25, 31, 27, 34, 14],
      [118, 132, 125, 141, 48],
      [480, 512, 560, 535, 590, 624, 610, 655, 571],
    ),
    change: { day: 2.3, week: -1.8, month: 4.4 },
  },
  {
    id: "revenue",
    label: "Revenue",
    icon: <Wallet />,
    currency: "USD",
    series: series(
      [3120, 2840, 1960, 4210, 3870, 4520, 1880],
      [18200, 21400, 19800, 23100, 7400],
      [62000, 68500, 74200, 71800, 79400, 84100, 82600, 90300, 76800],
    ),
    change: { day: 6.2, week: 4.9, month: 7.7 },
  },
];

// Times relative to now, so the feed always reads as recent.
const minutesAgo = (minutes: number) => new Date(Date.now() - minutes * 60_000);

const ACTIVITY: DashboardActivity[] = [
  { id: 1, type: "user", title: "Priya Nair", subtitle: "Signed up on the Pro plan", date: minutesAgo(4) },
  { id: 2, type: "payment", title: "$249.00 from Daniel Brooks", subtitle: "Team plan, yearly", date: minutesAgo(18) },
  { id: 3, type: "message", title: "Question about invoices", subtitle: "marcus@northwind.io", date: minutesAgo(42) },
  { id: 4, type: "post", title: "Designing calmer dashboards", subtitle: "By Ayesha Rahman", date: minutesAgo(95) },
  { id: 5, type: "payment", title: "$49.00 from Sofia Alvarez", subtitle: "Pro plan, monthly", status: "pending", date: minutesAgo(150) },
  { id: 6, type: "user", title: "Liam O'Connor", subtitle: "Invited by Ayesha Rahman", date: minutesAgo(190) },
  { id: 7, type: "message", title: "Partnership enquiry", subtitle: "hello@lumen.studio", date: minutesAgo(26 * 60) },
  { id: 8, type: "post", title: "Release notes: September", subtitle: "By Marcus Chen", date: minutesAgo(28 * 60) },
  { id: 9, type: "payment", title: "$129.00 from Hana Kobayashi", subtitle: "Team plan, monthly", status: "failed", date: minutesAgo(30 * 60) },
  { id: 10, type: "user", title: "Omar Haddad", subtitle: "Signed up on the Free plan", date: minutesAgo(50 * 60) },
  { id: 11, type: "post", title: "Building accessible components", subtitle: "By Daniel Brooks", date: minutesAgo(52 * 60) },
  { id: 12, type: "message", title: "Feature request: Custom themes", subtitle: "dev@acme.corp", date: minutesAgo(55 * 60) },
  { id: 13, type: "payment", title: "$399.00 from Acme Corp", subtitle: "Enterprise plan, yearly", date: minutesAgo(58 * 60) },
  { id: 14, type: "post", title: "State management in 2026", subtitle: "By Priya Nair", date: minutesAgo(65 * 60) },
  { id: 15, type: "message", title: "Webhook integration bug", subtitle: "support@startup.co", date: minutesAgo(70 * 60) },
];

const SOURCES: Record<DashboardPeriod, DashboardShare[]> = {
  day: [
    { id: "google", label: "Google", value: 412 },
    { id: "direct", label: "Direct", value: 268 },
    { id: "linkedin", label: "LinkedIn", value: 131 },
    { id: "newsletter", label: "Newsletter", value: 74 },
    { id: "x", label: "X", value: 38 },
  ],
  week: [
    { id: "google", label: "Google", value: 2680 },
    { id: "direct", label: "Direct", value: 1712 },
    { id: "linkedin", label: "LinkedIn", value: 905 },
    { id: "newsletter", label: "Newsletter", value: 640 },
    { id: "x", label: "X", value: 251 },
  ],
  month: [
    { id: "google", label: "Google", value: 9840 },
    { id: "direct", label: "Direct", value: 6120 },
    { id: "linkedin", label: "LinkedIn", value: 3310 },
    { id: "newsletter", label: "Newsletter", value: 1870 },
    { id: "x", label: "X", value: 700 },
  ],
};

const SIGN_UPS: Record<DashboardPeriod, number> = { day: 24, week: 96, month: 1094 };

const COUNTRIES: Record<DashboardPeriod, DashboardShare[]> = {
  day: [
    { id: "us", code: "US", label: "United States", value: 341 },
    { id: "gb", code: "GB", label: "United Kingdom", value: 162 },
    { id: "de", code: "DE", label: "Germany", value: 118 },
    { id: "in", code: "IN", label: "India", value: 97 },
    { id: "ca", code: "CA", label: "Canada", value: 76 },
    { id: "bd", code: "BD", label: "Bangladesh", value: 59 },
    { id: "au", code: "AU", label: "Australia", value: 70 },
  ],
  week: [
    { id: "us", code: "US", label: "United States", value: 2210 },
    { id: "gb", code: "GB", label: "United Kingdom", value: 1035 },
    { id: "de", code: "DE", label: "Germany", value: 812 },
    { id: "in", code: "IN", label: "India", value: 694 },
    { id: "ca", code: "CA", label: "Canada", value: 503 },
    { id: "bd", code: "BD", label: "Bangladesh", value: 461 },
    { id: "au", code: "AU", label: "Australia", value: 473 },
  ],
  month: [
    { id: "us", code: "US", label: "United States", value: 8120 },
    { id: "gb", code: "GB", label: "United Kingdom", value: 3940 },
    { id: "de", code: "DE", label: "Germany", value: 3010 },
    { id: "in", code: "IN", label: "India", value: 2590 },
    { id: "ca", code: "CA", label: "Canada", value: 1880 },
    { id: "bd", code: "BD", label: "Bangladesh", value: 1610 },
    { id: "au", code: "AU", label: "Australia", value: 690 },
  ],
};

const AUTHORS: Record<DashboardPeriod, DashboardAuthor[]> = {
  day: [
    { name: "Ayesha Rahman", posts: 2 },
    { name: "Daniel Brooks", posts: 1 },
    { name: "Priya Nair", posts: 1 },
    { name: "Marcus Chen", posts: 1 },
    { name: "Sofia Alvarez", posts: 1 },
  ],
  week: [
    { name: "Ayesha Rahman", posts: 6 },
    { name: "Daniel Brooks", posts: 4 },
    { name: "Priya Nair", posts: 3 },
    { name: "Marcus Chen", posts: 3 },
    { name: "Sofia Alvarez", posts: 2 },
  ],
  month: [
    { name: "Ayesha Rahman", posts: 18 },
    { name: "Daniel Brooks", posts: 14 },
    { name: "Priya Nair", posts: 11 },
    { name: "Marcus Chen", posts: 9 },
    { name: "Sofia Alvarez", posts: 7 },
    { name: "Liam O'Connor", posts: 4 },
  ],
};

const SIDEBAR_GROUPS: CompactSidebarGroup[] = [
  {
    id: "main",
    label: "Main menu",
    items: [
      { id: "overview", label: "Overview", icon: <LayoutGridIcon /> },
      { id: "analytics", label: "Analytics", icon: <ChartColumnBigIcon /> },
      { id: "posts", label: "Posts", icon: <FileTextIcon /> },
      { id: "users", label: "Users", icon: <UsersIcon /> },
      { id: "messages", label: "Messages", icon: <MailIcon />, badge: "12" },
    ],
  },
  {
    id: "other",
    label: "Other",
    items: [
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
      { id: "help", label: "Help center", icon: <CircleHelpIcon /> },
    ],
  },
];

export default function AdminDashboard() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <CompactSidebarProvider className="overflow-hidden rounded-[1.4rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <CompactSidebar
            groups={SIDEBAR_GROUPS}
            defaultActiveId="overview"
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
            brand={{
              name: "Admin",
              logo: <span aria-hidden className="size-[18px] rounded-full border-[5px] border-primary" />,
            }}
            footer={({ collapsed }) => (
              <CompactSidebarFooter
                collapsed={collapsed}
                user={{ name: "Ayesha Rahman", caption: "Administrator", online: true }}
                labels={{ light: "Light", dark: "Dark", theme: "Theme" }}
                theme={resolvedTheme === "dark" ? "dark" : "light"}
                onThemeChange={setTheme}
              />
            )}
          />
          <Dashboard
            className="rounded-none"
            userName="Ayesha Rahman"
            totals={TOTALS}
            metrics={METRICS}
            activity={ACTIVITY}
            sources={SOURCES}
            signUps={SIGN_UPS}
            countries={COUNTRIES}
            authors={AUTHORS}
            links={{
              activity: "#activity",
              traffic: "#traffic",
              countries: "#countries",
              authors: "#authors",
            }}
            leading={<CompactSidebarTrigger label="Open menu" />}
          />
        </CompactSidebarProvider>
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
- `InvoiceDashboard` is its own item, `dashboard-invoice` (`@/components/custom/blocks/InvoiceDashboardBlock`). It takes `data`, `labels` and `icons`, all required. Pair it with `sidebar-grouped` (`variant="solid"`) and pass the drawer trigger as `leading`.
- `WalletDashboard` is its own item, `dashboard-wallet` (`@/components/custom/blocks/WalletDashboardBlock`). It takes `data` and `labels`, both required. Pair it with `sidebar-pill-rail` and pass the drawer trigger as `leading`.
- `CommerceDashboard` is its own item, `dashboard-commerce` (`@/components/custom/blocks/CommerceDashboardBlock`). It takes `data` and `labels`, both required. Pair it with `sidebar-indicator` and pass the drawer trigger as `leading`.
- `FinanceDashboard` is its own item, `dashboard-finance` (`@/components/custom/blocks/FinanceDashboardBlock`). Ask which dashboard the user wants and install only that item. It takes `data` and `labels`, both required, and holds no sample data.
- Pass the data as props. Give every metric the same buckets for a period: the built-in Export writes one CSV row per point. Pass `onExport` to produce your own report.
- `change[period]` badges show exactly what you give them; compute them on your side, or leave a period out for no badge.

**Ask before you pick.** This page has 8 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 8 options as live previews: https://avaraui.com/view/dashboard

**When to use it.** An app dashboard home driven by props. Eight designs: a classic admin overview and seven themed ones for money, shipping, sales, invoices and shopping.

**When to use something else:**

- [Support dashboard](https://avaraui.com/docs/nextjs/support-dashboard): for a helpdesk with tickets rather than analytics.

**Gotchas:**

- Each design is its own item with its own `data` shape and `labels`; install only the one the user picks and read the page's Markdown for its data.

### The 8 variants

1. **Finance overview** (`finance`): Wallets, a savings plan and a filterable transactions table, with a foldable sidebar.
   - Live: https://avaraui.com/view/dashboard/finance
   - Best for: a personal or business finance app
   - Avoid if: you track shipments or web traffic rather than money
   - Traits: wallets, savings goal, transactions table, foldable sidebar
   - Install: `npx shadcn@latest add @avara-ui/dashboard-finance`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#finance-overview
2. **Banking overview** (`banking`): A floating top bar, balance with wallets, KPI tiles, stacked income bars, card faces and an activities table.
   - Live: https://avaraui.com/view/dashboard/banking
   - Best for: a banking or neobank web app
   - Avoid if: you want a sidebar-led admin layout
   - Traits: floating top bar, KPI tiles, stacked income bars, card faces, selectable table
   - Install: `npx shadcn@latest add @avara-ui/dashboard-banking`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#dashboard-banking-overview
3. **Wallet** (`wallet`): A card face, a pill-bar engagement chart, a balance line and payment history, beside a pill rail.
   - Live: https://avaraui.com/view/dashboard/wallet
   - Best for: a payments or card wallet app
   - Avoid if: you need dense tables of records
   - Traits: card face, pill-bar chart, payment history, pill rail
   - Install: `npx shadcn@latest add @avara-ui/dashboard-wallet`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#dashboard-wallet
4. **Invoices** (`invoices`): Balances by currency, reminders, an invoice generator, templates and a sortable table under a collapsing top bar.
   - Live: https://avaraui.com/view/dashboard/invoices
   - Best for: a freelancer or billing tool
   - Avoid if: you do not issue invoices
   - Traits: balances by currency, invoice generator, templates, sortable table, top bar folds into a menu
   - Install: `npx shadcn@latest add @avara-ui/dashboard-invoice`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#dashboard-invoices
5. **Classic admin overview** (`classic`): Period switch, metric tabs, a chart that flips between columns and a trend line, and a filterable activity feed.
   - Live: https://avaraui.com/view/dashboard/classic
   - Best for: a conventional admin or analytics screen
   - Avoid if: you want a themed, domain-specific dashboard
   - Traits: period switch, metric tabs, column and trend chart, activity filter, gauge and barcode panels
   - Install: `npx shadcn@latest add @avara-ui/dashboard`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#admin-overview
6. **Logistics overview** (`logistics`): Orders, package details, a route with its steps, a speed gauge, a map and a vehicle card.
   - Live: https://avaraui.com/view/dashboard/logistics
   - Best for: a delivery, fleet or shipping product
   - Avoid if: you have nothing to place on a map
   - Traits: orders, route steps, speed gauge, map, create-order dialog
   - Install: `npx shadcn@latest add @avara-ui/dashboard-logistics`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#dashboard-logistics-overview
7. **Sales analytics** (`sales`): KPI cards, hatched bars with an average line, a semi gauge, a heatmap and a selectable transactions table.
   - Live: https://avaraui.com/view/dashboard/sales
   - Best for: a sales or revenue analytics tool
   - Avoid if: you only need a few headline numbers
   - Traits: KPI cards, hatched bars, semi gauge, heatmap, selectable table
   - Install: `npx shadcn@latest add @avara-ui/dashboard-sales`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#dashboard-sales-analytics
8. **Commerce** (`commerce`): KPI tiles, a profit chart, a success gauge, orders and a sales breakdown under a collapsing top bar.
   - Live: https://avaraui.com/view/dashboard/commerce
   - Best for: a store or marketplace seller dashboard
   - Avoid if: you do not sell products
   - Traits: KPI tiles, profit chart, success gauge, orders, top bar folds into a menu
   - Install: `npx shadcn@latest add @avara-ui/dashboard-commerce`
   - Docs: https://avaraui.com/docs/nextjs/dashboard#dashboard-commerce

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
| `onSend` / `onRequest` / `onAddWallet` | `(payload) => void` | Fired from the money dialogs. Also `onDateRangeChange`, `onExport`, `onTopAction`, `onUserMenu`, `onCardAction`, `onRowAction` and `onGoalToggle`. |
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
- `Dashboard` pairs with the Compact sidebar through its `leading` prop; `InvoiceDashboard` with the Grouped one and `CommerceDashboard` with the Indicator one.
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
