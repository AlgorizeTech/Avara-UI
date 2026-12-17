"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type KeyboardEvent,
} from "react";
import { blurIn, prefersReducedMotion, useActivePill, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  ArrowLeftIcon,
  CircleAlertIcon,
  ClockIcon,
  InboxIcon,
  LayoutGridIcon,
  LifeBuoyIcon,
  LockIcon,
  MessageSquareIcon,
  PlusIcon,
  ReplyIcon,
  SendIcon,
  UserPlusIcon,
  FlagIcon,
  type IconComponent,
} from "../ui/animated-icons";
import {
  FOCUS,
  SOFT,
  TD,
  TH,
  TRAY,
  WELL,
  WELL_HOVER,
  TableAction,
  TableBadge,
  TableMenu,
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
// VARIANTS, COLOURS AND TYPES
// ==========================================
export type SupportVariant = "default" | "minimal" | "glass";
export type SupportColor = "primary" | "indigo" | "rose" | "emerald" | "zinc";
export type SupportLayout = "chat" | "table";

/**
 * Every surface a variant changes, in one place. The tray is the card the whole
 * dashboard sits on, the well is the soft fill inside it, and the modal is the
 * card that floats over it.
 */
const SURFACES: Record<SupportVariant, { tray: string; well: string; wellHover: string; row: string; dialog: string }> = {
  default: {
    tray: TRAY,
    well: WELL,
    wellHover: WELL_HOVER,
    row: "group-hover:bg-[#F7F7F6] dark:group-hover:bg-background/50",
    dialog: "",
  },
  minimal: {
    tray: "rounded-none bg-transparent",
    well: WELL,
    wellHover: WELL_HOVER,
    row: "group-hover:bg-[#F7F7F6] dark:group-hover:bg-background/50",
    dialog: "",
  },
  glass: {
    tray: "rounded-[1.75rem] bg-card/65 ring-1 ring-white/40 backdrop-blur-2xl dark:ring-white/10 shadow-[0_24px_60px_-24px_rgb(0_0_0/0.5)]",
    well: "bg-foreground/[0.05] dark:bg-white/[0.07]",
    wellHover: "hover:bg-foreground/[0.09] dark:hover:bg-white/[0.11]",
    row: "group-hover:bg-foreground/[0.05] dark:group-hover:bg-white/[0.07]",
    dialog:
      "bg-card/50 backdrop-blur-lg backdrop-saturate-150 ring-white/60 dark:bg-card/40 dark:ring-white/15 [&_.text-muted-foreground]:text-foreground/70",
  },
};

/**
 * The accent is the theme's `--primary`, so choosing a colour restyles the
 * send button, the bubbles and the badges together. `primary` leaves the
 * theme alone.
 */
const ACCENTS: Record<SupportColor, CSSProperties | undefined> = {
  primary: undefined,
  indigo: { "--primary": "oklch(0.585 0.2 277)", "--primary-foreground": "oklch(0.985 0 0)" } as CSSProperties,
  rose: { "--primary": "oklch(0.645 0.22 16)", "--primary-foreground": "oklch(0.985 0 0)" } as CSSProperties,
  emerald: { "--primary": "oklch(0.6 0.15 163)", "--primary-foreground": "oklch(0.985 0 0)" } as CSSProperties,
  zinc: { "--primary": "var(--foreground)", "--primary-foreground": "var(--background)" } as CSSProperties,
};

const GLASS_BACKDROP =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg";

const SORT_OPTIONS = ["Newest", "Oldest"];
const FALLBACK_STATUSES = ["Open", "Pending", "Resolved", "Closed"];
const PRIORITY_LEVELS = ["Low", "Medium", "High", "Urgent"];

export type TicketContact = {
  name: string;
  email: string;
  phone: string;
  identifier: string;
};
export type TicketSLA = { firstResponse: string; resolution: string };
export type TicketMessage = {
  id: string | number;
  type: "received" | "sent";
  sender: string;
  initials: string;
  /** A Tailwind background class for the face, such as `bg-blue-600`. */
  color?: string;
  message: string;
  time: string;
  showAvatar: boolean;
  /** An internal note: shown to the team only and drawn in amber. */
  internal?: boolean;
};
export type Ticket = {
  id: string;
  title: string;
  author: string;
  company: string;
  initials: string;
  /** A Tailwind background class for the face. Leave empty for a colour picked from the name. */
  color: string;
  status: string;
  time: string;
  contact: TicketContact;
  sla: TicketSLA;
  properties: Record<string, string>;
  chatHistory: TicketMessage[];
};

export type SupportData = {
  header: { title: string; subtitle: string };
  filters: { id: string; label: string; count: number | null; icon: string }[];
  emptyState: { greetingPrefix: string; userName: string; message: string };
  replySection: { tabs: string[]; placeholder: string; buttonText: string };
  detailsSection: { tabs: string[]; dropdownOptions: Record<string, string[]> };
  tickets: Ticket[];
};

export interface SupportDashboardProps {
  data?: SupportData;
  variant?: SupportVariant;
  color?: SupportColor;
  layout?: SupportLayout;
  /** The photo behind the `glass` variant. */
  bgImage?: string;
  /** Corner rounding of the card: a number of pixels, a CSS length, or a Tailwind class. */
  rounded?: string | number;
  className?: string;
  style?: CSSProperties;
}

const FILTER_ICONS: Record<string, IconComponent> = { Inbox: InboxIcon, Clock: ClockIcon };

/** The icon a filter names in the data, or the inbox when it names none we know. */
function FilterIcon({ name }: { name?: string }) {
  const Icon = (name && FILTER_ICONS[name]) || InboxIcon;
  return <Icon className="size-4" />;
}

// ==========================================
// SMALL PARTS
// ==========================================
function hue(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

function initialsOf(name: string) {
  const parts = name.trim().split(/\s+/);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

const capitalise = (text: string) => (text ? text[0].toUpperCase() + text.slice(1) : text);

function statusTone(status: string): TableBadgeTone {
  const key = status.toLowerCase();
  if (key === "open") return "info";
  if (key === "pending") return "warning";
  if (key === "resolved" || key === "solved") return "success";
  return "neutral";
}

function priorityTone(priority: string | undefined): TableBadgeTone {
  const key = (priority ?? "").toLowerCase();
  if (key === "urgent") return "danger";
  if (key === "high") return "warning";
  if (key === "medium") return "info";
  return "neutral";
}

function radiusOf(rounded?: string | number): { className?: string; style?: CSSProperties } {
  if (rounded === undefined) return {};
  if (typeof rounded === "number") return { style: { borderRadius: rounded } };
  if (/^[\d.]+(px|rem|em|%)$/.test(rounded) || /^(var|calc)\(/.test(rounded)) return { style: { borderRadius: rounded } };
  return { className: rounded };
}

/** The colour class from the data when there is one, otherwise a colour that stays the same for the name. */
function Face({ name, color, text, className }: { name: string; color?: string; text?: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden rounded-full text-xs font-medium text-white",
        className ?? "size-10",
        color,
      )}
      style={color ? undefined : { background: `oklch(0.62 0.15 ${hue(name)})` }}
    >
      {text || initialsOf(name)}
    </span>
  );
}

/** A number that blurs in again when it changes, so a count never just flips. */
function Stat({
  label,
  value,
  tone,
  icon: Icon,
  well,
}: {
  label: string;
  value: number;
  tone?: "danger" | "accent";
  icon: IconComponent;
  well: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const last = useRef(value);
  useEffect(() => {
    if (last.current === value || !ref.current) return;
    last.current = value;
    blurIn([ref.current], 0, 0, 1.7);
  }, [value]);
  return (
    <div className={cn("flex min-w-0 flex-col gap-1 rounded-[1.25rem] px-4 py-3", well)}>
      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <Icon className="size-3.5 shrink-0" animated={false} />
        <span className="truncate">{label}</span>
      </span>
      <span
        ref={ref}
        className={cn(
          "text-2xl font-semibold tabular-nums",
          tone === "danger" ? "text-rose-600 dark:text-rose-400" : tone === "accent" ? "text-primary" : "text-foreground",
        )}
      >
        {value}
      </span>
    </div>
  );
}

// ==========================================
// THREAD AND COMPOSER
// ==========================================
function Thread({ messages, well }: { messages: TicketMessage[]; well: string }) {
  return (
    <>
      {messages.map((m) => {
        const agent = m.type === "sent";
        return (
          <div key={m.id} data-msg className={cn("flex gap-2.5", agent && "flex-row-reverse")}>
            <span className={cn("shrink-0", !m.showAvatar && "invisible")}>
              <Face name={m.sender} color={m.color} text={m.initials} className="size-8" />
            </span>
            <div className={cn("flex min-w-0 max-w-[85%] flex-col gap-1", agent ? "items-end" : "items-start")}>
              <span className="flex items-center gap-2 px-1 text-xs">
                <span className="font-medium">{m.sender}</span>
                <span className="text-muted-foreground">{m.time}</span>
                {m.internal && (
                  <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
                    <LockIcon className="size-3" animated={false} />
                    Note
                  </span>
                )}
              </span>
              <div
                className={cn(
                  "whitespace-pre-wrap break-words rounded-[1.25rem] px-4 py-2.5 text-[13px] leading-relaxed",
                  m.internal ? "rounded-tr-md bg-amber-500/10" : agent ? "rounded-tr-md bg-primary/10" : cn("rounded-tl-md", well),
                )}
              >
                {m.message}
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

function Composer({
  tabs,
  placeholder,
  buttonText,
  well,
  onSend,
}: {
  tabs: string[];
  placeholder: string;
  buttonText: string;
  well: string;
  onSend: (text: string, internal: boolean) => void;
}) {
  const [tab, setTab] = useState(tabs[0] ?? "Reply");
  const [text, setText] = useState("");
  const internal = tabs.indexOf(tab) > 0;

  const submit = () => {
    const value = text.trim();
    if (!value) return;
    onSend(value, internal);
    setText("");
  };

  return (
    <div data-swap className="pt-3">
      {tabs.length > 1 && (
        <div className="mb-2">
          <TablePillTrack
            kind="tabs"
            label="Reply type"
            value={tab}
            onChange={setTab}
            items={tabs.map((name, index) => ({
              value: name,
              label: (
                <>
                  {index === 0 ? <ReplyIcon className="size-4" /> : <LockIcon className="size-4" />}
                  {name}
                </>
              ),
            }))}
          />
        </div>
      )}
      <div
        className={cn(
          "rounded-[1.25rem] p-3 transition-[background-color,box-shadow] duration-500 focus-within:ring-2 focus-within:ring-ring/30",
          SOFT,
          internal ? "bg-amber-500/10" : well,
        )}
      >
        <textarea
          value={text}
          onChange={(event) => setText(event.target.value)}
          onKeyDown={(event: KeyboardEvent<HTMLTextAreaElement>) => {
            if (event.key === "Enter" && (event.ctrlKey || event.metaKey)) {
              event.preventDefault();
              submit();
            }
          }}
          rows={3}
          aria-label={internal ? "Internal note" : "Reply"}
          placeholder={internal ? "Only your team will see this" : placeholder}
          className="block max-h-40 w-full resize-none bg-transparent text-[13px] leading-relaxed outline-none placeholder:text-muted-foreground"
        />
        <div className="mt-2 flex items-center justify-end gap-2">
          <span className="hidden text-xs text-muted-foreground @xl:inline">Ctrl Enter to send</span>
          <TableAction primary disabled={!text.trim()} onClick={submit} icon={<SendIcon className="size-4" />}>
            {internal ? "Add note" : buttonText}
          </TableAction>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// CONVERSATION
// ==========================================
function Conversation({
  ticket,
  data,
  well,
  onPatch,
  onSend,
  onBack,
  bare,
}: {
  ticket: Ticket;
  data: SupportData;
  well: string;
  onPatch: (id: string, change: (t: Ticket) => Ticket) => void;
  onSend: (id: string, text: string, internal: boolean) => void;
  /** Shown on narrow screens, to return to the list. */
  onBack?: () => void;
  /** Leaves out the ticket's own title row, for a dialog that already shows it. */
  bare?: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const threadRef = useRef<HTMLDivElement>(null);
  const count = ticket.chatHistory.length;
  const seen = useRef(count);
  const options = data.detailsSection.dropdownOptions;

  // The ticket arrives in parts. This pane is keyed by ticket, so it plays once per ticket.
  useEffect(() => {
    blurIn(Array.from(rootRef.current?.querySelectorAll<HTMLElement>("[data-swap]") ?? []), 55, 30, 1.5);
    threadRef.current?.scrollTo({ top: threadRef.current.scrollHeight });
  }, []);

  // A message added to the open ticket blurs in on its own and the thread follows it down.
  useEffect(() => {
    if (count <= seen.current) {
      seen.current = count;
      return;
    }
    seen.current = count;
    const el = threadRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: prefersReducedMotion() ? "auto" : "smooth" });
    const parts = el.querySelectorAll<HTMLElement>("[data-msg]");
    const last = parts[parts.length - 1];
    if (last) blurIn([last], 0, 0, 1.4);
  }, [count]);

  const setProperty = (key: string, value: string) =>
    onPatch(ticket.id, (t) => ({
      ...t,
      status: key === "status" ? value.toLowerCase() : t.status,
      properties: { ...t.properties, [key]: value },
    }));

  const statuses = options.status ?? FALLBACK_STATUSES;
  const people = options.assignedTo ?? [];
  const priorities = options.priority ?? PRIORITY_LEVELS;
  const status = ticket.properties.status ?? capitalise(ticket.status);

  return (
    <div ref={rootRef} className="flex min-h-0 flex-1 flex-col">
      {!bare && (
      <div data-swap className="flex items-center gap-3 pb-3">
        {onBack && (
          <button
            type="button"
            aria-label="Back to tickets"
            onClick={onBack}
            className={cn("grid size-8 shrink-0 place-items-center rounded-full @3xl:hidden", well, "transition-colors duration-500", SOFT, FOCUS)}
          >
            <ArrowLeftIcon className="size-4" />
          </button>
        )}
        <Face name={ticket.author} color={ticket.color} text={ticket.initials} className="size-9" />
        <div className="min-w-0 flex-1">
          <p className="flex items-center gap-2 text-xs text-muted-foreground">
            <span className="tabular-nums">{ticket.id}</span>
            <TableBadge tone={statusTone(status)}>{status}</TableBadge>
          </p>
          <h3 className="truncate text-[15px] font-semibold">{ticket.title}</h3>
        </div>
      </div>

      )}

      <div data-swap className="flex flex-wrap items-center gap-2 pb-3">
        <span className="mr-1 truncate text-xs text-muted-foreground">
          {ticket.author} · {ticket.company}
        </span>
        <TableMenu
          title="Status"
          aria-label="Change status"
          icon={<CircleAlertIcon className="size-4" />}
          items={statuses.map((s) => ({
            label: s,
            checked: s.toLowerCase() === ticket.status.toLowerCase(),
            onSelect: () => setProperty("status", s),
          }))}
        >
          {status}
        </TableMenu>
        {people.length > 0 && (
          <TableMenu
            title="Assign to"
            aria-label="Assign ticket"
            icon={<UserPlusIcon className="size-4" />}
            items={people.map((p) => ({ label: p, checked: ticket.properties.assignedTo === p, onSelect: () => setProperty("assignedTo", p) }))}
          >
            {ticket.properties.assignedTo || "Assign"}
          </TableMenu>
        )}
        <TableMenu
          title="Priority"
          aria-label="Change priority"
          icon={<FlagIcon className="size-4" />}
          items={priorities.map((p) => ({ label: p, checked: ticket.properties.priority === p, onSelect: () => setProperty("priority", p) }))}
        >
          {ticket.properties.priority || "Priority"}
        </TableMenu>
      </div>

      <div
        ref={threadRef}
        data-swap
        className="min-h-0 flex-1 space-y-4 [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <Thread messages={ticket.chatHistory} well={well} />
      </div>

      <Composer
        tabs={data.replySection.tabs}
        placeholder={data.replySection.placeholder}
        buttonText={data.replySection.buttonText}
        well={well}
        onSend={(text, internal) => onSend(ticket.id, text, internal)}
      />
    </div>
  );
}

// ==========================================
// DETAILS PANE
// ==========================================
function Details({ ticket, tickets, tabs, well }: { ticket: Ticket; tickets: Ticket[]; tabs: string[]; well: string }) {
  const [tab, setTab] = useState(tabs[0] ?? "User");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    blurIn(Array.from(ref.current?.querySelectorAll<HTMLElement>("[data-swap]") ?? []), 55, 40, 1.6);
  }, [tab]);

  const same = tickets.filter((t) => t.company === ticket.company);
  const sections: { title: string; rows: [string, string][] }[] =
    tab.toLowerCase() === "company"
      ? [
          {
            title: "Company",
            rows: [
              ["Name", ticket.company],
              ["Domain", `${ticket.company.toLowerCase().replace(/[^a-z0-9]+/g, "")}.com`],
              ["Tickets", String(same.length)],
            ],
          },
          {
            title: "Team",
            rows: [
              ["Group", ticket.properties.group || "Support"],
              ["Assigned to", ticket.properties.assignedTo || "Unassigned"],
              ["Category", ticket.properties.type || "Question"],
            ],
          },
        ]
      : [
          {
            title: "Contact",
            rows: [
              ["Name", ticket.contact.name],
              ["Email", ticket.contact.email],
              ["Phone", ticket.contact.phone],
              ["Username", ticket.contact.identifier],
            ],
          },
          {
            title: "Response targets",
            rows: [
              ["First reply", ticket.sla.firstResponse],
              ["Resolution", ticket.sla.resolution],
            ],
          },
          {
            title: "Activity",
            rows: [
              ["Started", ticket.chatHistory[0]?.time ?? ticket.time],
              ["Updated", ticket.time],
              ["Messages", String(ticket.chatHistory.length)],
            ],
          },
        ];

  return (
    <div ref={ref} className="flex flex-col gap-3">
      <div data-swap className="flex flex-col items-center gap-2 pt-1 text-center">
        <Face name={ticket.author} color={ticket.color} text={ticket.initials} className="size-14 text-base" />
        <div>
          <p className="text-sm font-semibold">{ticket.author}</p>
          <p className="text-xs text-muted-foreground">{ticket.company}</p>
        </div>
      </div>
      {tabs.length > 1 && (
        <TablePillTrack kind="tabs" label="Details" value={tab} onChange={setTab} items={tabs.map((name) => ({ value: name, label: name }))} />
      )}
      {sections.map((section) => (
        <div key={section.title} data-swap className={cn("rounded-[1.25rem] p-3.5", well)}>
          <p className="mb-2.5 text-xs font-medium text-muted-foreground">{section.title}</p>
          <dl className="flex flex-col gap-2 text-[13px]">
            {section.rows.map(([label, value]) => (
              <div key={label} className="flex items-start justify-between gap-3">
                <dt className="shrink-0 text-muted-foreground">{label}</dt>
                <dd className="min-w-0 truncate text-right font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ))}
    </div>
  );
}

// ==========================================
// QUEUE ROW
// ==========================================
function TicketRow({ ticket: t, active, onSelect }: { ticket: Ticket; active: boolean; onSelect: () => void }) {
  const priority = t.properties.priority;
  return (
    <button
      type="button"
      role="option"
      aria-selected={active}
      data-id={t.id}
      data-pill
      data-active={active}
      onClick={onSelect}
      className={cn("relative z-10 flex w-full shrink-0 gap-3 rounded-[1.25rem] px-3 py-3 text-left", SOFT, FOCUS)}
    >
      <Face name={t.author} color={t.color} text={t.initials} className="size-10" />
      <span className="flex min-w-0 flex-1 flex-col gap-1">
        <span className="flex items-center gap-2">
          <span className="truncate text-sm font-medium">{t.author}</span>
          <span className="ml-auto shrink-0 text-xs tabular-nums text-muted-foreground">{t.time}</span>
        </span>
        <span className="truncate text-[13px] text-muted-foreground">{t.title}</span>
        <span className="flex items-center gap-1.5 pt-0.5">
          <span className="text-xs tabular-nums text-muted-foreground">{t.id}</span>
          {priority && <TableBadge tone={priorityTone(priority)}>{priority}</TableBadge>}
        </span>
      </span>
    </button>
  );
}

// ==========================================
// THE DASHBOARD
// ==========================================
export default function SupportDashboard({
  data,
  variant = "default",
  color = "primary",
  layout = "chat",
  bgImage,
  rounded,
  className,
  style: customStyle,
}: SupportDashboardProps) {
  const [tickets, setTickets] = useState<Ticket[]>(data?.tickets ?? []);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [reading, setReading] = useState(false);
  const [modalId, setModalId] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState(() => data?.filters?.find((f) => f.id === "status")?.label ?? "All");
  const [sortOrder, setSortOrder] = useState(() => data?.filters?.find((f) => f.id === "sort")?.label ?? "Newest");
  const [form, setForm] = useState({ title: "", author: "", priority: "Medium", message: "" });

  const listRef = useRef<HTMLDivElement>(null);
  const newTicketRef = useRef<HTMLButtonElement | null>(null);
  const rowRef = useRef<HTMLElement | null>(null);
  const tableRef = useRef<HTMLTableSectionElement>(null);
  const { containerProps, pillRef: hoverPill } = useHoverPill<HTMLDivElement>();
  const activePill = useActivePill();

  const surface = SURFACES[variant] ?? SURFACES.default;
  const statusOptions = useMemo(() => ["All", ...(data?.detailsSection?.dropdownOptions?.status ?? FALLBACK_STATUSES)], [data]);

  const visible = useMemo(() => {
    const needle = query.trim().toLowerCase();
    const matches = tickets.filter(
      (t) =>
        (statusFilter === "All" || t.status.toLowerCase() === statusFilter.toLowerCase()) &&
        (!needle || [t.id, t.title, t.author, t.company].join(" ").toLowerCase().includes(needle)),
    );
    // `time` is a display string ("10m ago"), not a timestamp, so the incoming order is the only chronology: newest first.
    return sortOrder === "Oldest" ? [...matches].reverse() : matches;
  }, [tickets, statusFilter, sortOrder, query]);

  const tableRows = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? tickets.filter((t) => [t.id, t.title, t.author, t.company].join(" ").toLowerCase().includes(needle)) : tickets;
  }, [tickets, query]);

  const selected = tickets.find((t) => t.id === selectedId) ?? null;
  const modalTicket = tickets.find((t) => t.id === modalId) ?? null;
  const viewKey = `${layout}|${statusFilter}|${sortOrder}|${query}`;

  // Rows arrive when the view changes. Replying or editing a ticket does not replay it.
  useEffect(() => {
    const root = layout === "table" ? tableRef.current : listRef.current;
    const rows = Array.from(root?.querySelectorAll<HTMLElement>("[data-id]") ?? []);
    blurIn(rows.slice(0, 8), 40, 40, 1.4);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewKey]);

  const patchTicket = useCallback((id: string, change: (t: Ticket) => Ticket) => {
    setTickets((prev) => prev.map((t) => (t.id === id ? change(t) : t)));
  }, []);

  const closeModal = useCallback(() => setModalId(null), []);
  const closeForm = useCallback(() => setCreating(false), []);

  if (!data || !data.tickets) {
    return (
      <div className={cn("flex h-[500px] w-full items-center justify-center text-sm text-muted-foreground", surface.tray)}>
        Please pass the data prop to SupportDashboard
      </div>
    );
  }

  const sendReply = (id: string, text: string, internal: boolean) => {
    const agent = data.emptyState.userName || "Agent";
    patchTicket(id, (t) => ({
      ...t,
      time: "Just now",
      chatHistory: [
        ...t.chatHistory,
        {
          id: Date.now(),
          type: "sent",
          sender: agent,
          initials: initialsOf(agent),
          message: text,
          time: "Just now",
          showAvatar: false,
          internal,
        },
      ],
    }));
  };

  const createTicket = (event: FormEvent) => {
    event.preventDefault();
    const title = form.title.trim();
    const author = form.author.trim();
    if (!title || !author) return;
    const made: Ticket = {
      id: `#${Math.floor(1000 + Math.random() * 9000)}`,
      title,
      author,
      company: "New customer",
      initials: initialsOf(author),
      color: "",
      status: "open",
      time: "Just now",
      contact: { name: author, email: `${author.toLowerCase().replace(/\s+/g, ".")}@example.com`, phone: "Not added", identifier: "new_user" },
      sla: { firstResponse: "Pending", resolution: "Pending" },
      properties: { status: "Open", group: "Support", assignedTo: "Unassigned", priority: form.priority, type: "Question" },
      chatHistory: [
        {
          id: Date.now(),
          type: "received",
          sender: author,
          initials: initialsOf(author),
          message: form.message.trim() || "No description provided.",
          time: "Just now",
          showAvatar: true,
        },
      ],
    };
    setTickets((prev) => [made, ...prev]);
    setCreating(false);
    setForm({ title: "", author: "", priority: "Medium", message: "" });
    if (layout === "chat") {
      setStatusFilter("All");
      setSelectedId(made.id);
      setReading(true);
    }
  };

  const open = (id: string, from?: HTMLElement) => {
    if (layout === "table") {
      rowRef.current = from ?? null;
      setModalId(id);
    } else {
      setSelectedId(id);
      setReading(true);
    }
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    if (layout !== "chat" || event.ctrlKey || event.metaKey || event.altKey) return;
    if ((event.target as HTMLElement).closest("input, textarea, [role='menu'], [role='dialog']")) return;
    const step = event.key === "j" ? 1 : event.key === "k" ? -1 : 0;
    if (!step || visible.length === 0) return;
    event.preventDefault();
    const index = visible.findIndex((t) => t.id === selectedId);
    const next = visible[Math.min(visible.length - 1, Math.max(0, index + step))];
    setSelectedId(next.id);
  };

  // ---- derived numbers for the table's header ------------------------------
  const openCount = tickets.filter((t) => t.status.toLowerCase() === "open").length;
  const urgentCount = tickets.filter((t) => ["high", "urgent"].includes((t.properties.priority ?? "").toLowerCase())).length;
  const iconOf = (id: string) => data.filters.find((f) => f.id === id)?.icon;
  const radius = radiusOf(rounded);
  const accent = ACCENTS[color] ?? ACCENTS.primary;

  const card = (
    <div
      onKeyDown={onKey}
      style={{ ...accent, ...(variant === "glass" ? undefined : customStyle), ...radius.style }}
      className={cn(
        "@container not-prose relative flex h-[700px] w-full min-w-0 flex-col overflow-hidden text-foreground",
        surface.tray,
        radius.className,
        className,
      )}
    >
      {/* ---- header ---- */}
      <header className="flex items-center gap-3 px-4 pb-3 pt-4 @3xl:px-5">
        <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-primary", surface.well)}>
          {layout === "table" ? <LayoutGridIcon className="size-4" /> : <MessageSquareIcon className="size-4" />}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate text-base font-semibold">{data.header.title}</h2>
          <p className="truncate text-xs text-muted-foreground">{layout === "table" ? "System overview" : data.header.subtitle}</p>
        </div>
        <TableAction ref={newTicketRef} primary icon={<PlusIcon className="size-4" />} onClick={() => setCreating(true)}>
          New ticket
        </TableAction>
      </header>

      {layout === "table" ? (
        /* ---------------------------------------------------------
           TABLE LAYOUT
           --------------------------------------------------------- */
        <div className="flex min-h-0 flex-1 flex-col gap-3 px-3 pb-3 @3xl:px-4 @3xl:pb-4">
          <div className="grid grid-cols-1 gap-2 @xl:grid-cols-3">
            <Stat label="Total tickets" value={tickets.length} icon={InboxIcon} well={surface.well} />
            <Stat label="Open" value={openCount} icon={ClockIcon} tone="accent" well={surface.well} />
            <Stat label="High priority" value={urgentCount} icon={CircleAlertIcon} tone="danger" well={surface.well} />
          </div>
          <TableSearch value={query} onChange={setQuery} placeholder="Search tickets" className="sm:w-full @3xl:w-72" />
          <div className="min-h-0 flex-1 [overflow-x:auto] [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <table className="w-full min-w-[34rem] border-separate border-spacing-0 text-left text-sm">
              <thead>
                <tr>
                  {["Ticket", "Subject and requester", "Priority", "Status", "Updated"].map((label, i) => (
                    <th
                      key={label}
                      scope="col"
                      className={cn(TH, "px-4", surface.well, i === 4 && "text-right", i === 0 && "w-20")}
                    >
                      {label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody ref={tableRef}>
                {tableRows.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-4 py-12 text-center text-sm text-muted-foreground">
                      No tickets match
                    </td>
                  </tr>
                )}
                {tableRows.map((t) => {
                  const status = t.properties.status ?? capitalise(t.status);
                  return (
                    <tr
                      key={t.id}
                      data-id={t.id}
                      tabIndex={0}
                      onClick={(event) => open(t.id, event.currentTarget)}
                      onKeyDown={(event) => {
                        if (event.key === "Enter") open(t.id, event.currentTarget);
                      }}
                      className={cn("group cursor-pointer outline-none", FOCUS)}
                    >
                      <td className={cn(TD, surface.row, SOFT, "tabular-nums text-muted-foreground")}>{t.id}</td>
                      <td className={cn(TD, surface.row, SOFT, "min-w-[14rem]")}>
                        <span className="flex items-center gap-3">
                          <Face name={t.author} color={t.color} text={t.initials} className="size-8" />
                          <span className="flex min-w-0 flex-col">
                            <span className="truncate font-medium">{t.title}</span>
                            <span className="truncate text-xs text-muted-foreground">
                              {t.author} · {t.company}
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className={cn(TD, surface.row, SOFT)}>
                        <TableBadge tone={priorityTone(t.properties.priority)}>{t.properties.priority ?? "Normal"}</TableBadge>
                      </td>
                      <td className={cn(TD, surface.row, SOFT)}>
                        <TableBadge tone={statusTone(status)}>{status}</TableBadge>
                      </td>
                      <td className={cn(TD, surface.row, SOFT, "whitespace-nowrap text-right text-xs tabular-nums text-muted-foreground")}>
                        {t.time}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* ---------------------------------------------------------
           CHAT LAYOUT: queue, conversation, details
           --------------------------------------------------------- */
        <div className="flex min-h-0 flex-1 gap-3 px-3 pb-3 @3xl:px-4 @3xl:pb-4">
          <section
            aria-label="Ticket queue"
            className={cn(
              "min-h-0 min-w-0 flex-1 flex-col gap-3 @3xl:flex @3xl:w-[19rem] @3xl:flex-none @5xl:w-[20rem]",
              reading ? "hidden" : "flex",
            )}
          >
            <TableSearch value={query} onChange={setQuery} placeholder="Search tickets" className="sm:w-full" />
            <div className="flex flex-wrap items-center gap-2">
              <TableMenu
                title="Status"
                aria-label="Filter by status"
                align="start"
                icon={<FilterIcon name={iconOf("status")} />}
                items={statusOptions.map((option) => ({
                  label: option,
                  checked: option.toLowerCase() === statusFilter.toLowerCase(),
                  hint: option === "All" ? tickets.length : tickets.filter((t) => t.status.toLowerCase() === option.toLowerCase()).length,
                  onSelect: () => setStatusFilter(option),
                }))}
              >
                {statusFilter}
              </TableMenu>
              <TableMenu
                title="Sort by"
                aria-label="Sort tickets"
                align="start"
                icon={<FilterIcon name={iconOf("sort")} />}
                items={SORT_OPTIONS.map((option) => ({ label: option, checked: option === sortOrder, onSelect: () => setSortOrder(option) }))}
              >
                {sortOrder}
              </TableMenu>
            </div>
            <div
              ref={listRef}
              {...containerProps}
              role="listbox"
              aria-label="Tickets"
              className="relative -mx-1 flex min-h-0 flex-1 flex-col gap-1 px-1 pb-1 [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <span ref={hoverPill} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.04] opacity-0" />
              <span ref={activePill} aria-hidden className={cn("pointer-events-none absolute left-0 top-0 rounded-[1.25rem] opacity-0", surface.well)} />
              {visible.length === 0 && (
                <div className="grid flex-1 place-items-center px-6 py-10 text-center">
                  <div className="flex flex-col items-center gap-2 text-muted-foreground">
                    <InboxIcon className="size-6" animated={false} />
                    <p className="text-sm font-medium text-foreground">No tickets match</p>
                    <p className="text-xs">Try another filter or search.</p>
                  </div>
                </div>
              )}
              {visible.map((t) => (
                <TicketRow key={t.id} ticket={t} active={t.id === selectedId} onSelect={() => open(t.id)} />
              ))}
            </div>
          </section>

          <section
            aria-label="Conversation"
            className={cn("min-h-0 min-w-0 flex-1 flex-col @3xl:flex", reading ? "flex" : "hidden")}
          >
            {selected ? (
              <Conversation
                key={selected.id}
                ticket={selected}
                data={data}
                well={surface.well}
                onPatch={patchTicket}
                onSend={sendReply}
                onBack={() => setReading(false)}
              />
            ) : (
              <div className="grid flex-1 place-items-center px-6 text-center">
                <div className="flex max-w-xs flex-col items-center gap-3">
                  <span className={cn("grid size-16 place-items-center rounded-full text-primary", surface.well)}>
                    <LifeBuoyIcon className="size-7" />
                  </span>
                  <p className="text-lg font-semibold">
                    {data.emptyState.greetingPrefix} {data.emptyState.userName}!
                  </p>
                  <p className="text-sm text-muted-foreground">{data.emptyState.message}</p>
                  <p className="hidden text-xs text-muted-foreground @xl:block">
                    <kbd className="font-sans">J</kbd> / <kbd className="font-sans">K</kbd> move between tickets
                  </p>
                </div>
              </div>
            )}
          </section>

          {selected && (
            <aside
              aria-label="Details"
              className="hidden min-h-0 w-[17rem] shrink-0 flex-col [overflow-x:hidden] [overflow-y:auto] [scrollbar-width:none] @5xl:flex [&::-webkit-scrollbar]:hidden"
            >
              <Details key={selected.id} ticket={selected} tickets={tickets} tabs={data.detailsSection.tabs} well={surface.well} />
            </aside>
          )}
        </div>
      )}

      {/* ---- table layout: the conversation opens as a dialog, growing out of its row ---- */}
      <Dialog open={modalTicket !== null} onOpenChange={(next) => !next && closeModal()} triggerRef={rowRef}>
        <DialogContent size="lg" style={accent} className={cn("h-[40rem]", surface.dialog)} dropClassName={surface.dialog}>
          {modalTicket && (
            <>
              <DialogHeader>
                <DialogTitle className="max-w-full truncate">{modalTicket.title}</DialogTitle>
                <DialogDescription>
                  {modalTicket.id} · {modalTicket.author}, {modalTicket.company}
                </DialogDescription>
              </DialogHeader>
              <div className="@container flex min-h-0 flex-1 flex-col px-6 pb-6">
                <Conversation
                  key={modalTicket.id}
                  bare
                  ticket={modalTicket}
                  data={data}
                  well={surface.well}
                  onPatch={patchTicket}
                  onSend={sendReply}
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* ---- new ticket ---- */}
      <Dialog open={creating} onOpenChange={(next) => !next && closeForm()} triggerRef={newTicketRef}>
        <DialogContent size="md" style={accent} className={surface.dialog} dropClassName={surface.dialog}>
          <DialogHeader>
            <DialogTitle>New ticket</DialogTitle>
            <DialogDescription>Log a request for a customer. It opens in the queue straight away.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            <form id="new-support-ticket" onSubmit={createTicket} className="flex flex-col gap-4 pb-2">
              {(
                [
                  ["Subject", "title", "Cannot access my account"],
                  ["Customer name", "author", "Jordan Lee"],
                ] as const
              ).map(([label, key, hint]) => (
                <label key={key} className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
                  {label}
                  <input
                    required
                    value={form[key]}
                    onChange={(event) => setForm({ ...form, [key]: event.target.value })}
                    placeholder={hint}
                    className={cn(
                      "rounded-2xl px-3.5 py-2.5 text-sm font-normal text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30",
                      surface.well,
                    )}
                  />
                </label>
              ))}
              <div className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
                Priority
                <TablePillTrack
                  kind="tabs"
                  label="Priority"
                  value={form.priority}
                  onChange={(priority) => setForm({ ...form, priority })}
                  items={PRIORITY_LEVELS.map((p) => ({ value: p, label: p }))}
                />
              </div>
              <label className="flex flex-col gap-1.5 text-xs font-medium text-muted-foreground">
                First message
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder="Describe the issue"
                  className={cn(
                    "resize-none rounded-2xl px-3.5 py-2.5 text-sm font-normal text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30",
                    surface.well,
                  )}
                />
              </label>
            </form>
          </DialogBody>
          <DialogFooter>
            <DialogClose variant="soft">Cancel</DialogClose>
            <DialogClose
              variant="primary"
              onClick={(event) => {
                // Stay open until the form is valid: requestSubmit runs the browser's checks and then createTicket.
                event.preventDefault();
                (document.getElementById("new-support-ticket") as HTMLFormElement | null)?.requestSubmit();
              }}
            >
              Create ticket
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );

  if (variant === "glass") {
    return (
      <div
        className="relative isolate flex min-h-[720px] w-full items-center justify-center overflow-hidden rounded-3xl p-2 sm:p-6 md:p-8"
        style={customStyle}
      >
        <img
          src={bgImage || GLASS_BACKDROP}
          alt=""
          className="pointer-events-none absolute inset-0 -z-10 size-full select-none object-cover"
          draggable={false}
        />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-black/35" />
        {card}
      </div>
    );
  }

  return card;
}
