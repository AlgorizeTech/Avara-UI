"use client";

// SCRATCH: test bed for ui/dashboard-kit.tsx (DASHBOARDS-PLAN.md, Conv 0).
// Not a published item and not on a docs page. Sample data is inline on purpose.
import { useState } from "react";
import {
  BellIcon,
  PackageIcon,
  SearchIcon,
  TruckIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";
import {
  AreaLineChart,
  BarcodeBars,
  CreditCard,
  DashCard,
  FlagBadge,
  HatchedBarChart,
  Heatmap,
  IconChip,
  MiniChart,
  Money,
  Percent,
  RoundIconButton,
  RouteCard,
  SemiGauge,
  StatTile,
  StepTimeline,
  StripedProgress,
  TickGauge,
  formatDate,
  type HatchedBarDatum,
} from "@/components/custom/ui/dashboard-kit";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const EARNINGS = [18, 22, 15, 30, 26, 34, 24, 29, 20, 36, 31, 27];
const BARS: HatchedBarDatum[] = MONTHS.map((label, i) => ({ label, value: EARNINGS[i]! * 1000 }));
const STACKED: HatchedBarDatum[] = MONTHS.map((label, i) => ({
  label,
  base: EARNINGS[i]! * 450,
  value: EARNINGS[i]! * 550,
}));
const HEAT = [
  [2, 5, 9, 4, 1, 0, 3, 7, 6],
  [1, 3, 8, 10, 6, 2, 0, 4, 5],
  [0, 2, 4, 7, 9, 8, 5, 1, 2],
  [3, 0, 1, 5, 6, 7, 9, 3, 0],
  [4, 6, 2, 1, 3, 4, 5, 8, 10],
];
const SHARES = [
  { label: "Organic", value: 52 },
  { label: "Referral", value: 28 },
  { label: "Direct", value: 20 },
];
const STEPS = [
  { id: "a", label: "Order placed", time: "09:10" },
  { id: "b", label: "Picked up", time: "11:45" },
  { id: "c", label: "In transit", time: "14:20" },
  { id: "d", label: "Delivered", time: "18:00" },
];
const money = (value: number) => `$${(value / 1000).toFixed(0)}k`;

export default function DashboardKitScratchDemo() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="w-full bg-background p-4 sm:p-6">
      <div className="mx-auto grid max-w-5xl gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <RoundIconButton label="Search"><SearchIcon /></RoundIconButton>
          <RoundIconButton label="Notifications" dot><BellIcon /></RoundIconButton>
          <RoundIconButton label="Wallet" tone="foreground"><WalletIcon /></RoundIconButton>
          <RoundIconButton label="Add" tone="primary" size="sm"><PackageIcon /></RoundIconButton>
          <IconChip tone="foreground"><TruckIcon /></IconChip>
          <FlagBadge code="us" />
          <FlagBadge code="de" size="lg" />
          <span className="text-sm">
            <Money value={12450.5} currency="USD" locale="en-US" className="text-2xl font-semibold" /> ·{" "}
            <Percent value={12.4} tone="auto" /> · {formatDate("2025-03-09", "en-US")}
          </span>
          <button type="button" className="rounded-full bg-muted px-3 py-1 text-xs" onClick={() => setLoading((v) => !v)}>
            toggle loading
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatTile label="Total Expenses" value={<Money value={8420.75} />} icon={<WalletIcon />} delta={4.2} deltaLabel="from last month" href="#" linkLabel="Details" loading={loading} />
          <StatTile label="Total Savings" value={<Money value={21300} />} icon={<WalletIcon />} delta={-1.8} deltaLabel="vs last week" tone="primary" />
          <StatTile label="Orders" value="1,284" icon={<PackageIcon />} iconTone="foreground" delta={0}>
            <MiniChart type="bars" values={[4, 7, 5, 9, 6, 8, 10]} className="mt-3" ariaLabel="Orders last 7 days" />
          </StatTile>
          <StatTile label="Speed" value="64 km/h" icon={<TruckIcon />}>
            <MiniChart type="dots" values={[3, 5, 4, 7, 6, 9, 8]} className="mt-3" ariaLabel="Speed trend" />
          </StatTile>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <DashCard title="Overview" subtitle="Earnings per month" bodyMinHeight={240} loading={loading}>
            <HatchedBarChart
              data={BARS}
              height={240}
              defaultActiveIndex={9}
              average={26000}
              formatAxis={money}
              formatValue={(v) => `$${v.toLocaleString("en-US")}`}
              tooltipRows={(d) => [{ label: "Earnings", value: `$${d.value.toLocaleString("en-US")}` }]}
              ariaLabel="Earnings per month"
            />
          </DashCard>
          <DashCard title="Total income" subtitle="Profit and loss" bodyMinHeight={240}>
            <HatchedBarChart
              data={STACKED}
              height={240}
              shape="pill"
              tone="muted"
              defaultActiveIndex={4}
              formatAxis={money}
              renderTag={(d) => `+${((d.value / (d.base ?? 1)) * 10).toFixed(1)} %`}
              ariaLabel="Income"
            />
          </DashCard>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <DashCard title="Sale performance">
            <SemiGauge value={76} secondary={14} ariaLabel="Sales target">
              <span className="text-3xl font-semibold">76%</span>
              <span className="text-xs text-muted-foreground">Since yesterday</span>
            </SemiGauge>
          </DashCard>
          <DashCard title="Success rate">
            <SemiGauge value={72.5} mode="segmented" thickness={16} ariaLabel="Success rate">
              <span className="text-3xl font-semibold">72.5%</span>
              <span className="text-xs text-muted-foreground">Sales growth</span>
            </SemiGauge>
          </DashCard>
          <DashCard title="Speed statistic">
            <TickGauge value={64} max={120} markers={[48]} ariaLabel="Speed">
              <span className="text-3xl font-semibold">64</span>
              <span className="text-xs text-muted-foreground">km/h</span>
            </TickGauge>
          </DashCard>
          <DashCard title="Active user">
            <Heatmap values={HEAT} ariaLabel="Active users" />
          </DashCard>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <DashCard title="Payment goal" subtitle="Balance">
            <AreaLineChart values={EARNINGS} labels={MONTHS} height={150} formatValue={money} ariaLabel="Balance trend" />
          </DashCard>
          <DashCard title="Sales overview">
            <BarcodeBars items={SHARES} ariaLabel="Sales by channel" />
            <div className="mt-4">
              <StripedProgress value={62} ariaLabel="Spending limit" />
            </div>
          </DashCard>
          <DashCard title="Order info">
            <StepTimeline steps={STEPS} activeIndex={2} />
          </DashCard>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <CreditCard
            tone="foreground"
            title="Business card"
            number="•••• •••• •••• 4821"
            expiry="08/28"
            cvv="•••"
            chip={<span className="rounded-full bg-background/15 px-2 py-0.5 text-[11px]">Active</span>}
          />
          <CreditCard tone="primary" title="Payment goal" amount={<Money value={4820} mutedDecimals={false} />} number="•••• 9034" expiry="11/27" />
          <RouteCard
            origin={{ code: "DAC", name: "Dhaka", time: "08:30" }}
            destination={{ code: "CGP", name: "Chattogram", time: "16:10" }}
            progress={0.6}
            icon={<TruckIcon />}
            ariaLabel="Delivery progress"
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <DashCard title="Empty" empty bodyMinHeight={80} />
          <DashCard title="Error" error="Could not load revenue." bodyMinHeight={80} />
          <DashCard title="Loading" loading bodyMinHeight={80} />
        </div>
      </div>
    </div>
  );
}
