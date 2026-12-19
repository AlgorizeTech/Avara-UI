"use client";

import { createElement, useLayoutEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  ArrowLeftRightIcon,
  ChevronDownIcon,
  CheckIcon,
  EllipsisIcon,
  FunnelIcon,
  PlusIcon,
  SearchIcon,
} from "@/components/custom/ui/animated-icons";
import { DeltaBadge, WELL } from "@/components/custom/ui/chart-kit";
import { PillTrack } from "@/components/custom/ui/pill-track";
import {
  CreditCard,
  DashCard,
  FlagMark,
  HatchedBarChart,
  IconChip,
  RoundIconButton,
  StatTile,
  StripedProgress,
  formatCurrency,
  formatDate,
  formatNumber,
  useControllableState,
  type HatchedBarDatum,
} from "@/components/custom/ui/dashboard-kit";
import { TD, TH, TableCheckbox } from "@/components/custom/ui/table-parts";
import { InputBlock } from "./InputBlock";
import {
  Popover,
  PopoverContent,
  PopoverItem,
  PopoverLabel,
  PopoverList,
  PopoverTrigger,
} from "./PopoverBlock";
import { SelectBlock } from "./SelectBlock";

// ==========================================
// DATA TYPES
// ==========================================
export interface BankingNavItem {
  id: string;
  label: string;
  href?: string;
}

export interface BankingTopAction {
  id: string;
  label: string;
  icon: ReactNode;
  /** An unread dot. */
  dot?: boolean;
}

export interface BankingMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  destructive?: boolean;
}

export interface BankingUser {
  name: string;
  email?: string;
  image?: string;
}

/** One currency of the balance card. `flag` is an ISO 3166 country code. */
export interface BankingAccount {
  code: string;
  flag: string;
  amount: number;
  /** Change in percent units against the previous month. */
  change: number;
}

export interface BankingWallet {
  id: string;
  code: string;
  flag: string;
  amount: number;
  /** Monthly limit in the wallet's currency. */
  limit: number;
  active: boolean;
}

export interface BankingKpi {
  id: string;
  label: string;
  value: number;
  icon: ReactNode;
  /** Change in percent units. Negative renders as a decrease. */
  change: number;
  /** `primary` fills the tile with the theme colour. */
  tone?: "primary" | "card";
}

export type BankingIncomeDatum = HatchedBarDatum;

export interface BankingCardData {
  id: string;
  tone: "foreground" | "primary" | "well";
  /** Caption above the number, for example "Card Number". */
  title?: string;
  number: string;
  expiry?: string;
  cvv?: string;
  /** Text of the status chip. Omit for none. */
  status?: string;
  /** Top left mark. */
  brand?: ReactNode;
  /** Bottom right mark. */
  network?: ReactNode;
}

export type BankingActivityStatus = "completed" | "pending" | "progress";

export interface BankingActivity {
  id: string;
  /** Reference shown in the ID column. */
  reference: string;
  name: string;
  icon: ReactNode;
  amount: number;
  status: BankingActivityStatus;
  statusLabel: string;
  /** ISO date-time. */
  at: string;
}

export interface BankingDashboardData {
  brand: { name: ReactNode; logo: ReactNode; href?: string };
  nav: BankingNavItem[];
  topActions: BankingTopAction[];
  user: BankingUser;
  userMenu: BankingMenuItem[];
  greeting: { title: string; subtitle: string };
  balance: {
    title: string;
    accounts: BankingAccount[];
    changeLabel: string;
    walletsTitle: string;
    walletsSummary: string;
    wallets: BankingWallet[];
    walletMenu: BankingMenuItem[];
  };
  kpis: BankingKpi[];
  income: {
    title: string;
    subtitle: string;
    chartTitle: string;
    series: BankingIncomeDatum[];
    legend: { label: string; tone: "primary" | "foreground" }[];
  };
  limit: { title: string; spent: number; limit: number; spentLabel: string };
  cards: { title: string; icon: ReactNode; items: BankingCardData[] };
  activities: {
    title: string;
    icon?: ReactNode;
    columns: { id: string; activity: string; price: string; status: string; date: string };
    rows: BankingActivity[];
    filters: { value: BankingActivityStatus; label: string }[];
    rowMenu: BankingMenuItem[];
  };
}

/** Every piece of fixed text the dashboard shows, so it can be translated. */
export interface BankingLabels {
  menu: string;
  search: string;
  userMenu: string;
  transfer: string;
  request: string;
  addCard: string;
  searchPlaceholder: string;
  filter: string;
  selectAll: string;
  selectRow: string;
  moreActions: string;
  currency: string;
  emptyActivities: string;
  statusActive: string;
  statusInactive: string;
  /** "Limit is {limit} a month": the part before the amount. */
  limitPrefix: string;
  limitSuffix: string;
  /** Words after each KPI delta: "This month". */
  periodLabel: string;
  /** Spoken summary of the income chart. */
  chartLabel: string;
  limitLabel: string;
}

export type BankingRegion = "balance" | "kpis" | "income" | "limit" | "cards" | "activities";

export interface BankingDashboardProps {
  data: BankingDashboardData;
  labels: BankingLabels;
  /** BCP 47 tag used for every number and date. */
  locale?: string;
  /** Currency of the KPIs, the income chart, the limit and the activities. */
  currency?: string;
  /** Shows skeletons in every card. */
  loading?: boolean;
  /** A failed region: replaces its body with an alert. */
  errors?: Partial<Record<BankingRegion, string>>;
  /** Shown before the brand, usually the drawer trigger of the sidebar. */
  leading?: ReactNode;

  activeNav?: string;
  defaultActiveNav?: string;
  onNavChange?: (id: string) => void;
  /** Selected currency of the balance card. */
  balanceCurrency?: string;
  defaultBalanceCurrency?: string;
  onBalanceCurrencyChange?: (code: string) => void;
  statusFilter?: BankingActivityStatus[];
  defaultStatusFilter?: BankingActivityStatus[];
  onFilterChange?: (statuses: BankingActivityStatus[]) => void;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;

  onTopAction?: (id: string) => void;
  onUserMenu?: (id: string) => void;
  onTransfer?: () => void;
  onRequest?: () => void;
  onWalletAction?: (walletId: string, actionId: string) => void;
  onAddCard?: () => void;
  onSearch?: (query: string) => void;
  onRowAction?: (rowId: string, actionId: string) => void;

  linkComponent?: ElementType;
  imageComponent?: ElementType;
  className?: string;
}

// ==========================================
// STYLE TOKENS
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";

/** The card surface of this design: white on the page well, no shadow, no ring. */
const CARD =
  "rounded-[20px] bg-card shadow-none ring-0 [&_h3]:text-[13px] [&_h3]:font-semibold [&_h3]:tracking-tight [&_header_p]:text-xs";
/** A card whose title is a small muted caption (balance, spending). */
const CAPTION = "[&_h3]:text-[13px] [&_h3]:font-normal [&_h3]:text-muted-foreground";

const STATUS_DOT: Record<BankingActivityStatus, string> = {
  completed: "bg-emerald-500",
  pending: "bg-destructive",
  progress: "bg-amber-500",
};
const LEGEND_DOT = { primary: "bg-primary", foreground: "bg-foreground" } as const;

// ==========================================
// SMALL PARTS
// ==========================================
/** A "…" button that opens a list of actions. */
function MenuButton({
  label,
  items,
  onSelect,
  className,
}: {
  label: string;
  items: BankingMenuItem[];
  onSelect: (id: string) => void;
  className?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger>
        <button
          type="button"
          aria-label={label}
          className={cn(
            "inline-grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-[background-color,color,transform] duration-500 hover:bg-muted/60 hover:text-foreground active:scale-[0.98] [&_svg]:size-4",
            SETTLE,
            FOCUS,
            className,
          )}
        >
          <EllipsisIcon />
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" portal className="w-52">
        <PopoverList>
          {items.map((item) => (
            <PopoverItem
              key={item.id}
              compact
              leading={item.icon}
              label={item.label}
              destructive={item.destructive}
              onClick={() => onSelect(item.id)}
            />
          ))}
        </PopoverList>
      </PopoverContent>
    </Popover>
  );
}

function StatusText({ active, children }: { active: boolean; children: ReactNode }) {
  return <span className={cn("text-[10px] font-medium", active ? "text-emerald-600 dark:text-emerald-400" : "text-destructive")}>{children}</span>;
}

// ==========================================
// DASHBOARD
// ==========================================
/**
 * A banking overview on a page well: floating top bar, balance with wallets, KPI
 * tiles, a stacked income chart, a spending limit, card faces and a selectable
 * activities table. It is its own `@container/dash`; every value arrives
 * through `data`.
 */
/** The income chart takes whatever height its card has left, never less than `min`. */
function FillChart({ min, children }: { min: number; children: (height: number) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(min);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) => setHeight(Math.max(Math.round(entry.contentRect.height), min)));
    observer.observe(node);
    return () => observer.disconnect();
  }, [min]);
  return (
    <div ref={ref} className="relative min-h-0 flex-1" style={{ minHeight: min }}>
      <div className="absolute inset-0">{children(height)}</div>
    </div>
  );
}

export function BankingDashboard({
  data,
  labels,
  locale,
  currency = "USD",
  loading = false,
  errors,
  leading,
  activeNav: navProp,
  defaultActiveNav,
  onNavChange,
  balanceCurrency: balanceCurrencyProp,
  defaultBalanceCurrency,
  onBalanceCurrencyChange,
  statusFilter: filterProp,
  defaultStatusFilter,
  onFilterChange,
  selectedIds: selectedProp,
  defaultSelectedIds,
  onSelectionChange,
  onTopAction,
  onUserMenu,
  onTransfer,
  onRequest,
  onWalletAction,
  onAddCard,
  onSearch,
  onRowAction,
  imageComponent = "img",
  linkComponent: LinkComponent = "a",
  className,
}: BankingDashboardProps) {
  const { balance, kpis, income, limit, cards, activities } = data;
  const [activeNav, setActiveNav] = useControllableState(navProp, defaultActiveNav ?? data.nav[0]?.id ?? "", onNavChange);
  const [code, setCode] = useControllableState(
    balanceCurrencyProp,
    defaultBalanceCurrency ?? balance.accounts[0]?.code ?? "",
    onBalanceCurrencyChange,
  );
  const [statuses, setStatuses] = useControllableState<BankingActivityStatus[]>(filterProp, defaultStatusFilter ?? [], onFilterChange);
  const [selected, setSelected] = useControllableState<string[]>(selectedProp, defaultSelectedIds ?? [], onSelectionChange);
  const [query, setQuery] = useState("");

  const account = balance.accounts.find((a) => a.code === code) ?? balance.accounts[0];
  const q = query.trim().toLowerCase();
  const rows = activities.rows.filter(
    (row) =>
      (!statuses.length || statuses.includes(row.status)) &&
      (!q || row.name.toLowerCase().includes(q) || row.reference.toLowerCase().includes(q)),
  );
  const allSelected = rows.length > 0 && rows.every((row) => selected.includes(row.id));
  const someSelected = rows.some((row) => selected.includes(row.id));

  const money = (value: number, curr = currency, decimals?: number) =>
    formatCurrency(value, { locale, currency: curr, decimals });
  const toggleRow = (id: string) => setSelected(selected.includes(id) ? selected.filter((s) => s !== id) : [...selected, id]);
  const toggleAll = () =>
    setSelected(allSelected ? selected.filter((id) => !rows.some((r) => r.id === id)) : [...new Set([...selected, ...rows.map((r) => r.id)])]);

  const initials = data.user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
  const activeNavItem = data.nav.find((n) => n.id === activeNav);
  const pillSurface = "rounded-full bg-card";

  return (
    <div className={cn("@container/dash w-full min-w-0 flex-1 p-3 @2xl/dash:p-4", className)}>
      {/* top bar */}
      <div className="flex items-center gap-2 @2xl/dash:gap-3">
        {leading}
        <a
          href={data.brand.href}
          className={cn("flex h-11 shrink-0 items-center gap-2 px-3.5 text-[15px] font-semibold tracking-tight text-foreground", pillSurface, FOCUS)}
        >
          <span aria-hidden className="inline-grid place-items-center">{data.brand.logo}</span>
          <span className="hidden @sm/dash:inline">{data.brand.name}</span>
        </a>

        <PillTrack
          as="nav"
          aria-label={labels.menu}
          hoverClassName="rounded-full bg-foreground/[0.06]"
          activeClassName="rounded-full bg-foreground"
          className={cn("mx-auto hidden h-11 items-center gap-0.5 p-1 @3xl/dash:flex", pillSurface)}
        >
          {data.nav.map((item) => {
            const active = item.id === activeNav;
            return (
              <LinkComponent
                key={item.id}
                href={item.href}
                data-pill=""
                data-active={active}
                aria-current={active ? "page" : undefined}
                onClick={() => setActiveNav(item.id)}
                className={cn(
                  "relative z-10 inline-flex h-9 cursor-pointer items-center rounded-full px-4 text-[13px] font-medium transition-colors duration-500",
                  SETTLE,
                  FOCUS,
                  active ? "text-background" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </LinkComponent>
            );
          })}
        </PillTrack>
        <div className="@3xl/dash:hidden">
          <Popover>
            <PopoverTrigger>
              <button
                type="button"
                aria-label={labels.menu}
                className={cn("inline-flex h-11 cursor-pointer items-center gap-1.5 px-4 text-[13px] font-medium text-foreground", pillSurface, FOCUS)}
              >
                {activeNavItem?.label}
                <ChevronDownIcon className="size-3.5 text-muted-foreground" />
              </button>
            </PopoverTrigger>
            <PopoverContent align="start" portal className="w-52">
              <PopoverList>
                {data.nav.map((item) => (
                  <PopoverItem
                    key={item.id}
                    compact
                    label={item.label}
                    trailing={item.id === activeNav ? <CheckIcon className="size-3.5 text-primary" /> : null}
                    onClick={() => setActiveNav(item.id)}
                  />
                ))}
              </PopoverList>
            </PopoverContent>
          </Popover>
        </div>

        <div className={cn("ml-auto hidden h-11 items-center gap-0.5 p-1 pr-1.5 @md/dash:flex", pillSurface)}>
          {data.topActions.map((action) => (
            <RoundIconButton
              key={action.id}
              label={action.label}
              tone="well"
              size="sm"
              dot={action.dot}
              className="bg-transparent hover:bg-muted/60 dark:bg-transparent dark:hover:bg-muted/60 [&>span]:right-[9px] [&>span]:top-[9px] [&>span]:size-1.5"
              onClick={() => onTopAction?.(action.id)}
            >
              {action.icon}
            </RoundIconButton>
          ))}
        </div>
        <Popover>
          <PopoverTrigger>
            <button
              type="button"
              aria-label={labels.userMenu}
              className={cn("ml-auto flex h-11 cursor-pointer items-center gap-2 py-1 pl-1 pr-3 text-left @md/dash:ml-0", pillSurface, FOCUS)}
            >
              <span className="inline-grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                {data.user.image
                  ? createElement(imageComponent, { src: data.user.image, alt: "", className: "size-full object-cover" })
                  : initials}
              </span>
              <span className="hidden min-w-0 @4xl/dash:block">
                <span className="block max-w-[8.5rem] truncate text-xs font-medium leading-4 text-foreground">{data.user.name}</span>
                {data.user.email ? (
                  <span className="block max-w-[8.5rem] truncate text-[10px] leading-3 text-muted-foreground">{data.user.email}</span>
                ) : null}
              </span>
              <ChevronDownIcon className="size-3.5 text-muted-foreground" />
            </button>
          </PopoverTrigger>
          <PopoverContent align="end" portal className="w-52">
            <PopoverLabel>{data.user.name}</PopoverLabel>
            <PopoverList>
              {data.userMenu.map((item) => (
                <PopoverItem
                  key={item.id}
                  compact
                  leading={item.icon}
                  label={item.label}
                  destructive={item.destructive}
                  onClick={() => onUserMenu?.(item.id)}
                />
              ))}
            </PopoverList>
          </PopoverContent>
        </Popover>
      </div>

      {/* greeting */}
      <div className="mb-4 mt-5 @2xl/dash:mb-5 @2xl/dash:mt-4">
        <h1 className="text-2xl font-semibold leading-8 tracking-tight text-foreground @2xl/dash:text-[30px] @2xl/dash:leading-9">
          {data.greeting.title}
        </h1>
        <p className="mt-1 text-xs text-muted-foreground @2xl/dash:text-[13px]">{data.greeting.subtitle}</p>
      </div>

      <div className="grid items-start gap-3 @4xl/dash:grid-rows-[auto_1fr] @4xl/dash:items-stretch @2xl/dash:grid-cols-2 @4xl/dash:grid-cols-3">
        {/* left column: balance, limit, cards */}
        <div className="flex min-w-0 flex-col gap-3 @4xl/dash:row-span-2">
          <DashCard
            className={cn(CARD, CAPTION)}
            title={balance.title}
            loading={loading}
            error={errors?.balance}
            bodyMinHeight={200}
            action={
              <SelectBlock menuAlign="end"
                variant="well"
                size="sm"
                aria-label={labels.currency}
                value={code}
                onChange={setCode}
                options={balance.accounts.map((a) => ({ value: a.code, label: a.code, leading: <FlagMark code={a.flag} size={16} /> }))}
              />
            }
          >
            {account ? (
              <>
                <p className="text-[28px] font-semibold leading-9 tracking-tight text-foreground">
                  {formatCurrency(account.amount, { locale, currency: account.code, decimals: 2 })}
                </p>
                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <DeltaBadge change={account.change} />
                  {balance.changeLabel}
                </p>
                <div className="mt-4 flex gap-2.5">
                  {(
                    [
                      [labels.transfer, "bg-foreground text-background hover:bg-foreground/85", onTransfer],
                      [labels.request, cn(WELL, WELL_HOVER, "text-foreground"), onRequest],
                    ] as const
                  ).map(([text, tone, handler]) => (
                    <button
                      key={text}
                      type="button"
                      onClick={handler}
                      className={cn(
                        "inline-flex h-11 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-medium transition-[background-color,transform] duration-500 active:scale-[0.98] [&_svg]:size-4",
                        SETTLE,
                        FOCUS,
                        tone,
                      )}
                    >
                      <ArrowLeftRightIcon />
                      {text}
                    </button>
                  ))}
                </div>
                <div className={cn("mt-4 rounded-2xl p-3", WELL)}>
                  <p className="mb-2.5 text-xs font-medium text-foreground">
                    {balance.walletsTitle}
                    <span className="ml-1.5 font-normal text-muted-foreground">{balance.walletsSummary}</span>
                  </p>
                  <div className="grid auto-cols-[minmax(5.5rem,1fr)] grid-flow-col gap-2 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {balance.wallets.map((wallet) => (
                      <div key={wallet.id} className="min-w-0 rounded-xl bg-card p-2">
                        <div className="flex items-center gap-1.5">
                          <FlagMark code={wallet.flag} size={16} />
                          <span className="text-[11px] font-medium text-foreground">{wallet.code}</span>
                          <MenuButton
                            label={`${labels.moreActions}: ${wallet.code}`}
                            items={balance.walletMenu}
                            onSelect={(id) => onWalletAction?.(wallet.id, id)}
                            className="ml-auto -mr-1.5 size-6 [&_svg]:size-3"
                          />
                        </div>
                        <p className="mt-1.5 truncate text-xs font-semibold tabular-nums text-foreground">
                          {formatCurrency(wallet.amount, { locale, currency: wallet.code, decimals: 2 })}
                        </p>
                        <p className="mt-0.5 truncate text-[9px] text-muted-foreground">
                          {labels.limitPrefix} {formatCurrency(wallet.limit, { locale, currency: wallet.code, compact: true })} {labels.limitSuffix}
                        </p>
                        <StatusText active={wallet.active}>{wallet.active ? labels.statusActive : labels.statusInactive}</StatusText>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            ) : null}
          </DashCard>

          <DashCard className={CARD} title={limit.title} loading={loading} error={errors?.limit} bodyMinHeight={48}>
            <StripedProgress value={limit.spent} max={limit.limit} height={13} ariaLabel={labels.limitLabel} />
            <p className="mt-2 flex items-baseline justify-between gap-2 text-[11px] text-muted-foreground">
              <span>
                <span className="font-semibold tabular-nums text-foreground">{money(limit.spent, currency, 2)}</span> {limit.spentLabel}
              </span>
              <span className="font-semibold tabular-nums text-foreground">{money(limit.limit, currency, 2)}</span>
            </p>
          </DashCard>

          <DashCard
            className={cn(CARD, "[&_h3]:text-sm")}
            icon={<IconChip tone="well" size="sm">{cards.icon}</IconChip>}
            title={cards.title}
            loading={loading}
            error={errors?.cards}
            empty={cards.items.length === 0}
            bodyMinHeight={150}
            action={
              <button
                type="button"
                onClick={onAddCard}
                className={cn(
                  "inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-medium text-foreground transition-[background-color,transform] duration-500 active:scale-[0.98] [&_svg]:size-3.5",
                  WELL,
                  WELL_HOVER,
                  SETTLE,
                  FOCUS,
                )}
              >
                <PlusIcon />
                {labels.addCard}
              </button>
            }
          >
            <div className="-mr-4 flex gap-3 [overflow-x:auto] pr-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden @md:-mr-5 @md:pr-5">
              {cards.items.map((card) => (
                <CreditCard
                  key={card.id}
                  className="w-[15rem] shrink-0"
                  tone={card.tone}
                  title={card.title}
                  number={card.number}
                  expiry={card.expiry}
                  cvv={card.cvv}
                  brand={card.brand}
                  network={card.network}
                  chip={
                    card.status ? (
                      <span className="rounded-full bg-background px-2 py-0.5 text-[10px] font-medium text-foreground">{card.status}</span>
                    ) : undefined
                  }
                />
              ))}
            </div>
          </DashCard>
        </div>

        {/* KPI tiles */}
        {errors?.kpis ? (
          <DashCard className={CARD} error={errors.kpis} bodyMinHeight={120}>
            {null}
          </DashCard>
        ) : (
          <div className="grid grid-cols-2 gap-2.5 @2xl/dash:gap-3">
            {kpis.map((kpi) => (
              <StatTile
                key={kpi.id}
                tone={kpi.tone === "primary" ? "primary" : "card"}
                loading={loading}
                label={kpi.label}
                value={money(kpi.value, currency, 0)}
                action={
                  <IconChip tone={kpi.tone === "primary" ? "card" : "well"} size="sm" className="size-7 [&_svg:not([class*='size-'])]:size-3.5">
                    {kpi.icon}
                  </IconChip>
                }
                delta={kpi.change}
                deltaLabel={labels.periodLabel}
                className="rounded-[20px] shadow-none"
                valueClassName="@[16rem]:text-[26px] @[22rem]:text-[26px]"
              />
            ))}
          </div>
        )}

        {/* income */}
        <DashCard
          className={cn(CARD, "flex flex-col [&>div]:flex [&>div]:flex-1 [&>div]:flex-col [&_h3]:text-[15px]")}
          bodyClassName="flex min-h-0 flex-1 flex-col"
          as="h2"
          title={income.title}
          subtitle={income.subtitle}
          loading={loading}
          error={errors?.income}
          empty={income.series.length === 0}
          bodyMinHeight={150}
        >
          <div className={cn("flex min-h-0 flex-1 flex-col rounded-2xl p-3", WELL)}>
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-foreground">{income.chartTitle}</p>
              <ul className="flex items-center gap-3 text-[10px] text-muted-foreground">
                {income.legend.map((item) => (
                  <li key={item.label} className="flex items-center gap-1">
                    <span aria-hidden className={cn("size-1.5 rounded-[2px]", LEGEND_DOT[item.tone])} />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
            <FillChart min={150}>
              {(height) => (
                <HatchedBarChart
                  data={income.series}
                  height={height}
                  ticks={5}
                  shape="rounded"
                  ariaLabel={labels.chartLabel}
                  formatAxis={(value) => formatNumber(value, { locale, compact: true })}
                  formatValue={(value) => formatCurrency(value, { locale, currency, decimals: 0 })}
                />
              )}
            </FillChart>
          </div>
        </DashCard>

        {/* recent activities */}
        <DashCard
          as="h2"
          className={cn(CARD, "min-w-0 @2xl/dash:col-span-2 [&_h2]:text-base [&_h2]:font-semibold")}
          title={activities.title}
          loading={loading}
          error={errors?.activities}
          empty={rows.length === 0}
          emptyLabel={labels.emptyActivities}
          padded={false}
          bodyMinHeight={120}
          action={
            <>
              <div
                className={cn(
                  "hidden h-9 w-44 items-center rounded-full px-3 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30 @md:flex",
                  WELL,
                )}
              >
                <InputBlock
                  variant="bare"
                  inputSize="xs"
                  type="search"
                  aria-label={labels.search}
                  placeholder={labels.searchPlaceholder}
                  leftIcon={<SearchIcon className="size-3.5" />}
                  value={query}
                  onChange={(event) => {
                    setQuery(event.target.value);
                    onSearch?.(event.target.value);
                  }}
                  className="min-w-0 flex-1 [&_input]:text-xs"
                />
              </div>
              <Popover>
                <PopoverTrigger>
                  <button
                    type="button"
                    className={cn(
                      "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-foreground transition-[background-color,transform] duration-500 active:scale-[0.98] [&_svg]:size-3.5",
                      WELL,
                      WELL_HOVER,
                      SETTLE,
                      FOCUS,
                    )}
                  >
                    {labels.filter}
                    {statuses.length ? (
                      <span className="grid size-4 place-items-center rounded-full bg-primary text-[9px] text-primary-foreground">{statuses.length}</span>
                    ) : (
                      <FunnelIcon />
                    )}
                  </button>
                </PopoverTrigger>
                <PopoverContent align="end" portal className="w-52">
                  <PopoverList>
                    {activities.filters.map((filter) => {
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
            </>
          }
        >
          <div className="px-3 pb-1 @md:px-4">
            <div className="[overflow-x:auto] [overflow-y:hidden] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <table className="w-full min-w-[34rem] table-fixed border-separate border-spacing-0 text-left">
                <thead>
                  <tr>
                    <th scope="col" className={cn(TH, "w-[5%] pl-3")}>
                      <TableCheckbox
                        label={labels.selectAll}
                        state={allSelected ? true : someSelected ? "mixed" : false}
                        onChange={toggleAll}
                      />
                    </th>
                    {(
                      [
                        ["id", activities.columns.id, "w-[14%]"],
                        ["activity", activities.columns.activity, "w-[26%]"],
                        ["price", activities.columns.price, "w-[12%]"],
                        ["status", activities.columns.status, "w-[14%]"],
                        ["date", activities.columns.date, "w-[24%]"],
                      ] as const
                    ).map(([key, text, width]) => (
                      <th key={key} scope="col" className={cn(TH, "px-2 text-[11px] font-normal", width)}>
                        {text}
                      </th>
                    ))}
                    <th scope="col" className={cn(TH, "w-[5%]")}>
                      <span className="sr-only">{labels.moreActions}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => {
                    const on = selected.includes(row.id);
                    const cell = cn(TD, "px-2 py-1.5 text-xs text-foreground", on && "bg-muted/60");
                    return (
                      <tr key={row.id} data-selected={on || undefined}>
                        <td className={cn(cell, "pl-3")}>
                          <TableCheckbox label={`${labels.selectRow}: ${row.name}`} state={on} onChange={() => toggleRow(row.id)} />
                        </td>
                        <td className={cn(cell, "truncate tabular-nums text-muted-foreground")}>{row.reference}</td>
                        <td className={cell}>
                          <span className="flex min-w-0 items-center gap-2">
                            <span aria-hidden className="inline-grid size-5 shrink-0 place-items-center overflow-hidden rounded-md [&_svg]:size-4">
                              {row.icon}
                            </span>
                            <span className="truncate">{row.name}</span>
                          </span>
                        </td>
                        <td className={cn(cell, "tabular-nums")}>{money(row.amount, currency, 0)}</td>
                        <td className={cell}>
                          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            <span aria-hidden className={cn("size-1.5 rounded-full", STATUS_DOT[row.status])} />
                            {row.statusLabel}
                          </span>
                        </td>
                        <td className={cn(cell, "whitespace-nowrap tabular-nums")}>
                          {formatDate(row.at, locale, { day: "numeric", month: "short", year: "numeric" })}
                          {", "}
                          {formatDate(row.at, locale, { hour: "2-digit", minute: "2-digit" })}
                        </td>
                        <td className={cn(cell, "px-0")}>
                          <MenuButton
                            label={`${labels.moreActions}: ${row.name}`}
                            items={activities.rowMenu}
                            onSelect={(id) => onRowAction?.(row.id, id)}
                            className="size-6"
                          />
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
  );
}
