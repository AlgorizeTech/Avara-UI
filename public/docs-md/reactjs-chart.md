---
title: "Shadcn Chart"
description: "Shadcn Chart. A custom charting component with bar, line, pie, donut and stacked bar charts, a traffic gauge, visitors by country and metric overview tabs."
url: https://avaraui.com/docs/nextjs/chart
---

# Shadcn Chart

Animated bar, line, area, pie, donut and radar charts with hover tooltips, built without a charting library.

One `data` array of `{ label, value }` drives the bar, line, pie and donut charts. Series charts (`multi-area`, `radar`) take `labels` and `series` instead.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/metrics-overview-chart.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/metrics-overview-chart
```

### Metrics overview tabs

Tabs for several metrics, each as columns or a trend, with total and average.

- `metrics` takes one tab per metric, with its own points, icon and optional `currency`.

```tsx
import { MetricsOverviewChart, type MetricTabItem } from "@/components/custom/blocks/MetricsOverviewChartBlock";
import { MailIcon, PenLineIcon, UserPlusIcon, WalletIcon } from "@/components/custom/ui/animated-icons";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep"];
const series = (values: number[]) => values.map((value, i) => ({ label: months[i], value }));

const overviewMetrics: MetricTabItem[] = [
  {
    id: "users",
    label: "New users",
    icon: <UserPlusIcon className="size-4" />,
    change: 9.1,
    points: series([850, 940, 1050, 1000, 1120, 1200, 1180, 1280, 1094]),
  },
  {
    id: "posts",
    label: "Posts",
    icon: <PenLineIcon className="size-4" />,
    change: 5.6,
    points: series([110, 125, 130, 120, 140, 150, 145, 160, 149]),
  },
  {
    id: "messages",
    label: "Messages",
    icon: <MailIcon className="size-4" />,
    change: 4.4,
    points: series([420, 460, 490, 470, 520, 580, 550, 610, 571]),
  },
  {
    id: "revenue",
    label: "Revenue",
    icon: <WalletIcon className="size-4" />,
    currency: "USD",
    change: 7.7,
    points: series([52000, 58000, 64000, 61000, 69000, 74000, 71000, 82000, 77400]),
  },
];

export default function MetricsOverviewDemo() {
  return (
    <div className="w-full max-w-4xl mx-auto">
      <MetricsOverviewChart
        metrics={overviewMetrics}
        title="This year by month"
        caption="vs last month"
      />
    </div>
  );
}
```

## About Shadcn Chart

**What it is.** **Shadcn Chart** is six items. `ChartBlock` (`chart`) draws `bar`, `line`, `pie`, `donut`, `donut-legend` and `stacked-bar` from one `data` array of `{ label, value }`. Five charts take their own data and are their own items: `SeriesChart` (`series-chart`), `RadarChart` (`radar-chart`), `MetricsOverviewChart` (`metrics-overview-chart`), `TrafficSourcesChart` (`traffic-sources-chart`) and `VisitorsByCountryChart` (`visitors-by-country-chart`).

**How it is built.** Plain SVG and HTML with no `recharts`, `chart.js` or `gsap`. Marks animate in once the chart scrolls into view, every chart opens a tooltip on hover or keyboard focus, and the colours are shades of the theme accent, so every preset on the Themes page restyles it. Installing it also adds the animated icon set.

**When to use it.** Analytics cards, revenue trends, category breakdowns and reporting dashboards.

## For AI agents

**When to use**

- Analytics cards, revenue trends
- Category breakdowns, version or score comparisons, reporting dashboards

**When not to use**

- Editable, spreadsheet-style data: use [Data Grid](https://avaraui.com/docs/reactjs/data-grid)
- Data plotted on a world map: use [Data Maps](https://avaraui.com/docs/reactjs/world-map)

**Agent notes**

- Six items: ask the user which chart they want, then install only that item. `ChartBlock` (`chart`, from `@/components/custom/blocks/ChartBlock`) takes `type` (`"bar" | "line" | "pie" | "donut" | "donut-legend" | "stacked-bar"`) and `data` as `{ label, value }[]`. The others are separate files: `SeriesChart` (`SeriesChartBlock`) and `RadarChart` (`RadarChartBlock`) take `labels: string[]` plus `series: { label, values: number[] }[]` (radar also `baseline`); `MetricsOverviewChart`, `TrafficSourcesChart` and `VisitorsByCountryChart` live in `MetricsOverviewChartBlock`, `TrafficSourcesChartBlock` and `VisitorsByCountryChartBlock`.
- The old `ChartBlock` still accepts the other `type` values (`traffic-sources`, `visitors-by-country`, `metrics-overview`, `multi-area`, `radar`) and forwards to the new items for one release, which makes `chart` install all six. Do not use them in new code.
- There is no `"area"` type. Use `type="line"` for one series, or `multi-area` for several. `showArea={false}` gives a bare line.
- Width is 100% responsive. `height` defaults to 300 for `bar`, `line`, `pie` and `donut`, and 240 for `SeriesChart`. The card charts size to their content.
- Bar and line charts scale from 0 to a rounded maximum, so there is no negative axis.
- The five separate charts (series, radar, metrics overview, traffic sources, visitors by country) bring their own surface. Wrap the others in a card.

**Ask before you pick.** This page has 11 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 11 options as live previews: https://avaraui.com/view/chart

**When to use it.** A dependency-free animated chart drawn in SVG, in eleven looks: bar, line, multi-area and radar for trends, pie, donut, donut with legend and stacked bar for shares, and three dashboard cards.

**When to use something else:**

- [Data Grid](https://avaraui.com/docs/reactjs/data-grid): for editable, spreadsheet-style data rather than a picture of it.
- [Data Maps](https://avaraui.com/docs/reactjs/world-map): for data plotted on a world map.

**Gotchas:**

- Six registry items: `chart` covers bar, line, pie, donut, donut-legend and stacked-bar (set `type`), and `series-chart`, `radar-chart`, `metrics-overview-chart`, `traffic-sources-chart` and `visitors-by-country-chart` are their own. Install only the one the user picks; the old `chart` item also installs the other five because it still forwards their old `type` values.
- Each chart takes its data in its own shape: `data` as `{ label, value }[]`, `labels` plus `series` for the multi-area and radar, `metrics` for the overview.
- There is no `"area"` type. Use `type="line"` for one series or `SeriesChart` for several.

### The 11 variants

1. **Bar chart** (`bar`): Rounded columns that grow in one after another, with a tooltip on hover.
   - Live: https://avaraui.com/view/chart/bar
   - Best for: comparing a value across categories or months
   - Avoid if: you need negative values or a second series
   - Traits: one series, rounded columns, axis from 0
   - Install: `npx shadcn@latest add @avara-ui/chart`
   - Set these props: `{"type":"bar"}`
   - Docs: https://avaraui.com/docs/nextjs/chart#bar-chart
2. **Line chart** (`line`): A smooth curve that draws itself, with a crosshair that follows the pointer.
   - Live: https://avaraui.com/view/chart/line
   - Best for: a trend over time, such as revenue
   - Avoid if: you need several series in one chart
   - Traits: one series, smooth curve, gradient fill
   - Install: `npx shadcn@latest add @avara-ui/chart`
   - Set these props: `{"type":"line"}`
   - Docs: https://avaraui.com/docs/nextjs/chart#line-chart
3. **Multi-area chart** (`multi-area`): Several series stacked as areas, with a total tooltip and a legend that hides a series.
   - Live: https://avaraui.com/view/chart/multi-area
   - Best for: orders or traffic split by channel over time
   - Avoid if: you have only one series
   - Traits: stacked series, toggleable legend, own card
   - Install: `npx shadcn@latest add @avara-ui/series-chart`
   - Docs: https://avaraui.com/docs/nextjs/chart#multi-area-chart
4. **Radar chart** (`radar`): One tab per version, morphing between them, with a dashed baseline to compare against.
   - Live: https://avaraui.com/view/chart/radar
   - Best for: comparing versions or scores across several measures
   - Avoid if: you have fewer than three measures
   - Traits: tabbed versions, dashed baseline, own card
   - Install: `npx shadcn@latest add @avara-ui/radar-chart`
   - Docs: https://avaraui.com/docs/nextjs/chart#radar-chart
5. **Pie chart** (`pie`): Rounded slices that sweep in clockwise; hover one to lift it.
   - Live: https://avaraui.com/view/chart/pie
   - Best for: a few shares of one whole
   - Avoid if: you have many small slices
   - Traits: rounded slices, hover lift, theme-shaded colours
   - Install: `npx shadcn@latest add @avara-ui/chart`
   - Set these props: `{"type":"pie"}`
   - Docs: https://avaraui.com/docs/nextjs/chart#pie-chart
6. **Donut chart** (`donut`): The same slices with the centre cut out and the total inside.
   - Live: https://avaraui.com/view/chart/donut
   - Best for: shares where the total matters too
   - Avoid if: you want a legend beside it
   - Traits: centre total, hover lift
   - Install: `npx shadcn@latest add @avara-ui/chart`
   - Set these props: `{"type":"donut"}`
   - Docs: https://avaraui.com/docs/nextjs/chart#donut-chart
7. **Donut with legend** (`donut-legend`): A wide card with the donut on the left and the legend on the right; they stack when narrow.
   - Live: https://avaraui.com/view/chart/donut-legend
   - Best for: a spending or category breakdown with readable labels
   - Avoid if: you have no room for a wide card
   - Traits: donut plus legend, linked hover, stacks on narrow
   - Install: `npx shadcn@latest add @avara-ui/chart`
   - Set these props: `{"type":"donut-legend"}`
   - Docs: https://avaraui.com/docs/nextjs/chart#donut-with-legend
8. **Stacked bar** (`stacked-bar`): One bar split by share, with the legend below.
   - Live: https://avaraui.com/view/chart/stacked-bar
   - Best for: a compact share breakdown inside a card
   - Avoid if: you want to compare several totals
   - Traits: single bar, legend below
   - Install: `npx shadcn@latest add @avara-ui/chart`
   - Set these props: `{"type":"stacked-bar"}`
   - Docs: https://avaraui.com/docs/nextjs/chart#stacked-bar
9. **Traffic sources gauge** (`traffic-sources`): A tick gauge of visitor channels with shares and a sign-up conversion rate.
   - Live: https://avaraui.com/view/chart/traffic-sources
   - Best for: an analytics dashboard showing where visitors come from
   - Avoid if: you have no sign-up count to show
   - Traits: tick gauge, conversion rate, own card
   - Install: `npx shadcn@latest add @avara-ui/traffic-sources-chart`
   - Docs: https://avaraui.com/docs/nextjs/chart#traffic-sources-gauge
10. **Visitors by country** (`visitors-by-country`): A barcode of visitor share with ISO country badges and a ranked list.
   - Live: https://avaraui.com/view/chart/visitors-by-country
   - Best for: showing the countries behind your traffic
   - Avoid if: you want a map
   - Traits: barcode of shares, country badges, own card
   - Install: `npx shadcn@latest add @avara-ui/visitors-by-country-chart`
   - Docs: https://avaraui.com/docs/nextjs/chart#visitors-by-country
11. **Metrics overview tabs** (`metrics-overview`): Tabs for several metrics, each as columns or a trend, with total and average.
   - Live: https://avaraui.com/view/chart/metrics-overview
   - Best for: the headline chart of an analytics dashboard
   - Avoid if: you have a single metric
   - Traits: metric tabs, columns or trend, total and average
   - Install: `npx shadcn@latest add @avara-ui/metrics-overview-chart`
   - Docs: https://avaraui.com/docs/nextjs/chart#metrics-overview-tabs

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `{ label: string, value: number, color?: string, code?: string }[]` | `[]` | The points for every type except `multi-area`, `radar` and `metrics-overview`. `color` pins one share's colour; `code` is a 2-letter ISO country code. |
| `type` | `"bar" \| "line" \| "pie" \| "donut" \| "donut-legend" \| "stacked-bar" \| "traffic-sources" \| "visitors-by-country" \| "metrics-overview" \| "multi-area" \| "radar"` | `"bar"` | Which chart to draw. |
| `color` | `"indigo" \| "rose" \| "emerald" \| "amber" \| "blue" \| "zinc" \| string` | `"var(--primary)"` | The base colour. Bars, lines and strokes use it directly; share charts shade it from full to light. Accepts hex codes or a CSS `var(...)`. |
| `height` | `number` | `300` | Pixel height of the chart area. `multi-area` defaults to `240`. The legend, breakdown and card charts size to their content. |
| `colors` | `string[]` | shades of `color` | One colour per share in the share charts, wrapping if there are more shares than colours. A point's own `color` wins. |
| `title`, `caption` | `string` | `undefined` | Heading and subheading for the card charts, and the header of `donut-legend`. |
| `showGrid` | `boolean` | `true` | Horizontal gridlines on the bar, line and multi-area charts. |
| `showArea` | `boolean` | `true` | Line only: the gradient fill under the curve. |
| `valuePrefix`, `valueSuffix` | `string` | `""` | Added to tooltip, axis and legend values, such as `"$"` or `"%"`. |
| `labels` | `string[]` | `[]` | Multi-area and radar: the x labels, or the radar axes (three or more). |
| `series` | `{ id?: string, label: string, color?: string, values: number[] }[]` | `[]` | Multi-area and radar: one entry per layer or tab, with one value per label. The first layer sits on top and takes the accent; later ones are greys. Radar opens on the last series. |
| `baseline` | `{ label: string, values: number[] }` | `undefined` | Radar only: a dashed outline to compare each version against. |
| `centerLabel`, `hoverLabel` | `string` | `"largest"`, the share's name | Donut with legend: the caption under the centre value at rest, and while a share is hovered. |
| `showTotal` | `boolean` | `false` | Donut with legend: show the total in the centre at rest instead of the largest share. |
| `signUps` | `number` | `412` | Traffic sources only: sign-ups in the period, for the conversion rate. |
| `showCodes` | `boolean` | `true` | Visitors by country only: the 2-letter ISO badges. |
| `metrics` | `MetricTabItem[]` | 4 sample tabs | Metrics overview only: tabs with `points`, `icon`, `currency` and a `change` percentage. |
| `className` | `string` | `undefined` | Classes for the outer wrapper. |

## Works with other components

- Combine `ChartBlock` with [Data Grid](https://avaraui.com/docs/reactjs/data-grid) for editable metrics tables, [Data Maps](https://avaraui.com/docs/reactjs/world-map) for geographic breakdowns, and [Card](https://avaraui.com/docs/reactjs/card) for dashboard KPI panels.
- Place it inside a [Dashboard](https://avaraui.com/docs/reactjs/dashboard) layout alongside tables and filters.

## Does ChartBlock depend on Recharts or Chart.js?

No. `ChartBlock` draws everything with SVG and HTML. The registry item adds only the animated icon set, and the file imports nothing from `next/*`.

## How do I prevent vertical layout shift when charts load?

Pass a fixed pixel `height`, for example `height={300}`, which is already the default for `bar`, `line`, `pie` and `donut`. Width stays 100% responsive. The legend and card charts size to their content, so give their wrapper a `min-height` if you need to reserve space.

## How do I make an area chart with ChartBlock?

There is no `"area"` type. Use `type="line"` for one series, where `showArea` fills a gradient under the curve, or `type="multi-area"` with `labels` and `series` to stack several. The curve is smooth and never overshoots your data, so there is no option for straight segments.

## How do I show currency or units on ChartBlock values?

Set `valuePrefix="$"` or `valueSuffix="%"`; both apply to the tooltip, the axis and the legend. Axis labels are abbreviated (`1.2K`), tooltips show the full number. In `metrics-overview`, give a tab `currency: "USD"` and its values are formatted with `Intl.NumberFormat`.

## How do I set the colour of each share?

Give a data point its own `color` to pin it, such as grey for an "Other" bucket. Other shares take `colors` in order, wrapping when there are more shares than colours. With no `colors`, shares are shades of `color` (the theme accent by default), so presets restyle them.

## Is ChartBlock keyboard and screen-reader accessible?

Mostly. Bar, line, area and metrics charts take focus: ArrowLeft, ArrowRight, Home and End step through the points and Escape clears the tooltip. Pie and donut slices and legend rows are focusable and show the same tooltip, and the tabs and toggles are real tablists and radio groups. Radar axes show their tooltip on hover only. Under `prefers-reduced-motion` charts render in their final state with no entrance or morph.

---

Live previews and every example: https://avaraui.com/docs/nextjs/chart
