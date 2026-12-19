"use client";

import { DashboardAccountMenu, DashboardSearch, TopActionMenu } from "@/components/custom/ui/dashboard-menus";
import {
  createElement,
  useState,
  type ElementType,
  type MutableRefObject,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { DateRangePicker, type DateRange } from "@/components/custom/date-range-picker";
import {
  ChevronDownIcon,
  CheckIcon,
  DownloadIcon,
  EllipsisIcon,
  EllipsisVerticalIcon,
  FunnelIcon,
  PlusIcon,
  SearchIcon,
  SendIcon,
} from "@/components/custom/ui/animated-icons";
import { WELL, DeltaBadge } from "@/components/custom/ui/chart-kit";
import {
  DashCard,
  FlagMark,
  GradientBarChart,
  IconChip,
  RoundIconButton,
  formatDate,
  formatNumber,
  useControllableState,
  type GradientBarDatum,
} from "@/components/custom/ui/dashboard-kit";
import { TD, TH } from "@/components/custom/ui/table-parts";
import { Button } from "@/components/custom/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./CollapsibleBlock";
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
import { Kbd } from "./KbdBlock";
import {
  Popover,
  PopoverContent,
  PopoverItem,
  PopoverLabel,
  PopoverList,
  PopoverTrigger,
} from "./PopoverBlock";
import { Progress } from "./ProgressBlock";
import { SelectBlock } from "./SelectBlock";

// ==========================================
// DATA TYPES
// ==========================================
export interface FinanceUser {
  name: string;
  image?: string;
  /** Second line in the user menu. */
  role?: string;
}

/** One currency of the balance card. `flag` is an ISO 3166 country code. */
export interface FinanceAccount {
  code: string;
  flag: string;
  balance: number;
  /** Change since last month, in percent units. */
  change: number;
}

export interface FinanceWallet {
  id: string;
  /** Currency code, also used to format the amount. */
  code: string;
  flag: string;
  amount: number;
  /** Overrides the dashboard `locale` for this amount (digit grouping). */
  locale?: string;
  status: "active" | "inactive";
  statusLabel: string;
}

export interface FinanceMenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  destructive?: boolean;
}

export interface FinanceStat {
  id: string;
  label: string;
  icon: ReactNode;
  value: number;
  currency?: string;
  /** Change in percent units. Negative renders as a decrease. */
  change: number;
  changeLabel: string;
  menu?: FinanceMenuItem[];
}

export interface FinanceGoal {
  id: string;
  name: string;
  icon: ReactNode;
  current: number;
  target: number;
  /** Extra rows in the expanded goal, for example the due date. */
  details?: { label: string; value: string }[];
}

export type FinanceTransactionStatus = "success" | "pending" | "failed";

export interface FinanceTransaction {
  id: string;
  activity: string;
  /** A brand mark: a node, or an image URL rendered through `imageComponent`. */
  icon?: ReactNode | string;
  /** ISO date or date-time. */
  date: string;
  amount: number;
  status: FinanceTransactionStatus;
  statusLabel: string;
}

export interface FinanceTopAction {
  id: string;
  label: string;
  icon: ReactNode;
  /** An unread dot. */
  dot?: boolean;
}

export interface FinanceDashboardData {
  user: FinanceUser;
  greeting: { title: string; subtitle: string };
  /** ISO date shown in the date pill. */
  date: string;
  topActions: FinanceTopAction[];
  userMenu: FinanceMenuItem[];
  account: {
    title: string;
    icon: ReactNode;
    changeLabel: string;
    accounts: FinanceAccount[];
  };
  wallets: {
    title: string;
    items: FinanceWallet[];
    /** Currencies offered by the Add wallet dialog. */
    available: { code: string; flag: string; label: string }[];
  };
  stats: FinanceStat[];
  overview: {
    title: string;
    icon: ReactNode;
    seriesLabel: string;
    points: GradientBarDatum[];
    periods: { value: string; label: string }[];
    menu?: FinanceMenuItem[];
  };
  savings: {
    title: string;
    icon: ReactNode;
    goals: FinanceGoal[];
    menu?: FinanceMenuItem[];
  };
  transactions: {
    title: string;
    icon: ReactNode;
    columns: { activity: string; date: string; price: string; status: string };
    rows: FinanceTransaction[];
    /** Filter choices, one per status. */
    filters: { value: FinanceTransactionStatus; label: string }[];
    rowMenu: FinanceMenuItem[];
  };
}

/** Every piece of fixed text the dashboard shows, so it can be translated. */
export interface FinanceLabels {
  searchPlaceholder: string;
  searchLabel: string;
  dateRange: string;
  export: string;
  send: string;
  request: string;
  addWallet: string;
  filter: string;
  moreActions: string;
  userMenu: string;
  currency: string;
  period: string;
  emptyOverview: string;
  emptySavings: string;
  emptyTransactions: string;
  loading: string;
  /** Prefix for goal amounts in the expanded row, for example "Saved". */
  goalProgress: string;
  dialog: {
    cancel: string;
    recipient: string;
    recipientPlaceholder: string;
    amount: string;
    currency: string;
    note: string;
    sendTitle: string;
    sendDescription: string;
    sendAction: string;
    requestTitle: string;
    requestDescription: string;
    requestAction: string;
    walletTitle: string;
    walletDescription: string;
    walletAction: string;
  };
}

export interface FinanceSendPayload {
  recipient: string;
  amount: number;
  currency: string;
  note: string;
}

export interface FinanceDashboardProps {
  data: FinanceDashboardData;
  labels: FinanceLabels;
  /** BCP 47 tag used for every number and date. */
  locale?: string;
  /** Shows skeletons in the card bodies. */
  loading?: boolean;
  /** A failed overview series: replaces the chart with an alert. */
  overviewError?: string;
  /** Shown in front of the search field, usually the drawer trigger of a sidebar. */
  leading?: ReactNode;

  currency?: string;
  defaultCurrency?: string;
  onCurrencyChange?: (code: string) => void;
  period?: string;
  defaultPeriod?: string;
  onPeriodChange?: (value: string) => void;
  statusFilter?: FinanceTransactionStatus[];
  defaultStatusFilter?: FinanceTransactionStatus[];
  onFilterChange?: (statuses: FinanceTransactionStatus[]) => void;

  onTopAction?: (id: string) => void;
  onUserMenu?: (id: string) => void;
  onExport?: () => void;
  /** Called once a start and an end are chosen on the date range. */
  onDateRangeChange?: (range: { from: Date; to: Date }) => void;
  onSend?: (payload: FinanceSendPayload) => void;
  onRequest?: (payload: FinanceSendPayload) => void;
  onAddWallet?: (code: string) => void;
  /** A menu item of a card ("..."): the card id (`stat:<id>`, `overview`, `savings`) and the item id. */
  onCardAction?: (card: string, id: string) => void;
  onRowAction?: (rowId: string, actionId: string) => void;
  onGoalToggle?: (goalId: string, open: boolean) => void;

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

/**
 * The cards size to the dashboard's own width: the reference layout from 672 px
 * up (tight 10 to 13 px padding, 12 px radius, small type), roomier below.
 */
const CARD =
  "rounded-[14px] @2xl/dash:rounded-xl @2xl/dash:[&>div]:py-3 @2xl/dash:[&>div>header]:mb-2 @2xl/dash:[&>div>header]:px-3 @2xl/dash:[&>div>header]:gap-1 @2xl/dash:[&>div>header>div]:gap-1.5 @2xl/dash:[&_h3]:tracking-tight @2xl/dash:[&>div>div]:px-3 @2xl/dash:[&_h3]:text-[12px] @2xl/dash:[&_h3]:font-medium @2xl/dash:[&_h3]:leading-4";

const STATUS_CHIP: Record<FinanceTransactionStatus, string> = {
  success: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  pending: "bg-amber-500/12 text-amber-700 dark:text-amber-400",
  failed: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
};

function StatusChip({ status, children }: { status: FinanceTransactionStatus; children: ReactNode }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium @2xl/dash:gap-[3px] @2xl/dash:px-[6px] @2xl/dash:py-px @2xl/dash:text-[9px]",
        STATUS_CHIP[status],
      )}
    >
      <CheckIcon className="size-3 @2xl/dash:size-[9px]" animated={false} />
      {children}
    </span>
  );
}

const moneyFormat = (value: number, currency: string, locale: string | undefined, decimals: number) =>
  new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    currencyDisplay: "narrowSymbol",
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);

/** `$10k` style axis labels: the narrow symbol, the value in thousands, a lower-case k. */
const axisMoney = (value: number, currency: string, locale: string | undefined) => {
  const symbol = new Intl.NumberFormat(locale, { style: "currency", currency, currencyDisplay: "narrowSymbol", maximumFractionDigits: 0 })
    .formatToParts(0)
    .find((part) => part.type === "currency")?.value;
  return `${symbol ?? ""}${formatNumber(value / 1000, { locale, decimals: 0 })}k`;
};

const chipIcon = "text-primary [&_svg]:size-[14px]";

function CardChip({ children }: { children: ReactNode }) {
  return (
    <IconChip tone="well" shape="rounded" className={cn("size-8 rounded-[9px] @2xl/dash:size-[22px] @2xl/dash:rounded-[7px]", chipIcon)}>
      {children}
    </IconChip>
  );
}

// ==========================================
// SMALL PARTS
// ==========================================
/** A round or square "…" button that opens a list of actions. */
function MenuButton({
  label,
  items,
  onSelect,
  icon,
  className,
  portal = false,
}: {
  label: string;
  items: FinanceMenuItem[];
  onSelect: (id: string) => void;
  icon?: ReactNode;
  className?: string;
  portal?: boolean;
}) {
  return (
    <Popover>
      <PopoverTrigger>
        <button
          type="button"
          aria-label={label}
          className={cn(
            "inline-grid size-9 cursor-pointer place-items-center rounded-lg text-foreground transition-[background-color,transform] duration-500 active:scale-[0.98] @2xl/dash:size-5 @2xl/dash:rounded-md [&_svg]:size-4 @2xl/dash:[&_svg]:size-3",
            SETTLE,
            WELL,
            WELL_HOVER,
            FOCUS,
            className,
          )}
        >
          {icon ?? <EllipsisIcon />}
        </button>
      </PopoverTrigger>
      <PopoverContent align="end" portal={portal} className="w-52">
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

/** A well select that is a 36 px target on narrow dashboards and the compact 20 px pill from 672 px up. */
function FitSelect({
  options,
  value,
  onChange,
  label,
  className,
}: {
  options: { value: string; label: string; leading?: ReactNode }[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  className?: string;
}) {
  return (
    <>
      <div className={cn("@2xl/dash:hidden", className)}>
        <SelectBlock menuAlign="end" variant="well" size="sm" aria-label={label} options={options} value={value} onChange={onChange} />
      </div>
      <div className={cn("hidden @2xl/dash:block", className)}>
        <SelectBlock menuAlign="end" variant="well" size="xs" aria-label={label} options={options} value={value} onChange={onChange} />
      </div>
    </>
  );
}

function Figure({ value, className }: { value: ReactNode; className?: string }) {
  return <p className={cn("font-semibold tabular-nums tracking-tight text-foreground", className)}>{value}</p>;
}

function Brand({ icon, imageComponent }: { icon: FinanceTransaction["icon"]; imageComponent: ElementType }) {
  if (!icon) return null;
  return (
    <span aria-hidden className="inline-grid size-[18px] shrink-0 place-items-center overflow-hidden rounded-[5px]">
      {typeof icon === "string" ? createElement(imageComponent, { src: icon, alt: "", className: "size-full object-contain" }) : icon}
    </span>
  );
}

// ==========================================
// MONEY DIALOG
// ==========================================
function MoneyDialog({
  triggerClassName,
  triggerContent,
  title,
  description,
  action,
  labels,
  currencies,
  defaultCurrency,
  withRecipient = true,
  onConfirm,
}: {
  triggerClassName: string;
  triggerContent: ReactNode;
  title: string;
  description: string;
  action: string;
  labels: FinanceLabels["dialog"];
  currencies: { value: string; label: string; leading?: ReactNode }[];
  defaultCurrency: string;
  withRecipient?: boolean;
  /** Receives the form values. Return nothing; the dialog closes. */
  onConfirm: (payload: FinanceSendPayload) => void;
}) {
  const [open, setOpen] = useState(false);
  const [recipient, setRecipient] = useState("");
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [code, setCode] = useState(defaultCurrency);
  const valid = Number(amount) > 0 && (!withRecipient || recipient.trim() !== "");

  const confirm = () => {
    if (!valid) return;
    onConfirm({ recipient: recipient.trim(), amount: Number(amount), currency: code, note });
    setOpen(false);
    setRecipient("");
    setAmount("");
    setNote("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger variant="plain" className={triggerClassName}>
        {triggerContent}
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-3 py-2">
            {withRecipient ? (
              <div data-row>
                <InputBlock
                  data-arrive
                  variant="soft"
                  label={labels.recipient}
                  placeholder={labels.recipientPlaceholder}
                  value={recipient}
                  onChange={(event) => setRecipient(event.target.value)}
                />
              </div>
            ) : null}
            <div data-row className="grid grid-cols-[1fr_8.5rem] gap-3">
              <InputBlock
                data-arrive
                variant="soft"
                label={labels.amount}
                type="number"
                inputMode="decimal"
                min={0}
                placeholder="0.00"
                value={amount}
                onChange={(event) => setAmount(event.target.value)}
              />
              <SelectBlock menuAlign="end"
                variant="well"
                label={labels.currency}
                options={currencies}
                value={code}
                onChange={setCode}
              />
            </div>
            {withRecipient ? (
              <div data-row>
                <InputBlock
                  data-arrive
                  variant="soft"
                  label={labels.note}
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
              </div>
            ) : null}
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose>{labels.cancel}</DialogClose>
          <Button
            type="button"
            disabled={!valid}
            onClick={confirm}
            className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            {action}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AddWalletDialog({
  available,
  labels,
  onAdd,
  triggerClassName,
  triggerContent,
}: {
  available: FinanceDashboardData["wallets"]["available"];
  labels: FinanceLabels["dialog"];
  onAdd: (code: string) => void;
  triggerClassName: string;
  triggerContent: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState(available[0]?.code ?? "");
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger variant="plain" className={triggerClassName}>
        {triggerContent}
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{labels.walletTitle}</DialogTitle>
          <DialogDescription>{labels.walletDescription}</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div data-row className="py-2">
            <SelectBlock menuAlign="end"
              variant="well"
              label={labels.currency}
              options={available.map((a) => ({ value: a.code, label: `${a.code} · ${a.label}`, leading: <FlagMark code={a.flag} size={20} /> }))}
              value={code}
              onChange={setCode}
            />
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose>{labels.cancel}</DialogClose>
          <Button
            type="button"
            disabled={!code}
            onClick={() => {
              onAdd(code);
              setOpen(false);
            }}
            className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            {labels.walletAction}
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
 * A finance overview page: top bar, greeting, account balance with wallets, two
 * KPI cards, an earnings chart, savings goals and a transaction table. It holds
 * no data: everything visible arrives in `data` and `labels`. The sidebar is a
 * separate item (`GroupedSidebar`); compose them in a shell.
 */
export function FinanceDashboard({
  data,
  labels,
  locale,
  loading = false,
  overviewError,
  leading,
  currency: currencyProp,
  defaultCurrency,
  onCurrencyChange,
  period: periodProp,
  defaultPeriod,
  onPeriodChange,
  statusFilter: filterProp,
  defaultStatusFilter,
  onFilterChange,
  onTopAction,
  onUserMenu,
  onExport,
  onDateRangeChange,
  onSend,
  onRequest,
  onAddWallet,
  onCardAction,
  onRowAction,
  onGoalToggle,
  imageComponent = "img",
  className,
}: FinanceDashboardProps) {
  const { account, wallets, overview, savings, transactions } = data;
  const [currency, setCurrency] = useControllableState(
    currencyProp,
    defaultCurrency ?? account.accounts[0]?.code ?? "",
    onCurrencyChange,
  );
  const [dates, setDates] = useState<DateRange>(() => {
    const day = new Date(`${data.date}T00:00:00`);
    return { from: day, to: day };
  });
  const [period, setPeriod] = useControllableState(periodProp, defaultPeriod ?? overview.periods[0]?.value ?? "", onPeriodChange);
  const [statuses, setStatuses] = useControllableState<FinanceTransactionStatus[]>(
    filterProp,
    defaultStatusFilter ?? [],
    onFilterChange,
  );

  const selected = account.accounts.find((a) => a.code === currency) ?? account.accounts[0];
  const rows = statuses.length ? transactions.rows.filter((row) => statuses.includes(row.status)) : transactions.rows;
  const currencyOptions = account.accounts.map((a) => ({
    value: a.code,
    label: a.code,
    leading: <FlagMark code={a.flag} size={16} />,
  }));
  const money = (value: number, code: string, itemLocale?: string, decimals = 2) =>
    moneyFormat(value, code, itemLocale ?? locale, decimals);

  const initials = data.user.name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");
  const avatar = data.user.image ? (
    createElement(imageComponent, { src: data.user.image, alt: "", className: "size-full object-cover" })
  ) : (
    <span className="text-[11px] font-semibold">{initials}</span>
  );

  const walletBtn = "inline-flex h-10 min-w-0 flex-1 cursor-pointer whitespace-nowrap items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-[background-color,transform] duration-500 active:scale-[0.98] @2xl/dash:h-[27px] @2xl/dash:text-[11px] [&_svg]:size-4 @2xl/dash:[&_svg]:size-3.5";

  return (
    <div className={cn("@container/dash w-full min-w-0 flex-1 bg-card", className)}>
      {/* top bar */}
      <div className="flex flex-wrap items-center gap-2 px-3 pb-3 pt-3 @2xl/dash:min-h-[45px] @2xl/dash:px-[14px] @2xl/dash:pb-[10px] @2xl/dash:pt-[9px]">
        {leading}
        <DashboardSearch label={labels.searchLabel}>
          {({ open, ref }) => (
            <button
              ref={ref as MutableRefObject<HTMLButtonElement | null>}
              type="button"
              onClick={open}
              aria-label={labels.searchLabel}
              className={cn(
                "order-last flex h-10 min-w-0 basis-full cursor-pointer items-center gap-2 rounded-full px-3 text-left transition-shadow @sm/dash:order-none @sm/dash:basis-0 @sm/dash:flex-1 duration-500 @2xl/dash:h-[23px] @2xl/dash:w-[143px] @2xl/dash:flex-none @2xl/dash:px-2",
                WELL,
                FOCUS,
              )}
            >
              <SearchIcon className="size-4 shrink-0 text-muted-foreground @2xl/dash:size-3" />
              <span className="min-w-0 flex-1 truncate text-sm text-muted-foreground @2xl/dash:text-[10px]">{labels.searchPlaceholder}</span>
              <span className="hidden shrink-0 items-center gap-1 @lg/dash:flex">
                <Kbd size="sm" className="@2xl/dash:h-4 @2xl/dash:min-w-4 @2xl/dash:px-0 @2xl/dash:text-[8px]">⌘</Kbd>
                <Kbd size="sm" className="@2xl/dash:h-4 @2xl/dash:min-w-4 @2xl/dash:px-0 @2xl/dash:text-[8px]">K</Kbd>
              </span>
            </button>
          )}
        </DashboardSearch>
        <div className="ml-auto flex shrink-0 items-center gap-1.5 @2xl/dash:gap-[5px]">
          {data.topActions.map((action) => (
            <TopActionMenu key={action.id} id={action.id} label={action.label}>
              <RoundIconButton
                label={action.label}
                tone="well"
                dot={action.dot}
                size="sm"
                className="@2xl/dash:size-[26px] @2xl/dash:[&_svg:not([class*='size-'])]:size-3"
                onClick={() => onTopAction?.(action.id)}
              >
                {action.icon}
              </RoundIconButton>
            </TopActionMenu>
          ))}
          <DashboardAccountMenu user={data.user} items={data.userMenu} onSelect={onUserMenu} imageComponent={imageComponent}>
              <button
                type="button"
                aria-label={labels.userMenu}
                className={cn("group flex cursor-pointer items-center gap-1 rounded-full", FOCUS)}
              >
                <span className="inline-grid size-9 place-items-center overflow-hidden rounded-full bg-primary/15 text-primary @2xl/dash:size-[26px]">
                  {avatar}
                </span>
                <ChevronDownIcon className="size-3.5 text-muted-foreground @2xl/dash:size-3" />
              </button>
            </DashboardAccountMenu>
        </div>
      </div>

      <div className={cn("bg-[#F7F7F6] p-3 dark:bg-background/50 @2xl/dash:mr-[9px] @2xl/dash:rounded-xl @2xl/dash:px-3 @2xl/dash:pb-3 @2xl/dash:pt-[11px]")}>
        {/* greeting */}
        <div className="mb-3 flex flex-col gap-3 @lg/dash:flex-row @lg/dash:items-center @lg/dash:justify-between @2xl/dash:mb-[18px]">
          <div className="min-w-0">
            <h1 className="text-xl font-semibold leading-7 tracking-tight text-foreground @2xl/dash:text-[20px] @2xl/dash:leading-6">
              {data.greeting.title}
            </h1>
            <p className="mt-1 text-xs text-muted-foreground @2xl/dash:mt-0.5 @2xl/dash:text-[10px] @2xl/dash:leading-[14px]">
              {data.greeting.subtitle}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2 @2xl/dash:gap-[10px]">
            <div className="h-10 w-[11.5rem] shrink-0 @2xl/dash:h-[23px] @2xl/dash:w-[120px]">
              <DateRangePicker
                months={1}
                locale={locale}
                placeholder={labels.dateRange}
                value={dates}
                onChange={setDates}
                onComplete={onDateRangeChange}
                className="[&_.h-14]:h-10 @2xl/dash:[&_.h-14]:h-[23px] [&_.ui-dp[data-state=closed]]:w-full! [&_.ui-dp]:p-0 [&_.ui-dp>button]:h-10 @2xl/dash:[&_.ui-dp>button]:h-[23px] [&_.ui-dp>button]:gap-1 [&_.ui-dp>button]:bg-card [&_.ui-dp>button]:p-[3px] [&_.ui-dp>button]:pr-2 [&_.ui-dp>button]:text-xs @2xl/dash:[&_.ui-dp>button]:text-[9px] [&_.ui-dp>button>span:first-child]:size-8 @2xl/dash:[&_.ui-dp>button>span:first-child]:size-[17px] [&_.ui-dp>button>span:first-child]:shadow-none [&_.ui-dp>button_svg]:size-3.5 @2xl/dash:[&_.ui-dp>button_svg]:size-2.5"
              />
            </div>
            <button
              type="button"
              onClick={onExport}
              className={cn(
                "inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full bg-foreground px-4 text-xs font-medium text-background transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98] @2xl/dash:h-6 @2xl/dash:px-3 @2xl/dash:text-[10px] [&_svg]:size-4 @2xl/dash:[&_svg]:size-3",
                SETTLE,
                FOCUS,
              )}
            >
              <DownloadIcon className="-scale-y-100" />
              {labels.export}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 @2xl/dash:grid-cols-[minmax(0,253fr)_minmax(0,406fr)] @2xl/dash:gap-x-[13px] @2xl/dash:gap-y-[14px]">
          {/* Account balance */}
          <DashCard
            as="h2"
            className={cn(CARD, "@2xl/dash:[&>div]:pb-[8px]! @2xl/dash:[&>div>header]:px-[13px] @2xl/dash:[&>div>div]:px-[10px]")}
            icon={<CardChip>{account.icon}</CardChip>}
            title={account.title}
            loading={loading}
            empty={!selected}
            emptyLabel={labels.loading}
            action={
              <FitSelect
                label={labels.currency}
                options={currencyOptions}
                value={currency}
                onChange={setCurrency}
                className="w-[6.5rem] shrink-0 @max-sm/dash:w-[5.5rem] @2xl/dash:w-[82px]"
              />
            }
          >
            {selected ? (
              <div className="@2xl/dash:px-[3px]">
                <Figure
                  className="text-[26px] leading-8 @2xl/dash:text-[26px] @2xl/dash:leading-[30px]"
                  value={money(selected.balance, selected.code)}
                />
                <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground @2xl/dash:mt-[7px] @2xl/dash:text-[10px]">
                  <DeltaBadge change={selected.change} className="@2xl/dash:px-1.5 @2xl/dash:py-px @2xl/dash:text-[9px]" />
                  {account.changeLabel}
                </div>
              </div>
            ) : null}
            <div className="mt-4 flex gap-2 @2xl/dash:mt-[13px] @2xl/dash:gap-[7px]">
              <MoneyDialog
                triggerClassName={cn(walletBtn, "bg-primary text-primary-foreground hover:bg-primary/90", SETTLE, FOCUS)}
                triggerContent={
                  <>
                    <SendIcon />
                    {labels.send}
                  </>
                }
                title={labels.dialog.sendTitle}
                description={labels.dialog.sendDescription}
                action={labels.dialog.sendAction}
                labels={labels.dialog}
                currencies={currencyOptions}
                defaultCurrency={currency}
                onConfirm={(payload) => onSend?.(payload)}
              />
              <MoneyDialog
                triggerClassName={cn(walletBtn, WELL, WELL_HOVER, "text-foreground", SETTLE, FOCUS)}
                triggerContent={
                  <>
                    <DownloadIcon />
                    {labels.request}
                  </>
                }
                title={labels.dialog.requestTitle}
                description={labels.dialog.requestDescription}
                action={labels.dialog.requestAction}
                labels={labels.dialog}
                currencies={currencyOptions}
                defaultCurrency={currency}
                withRecipient={false}
                onConfirm={(payload) => onRequest?.(payload)}
              />
            </div>

            <div className="mt-5 flex items-center justify-between @2xl/dash:mt-[20px]">
              <h3 className="text-sm font-medium text-foreground @2xl/dash:text-[11px]">{wallets.title}</h3>
              <AddWalletDialog
                available={wallets.available}
                labels={labels.dialog}
                onAdd={(code) => onAddWallet?.(code)}
                triggerClassName={cn(
                  "inline-flex h-9 cursor-pointer items-center gap-1 rounded-full px-3 text-xs font-medium text-foreground transition-[background-color,transform] duration-500 active:scale-[0.98] @2xl/dash:h-5 @2xl/dash:px-2.5 @2xl/dash:text-[10px] [&_svg]:size-3.5 @2xl/dash:[&_svg]:size-3",
                  WELL,
                  WELL_HOVER,
                  SETTLE,
                  FOCUS,
                )}
                triggerContent={
                  <>
                    <PlusIcon />
                    {labels.addWallet}
                  </>
                }
              />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2 @2xl/dash:mt-[6px] @2xl/dash:gap-[8px]">
              {wallets.items.map((wallet) => (
                <div
                  key={wallet.id}
                  className={cn(
                    "relative rounded-xl p-3 @2xl/dash:rounded-[10px] @2xl/dash:px-[10px] @2xl/dash:pb-[6px] @2xl/dash:pt-[7px]",
                    WELL,
                  )}
                >
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground @2xl/dash:h-[14px] @2xl/dash:text-[9px] @2xl/dash:leading-none">
                    <FlagMark code={wallet.flag} size={14} />
                    <span className="font-medium text-foreground/80">{wallet.code}</span>
                    <EllipsisVerticalIcon className="ml-auto size-3.5 text-muted-foreground @2xl/dash:size-3" animated={false} />
                  </div>
                  <p className="mt-1.5 text-sm font-semibold tabular-nums text-foreground @2xl/dash:mt-px @2xl/dash:text-[12px] @2xl/dash:leading-4">
                    {money(wallet.amount, wallet.code, wallet.locale)}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[11px] @2xl/dash:mt-1 @2xl/dash:text-[8px] @2xl/dash:leading-[10px]",
                      wallet.status === "active" ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400",
                    )}
                  >
                    {wallet.statusLabel}
                  </p>
                </div>
              ))}
            </div>
          </DashCard>

          <div className="flex min-w-0 flex-col gap-3 @2xl/dash:gap-[14px]">
            {/* KPI cards */}
            <div className="grid grid-cols-1 gap-3 @sm/dash:grid-cols-2 @2xl/dash:gap-[12px]">
              {data.stats.map((stat) => (
                <DashCard
                  key={stat.id}
                  as="h2"
                  className={CARD}
                  icon={<CardChip>{stat.icon}</CardChip>}
                  title={stat.label}
                  loading={loading}
                  action={
                    stat.menu ? (
                      <MenuButton label={labels.moreActions} items={stat.menu} onSelect={(id) => onCardAction?.(`stat:${stat.id}`, id)} />
                    ) : null
                  }
                >
                  <Figure
                    className="text-2xl leading-8 @2xl/dash:mt-[3px] @2xl/dash:text-[20px] @2xl/dash:leading-6"
                    value={money(stat.value, stat.currency ?? selected?.code ?? "USD")}
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground @2xl/dash:mt-[10px] @2xl/dash:text-[10px]">
                    <DeltaBadge change={stat.change} className="@2xl/dash:px-1.5 @2xl/dash:py-px @2xl/dash:text-[9px]" />
                    {stat.changeLabel}
                  </div>
                </DashCard>
              ))}
            </div>

            {/* Overview */}
            <DashCard
              as="h2"
              className={cn(CARD, "flex-1 @2xl/dash:[&>div]:pb-[7px]! @2xl/dash:[&>div>header]:mb-[15px]")}
              icon={<CardChip>{overview.icon}</CardChip>}
              title={overview.title}
              loading={loading}
              error={overviewError}
              empty={!overviewError && overview.points.length === 0}
              emptyLabel={labels.emptyOverview}
              bodyMinHeight={135}
              action={
                <>
                  <span className="hidden items-center gap-1.5 text-xs text-muted-foreground @md/dash:inline-flex @2xl/dash:text-[10px]">
                    <span aria-hidden className="h-[10px] w-1 rounded-full bg-primary" />
                    {overview.seriesLabel}
                  </span>
                  <FitSelect
                    label={labels.period}
                    options={overview.periods}
                    value={period}
                    onChange={setPeriod}
                    className="w-28 shrink-0 @max-sm/dash:w-[5.5rem] @2xl/dash:w-[80px]"
                  />
                  {overview.menu ? (
                    <MenuButton label={labels.moreActions} items={overview.menu} onSelect={(id) => onCardAction?.("overview", id)} />
                  ) : null}
                </>
              }
            >
              <GradientBarChart
                data={overview.points}
                height={135}
                bottomPad={23}
                defaultActiveIndex={Math.max(overview.points.findIndex((p) => p.value === Math.max(...overview.points.map((q) => q.value))), 0)}
                formatAxis={(value) => axisMoney(value, selected?.code ?? "USD", locale)}
                formatValue={(value) => money(value, selected?.code ?? "USD")}
                tooltipLabel={overview.seriesLabel}
                ariaLabel={`${overview.title}: ${overview.seriesLabel}`}
              />
            </DashCard>
          </div>

          {/* Savings */}
          <DashCard
            as="h2"
            className={cn(CARD, "@2xl/dash:[&>div>div]:px-[11px] @2xl/dash:[&>div>header]:mb-[6px] @2xl/dash:[&>div>header]:px-[11px]")}
            icon={<CardChip>{savings.icon}</CardChip>}
            title={savings.title}
            loading={loading}
            empty={savings.goals.length === 0}
            emptyLabel={labels.emptySavings}
            action={
              savings.menu ? (
                <MenuButton label={labels.moreActions} items={savings.menu} onSelect={(id) => onCardAction?.("savings", id)} />
              ) : null
            }
          >
            <ul className="flex flex-col gap-2 @2xl/dash:gap-[7px]">
              {savings.goals.map((goal) => {
                const percent = goal.target > 0 ? Math.round((goal.current / goal.target) * 100) : 0;
                return (
                  <li key={goal.id}>
                    <Collapsible variant="plain" onOpenChange={(open) => onGoalToggle?.(goal.id, open)}>
                      <div className={cn("rounded-xl @2xl/dash:rounded-[10px]", WELL)}>
                        <CollapsibleTrigger className="w-full flex-col items-stretch gap-2 rounded-xl p-3 text-left @2xl/dash:gap-2 @2xl/dash:rounded-[10px] @2xl/dash:px-[11px] @2xl/dash:pb-[7px] @2xl/dash:pt-[11px]">
                          <span className="flex items-center gap-2.5">
                            <IconChip tone="tint" shape="rounded" className={cn("size-8 rounded-[8px] @2xl/dash:size-5 @2xl/dash:rounded-[6px]", "[&_svg]:size-[14px] @2xl/dash:[&_svg]:size-3")}>
                              {goal.icon}
                            </IconChip>
                            <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground @2xl/dash:text-[12px]">
                              {goal.name}
                            </span>
                            <ChevronDownIcon className="size-4 text-muted-foreground transition-transform duration-500 group-data-[state=open]:rotate-180 @2xl/dash:size-3" />
                          </span>
                          <span className="flex items-center justify-between text-xs tabular-nums @2xl/dash:text-[11px]">
                            <span className="text-muted-foreground">
                              {money(goal.current, selected?.code ?? "USD", undefined, 0)}
                              <span className="text-foreground">/{money(goal.target, selected?.code ?? "USD", undefined, 0)}</span>
                            </span>
                            <span className="font-medium text-foreground">{formatNumber(percent, { locale })}%</span>
                          </span>
                        </CollapsibleTrigger>
                        <CollapsibleContent>
                          <div className="px-3 pb-3 @2xl/dash:px-[11px] @2xl/dash:pb-[11px]">
                            <Progress value={percent} max={100} barSize="sm" aria-label={`${goal.name}: ${labels.goalProgress}`} />
                            {goal.details?.length ? (
                              <dl className="mt-2.5 flex flex-col gap-1 text-xs text-muted-foreground @2xl/dash:text-[10px]">
                                {goal.details.map((row) => (
                                  <div key={row.label} className="flex justify-between gap-3">
                                    <dt>{row.label}</dt>
                                    <dd className="font-medium text-foreground">{row.value}</dd>
                                  </div>
                                ))}
                              </dl>
                            ) : null}
                          </div>
                        </CollapsibleContent>
                      </div>
                    </Collapsible>
                  </li>
                );
              })}
            </ul>
          </DashCard>

          {/* Recent transactions */}
          <DashCard
            as="h2"
            className={cn(CARD, "min-w-0 @2xl/dash:[&>div>div]:px-[11px] @2xl/dash:[&>div>header]:mb-[6px]")}
            icon={<CardChip>{transactions.icon}</CardChip>}
            title={transactions.title}
            loading={loading}
            empty={rows.length === 0}
            emptyLabel={labels.emptyTransactions}
            padded={false}
            bodyMinHeight={96}
            action={
              <Popover>
                <PopoverTrigger>
                  <button
                    type="button"
                    className={cn(
                      "inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-3.5 text-xs font-medium text-foreground transition-[background-color,transform] duration-500 active:scale-[0.98] @2xl/dash:h-[22px] @2xl/dash:px-[11px] @2xl/dash:text-[10px] [&_svg]:size-3.5 @2xl/dash:[&_svg]:size-3",
                      WELL,
                      WELL_HOVER,
                      SETTLE,
                      FOCUS,
                    )}
                  >
                    {labels.filter}
                    {statuses.length ? (
                      <span className="grid size-4 place-items-center rounded-full bg-primary text-[9px] text-primary-foreground">
                        {statuses.length}
                      </span>
                    ) : (
                      <FunnelIcon />
                    )}
                  </button>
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
            }
          >
            <div className="[overflow-x:auto] [overflow-y:hidden] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <table className="w-full min-w-[22rem] table-fixed border-separate border-spacing-0 text-left">
                <thead>
                  <tr>
                    {(
                      [
                        ["activity", "w-[37%] pl-4 @2xl/dash:pl-[7px] sticky left-0 z-10"],
                        ["date", "w-[23%]"],
                        ["price", "w-[16%]"],
                        ["status", "w-[18%]"],
                      ] as const
                    ).map(([key, extra]) => (
                      <th
                        key={key}
                        scope="col"
                        className={cn(TH, "px-2 py-2 @2xl/dash:py-[5px] @2xl/dash:text-[9px] @2xl/dash:font-normal", extra)}
                      >
                        {transactions.columns[key]}
                      </th>
                    ))}
                    <th className={cn(TH, "w-[6%]")}>
                      <span className="sr-only">{labels.moreActions}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.id}>
                      {(
                        [
                          <div key="a" className="flex items-center gap-2 whitespace-nowrap @2xl/dash:gap-[7px]">
                            <Brand icon={row.icon} imageComponent={imageComponent} />
                            <span className="truncate text-sm text-foreground @2xl/dash:text-[10px]">{row.activity}</span>
                          </div>,
                          <span key="d" className="[font-variant-numeric:normal]">
                            {formatDate(row.date, locale, { weekday: "short", day: "2-digit", month: "short", year: "numeric" })}
                          </span>,
                          money(row.amount, selected?.code ?? "USD"),
                          <StatusChip key="s" status={row.status}>
                            {row.statusLabel}
                          </StatusChip>,
                        ] as ReactNode[]
                      ).map((cell, index) => (
                        <td
                          key={index}
                          className={cn(
                            TD,
                            "whitespace-nowrap px-2 py-3 text-xs tabular-nums text-foreground @2xl/dash:py-[5.5px] @2xl/dash:text-[10px]",
                            index === 0 && "overflow-hidden text-ellipsis",
                            "bg-[linear-gradient(var(--muted),var(--muted))] bg-[length:100%_1px] bg-bottom bg-no-repeat",
                            index === 0 && "sticky left-0 z-10 bg-card pl-4 @2xl/dash:pl-[7px]",
                          )}
                        >
                          {cell}
                        </td>
                      ))}
                      <td className={cn(TD, "px-1 py-2 @2xl/dash:py-0 bg-[linear-gradient(var(--muted),var(--muted))] bg-[length:100%_1px] bg-bottom bg-no-repeat")}>
                        <MenuButton
                          portal
                          label={`${labels.moreActions}: ${row.activity}`}
                          items={transactions.rowMenu}
                          onSelect={(id) => onRowAction?.(row.id, id)}
                          className="bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]"
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashCard>
        </div>
      </div>
    </div>
  );
}


