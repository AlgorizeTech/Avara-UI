---
title: "Shadcn Chart"
description: "Shadcn Chart. A custom charting component with bar, line, pie, donut and stacked bar charts, a traffic gauge, visitors by country and metric overview tabs."
url: https://avaraui.com/docs/nextjs/chart
---

# Shadcn Chart

Animated bar, line, area, pie, donut and radar charts with hover tooltips, built without a charting library.

One `data` array of `{ label, value }` drives the bar, line, pie and donut charts. Series charts (`multi-area`, `radar`) take `labels` and `series` instead, and two share charts, `donut-legend` and `stacked-bar`, are the ones on the [Book Appointment](https://avaraui.com/docs/reactjs/book-appointment) page.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/chart.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/chart
```

## Bar chart

Rounded columns that grow in one after another. Hover a column for its value.

- Pass `data` as `{ label, value }[]`.
- `height` is the chart's pixel height; width is always 100%.

```tsx
import { ChartBlock, type ChartDataPoint } from "@/components/custom/blocks/ChartBlock";

const revenue: ChartDataPoint[] = [
  { label: "Jan", value: 1200 },
  { label: "Feb", value: 1900 },
  { label: "Mar", value: 1500 },
  { label: "Apr", value: 2400 },
  { label: "May", value: 2100 },
  { label: "Jun", value: 3200 },
  { label: "Jul", value: 2800 },
  { label: "Aug", value: 3800 },
  { label: "Sep", value: 3400 },
  { label: "Oct", value: 4200 },
  { label: "Nov", value: 3900 },
  { label: "Dec", value: 4800 },
];

export default function RevenueChart() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-[1.75rem] bg-card p-6 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
        <div className="mb-6">
          <h3 className="text-base font-semibold tracking-tight">Annual revenue overview</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Fiscal year 2023 performance metrics.</p>
        </div>
        <ChartBlock data={revenue} type="bar" valuePrefix="$" height={300} />
      </div>
    </div>
  );
}
```

## Line chart

A smooth curve that draws itself, with a crosshair that follows the pointer.

- `showArea` toggles the gradient fill under the line.

```tsx
import { ChartBlock, type ChartDataPoint } from "@/components/custom/blocks/ChartBlock";

const revenue: ChartDataPoint[] = [
  { label: "Jan", value: 1200 },
  { label: "Feb", value: 1900 },
  { label: "Mar", value: 1500 },
  { label: "Apr", value: 2400 },
  { label: "May", value: 2100 },
  { label: "Jun", value: 3200 },
  { label: "Jul", value: 2800 },
  { label: "Aug", value: 3800 },
  { label: "Sep", value: 3400 },
  { label: "Oct", value: 4200 },
  { label: "Nov", value: 3900 },
  { label: "Dec", value: 4800 },
];

export default function RevenueLine() {
  // A smooth curve that never overshoots its data. showArea={false} drops the fill.
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="rounded-[1.75rem] bg-card p-6 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
        <div className="mb-6">
          <h3 className="text-base font-semibold tracking-tight">Annual revenue overview</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Fiscal year 2023 performance metrics.</p>
        </div>
        <ChartBlock data={revenue} type="line" valuePrefix="$" height={300} />
      </div>
    </div>
  );
}
```

## Pie chart

Rounded slices that sweep in clockwise. Hover one to lift it.

```tsx
import { ChartBlock, type ChartDataPoint } from "@/components/custom/blocks/ChartBlock";

const revenue: ChartDataPoint[] = [
  { label: "Jan", value: 1200 },
  { label: "Feb", value: 1900 },
  { label: "Mar", value: 1500 },
  { label: "Apr", value: 2400 },
  { label: "May", value: 2100 },
  { label: "Jun", value: 3200 },
  { label: "Jul", value: 2800 },
  { label: "Aug", value: 3800 },
  { label: "Sep", value: 3400 },
  { label: "Oct", value: 4200 },
  { label: "Nov", value: 3900 },
  { label: "Dec", value: 4800 },
];

export default function RevenuePie() {
  // Pie and donut are drawn square, so they never stretch into ovals, and
  // shade each slice from one theme colour.
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="rounded-[1.75rem] bg-card p-6 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
        <div className="mb-6">
          <h3 className="text-base font-semibold tracking-tight">Annual revenue overview</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Fiscal year 2023 performance metrics.</p>
        </div>
        <ChartBlock data={revenue.slice(0, 5)} type="pie" valuePrefix="$" height={300} />
      </div>
    </div>
  );
}
```

## Donut chart

The same slices with the centre cut out and the total inside.

```tsx
import { ChartBlock, type ChartDataPoint } from "@/components/custom/blocks/ChartBlock";

const revenue: ChartDataPoint[] = [
  { label: "Jan", value: 1200 },
  { label: "Feb", value: 1900 },
  { label: "Mar", value: 1500 },
  { label: "Apr", value: 2400 },
  { label: "May", value: 2100 },
  { label: "Jun", value: 3200 },
  { label: "Jul", value: 2800 },
  { label: "Aug", value: 3800 },
  { label: "Sep", value: 3400 },
  { label: "Oct", value: 4200 },
  { label: "Nov", value: 3900 },
  { label: "Dec", value: 4800 },
];

export default function RevenueDonut() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="rounded-[1.75rem] bg-card p-6 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
        <div className="mb-6">
          <h3 className="text-base font-semibold tracking-tight">Annual revenue overview</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Fiscal year 2023 performance metrics.</p>
        </div>
        <ChartBlock data={revenue.slice(0, 5)} type="donut" valuePrefix="$" height={300} />
      </div>
    </div>
  );
}
```

## Donut with legend

A wide card: the donut on the left, the legend on the right. They stack when the card is narrow.

- `showTotal` puts the total in the centre instead of the largest share.

```tsx
import { ChartBlock } from "@/components/custom/blocks/ChartBlock";

const spending = [
  { label: "Rent", value: 980 },
  { label: "Food", value: 620 },
  { label: "Travel", value: 410 },
  { label: "Bills", value: 300 },
  { label: "Fun", value: 170 },
];

export default function Spending() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <div className="rounded-[1.75rem] bg-card p-6 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
        <ChartBlock
          type="donut-legend"
          data={spending}
          title="Spending"
          caption="October"
          valuePrefix="£"
          centerLabel="spent"
          showTotal
        />
      </div>
    </div>
  );
}
```

## Stacked bar

One bar split by share, with the legend below.

- Give a point its own `color` to pin one share, such as grey for "Other".

```tsx
import { ChartBlock } from "@/components/custom/blocks/ChartBlock";

const week = [
  { label: "Clinical", value: 47 },
  { label: "Research", value: 24 },
  { label: "Teaching", value: 16 },
  { label: "Admin", value: 10 },
  { label: "Other", value: 3 },
];

export default function WeekSplit() {
  return (
    <div className="mx-auto w-full max-w-lg">
      <div className="rounded-[1.75rem] bg-card p-6 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
        <h3 className="text-base font-semibold tracking-tight">Where the week goes</h3>
        <ChartBlock type="stacked-bar" data={week} valueSuffix="%" className="mt-5" />
      </div>
    </div>
  );
}
```

## Multi-area chart

Series stacked as areas. Hover for every series and the total, and click a legend item to hide it.

- `labels` and `series` replace `data`; each series has one value per label.

```tsx
import { ChartBlock, type ChartSeries } from "@/components/custom/blocks/ChartBlock";

// Ninety days of orders per channel, a little noisy so the curves read as real.
const MONTHS = ["Aug", "Sep", "Oct", "Nov"];
const MONTH_DAYS = [31, 30, 31, 30];
const days = Array.from({ length: 90 }, (_, i) => {
  let day = i + 11;
  let month = 0;
  while (day > MONTH_DAYS[month]!) day -= MONTH_DAYS[month++]!;
  return `${MONTHS[month]} ${day}`;
});
const wave = (i: number, base: number, rise: number, noise: number, phase: number) =>
  Math.round(base + rise * (i / 89) + noise * Math.sin(i * 0.9 + phase) + noise * 0.6 * Math.sin(i * 2.3 + phase * 2));

// One array of values per channel, one value per label. The first series sits on top.
const channels: ChartSeries[] = [
  { label: "Online store", values: days.map((_, i) => wave(i, 230, 90, 22, 0)) },
  { label: "Instacart", values: days.map((_, i) => wave(i, 110, 30, 14, 1)) },
  { label: "Uber Eats", values: days.map((_, i) => wave(i, 70, 12, 9, 2)) },
  { label: "In store", values: days.map((_, i) => wave(i, 330, 70, 30, 3)) },
];

export default function OrdersByChannel() {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <ChartBlock
        type="multi-area"
        labels={days}
        series={channels}
        title="Orders by channel"
        caption="Last 90 days"
        height={250}
      />
    </div>
  );
}
```

## Radar chart

One tab per version, morphing between them, with a dashed baseline to compare against.

- `baseline` is drawn dashed. Axes where a version falls behind it are flagged in red.

```tsx
import { ChartBlock, type ChartSeries } from "@/components/custom/blocks/ChartBlock";

const axes = ["Accuracy", "Tone", "Brevity", "Tool use", "Speed", "Safety"];

// One series per tab, oldest to newest. The last one is open first.
const versions: ChartSeries[] = [
  { id: "v3", label: "Prompt v3", values: [78, 70, 76, 80, 82, 79] },
  { id: "v4", label: "Prompt v4", values: [81, 72, 79, 85, 84, 80] },
  { id: "v5", label: "Prompt v5", values: [83, 74, 81, 88, 87, 82] },
];

const live: ChartSeries = { label: "v2 · live", values: [86, 84, 83, 86, 82, 83] };

export default function PromptEvals() {
  return (
    <div className="w-full max-w-md mx-auto">
      <ChartBlock
        type="radar"
        labels={axes}
        series={versions}
        baseline={live}
        title="Stacks Assist evals"
        caption="Sample run · each prompt against the live one"
      />
    </div>
  );
}
```

## Traffic sources gauge

A tick gauge of visitor channels with shares and a sign-up conversion rate.

- `signUps` sets the numerator of the conversion rate.

```tsx
import { ChartBlock } from "@/components/custom/blocks/ChartBlock";

const sources = [
  { label: "Direct", value: 3420 },
  { label: "Google Search", value: 2180 },
  { label: "GitHub", value: 1450 },
  { label: "Twitter / X", value: 890 },
  { label: "LinkedIn", value: 430 },
];

export default function TrafficSourcesDemo() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <ChartBlock
        type="traffic-sources"
        data={sources}
        signUps={412}
        title="Traffic sources"
        caption="Today"
      />
    </div>
  );
}
```

## Visitors by country

A barcode of visitor share with ISO country badges and a ranked list.

```tsx
import { ChartBlock } from "@/components/custom/blocks/ChartBlock";

const countryVisits = [
  { label: "United States", value: 4250, code: "US" },
  { label: "Germany", value: 1820, code: "DE" },
  { label: "United Kingdom", value: 1340, code: "GB" },
  { label: "India", value: 980, code: "IN" },
  { label: "Canada", value: 650, code: "CA" },
  { label: "France", value: 420, code: "FR" },
];

export default function CountryVisitorsDemo() {
  return (
    <div className="w-full max-w-lg mx-auto">
      <ChartBlock
        type="visitors-by-country"
        data={countryVisits}
        title="Visitors by country"
        caption="Today"
      />
    </div>
  );
}
```

## Metrics overview tabs

Tabs for several metrics, each as columns or a trend, with total and average.

- `metrics` takes one tab per metric, with its own points, icon and optional `currency`.

```tsx
import { ChartBlock, type MetricTabItem } from "@/components/custom/blocks/ChartBlock";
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
      <ChartBlock
        type="metrics-overview"
        metrics={overviewMetrics}
        title="This year by month"
        caption="vs last month"
      />
    </div>
  );
}
```

## About Shadcn Chart

**What it is.** **Shadcn Chart** (`ChartBlock`) draws eleven chart types from a `type` prop: `bar`, `line`, `pie`, `donut`, `donut-legend`, `stacked-bar`, `traffic-sources`, `visitors-by-country`, `metrics-overview`, `multi-area` and `radar`. Most read a `data` array of `{ label, value }`. `multi-area` and `radar` read `labels` and `series`, and `metrics-overview` reads `metrics`.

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

- `ChartBlock` takes `type` (`"bar" | "line" | "pie" | "donut" | "donut-legend" | "stacked-bar" | "traffic-sources" | "visitors-by-country" | "metrics-overview" | "multi-area" | "radar"`).
- `data` is `{ label, value }[]`. `multi-area` and `radar` take `labels: string[]` plus `series: { label, values: number[] }[]`; `radar` also takes `baseline`.
- There is no `"area"` type. Use `type="line"` for one series, or `multi-area` for several. `showArea={false}` gives a bare line.
- Width is 100% responsive. `height` defaults to 300 for `bar`, `line`, `pie` and `donut`, and 240 for `multi-area`. The card charts size to their content.
- Bar and line charts scale from 0 to a rounded maximum, so there is no negative axis.
- The card charts (`traffic-sources`, `visitors-by-country`, `metrics-overview`, `multi-area`, `radar`) bring their own surface. Wrap the others in a card.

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
