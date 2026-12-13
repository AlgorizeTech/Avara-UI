"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { blurIn, useBlurReveal, useHoverPill, useSwapBlur } from "@/lib/animate";
import { EyeIcon, EyeOffIcon, PlusIcon, RefreshCwIcon, SendIcon } from "@/components/custom/ui/animated-icons";
import {
  WALLET_FOCUS,
  WALLET_LIQUID_PRIMARY,
  WALLET_TRAY,
  WALLET_WELL,
  WALLET_WELL_BUTTON,
  WalletFace,
  WalletField,
  WalletSubmit,
  WalletSuccess,
  WalletSwitch,
  currencySymbol,
  parseAmount,
  useWalletResult,
} from "@/components/custom/ui/wallet-parts";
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

// ==========================================
// TYPES & DATA
// ==========================================
export interface WalletTransaction {
  id: string;
  name: string;
  date: string;
  /** Signed, in major units: money in is positive, money out is negative. */
  amount: number;
}

export interface WalletAccount {
  id: string;
  /** The ISO code shown on the switch and used to format amounts, for example "USD". */
  currency: string;
  /** Shown above the balance. Defaults to "<currency> balance". */
  label?: string;
  /** In major units. */
  balance: number;
  transactions?: WalletTransaction[];
}

export interface WalletContact {
  id: string;
  name: string;
}

export type WalletBalanceEvent =
  | { type: "add"; account: WalletAccount; amount: number }
  | { type: "send"; account: WalletAccount; amount: number; contact: WalletContact; note: string }
  | { type: "transfer"; from: WalletAccount; to: WalletAccount; amount: number; received: number };

export interface WalletBalanceProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The accounts the wallet starts with. Balances change as money moves. */
  defaultAccounts?: WalletAccount[];
  /** The account that starts selected. Defaults to the first. */
  defaultAccountId?: string;
  /** Start with every amount masked. */
  defaultHidden?: boolean;
  /** The people Send offers. */
  contacts?: WalletContact[];
  /** Units of each currency per 1 of the same base, for example `{ USD: 1, EUR: 0.92 }`. Used by Transfer. */
  rates?: Record<string, number>;
  /** Where Add money takes the funds from, shown in the dialog. */
  source?: string;
  /** Called after money is added, sent or transferred. */
  onTransaction?: (event: WalletBalanceEvent) => void;
  onAccountChange?: (account: WalletAccount) => void;
}

export const DEFAULT_WALLET_ACCOUNTS: WalletAccount[] = [
  {
    id: "usd",
    currency: "USD",
    balance: 12480,
    transactions: [
      { id: "u1", name: "Linear", date: "Today", amount: -96 },
      { id: "u2", name: "Stripe payout", date: "Yesterday", amount: 3420 },
      { id: "u3", name: "Notion", date: "Mon", amount: -18 },
      { id: "u4", name: "Figma", date: "Sun", amount: -45 },
      { id: "u5", name: "Invoice #1042", date: "Fri", amount: 2400 },
      { id: "u6", name: "AWS", date: "Thu", amount: -187.31 },
    ],
  },
  {
    id: "eur",
    currency: "EUR",
    balance: 8215.5,
    transactions: [
      { id: "e1", name: "Hotel Alma", date: "Today", amount: -486.4 },
      { id: "e2", name: "Mara Keller", date: "Sat", amount: 250 },
      { id: "e3", name: "Air Lisboa", date: "Fri", amount: -212 },
    ],
  },
  {
    id: "gbp",
    currency: "GBP",
    balance: 3902.25,
    transactions: [
      { id: "g1", name: "Trainline", date: "Today", amount: -41.8 },
      { id: "g2", name: "Oliver Grant", date: "Sun", amount: 120 },
      { id: "g3", name: "Pret", date: "Sat", amount: -7.45 },
    ],
  },
];

export const DEFAULT_WALLET_CONTACTS: WalletContact[] = [
  { id: "mara", name: "Mara Keller" },
  { id: "oliver", name: "Oliver Grant" },
  { id: "priya", name: "Priya Nair" },
  { id: "tomas", name: "Tomás Silva" },
];

export const DEFAULT_WALLET_RATES: Record<string, number> = { USD: 1, EUR: 0.92, GBP: 0.79 };

const MASK = "••••••";
/** The most one Add money can take. */
const ADD_LIMIT = 25000;
const QUICK_ADD = [50, 100, 250, 500];

const PRESS = "[transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),transform_200ms_ease] active:scale-[0.98]";

const money = (value: number, currency: string, signed = false) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency, signDisplay: signed ? "exceptZero" : "auto" }).format(value);

// ==========================================
// DIALOG FORMS
// ==========================================
function QuickChips({ amounts, currency, onPick }: { amounts: number[]; currency: string; onPick: (amount: number) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {amounts.map((amount) => (
        <button
          key={amount}
          type="button"
          onClick={() => onPick(amount)}
          className={cn("h-9 rounded-full px-4 text-sm font-medium tabular-nums text-foreground", WALLET_WELL_BUTTON, PRESS, WALLET_FOCUS)}
        >
          +{money(amount, currency).replace(/\.00$/, "")}
        </button>
      ))}
    </div>
  );
}

function MaxButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn("h-7 rounded-full bg-foreground/[0.06] px-3 text-xs font-medium text-foreground hover:bg-foreground/10", PRESS, WALLET_FOCUS)}
    >
      Max
    </button>
  );
}

function AddForm({
  account,
  source,
  onSubmit,
}: {
  account: WalletAccount;
  source: string;
  onSubmit: (amount: number) => void;
}) {
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const amount = parseAmount(text);
  const { done, submitProps } = useWalletResult<number>(onSubmit);

  const check = () => {
    if (!amount) return fail("Enter an amount greater than 0");
    if (amount > ADD_LIMIT) return fail(`You can add up to ${money(ADD_LIMIT, account.currency)} at a time`);
    return amount;
  };
  const fail = (message: string) => {
    setError(message);
    return null;
  };

  if (done !== null) {
    return (
      <WalletSuccess
        title="Money added"
        description={`${money(done, account.currency)} is now in your ${account.currency} balance.`}
        details={[
          { label: "Added", value: money(done, account.currency) },
          { label: "New balance", value: money(account.balance, account.currency) },
        ]}
      >
        <DialogClose variant="primary">Done</DialogClose>
      </WalletSuccess>
    );
  }

  return (
    <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={(e) => e.preventDefault()}>
      <DialogHeader>
        <DialogTitle>Add money</DialogTitle>
        <DialogDescription>Top up your {account.currency} balance.</DialogDescription>
      </DialogHeader>
      <DialogBody className="space-y-4">
        <QuickChips
          amounts={QUICK_ADD}
          currency={account.currency}
          onPick={(value) => {
            setText(String(value));
            setError(null);
          }}
        />
        <WalletField
          label="Amount"
          prefix={currencySymbol(account.currency)}
          inputMode="decimal"
          placeholder="0.00"
          value={text}
          error={error}
          onChange={(e) => {
            setText(e.target.value);
            setError(null);
          }}
        />
        <p className="px-1 text-xs text-muted-foreground">From {source}. Funds arrive instantly.</p>
      </DialogBody>
      <DialogFooter>
        <DialogClose>Cancel</DialogClose>
        <WalletSubmit validate={check} {...submitProps} loadingText="Adding" doneText="Money added" className={WALLET_LIQUID_PRIMARY}>
          {amount && amount <= ADD_LIMIT ? `Add ${money(amount, account.currency)}` : "Add money"}
        </WalletSubmit>
      </DialogFooter>
    </form>
  );
}

/** A text field that suggests contacts as you type, or lists them all on focus. A name that is not a contact is accepted too. */
function RecipientField({
  contacts,
  value,
  onChange,
}: {
  contacts: WalletContact[];
  value: string;
  onChange: (value: string) => void;
}) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const typed = value.trim().toLowerCase();
  const matches = contacts.filter((item) => item.name.toLowerCase().includes(typed)).slice(0, 6);
  const exact = contacts.some((item) => item.name.toLowerCase() === typed);
  const options = [...matches.map((item) => item.name), ...(typed && !exact ? [value.trim()] : [])];
  const show = open && options.length > 0;

  const pick = (name: string) => {
    onChange(name);
    setOpen(false);
  };

  return (
    <div className="relative">
      <WalletField
        label="To"
        placeholder="Name or choose a contact"
        autoComplete="off"
        role="combobox"
        aria-expanded={show}
        aria-controls={`${id}-list`}
        aria-activedescendant={show ? `${id}-${active}` : undefined}
        value={value}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onChange={(e) => {
          onChange(e.target.value);
          setActive(0);
          setOpen(true);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            setOpen(true);
            setActive((prev) => (prev + (e.key === "ArrowDown" ? 1 : -1) + options.length) % Math.max(options.length, 1));
          } else if (e.key === "Enter" && show) {
            e.preventDefault();
            pick(options[active] ?? value);
          } else if (e.key === "Escape" && show) {
            e.stopPropagation();
            setOpen(false);
          }
        }}
      />
      {show && (
        <ul id={`${id}-list`} role="listbox" aria-label="Recipients" className="absolute inset-x-0 top-full z-20 mt-1 max-h-48 overflow-y-auto rounded-[1.25rem] bg-card p-1 shadow-[0_1px_2px_rgb(0_0_0/0.06),0_12px_32px_-12px_rgb(0_0_0/0.28)] ring-1 ring-[#EFEFED] [overflow-x:hidden] [scrollbar-width:thin] dark:ring-border/60">
          {options.map((name, index) => {
            const isContact = contacts.some((item) => item.name === name);
            return (
              <li
                key={`${name}-${index}`}
                id={`${id}-${index}`}
                role="option"
                aria-selected={index === active}
                // Keep focus in the input so picking never blurs and closes the list first.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(name)}
                onMouseEnter={() => setActive(index)}
                className={cn(
                  "flex cursor-pointer items-center gap-3 rounded-2xl px-2 py-1.5 text-sm text-foreground",
                  index === active && "bg-[#F7F7F6] dark:bg-background/50",
                )}
              >
                <WalletFace name={name} className="size-7 text-[10px]" />
                <span className="min-w-0 flex-1 truncate">{isContact ? name : `Send to “${name}”`}</span>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function SendForm({
  account,
  contacts,
  onSubmit,
}: {
  account: WalletAccount;
  contacts: WalletContact[];
  onSubmit: (amount: number, contact: WalletContact, note: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const amount = parseAmount(text);
  // A typed name that is not in the list is still a recipient.
  const typed = query.trim();
  const contact: WalletContact | null = typed
    ? (contacts.find((item) => item.name.toLowerCase() === typed.toLowerCase()) ?? { id: `typed-${typed}`, name: typed })
    : null;
  const { done, submitProps } = useWalletResult<{ amount: number; contact: WalletContact; note: string }>((values) =>
    onSubmit(values.amount, values.contact, values.note),
  );

  const fail = (message: string) => {
    setError(message);
    return null;
  };
  const check = () => {
    if (!contact) return fail("Choose or type who to send to");
    if (!amount) return fail("Enter an amount greater than 0");
    if (amount > account.balance) return fail(`You only have ${money(account.balance, account.currency)} available`);
    return { amount, contact, note: note.trim() };
  };

  if (done) {
    return (
      <WalletSuccess
        title="Money sent"
        description={`Sent to ${done.contact.name}.`}
        details={[
          { label: "To", value: done.contact.name },
          { label: "Amount", value: money(done.amount, account.currency) },
          ...(done.note ? [{ label: "Note", value: done.note }] : []),
        ]}
      >
        <DialogClose variant="primary">Done</DialogClose>
      </WalletSuccess>
    );
  }

  return (
    <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={(e) => e.preventDefault()}>
      <DialogHeader>
        <DialogTitle>Send money</DialogTitle>
        <DialogDescription>Pick a contact or type a name.</DialogDescription>
      </DialogHeader>
      <DialogBody className="space-y-4">
        <RecipientField
          contacts={contacts}
          value={query}
          onChange={(next) => {
            setQuery(next);
            setError(null);
          }}
        />
        <WalletField
          label="Amount"
          prefix={currencySymbol(account.currency)}
          inputMode="decimal"
          placeholder="0.00"
          value={text}
          error={error}
          trailing={<MaxButton onClick={() => { setText(String(account.balance)); setError(null); }} />}
          onChange={(e) => {
            setText(e.target.value);
            setError(null);
          }}
        />
        <WalletField label="Note (optional)" placeholder="What is it for?" maxLength={40} value={note} onChange={(e) => setNote(e.target.value)} />
        <p className="px-1 text-xs text-muted-foreground">Available {money(account.balance, account.currency)}</p>
      </DialogBody>
      <DialogFooter>
        <DialogClose>Cancel</DialogClose>
        <WalletSubmit validate={check} {...submitProps} loadingText="Sending" doneText="Money sent" className={WALLET_LIQUID_PRIMARY}>
          <span className="truncate">
            {amount && contact ? `Send ${money(amount, account.currency)} to ${contact.name.split(" ")[0]}` : "Send"}
          </span>
        </WalletSubmit>
      </DialogFooter>
    </form>
  );
}

function TransferForm({
  account,
  others,
  rates,
  onSubmit,
}: {
  account: WalletAccount;
  others: WalletAccount[];
  rates: Record<string, number>;
  onSubmit: (amount: number, to: WalletAccount, received: number) => void;
}) {
  const [toId, setToId] = useState(others[0]?.id ?? "");
  const [text, setText] = useState("");
  const [error, setError] = useState<string | null>(null);
  const to = others.find((item) => item.id === toId) ?? others[0];
  const amount = parseAmount(text);
  const rate = to && rates[account.currency] && rates[to.currency] ? rates[to.currency] / rates[account.currency] : null;
  const received = amount && rate ? Math.round(amount * rate * 100) / 100 : null;
  const { done, submitProps } = useWalletResult<{ amount: number; to: WalletAccount; received: number }>((values) =>
    onSubmit(values.amount, values.to, values.received),
  );

  const fail = (message: string) => {
    setError(message);
    return null;
  };
  const check = () => {
    if (!to || !rate) return fail("No exchange rate is available for these accounts");
    if (!amount || !received) return fail("Enter an amount greater than 0");
    if (amount > account.balance) return fail(`You only have ${money(account.balance, account.currency)} available`);
    return { amount, to, received };
  };

  if (done) {
    return (
      <WalletSuccess
        title="Transfer complete"
        description={`${money(done.received, done.to.currency)} landed in your ${done.to.currency} account.`}
        details={[
          { label: "Sent", value: money(done.amount, account.currency) },
          { label: "Received", value: money(done.received, done.to.currency) },
        ]}
      >
        <DialogClose variant="primary">Done</DialogClose>
      </WalletSuccess>
    );
  }

  return (
    <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={(e) => e.preventDefault()}>
      <DialogHeader>
        <DialogTitle>Transfer funds</DialogTitle>
        <DialogDescription>Converted at today&apos;s rate.</DialogDescription>
      </DialogHeader>
      <DialogBody className="space-y-4">
        <div className="space-y-1">
          <p className="px-1 text-xs text-muted-foreground">To</p>
          <WalletSwitch
            label="Destination account"
            options={others.map((item) => ({ value: item.id, label: item.currency }))}
            value={toId}
            onChange={(value) => {
              setToId(value);
              setError(null);
            }}
          />
        </div>
        <WalletField
          label={`You send (${account.currency})`}
          prefix={currencySymbol(account.currency)}
          inputMode="decimal"
          placeholder="0.00"
          value={text}
          error={error}
          trailing={<MaxButton onClick={() => { setText(String(account.balance)); setError(null); }} />}
          onChange={(e) => {
            setText(e.target.value);
            setError(null);
          }}
        />
        <div className={cn("space-y-1.5 rounded-[1.25rem] px-4 py-3 text-sm", WALLET_WELL)}>
          <div className="flex justify-between gap-3">
            <span className="text-muted-foreground">Rate</span>
            <span className="font-medium tabular-nums text-foreground">
              {rate && to ? `1 ${account.currency} = ${rate.toFixed(4)} ${to.currency}` : "Unavailable"}
            </span>
          </div>
          <div className="flex justify-between gap-3">
            <span className="text-muted-foreground">{to ? `${to.currency} account gets` : "Gets"}</span>
            <span className="font-medium tabular-nums text-foreground">
              {received && to ? money(received, to.currency) : "—"}
            </span>
          </div>
        </div>
        <p className="px-1 text-xs text-muted-foreground">Available {money(account.balance, account.currency)}</p>
      </DialogBody>
      <DialogFooter>
        <DialogClose>Cancel</DialogClose>
        <WalletSubmit validate={check} {...submitProps} loadingText="Transferring" doneText="Transferred" className={WALLET_LIQUID_PRIMARY}>
          {amount ? `Transfer ${money(amount, account.currency)}` : "Transfer"}
        </WalletSubmit>
      </DialogFooter>
    </form>
  );
}

// ==========================================
// MAIN COMPONENT: WALLET BALANCE
// ==========================================
type DialogKind = "add" | "send" | "transfer";

export function WalletBalance({
  defaultAccounts = DEFAULT_WALLET_ACCOUNTS,
  defaultAccountId,
  defaultHidden = false,
  contacts = DEFAULT_WALLET_CONTACTS,
  rates = DEFAULT_WALLET_RATES,
  source = "your linked bank account",
  onTransaction,
  onAccountChange,
  className,
  ...props
}: WalletBalanceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const balanceRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [accounts, setAccounts] = useState(defaultAccounts);
  const [accountId, setAccountId] = useState(defaultAccountId ?? defaultAccounts[0]?.id);
  const [hidden, setHidden] = useState(defaultHidden);
  const [dialog, setDialog] = useState<DialogKind | null>(null);
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const counter = useRef(0);

  const account = accounts.find((item) => item.id === accountId) ?? accounts[0];
  const { containerProps: listHover, pillRef: listHoverRef, hide: hideListHover } = useHoverPill<HTMLUListElement>();

  useBlurReveal(rootRef);
  useSwapBlur(balanceRef, `${account?.id}:${hidden}:${account?.balance}`);
  useSwapBlur(listRef, account?.id, 120);
  useEffect(() => hideListHover(), [account?.id, lastAdded, hideListHover]);

  // The row that was just added blurs in at the top of its list.
  useEffect(() => {
    const list = listRef.current;
    if (!lastAdded || !list) return;
    list.scrollTo({ top: 0, behavior: "smooth" });
    blurIn(Array.from(list.querySelectorAll<HTMLElement>("[data-new]")), 55, 200);
  }, [lastAdded]);

  const others = useMemo(() => accounts.filter((item) => item.id !== account?.id), [accounts, account?.id]);

  if (!account) return null;

  const choose = (id: string) => {
    if (id === account.id) return;
    setAccountId(id);
    const next = accounts.find((item) => item.id === id);
    if (next) onAccountChange?.(next);
  };

  const post = (list: WalletAccount[], id: string, delta: number, name: string, txId: string): WalletAccount[] =>
    list.map((item) =>
      item.id === id
        ? {
            ...item,
            balance: Math.round((item.balance + delta) * 100) / 100,
            transactions: [{ id: txId, name, date: "Just now", amount: delta }, ...(item.transactions ?? [])],
          }
        : item,
    );

  const finish = (txId: string, message: string) => {
    setLastAdded(txId);
    setAnnouncement(message);
  };

  const nextId = () => `tx-${(counter.current += 1)}`;

  const onAdd = (amount: number) => {
    const txId = nextId();
    setAccounts((prev) => post(prev, account.id, amount, "Added money", txId));
    onTransaction?.({ type: "add", account, amount });
    finish(txId, `Added ${money(amount, account.currency)}`);
  };

  const onSend = (amount: number, contact: WalletContact, note: string) => {
    const txId = nextId();
    setAccounts((prev) => post(prev, account.id, -amount, note ? `${contact.name} · ${note}` : contact.name, txId));
    onTransaction?.({ type: "send", account, amount, contact, note });
    finish(txId, `Sent ${money(amount, account.currency)} to ${contact.name}`);
  };

  const onTransfer = (amount: number, to: WalletAccount, received: number) => {
    const txId = nextId();
    setAccounts((prev) =>
      post(post(prev, account.id, -amount, `To ${to.currency} account`, txId), to.id, received, `From ${account.currency} account`, `${txId}-in`),
    );
    onTransaction?.({ type: "transfer", from: account, to, amount, received });
    finish(txId, `Transferred ${money(amount, account.currency)} to ${to.currency}, ${money(received, to.currency)} received`);
  };

  const transactions = account.transactions ?? [];
  const open = (kind: DialogKind) => (value: boolean) => setDialog(value ? kind : null);
  const actionClass = cn(
    "flex h-11 items-center justify-center gap-1.5 rounded-full text-sm font-medium disabled:cursor-not-allowed disabled:opacity-55",
    PRESS,
    WALLET_FOCUS,
  );

  return (
    <div
      ref={rootRef}
      data-reveal-root
      className={cn("mx-auto w-full max-w-[420px] p-5", WALLET_TRAY, className)}
      {...props}
    >
      <div data-reveal className="flex items-center justify-between gap-3">
        <p className="px-1 text-xs text-muted-foreground">{account.label ?? `${account.currency} balance`}</p>
        <button
          type="button"
          aria-pressed={hidden}
          aria-label={hidden ? "Show balance" : "Hide balance"}
          onClick={() => setHidden((prev) => !prev)}
          className={cn(
            "flex size-9 items-center justify-center rounded-full text-muted-foreground hover:text-foreground",
            WALLET_WELL_BUTTON,
            PRESS,
            WALLET_FOCUS,
          )}
        >
          {hidden ? <EyeOffIcon className="size-4" /> : <EyeIcon className="size-4" />}
        </button>
      </div>

      <div ref={balanceRef} className="mt-1 px-1">
        <p data-swap data-reveal className="text-4xl font-semibold tabular-nums tracking-tight text-foreground">
          {hidden ? MASK : money(account.balance, account.currency)}
        </p>
      </div>

      {accounts.length > 1 && (
        <div data-reveal className="mt-5">
          <WalletSwitch
            label="Account currency"
            options={accounts.map((item) => ({ value: item.id, label: item.currency }))}
            value={account.id}
            onChange={choose}
          />
        </div>
      )}

      <div className="mt-4 grid grid-cols-3 gap-2">
        <Dialog open={dialog === "add"} onOpenChange={open("add")}>
          <DialogTrigger
            variant="plain"
            data-reveal
            className={cn(actionClass, "bg-primary text-primary-foreground hover:bg-primary/90")}
          >
            <PlusIcon className="size-4" />
            Add
          </DialogTrigger>
          <DialogContent size="sm">
            <AddForm account={account} source={source} onSubmit={onAdd} />
          </DialogContent>
        </Dialog>

        <Dialog open={dialog === "send"} onOpenChange={open("send")}>
          <DialogTrigger variant="plain" data-reveal className={cn(actionClass, "text-foreground", WALLET_WELL_BUTTON)}>
            <SendIcon className="size-4" />
            Send
          </DialogTrigger>
          <DialogContent size="sm">
            <SendForm account={account} contacts={contacts} onSubmit={onSend} />
          </DialogContent>
        </Dialog>

        <Dialog open={dialog === "transfer"} onOpenChange={open("transfer")}>
          <DialogTrigger
            variant="plain"
            data-reveal
            disabled={others.length === 0}
            className={cn(actionClass, "text-foreground", WALLET_WELL_BUTTON)}
          >
            <RefreshCwIcon className="size-4" />
            Transfer
          </DialogTrigger>
          <DialogContent size="sm">
            <TransferForm account={account} others={others} rates={rates} onSubmit={onTransfer} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="mt-6">
        <p data-reveal className="px-1 text-xs text-muted-foreground">
          Recent · {transactions.length}
        </p>
        {transactions.length > 0 ? (
          // Five rows show at once; more scroll inside the card instead of growing it.
          <ul
            ref={listRef}
            {...listHover}
            className="relative -mb-4 mt-1 max-h-60 overscroll-contain pb-4 [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:thin]"
          >
            <span
              ref={listHoverRef}
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
            />
            {transactions.map((item) => (
              <li
                key={item.id}
                data-pill
                data-swap={item.id === lastAdded ? undefined : ""}
                data-new={item.id === lastAdded ? "" : undefined}
                data-reveal
                className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-1.5"
              >
                <WalletFace name={item.name} className="size-9" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">{item.name}</span>
                  <span className="block text-xs text-muted-foreground">{item.date}</span>
                </span>
                <span
                  className={cn(
                    "shrink-0 text-sm font-medium tabular-nums",
                    item.amount > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-foreground",
                  )}
                >
                  {hidden ? MASK : money(item.amount, account.currency, true)}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <p data-reveal className="mt-2 px-1 text-xs text-muted-foreground">
            No activity yet
          </p>
        )}
      </div>
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}

export default WalletBalance;
