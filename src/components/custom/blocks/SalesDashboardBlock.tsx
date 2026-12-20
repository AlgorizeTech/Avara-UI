"use client";

import { type ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";
import { ArrowUpRightIcon, CheckIcon } from "@/components/custom/ui/animated-icons";
import {
  DashCard,
  Heatmap,
  HatchedBarChart,
  RoundIconButton,
  SemiGauge,
  formatCurrency,
  formatNumber,
  formatPercent,
  useControllableState,
  type HatchedBarDatum,
} from "@/components/custom/ui/dashboard-kit";
import { TD, TH, TableCheckbox } from "@/components/custom/ui/table-parts";
import { TopActionMenu } from "@/components/custom/ui/dashboard-menus";
import { Popover, PopoverContent, PopoverItem, PopoverList, PopoverTrigger } from "./PopoverBlock";
import { SelectBlock } from "./SelectBlock";

// ==========================================
// DATA TYPES
// ==========================================
export interface SalesTopAction {
  id: string;
  label: string;
  icon: ReactNode;
  /** An unread dot. */
  dot?: boolean;
}

export interface SalesKpi {
  id: string;
  label: string;
  value: number;
  /** `false` shows a plain number; the default is money in `currency`. */
  currency?: boolean;
  /** Fraction digits of the figure, muted after the point. Default 2. */
  decimals?: number;
  /** Line under the divider, usually the date range. */
  caption: string;
}

export interface SalesPeriod {
  value: string;
  label: string;
}

export interface SalesActivity {
  title: string;
  /** The headline figure, money in `currency`. */
  total: number;
  periods: SalesPeriod[];
  /** Hatched bars; `value` is the bar height. */
  series: HatchedBarDatum[];
  /** Dashed line value. */
  average?: number;
  /** Month highlighted at first. */
  activeIndex?: number;
  legend: { label: string; tone: "primary" | "muted" }[];
}

export interface SalesPerformance {
  title: string;
  /** Share of the goal in percent, 0 to 100. */
  value: number;
  /** Extra share drawn as the light segment after the value. */
  secondary?: number;
  caption: string;
  legend: { label: string; tone: "primary" | "tint" }[];
}

export interface SalesActiveUsers {
  title: string;
  /** Rows by columns of counts; cells tint by value. */
  values: number[][];
}

export type SalesOrderStatus = "success" | "pending" | "failed";

export interface SalesOrder {
  id: string;
  reference: string;
  product: string;
  sales: number;
  amount: number;
  status: SalesOrderStatus;
  statusLabel: string;
}

export interface SalesTransactions {
  title: string;
  columns: { reference: string; product: string; sales: string; amount: string; status: string };
  rows: SalesOrder[];
  filters: { value: SalesOrderStatus; label: string }[];
}

export interface SalesDashboardData {
  title: string;
  subtitle: string;
  topActions: SalesTopAction[];
  kpis: SalesKpi[];
  activity: SalesActivity;
  performance: SalesPerformance;
  users: SalesActiveUsers;
  transactions: SalesTransactions;
}

export interface SalesLabels {
  export: string;
  /** Placeholder of the date range, for example `Date range`. */
  dateRange: string;
  /** The line under each KPI once a range is picked. `{from}` and `{to}` are replaced with the dates. */
  rangeCaption: string;
  filter: string;
  period: string;
  selectAll: string;
  selectRow: string;
  openDetails: string;
  emptyTransactions: string;
  activityLabel: string;
  gaugeLabel: string;
  usersLabel: string;
  /** Text before a bar's value in the tag, for example "Avg.". */
  averagePrefix: string;
}

export type SalesRegion = "kpis" | "activity" | "performance" | "users" | "transactions";

export interface SalesDashboardProps {
  data: SalesDashboardData;
  labels: SalesLabels;
  /** BCP 47 tag used for every number. */
  locale?: string;
  currency?: string;
  /** Shows skeletons in the card bodies. */
  loading?: boolean;
  /** A failed region: replaces its body with an alert. */
  errors?: Partial<Record<SalesRegion, string>>;
  /** Shown before the title, usually the drawer trigger of a sidebar. */
  leading?: ReactNode;
  /** Icon in the Export button. */
  exportIcon?: ReactNode;
  /** Icon of the filter button. */
  filterIcon?: ReactNode;

  period?: string;
  defaultPeriod?: string;
  onPeriodChange?: (value: string) => void;
  statusFilter?: SalesOrderStatus[];
  defaultStatusFilter?: SalesOrderStatus[];
  onFilterChange?: (statuses: SalesOrderStatus[]) => void;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;

  /** ISO dates, `2024-12-01`. The KPI captions follow the range the user picks. */
  defaultRange?: { from: string; to: string };
  onRangeChange?: (range: { from: Date; to: Date }) => void;
  onExport?: () => void;
  onTopAction?: (id: string) => void;
  /** The round arrow of a KPI card. */
  onKpiOpen?: (id: string) => void;
  onBarSelect?: (index: number | null) => void;

  className?: string;
}

// ==========================================
// STYLE TOKENS
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Roomy below 672 px of dashboard width; the reference density from there up. */
const CARD =
  "rounded-[14px] @2xl/dash:rounded-xl @2xl/dash:[&>div]:py-[13px] @2xl/dash:[&>div>header]:mb-0 @2xl/dash:[&>div>header]:px-[14px] @2xl/dash:[&>div>div]:px-[14px] @2xl/dash:[&_h2]:text-[13.5px] @2xl/dash:[&_h2]:font-medium @2xl/dash:[&_h2]:tracking-tight";

const STATUS_CHIP: Record<SalesOrderStatus, string> = {
  success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  pending: "bg-foreground/[0.07] text-foreground",
  failed: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
};

const LEGEND_SWATCH = { primary: "bg-primary", muted: "bg-foreground/25", tint: "bg-primary/25" } as const;

/** A figure with the fraction muted: `$3,541` then `.09` in the secondary colour. */
function Figure({
  value,
  locale,
  currency,
  money = true,
  decimals = 2,
  className,
}: {
  value: number;
  locale?: string;
  currency: string;
  money?: boolean;
  decimals?: number;
  className?: string;
}) {
  const parts = new Intl.NumberFormat(locale, {
    ...(money ? { style: "currency", currency } : {}),
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).formatToParts(value);
  return (
    <span className={cn("font-semibold tabular-nums tracking-tight text-foreground", className)}>
      {parts.map((part, i) =>
        part.type === "decimal" || part.type === "fraction" ? (
          <span key={i} className="font-medium text-muted-foreground">
            {part.value}
          </span>
        ) : (
          part.value
        ),
      )}
    </span>
  );
}

// ==========================================
// DASHBOARD
// ==========================================
/**
 * A sales analytics page: header with export, notifications and a filter menu,
 * three KPI cards with muted decimals, a hatched bar chart with an average line,
 * a semi gauge, an activity heatmap and a selectable transactions table. Every
 * figure arrives in `data`; it sizes to its own width, so it sits beside any sidebar.
 */
export function SalesDashboard({
  data,
  labels,
  locale,
  currency = "USD",
  loading = false,
  errors,
  leading,
  exportIcon,
  filterIcon,
  period: periodProp,
  defaultPeriod,
  onPeriodChange,
  statusFilter: filterProp,
  defaultStatusFilter,
  onFilterChange,
  selectedIds: selectedProp,
  defaultSelectedIds,
  onSelectionChange,
  defaultRange,
  onRangeChange,
  onExport,
  onTopAction,
  onKpiOpen,
  onBarSelect,
  className,
}: SalesDashboardProps) {
  const { activity, performance, users, transactions } = data;
  const [range, setRange] = useState<DateRange>(() => {
    const day = (iso?: string) => (iso ? new Date(`${iso}T00:00:00`) : null);
    return { from: day(defaultRange?.from), to: day(defaultRange?.to) };
  });
  const rangeCaption = (fallback: string) => {
    if (!range.from || !range.to) return fallback;
    const fmt = new Intl.DateTimeFormat(locale, { month: "short", day: "2-digit", year: "numeric" });
    return labels.rangeCaption.replace("{from}", fmt.format(range.from)).replace("{to}", fmt.format(range.to));
  };
  const [period, setPeriod] = useControllableState(periodProp, defaultPeriod ?? activity.periods[0]?.value ?? "", onPeriodChange);
  const [statuses, setStatuses] = useControllableState<SalesOrderStatus[]>(filterProp, defaultStatusFilter ?? [], onFilterChange);
  const [selected, setSelected] = useControllableState<string[]>(selectedProp, defaultSelectedIds ?? [], onSelectionChange);

  const rows = statuses.length ? transactions.rows.filter((row) => statuses.includes(row.status)) : transactions.rows;
  const ids = rows.map((row) => row.id);
  const allSelected = ids.length > 0 && ids.every((id) => selected.includes(id));
  const someSelected = ids.some((id) => selected.includes(id));
  const toggleAll = () => setSelected(allSelected ? selected.filter((id) => !ids.includes(id)) : Array.from(new Set([...selected, ...ids])));
  const toggleRow = (id: string) => setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);

  const averageText = activity.average !== undefined ? `${labels.averagePrefix} ${formatNumber(activity.average, { locale, compact: true })}` : undefined;

  return (
    <div className={cn("@container/dash w-full min-w-0 flex-1 bg-card", className)}>
      <div className="bg-[#F7F7F6] p-3 dark:bg-background/50 @2xl/dash:ml-[2px] @2xl/dash:mb-[9px] @2xl/dash:mr-[9px] @2xl/dash:mt-[9px] @2xl/dash:rounded-xl @2xl/dash:px-[15px] @2xl/dash:pb-[16px] @2xl/dash:pt-[14px]">
        {/* header */}
        <header className="mb-3 flex items-center gap-3 @2xl/dash:mb-[16px] @2xl/dash:gap-2">
          {leading}
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-xl font-semibold leading-7 tracking-tight text-foreground @2xl/dash:text-[19px] @2xl/dash:leading-6">
              {data.title}
            </h1>
            <p className="truncate text-xs text-muted-foreground @2xl/dash:text-[9.5px] @2xl/dash:leading-[14px]">{data.subtitle}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2 @2xl/dash:gap-[10px]">
            <div className="hidden h-10 w-[12.5rem] shrink-0 @lg/dash:block @2xl/dash:h-8 @2xl/dash:w-[150px]">
              <DateRangePicker
                months={1}
                locale={locale}
                placeholder={labels.dateRange}
                value={range}
                onChange={setRange}
                onComplete={onRangeChange}
                className="[&_.h-14]:h-10 @2xl/dash:[&_.h-14]:h-8 [&_.ui-dp[data-state=closed]]:w-full! [&_.ui-dp]:p-0 [&_.ui-dp>button]:h-10 @2xl/dash:[&_.ui-dp>button]:h-8 [&_.ui-dp>button]:gap-1.5 [&_.ui-dp>button]:bg-card [&_.ui-dp>button]:p-[3px] [&_.ui-dp>button]:pr-2.5 [&_.ui-dp>button]:text-xs @2xl/dash:[&_.ui-dp>button]:text-[9px] [&_.ui-dp>button>span:first-child]:size-8 @2xl/dash:[&_.ui-dp>button>span:first-child]:size-[26px] [&_.ui-dp>button>span:first-child]:shadow-none [&_.ui-dp>button_svg]:size-3.5"
              />
            </div>
            <button
              type="button"
              onClick={onExport}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98] @2xl/dash:h-8 @2xl/dash:w-[80px] @2xl/dash:justify-center @2xl/dash:px-0 @2xl/dash:text-[9.5px] [&_svg]:size-4 @2xl/dash:[&_svg]:size-3.5",
                SETTLE,
                FOCUS,
              )}
            >
              {exportIcon}
              <span className="hidden @md/dash:inline">{labels.export}</span>
            </button>
            {data.topActions.map((action) => (
              <TopActionMenu key={action.id} id={action.id} label={action.label}>
                <RoundIconButton
                  label={action.label}
                  tone="card"
                  dot={action.dot}
                  className="@2xl/dash:size-8 @2xl/dash:[&_svg:not([class*='size-'])]:size-3.5"
                  onClick={() => onTopAction?.(action.id)}
                >
                  {action.icon}
                </RoundIconButton>
              </TopActionMenu>
            ))}
            <Popover>
              <PopoverTrigger>
                <RoundIconButton label={labels.filter} tone="card" className="@2xl/dash:size-8 @2xl/dash:[&_svg:not([class*='size-'])]:size-3.5">
                  {statuses.length ? (
                    <span className="grid size-4 place-items-center rounded-full bg-primary text-[9px] text-primary-foreground">{statuses.length}</span>
                  ) : (
                    filterIcon
                  )}
                </RoundIconButton>
              </PopoverTrigger>
              <PopoverContent align="end" portal className="w-52">
                <PopoverList>
                  {transactions.filters.map((filter) => {
                    const on = statuses.includes(filter.value);
                    return (
                      <PopoverItem
                        key={filter.value}
                        compact
                        closeOnSelect={false}
                        label={filter.label}
                        trailing={on ? <CheckIcon className="size-3.5 text-primary" /> : null}
                        onClick={() => setStatuses(on ? statuses.filter((s) => s !== filter.value) : [...statuses, filter.value])}
                      />
                    );
                  })}
                </PopoverList>
              </PopoverContent>
            </Popover>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-3 @xl/dash:grid-cols-3 @2xl/dash:gap-x-[13px] @2xl/dash:gap-y-[14px]">
          {/* KPIs */}
          {data.kpis.map((kpi) => (
            <DashCard
              key={kpi.id}
              as="h2"
              className={cn(CARD, "@2xl/dash:[&>div]:pb-0")}
              title={kpi.label}
              loading={loading}
              error={errors?.kpis}
              bodyMinHeight={71}
              action={
                <RoundIconButton
                  label={`${labels.openDetails}: ${kpi.label}`}
                  tone="well"
                  className="@2xl/dash:size-[34px] @2xl/dash:[&_svg:not([class*='size-'])]:size-3.5"
                  onClick={() => onKpiOpen?.(kpi.id)}
                >
                  <ArrowUpRightIcon />
                </RoundIconButton>
              }
            >
              <Figure
                value={kpi.value}
                locale={locale}
                currency={currency}
                money={kpi.currency !== false}
                decimals={kpi.decimals}
                className="-mt-1 block text-[30px] leading-9 @2xl/dash:-mt-[10px] @2xl/dash:text-[28px] @2xl/dash:leading-[34px]"
              />
              <div aria-hidden className="mb-2 mt-3 h-px bg-muted @2xl/dash:mt-[9px]" />
              <p className="text-xs text-muted-foreground @2xl/dash:text-[9px] @2xl/dash:leading-[13px]">{rangeCaption(kpi.caption)}</p>
            </DashCard>
          ))}

          {/* transaction activity */}
          <DashCard
            as="h2"
            className={cn(CARD, "@xl/dash:col-span-2")}
            title={activity.title}
            loading={loading}
            error={errors?.activity}
            empty={activity.series.length === 0}
            bodyMinHeight={150}
            action={
              <SelectBlock menuAlign="end"
                variant="well"
                size="xs"
                aria-label={labels.period}
                options={activity.periods}
                value={period}
                onChange={setPeriod}
              />
            }
          >
            <div className="flex flex-wrap items-end justify-between gap-x-3 gap-y-1">
              <Figure
                value={activity.total}
                locale={locale}
                currency={currency}
                className="text-[30px] leading-9 @2xl/dash:text-[28px] @2xl/dash:leading-[34px]"
              />
              <ul className="flex items-center gap-3 pb-1.5 text-[10px] text-muted-foreground @2xl/dash:text-[7.5px]">
                {activity.legend.map((item) => (
                  <li key={item.label} className="flex items-center gap-1">
                    <span aria-hidden className={cn("size-[5px] rounded-full", LEGEND_SWATCH[item.tone])} />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
            <HatchedBarChart
              data={activity.series}
              height={132}
              ticks={3}
              tone="muted"
              shape="rounded"
              average={activity.average}
              averageLabel={averageText}
              defaultActiveIndex={activity.activeIndex ?? null}
              onActiveChange={onBarSelect}
              ariaLabel={labels.activityLabel}
              formatAxis={(value) => formatNumber(value, { locale, compact: true }).toLowerCase()}
              formatValue={(value) => formatCurrency(value, { locale, currency, decimals: 2 })}
              renderTag={() => null}
              className="mt-2"
            />
          </DashCard>

          {/* sale performance */}
          <DashCard
            as="h2"
            className={CARD}
            title={performance.title}
            loading={loading}
            error={errors?.performance}
            bodyMinHeight={150}
          >
            <SemiGauge
              value={performance.value}
              secondary={performance.secondary}
              thickness={30}
              ariaLabel={labels.gaugeLabel}
              className="mx-auto mt-3 w-full max-w-[185px]"
            >
              <p className="text-[30px] font-normal leading-8 tabular-nums text-foreground @2xl/dash:text-[27px]">
                {formatPercent(performance.value, { locale, decimals: 0 })}
              </p>
              <p className="mt-1 text-[9px] text-muted-foreground">{performance.caption}</p>
            </SemiGauge>
            <ul className="mt-3 flex flex-col gap-1.5 text-[10px] text-foreground @2xl/dash:text-[8.5px]">
              {performance.legend.map((item) => (
                <li key={item.label} className="flex items-center gap-2">
                  <span aria-hidden className={cn("h-[4px] w-[14px] rounded-full", LEGEND_SWATCH[item.tone])} />
                  {item.label}
                </li>
              ))}
            </ul>
          </DashCard>

          {/* active users */}
          <DashCard
            as="h2"
            className={CARD}
            title={users.title}
            loading={loading}
            error={errors?.users}
            empty={users.values.length === 0}
            bodyMinHeight={120}
          >
            <Heatmap values={users.values} levels={5} ariaLabel={labels.usersLabel} className="mt-2 [&>div>span]:rounded-[4px]" />
          </DashCard>

          {/* recent transactions */}
          <DashCard
            as="h2"
            className={cn(CARD, "min-w-0 @xl/dash:col-span-2")}
            title={transactions.title}
            loading={loading}
            error={errors?.transactions}
            empty={rows.length === 0}
            emptyLabel={labels.emptyTransactions}
            padded={false}
            bodyMinHeight={120}
          >
            <div className="px-3 pb-1 @2xl/dash:px-[10px]">
              <div className="[overflow-x:auto] [overflow-y:hidden] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <table className="w-full min-w-[22rem] table-fixed border-separate border-spacing-x-0 border-spacing-y-[4px] text-left">
                  <thead>
                    <tr>
                      <th scope="col" className={cn(TH, "w-[8%] bg-transparent pl-2 dark:bg-transparent @2xl/dash:[&_button]:size-[11px] @2xl/dash:[&_button]:rounded-[3px] @2xl/dash:[&_svg]:size-2.5")}>
                        <TableCheckbox
                          label={labels.selectAll}
                          state={allSelected ? true : someSelected ? "mixed" : false}
                          onChange={toggleAll}
                        />
                      </th>
                      {(
                        [
                          ["reference", transactions.columns.reference, "w-[22%]"],
                          ["product", transactions.columns.product, "w-[26%]"],
                          ["sales", transactions.columns.sales, "w-[11%]"],
                          ["amount", transactions.columns.amount, "w-[15%]"],
                          ["status", transactions.columns.status, "w-[18%]"],
                        ] as const
                      ).map(([key, text, width]) => (
                        <th
                          key={key}
                          scope="col"
                          className={cn(TH, "bg-transparent px-2 py-1.5 text-[11px] font-normal text-foreground dark:bg-transparent @2xl/dash:text-[8.5px]", width)}
                        >
                          {text}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const on = selected.includes(row.id);
                      const cell = cn(TD, "bg-[#F7F7F6] px-2 py-2 text-xs text-foreground dark:bg-background/50 @2xl/dash:py-[6px] @2xl/dash:text-[8.5px]", on && "bg-muted");
                      return (
                        <tr key={row.id} data-selected={on || undefined}>
                          <td className={cn(cell, "rounded-l-lg pl-2 @2xl/dash:[&_button]:size-[11px] @2xl/dash:[&_button]:rounded-[3px] @2xl/dash:[&_svg]:size-2.5")}>
                            <TableCheckbox label={`${labels.selectRow}: ${row.product}`} state={on} onChange={() => toggleRow(row.id)} />
                          </td>
                          <td className={cn(cell, "truncate tabular-nums text-foreground")}>{row.reference}</td>
                          <td className={cn(cell, "truncate")}>{row.product}</td>
                          <td className={cn(cell, "tabular-nums")}>{formatNumber(row.sales, { locale })}</td>
                          <td className={cn(cell, "tabular-nums")}>{formatCurrency(row.amount, { locale, currency, decimals: 2 })}</td>
                          <td className={cn(cell, "rounded-r-lg")}>
                            <span
                              className={cn(
                                "inline-flex items-center whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-medium @2xl/dash:px-[7px] @2xl/dash:py-px @2xl/dash:text-[8px]",
                                STATUS_CHIP[row.status],
                              )}
                            >
                              {row.statusLabel}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </DashCard>
        </div>
      </div>
    </div>
  );
}
