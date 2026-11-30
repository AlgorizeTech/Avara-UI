"use client";

import {
  ChartBlock,
  defaultOverviewMetrics,
  type ChartColor,
  type ChartSeries,
  type ChartType,
} from "@/components/custom/blocks/ChartBlock";
import { cn } from "@/lib/utils";

// Sample financial data
const sampleData = [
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

const spending = [
  { label: "Rent", value: 980 },
  { label: "Food", value: 620 },
  { label: "Travel", value: 410 },
  { label: "Bills", value: 300 },
  { label: "Fun", value: 170 },
];

const weekActivities = [
  { label: "Clinical", value: 47 },
  { label: "Research", value: 24 },
  { label: "Teaching", value: 16 },
  { label: "Admin", value: 10 },
  { label: "Other", value: 3 },
];

const trafficSourcesData = [
  { label: "Direct", value: 3420 },
  { label: "Google Search", value: 2180 },
  { label: "GitHub", value: 1450 },
  { label: "Twitter / X", value: 890 },
  { label: "LinkedIn", value: 430 },
];

const countryVisitorsData = [
  { label: "United States", value: 4250, code: "US" },
  { label: "Germany", value: 1820, code: "DE" },
  { label: "United Kingdom", value: 1340, code: "GB" },
  { label: "India", value: 980, code: "IN" },
  { label: "Canada", value: 650, code: "CA" },
  { label: "France", value: 420, code: "FR" },
];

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
const channels: ChartSeries[] = [
  { label: "Online store", values: days.map((_, i) => wave(i, 230, 90, 22, 0)) },
  { label: "Instacart", values: days.map((_, i) => wave(i, 110, 30, 14, 1)) },
  { label: "Uber Eats", values: days.map((_, i) => wave(i, 70, 12, 9, 2)) },
  { label: "In store", values: days.map((_, i) => wave(i, 330, 70, 30, 3)) },
];

const evalAxes = ["Accuracy", "Tone", "Brevity", "Tool use", "Speed", "Safety"];
const evalVersions: ChartSeries[] = [
  { id: "v3", label: "Prompt v3", values: [78, 70, 76, 80, 82, 79] },
  { id: "v4", label: "Prompt v4", values: [81, 72, 79, 85, 84, 80] },
  { id: "v5", label: "Prompt v5", values: [83, 74, 81, 88, 87, 82] },
];
const evalBaseline: ChartSeries = { label: "v2 · live", values: [86, 84, 83, 86, 82, 83] };

/**
 * A soft stone stage, so a white card's shadow and tone read in the preview.
 * Transparent in dark mode, where the card sits on the page ground.
 */
function Stage({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <div className="w-full">
      <div
        className={cn(
          "mx-auto w-full rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** The Tray surface, for the charts that arrive without a card of their own. */
const TRAY =
  "rounded-[1.75rem] bg-card p-6 text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

export default function ChartDemo({
  type = "bar",
  color = "primary",
  showGrid = true,
  showArea = true,
}: {
  type?: ChartType;
  color?: ChartColor | string;
  showGrid?: boolean;
  showArea?: boolean;
}) {
  // The `key` remounts the chart when a control changes, so its entrance replays.
  const key = `${type}-${color}-${showGrid}-${showArea}`;

  if (type === "metrics-overview") {
    return (
      <Stage className="max-w-4xl">
        <ChartBlock
          key={key}
          type="metrics-overview"
          metrics={defaultOverviewMetrics}
          title="This year by month"
          caption="vs last month"
          color={color}
        />
      </Stage>
    );
  }

  if (type === "traffic-sources") {
    return (
      <Stage className="max-w-xl">
        <ChartBlock
          key={key}
          type="traffic-sources"
          data={trafficSourcesData}
          signUps={412}
          title="Traffic sources"
          caption="Today"
          color={color}
        />
      </Stage>
    );
  }

  if (type === "visitors-by-country") {
    return (
      <Stage className="max-w-xl">
        <ChartBlock
          key={key}
          type="visitors-by-country"
          data={countryVisitorsData}
          title="Visitors by country"
          caption="Today"
          color={color}
        />
      </Stage>
    );
  }

  if (type === "multi-area") {
    return (
      <Stage className="max-w-2xl">
        <ChartBlock
          key={key}
          type="multi-area"
          labels={days}
          series={channels}
          title="Orders by channel"
          caption="Last 90 days"
          showGrid={showGrid}
          color={color}
          height={250}
        />
      </Stage>
    );
  }

  if (type === "radar") {
    return (
      <Stage className="max-w-lg">
        <ChartBlock
          key={key}
          type="radar"
          labels={evalAxes}
          series={evalVersions}
          baseline={evalBaseline}
          title="Stacks Assist evals"
          caption="Sample run · each prompt against the live one"
          color={color}
        />
      </Stage>
    );
  }

  if (type === "donut-legend") {
    return (
      <Stage className="max-w-3xl">
        <div className={TRAY}>
          <ChartBlock
            key={key}
            type="donut-legend"
            data={spending}
            title="Spending"
            caption="October"
            valuePrefix="£"
            centerLabel="spent"
            showTotal
            color={color}
          />
        </div>
      </Stage>
    );
  }

  if (type === "stacked-bar") {
    return (
      <Stage className="max-w-xl">
        <div className={TRAY}>
          <h3 className="text-base font-semibold tracking-tight">Where the week goes</h3>
          <ChartBlock
            key={key}
            type="stacked-bar"
            data={weekActivities}
            valueSuffix="%"
            color={color}
            className="mt-5"
          />
        </div>
      </Stage>
    );
  }

  const isRound = type === "pie" || type === "donut";
  return (
    <Stage className={isRound ? "max-w-xl" : "max-w-4xl"}>
      <div className={TRAY}>
        <div className="mb-6">
          <h3 className="text-base font-semibold tracking-tight">Annual revenue overview</h3>
          <p className="mt-0.5 text-sm text-muted-foreground">Fiscal year 2023 performance metrics.</p>
        </div>
        <ChartBlock
          key={key}
          data={isRound ? sampleData.slice(0, 5) : sampleData}
          type={type}
          color={color}
          showGrid={showGrid}
          showArea={showArea}
          valuePrefix="$"
          height={300}
        />
      </div>
    </Stage>
  );
}
