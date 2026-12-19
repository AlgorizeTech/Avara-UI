"use client";

import { DEFAULT_ACCOUNT_ITEMS, DashboardAccountMenu, DashboardNotifications } from "@/components/custom/ui/dashboard-menus";
import { type ReactNode, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  ArrowUpRightIcon,
  BellIcon,
  ChevronDownIcon,
  DownloadIcon,
  EllipsisIcon,
  FunnelIcon,
  MenuIcon,
  SearchIcon,
} from "@/components/custom/ui/animated-icons";
import { DeltaBadge, SURFACE, colorMap } from "@/components/custom/ui/chart-kit";
import { PillTrack } from "@/components/custom/ui/pill-track";
import {
  BarcodeBars,
  DashCard,
  HatchedBarChart,
  IconChip,
  RoundIconButton,
  SemiGauge,
  formatCurrency,
  formatDate,
  formatNumber,
  formatPercent,
  useControllableState,
  type HatchedBarDatum,
} from "@/components/custom/ui/dashboard-kit";
import { TD, TH, TableBadge, TableCheckbox, TableMenu, type TableBadgeTone } from "@/components/custom/ui/table-parts";
import { Skeleton } from "./SkeletonBlock";
import { Popover, PopoverContent, PopoverItem, PopoverList, PopoverTrigger } from "./PopoverBlock";
import { SelectBlock } from "./SelectBlock";

// ==========================================
// DATA TYPES
// ==========================================
export interface CommerceNavItem {
  id: string;
  label: string;
}

export interface CommerceUser {
  name: string;
  role: string;
  /** Photo URL. Without one the initials show. */
  image?: string;
}

export interface CommerceMetric {
  id: string;
  label: string;
  value: number;
  /** `money` uses `currency`; `compact` shortens it (`$31.4k`). */
  kind: "number" | "money";
  compact?: boolean;
  icon: ReactNode;
  /** Signed percent against the last period. Negative shows the down tone. */
  delta: number;
  deltaCaption: string;
}

export interface CommerceProfitPoint extends HatchedBarDatum {
  /** The grey series, shown in the hover tooltip. `value` is the revenue bar. */
  sales: number;
}

export interface CommerceProfit {
  title: string;
  total: number;
  delta: number;
  legend: { sales: string; revenue: string };
  series: CommerceProfitPoint[];
  /** Bar highlighted at first. */
  activeIndex?: number;
}

export interface CommerceSuccess {
  title: string;
  /** 0 to 100. */
  value: number;
  caption: string;
  stats: CommerceMetric[];
}

export type CommerceOrderStatus = "completed" | "pending" | "cancelled";

export interface CommerceOrder {
  id: string;
  number: string;
  product: { name: string; imageSrc?: string; extra?: string };
  customer: string;
  /** ISO date, `2026-01-21`. */
  date: string;
  payment: string;
  amount: number;
  category: string;
  status: CommerceOrderStatus;
  statusLabel: string;
}

export interface CommerceOrders {
  title: string;
  subtitle: string;
  columns: { number: string; product: string; customer: string; date: string; payment: string; amount: string; status: string; action: string };
  categories: { value: string; label: string }[];
  statuses: { value: CommerceOrderStatus; label: string }[];
  rows: CommerceOrder[];
}

export interface CommerceSegment {
  id: string;
  label: string;
  /** Share in percent. */
  value: number;
  /** A CSS colour or a `colorMap` key. Defaults to the categorical set. */
  color?: string;
}

export interface CommerceProduct {
  id: string;
  name: string;
  imageSrc?: string;
  percent: number;
  earnings: number;
}

export interface CommerceSales {
  title: string;
  segments: CommerceSegment[];
  columns: { product: string; percent: string; earnings: string };
  products: CommerceProduct[];
}

export interface CommerceDashboardData {
  brand: { name: string; logo: ReactNode };
  nav: CommerceNavItem[];
  user: CommerceUser;
  /** The line before the emoji, for example `Welcome, Alex`. */
  greeting: string;
  /** Sits after the greeting. */
  greetingEmoji?: ReactNode;
  subtitle: string;
  stats: CommerceMetric[];
  profit: CommerceProfit;
  success: CommerceSuccess;
  orders: CommerceOrders;
  sales: CommerceSales;
}

export interface CommerceLabels {
  navigation: string;
  openMenu: string;
  notifications: string;
  profile: string;
  exportReport: string;
  details: string;
  search: string;
  filter: string;
  allCategories: string;
  allStatuses: string;
  filterCategory: string;
  selectAll: string;
  selectRow: string;
  emptyOrders: string;
  profitChart: string;
  gauge: string;
  /** Items of the "..." menu on every card and of the row menu. */
  cardMenu: { id: string; label: string }[];
  rowMenu: { id: string; label: string }[];
  openMenuFor: string;
}

export type CommerceRegion = "stats" | "profit" | "success" | "orders" | "sales";

export interface CommerceFilters {
  category: string;
  status: string;
}

export interface CommerceDashboardProps {
  data: CommerceDashboardData;
  labels: CommerceLabels;
  /** BCP 47 tag used for every number and date. */
  locale?: string;
  currency?: string;
  /** Shows skeletons in the card bodies. */
  loading?: boolean;
  /** A failed region: replaces its body with an alert. */
  errors?: Partial<Record<CommerceRegion, string>>;
  /** Shows the unread dot on the bell. */
  unreadNotifications?: boolean;
  /** `<img>` by default; pass your framework's image component. */
  imageComponent?: (props: { src: string; alt: string; className?: string }) => ReactNode;
  linkComponent?: React.ElementType;
  /** Where each KPI's Details link goes. */
  detailsHref?: (id: string) => string;
  activeNav?: string;
  defaultActiveNav?: string;
  onNavigate?: (id: string) => void;
  onExport?: () => void;
  onTopAction?: (id: "notifications" | "profile") => void;
  /** The account menu's chosen entry: `profile`, `billing`, `settings` or `logout`. */
  onUserMenu?: (id: string) => void;
  onCardAction?: (region: CommerceRegion, id: string) => void;
  onBarSelect?: (index: number | null) => void;
  /** Filters, controlled or uncontrolled. `all` means no filter. */
  filters?: CommerceFilters;
  defaultFilters?: CommerceFilters;
  onFilterChange?: (filters: CommerceFilters) => void;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
  onRowAction?: (action: string, id: string) => void;
  /** Rendered first in the top bar, e.g. the sidebar's drawer trigger. */
  leading?: ReactNode;
  className?: string;
}

// ==========================================
// STYLE TOKENS
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const TILE = cn(SURFACE, "rounded-[14px]");
const CARD = "rounded-[14px] @3xl/com:[&>div]:py-[14px] @3xl/com:[&>div>header]:px-[14px] @3xl/com:[&>div>div]:px-[14px] @3xl/com:[&_h2]:text-[14px] @3xl/com:[&_h2]:font-medium @3xl/com:[&_h2]:tracking-tight";

const STATUS_TONE: Record<CommerceOrderStatus, TableBadgeTone> = { completed: "success", pending: "warning", cancelled: "danger" };
const CATEGORICAL = [colorMap.indigo, colorMap.rose, colorMap.amber, colorMap.blue];

const defaultImage: NonNullable<CommerceDashboardProps["imageComponent"]> = ({ src, alt, className }) => (
  <img src={src} alt={alt} className={className} />
);

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

function Thumb({ name, src, size, image: Img }: { name: string; src?: string; size: string; image: NonNullable<CommerceDashboardProps["imageComponent"]> }) {
  return src ? (
    <Img src={src} alt="" className={cn("shrink-0 rounded-lg object-cover", size)} />
  ) : (
    <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-lg bg-primary/10 text-[9px] font-semibold text-primary", size)}>
      {initialsOf(name)}
    </span>
  );
}

/** The signed change with its caption: a small arrow, a tone, then the words. */
function Delta({ value, caption, locale }: { value: number; caption: string; locale?: string }) {
  const down = value < 0;
  return (
    <span className="inline-flex items-center gap-1 whitespace-nowrap text-[11px] @3xl/com:text-[8.5px]">
      <span className={cn("inline-flex items-center gap-0.5 font-medium", down ? "text-destructive" : "text-emerald-600 dark:text-emerald-400")}>
        <svg aria-hidden viewBox="0 0 8 8" className={cn("size-2", down && "rotate-180")} fill="currentColor">
          <path d="M4 1 7.5 7h-7Z" />
        </svg>
        {formatPercent(Math.abs(value), { locale, decimals: 1, signDisplay: "always" }).replace(/^[-−]/, "-")}
      </span>
      <span className="text-muted-foreground">{caption}</span>
    </span>
  );
}

function Mini({ change, locale }: { change: number; locale?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-1.5 py-px text-[9px] font-medium tabular-nums",
        change < 0 ? "bg-rose-500/10 text-rose-600 dark:text-rose-400" : "bg-primary/15 text-foreground",
      )}
    >
      {formatPercent(change, { locale, decimals: 1, signDisplay: "always" })}
    </span>
  );
}

// ==========================================
// DASHBOARD
// ==========================================
/**
 * A commerce home with no sidebar: a top bar whose navigation folds into a menu,
 * a greeting with an export button, four KPI tiles, a profit chart, a segmented
 * success gauge, a filterable orders table and a sales breakdown. Every figure
 * arrives in `data`; it sizes to its own width.
 */
export function CommerceDashboard({
  data,
  labels,
  locale,
  currency = "USD",
  loading = false,
  errors,
  unreadNotifications = false,
  imageComponent: Img = defaultImage,
  linkComponent: LinkComponent = "a",
  detailsHref = () => "#",
  activeNav: navProp,
  defaultActiveNav,
  onNavigate,
  onExport,
  onTopAction,
  onUserMenu,
  onCardAction,
  onBarSelect,
  filters: filtersProp,
  defaultFilters,
  onFilterChange,
  selectedIds: selectedProp,
  defaultSelectedIds,
  onSelectionChange,
  onRowAction,
  leading,
  className,
}: CommerceDashboardProps) {
  const { profit, success, orders, sales } = data;
  const [nav, setNav] = useControllableState(navProp, defaultActiveNav ?? data.nav[0]?.id ?? "", onNavigate);
  const [filters, setFilters] = useControllableState(filtersProp, defaultFilters ?? { category: "all", status: "all" }, onFilterChange);
  const [selected, setSelected] = useControllableState<string[]>(selectedProp, defaultSelectedIds ?? [], onSelectionChange);
  const [query, setQuery] = useState("");

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return orders.rows.filter(
      (row) =>
        (filters.category === "all" || row.category === filters.category) &&
        (filters.status === "all" || row.status === filters.status) &&
        (!needle ||
          row.number.toLowerCase().includes(needle) ||
          row.customer.toLowerCase().includes(needle) ||
          row.product.name.toLowerCase().includes(needle)),
    );
  }, [orders.rows, filters, query]);

  const ids = rows.map((row) => row.id);
  const allSelected = ids.length > 0 && ids.every((id) => selected.includes(id));
  const someSelected = ids.some((id) => selected.includes(id));
  const toggleAll = () => setSelected(allSelected ? selected.filter((id) => !ids.includes(id)) : Array.from(new Set([...selected, ...ids])));
  const toggleRow = (id: string) => setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);

  const metric = (m: CommerceMetric, options?: { compact?: boolean }) =>
    m.kind === "money"
      ? formatCurrency(m.value, { locale, currency, decimals: m.compact || options?.compact ? 1 : 0, compact: m.compact || options?.compact })
      : formatNumber(m.value, { locale });

  const toolbar = (
      <div className="flex flex-wrap items-center justify-end gap-1.5">
        <label className={cn("flex h-8 w-36 items-center gap-1.5 rounded-full px-3 text-[10px] focus-within:ring-2 focus-within:ring-ring/30", WELL)}>
          <SearchIcon className="size-3.5 shrink-0 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={labels.search}
            aria-label={labels.search}
            className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
          />
        </label>
        <SelectBlock menuAlign="end"
          variant="well"
          size="xs"
          className="w-[96px]"
          aria-label={labels.filterCategory}
          options={[{ value: "all", label: labels.allCategories }, ...orders.categories]}
          value={filters.category}
          onChange={(value) => setFilters({ ...filters, category: value })}
        />
        <TableMenu
          title={labels.filter}
          icon={<FunnelIcon />}
          className={cn("h-6 gap-1.5 rounded-full px-2.5 text-[10px] [&_svg]:size-3", WELL)}
          items={[
            { label: labels.allStatuses, checked: filters.status === "all", onSelect: () => setFilters({ ...filters, status: "all" }) },
            ...orders.statuses.map((status) => ({
              label: status.label,
              checked: filters.status === status.value,
              onSelect: () => setFilters({ ...filters, status: status.value }),
            })),
          ]}
        >
          {labels.filter}
        </TableMenu>
      </div>
  );

  const cardMenu = (region: CommerceRegion) => (
    <TableMenu
      aria-label={`${labels.openMenuFor} ${region}`}
      icon={<EllipsisIcon />}
      className="size-7 bg-transparent"
      items={labels.cardMenu.map((item) => ({ label: item.label, onSelect: () => onCardAction?.(region, item.id) }))}
    />
  );

  const segmentColor = (segment: CommerceSegment, index: number) =>
    segment.color ? (colorMap[segment.color] ?? segment.color) : CATEGORICAL[index % CATEGORICAL.length];

  const navButton = (item: CommerceNavItem) => (
    <button
      key={item.id}
      type="button"
      data-pill=""
      data-active={nav === item.id}
      aria-current={nav === item.id ? "page" : undefined}
      onClick={() => setNav(item.id)}
      className={cn(
        "relative z-10 h-8 cursor-pointer rounded-full px-3.5 text-[11px] font-medium transition-colors duration-500 @3xl/com:h-[30px] @3xl/com:px-[14px] @3xl/com:text-[10.5px]",
        SETTLE,
        FOCUS,
        nav === item.id ? "text-primary-foreground" : "text-foreground",
      )}
    >
      {item.label}
    </button>
  );

  return (
    <div className={cn("@container/com w-full min-w-0 flex-1", className)}>
      <div className={cn("rounded-[1.1rem] p-3 @3xl/com:rounded-xl @3xl/com:px-[10px] @3xl/com:pb-[10px] @3xl/com:pt-[8px]", WELL)}>
        {/* top bar */}
        <header className="relative flex items-center gap-2 @3xl/com:px-[6px]">
          {leading}
          <div className="flex shrink-0 items-center gap-2 text-foreground">
            {data.brand.logo}
            <span className="text-base font-semibold tracking-tight @3xl/com:text-[15px]">{data.brand.name}</span>
          </div>
          <PillTrack
            as="nav"
            aria-label={labels.navigation}
            hoverClassName="rounded-full bg-foreground/[0.06]"
            activeClassName="rounded-full bg-primary"
            className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0.5 rounded-full bg-card p-[5px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] @3xl/com:flex"
          >
            {data.nav.map(navButton)}
          </PillTrack>
          <div className="ml-auto flex items-center gap-2 @3xl/com:gap-3">
            <DashboardNotifications title={labels.notifications}>
              <RoundIconButton
                label={labels.notifications}
                tone="card"
                dot={unreadNotifications}
                className="@3xl/com:size-8 @3xl/com:[&_svg:not([class*='size-'])]:size-3.5"
                onClick={() => onTopAction?.("notifications")}
              >
                <BellIcon />
              </RoundIconButton>
            </DashboardNotifications>
            <DashboardAccountMenu user={{ name: data.user.name, image: data.user.image, plan: data.user.role }} items={DEFAULT_ACCOUNT_ITEMS} onSelect={onUserMenu} imageComponent={Img}>
            <button
              type="button"
              aria-label={labels.profile}
              onClick={() => onTopAction?.("profile")}
              className={cn("flex cursor-pointer items-center gap-2 rounded-full bg-card p-1 @3xl/com:pr-2.5", FOCUS)}
            >
              {data.user.image ? (
                <Img src={data.user.image} alt="" className="size-8 shrink-0 rounded-full object-cover @3xl/com:size-7" />
              ) : (
                <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-primary/15 text-[10px] font-semibold text-primary @3xl/com:size-7">
                  {initialsOf(data.user.name)}
                </span>
              )}
              <span className="hidden text-left @xl/com:block">
                <span className="block text-[10px] font-medium leading-3 text-foreground">{data.user.name}</span>
                <span className="block text-[8px] leading-3 text-muted-foreground">{data.user.role}</span>
              </span>
              <ChevronDownIcon className="hidden size-3 text-muted-foreground @xl/com:block" />
            </button>
            </DashboardAccountMenu>
            <div className="@3xl/com:hidden">
              <Popover>
                <PopoverTrigger>
                  <RoundIconButton label={labels.openMenu} tone="card" size="sm">
                    <MenuIcon />
                  </RoundIconButton>
                </PopoverTrigger>
                <PopoverContent align="end" portal className="w-52">
                  <PopoverList>
                    {data.nav.map((item) => (
                      <PopoverItem
                        key={item.id}
                        compact
                        label={item.label}
                        trailing={nav === item.id ? <span aria-hidden className="size-1.5 rounded-full bg-primary" /> : undefined}
                        onClick={() => setNav(item.id)}
                      />
                    ))}
                  </PopoverList>
                </PopoverContent>
              </Popover>
            </div>
          </div>
        </header>

        {/* greeting */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 @3xl/com:mt-[14px] @3xl/com:px-[6px]">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold leading-8 tracking-tight text-foreground @3xl/com:text-[18px] @3xl/com:leading-6">
              {data.greeting}
              {data.greetingEmoji}
            </h1>
            <p className="text-xs text-muted-foreground @3xl/com:text-[10px] @3xl/com:leading-[14px]">{data.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onExport}
            className={cn(
              "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-card px-4 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04)] transition-opacity duration-500 hover:opacity-80 @3xl/com:h-8 @3xl/com:text-[10.5px] [&_svg]:size-3.5",
              SETTLE,
              FOCUS,
            )}
          >
            <DownloadIcon />
            {labels.exportReport}
          </button>
        </div>

        {/* top regions */}
        <div className="mt-3 grid grid-cols-1 gap-3 @xl/com:grid-cols-2 @3xl/com:mt-3 @3xl/com:grid-cols-[1.42fr_1.35fr_1fr] @3xl/com:gap-[10px]">
          {/* KPI tiles */}
          <ul className="grid grid-cols-2 gap-3 @xl/com:col-span-2 @3xl/com:col-span-1 @3xl/com:gap-[10px]">
            {data.stats.map((stat) => (
              <li key={stat.id} className={cn(TILE, "flex min-h-[104px] flex-col justify-between p-3.5 @3xl/com:min-h-0 @3xl/com:p-[12px]")}>
                {loading ? (
                  <Skeleton className="h-full min-h-[84px] w-full rounded-xl" />
                ) : errors?.stats ? (
                  <p role="alert" className="text-xs text-destructive">{errors.stats}</p>
                ) : (
                  <>
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[13px] text-foreground @3xl/com:text-[11px]">{stat.label}</span>
                      <IconChip tone="well" size="sm" className="size-8 text-foreground @3xl/com:size-[26px] @3xl/com:[&_svg:not([class*='size-'])]:size-3">
                        {stat.icon}
                      </IconChip>
                    </div>
                    <p className="mt-2 text-[26px] font-semibold leading-8 tracking-tight tabular-nums text-foreground @3xl/com:mt-1 @3xl/com:text-[24px] @3xl/com:leading-7">{metric(stat)}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-x-1 gap-y-0.5 @3xl/com:mt-1">
                      <Delta value={stat.delta} caption={stat.deltaCaption} locale={locale} />
                      <LinkComponent
                        href={detailsHref(stat.id)}
                        className={cn("inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap rounded-full text-[11px] text-foreground @3xl/com:text-[8px]", FOCUS)}
                      >
                        {labels.details}
                        <ArrowUpRightIcon className="size-3 @3xl/com:size-2.5" />
                      </LinkComponent>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>

          {/* profit overview */}
          <DashCard
            as="h2"
            className={cn(CARD, "@xl/com:col-span-1")}
            title={profit.title}
            action={cardMenu("profit")}
            loading={loading}
            error={errors?.profit}
            empty={profit.series.length === 0}
            bodyMinHeight={170}
          >
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[28px] font-semibold leading-9 tracking-tight tabular-nums text-foreground @3xl/com:text-[24px]">
                {formatCurrency(profit.total, { locale, currency, decimals: 2 })}
              </span>
              <DeltaBadge change={profit.delta} className="@3xl/com:text-[9px]" />
            </div>
            <ul className="mt-1 flex items-center justify-end gap-3 text-[10px] text-muted-foreground @3xl/com:text-[8px]">
              <li className="flex items-center gap-1.5">
                <span aria-hidden className="size-2 rounded-full bg-foreground/15" />
                {profit.legend.sales}
              </li>
              <li className="flex items-center gap-1.5">
                <span aria-hidden className="size-2 rounded-full bg-primary" />
                {profit.legend.revenue}
              </li>
            </ul>
            <HatchedBarChart
              data={profit.series}
              height={130}
              ticks={5}
              tone="muted"
              shape="rounded"
              defaultActiveIndex={profit.activeIndex ?? null}
              onActiveChange={onBarSelect}
              ariaLabel={labels.profitChart}
              formatAxis={(value) => `${formatNumber(value / 1000, { locale })}k`}
              formatValue={(value) => formatCurrency(value, { locale, currency, decimals: 2 })}
              renderTag={() => null}
              tooltipRows={(datum, index) => [
                { label: profit.legend.sales, value: formatNumber(profit.series[index].sales, { locale }) },
                { color: "var(--primary)", label: profit.legend.revenue, value: formatCurrency(datum.value, { locale, currency, decimals: 2 }) },
              ]}
              className="mt-1"
            />
          </DashCard>

          {/* success rate */}
          <DashCard
            as="h2"
            className={cn(CARD, "@xl/com:col-span-1")}
            title={success.title}
            action={cardMenu("success")}
            loading={loading}
            error={errors?.success}
            bodyMinHeight={170}
          >
            <SemiGauge
              mode="segmented"
              segments={10}
              value={success.value}
              thickness={26}
              ariaLabel={labels.gauge}
              className="mx-auto mt-2 w-full max-w-[200px]"
            >
              <p className="text-[28px] font-semibold leading-8 tabular-nums text-foreground @3xl/com:text-[22px]">
                {formatPercent(success.value, { locale, decimals: 1 })}
              </p>
              <p className="text-[10px] text-muted-foreground @3xl/com:text-[7.5px]">{success.caption}</p>
            </SemiGauge>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {success.stats.map((stat) => (
                <li key={stat.id} className={cn("rounded-xl p-2.5", WELL)}>
                  <p className="flex items-center gap-1 text-[10px] text-muted-foreground @3xl/com:text-[8px] [&_svg]:size-2.5">
                    {stat.icon}
                    <span className="truncate">{stat.label}</span>
                  </p>
                  <p className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[15px] font-semibold tabular-nums text-foreground @3xl/com:text-[13px]">
                    {metric(stat, { compact: true })}
                    <Mini change={stat.delta} locale={locale} />
                  </p>
                </li>
              ))}
            </ul>
          </DashCard>
        </div>

        {/* bottom regions */}
        <div className="mt-3 grid grid-cols-1 gap-3 @3xl/com:mt-[10px] @3xl/com:grid-cols-[1.87fr_1fr] @3xl/com:gap-[10px]">
          {/* recent orders */}
          <DashCard
            as="h2"
            className={cn(CARD, "min-w-0")}
            title={orders.title}
            subtitle={orders.subtitle}
            loading={loading}
            error={errors?.orders}
            empty={rows.length === 0}
            emptyLabel={labels.emptyOrders}
            padded={false}
            bodyMinHeight={200}
            action={<div className="hidden @3xl/com:block">{toolbar}</div>}
          >
            <div className="px-3 pb-2 @3xl/com:hidden">{toolbar}</div>
            <div className="px-3 pb-1 @3xl/com:px-[14px]">
              <div className="[overflow-x:auto] [overflow-y:hidden] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <table className="w-full min-w-[40rem] table-fixed [&_button[role=checkbox]]:size-3.5 border-separate border-spacing-x-0 border-spacing-y-[2px] text-left">
                  <thead>
                    <tr className="[&>th]:bg-[#F7F7F6] dark:[&>th]:bg-background/50 [&>th:first-child]:rounded-l-lg [&>th:last-child]:rounded-r-lg">
                      <th scope="col" className={cn(TH, "w-[5%] pl-2")}>
                        <TableCheckbox label={labels.selectAll} state={allSelected ? true : someSelected ? "mixed" : false} onChange={toggleAll} />
                      </th>
                      {(
                        [
                          ["number", orders.columns.number, "w-[10%]"],
                          ["product", orders.columns.product, "w-[22%]"],
                          ["customer", orders.columns.customer, "w-[13%]"],
                          ["date", orders.columns.date, "w-[11%]"],
                          ["payment", orders.columns.payment, "w-[11%]"],
                          ["amount", orders.columns.amount, "w-[9%]"],
                          ["status", orders.columns.status, "w-[12%]"],
                        ] as const
                      ).map(([key, text, width]) => (
                        <th key={key} scope="col" className={cn(TH, "px-2 text-[11px] font-normal text-foreground @3xl/com:text-[8px]", width)}>
                          {text}
                        </th>
                      ))}
                      <th scope="col" className={cn(TH, "w-[7%] px-2 text-center text-[11px] font-normal text-foreground @3xl/com:text-[8px]")}>
                        {orders.columns.action}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.id} className="[&>td]:bg-transparent">
                        <td className={cn(TD, "py-2 pl-2 pr-0")}>
                          <TableCheckbox label={`${labels.selectRow} ${row.number}`} state={selected.includes(row.id)} onChange={() => toggleRow(row.id)} />
                        </td>
                        <td className={cn(TD, "px-2 py-1 text-[12px] text-foreground @3xl/com:text-[8.5px]")}>{row.number}</td>
                        <td className={cn(TD, "px-2 py-1")}>
                          <span className="flex min-w-0 items-center gap-2">
                            <Thumb name={row.product.name} src={row.product.imageSrc} size="size-9 @3xl/com:size-[26px]" image={Img} />
                            <span className="min-w-0">
                              <span className="block truncate text-[12px] font-medium text-foreground @3xl/com:text-[8.5px]">{row.product.name}</span>
                              {row.product.extra ? (
                                <span className="block truncate text-[10px] text-muted-foreground @3xl/com:text-[7.5px]">{row.product.extra}</span>
                              ) : null}
                            </span>
                          </span>
                        </td>
                        <td className={cn(TD, "px-2 py-1 text-[12px] text-foreground @3xl/com:text-[8.5px]")}>{row.customer}</td>
                        <td className={cn(TD, "px-2 py-1 text-[12px] text-foreground @3xl/com:text-[8.5px]")}>
                          {formatDate(row.date, locale, { day: "numeric", month: "short", year: "numeric" })}
                        </td>
                        <td className={cn(TD, "px-2 py-1 text-[12px] text-foreground @3xl/com:text-[8.5px]")}>{row.payment}</td>
                        <td className={cn(TD, "px-2 py-1 text-[12px] tabular-nums text-foreground @3xl/com:text-[8.5px]")}>
                          {formatCurrency(row.amount, { locale, currency, decimals: 2 })}
                        </td>
                        <td className={cn(TD, "px-2 py-1")}>
                          <TableBadge tone={STATUS_TONE[row.status]}>{row.statusLabel}</TableBadge>
                        </td>
                        <td className={cn(TD, "px-2 py-1")}>
                          <span className="flex justify-center">
                            <TableMenu
                              aria-label={`${labels.openMenuFor} ${row.number}`}
                              icon={<EllipsisIcon />}
                              className="size-7 bg-transparent"
                              items={labels.rowMenu.map((item) => ({ label: item.label, onSelect: () => onRowAction?.(item.id, row.id) }))}
                            />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </DashCard>

          {/* sales overview */}
          <DashCard
            as="h2"
            className={CARD}
            title={sales.title}
            action={cardMenu("sales")}
            loading={loading}
            error={errors?.sales}
            empty={sales.segments.length === 0}
            bodyMinHeight={200}
          >
            <ul className="grid grid-cols-3 gap-2">
              {sales.segments.map((segment, index) => (
                <li key={segment.id} className="min-w-0">
                  <p className="flex items-center gap-1.5 text-[11px] text-foreground @3xl/com:text-[8.5px]">
                    <span aria-hidden className="size-2 shrink-0 rounded-[3px]" style={{ background: segmentColor(segment, index) }} />
                    <span className="truncate">{segment.label}</span>
                  </p>
                  <p className="mt-1.5 text-[18px] font-medium tabular-nums text-foreground @3xl/com:text-[14px]">
                    {formatPercent(segment.value, { locale, decimals: 2 })}
                  </p>
                </li>
              ))}
            </ul>
            <BarcodeBars
              items={sales.segments.map((segment) => ({ id: segment.id, label: segment.label, value: segment.value }))}
              colors={sales.segments.map(segmentColor)}
              units={36}
              height={22}
              ariaLabel={sales.title}
              className="mt-3"
            />
            <table className="mt-4 w-full table-fixed border-separate border-spacing-y-[3px] text-left">
              <thead>
                <tr className="text-[10px] text-foreground @3xl/com:text-[8px]">
                  <th scope="col" className="w-[52%] pb-1 font-normal">{sales.columns.product}</th>
                  <th scope="col" className="w-[20%] pb-1 font-normal">{sales.columns.percent}</th>
                  <th scope="col" className="pb-1 text-right font-normal">{sales.columns.earnings}</th>
                </tr>
              </thead>
              <tbody>
                {sales.products.map((product) => (
                  <tr key={product.id} className="text-[11px] text-foreground @3xl/com:text-[8.5px]">
                    <td className="py-1.5">
                      <span className="flex min-w-0 items-center gap-2">
                        <Thumb name={product.name} src={product.imageSrc} size="size-8 @3xl/com:size-[22px]" image={Img} />
                        <span className="truncate font-medium">{product.name}</span>
                      </span>
                    </td>
                    <td className="py-1.5 tabular-nums">{formatPercent(product.percent, { locale, decimals: 0 })}</td>
                    <td className="py-1.5 text-right tabular-nums">{formatCurrency(product.earnings, { locale, currency, decimals: 0 })}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </DashCard>
        </div>
      </div>
    </div>
  );
}
