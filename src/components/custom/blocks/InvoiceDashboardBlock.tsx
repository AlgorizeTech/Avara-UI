"use client";

import { type MutableRefObject, type ReactNode, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  ArrowUpRightIcon,
  ChevronDownIcon,
  ClockIcon,
  MenuIcon,
  PlusIcon,
  SearchIcon,
} from "@/components/custom/ui/animated-icons";
import { SegmentedTabs, type TabOption } from "@/components/custom/ui/chart-kit";
import { PillTrack } from "@/components/custom/ui/pill-track";
import {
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
import { TD, TH, TableAction, TableBadge, TableCheckbox, TableSortButton, type TableBadgeTone } from "@/components/custom/ui/table-parts";
import { DEFAULT_ACCOUNT_ITEMS, DashboardAccountMenu, DashboardNotifications, DashboardSearch } from "@/components/custom/ui/dashboard-menus";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";
import { AvatarStack, type StackAvatar } from "./AvatarStackBlock";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./CollapsibleBlock";
import { Dialog, DialogBody, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "./DialogBlock";
import { InputBlock } from "./InputBlock";
import { Kbd } from "./KbdBlock";
import { Popover, PopoverContent, PopoverItem, PopoverList, PopoverTrigger } from "./PopoverBlock";
import { SelectBlock } from "./SelectBlock";
import { Tabs } from "./Tabs";

// ==========================================
// DATA TYPES
// ==========================================
export interface InvoiceNavItem {
  id: string;
  label: string;
}

export interface InvoiceUser {
  name: string;
  /** Photo URL. Without one the initials show. */
  image?: string;
}

export interface InvoiceStat {
  id: string;
  label: string;
  value: number;
  icon: ReactNode;
  /** Signed percent against the last period. Negative shows the down tone. */
  delta: number;
  deltaCaption: string;
}

export interface InvoiceCurrency {
  /** Currency code, for example `USD`. Also the pill label. */
  code: string;
  total: number;
  /** Signed percent against the last period. */
  delta: number;
  series: HatchedBarDatum[];
  /** Value of the dashed line. */
  average?: number;
  /** Bar highlighted at first. */
  activeIndex?: number;
}

export interface InvoiceBalances {
  title: string;
  deltaCaption: string;
  /** The first `visibleCurrencies` are pills; the rest sit in the More menu. */
  currencies: InvoiceCurrency[];
}

export interface InvoiceReminder {
  id: string;
  name: string;
  email: string;
  image?: string;
  message: string;
  /** Relative time text, for example `1 hours ago`. */
  timeLabel: string;
  /** A red dot before the row. */
  unread?: boolean;
}

export interface InvoiceGeneratorTab {
  id: string;
  label: string;
  /** `prompt` is a text area with a word counter; `file` is a file picker. */
  kind: "prompt" | "file";
  placeholder: string;
}

export interface InvoiceTemplate {
  id: string;
  title: string;
  /** Usage line, for example `used by 1000 user`. */
  usage: string;
  imageSrc: string;
  imageAlt: string;
}

export type InvoiceStatus = "due" | "paid" | "overdue";

export interface InvoiceRow {
  id: string;
  number: string;
  client: InvoiceUser & { id: string };
  /** ISO date, `2025-06-27`. */
  date: string;
  amount: number;
  status: InvoiceStatus;
  statusLabel: string;
}

export interface InvoiceTable {
  title: string;
  columns: { number: string; client: string; date: string; amount: string; status: string; action: string };
  rows: InvoiceRow[];
  clients: { value: string; label: string }[];
  statuses: { value: string; label: string }[];
  dates: { value: string; label: string }[];
}

export interface InvoiceDashboardData {
  brand: { name: string; logo: ReactNode };
  nav: InvoiceNavItem[];
  user: InvoiceUser;
  greeting: string;
  dateLine: string;
  stats: InvoiceStat[];
  collaborators: StackAvatar[];
  balances: InvoiceBalances;
  reminders: { title: string; items: InvoiceReminder[] };
  generator: { title: string; tabs: InvoiceGeneratorTab[]; maxWords: number };
  templates: { title: string; items: InvoiceTemplate[] };
  invoices: InvoiceTable;
}

export interface InvoiceLabels {
  navigation: string;
  openMenu: string;
  search: string;
  settings: string;
  notifications: string;
  profile: string;
  dateRange: string;
  more: string;
  openDetails: string;
  seeDetail: string;
  expand: string;
  generate: string;
  wordsSuffix: string;
  chooseFile: string;
  useTemplate: string;
  allClients: string;
  allStatuses: string;
  allDates: string;
  filterClient: string;
  filterStatus: string;
  filterDate: string;
  selectAll: string;
  selectRow: string;
  edit: string;
  remove: string;
  emptyInvoices: string;
  balanceChart: string;
  createTitle: string;
  createDescription: string;
  createClient: string;
  createAmount: string;
  createSubmit: string;
  createCancel: string;
  /** Names of the three round buttons beside the date range. */
  views: string;
  share: string;
  refresh: string;
  add: string;
}

export type InvoiceRegion = "balances" | "reminders" | "generator" | "templates" | "invoices";

export interface InvoiceNewDraft {
  client: string;
  amount: number;
}

type SortKey = "number" | "client" | "date" | "amount" | "status";

export interface InvoiceDashboardProps {
  data: InvoiceDashboardData;
  labels: InvoiceLabels;
  /** BCP 47 tag used for every number and date. */
  locale?: string;
  /** Shows skeletons in the card bodies. */
  loading?: boolean;
  /** A failed region: replaces its body with an alert. */
  errors?: Partial<Record<InvoiceRegion, string>>;
  /** Icons for the top bar and the control row. */
  icons: {
    settings: ReactNode;
    notifications: ReactNode;
    views: ReactNode;
    share: ReactNode;
    refresh: ReactNode;
    edit: ReactNode;
    remove: ReactNode;
    generate: ReactNode;
  };
  /** Shows the unread dot on the bell. */
  unreadNotifications?: boolean;
  /** `<img>` by default; pass your framework's image component. */
  imageComponent?: (props: { src: string; alt: string; className?: string }) => ReactNode;
  /** The current top-bar item. Navigation goes through `onNavigate`. */
  activeNav?: string;
  defaultActiveNav?: string;
  onNavigate?: (id: string) => void;
  /** ISO dates, `2025-06-01`. Uncontrolled from `defaultRange`. */
  defaultRange?: { from: string; to: string };
  onRangeChange?: (range: { from: Date; to: Date }) => void;
  currency?: string;
  defaultCurrency?: string;
  onCurrencyChange?: (code: string) => void;
  /** Currency pills shown before the rest fold into More. Default 4. */
  visibleCurrencies?: number;
  onBarSelect?: (index: number | null) => void;
  onReminderOpen?: (id: string) => void;
  onGenerate?: (input: { tab: string; text: string; file?: File }) => void;
  onTemplateUse?: (id: string) => void;
  onTopAction?: (id: "settings" | "notifications" | "profile") => void;
  /** The account menu's chosen entry: `profile`, `billing`, `settings` or `logout`. */
  onUserMenu?: (id: string) => void;
  onControl?: (id: "views" | "share" | "refresh") => void;
  onCreate?: (draft: InvoiceNewDraft) => void;
  onRowAction?: (action: "edit" | "remove", id: string) => void;
  onBalanceOpen?: () => void;
  /** Filters, controlled or uncontrolled. `all` means no filter. */
  filters?: { client: string; status: string; date: string };
  defaultFilters?: { client: string; status: string; date: string };
  onFilterChange?: (filters: { client: string; status: string; date: string }) => void;
  selectedIds?: string[];
  defaultSelectedIds?: string[];
  onSelectionChange?: (ids: string[]) => void;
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

/** Roomy below 768 px of dashboard width; the reference density from there up. */
const CARD =
  "rounded-[14px] @3xl/inv:rounded-xl @3xl/inv:[&>div]:py-[13px] @3xl/inv:[&>div>header]:mb-2 @3xl/inv:[&>div>header]:px-[13px] @3xl/inv:[&>div>div]:px-[13px] @3xl/inv:[&_h2]:text-[13.5px] @3xl/inv:[&_h2]:font-medium @3xl/inv:[&_h2]:tracking-tight";

const STATUS_TONE: Record<InvoiceStatus, TableBadgeTone> = { due: "warning", paid: "success", overdue: "danger" };

const defaultImage: NonNullable<InvoiceDashboardProps["imageComponent"]> = ({ src, alt, className }) => (
  <img src={src} alt={alt} className={className} />
);

/** A round photo, or the initials on a quiet fill when there is none. */
function Face({
  user,
  size,
  image: Img,
}: {
  user: InvoiceUser;
  size: string;
  image: NonNullable<InvoiceDashboardProps["imageComponent"]>;
}) {
  const initials = user.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return user.image ? (
    <Img src={user.image} alt="" className={cn("shrink-0 rounded-full object-cover", size)} />
  ) : (
    <span aria-hidden className={cn("grid shrink-0 place-items-center rounded-full bg-primary/15 text-[10px] font-semibold text-primary", size)}>
      {initials}
    </span>
  );
}

const toDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, (m ?? 1) - 1, d ?? 1);
};

function Delta({ value, caption, locale }: { value: number; caption: string; locale?: string }) {
  const down = value < 0;
  return (
    <span className="inline-flex items-start gap-1 text-[10px] leading-3 @3xl/inv:text-[8.5px] @3xl/inv:leading-[10px]">
      <span className={cn("inline-flex items-center gap-0.5 font-medium", down ? "text-destructive" : "text-emerald-600 dark:text-emerald-400")}>
        <svg aria-hidden viewBox="0 0 12 12" className={cn("size-2.5", down && "rotate-90")} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 9 9 3M4.5 3H9v4.5" />
        </svg>
        {formatPercent(Math.abs(value), { locale, decimals: 0 })}
      </span>
      <span className="text-muted-foreground">{caption}</span>
    </span>
  );
}

// ==========================================
// DASHBOARD
// ==========================================
/**
 * An invoicing home: a top bar with navigation that folds into a menu, a greeting
 * with three stats, a currency balance chart, an expandable reminder list, an
 * invoice generator, template cards and a sortable, filterable invoice table.
 * Every figure arrives in `data`; it sizes to its own width.
 */
export function InvoiceDashboard({
  data,
  labels,
  locale,
  loading = false,
  errors,
  icons,
  unreadNotifications = false,
  imageComponent: Img = defaultImage,
  activeNav: navProp,
  defaultActiveNav,
  onNavigate,
  defaultRange,
  onRangeChange,
  currency: currencyProp,
  defaultCurrency,
  onCurrencyChange,
  visibleCurrencies = 4,
  onBarSelect,
  onReminderOpen,
  onGenerate,
  onTemplateUse,
  onTopAction,
  onUserMenu,
  onControl,
  onCreate,
  onRowAction,
  onBalanceOpen,
  filters: filtersProp,
  defaultFilters,
  onFilterChange,
  selectedIds: selectedProp,
  defaultSelectedIds,
  onSelectionChange,
  leading,
  className,
}: InvoiceDashboardProps) {
  const { balances, reminders, generator, templates, invoices } = data;
  const [nav, setNav] = useControllableState(navProp, defaultNavOrFirst(defaultActiveNav, data.nav), onNavigate);
  const [code, setCode] = useControllableState(currencyProp, defaultCurrency ?? balances.currencies[0]?.code ?? "", onCurrencyChange);
  const [filters, setFilters] = useControllableState(
    filtersProp,
    defaultFilters ?? { client: "all", status: "all", date: "all" },
    onFilterChange,
  );
  const [selected, setSelected] = useControllableState<string[]>(selectedProp, defaultSelectedIds ?? [], onSelectionChange);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: SortKey; dir: "asc" | "desc" } | null>(null);
  const [createOpen, setCreateOpen] = useState(false);
  const [draft, setDraft] = useState({ client: "", amount: "" });
  const [genTab, setGenTab] = useState(generator.tabs[0]?.id ?? "");
  const [texts, setTexts] = useState<Record<string, string>>({});
  const [file, setFile] = useState<File | undefined>();
  const plusRef = useRef<HTMLElement | null>(null);
  const [range, setRange] = useState<DateRange>(
    defaultRange ? { from: toDate(defaultRange.from), to: toDate(defaultRange.to) } : { from: null, to: null },
  );

  const current = balances.currencies.find((c) => c.code === code) ?? balances.currencies[0];
  const pills = balances.currencies.slice(0, visibleCurrencies);
  const more = balances.currencies.slice(visibleCurrencies);
  const pillOptions: TabOption[] = pills.map((c) => ({ id: c.code, label: c.code }));

  const rows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const list = invoices.rows.filter(
      (row) =>
        (filters.client === "all" || row.client.id === filters.client) &&
        (filters.status === "all" || row.status === filters.status) &&
        (filters.date === "all" || row.date === filters.date) &&
        (!needle || row.number.toLowerCase().includes(needle) || row.client.name.toLowerCase().includes(needle)),
    );
    if (!sort) return list;
    const dir = sort.dir === "asc" ? 1 : -1;
    const pick = (row: InvoiceRow) =>
      sort.key === "client" ? row.client.name : sort.key === "amount" ? row.amount : row[sort.key];
    return [...list].sort((a, b) => {
      const x = pick(a);
      const y = pick(b);
      return (x < y ? -1 : x > y ? 1 : 0) * dir;
    });
  }, [invoices.rows, filters, query, sort]);

  const ids = rows.map((row) => row.id);
  const allSelected = ids.length > 0 && ids.every((id) => selected.includes(id));
  const someSelected = ids.some((id) => selected.includes(id));
  const toggleAll = () => setSelected(allSelected ? selected.filter((id) => !ids.includes(id)) : Array.from(new Set([...selected, ...ids])));
  const toggleRow = (id: string) => setSelected(selected.includes(id) ? selected.filter((x) => x !== id) : [...selected, id]);
  const sortBy = (key: SortKey) =>
    setSort((prev) => (prev?.key === key ? (prev.dir === "asc" ? { key, dir: "desc" } : null) : { key, dir: "asc" }));
  const dirOf = (key: SortKey) => (sort?.key === key ? sort.dir : null);

  const tab = generator.tabs.find((t) => t.id === genTab) ?? generator.tabs[0];
  const text = texts[genTab] ?? "";
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  const withOption = (all: string, options: { value: string; label: string }[]) => [{ value: "all", label: all }, ...options];

  const submitDraft = () => {
    const amount = Number(draft.amount);
    if (!draft.client.trim() || !Number.isFinite(amount) || amount <= 0) return;
    onCreate?.({ client: draft.client.trim(), amount });
    setDraft({ client: "", amount: "" });
    setCreateOpen(false);
  };

  const navButton = (item: InvoiceNavItem) => (
    <button
      key={item.id}
      type="button"
      data-pill=""
      data-active={nav === item.id}
      aria-current={nav === item.id ? "page" : undefined}
      onClick={() => setNav(item.id)}
      className={cn(
        "relative z-10 h-8 cursor-pointer rounded-full px-3.5 text-[11px] font-medium transition-colors duration-500 @4xl/inv:h-[30px] @4xl/inv:px-[17px] @4xl/inv:text-[10.5px]",
        SETTLE,
        FOCUS,
        nav === item.id ? "text-primary-foreground" : "text-foreground",
      )}
    >
      {item.label}
    </button>
  );

  const roundSm = "@3xl/inv:size-8 @3xl/inv:[&_svg:not([class*='size-'])]:size-3.5";

  return (
    <div className={cn("@container/inv w-full min-w-0 flex-1", className)}>
      <div className={cn("rounded-[1.1rem] p-3 @3xl/inv:rounded-xl @3xl/inv:px-[8px] @3xl/inv:pb-[14px] @3xl/inv:pt-[14px]", WELL)}>
        {/* top bar */}
        <header className="flex items-center gap-2 @3xl/inv:gap-3 @3xl/inv:px-[6px]">
          {leading}
          <div className="flex shrink-0 items-center gap-2 text-foreground">
            {data.brand.logo}
            <span className="text-base font-semibold tracking-tight @3xl/inv:text-[15px]">{data.brand.name}</span>
          </div>
          <PillTrack
            as="nav"
            aria-label={labels.navigation}
            hoverClassName="rounded-full bg-foreground/[0.06]"
            activeClassName="rounded-full bg-primary"
            className="ml-3 hidden flex-1 items-center gap-0.5 @3xl/inv:flex"
          >
            {data.nav.map(navButton)}
          </PillTrack>
          <div className="ml-auto flex items-center gap-2 @3xl/inv:ml-0 @3xl/inv:gap-[10px]">
            <DashboardSearch label={labels.search}>
              {({ open, ref }) => (
                <button
                  ref={ref as MutableRefObject<HTMLButtonElement | null>}
                  type="button"
                  onClick={open}
                  aria-label={labels.search}
                  className={cn(
                    "hidden h-8 min-w-0 cursor-pointer items-center gap-2 rounded-full bg-card px-3 text-left text-[10px] shadow-[0_1px_2px_rgba(0,0,0,0.04)] @xl/inv:flex @3xl/inv:w-[196px]",
                    FOCUS,
                  )}
                >
                  <SearchIcon className="size-3.5 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1 truncate text-muted-foreground">{labels.search}</span>
                  <Kbd size="sm" className="hidden @3xl/inv:inline-flex">⌘</Kbd>
                  <Kbd size="sm" className="hidden @3xl/inv:inline-flex">F</Kbd>
                </button>
              )}
            </DashboardSearch>
            <RoundIconButton label={labels.settings} tone="well" className={roundSm} onClick={() => onTopAction?.("settings")}>
              {icons.settings}
            </RoundIconButton>
            <DashboardNotifications title={labels.notifications}>
              <RoundIconButton label={labels.notifications} tone="well" dot={unreadNotifications} className={roundSm} onClick={() => onTopAction?.("notifications")}>
                {icons.notifications}
              </RoundIconButton>
            </DashboardNotifications>
            <DashboardAccountMenu user={data.user} items={DEFAULT_ACCOUNT_ITEMS} onSelect={onUserMenu} imageComponent={Img}>
              <button
                type="button"
                aria-label={labels.profile}
                onClick={() => onTopAction?.("profile")}
                className={cn("cursor-pointer rounded-full", FOCUS)}
              >
                <Face user={data.user} size="size-8 @3xl/inv:size-[27px]" image={Img} />
              </button>
            </DashboardAccountMenu>
            <div className="@3xl/inv:hidden">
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

        {/* greeting and stats */}
        <div className="mt-4 flex flex-col gap-4 @3xl/inv:mt-[18px] @3xl/inv:flex-row @3xl/inv:items-center @3xl/inv:justify-between @3xl/inv:px-[6px]">
          <div className="min-w-0 @3xl/inv:shrink-0">
            <h1 className="truncate @3xl/inv:overflow-visible text-2xl font-semibold leading-8 tracking-tight text-foreground @3xl/inv:text-[21px] @3xl/inv:leading-7">
              {data.greeting}
            </h1>
            <p className="truncate text-xs text-muted-foreground @3xl/inv:text-[9px] @3xl/inv:leading-[13px]">{data.dateLine}</p>
          </div>
          <ul className="grid gap-3 @xl/inv:grid-cols-3 @3xl/inv:flex @3xl/inv:gap-[22px]">
            {data.stats.map((stat) => (
              <li key={stat.id} className="flex items-center gap-3 @3xl/inv:gap-[10px]">
                <IconChip tone="card" size="lg" shape="rounded" className="text-primary @3xl/inv:size-[42px] @3xl/inv:rounded-xl">
                  {stat.icon}
                </IconChip>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground @3xl/inv:text-[9px] @3xl/inv:leading-[12px]">{stat.label}</p>
                  <div className="flex items-end gap-1.5">
                    <Money
                      value={stat.value}
                      currency="USD"
                      locale={locale}
                      decimals={2}
                      mutedDecimals={false}
                      className="text-lg font-semibold tracking-tight text-foreground @3xl/inv:text-[16px] @3xl/inv:leading-5"
                    />
                    <Delta value={stat.delta} caption={stat.deltaCaption} locale={locale} />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* control row */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 @3xl/inv:mt-[16px] @3xl/inv:px-[6px]">
          <div aria-label={labels.dateRange} className="h-8 w-[212px] shrink-0">
            <DateRangePicker
              months={1}
              locale={locale}
              placeholder={labels.dateRange}
              value={range}
              onChange={setRange}
              onComplete={onRangeChange}
              className="[&_.h-14]:h-8 [&_.ui-dp[data-state=closed]]:w-full! [&_.ui-dp]:p-0 [&_.ui-dp>button]:h-8 [&_.ui-dp>button]:gap-1.5 [&_.ui-dp>button]:bg-card [&_.ui-dp>button]:p-[3px] [&_.ui-dp>button]:pr-2.5 [&_.ui-dp>button]:text-[10px] [&_.ui-dp>button>span:first-child]:size-[26px] [&_.ui-dp>button>span:first-child]:shadow-none [&_.ui-dp>button_svg]:size-3.5"
            />
          </div>
          <div className="flex items-center gap-2 @3xl/inv:gap-[10px]">
            <div className="flex h-8 items-center [&>*]:max-h-8"><AvatarStack avatars={data.collaborators} size="sm" max={3} showTooltip={false} /></div>
            <span aria-hidden className="mx-1 hidden h-6 w-px bg-border @3xl/inv:block" />
            {(
              [
                ["views", labels.views, icons.views],
                ["share", labels.share, icons.share],
                ["refresh", labels.refresh, icons.refresh],
              ] as const
            ).map(([id, label, icon]) => (
              <RoundIconButton key={id} label={label} tone="card" className={roundSm} onClick={() => onControl?.(id)}>
                {icon}
              </RoundIconButton>
            ))}
            <RoundIconButton
              ref={plusRef as React.Ref<HTMLButtonElement>}
              label={labels.add}
              tone="primary"
              className={roundSm}
              onClick={() => setCreateOpen(true)}
            >
              <PlusIcon />
            </RoundIconButton>
          </div>
        </div>

        {/* regions */}
        <div className="mt-3 grid grid-cols-1 gap-3 @xl/inv:grid-cols-2 @3xl/inv:mt-[10px] @3xl/inv:grid-cols-[2.05fr_1fr_1fr] @3xl/inv:gap-x-[12px] @3xl/inv:gap-y-[12px]">
          {/* current balances */}
          <DashCard
            as="h2"
            className={cn(CARD, "@xl/inv:col-span-2 @3xl/inv:col-span-1")}
            title={balances.title}
            loading={loading}
            error={errors?.balances}
            empty={!current}
            bodyMinHeight={220}
            action={
              <RoundIconButton
                label={`${labels.openDetails}: ${balances.title}`}
                tone="well"
                className="@3xl/inv:size-[28px] @3xl/inv:[&_svg:not([class*='size-'])]:size-3"
                onClick={onBalanceOpen}
              >
                <ArrowUpRightIcon />
              </RoundIconButton>
            }
          >
            {current ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                  <div className="min-w-0">
                    <p className="flex items-baseline gap-1.5 text-foreground">
                      <span className="text-[34px] font-semibold leading-10 tracking-tight tabular-nums @3xl/inv:text-[31px]">
                        {formatNumber(current.total, { locale, decimals: 2 })}
                      </span>
                      <span className="text-xs text-muted-foreground">{current.code}</span>
                    </p>
                    <Delta value={current.delta} caption={balances.deltaCaption} locale={locale} />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <SegmentedTabs label={balances.title} options={pillOptions} value={code} onChange={setCode} className="[&_button]:h-6 [&_button]:px-2.5 [&_button]:text-[10px]" />
                    {more.length ? (
                      <Popover>
                        <PopoverTrigger>
                          <button
                            type="button"
                            className={cn("inline-flex h-7 cursor-pointer items-center gap-1 rounded-full px-2.5 text-[10px] text-foreground", WELL, FOCUS)}
                          >
                            {labels.more}
                            <ChevronDownIcon className="size-3" />
                          </button>
                        </PopoverTrigger>
                        <PopoverContent align="end" portal className="w-52">
                          <PopoverList>
                            {more.map((c) => (
                              <PopoverItem key={c.code} compact label={c.code} onClick={() => setCode(c.code)} />
                            ))}
                          </PopoverList>
                        </PopoverContent>
                      </Popover>
                    ) : null}
                  </div>
                </div>
                <HatchedBarChart
                  key={current.code}
                  data={current.series}
                  height={150}
                  ticks={3}
                  tone="muted"
                  shape="rounded"
                  average={current.average}
                  averageLabel={current.average !== undefined ? formatNumber(current.average, { locale, compact: true }) : undefined}
                  defaultActiveIndex={current.activeIndex ?? null}
                  onActiveChange={onBarSelect}
                  ariaLabel={labels.balanceChart}
                  formatAxis={(value) => `$${formatNumber(value, { locale, compact: true })}`}
                  formatValue={(value) => formatCurrency(value, { locale, currency: current.code, decimals: 2 })}
                  renderTag={() => null}
                  tooltipRows={(datum) => [{ label: datum.fullLabel ?? datum.label, value: formatCurrency(datum.value, { locale, currency: current.code, decimals: 2 }) }]}
                  className="mt-3"
                />
              </>
            ) : null}
          </DashCard>

          {/* email reminders */}
          <DashCard
            as="h2"
            className={cn(CARD, "@xl/inv:col-span-1")}
            title={reminders.title}
            loading={loading}
            error={errors?.reminders}
            empty={reminders.items.length === 0}
            bodyMinHeight={220}
            action={
              <RoundIconButton
                label={`${labels.openDetails}: ${reminders.title}`}
                tone="well"
                className="@3xl/inv:size-[28px] @3xl/inv:[&_svg:not([class*='size-'])]:size-3"
              >
                <ArrowUpRightIcon />
              </RoundIconButton>
            }
          >
            <ul className="flex flex-col gap-1">
              {reminders.items.map((item, index) => (
                <li key={item.id}>
                  <Collapsible defaultOpen={index === 0}>
                    <CollapsibleTrigger
                      aria-label={`${labels.expand}: ${item.name}`}
                      className="w-full gap-2 rounded-xl p-0 py-2 text-left"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", item.unread ? "bg-destructive" : "bg-transparent")} />
                        <Face user={{ name: item.name, image: item.image }} size="size-8 @3xl/inv:size-[26px]" image={Img} />
                        <span className="min-w-0">
                          <span className="block truncate text-[13px] font-medium text-foreground @3xl/inv:text-[10px] @3xl/inv:leading-[13px]">{item.name}</span>
                          <span className="block truncate text-[11px] text-muted-foreground @3xl/inv:text-[8.5px] @3xl/inv:leading-[11px]">{item.email}</span>
                        </span>
                      </span>
                      <ChevronDownIcon className="size-3.5 shrink-0 text-muted-foreground transition-transform duration-500 group-data-[state=open]:rotate-180" />
                    </CollapsibleTrigger>
                    <CollapsibleContent>
                      <div className="pb-2 pl-[18px]">
                        <p className="text-[11px] leading-4 text-muted-foreground @3xl/inv:text-[8.5px] @3xl/inv:leading-[12px]">{item.message}</p>
                        <div className="mt-2 flex items-center justify-between gap-2 text-[10px] text-muted-foreground @3xl/inv:text-[8px]">
                          <span className="inline-flex items-center gap-1">
                            <ClockIcon className="size-3" />
                            {item.timeLabel}
                          </span>
                          <button
                            type="button"
                            onClick={() => onReminderOpen?.(item.id)}
                            className={cn("cursor-pointer rounded-full px-1 font-medium text-foreground", FOCUS)}
                          >
                            {labels.seeDetail}
                          </button>
                        </div>
                      </div>
                    </CollapsibleContent>
                  </Collapsible>
                </li>
              ))}
            </ul>
          </DashCard>

          {/* generator and templates */}
          <div className="flex flex-col gap-3 @xl/inv:col-span-2 @xl/inv:grid @xl/inv:grid-cols-2 @3xl/inv:col-span-1 @3xl/inv:row-span-2 @3xl/inv:flex @3xl/inv:gap-[12px]">
            <DashCard
              as="h2"
              className={CARD}
              title={generator.title}
              loading={loading}
              error={errors?.generator}
              bodyMinHeight={150}
              action={
                <RoundIconButton
                  label={`${labels.openDetails}: ${generator.title}`}
                  tone="well"
                  className="@3xl/inv:size-[28px] @3xl/inv:[&_svg:not([class*='size-'])]:size-3"
                >
                  <ArrowUpRightIcon />
                </RoundIconButton>
              }
            >
              <Tabs
                variant="pill"
                bare
                activeId={genTab}
                onActiveChange={setGenTab}
                tabs={generator.tabs.map((t) => ({ id: t.id, label: t.label, content: null }))}
                className="[&_button]:h-7 [&_button]:px-1.5 [&_button]:text-[9px] [&_svg]:size-3"
              />
              <div className={cn("mt-2 flex flex-col rounded-xl p-2.5", WELL)}>
                {tab?.kind === "file" ? (
                  <label className={cn("grid min-h-[88px] cursor-pointer place-items-center rounded-lg text-center text-[10px] text-muted-foreground focus-within:outline-2 focus-within:outline-ring")}>
                    <span>{file?.name ?? tab.placeholder}</span>
                    <span className="mt-1 font-medium text-foreground">{labels.chooseFile}</span>
                    <input type="file" className="sr-only" onChange={(event) => setFile(event.target.files?.[0])} />
                  </label>
                ) : (
                  <textarea
                    value={text}
                    onChange={(event) => {
                      const next = event.target.value;
                      const count = next.trim() ? next.trim().split(/\s+/).length : 0;
                      if (count <= generator.maxWords || next.length < text.length) setTexts({ ...texts, [genTab]: next });
                    }}
                    placeholder={tab?.placeholder}
                    aria-label={tab?.placeholder}
                    rows={4}
                    className="min-h-[72px] w-full resize-none bg-transparent text-[11px] text-foreground outline-none placeholder:text-muted-foreground @3xl/inv:text-[9px]"
                  />
                )}
                <div className="mt-1 flex items-end justify-between gap-2">
                  <span className="text-[10px] tabular-nums text-muted-foreground @3xl/inv:text-[8px]">
                    {tab?.kind === "file" ? "" : `${words} / ${generator.maxWords} ${labels.wordsSuffix}`}
                  </span>
                  <button
                    type="button"
                    onClick={() => onGenerate?.({ tab: genTab, text, file })}
                    className={cn(
                      "inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-[linear-gradient(90deg,var(--primary),color-mix(in_oklab,var(--primary)_55%,var(--foreground)))] px-3 text-[10px] font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98] @3xl/inv:text-[8.5px] [&_svg]:size-3",
                      SETTLE,
                      FOCUS,
                    )}
                  >
                    {icons.generate}
                    {labels.generate}
                  </button>
                </div>
              </div>
            </DashCard>

            <DashCard
              as="h2"
              className={cn(CARD, "min-h-0 flex-1")}
              title={templates.title}
              loading={loading}
              error={errors?.templates}
              empty={templates.items.length === 0}
              bodyMinHeight={150}
              action={
                <RoundIconButton
                  label={`${labels.openDetails}: ${templates.title}`}
                  tone="well"
                  className="@3xl/inv:size-[28px] @3xl/inv:[&_svg:not([class*='size-'])]:size-3"
                >
                  <ArrowUpRightIcon />
                </RoundIconButton>
              }
            >
              <ul className="flex flex-col gap-2">
                {templates.items.map((item) => (
                  <li key={item.id} className={cn("rounded-xl p-2.5", WELL)}>
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-[12px] font-medium text-foreground @3xl/inv:text-[10px]">{item.title}</p>
                        <p className="truncate text-[10px] text-muted-foreground @3xl/inv:text-[8px]">{item.usage}</p>
                      </div>
                      <RoundIconButton
                        label={`${labels.useTemplate}: ${item.title}`}
                        tone="primary"
                        className="size-7 @3xl/inv:size-[22px] [&_svg:not([class*='size-'])]:size-3"
                        onClick={() => onTemplateUse?.(item.id)}
                      >
                        <PlusIcon />
                      </RoundIconButton>
                    </div>
                    <Img src={item.imageSrc} alt={item.imageAlt} className="mx-auto mt-2 h-[72px] w-auto max-w-full rounded-md object-cover object-top" />
                  </li>
                ))}
              </ul>
            </DashCard>
          </div>

          {/* all invoices */}
          <DashCard
            as="h2"
            className={cn(CARD, "min-w-0 @xl/inv:col-span-2 @3xl/inv:col-span-2 @3xl/inv:col-start-1 @3xl/inv:row-start-2")}
            title={invoices.title}
            loading={loading}
            error={errors?.invoices}
            empty={rows.length === 0}
            emptyLabel={labels.emptyInvoices}
            padded={false}
            bodyMinHeight={150}
            action={
              <div className="flex flex-wrap items-center justify-end gap-1.5">
                <SelectBlock menuAlign="end"
                  variant="well"
                  size="xs"
                  className="w-[92px]"
                  aria-label={labels.filterClient}
                  options={withOption(labels.allClients, invoices.clients)}
                  value={filters.client}
                  onChange={(value) => setFilters({ ...filters, client: value })}
                />
                <SelectBlock menuAlign="end"
                  variant="well"
                  size="xs"
                  className="w-[92px]"
                  aria-label={labels.filterStatus}
                  options={withOption(labels.allStatuses, invoices.statuses)}
                  value={filters.status}
                  onChange={(value) => setFilters({ ...filters, status: value })}
                />
                <SelectBlock menuAlign="end"
                  variant="well"
                  size="xs"
                  className="w-[92px]"
                  aria-label={labels.filterDate}
                  options={withOption(labels.allDates, invoices.dates)}
                  value={filters.date}
                  onChange={(value) => setFilters({ ...filters, date: value })}
                />
                <label className={cn("flex h-6 w-32 items-center gap-1.5 rounded-full px-2.5 text-[10px] focus-within:ring-2 focus-within:ring-ring/30", WELL)}>
                  <SearchIcon className="size-3 shrink-0 text-muted-foreground" />
                  <input
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder={labels.search}
                    aria-label={labels.search}
                    className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
                  />
                  <Kbd size="sm" className="hidden @3xl/inv:inline-flex">⌘</Kbd>
                  <Kbd size="sm" className="hidden @3xl/inv:inline-flex">S</Kbd>
                </label>
              </div>
            }
          >
            <div className="px-3 pb-1 @3xl/inv:px-[10px]">
              <div className="[overflow-x:auto] [overflow-y:hidden] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                <table className="w-full min-w-[36rem] table-fixed border-separate border-spacing-x-0 border-spacing-y-[4px] text-left">
                  <thead>
                    <tr>
                      <th scope="col" className={cn(TH, "w-[5%] pl-2")}>
                        <TableCheckbox label={labels.selectAll} state={allSelected ? true : someSelected ? "mixed" : false} onChange={toggleAll} />
                      </th>
                      {(
                        [
                          ["number", invoices.columns.number, "w-[15%]"],
                          ["client", invoices.columns.client, "w-[22%]"],
                          ["date", invoices.columns.date, "w-[16%]"],
                          ["amount", invoices.columns.amount, "w-[17%]"],
                          ["status", invoices.columns.status, "w-[16%]"],
                        ] as const
                      ).map(([key, text, width]) => (
                        <th key={key} scope="col" aria-sort={dirOf(key) === "asc" ? "ascending" : dirOf(key) === "desc" ? "descending" : undefined} className={cn(TH, "px-2 text-[11px] font-normal text-foreground @3xl/inv:text-[8.5px]", width)}>
                          <TableSortButton dir={dirOf(key)} onClick={() => sortBy(key)}>
                            {text}
                          </TableSortButton>
                        </th>
                      ))}
                      <th scope="col" className={cn(TH, "w-[8%] px-2 text-center text-[11px] font-normal text-foreground @3xl/inv:text-[8.5px]")}>
                        {invoices.columns.action}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => (
                      <tr key={row.id} className="[&>td]:bg-transparent">
                        <td className={cn(TD, "py-2 pl-2 pr-0")}>
                          <TableCheckbox label={`${labels.selectRow} ${row.number}`} state={selected.includes(row.id)} onChange={() => toggleRow(row.id)} />
                        </td>
                        <td className={cn(TD, "px-2 py-2 text-[12px] text-foreground @3xl/inv:text-[9.5px]")}>{row.number}</td>
                        <td className={cn(TD, "px-2 py-2")}>
                          <span className="flex min-w-0 items-center gap-2">
                            <Face user={row.client} size="size-6 @3xl/inv:size-[20px]" image={Img} />
                            <span className="truncate text-[12px] font-medium text-foreground @3xl/inv:text-[9.5px]">{row.client.name}</span>
                          </span>
                        </td>
                        <td className={cn(TD, "px-2 py-2 text-[12px] font-medium text-foreground @3xl/inv:text-[9.5px]")}>
                          {formatDate(row.date, locale, { day: "numeric", month: "short", year: "numeric" })}
                        </td>
                        <td className={cn(TD, "px-2 py-2 text-[12px] tabular-nums text-foreground @3xl/inv:text-[9.5px]")}>
                          {formatCurrency(row.amount, { locale, decimals: 2 })}
                        </td>
                        <td className={cn(TD, "px-2 py-2")}>
                          <TableBadge tone={STATUS_TONE[row.status]}>{row.statusLabel}</TableBadge>
                        </td>
                        <td className={cn(TD, "px-2 py-2")}>
                          <span className="flex items-center justify-center gap-1">
                            <TableAction aria-label={`${labels.edit} ${row.number}`} icon={icons.edit} className="size-7 bg-transparent [&_svg]:size-3.5" onClick={() => onRowAction?.("edit", row.id)} />
                            <TableAction aria-label={`${labels.remove} ${row.number}`} icon={icons.remove} className="size-7 bg-transparent [&_svg]:size-3.5" onClick={() => onRowAction?.("remove", row.id)} />
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </DashCard>
        </div>
      </div>

      <Dialog open={createOpen} onOpenChange={setCreateOpen} triggerRef={plusRef}>
        <DialogContent size="sm">
          <DialogHeader>
            <DialogTitle>{labels.createTitle}</DialogTitle>
            <DialogDescription>{labels.createDescription}</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <div className="flex flex-col gap-3">
              <InputBlock label={labels.createClient} value={draft.client} onChange={(event) => setDraft({ ...draft, client: event.target.value })} />
              <InputBlock
                label={labels.createAmount}
                type="number"
                min={0}
                value={draft.amount}
                onChange={(event) => setDraft({ ...draft, amount: event.target.value })}
              />
            </div>
          </DialogBody>
          <DialogFooter>
            <button
              type="button"
              onClick={() => setCreateOpen(false)}
              className={cn("h-10 cursor-pointer rounded-full px-4 text-sm font-medium text-foreground", WELL, FOCUS)}
            >
              {labels.createCancel}
            </button>
            <button
              type="button"
              onClick={submitDraft}
              className={cn("h-10 cursor-pointer rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-90", FOCUS)}
            >
              {labels.createSubmit}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

function defaultNavOrFirst(value: string | undefined, nav: InvoiceNavItem[]) {
  return value ?? nav[0]?.id ?? "";
}
