"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MutableRefObject,
} from "react";
import { blurIn, prefersReducedMotion, useActivePill, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  AtSignIcon,
  ArrowLeftIcon,
  CheckCircle2Icon,
  CheckIcon,
  ClockIcon,
  GlobeIcon,
  InboxIcon,
  LockIcon,
  MailIcon,
  MessageCircleIcon,
  PhoneIcon,
  ReplyIcon,
  SendIcon,
  SparklesIcon,
  UserPlusIcon,
  ZapIcon,
  FlagIcon,
  RotateCcwIcon,
  PlusIcon,
  type IconComponent,
} from "../ui/animated-icons";
import {
  FOCUS,
  SOFT,
  TRAY,
  WELL,
  WELL_HOVER,
  TableAction,
  TableBadge,
  TableMenu,
  TableNotice,
  TablePillTrack,
  TableSearch,
  type TableBadgeTone,
} from "../ui/table-parts";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./DialogBlock";

// ==========================================
// TYPES
// ==========================================
export type DeskStatus = "open" | "pending" | "solved";
export type DeskPriority = "low" | "normal" | "high" | "urgent";
export type DeskChannel = "email" | "chat" | "phone" | "social";

export type DeskCustomer = {
  name: string;
  email: string;
  /** A photo. Without one, the face is the initials on a colour picked from the name. */
  avatar?: string;
  company?: string;
  plan?: string;
  /** Shown as a stat tile, such as "$480 / mo". */
  mrr?: string;
  location?: string;
  /** When they became a customer, such as "Mar 2023". */
  since?: string;
};

export type DeskMessage = {
  id: string | number;
  /** `customer` and `agent` are the two sides of the thread; `note` is internal and never sent. */
  from: "customer" | "agent" | "note";
  author: string;
  avatar?: string;
  /** Short time shown above the bubble, such as "09:41" or "2h ago". */
  time: string;
  body: string;
};

export type DeskTicket = {
  /** Shown as the ticket number, such as "#4821". Must be unique. */
  id: string;
  subject: string;
  customer: DeskCustomer;
  channel: DeskChannel;
  status: DeskStatus;
  priority: DeskPriority;
  /** The agent's name, matching one in `agents`. Leave out for unassigned. */
  assignee?: string;
  tags?: string[];
  /** Short age shown in the queue, such as "12m". */
  updated: string;
  /** Minutes until the first-response or resolution target. Negative means overdue. */
  dueIn?: number;
  /** The whole target in minutes, which sets how full the SLA bar is. Defaults to 240. */
  slaTarget?: number;
  unread?: boolean;
  /** One or two sentences written by your AI, shown above the thread. */
  aiSummary?: string;
  /** A draft reply your AI suggests; the composer offers it as one click. */
  aiReply?: string;
  messages: DeskMessage[];
};

export type DeskAgent = { name: string; avatar?: string };
export type DeskMacro = {
  label: string;
  /** The reply text. `{{name}}` becomes the customer's first name. */
  text: string;
};

export type SupportDeskProps = {
  /** The starting tickets. Read once on mount. */
  initialTickets: DeskTicket[];
  /** The signed-in agent. "Assigned to me" and the sender of every reply use it. */
  user: DeskAgent;
  /** Everyone a ticket can be assigned to. Defaults to just `user`. */
  agents?: DeskAgent[];
  /** Canned replies offered in the composer's Macros menu. */
  macros?: DeskMacro[];
  /** Called with the full list after every change (assign, priority, solve, reply). */
  onChange?: (tickets: DeskTicket[]) => void;
  /** Called with the message a reply or note produced, and the ticket it belongs to. */
  onSend?: (ticketId: string, message: DeskMessage) => void;
  /** Called with the ticket a New ticket form produced, so you can save it. It is already in the queue. */
  onCreate?: (ticket: DeskTicket) => void;
  /** Sizes the desk. It is 700px tall by default and fills its parent's width. */
  className?: string;
};

// ==========================================
// LOOKUP TABLES (every class the look needs, in one place)
// ==========================================
const CHANNELS: Record<DeskChannel, { label: string; icon: IconComponent }> = {
  email: { label: "Email", icon: MailIcon },
  chat: { label: "Live chat", icon: MessageCircleIcon },
  phone: { label: "Phone", icon: PhoneIcon },
  social: { label: "Social", icon: AtSignIcon },
};

const PRIORITIES: Record<DeskPriority, { label: string; tone: TableBadgeTone; rank: number; dot: string }> = {
  urgent: { label: "Urgent", tone: "danger", rank: 0, dot: "bg-rose-500" },
  high: { label: "High", tone: "warning", rank: 1, dot: "bg-amber-500" },
  normal: { label: "Normal", tone: "info", rank: 2, dot: "bg-sky-500" },
  low: { label: "Low", tone: "neutral", rank: 3, dot: "bg-muted-foreground/50" },
};

const STATUS_LABEL: Record<DeskStatus, string> = { open: "Open", pending: "Pending", solved: "Solved" };
const STATUS_TONE: Record<DeskStatus, TableBadgeTone> = { open: "info", pending: "warning", solved: "success" };

const BUBBLE: Record<DeskMessage["from"], string> = {
  customer: "rounded-tl-md bg-[#F7F7F6] text-foreground dark:bg-background/50",
  agent: "rounded-tr-md bg-primary/10 text-foreground",
  note: "rounded-tr-md bg-amber-500/10 text-foreground",
};

const SCOPES = [
  { value: "all", label: "Everyone" },
  { value: "mine", label: "Assigned to me" },
  { value: "unassigned", label: "Unassigned" },
] as const;
type Scope = (typeof SCOPES)[number]["value"];

const MAX_ROW_DELAY = 8;

// ==========================================
// SMALL PARTS
// ==========================================
function hue(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

/** A real photo when there is one, otherwise the initials on a colour that stays the same for the name. */
function Face({ name, src, className }: { name: string; src?: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full text-xs font-medium text-white",
        className ?? "size-10",
      )}
      style={src ? undefined : { background: `oklch(0.62 0.15 ${hue(name)})` }}
    >
      {src ? <img src={src} alt="" className="size-full object-cover" draggable={false} /> : initials(name)}
    </span>
  );
}

function formatDue(minutes: number) {
  const abs = Math.abs(minutes);
  const text = abs < 60 ? `${abs}m` : abs < 1440 ? `${Math.floor(abs / 60)}h ${abs % 60 ? `${abs % 60}m` : ""}`.trim() : `${Math.floor(abs / 1440)}d`;
  return minutes <= 0 ? `Overdue ${text}` : `Due in ${text}`;
}

function dueTone(minutes: number): TableBadgeTone {
  return minutes <= 0 ? "danger" : minutes < 60 ? "warning" : "neutral";
}

/** A number that blurs in again when it changes, so a count never just flips. */
function Stat({ label, value, tone }: { label: string; value: number; tone?: "danger" | "warning" }) {
  const ref = useRef<HTMLSpanElement>(null);
  const last = useRef(value);
  useEffect(() => {
    if (last.current === value || !ref.current) return;
    last.current = value;
    blurIn([ref.current], 0, 0, 1.7);
  }, [value]);
  return (
    <div className={cn("flex min-w-0 flex-1 flex-col gap-0.5 rounded-[1.25rem] px-3.5 py-2.5 @xl:flex-row @xl:items-center @xl:gap-3 @xl:px-4", WELL)}>
      <span className="flex items-center gap-2.5">
        <span
          aria-hidden
          className={cn(
            "size-2 shrink-0 rounded-full",
            tone === "danger" ? "bg-rose-500" : tone === "warning" ? "bg-amber-500" : "bg-emerald-500",
            tone === "danger" && value > 0 && "animate-pulse motion-reduce:animate-none",
          )}
        />
        <span ref={ref} className="text-lg font-semibold tabular-nums text-foreground">
          {value}
        </span>
      </span>
      <span className="truncate text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

// ==========================================
// THE DESK
// ==========================================
export function SupportDesk({
  initialTickets,
  user,
  agents,
  macros = [],
  onChange,
  onSend,
  onCreate,
  className,
}: SupportDeskProps) {
  const team = useMemo(() => (agents && agents.length ? agents : [user]), [agents, user]);
  const [tickets, setTickets] = useState(initialTickets);
  const [tab, setTab] = useState<DeskStatus>("open");
  const [scope, setScope] = useState<Scope>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(initialTickets[0]?.id ?? null);
  const [reading, setReading] = useState(false);
  const [mode, setMode] = useState<"reply" | "note">("reply");
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const [leaving, setLeaving] = useState<string | null>(null);
  const [notice, setNotice] = useState<{ message: string; undo: () => void } | null>(null);
  const [creating, setCreating] = useState(false);
  const newTicketRef = useRef<HTMLButtonElement | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const paneRef = useRef<HTMLElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const tops = useRef<Map<string, number> | null>(null);
  const typing = useRef<number | null>(null);
  const mounted = useRef(false);
  const { containerProps, pillRef: hoverPill, hide } = useHoverPill<HTMLDivElement>();
  const activePill = useActivePill();

  // ---- derived -------------------------------------------------------------
  const counts = useMemo(() => {
    const by = { open: 0, pending: 0, solved: 0 };
    tickets.forEach((t) => (by[t.status] += 1));
    return by;
  }, [tickets]);

  const overdue = tickets.filter((t) => t.status !== "solved" && t.dueIn !== undefined && t.dueIn <= 0).length;
  const unassigned = tickets.filter((t) => t.status !== "solved" && !t.assignee).length;

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tickets
      .filter((t) => t.status === tab)
      .filter((t) => (scope === "mine" ? t.assignee === user.name : scope === "unassigned" ? !t.assignee : true))
      .filter(
        (t) =>
          !needle ||
          [t.id, t.subject, t.customer.name, t.customer.company ?? "", ...(t.tags ?? [])]
            .join(" ")
            .toLowerCase()
            .includes(needle),
      )
      .map((t, index) => ({ t, index }))
      .sort(
        (a, b) =>
          PRIORITIES[a.t.priority].rank - PRIORITIES[b.t.priority].rank ||
          (a.t.dueIn ?? Infinity) - (b.t.dueIn ?? Infinity) ||
          a.index - b.index,
      )
      .map(({ t }) => t);
  }, [tickets, tab, scope, query, user.name]);

  const selected = visible.find((t) => t.id === selectedId) ?? visible[0] ?? null;
  const draft = selected ? (drafts[selected.id] ?? "") : "";
  const viewKey = `${tab}|${scope}|${query}`;

  // ---- change reporting ----------------------------------------------------
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    onChange?.(tickets);
  }, [tickets, onChange]);

  // ---- motion: rows arrive when the view changes ---------------------------
  useEffect(() => {
    const rows = Array.from(listRef.current?.querySelectorAll<HTMLElement>("[data-id]") ?? []);
    blurIn(rows.slice(0, MAX_ROW_DELAY), 40, 40, 1.4);
    // Only a different view replays the entrance; solving or reassigning a ticket does not.
  }, [viewKey]);

  // ---- motion: rows below a removed one glide up (FLIP) --------------------
  useLayoutEffect(() => {
    const from = tops.current;
    if (!from) return;
    tops.current = null;
    if (prefersReducedMotion()) return;
    listRef.current?.querySelectorAll<HTMLElement>("[data-id]").forEach((el) => {
      const before = from.get(el.dataset.id ?? "");
      if (before === undefined) return;
      const dy = before - el.offsetTop;
      if (!dy) return;
      el.animate(
        [{ transform: `translateY(${dy}px)` }, { transform: "translateY(0)" }],
        { duration: 460, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
    });
  }, [visible]);

  // ---- motion: the thread blurs in when the ticket changes -----------------
  const threadKey = selected?.id ?? "";
  useEffect(() => {
    const parts = Array.from(paneRef.current?.querySelectorAll<HTMLElement>("[data-swap]") ?? []);
    blurIn(parts, 40, 60, 1.4);
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight });
  }, [threadKey]);

  // A message added to the open ticket blurs in on its own and the thread follows it down.
  const messageCount = selected?.messages.length ?? 0;
  const seen = useRef({ id: threadKey, count: messageCount });
  useEffect(() => {
    const el = threadRef.current;
    const added = seen.current.id === threadKey && messageCount > seen.current.count;
    seen.current = { id: threadKey, count: messageCount };
    if (!el || !added) return;
    el.scrollTo({ top: el.scrollHeight, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    const parts = el.querySelectorAll<HTMLElement>("[data-msg]");
    const last = parts[parts.length - 1];
    if (last) blurIn([last], 0, 0, 1.4);
  }, [threadKey, messageCount]);

  useEffect(() => () => {
    if (typing.current) window.clearInterval(typing.current);
  }, []);

  // ---- actions -------------------------------------------------------------
  const patch = useCallback((id: string, change: Partial<DeskTicket>) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? { ...t, ...change } : t)));
  }, []);

  /** Runs `change`, first fading the row out when it will leave the current view. */
  const settle = useCallback(
    (id: string, leavesView: boolean, change: () => void) => {
      if (!leavesView || prefersReducedMotion()) {
        change();
        return;
      }
      setLeaving(id);
      window.setTimeout(() => {
        const map = new Map<string, number>();
        listRef.current?.querySelectorAll<HTMLElement>("[data-id]").forEach((el) => map.set(el.dataset.id ?? "", el.offsetTop));
        tops.current = map;
        setLeaving(null);
        change();
      }, 260);
    },
    [],
  );

  const setStatus = useCallback(
    (ticket: DeskTicket, status: DeskStatus, announce = false) => {
      const previous = ticket.status;
      settle(ticket.id, status !== tab, () => {
        patch(ticket.id, { status, unread: false });
        if (announce) {
          setNotice({
            message: `Ticket ${ticket.id} ${status === "solved" ? "solved" : "reopened"}`,
            undo: () => {
              setNotice(null);
              setTab(previous);
              setSelectedId(ticket.id);
              patch(ticket.id, { status: previous });
            },
          });
        }
      });
    },
    [patch, settle, tab],
  );

  const select = (id: string) => {
    setSelectedId(id);
    setReading(true);
    if (tickets.find((t) => t.id === id)?.unread) patch(id, { unread: false });
  };

  const createTicket = (form: NewTicketForm) => {
    const known = tickets.find((t) => t.customer.email.toLowerCase() === form.email.trim().toLowerCase())?.customer;
    const target = NEW_TICKET_TARGET[form.priority];
    const next = tickets.reduce((max, t) => Math.max(max, Number(t.id.replace(/\D/g, "")) || 0), 0) + 1;
    const ticket: DeskTicket = {
      id: `#${next}`,
      subject: form.subject.trim(),
      customer: known ?? { name: form.name.trim(), email: form.email.trim() },
      channel: form.channel,
      status: "open",
      priority: form.priority,
      updated: "now",
      dueIn: target,
      slaTarget: target,
      messages: [
        {
          id: `${Date.now()}`,
          from: "customer",
          author: known?.name ?? form.name.trim(),
          avatar: known?.avatar,
          time: "Just now",
          body: form.message.trim() || form.subject.trim(),
        },
      ],
    };
    setTickets((prev) => [ticket, ...prev]);
    setTab("open");
    setScope("all");
    setQuery("");
    setSelectedId(ticket.id);
    setReading(true);
    setCreating(false);
    window.setTimeout(() => {
      listRef.current?.querySelector<HTMLElement>(`[data-id="${ticket.id}"]`)?.scrollIntoView({ block: "nearest", behavior: prefersReducedMotion() ? "auto" : "smooth" });
    }, 60);
    setNotice({
      message: `Ticket ${ticket.id} created`,
      undo: () => {
        setNotice(null);
        setTickets((prev) => prev.filter((t) => t.id !== ticket.id));
      },
    });
    onCreate?.(ticket);
  };

  const setDraft = (value: string) => {
    if (selected) setDrafts((prev) => ({ ...prev, [selected.id]: value }));
  };

  const applySuggestion = () => {
    if (!selected?.aiReply) return;
    const text = selected.aiReply;
    const id = selected.id;
    setMode("reply");
    if (typing.current) window.clearInterval(typing.current);
    if (prefersReducedMotion()) {
      setDrafts((prev) => ({ ...prev, [id]: text }));
      return;
    }
    let at = 0;
    typing.current = window.setInterval(() => {
      at = Math.min(text.length, at + 3);
      setDrafts((prev) => ({ ...prev, [id]: text.slice(0, at) }));
      if (at >= text.length && typing.current) window.clearInterval(typing.current);
    }, 14);
    textareaRef.current?.focus();
  };

  const send = () => {
    if (!selected || !draft.trim()) return;
    if (typing.current) window.clearInterval(typing.current);
    const isNote = mode === "note";
    const message: DeskMessage = {
      id: `${selected.id}-${selected.messages.length + 1}`,
      from: isNote ? "note" : "agent",
      author: user.name,
      avatar: user.avatar,
      time: "Just now",
      body: draft.trim(),
    };
    // The first reply claims an unassigned ticket, and a reply to a solved one reopens it.
    const reopens = !isNote && selected.status === "solved";
    patch(selected.id, {
      messages: [...selected.messages, message],
      updated: "now",
      assignee: selected.assignee ?? user.name,
      status: reopens ? "open" : selected.status,
    });
    if (reopens) setTab("open");
    setDrafts((prev) => ({ ...prev, [selected.id]: "" }));
    onSend?.(selected.id, message);
  };

  const onDeskKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("input, textarea, [contenteditable], [role='menu'], [role='dialog']")) return;
    if (event.metaKey || event.ctrlKey || event.altKey) return;
    const at = visible.findIndex((t) => t.id === selected?.id);
    if (event.key === "j" || event.key === "k") {
      const next = visible[at + (event.key === "j" ? 1 : -1)];
      if (next) {
        event.preventDefault();
        select(next.id);
      }
    } else if (event.key === "e" && selected && selected.status !== "solved") {
      event.preventDefault();
      setStatus(selected, "solved", true);
    }
  };

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <div
      onKeyDown={onDeskKey}
      className={cn(
        "@container relative flex h-[700px] w-full min-w-0 flex-col overflow-hidden text-foreground",
        TRAY,
        className,
      )}
    >
      {/* ---- header: the numbers that matter, and the people filter ---- */}
      <header className="flex flex-col gap-3 px-4 pb-3 pt-4 @3xl:px-5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="truncate text-base font-semibold">Support desk</h2>
            <p className="hidden truncate text-xs text-muted-foreground @xl:block">
              <kbd className="font-sans">J</kbd> / <kbd className="font-sans">K</kbd> move between tickets, <kbd className="font-sans">E</kbd> solves
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
          <TableMenu
            title="Show tickets of"
            icon={<InboxIcon className="size-4" />}
            align="end"
            items={SCOPES.map((s) => ({ label: s.label, checked: scope === s.value, onSelect: () => setScope(s.value) }))}
          >
            {SCOPES.find((s) => s.value === scope)?.label}
          </TableMenu>
          <TableAction ref={newTicketRef} primary icon={<PlusIcon className="size-4" />} onClick={() => setCreating(true)}>
            New ticket
          </TableAction>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Open now" value={counts.open + counts.pending} />
          <Stat label="Overdue" value={overdue} tone="danger" />
          <Stat label="Unassigned" value={unassigned} tone="warning" />
        </div>
      </header>

      <div className="flex min-h-0 flex-1 gap-3 px-3 pb-3 @3xl:px-4 @3xl:pb-4">
        {/* ---- queue ---- */}
        <section
          aria-label="Ticket queue"
          className={cn(
            "min-h-0 min-w-0 flex-1 flex-col gap-3 @3xl:flex @3xl:w-[19rem] @3xl:flex-none @5xl:w-[20rem]",
            reading ? "hidden" : "flex",
          )}
        >
          <TableSearch value={query} onChange={setQuery} placeholder="Search tickets" className="sm:w-full" />
          <TablePillTrack
            kind="tabs"
            label="Ticket status"
            value={tab}
            onChange={(value) => setTab(value as DeskStatus)}
            items={(["open", "pending", "solved"] as const).map((value) => ({
              value,
              label: STATUS_LABEL[value],
              count: counts[value],
            }))}
          />
          <div
            ref={listRef}
            {...containerProps}
            role="listbox"
            aria-label="Tickets"
            className="relative -mx-1 flex min-h-0 flex-1 flex-col gap-1 px-1 pb-1 [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <span
              ref={hoverPill}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.04] opacity-0"
            />
            <span
              ref={activePill}
              aria-hidden
              className={cn("pointer-events-none absolute left-0 top-0 rounded-[1.25rem] opacity-0", WELL)}
            />
            {visible.length === 0 && (
              <div className="grid flex-1 place-items-center px-6 py-10 text-center">
                <div className="flex flex-col items-center gap-2 text-muted-foreground">
                  <CheckCircle2Icon className="size-6" animated={false} />
                  <p className="text-sm font-medium text-foreground">{query ? "No tickets match" : "Nothing here"}</p>
                  <p className="text-xs">{query ? "Try another name or ticket number." : "This queue is clear."}</p>
                </div>
              </div>
            )}
            {visible.map((t) => (
              <TicketRow
                key={t.id}
                ticket={t}
                active={t.id === selected?.id}
                leaving={t.id === leaving}
                onSelect={() => {
                  hide();
                  select(t.id);
                }}
              />
            ))}
          </div>
        </section>

        {/* ---- conversation ---- */}
        <section
          ref={paneRef}
          aria-label="Conversation"
          className={cn(
            "min-h-0 min-w-0 flex-1 flex-col rounded-[1.25rem] @3xl:flex",
            reading ? "flex" : "hidden",
          )}
        >
          {selected ? (
            <>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 pb-3">
                <button
                  type="button"
                  aria-label="Back to tickets"
                  onClick={() => setReading(false)}
                  className={cn(
                    "grid size-8 shrink-0 place-items-center rounded-full @3xl:hidden",
                    WELL,
                    WELL_HOVER,
                    "transition-colors duration-500",
                    SOFT,
                    FOCUS,
                  )}
                >
                  <ArrowLeftIcon className="size-4" />
                </button>
                <div className="min-w-0 flex-1 basis-48">
                  <p className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span className="tabular-nums">{selected.id}</span>
                    <TableBadge tone={STATUS_TONE[selected.status]}>{STATUS_LABEL[selected.status]}</TableBadge>
                  </p>
                  <h3 className="truncate text-[15px] font-semibold">{selected.subject}</h3>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <TableMenu
                    title="Assign to"
                    aria-label="Assign ticket"
                    icon={<UserPlusIcon className="size-4" />}
                    items={[
                      ...team.map((a) => ({
                        label: a.name,
                        checked: selected.assignee === a.name,
                        onSelect: () => patch(selected.id, { assignee: a.name }),
                      })),
                      { label: "Unassigned", checked: !selected.assignee, separated: true, onSelect: () => patch(selected.id, { assignee: undefined }) },
                    ]}
                  >
                    {selected.assignee ? selected.assignee.split(" ")[0] : "Assign"}
                  </TableMenu>
                  <TableMenu
                    title="Priority"
                    aria-label="Change priority"
                    icon={<FlagIcon className="size-4" />}
                    items={(Object.keys(PRIORITIES) as DeskPriority[]).map((p) => ({
                      label: PRIORITIES[p].label,
                      checked: selected.priority === p,
                      onSelect: () => patch(selected.id, { priority: p }),
                    }))}
                  >
                    {PRIORITIES[selected.priority].label}
                  </TableMenu>
                  {selected.status === "solved" ? (
                    <TableAction icon={<RotateCcwIcon className="size-4" />} onClick={() => setStatus(selected, "open", true)}>
                      Reopen
                    </TableAction>
                  ) : (
                    <TableAction primary icon={<CheckIcon className="size-4" />} onClick={() => setStatus(selected, "solved", true)}>
                      Solve
                    </TableAction>
                  )}
                </div>
              </div>

              {selected.aiSummary && (
                <div key={selected.id} data-swap className={cn("mb-3 flex gap-3 rounded-[1.25rem] px-3.5 py-3", WELL)}>
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                    <SparklesIcon className="size-3.5" />
                  </span>
                  <p className="line-clamp-2 min-w-0 text-[13px] leading-relaxed">
                    <span className="font-medium text-muted-foreground">Summary </span>
                    {selected.aiSummary}
                  </p>
                </div>
              )}

              <div
                ref={threadRef}
                className="min-h-0 flex-1 space-y-4 [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {selected.messages.map((m) => {
                  const mine = m.from !== "customer";
                  return (
                    <div key={m.id} data-swap data-msg className={cn("flex gap-2.5", mine && "flex-row-reverse")}>
                      <Face name={m.author} src={m.avatar} className="size-8" />
                      <div className={cn("flex min-w-0 max-w-[85%] flex-col gap-1", mine && "items-end")}>
                        <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                          {m.from === "note" && <LockIcon className="size-3" animated={false} />}
                          <span className="font-medium text-foreground">{m.author}</span>
                          <span aria-hidden>·</span>
                          {m.time}
                          {m.from === "note" && <span>· Internal note</span>}
                        </p>
                        <div className={cn("whitespace-pre-line rounded-[1.25rem] px-3.5 py-2.5 text-[13px] leading-relaxed", BUBBLE[m.from])}>
                          {m.body}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* ---- composer ---- */}
              <div className="pt-3">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <TablePillTrack
                    kind="tabs"
                    label="Reply type"
                    value={mode}
                    onChange={(value) => setMode(value as "reply" | "note")}
                    items={[
                      { value: "reply", label: (<><ReplyIcon className="size-4" />Reply</>) },
                      { value: "note", label: (<><LockIcon className="size-4" />Internal note</>) },
                    ]}
                  />
                  {selected.aiReply && mode === "reply" && !draft && (
                    <button
                      type="button"
                      onClick={applySuggestion}
                      className={cn(
                        "inline-flex h-8 items-center gap-1.5 rounded-full bg-primary/10 px-3 text-sm font-medium text-primary transition-[background-color,transform] duration-500 hover:bg-primary/15 active:scale-[0.98]",
                        SOFT,
                        FOCUS,
                      )}
                    >
                      <SparklesIcon className="size-4" />
                      Suggest a reply
                    </button>
                  )}
                </div>
                <div
                  className={cn(
                    "rounded-[1.25rem] p-3 transition-[background-color,box-shadow] duration-500 focus-within:ring-2 focus-within:ring-ring/30",
                    SOFT,
                    mode === "note" ? "bg-amber-500/10" : WELL,
                  )}
                >
                  <textarea
                    ref={textareaRef}
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
                        event.preventDefault();
                        send();
                      }
                    }}
                    rows={3}
                    aria-label={mode === "note" ? "Internal note" : `Reply to ${selected.customer.name}`}
                    placeholder={mode === "note" ? "Only your team will see this" : `Reply to ${selected.customer.name.split(" ")[0]}`}
                    className="block max-h-40 w-full resize-none bg-transparent text-[13px] leading-relaxed outline-none placeholder:text-muted-foreground"
                  />
                  <div className="mt-2 flex items-center justify-between gap-2">
                    {macros.length > 0 ? (
                      <TableMenu
                        title="Macros"
                        aria-label="Insert a macro"
                        align="start"
                        icon={<ZapIcon className="size-4" />}
                        items={macros.map((m) => ({
                          label: m.label,
                          onSelect: () => {
                            setMode("reply");
                            setDraft(m.text.replaceAll("{{name}}", selected.customer.name.split(" ")[0]));
                            textareaRef.current?.focus();
                          },
                        }))}
                      >
                        Macros
                      </TableMenu>
                    ) : (
                      <span />
                    )}
                    <div className="flex items-center gap-2">
                      <span className="hidden text-xs text-muted-foreground @xl:inline">Ctrl Enter to send</span>
                      <TableAction primary disabled={!draft.trim()} onClick={send} icon={<SendIcon className="size-4" />}>
                        {mode === "note" ? "Add note" : "Send"}
                      </TableAction>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="grid flex-1 place-items-center text-center text-sm text-muted-foreground">
              Select a ticket to read it.
            </div>
          )}
        </section>

        {/* ---- customer ---- */}
        {selected && (
          <aside
            aria-label="Customer"
            className="hidden min-h-0 w-[17rem] shrink-0 flex-col gap-4 [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:none] @5xl:flex [&::-webkit-scrollbar]:hidden"
          >
            <CustomerPanel key={selected.id} ticket={selected} others={tickets.filter((t) => t.customer.email === selected.customer.email && t.id !== selected.id)} onOpen={(t) => {
              setTab(t.status);
              select(t.id);
            }} />
          </aside>
        )}
      </div>

      <NewTicketDialog open={creating} onClose={() => setCreating(false)} triggerRef={newTicketRef} onCreate={createTicket} />

      <TableNotice
        message={notice?.message ?? null}
        onUndo={() => notice?.undo()}
        onDismiss={() => setNotice(null)}
      />
    </div>
  );
}

// ==========================================
// QUEUE ROW
// ==========================================
function TicketRow({
  ticket: t,
  active,
  leaving,
  onSelect,
}: {
  ticket: DeskTicket;
  active: boolean;
  leaving: boolean;
  onSelect: () => void;
}) {
  const Channel = CHANNELS[t.channel].icon;
  return (
    <button
      type="button"
      role="option"
      aria-selected={active}
      data-id={t.id}
      data-pill
      data-active={active}
      onClick={onSelect}
      className={cn(
        "relative z-10 flex w-full shrink-0 gap-3 rounded-[1.25rem] px-3 py-3 text-left transition-[opacity,filter,transform] duration-[260ms]",
        SOFT,
        FOCUS,
        leaving && "pointer-events-none -translate-y-1 opacity-0 blur-[6px]",
      )}
    >
      <span className="relative shrink-0">
        <Face name={t.customer.name} src={t.customer.avatar} />
        <span className="absolute -bottom-0.5 -right-0.5 grid size-[18px] place-items-center rounded-full bg-card text-muted-foreground ring-2 ring-card">
          <Channel className="size-2.5" animated={false} />
        </span>
      </span>
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-2">
          <span className={cn("truncate text-sm", t.unread ? "font-semibold" : "font-medium")}>{t.customer.name}</span>
          {t.unread && <span aria-label="Unread" className="size-1.5 shrink-0 rounded-full bg-primary" />}
          <span className="ml-auto shrink-0 text-xs tabular-nums text-muted-foreground">{t.updated}</span>
        </span>
        <span className={cn("truncate text-[13px]", t.unread ? "text-foreground" : "text-muted-foreground")}>{t.subject}</span>
        <span className="flex items-center gap-1.5 pt-0.5">
          <span
            title={`${PRIORITIES[t.priority].label} priority`}
            className={cn("size-2 shrink-0 rounded-full", PRIORITIES[t.priority].dot)}
          />
          {t.dueIn !== undefined && t.status !== "solved" && (
            <TableBadge tone={dueTone(t.dueIn)}>{formatDue(t.dueIn)}</TableBadge>
          )}
          {t.tags?.[0] && (
            <span className="truncate rounded-full bg-foreground/[0.06] px-2 py-0.5 text-[11px] text-muted-foreground">{t.tags[0]}</span>
          )}
        </span>
      </span>
    </button>
  );
}

// ==========================================
// CUSTOMER PANEL
// ==========================================
function CustomerPanel({
  ticket: t,
  others,
  onOpen,
}: {
  ticket: DeskTicket;
  others: DeskTicket[];
  onOpen: (ticket: DeskTicket) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    blurIn(Array.from(ref.current?.querySelectorAll<HTMLElement>("[data-swap]") ?? []), 55, 80, 1.7);
  }, []);

  const target = t.slaTarget ?? 240;
  const used = t.dueIn === undefined ? 0 : Math.min(1, Math.max(0, 1 - t.dueIn / target));
  const late = t.dueIn !== undefined && t.dueIn <= 0;
  const c = t.customer;
  const facts: [string, string | undefined][] = [
    ["Email", c.email],
    ["Company", c.company],
    ["Location", c.location],
    ["Customer since", c.since],
  ];

  return (
    <div ref={ref} className="flex flex-col gap-4">
      <div data-swap className="flex flex-col items-center gap-2 pt-1 text-center">
        <Face name={c.name} src={c.avatar} className="size-14 text-base" />
        <div>
          <p className="text-sm font-semibold">{c.name}</p>
          <p className="text-xs text-muted-foreground">{c.company ?? c.email}</p>
        </div>
        {c.plan && <TableBadge tone="success">{c.plan}</TableBadge>}
      </div>

      {t.dueIn !== undefined && t.status !== "solved" && (
        <div data-swap className={cn("rounded-[1.25rem] p-3.5", WELL)}>
          <p className="mb-2 flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-medium">
              <ClockIcon className="size-3.5" animated={false} />
              Response target
            </span>
            <span className={cn("tabular-nums", late ? "text-rose-600 dark:text-rose-400" : "text-muted-foreground")}>{formatDue(t.dueIn)}</span>
          </p>
          <div className="h-1.5 overflow-hidden rounded-full bg-foreground/10">
            <div
              className={cn("h-full origin-left rounded-full transition-[width] duration-700", SOFT, late ? "bg-rose-500" : used > 0.7 ? "bg-amber-500" : "bg-emerald-500")}
              style={{ width: `${Math.max(used, 0.04) * 100}%` }}
            />
          </div>
        </div>
      )}

      <dl data-swap className="flex flex-col gap-2.5 px-1 text-[13px]">
        {facts.map(([label, value]) =>
          value ? (
            <div key={label} className="flex items-start justify-between gap-3">
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="flex min-w-0 items-center gap-1.5 text-right font-medium">
                {label === "Location" && <GlobeIcon className="size-3.5 shrink-0" animated={false} />}
                <span className="truncate">{value}</span>
              </dd>
            </div>
          ) : null,
        )}
        {c.mrr && (
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-muted-foreground">Revenue</dt>
            <dd className="font-medium tabular-nums">{c.mrr}</dd>
          </div>
        )}
      </dl>

      {t.tags && t.tags.length > 0 && (
        <div data-swap className="flex flex-wrap gap-1.5 px-1">
          {t.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-foreground/[0.06] px-2.5 py-1 text-xs text-muted-foreground">
              {tag}
            </span>
          ))}
        </div>
      )}

      {others.length > 0 && (
        <div data-swap className="flex flex-col gap-1">
          <p className="px-1 text-xs font-medium text-muted-foreground">Other tickets</p>
          {others.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => onOpen(o)}
              className={cn(
                "flex items-center gap-2 rounded-2xl px-3 py-2 text-left text-[13px] transition-colors duration-500 hover:bg-muted/50",
                SOFT,
                FOCUS,
              )}
            >
              <span className="min-w-0 flex-1 truncate">{o.subject}</span>
              <TableBadge tone={STATUS_TONE[o.status]}>{STATUS_LABEL[o.status]}</TableBadge>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ==========================================
// NEW TICKET
// ==========================================
type NewTicketForm = {
  name: string;
  email: string;
  subject: string;
  channel: DeskChannel;
  priority: DeskPriority;
  message: string;
};

const EMPTY_FORM: NewTicketForm = { name: "", email: "", subject: "", channel: "email", priority: "normal", message: "" };

/** Minutes to the first response for a new ticket, by priority. */
const NEW_TICKET_TARGET: Record<DeskPriority, number> = { urgent: 60, high: 240, normal: 480, low: 1440 };

const FIELD =
  "rounded-2xl bg-[#F7F7F6] px-3.5 py-2.5 text-sm font-normal text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30 dark:bg-background/50";

function NewTicketDialog({
  open,
  onClose,
  triggerRef,
  onCreate,
}: {
  open: boolean;
  onClose: () => void;
  triggerRef: MutableRefObject<HTMLElement | null>;
  onCreate: (form: NewTicketForm) => void;
}) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [tried, setTried] = useState(false);
  const missing = !form.name.trim() || !form.subject.trim() || !/^\S+@\S+\.\S+$/.test(form.email.trim());

  const close = () => {
    onClose();
    setTried(false);
    setForm(EMPTY_FORM);
  };

  const submit = (event?: { preventDefault: () => void }) => {
    event?.preventDefault();
    if (missing) {
      setTried(true);
      return;
    }
    onCreate(form);
    setTried(false);
    setForm(EMPTY_FORM);
  };

  const field = (key: "name" | "email" | "subject", label: string, placeholder: string, invalid: boolean, type = "text") => (
    <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
      {label}
      <input
        type={type}
        value={form[key]}
        onChange={(event) => setForm({ ...form, [key]: event.target.value })}
        placeholder={placeholder}
        aria-invalid={tried && invalid}
        className={cn(FIELD, tried && invalid && "ring-2 ring-rose-500/50")}
      />
    </label>
  );

  return (
    <Dialog open={open} onOpenChange={(next) => !next && close()} triggerRef={triggerRef}>
      <DialogContent size="md">
        <DialogHeader>
          <DialogTitle>New ticket</DialogTitle>
          <DialogDescription>Log a request for a customer. It joins the open queue and starts its response timer.</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <form id="new-ticket-form" onSubmit={submit} className="flex flex-col gap-4 pb-2">
            <div className="grid gap-4 sm:grid-cols-2">
              {field("name", "Customer name", "Jordan Lee", !form.name.trim())}
              {field("email", "Email", "jordan@company.com", !/^\S+@\S+\.\S+$/.test(form.email.trim()), "email")}
            </div>
            {field("subject", "Subject", "Webhooks stopped arriving", !form.subject.trim())}
            <div className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
              Channel
              <TablePillTrack
                kind="tabs"
                label="Channel"
                value={form.channel}
                onChange={(value) => setForm({ ...form, channel: value as DeskChannel })}
                items={(Object.keys(CHANNELS) as DeskChannel[]).map((value) => ({ value, label: CHANNELS[value].label }))}
              />
            </div>
            <div className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
              Priority
              <TablePillTrack
                kind="tabs"
                label="Priority"
                value={form.priority}
                onChange={(value) => setForm({ ...form, priority: value as DeskPriority })}
                items={(Object.keys(PRIORITIES) as DeskPriority[])
                  .sort((a, b) => PRIORITIES[a].rank - PRIORITIES[b].rank)
                  .map((value) => ({ value, label: PRIORITIES[value].label }))}
              />
            </div>
            <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
              What do they need?
              <textarea
                rows={3}
                value={form.message}
                onChange={(event) => setForm({ ...form, message: event.target.value })}
                placeholder="The customer's own words, if you have them"
                className={cn(FIELD, "resize-none")}
              />
            </label>
          </form>
        </DialogBody>
        <DialogFooter>
          <DialogClose variant="soft">Cancel</DialogClose>
          <DialogClose
            variant="primary"
            onClick={(event) => {
              event.preventDefault();
              submit();
            }}
          >
            Create ticket
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export default SupportDesk;
