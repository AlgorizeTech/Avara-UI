"use client";

import { createElement, useMemo, useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  CheckIcon,
  ChevronDownIcon,
  PlusIcon,
} from "@/components/custom/ui/animated-icons";
import { Button } from "@/components/custom/ui/button";
import { SegmentedTabs, WELL } from "@/components/custom/ui/chart-kit";
import { PillTrack } from "@/components/custom/ui/pill-track";
import {
  AreaLineChart,
  CreditCard,
  DashCard,
  HatchedBarChart,
  IconChip,
  Money,
  RoundIconButton,
  formatCurrency,
  formatDate,
  formatNumber,
  formatPercent,
  useControllableState,
  type HatchedBarDatum,
} from "@/components/custom/ui/dashboard-kit";
import { AvatarStack, type StackAvatar } from "./AvatarStackBlock";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./DialogBlock";
import { InputBlock } from "./InputBlock";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";
import { DashboardAccountMenu, TopActionMenu } from "@/components/custom/ui/dashboard-menus";
import { Popover, PopoverContent, PopoverItem, PopoverLabel, PopoverList, PopoverTrigger } from "./PopoverBlock";
import { SelectBlock } from "./SelectBlock";

// ==========================================
// DATA TYPES
// ==========================================
export interface WalletNavItem {
  id: string;
  label: string;
  href?: string;
}

export interface WalletTopAction {
  id: string;
  label: string;
  icon: ReactNode;
  /** Unread mark. */
  dot?: boolean;
}

export interface WalletMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  destructive?: boolean;
}

export interface WalletRange {
  id: string;
  /** Name in the picker's quick list, for example `Summer`. */
  label: string;
  /** ISO dates, `2025-06-29`. */
  from: string;
  to: string;
}

export interface WalletCardData {
  tone?: "primary" | "foreground" | "well";
  /** Caption above the amount, for example "Credit Card". */
  title: string;
  amount: number;
  /** The masked number. */
  number: string;
  expiry: string;
  /** Top left: the issuer mark. */
  brand?: ReactNode;
  /** Top right: the contactless or network mark. */
  network?: ReactNode;
}

export interface WalletEngagementDatum extends HatchedBarDatum {
  /** Change shown in the tag over the active bar, in percent. */
  change?: number;
}

export type WalletTransactionStatus = "success" | "pending" | "failed";

export interface WalletTransaction {
  id: string;
  name: string;
  /** Brand mark: a node, or use `imageComponent` yourself inside it. */
  logo: ReactNode;
  /** Change under the name, in percent. */
  change: number;
  /** ISO date-time. */
  at: string;
  status: WalletTransactionStatus;
  statusLabel: string;
  amount: number;
  /** Fills the row with the well colour. */
  highlighted?: boolean;
}

export interface WalletDashboardData {
  brand: { name: string; logo: ReactNode; href?: string };
  nav: WalletNavItem[];
  topActions: WalletTopAction[];
  user: { name: string; image?: string };
  userMenu: WalletMenuItem[];
  /** The second part of the greeting is muted. */
  greeting: { lead: string; name: string };
  ranges: WalletRange[];
  /** Currency codes offered by the add-wallet dialog. */
  currencies: string[];
  goal: { title: string; subtitle: string; card: WalletCardData };
  revenue: { label: string; value: number; unit: string; change: number };
  engagement: {
    title: string;
    icon: ReactNode;
    periods: { id: string; label: string }[];
    /** One series per period id. */
    series: Record<string, WalletEngagementDatum[]>;
    /** Active bar at first. */
    activeIndex?: number;
  };
  balance: {
    title: string;
    subtitle: string;
    label: string;
    value: number;
    series: { values: number[]; labels?: string[] };
  };
  credit: {
    title: string;
    subtitle: string;
    icon: ReactNode;
    value: number;
    change: number;
    mandatory: { title: string; subtitle: string; people: StackAvatar[]; visible?: number };
  };
  history: {
    title: string;
    subtitle: string;
    columns: { name: string; date: string; time: string; status: string; amount: string };
    rows: WalletTransaction[];
  };
}

export interface WalletLabels {
  menu: string;
  userMenu: string;
  /** Name of the open-card arrow buttons. */
  open: string;
  dateRange: string;
  addWallet: string;
  send: string;
  receive: string;
  direction: string;
  period: string;
  engagementChart: string;
  balanceChart: string;
  emptyHistory: string;
  dialog: {
    title: string;
    description: string;
    name: string;
    namePlaceholder: string;
    currency: string;
    cancel: string;
    action: string;
  };
}

export type WalletRegion = "goal" | "revenue" | "engagement" | "balance" | "credit" | "history";
export type WalletDirection = "send" | "receive";

export interface WalletNewWallet {
  name: string;
  currency: string;
}

export interface WalletDashboardProps {
  data: WalletDashboardData;
  labels: WalletLabels;
  locale?: string;
  currency?: string;
  loading?: boolean;
  /** Per-region alert text. */
  errors?: Partial<Record<WalletRegion, string>>;
  /** Before the brand: the drawer trigger of the sidebar. */
  leading?: ReactNode;
  activeNav?: string;
  defaultActiveNav?: string;
  onNavChange?: (id: string) => void;
  range?: string;
  defaultRange?: string;
  onRangeChange?: (id: string) => void;
  /** Called with the dates of any range chosen, quick or typed in. */
  onDatesChange?: (range: { from: Date; to: Date }) => void;
  period?: string;
  defaultPeriod?: string;
  onPeriodChange?: (id: string) => void;
  direction?: WalletDirection;
  defaultDirection?: WalletDirection;
  onDirectionChange?: (direction: WalletDirection) => void;
  onTopAction?: (id: string) => void;
  onUserMenu?: (id: string) => void;
  /** An open arrow was pressed: the card's region. */
  onOpen?: (region: WalletRegion) => void;
  onAddWallet?: (wallet: WalletNewWallet) => void;
  imageComponent?: ElementType;
  linkComponent?: ElementType;
  className?: string;
}

// ==========================================
// STYLE TOKENS
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const CARD =
  "rounded-[20px] bg-card shadow-none ring-0 [&>div]:!py-5 [&_h3]:text-[13px] [&_h3]:font-semibold [&_h3]:tracking-tight [&_header_p]:text-xs";
const isoDay = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
};
const PILL_BUTTON =
  "inline-flex h-10 cursor-pointer items-center gap-2 rounded-full bg-card px-4 text-[13px] font-medium text-foreground transition-[background-color,transform] duration-500 hover:bg-card/70 active:scale-[0.98] [&_svg]:size-4";
const STATUS_DOT: Record<WalletTransactionStatus, string> = {
  success: "bg-primary",
  pending: "bg-amber-500",
  failed: "bg-destructive",
};

function OpenButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <RoundIconButton label={label} tone="well" size="md" onClick={onClick} className="size-10 [&_svg]:size-4">
      <ArrowUpRightIcon />
    </RoundIconButton>
  );
}

/** A solid primary chip with the signed change. */
function ChangeChip({ change, locale }: { change: number; locale?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full bg-primary px-2.5 py-1 text-[10px] font-medium tabular-nums text-primary-foreground">
      {formatPercent(change, { locale, decimals: 1, signDisplay: "always" })}
    </span>
  );
}

// ==========================================
// ADD WALLET DIALOG
// ==========================================
function AddWalletDialog({
  labels,
  currencies,
  onCreate,
}: {
  labels: WalletLabels;
  currencies: string[];
  onCreate: (wallet: WalletNewWallet) => void;
}) {
  const dialog = labels.dialog;
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [code, setCode] = useState(currencies[0] ?? "");

  const confirm = () => {
    onCreate({ name: name.trim(), currency: code });
    setOpen(false);
    setName("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger variant="plain" className={cn(PILL_BUTTON, SETTLE, FOCUS)}>
        <PlusIcon />
        <span className="hidden @md/dash:inline">{labels.addWallet}</span>
        <span className="sr-only @md/dash:hidden">{labels.addWallet}</span>
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{dialog.title}</DialogTitle>
          <DialogDescription>{dialog.description}</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-3 py-2">
            <InputBlock
              variant="soft"
              label={dialog.name}
              placeholder={dialog.namePlaceholder}
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <SelectBlock menuAlign="end"
              variant="well"
              aria-label={dialog.currency}
              value={code}
              onChange={setCode}
              options={currencies.map((c) => ({ value: c, label: c }))}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose>{dialog.cancel}</DialogClose>
          <Button
            type="button"
            disabled={name.trim() === ""}
            onClick={confirm}
            className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            {dialog.action}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ==========================================
// DASHBOARD
// ==========================================
/**
 * A wallet overview on a page well: floating top bar, greeting with a date range
 * and an add-wallet dialog, a card face, weekly revenue, an engagement chart with
 * pill bars, a balance line, credit and a payment history. It is its own
 * `@container/dash`; every value arrives through `data`.
 */
export function WalletDashboard({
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
  range: rangeProp,
  defaultRange,
  onRangeChange,
  onDatesChange,
  period: periodProp,
  defaultPeriod,
  onPeriodChange,
  direction: directionProp,
  defaultDirection = "send",
  onDirectionChange,
  onTopAction,
  onUserMenu,
  onOpen,
  onAddWallet,
  imageComponent = "img",
  linkComponent: LinkComponent = "a",
  className,
}: WalletDashboardProps) {
  const { goal, revenue, engagement, balance, credit, history } = data;
  const [activeNav, setActiveNav] = useControllableState(navProp, defaultActiveNav ?? data.nav[0]?.id ?? "", onNavChange);
  const [rangeId, setRangeId] = useControllableState(rangeProp, defaultRange ?? data.ranges[0]?.id ?? "", onRangeChange);
  const [period, setPeriod] = useControllableState(periodProp, defaultPeriod ?? engagement.periods[0]?.id ?? "", onPeriodChange);
  const [direction, setDirection] = useControllableState<WalletDirection>(directionProp, defaultDirection, onDirectionChange);

  const activeRange = data.ranges.find((r) => r.id === rangeId) ?? data.ranges[0];
  // A range typed in on the calendar that is none of the quick ones.
  const [customRange, setCustomRange] = useState<DateRange | null>(null);
  const rangeValue: DateRange =
    customRange ?? (activeRange ? { from: isoDay(activeRange.from), to: isoDay(activeRange.to) } : { from: null, to: null });
  const pickRange = (picked: { from: Date; to: Date }) => {
    const hit = data.ranges.find((r) => isoDay(r.from).getTime() === picked.from.getTime() && isoDay(r.to).getTime() === picked.to.getTime());
    setCustomRange(hit ? null : picked);
    if (hit) setRangeId(hit.id);
    onDatesChange?.(picked);
  };
  const series = engagement.series[period] ?? [];
  const money = (value: number, decimals = 2) => formatCurrency(value, { locale, currency, decimals });
  const initials = data.user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
  const pillSurface = "rounded-full bg-card";
  const people = credit.mandatory.people;
  const visible = credit.mandatory.visible ?? 3;

  return (
    <div className={cn("@container/dash w-full min-w-0 flex-1 p-3 @2xl/dash:p-4", className)}>
      {/* top bar */}
      <div className={cn("flex h-14 items-center gap-2 px-2 @2xl/dash:h-[70px] @2xl/dash:gap-3 @2xl/dash:px-4", pillSurface)}>
        {leading}
        <a href={data.brand.href} className={cn("flex shrink-0 items-center gap-2 text-lg font-semibold tracking-tight text-foreground", FOCUS)}>
          <span aria-hidden className="inline-grid place-items-center">{data.brand.logo}</span>
          <span className="hidden @sm/dash:inline">{data.brand.name}</span>
        </a>

        <PillTrack
          as="nav"
          aria-label={labels.menu}
          hoverClassName="rounded-full bg-foreground/[0.06]"
          activeClassName="rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
          className={cn("mx-auto hidden items-center gap-0.5 rounded-full p-1.5 @3xl/dash:flex", WELL)}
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
                  "relative z-10 inline-flex h-9 cursor-pointer items-center rounded-full px-5 text-[13px] font-medium transition-colors duration-500",
                  SETTLE,
                  FOCUS,
                  active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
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
              <button type="button" aria-label={labels.menu} className={cn("inline-flex h-10 cursor-pointer items-center gap-1.5 px-4 text-[13px] font-medium text-foreground", WELL, FOCUS, "rounded-full")}>
                {data.nav.find((n) => n.id === activeNav)?.label}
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

        <div className="ml-auto flex items-center gap-2 @3xl/dash:ml-0">
          {data.topActions.map((action) => (
            <TopActionMenu key={action.id} id={action.id} label={action.label}>
              <RoundIconButton
                label={action.label}
                tone="well"
                size="md"
                dot={action.dot}
                className={cn("size-10 [&>span]:right-[10px] [&>span]:top-[10px] [&>span]:size-1.5", !action.dot && "hidden @sm/dash:inline-grid")}
                onClick={() => onTopAction?.(action.id)}
              >
                {action.icon}
              </RoundIconButton>
            </TopActionMenu>
          ))}
          <DashboardAccountMenu user={data.user} items={data.userMenu} onSelect={onUserMenu} imageComponent={imageComponent}>
              <button type="button" aria-label={labels.userMenu} className={cn("flex h-10 cursor-pointer items-center gap-1.5 rounded-full", FOCUS)}>
                <span className="inline-grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-primary/15 text-[11px] font-semibold text-primary">
                  {data.user.image
                    ? createElement(imageComponent, { src: data.user.image, alt: "", className: "size-full object-cover" })
                    : initials}
                </span>
                <ChevronDownIcon className="hidden size-3 text-muted-foreground @md/dash:block" />
              </button>
            </DashboardAccountMenu>
        </div>
      </div>

      {/* greeting row */}
      <div className="mb-4 mt-5 flex flex-wrap items-center justify-between gap-3 @2xl/dash:mb-6 @2xl/dash:mt-8">
        <h1 className="text-[28px] font-medium leading-tight tracking-tight text-foreground @2xl/dash:text-[38px]">
          {data.greeting.lead} <span className="text-muted-foreground">{data.greeting.name}</span>
        </h1>
        <div className="flex items-center gap-2">
          <div aria-label={labels.dateRange} className="h-10 w-[15.5rem] shrink-0">
            <DateRangePicker
              months={1}
              locale={locale}
              placeholder={labels.dateRange}
              value={rangeValue}
              onChange={setCustomRange}
              onComplete={pickRange}
              className="[&_.h-14]:h-10 [&_.ui-dp[data-state=closed]]:w-full! [&_.ui-dp]:p-0 [&_.ui-dp>button]:h-10 [&_.ui-dp>button]:bg-card [&_.ui-dp>button]:text-[13px] [&_.ui-dp>button>span:first-child]:shadow-none"
            />
          </div>
          <AddWalletDialog labels={labels} currencies={data.currencies} onCreate={(wallet) => onAddWallet?.(wallet)} />
        </div>
      </div>

      <div className="grid items-stretch gap-5 @3xl/dash:grid-cols-[minmax(0,1fr)_13.5rem] @4xl/dash:grid-cols-[minmax(0,1fr)_15rem] @5xl/dash:grid-cols-[minmax(0,1fr)_17.75rem]">
        {/* left: goal, revenue, engagement, history */}
        <div className="grid min-w-0 gap-5 @2xl/dash:grid-cols-[minmax(0,263fr)_minmax(0,444fr)] @2xl/dash:gap-y-4">
          <DashCard
            className={CARD}
            title={goal.title}
            subtitle={goal.subtitle}
            loading={loading}
            error={errors?.goal}
            bodyMinHeight={168}
            action={<OpenButton label={`${labels.open}: ${goal.title}`} onClick={() => onOpen?.("goal")} />}
          >
            <CreditCard
              tone={goal.card.tone ?? "primary"}
              title={goal.card.title}
              amount={<span className="tabular-nums">{money(goal.card.amount)}</span>}
              number={goal.card.number}
              expiry={goal.card.expiry}
              brand={goal.card.brand}
              network={goal.card.network}
              className="w-full"
            />
          </DashCard>

          <DashCard
            className={cn(CARD, "@2xl/dash:row-span-2 @2xl/dash:row-start-1 @2xl/dash:col-start-2")}
            icon={<IconChip tone="well" size="md">{engagement.icon}</IconChip>}
            title={engagement.title}
            loading={loading}
            error={errors?.engagement}
            empty={series.length === 0}
            bodyMinHeight={258}
            action={
              <>
                <SegmentedTabs
                  label={labels.period}
                  options={engagement.periods}
                  value={period}
                  onChange={setPeriod}
                  className="[&_button]:text-[11px]"
                />
                <OpenButton label={`${labels.open}: ${engagement.title}`} onClick={() => onOpen?.("engagement")} />
              </>
            }
          >
            <HatchedBarChart
              key={period}
              data={series}
              height={240}
              ticks={5}
              shape="pill"
              defaultActiveIndex={engagement.activeIndex ?? null}
              ariaLabel={labels.engagementChart}
              formatAxis={(value) => formatNumber(value, { locale, compact: true })}
              formatValue={(value) => formatNumber(value, { locale })}
              renderTag={(datum) => {
                const change = (datum as WalletEngagementDatum).change;
                return change === undefined ? null : formatPercent(change, { locale, signDisplay: "always" });
              }}
            />
          </DashCard>

          <DashCard className={CARD} loading={loading} error={errors?.revenue} bodyMinHeight={48}>
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="text-[11px] text-muted-foreground">{revenue.label}</p>
                <p className="truncate text-[22px] font-medium leading-8 tracking-tight tabular-nums text-foreground @sm:text-[26px]">
                  {revenue.value > 0 ? "+" : ""}
                  {formatNumber(revenue.value, { locale })} {revenue.unit}
                </p>
              </div>
              <ChangeChip change={revenue.change} locale={locale} />
            </div>
          </DashCard>

          <DashCard
            className={cn(CARD, "min-w-0 @2xl/dash:col-span-2")}
            as="h2"
            title={history.title}
            subtitle={history.subtitle}
            loading={loading}
            error={errors?.history}
            empty={history.rows.length === 0}
            emptyLabel={labels.emptyHistory}
            padded={false}
            bodyMinHeight={150}
            action={<OpenButton label={`${labels.open}: ${history.title}`} onClick={() => onOpen?.("history")} />}
          >
            <div className="px-3 @md:px-4">
              <div className="[overflow-x:auto] [overflow-y:hidden] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <table className="w-full min-w-[34rem] table-fixed border-separate border-spacing-0 text-left">
                  <thead>
                    <tr>
                      {(
                        [
                          ["name", history.columns.name, "w-[30%]"],
                          ["date", history.columns.date, "w-[18%]"],
                          ["time", history.columns.time, "w-[14%]"],
                          ["status", history.columns.status, "w-[18%]"],
                          ["amount", history.columns.amount, "w-[20%]"],
                        ] as const
                      ).map(([key, text, width]) => (
                        <th key={key} scope="col" className={cn("px-3 pb-2 text-[11px] font-normal text-muted-foreground", width)}>
                          {text}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {history.rows.map((row) => {
                      const cell = cn("px-3 py-1.5 text-xs text-foreground", row.highlighted && "bg-muted/60");
                      return (
                        <tr key={row.id}>
                          <td className={cn(cell, "rounded-l-xl")}>
                            <span className="flex min-w-0 items-center gap-2.5">
                              <span aria-hidden className="inline-grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-muted/60 [&_svg]:size-5">
                                {row.logo}
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-[13px] font-medium leading-4">{row.name}</span>
                                <span className="block text-[9px] leading-3 tabular-nums text-primary">
                                  {formatPercent(row.change, { locale, decimals: 2, signDisplay: "always" })}
                                </span>
                              </span>
                            </span>
                          </td>
                          <td className={cn(cell, "whitespace-nowrap tabular-nums")}>
                            {formatDate(row.at, locale, { day: "numeric", month: "short", year: "numeric" })}
                          </td>
                          <td className={cn(cell, "whitespace-nowrap tabular-nums")}>
                            {formatDate(row.at, locale, { hour: "2-digit", minute: "2-digit" })}
                          </td>
                          <td className={cell}>
                            <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full py-0.5", row.highlighted && "bg-card px-2.5")}>
                              <span aria-hidden className={cn("size-1.5 rounded-full", STATUS_DOT[row.status])} />
                              {row.statusLabel}
                            </span>
                          </td>
                          <td className={cn(cell, "whitespace-nowrap rounded-r-xl tabular-nums")}>
                            {formatNumber(row.amount, { locale, decimals: 2 })} {currency}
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

        {/* right: balance, credit */}
        <div className="flex min-w-0 flex-col gap-5">
          <DashCard
            className={CARD}
            title={balance.title}
            subtitle={balance.subtitle}
            loading={loading}
            error={errors?.balance}
            bodyMinHeight={190}
            action={<OpenButton label={`${labels.open}: ${balance.title}`} onClick={() => onOpen?.("balance")} />}
          >
            <p className="text-center text-[11px] text-muted-foreground">{balance.label}</p>
            <p className="mb-2 text-center text-[26px] font-medium leading-9 tracking-tight tabular-nums text-foreground">
              <Money value={balance.value} locale={locale} currency={currency} decimals={2} decimalClassName="text-muted-foreground" />
            </p>
            <div className="-mx-4 @md:-mx-5 @2xl:-mx-6">
              <AreaLineChart
                values={balance.series.values}
                labels={balance.series.labels}
                height={112}
                ariaLabel={labels.balanceChart}
                formatValue={(value) => money(value, 0)}
              />
            </div>
            <PillTrack
              role="radiogroup"
              aria-label={labels.direction}
              hoverClassName="rounded-full bg-foreground/[0.06]"
              activeClassName="rounded-full bg-primary"
              className={cn("mx-auto mt-1 flex w-fit items-center gap-1 rounded-full p-1", WELL)}
            >
              {(
                [
                  ["send", labels.send, <ArrowUpIcon key="u" />],
                  ["receive", labels.receive, <ArrowDownIcon key="d" />],
                ] as const
              ).map(([id, text, icon]) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  data-pill=""
                  data-active={direction === id}
                  aria-checked={direction === id}
                  onClick={() => setDirection(id)}
                  className={cn(
                    "relative z-10 inline-flex h-9 min-w-[5.5rem] cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 text-[11px] font-medium transition-[color,transform] duration-500 active:scale-[0.98] motion-reduce:transition-none [&_svg]:size-3",
                    SETTLE,
                    FOCUS,
                    direction === id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {text}
                  {icon}
                </button>
              ))}
            </PillTrack>
          </DashCard>

          <DashCard
            className={cn(CARD, "flex-1")}
            icon={<IconChip tone="well" size="md">{credit.icon}</IconChip>}
            title={credit.title}
            subtitle={credit.subtitle}
            loading={loading}
            error={errors?.credit}
            bodyMinHeight={210}
          >
            <div className="mb-4 flex items-center gap-2">
              <p className="text-[30px] font-medium leading-10 tracking-tight tabular-nums text-foreground">
                <Money value={credit.value} locale={locale} currency={currency} decimals={2} decimalClassName="text-muted-foreground" />
              </p>
              <ChangeChip change={credit.change} locale={locale} />
            </div>
            <div className={cn("rounded-2xl p-3.5", WELL)}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-foreground">{credit.mandatory.title}</p>
                  <p className="truncate text-[11px] text-muted-foreground">{credit.mandatory.subtitle}</p>
                </div>
                <OpenButton label={`${labels.open}: ${credit.mandatory.title}`} onClick={() => onOpen?.("credit")} />
              </div>
              <div className="mt-3 flex items-center">
                <AvatarStack avatars={people.slice(0, visible)} size="lg" variant="zoom" className="m-0 p-0" />
                {people.length > visible ? (
                  <span className="relative -ml-3 inline-grid size-11 place-items-center rounded-full bg-primary text-xs font-medium text-primary-foreground ring-2 ring-muted">
                    +{people.length - visible}
                  </span>
                ) : null}
              </div>
            </div>
          </DashCard>
        </div>
      </div>
    </div>
  );
}
