"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { blurIn, useBlurReveal, useHoverPill, useSwapBlur } from "@/lib/animate";
import {
  CheckIcon,
  ChevronRightIcon,
  PlusIcon,
  RotateCcwIcon,
  ArrowDownIcon,
  Trash2Icon,
  PencilIcon,
  SparklesIcon,
} from "@/components/custom/ui/animated-icons";
import {
  WALLET_FOCUS,
  WALLET_LIQUID_PRIMARY,
  WALLET_LIQUID_WELL,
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
export interface WalletPot {
  id: string;
  name: string;
  /** Money in the pot, in major units. */
  saved: number;
  /** The target. A pot at or above it shows "Goal reached". */
  goal: number;
}

export type WalletPotsDirection = "add" | "withdraw";

export type WalletPotsEvent =
  | { type: "move"; pot: WalletPot; amount: number; direction: WalletPotsDirection }
  | { type: "create"; pot: WalletPot }
  | { type: "edit"; pot: WalletPot }
  | { type: "close"; pot: WalletPot; returned: number };

export interface WalletPotsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  /** The pots the wallet starts with. */
  defaultPots?: WalletPot[];
  /** The money not yet in a pot when the wallet starts. */
  defaultBalance?: number;
  /** ISO currency code used to format every amount. */
  currency?: string;
  /** The amounts offered when moving money. */
  amounts?: number[];
  /** Called after a move (an undo reports the reverse move), a new pot, an edit or a closed pot. */
  onChange?: (event: WalletPotsEvent) => void;
}

export const DEFAULT_WALLET_POTS: WalletPot[] = [
  { id: "holiday", name: "Holiday", saved: 1240, goal: 3000 },
  { id: "emergency", name: "Emergency fund", saved: 4200, goal: 6000 },
  { id: "laptop", name: "New laptop", saved: 860, goal: 1800 },
  { id: "gifts", name: "Gifts", saved: 380, goal: 400 },
];

interface PotEntry {
  id: string;
  amount: number;
  when: string;
}

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const PRESS = "[transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),transform_200ms_ease] active:scale-[0.98]";
const CHIP = cn("flex h-8 items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium text-foreground", WALLET_WELL_BUTTON, PRESS, WALLET_FOCUS);
const round = (value: number) => Math.round(value * 100) / 100;

// ==========================================
// DIALOG FORMS
// ==========================================
// ==========================================
// DIALOG VIEWS
// ==========================================
/** A "Back" button that stays in the dialog instead of closing it. */
function BackButton({ onBack, children = "Back" }: { onBack: () => void; children?: React.ReactNode }) {
  return (
    <DialogClose
      onClick={(e) => {
        e.preventDefault();
        onBack();
      }}
    >
      {children}
    </DialogClose>
  );
}

function PotForm({
  pot,
  balance,
  currency,
  format,
  onSubmit,
  onBack,
}: {
  /** Leave out to create a pot. */
  pot?: WalletPot;
  balance: number;
  currency: string;
  format: (value: number) => string;
  onSubmit: (values: { name: string; goal: number; start: number }) => void;
  /** Where Cancel goes when the form sits inside another view. Leave out to close the dialog. */
  onBack?: () => void;
}) {
  const [name, setName] = useState(pot?.name ?? "");
  const [goalText, setGoalText] = useState(pot ? String(pot.goal) : "");
  const [startText, setStartText] = useState("");
  const [errors, setErrors] = useState<{ name?: string; goal?: string; start?: string }>({});
  const goal = parseAmount(goalText);
  const { done, submitProps } = useWalletResult<{ name: string; goal: number; start: number }>(onSubmit);

  const check = () => {
    const next: typeof errors = {};
    if (!name.trim()) next.name = "Give the pot a name";
    if (!goal) next.goal = "Enter a goal greater than 0";
    const start = startText.trim() ? parseAmount(startText) : 0;
    if (start === null) next.start = "Enter an amount greater than 0, or leave it empty";
    else if (start > balance) next.start = `You only have ${format(balance)} available`;
    setErrors(next);
    return Object.keys(next).length === 0 && goal ? { name: name.trim(), goal, start: start ?? 0 } : null;
  };

  if (done) {
    return (
      <WalletSuccess
        title={pot ? "Pot updated" : "Pot created"}
        description={pot ? "Your changes are saved." : "Ready for your first deposit."}
        details={[
          { label: "Name", value: done.name },
          { label: "Goal", value: format(done.goal) },
          ...(!pot && done.start > 0 ? [{ label: "Started with", value: format(done.start) }] : []),
        ]}
      >
        <DialogClose variant="primary">Done</DialogClose>
      </WalletSuccess>
    );
  }

  return (
    <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={(e) => e.preventDefault()}>
      <DialogHeader>
        <DialogTitle>{pot ? `Edit ${pot.name}` : "New pot"}</DialogTitle>
        <DialogDescription>
          {pot ? "Rename it or change the goal." : "Set money aside for a goal."}
        </DialogDescription>
      </DialogHeader>
      <DialogBody className="space-y-4">
        <WalletField
          label="Name"
          placeholder="Summer trip"
          maxLength={24}
          value={name}
          error={errors.name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors((prev) => ({ ...prev, name: undefined }));
          }}
        />
        <WalletField
          label="Goal"
          prefix={currencySymbol(currency)}
          inputMode="decimal"
          placeholder="1,000"
          value={goalText}
          error={errors.goal}
          onChange={(e) => {
            setGoalText(e.target.value);
            setErrors((prev) => ({ ...prev, goal: undefined }));
          }}
        />
        {!pot && (
          <WalletField
            label="Start with (optional)"
            prefix={currencySymbol(currency)}
            inputMode="decimal"
            placeholder="0"
            value={startText}
            error={errors.start}
            onChange={(e) => {
              setStartText(e.target.value);
              setErrors((prev) => ({ ...prev, start: undefined }));
            }}
          />
        )}
        {!pot && <p className="px-1 text-xs text-muted-foreground">Available {format(balance)}</p>}
      </DialogBody>
      <DialogFooter>
        {onBack ? <BackButton onBack={onBack}>Cancel</BackButton> : <DialogClose>Cancel</DialogClose>}
        <WalletSubmit
          validate={check}
          {...submitProps}
          loadingText="Saving"
          doneText={pot ? "Saved" : "Pot created"}
          className={WALLET_LIQUID_PRIMARY}
        >
          {pot ? "Save changes" : "Create pot"}
        </WalletSubmit>
      </DialogFooter>
    </form>
  );
}

type PotMove = { amount: number; direction: WalletPotsDirection };

/** The pot itself: progress, the amount, add and take out, fill the goal, and its activity. */
function PotMain({
  pot,
  balance,
  amounts,
  entries,
  format,
  onMove,
  onEdit,
  onClose,
  onAgain,
}: {
  pot: WalletPot;
  balance: number;
  amounts: number[];
  entries: PotEntry[];
  format: (value: number) => string;
  onMove: (amount: number, direction: WalletPotsDirection) => void;
  onEdit: () => void;
  onClose: () => void;
  /** Back to the pot from the success view. */
  onAgain: () => void;
}) {
  const [amount, setAmount] = useState(amounts[1] ?? amounts[0]);
  // Which action was pressed. The others hold still while its liquid settles.
  const [acted, setActed] = useState<"add" | "withdraw" | "fill" | null>(null);
  const { done, submitProps } = useWalletResult<PotMove>((move) => onMove(move.amount, move.direction));

  const share = Math.min(100, Math.round((pot.saved / pot.goal) * 100));
  const reached = pot.saved >= pot.goal;
  const fill = Math.min(round(pot.goal - pot.saved), balance);
  const locked = (own: "add" | "withdraw", can: boolean) => (acted ? acted !== own : !can);

  if (done) {
    return (
      <WalletSuccess
        title={done.direction === "add" ? "Money added" : "Money taken out"}
        description={`${format(done.amount)} ${done.direction === "add" ? "moved to" : "taken from"} ${pot.name}.`}
        details={[
          { label: done.direction === "add" ? "Added" : "Taken out", value: format(done.amount) },
          { label: "Pot now", value: `${format(pot.saved)} of ${format(pot.goal)}` },
        ]}
      >
        <BackButton onBack={onAgain}>Back to pot</BackButton>
        <DialogClose variant="primary">Done</DialogClose>
      </WalletSuccess>
    );
  }

  return (
    <>
      <DialogHeader>
        <DialogTitle>{pot.name}</DialogTitle>
        <DialogDescription>
          {reached ? `Goal reached · ${format(pot.saved)}` : `${format(pot.saved)} of ${format(pot.goal)} · ${share}%`}
        </DialogDescription>
      </DialogHeader>
      <DialogBody className="space-y-4 pb-6">
        <span
          role="progressbar"
          aria-label={`${pot.name} progress`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={share}
          className={cn("block h-2 overflow-hidden rounded-full", WALLET_WELL)}
        >
          <span
            className={cn("block h-full rounded-full bg-primary transition-[width] duration-700 motion-reduce:transition-none", SETTLE)}
            style={{ width: `${share}%` }}
          />
        </span>

        <form className="space-y-2" noValidate onSubmit={(e) => e.preventDefault()}>
          <WalletSwitch
            label="Amount"
            options={amounts.map((value) => ({ value, label: format(value) }))}
            value={amount}
            onChange={setAmount}
          />
          <div className="grid grid-cols-2 gap-2">
            <WalletSubmit
              validate={() => {
                setActed("add");
                return { amount, direction: "add" as const };
              }}
              {...submitProps}
              disabled={locked("add", balance >= amount)}
              loadingText="Adding"
              doneText="Added"
              className={cn("gap-2 px-3", WALLET_LIQUID_PRIMARY)}
            >
              <PlusIcon className="size-4" />
              Add {format(amount)}
            </WalletSubmit>
            <WalletSubmit
              validate={() => {
                setActed("withdraw");
                return { amount, direction: "withdraw" as const };
              }}
              {...submitProps}
              disabled={locked("withdraw", pot.saved >= amount)}
              loadingText="Taking"
              doneText="Taken out"
              className={cn("gap-2 px-3", WALLET_LIQUID_WELL)}
            >
              <ArrowDownIcon className="size-4" />
              Take out
            </WalletSubmit>
          </div>
        </form>

        <div className="flex flex-wrap gap-2">
          {((!reached && fill > 0) || acted === "fill") && (
            <WalletSubmit
              validate={() => {
                setActed("fill");
                return { amount: fill, direction: "add" as const };
              }}
              {...submitProps}
              disabled={!!acted && acted !== "fill"}
              loadingText="Filling"
              doneText="Goal filled"
              className={cn("h-8 gap-1.5 px-3 text-xs", WALLET_LIQUID_WELL)}
            >
              <SparklesIcon className="size-3" />
              Fill goal · {format(fill)}
            </WalletSubmit>
          )}
          <button type="button" disabled={!!acted} onClick={onEdit} className={cn(CHIP, "disabled:opacity-55")}>
            <PencilIcon className="size-3" />
            Edit
          </button>
          <button
            type="button"
            disabled={!!acted}
            onClick={onClose}
            className={cn(CHIP, "text-muted-foreground hover:text-destructive disabled:opacity-55")}
          >
            <Trash2Icon className="size-3" />
            Close pot
          </button>
        </div>

        {entries.length > 0 && (
          <div>
            <p className="px-1 text-xs text-muted-foreground">Activity · {entries.length}</p>
            <ul className="mt-1">
              {entries.map((entry) => (
                <li key={entry.id} className="flex items-center justify-between gap-3 px-1 py-1 text-xs">
                  <span className="text-muted-foreground">
                    {entry.amount > 0 ? "Added" : "Took out"} · {entry.when}
                  </span>
                  <span
                    className={cn(
                      "font-medium tabular-nums",
                      entry.amount > 0 ? "text-emerald-600 dark:text-emerald-400" : "text-foreground",
                    )}
                  >
                    {entry.amount > 0 ? "+" : "-"}
                    {format(Math.abs(entry.amount))}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </DialogBody>
    </>
  );
}

/** Asks before a pot is closed, then confirms. The pot goes away when the dialog does. */
function ClosePot({
  pot,
  format,
  onBack,
  onCommit,
}: {
  pot: WalletPot;
  format: (value: number) => string;
  onBack: () => void;
  onCommit: () => void;
}) {
  const { done, submitProps } = useWalletResult<true>(onCommit);

  if (done) {
    return (
      <WalletSuccess
        title="Pot closed"
        description={pot.saved > 0 ? `${format(pot.saved)} is back in your balance.` : "Nothing was left to return."}
        details={[
          { label: "Closed", value: pot.name },
          { label: "Returned", value: format(pot.saved) },
        ]}
      >
        <DialogClose variant="primary">Done</DialogClose>
      </WalletSuccess>
    );
  }

  return (
    <form className="flex min-h-0 flex-1 flex-col" noValidate onSubmit={(e) => e.preventDefault()}>
      <DialogHeader>
        <DialogTitle>Close {pot.name}?</DialogTitle>
        <DialogDescription>
          {pot.saved > 0 ? `${format(pot.saved)} returns to your balance.` : "This pot is empty."}
        </DialogDescription>
      </DialogHeader>
      <DialogFooter className="pt-6">
        <BackButton onBack={onBack}>Keep it</BackButton>
        <WalletSubmit validate={() => true as const} {...submitProps} tone="destructive" loadingText="Closing" doneText="Pot closed">
          Close pot
        </WalletSubmit>
      </DialogFooter>
    </form>
  );
}

/** Everything a pot can do, in one dialog: its own view, the edit form and the close confirm. */
function PotPanel({
  pot,
  balance,
  currency,
  amounts,
  entries,
  format,
  onMove,
  onEdit,
  onClose,
}: {
  pot: WalletPot;
  balance: number;
  currency: string;
  amounts: number[];
  entries: PotEntry[];
  format: (value: number) => string;
  onMove: (amount: number, direction: WalletPotsDirection) => void;
  onEdit: (values: { name: string; goal: number }) => void;
  /** Called when the pot is closed. The parent removes it once the dialog has gone. */
  onClose: () => void;
}) {
  const [view, setView] = useState<"pot" | "edit" | "close">("pot");
  // Bumping the round starts the pot view afresh after its success screen.
  const [round, setRound] = useState(0);
  const back = () => {
    setView("pot");
    setRound((value) => value + 1);
  };

  if (view === "edit") {
    return (
      <PotForm
        pot={pot}
        balance={balance}
        currency={currency}
        format={format}
        onSubmit={({ name, goal }) => onEdit({ name, goal })}
        onBack={back}
      />
    );
  }
  if (view === "close") return <ClosePot pot={pot} format={format} onBack={back} onCommit={onClose} />;
  return (
    <PotMain
      key={round}
      pot={pot}
      balance={balance}
      amounts={amounts}
      entries={entries}
      format={format}
      onMove={onMove}
      onEdit={() => setView("edit")}
      onClose={() => setView("close")}
      onAgain={back}
    />
  );
}

// ==========================================
// MAIN COMPONENT: WALLET POTS
// ==========================================
export function WalletPots({
  defaultPots = DEFAULT_WALLET_POTS,
  defaultBalance = 2480,
  currency = "USD",
  amounts = [10, 25, 50, 100],
  onChange,
  className,
  ...props
}: WalletPotsProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const balanceRef = useRef<HTMLDivElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const counter = useRef(0);
  const timers = useRef<number[]>([]);
  // The pot whose close was confirmed. It goes once its dialog has closed.
  const closing = useRef<string | null>(null);
  const [pots, setPots] = useState(defaultPots);
  const [balance, setBalance] = useState(defaultBalance);
  const [history, setHistory] = useState<Record<string, PotEntry[]>>({});
  const [last, setLast] = useState<{ potId: string; entryId: string; amount: number; direction: WalletPotsDirection; name: string; key: number } | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const [lastAdded, setLastAdded] = useState<string | null>(null);
  const [dialog, setDialog] = useState<string | null>(null);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLUListElement>();

  const whole = useMemo(
    () => new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }),
    [currency],
  );
  const full = useMemo(() => new Intl.NumberFormat("en-US", { style: "currency", currency }), [currency]);
  const fmt = (value: number) => (Number.isInteger(value) ? whole : full).format(value);

  useBlurReveal(rootRef);
  useSwapBlur(balanceRef, balance);
  useSwapBlur(statusRef, last?.key ?? 0);
  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  // A new pot blurs in at the end of the list and the list scrolls to it.
  useEffect(() => {
    const list = listRef.current;
    if (!lastAdded || !list) return;
    list.scrollTo({ top: list.scrollHeight, behavior: "smooth" });
    blurIn(Array.from(list.querySelectorAll<HTMLElement>("[data-new]")), 55, 200);
  }, [lastAdded]);

  const saved = pots.reduce((sum, pot) => sum + pot.saved, 0);
  const announce = (message: string) => setAnnouncement(message);

  const move = (potId: string, value: number, direction: WalletPotsDirection, undoOf?: string) => {
    const pot = pots.find((item) => item.id === potId);
    if (!pot) return;
    const sign = direction === "add" ? 1 : -1;
    const entryId = `m${(counter.current += 1)}`;
    const next = { ...pot, saved: round(pot.saved + sign * value) };
    setPots((prev) => prev.map((item) => (item.id === potId ? next : item)));
    setBalance((prev) => round(prev - sign * value));
    setHistory((prev) => ({
      ...prev,
      [potId]: undoOf
        ? (prev[potId] ?? []).filter((entry) => entry.id !== undoOf)
        : [{ id: entryId, amount: sign * value, when: "Just now" }, ...(prev[potId] ?? [])],
    }));
    onChange?.({ type: "move", pot: next, amount: value, direction });
    announce(`${direction === "add" ? "Moved" : "Took"} ${fmt(value)} ${direction === "add" ? "to" : "from"} ${pot.name}`);
    setLast(undoOf ? null : { potId, entryId, amount: value, direction, name: pot.name, key: (last?.key ?? 0) + 1 });
  };

  const create = ({ name, goal, start }: { name: string; goal: number; start: number }) => {
    const pot: WalletPot = { id: `pot-${(counter.current += 1)}`, name, goal, saved: start };
    setPots((prev) => [...prev, pot]);
    setBalance((prev) => round(prev - start));
    if (start > 0) setHistory((prev) => ({ ...prev, [pot.id]: [{ id: `m${(counter.current += 1)}`, amount: start, when: "Just now" }] }));
    setLastAdded(pot.id);
    setLast(null);
    hide();
    onChange?.({ type: "create", pot });
    announce(`Created ${name} with a goal of ${fmt(goal)}`);
  };

  const edit = (pot: WalletPot, values: { name: string; goal: number }) => {
    const next = { ...pot, ...values };
    setPots((prev) => prev.map((item) => (item.id === pot.id ? next : item)));
    onChange?.({ type: "edit", pot: next });
    announce(`Updated ${next.name}`);
  };

  const close = (pot: WalletPot) => {
    // Let the dialog finish closing before the pot it belongs to goes away.
    timers.current.push(
      window.setTimeout(() => {
        setPots((prev) => prev.filter((item) => item.id !== pot.id));
        setBalance((prev) => round(prev + pot.saved));
        setLast(null);
        hide();
        onChange?.({ type: "close", pot, returned: pot.saved });
        announce(`Closed ${pot.name}. ${fmt(pot.saved)} returned to available`);
      }, 700),
    );
  };

  const potDialogChange = (pot: WalletPot) => (value: boolean) => {
    setDialog(value ? pot.id : null);
    if (!value && closing.current === pot.id) {
      closing.current = null;
      close(pot);
    }
  };

  const scrolls = pots.length > 5;

  return (
    <div
      ref={rootRef}
      data-reveal-root
      className={cn("mx-auto w-full max-w-[420px] p-5", WALLET_TRAY, className)}
      {...props}
    >
      <p data-reveal className="px-1 text-xs text-muted-foreground">
        Available
      </p>
      <div ref={balanceRef} className="mt-1 px-1">
        <p data-swap data-reveal className="text-4xl font-semibold tabular-nums tracking-tight text-foreground">
          {full.format(balance)}
        </p>
      </div>

      <div ref={statusRef} className="mt-3 flex min-h-8 items-center px-1">
        {last ? (
          <div data-swap className="flex w-full items-center justify-between gap-2 text-xs text-muted-foreground">
            <span className="truncate">
              {last.direction === "add" ? "Moved" : "Took"} <span className="font-medium text-foreground">{fmt(last.amount)}</span>{" "}
              {last.direction === "add" ? "to" : "from"} {last.name}
            </span>
            <button
              type="button"
              onClick={() => move(last.potId, last.amount, last.direction === "add" ? "withdraw" : "add", last.entryId)}
              className={cn("h-7 gap-1 px-2.5", CHIP)}
            >
              <RotateCcwIcon className="size-3" />
              Undo
            </button>
          </div>
        ) : (
          <p data-swap data-reveal className="text-xs text-muted-foreground">
            {fmt(saved)} saved across {pots.length} {pots.length === 1 ? "pot" : "pots"}
          </p>
        )}
      </div>

      <div data-reveal className="mt-4 flex items-center justify-between gap-2">
        <p className="px-1 text-xs text-muted-foreground">Pots · {pots.length}</p>
        <Dialog open={dialog === "new"} onOpenChange={(value) => setDialog(value ? "new" : null)}>
          <DialogTrigger variant="plain" className={CHIP}>
            <PlusIcon className="size-3" />
            New pot
          </DialogTrigger>
          <DialogContent size="sm">
            <PotForm balance={balance} currency={currency} format={fmt} onSubmit={create} />
          </DialogContent>
        </Dialog>
      </div>

      {pots.length === 0 ? (
        <p data-reveal className="mt-3 px-1 text-xs text-muted-foreground">
          No pots yet. Create one to start setting money aside.
        </p>
      ) : (
        <ul
          ref={listRef}
          {...containerProps}
          // More than five pots scroll inside the card instead of growing it. The bottom padding gives rows that
          // blur in from below room, so the scrollbar does not flash during the reveal.
          className={cn(
            "relative mt-1",
            scrolls && "-mb-4 max-h-[30rem] overscroll-contain pb-4 [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:thin]",
          )}
        >
          <span
            ref={pillRef}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
          />
          {pots.map((pot) => {
            const share = Math.min(100, Math.round((pot.saved / pot.goal) * 100));
            const reached = pot.saved >= pot.goal;
            return (
              <li key={pot.id} data-reveal={pot.id === lastAdded ? undefined : ""} data-new={pot.id === lastAdded ? "" : undefined}>
                <Dialog open={dialog === pot.id} onOpenChange={potDialogChange(pot)}>
                  <DialogTrigger
                    variant="plain"
                    data-pill
                    aria-label={`${pot.name}, ${fmt(pot.saved)} of ${fmt(pot.goal)}. Open`}
                    className={cn("relative z-10 flex w-full cursor-pointer items-center gap-3 rounded-2xl px-2 py-2 text-left", WALLET_FOCUS)}
                  >
                    <WalletFace name={pot.name} className="size-10" />
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-medium text-foreground">{pot.name}</span>
                        {reached ? (
                          <span className="flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                            <CheckIcon className="size-3" animateOnMount />
                            Goal reached
                          </span>
                        ) : (
                          <span className="shrink-0 text-xs tabular-nums text-muted-foreground">{share}%</span>
                        )}
                      </span>
                      <span className="mt-0.5 block text-xs tabular-nums text-muted-foreground">
                        {fmt(pot.saved)} of {fmt(pot.goal)}
                      </span>
                      <span
                        role="progressbar"
                        aria-label={`${pot.name} progress`}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        aria-valuenow={share}
                        className={cn("mt-1.5 block h-1.5 overflow-hidden rounded-full", WALLET_WELL)}
                      >
                        <span
                          className={cn("block h-full rounded-full bg-primary transition-[width] duration-700 motion-reduce:transition-none", SETTLE)}
                          style={{ width: `${share}%` }}
                        />
                      </span>
                    </span>
                    <ChevronRightIcon className="size-4 shrink-0 text-muted-foreground" />
                  </DialogTrigger>
                  <DialogContent size="sm">
                    <PotPanel
                      pot={pot}
                      balance={balance}
                      currency={currency}
                      amounts={amounts}
                      entries={history[pot.id] ?? []}
                      format={fmt}
                      onMove={(value, direction) => move(pot.id, value, direction)}
                      onEdit={(values) => edit(pot, values)}
                      onClose={() => {
                        closing.current = pot.id;
                      }}
                    />
                  </DialogContent>
                </Dialog>
              </li>
            );
          })}
        </ul>
      )}
      <p aria-live="polite" className="sr-only">
        {announcement}
      </p>
    </div>
  );
}

export default WalletPots;
