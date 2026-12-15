"use client";

import {
  Fragment,
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { blurIn, prefersReducedMotion, useHoverPill, useSwapBlur } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  ArchiveIcon,
  ArrowLeftIcon,
  CheckIcon,
  ChevronDownIcon,
  FileTextIcon,
  InboxIcon,
  MailIcon,
  Link2Icon,
  MenuIcon,
  PaperclipIcon,
  PencilIcon,
  ReplyIcon,
  RotateCcwIcon,
  RotateCwIcon,
  SearchIcon,
  SendIcon,
  SmilePlusIcon,
  SparklesIcon,
  StarIcon,
  Trash2Icon,
  XIcon,
  type IconComponent,
} from "../ui/animated-icons";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./DialogBlock";
import { RichComposer, cleanHtml, sizeLabel } from "../ui/rich-composer";

// ==========================================
// TYPES
// ==========================================
export type MailboxFolder = "inbox" | "sent" | "archive" | "trash";
export type MailboxTone = "rose" | "indigo" | "amber" | "emerald" | "sky" | "slate";

export type MailboxLabel = { name: string; tone?: MailboxTone };
export type MailboxAttachment = { name: string; size?: string };

export type MailboxMessage = {
  id: string | number;
  /** Who it is from (for a sent message, who it was sent to goes in `to`). */
  sender: string;
  email: string;
  subject: string;
  body: string;
  /** Formatted body (bold, lists, links) from the composer. Shown in the reader instead of `body`. */
  html?: string;
  /** Short time shown in the list, such as "09:41" or "Mon". */
  time: string;
  /** Long date shown in the reader. Falls back to `time`. */
  fullDate?: string;
  /** Defaults to `"inbox"`. */
  folder?: MailboxFolder;
  unread?: boolean;
  starred?: boolean;
  /** A photo. Without one, the face is the initials on a colour picked from the name. */
  avatar?: string;
  to?: string;
  labels?: MailboxLabel[];
  attachments?: MailboxAttachment[];
  /** A one-line summary shown above the body, when you have one. */
  summary?: string;
  /** The list preview. Defaults to the start of `body`. */
  preview?: string;
};

export type MailboxProps = {
  /** The starting messages. Read once on mount. */
  initialMessages: MailboxMessage[];
  /**
   * `split` keeps the list and the reader side by side. `stacked` fills the width
   * with the list, and a message opens over it with a back button, like Gmail.
   */
  layout?: "split" | "stacked";
  /** The message selected at first. `split` shows it in the reader; `stacked` only marks its row. Defaults to the first one in the inbox (`split`). */
  defaultSelectedId?: MailboxMessage["id"];
  /** Called with the full list after every change (read, star, archive, delete, send). */
  onChange?: (messages: MailboxMessage[]) => void;
  /** Called with the message a compose or a reply produced, before it lands in Sent. */
  onSend?: (message: MailboxMessage) => void;
  /** The address Sent messages come from. */
  user?: { name: string; email: string };
  className?: string;
};

// ==========================================
// LOOKUP TABLES (every class the look needs, in one place)
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const TRAY = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const RAISED = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const PILL = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const FIELD = "focus-within:ring-2 focus-within:ring-ring/30";

const DOTS: Record<MailboxTone, string> = {
  rose: "bg-rose-500",
  indigo: "bg-indigo-500",
  amber: "bg-amber-500",
  emerald: "bg-emerald-500",
  sky: "bg-sky-500",
  slate: "bg-slate-400",
};

const FOLDERS: { key: MailboxFolder | "starred"; label: string; icon: IconComponent }[] = [
  { key: "inbox", label: "Inbox", icon: InboxIcon },
  { key: "starred", label: "Starred", icon: StarIcon },
  { key: "sent", label: "Sent", icon: SendIcon },
  { key: "archive", label: "Archive", icon: ArchiveIcon },
  { key: "trash", label: "Trash", icon: Trash2Icon },
];

const FILTERS = [
  { key: "all", label: "All" },
  { key: "unread", label: "Unread" },
  { key: "starred", label: "Starred" },
] as const;
type Filter = (typeof FILTERS)[number]["key"];

const LABEL_PREFIX = "label:";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

// ==========================================
// HELPERS
// ==========================================
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const folderOf = (m: MailboxMessage): MailboxFolder => m.folder ?? "inbox";

function inView(m: MailboxMessage, view: string) {
  const folder = folderOf(m);
  if (view.startsWith(LABEL_PREFIX)) {
    const name = view.slice(LABEL_PREFIX.length);
    return folder !== "trash" && !!m.labels?.some((l) => l.name === name);
  }
  if (view === "starred") return !!m.starred && folder !== "trash";
  return folder === view;
}

function snippet(m: MailboxMessage) {
  return (m.preview ?? m.body).replace(/\s+/g, " ").trim();
}

function hueOf(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

const isTyping = (target: EventTarget) =>
  target instanceof HTMLElement && !!target.closest("input, textarea, select, [contenteditable='true']");

// ==========================================
// PRIVATE PARTS
// ==========================================
function Face({ name, src, size }: { name: string; src?: string; size: number }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-medium text-white"
      style={{ width: size, height: size, background: `oklch(0.62 0.15 ${hueOf(name)})` }}
    >
      {src && !failed ? (
        <img src={src} alt="" className="size-full object-cover" onError={() => setFailed(true)} />
      ) : (
        initials
      )}
    </span>
  );
}

const IconButton = forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { label: string }>(
  function IconButton({ label, className, children, ...props }, ref) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      title={label}
      className={cn(
        "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-card text-muted-foreground transition-[color,transform,opacity] duration-500 hover:text-foreground active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55 [&_svg]:size-4",
        SETTLE,
        PILL,
        FOCUS,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});

type TrackItem = {
  key: string;
  label: string;
  icon?: IconComponent;
  /** Class of a small colour dot shown in place of an icon. */
  dot?: string;
  count?: number;
  /** A group label drawn above this item. */
  heading?: string;
};

/**
 * One list of options with a single pill that slides to the active one, and a
 * fainter pill that follows the pointer. Vertical for the sidebar, horizontal
 * for the filter switch and the small-screen folder strip.
 */
function PillTrack({
  items,
  value,
  onChange,
  axis,
  kind,
  label,
  className,
  itemClassName,
}: {
  items: TrackItem[];
  value: string;
  onChange: (key: string) => void;
  axis: "x" | "y";
  /** `nav` is a list of links to places; `switch` is a radio group. */
  kind: "nav" | "switch";
  label: string;
  className?: string;
  itemClassName?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [box, setBox] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [ready, setReady] = useState(false);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const signature = items.map((i) => `${i.key}:${i.label}:${i.count ?? ""}`).join("|");

  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (!el) return setBox(null);
      if (el.offsetWidth === 0) return;
      setBox({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (trackRef.current) observer.observe(trackRef.current);
    return () => observer.disconnect();
  }, [value, signature]);

  // The first placement snaps; every later one glides.
  useEffect(() => {
    if (!box || ready) return;
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [box, ready]);

  useEffect(() => hide, [signature, hide]);

  const move = (e: KeyboardEvent, index: number) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = items[(index + step + items.length) % items.length];
    onChange(next.key);
    refs.current[next.key]?.focus();
  };

  return (
    <div
      ref={trackRef}
      {...containerProps}
      role={kind === "switch" ? "radiogroup" : undefined}
      aria-label={label}
      className={cn("relative", axis === "x" ? "flex items-center" : "flex flex-col", className)}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute rounded-full bg-card",
          PILL,
          ready && "transition-[left,top,width,height] duration-700 motion-reduce:transition-none",
          SETTLE,
          !box && "opacity-0",
        )}
        style={box ? { left: box.x, top: box.y, width: box.w, height: box.h } : undefined}
      />
      {items.map((item, index) => {
        const active = item.key === value;
        const Icon = item.icon;
        return (
          <Fragment key={item.key}>
            {item.heading && <p className="px-3 pb-1.5 pt-5 text-xs text-muted-foreground">{item.heading}</p>}
            <button
              ref={(node) => {
                refs.current[item.key] = node;
              }}
              type="button"
              data-pill=""
              role={kind === "switch" ? "radio" : undefined}
              aria-checked={kind === "switch" ? active : undefined}
              aria-current={kind === "nav" && active ? "page" : undefined}
              tabIndex={kind === "switch" ? (active ? 0 : -1) : undefined}
              onClick={() => onChange(item.key)}
              onKeyDown={kind === "switch" ? (e) => move(e, index) : undefined}
              className={cn(
                "relative z-10 flex shrink-0 cursor-pointer items-center gap-2.5 rounded-full text-sm font-medium transition-colors duration-300",
                FOCUS,
                active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                itemClassName,
              )}
            >
              {Icon && <Icon className="size-4 shrink-0" />}
              {item.dot && <span aria-hidden className={cn("size-2 shrink-0 rounded-full", item.dot)} />}
              <span className={cn("whitespace-nowrap", axis === "y" && "min-w-0 flex-1 truncate text-left")}>{item.label}</span>
              {item.count ? (
                <span className="text-xs tabular-nums text-muted-foreground">{item.count}</span>
              ) : null}
            </button>
          </Fragment>
        );
      })}
    </div>
  );
}

/** A small well. On a row that is already a well, it turns to the card colour so it still reads. */
function Chip({ children, dot, raised }: { children: ReactNode; dot?: string; raised?: boolean }) {
  return (
    <span className={cn("inline-flex h-6 items-center gap-1.5 rounded-full px-2.5 text-xs text-muted-foreground", raised ? "bg-card" : WELL)}>
      {dot && <span aria-hidden className={cn("size-1.5 rounded-full", dot)} />}
      {children}
    </span>
  );
}

// ==========================================
// INBOX
// ==========================================
export function Mailbox({
  initialMessages,
  layout = "split",
  defaultSelectedId,
  onChange,
  onSend,
  user = { name: "Me", email: "me@example.com" },
  className,
}: MailboxProps) {
  const stacked = layout === "stacked";
  const [messages, setMessages] = useState<MailboxMessage[]>(() => initialMessages);
  const [view, setView] = useState("inbox");
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<MailboxMessage["id"] | null>(
    () => defaultSelectedId ?? (stacked ? null : (initialMessages.find((m) => folderOf(m) === "inbox")?.id ?? null)),
  );
  const [reading, setReading] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [sheetShown, setSheetShown] = useState(false);
  const [composeFrom, setComposeFrom] = useState<"side" | "top" | null>(null);
  const [draft, setDraft] = useState({ to: "", subject: "", html: "" });
  const [draftFiles, setDraftFiles] = useState<File[]>([]);
  const editorRef = useRef<HTMLDivElement | null>(null);
  const [draftError, setDraftError] = useState("");
  const [replying, setReplying] = useState(false);
  const [replyHtml, setReplyHtml] = useState("");
  const [replyFiles, setReplyFiles] = useState<File[]>([]);
  const replyEditorRef = useRef<HTMLDivElement | null>(null);
  const [toast, setToast] = useState<{ id: number; text: string; undo?: MailboxMessage[] } | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const readerRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const sideComposeRef = useRef<HTMLButtonElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLButtonElement>(null);
  const sheetCloseRef = useRef<HTMLButtonElement>(null);
  const toastTimer = useRef<number | undefined>(undefined);
  const toastSeq = useRef(0);
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;
  const { containerProps, pillRef, hide } = useHoverPill<HTMLUListElement>();

  // ---- derived ----
  const needle = query.trim().toLowerCase();
  const listFor = useCallback(
    (all: MailboxMessage[], v: string, f: Filter) =>
      all.filter(
        (m) =>
          inView(m, v) &&
          (f === "all" || (f === "unread" ? m.unread : m.starred)) &&
          (!needle || `${m.sender} ${m.subject} ${m.body}`.toLowerCase().includes(needle)),
      ),
    [needle],
  );
  const visible = useMemo(() => listFor(messages, view, filter), [listFor, messages, view, filter]);
  const selected = messages.find((m) => m.id === selectedId) ?? null;
  const unreadInbox = messages.filter((m) => folderOf(m) === "inbox" && m.unread).length;

  const labels = useMemo(() => {
    const seen = new Map<string, MailboxTone>();
    messages.forEach((m) => m.labels?.forEach((l) => seen.has(l.name) || seen.set(l.name, l.tone ?? "slate")));
    return Array.from(seen, ([name, tone]) => ({ name, tone }));
  }, [messages]);

  const folderItems: TrackItem[] = FOLDERS.map((f) => ({
    key: f.key,
    label: f.label,
    icon: f.icon,
    count: f.key === "inbox" ? unreadInbox : undefined,
  }));
  const sideItems: TrackItem[] = [
    ...folderItems,
    ...labels.map((l, i) => ({
      key: LABEL_PREFIX + l.name,
      label: l.name,
      dot: DOTS[l.tone],
      heading: i === 0 ? "Labels" : undefined,
    })),
  ];
  const title = view.startsWith(LABEL_PREFIX)
    ? view.slice(LABEL_PREFIX.length)
    : (FOLDERS.find((f) => f.key === view)?.label ?? "Inbox");

  // ---- effects ----
  const mounted = useRef(false);
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    onChangeRef.current?.(messages);
  }, [messages]);

  // Showing a message reads it.
  useEffect(() => {
    if (selectedId === null || (stacked && !reading)) return;
    setMessages((all) =>
      all.some((m) => m.id === selectedId && m.unread)
        ? all.map((m) => (m.id === selectedId ? { ...m, unread: false } : m))
        : all,
    );
  }, [selectedId, reading, stacked]);

  // The folder sheet (small containers): it blurs in from the left and back out.
  useEffect(() => {
    if (sheet) setSheetShown(true);
  }, [sheet]);
  useEffect(() => {
    const panel = sheetRef.current;
    const veil = veilRef.current;
    if (!sheetShown || !panel || !veil) return;
    const animated = !prefersReducedMotion() && typeof panel.animate === "function";
    if (sheet) {
      if (animated) {
        veil.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, easing: EASE });
        panel.animate(
          [
            { opacity: 0, transform: "translateX(-24px)", filter: "blur(8px)" },
            { opacity: 1, transform: "translateX(0)", filter: "blur(0px)" },
          ],
          { duration: 450, easing: EASE },
        );
        blurIn(Array.from(panel.querySelectorAll<HTMLElement>("[data-sheet]")), 40, 140);
      }
      sheetCloseRef.current?.focus();
      return;
    }
    const done = () => {
      setSheetShown(false);
      menuRef.current?.focus();
    };
    if (!animated) return done();
    veil.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 220, easing: EASE, fill: "forwards" });
    panel
      .animate(
        [
          { opacity: 1, transform: "translateX(0)", filter: "blur(0px)" },
          { opacity: 0, transform: "translateX(-16px)", filter: "blur(6px)" },
        ],
        { duration: 220, easing: EASE, fill: "forwards" },
      )
      .finished.then(done, done);
  }, [sheet, sheetShown]);

  // The first load plays one sequence: sidebar, list header, rows, then the reader.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const group = (name: string) => Array.from(root.querySelectorAll<HTMLElement>(`[data-intro="${name}"]`));
    blurIn(group("side"), 40, 0);
    blurIn(group("head"), 40, 90);
    blurIn(group("rows").slice(0, 9), 45, 220);
    blurIn(group("reader"), 55, 420);
  }, []);

  // Rows arrive again when the folder or filter changes, but not on every keystroke of the search.
  const arrived = useRef(false);
  useEffect(() => {
    if (!arrived.current) {
      arrived.current = true;
      return;
    }
    blurIn(Array.from(listRef.current?.children ?? []).slice(0, 9) as HTMLElement[], 40, 0);
  }, [view, filter]);

  useSwapBlur(readerRef, `${selectedId}-${reading}`);
  useEffect(() => hide(), [visible, hide]);

  // Keep the selected row in view without moving the page.
  useEffect(() => {
    const scroller = listRef.current;
    const row = scroller?.querySelector<HTMLElement>(`[data-msg-id="${String(selectedId)}"]`);
    if (!scroller || !row) return;
    const r = row.getBoundingClientRect();
    const c = scroller.getBoundingClientRect();
    if (r.top < c.top) scroller.scrollTop -= c.top - r.top + 8;
    else if (r.bottom > c.bottom) scroller.scrollTop += r.bottom - c.bottom + 8;
  }, [selectedId]);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);
  useEffect(() => {
    if (toast && toastRef.current) blurIn([toastRef.current], 0, 0);
  }, [toast?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- actions ----
  const dismissToast = () => {
    window.clearTimeout(toastTimer.current);
    const node = toastRef.current;
    if (!node || prefersReducedMotion() || typeof node.animate !== "function") return setToast(null);
    node
      .animate(
        [{ opacity: 1, filter: "blur(0px)" }, { opacity: 0, transform: "translateY(-4px)", filter: "blur(6px)" }],
        { duration: 160, easing: EASE, fill: "forwards" },
      )
      .finished.then(() => setToast(null), () => setToast(null));
  };

  const notify = (text: string, undo?: MailboxMessage[]) => {
    window.clearTimeout(toastTimer.current);
    setToast({ id: ++toastSeq.current, text, undo });
    toastTimer.current = window.setTimeout(dismissToast, 5000);
  };

  const select = (id: MailboxMessage["id"]) => {
    setSelectedId(id);
    setReading(true);
  };

  const changeView = (next: string) => {
    setView(next);
    setReading(false);
    setSelectedId(stacked ? null : (listFor(messages, next, filter)[0]?.id ?? null));
  };

  const changeFilter = (next: string) => {
    setFilter(next as Filter);
    if (stacked) return;
    const first = listFor(messages, view, next as Filter)[0];
    if (first && !listFor(messages, view, next as Filter).some((m) => m.id === selectedId)) setSelectedId(first.id);
  };

  const toggle = (id: MailboxMessage["id"], key: "starred" | "unread") =>
    setMessages((all) => all.map((m) => (m.id === id ? { ...m, [key]: !m[key] } : m)));

  /** Applies `next` once the row has finished leaving, when the change takes it out of the list. */
  const commit = (id: MailboxMessage["id"], next: MailboxMessage[], text: string) => {
    const before = messages;
    const neighbours = visible.filter((m) => m.id !== id);
    const at = visible.findIndex((m) => m.id === id);
    const after = neighbours[Math.min(at, neighbours.length - 1)] ?? null;
    const leaves = !listFor(next, view, filter).some((m) => m.id === id);

    const apply = () => {
      setMessages(next);
      if (selectedId === id) {
        setSelectedId(leaves ? (stacked ? null : (after?.id ?? null)) : id);
        setReading(false);
      }
      notify(text, before);
    };

    const row = leaves ? listRef.current?.querySelector<HTMLElement>(`[data-msg-id="${String(id)}"]`) : null;
    if (!row || prefersReducedMotion() || typeof row.animate !== "function") return apply();
    row.style.overflow = "hidden";
    row
      .animate(
        [
          { height: `${row.offsetHeight}px`, opacity: 1, filter: "blur(0px)" },
          { height: "0px", opacity: 0, filter: "blur(6px)" },
        ],
        { duration: 320, easing: EASE, fill: "forwards" },
      )
      .finished.then(apply, apply);
  };

  const archive = (id: MailboxMessage["id"]) => {
    if (messages.find((m) => m.id === id)?.folder === "archive") return;
    commit(id, messages.map((m) => (m.id === id ? { ...m, folder: "archive" as const } : m)), "Archived");
  };

  const remove = (id: MailboxMessage["id"]) => {
    const inTrash = messages.find((m) => m.id === id)?.folder === "trash";
    commit(
      id,
      inTrash ? messages.filter((m) => m.id !== id) : messages.map((m) => (m.id === id ? { ...m, folder: "trash" as const } : m)),
      inTrash ? "Deleted for good" : "Moved to Trash",
    );
  };

  const undo = () => {
    if (!toast?.undo) return;
    setMessages(toast.undo);
    dismissToast();
  };

  const send = (to: string, subject: string, body: string, extra?: Pick<MailboxMessage, "html" | "attachments">) => {
    const message: MailboxMessage = {
      id: `sent-${Date.now()}`,
      sender: user.name,
      email: user.email,
      to,
      subject,
      body,
      ...extra,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      folder: "sent",
    };
    onSend?.(message);
    setMessages((all) => [message, ...all]);
    notify(`Sent to ${to}`);
  };

  const discardDraft = () => {
    setDraft({ to: "", subject: "", html: "" });
    setDraftFiles([]);
    setDraftError("");
  };

  const submitDraft = (e: React.MouseEvent) => {
    const text = (editorRef.current?.innerText ?? "").trim();
    if (!/^\S+@\S+\.\S+$/.test(draft.to.trim())) {
      e.preventDefault();
      setDraftError("Add a valid address to send to.");
      return;
    }
    if (!draft.subject.trim() && !text && !draftFiles.length) {
      e.preventDefault();
      setDraftError("Write a subject or a message first.");
      return;
    }
    const html = cleanHtml(editorRef.current?.innerHTML ?? draft.html);
    send(draft.to.trim(), draft.subject.trim() || "(no subject)", text, {
      html: html || undefined,
      attachments: draftFiles.length ? draftFiles.map((f) => ({ name: f.name, size: sizeLabel(f.size) })) : undefined,
    });
    discardDraft();
  };

  const closeReply = () => {
    setReplying(false);
    setReplyHtml("");
    setReplyFiles([]);
  };

  const submitReply = () => {
    const text = (replyEditorRef.current?.innerText ?? "").trim();
    if (!selected || (!text && !replyFiles.length)) return;
    const html = cleanHtml(replyEditorRef.current?.innerHTML ?? replyHtml);
    send(selected.email, selected.subject.startsWith("Re:") ? selected.subject : `Re: ${selected.subject}`, text, {
      html: html || undefined,
      attachments: replyFiles.length ? replyFiles.map((f) => ({ name: f.name, size: sizeLabel(f.size) })) : undefined,
    });
    closeReply();
  };

  // A half-written reply belongs to one message.
  useEffect(() => {
    closeReply();
  }, [selectedId]);

  const openCompose = (from: "side" | "top") => {
    setDraftError("");
    setComposeFrom(from);
  };

  // ---- keyboard ----
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (composeFrom || e.metaKey || e.ctrlKey || e.altKey) return;
    if (sheet && e.key === "Escape") {
      e.preventDefault();
      setSheet(false);
      return;
    }
    if (isTyping(e.target)) {
      if (e.key === "Escape") (e.target as HTMLElement).blur();
      return;
    }
    const index = visible.findIndex((m) => m.id === selectedId);
    const go = (to: number) => {
      const next = visible[Math.max(0, Math.min(visible.length - 1, to))];
      if (next) setSelectedId(next.id);
    };
    switch (e.key) {
      case "j":
      case "ArrowDown":
        go(index + 1);
        break;
      case "k":
      case "ArrowUp":
        go(index < 0 ? 0 : index - 1);
        break;
      case "o":
        if (selected) setReading(true);
        break;
      case "e":
        if (selected) archive(selected.id);
        break;
      case "#":
      case "Delete":
        if (selected) remove(selected.id);
        break;
      case "s":
        if (selected) toggle(selected.id, "starred");
        break;
      case "u":
        if (selected) toggle(selected.id, "unread");
        break;
      case "c":
        openCompose(sideComposeRef.current && sideComposeRef.current.offsetWidth > 0 ? "side" : "top");
        break;
      case "/":
        searchRef.current?.focus();
        break;
      case "Escape":
        setReading(false);
        return;
      default:
        return;
    }
    e.preventDefault();
  };

  // ---- compose dialog (the same form hangs off whichever trigger is on screen) ----
  const composeForm = (
    <DialogContent size="lg" aria-describedby={undefined}>
      <DialogHeader>
        <DialogTitle>New message</DialogTitle>
      </DialogHeader>
      <DialogBody className="flex flex-col gap-3 pb-6 pt-2">
        <label data-row="" className={cn("flex h-11 items-center gap-3 rounded-full px-4 text-sm transition-shadow duration-500 focus-within:ring-2 focus-within:ring-primary/25", WELL, SETTLE)}>
          <span className="w-12 shrink-0 text-muted-foreground">To</span>
          <input
            type="email"
            value={draft.to}
            onChange={(e) => setDraft({ ...draft, to: e.target.value })}
            placeholder="name@example.com"
            className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground/70"
          />
        </label>
        <label data-row="" className={cn("flex h-11 items-center gap-3 rounded-full px-4 text-sm transition-shadow duration-500 focus-within:ring-2 focus-within:ring-primary/25", WELL, SETTLE)}>
          <span className="w-12 shrink-0 text-muted-foreground">Subject</span>
          <input
            value={draft.subject}
            onChange={(e) => setDraft({ ...draft, subject: e.target.value })}
            className="min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
        <RichComposer
          editorRef={editorRef}
          defaultHtml={draft.html}
          onHtml={(html) => setDraft((d) => (d.html === html ? d : { ...d, html }))}
          files={draftFiles}
          onFiles={setDraftFiles}
        />
        {draftError && (
          <p role="alert" className="px-2 text-xs text-destructive">
            {draftError}
          </p>
        )}
      </DialogBody>
      <DialogFooter>
        <DialogClose variant="soft" onClick={discardDraft}>
          Discard
        </DialogClose>
        <DialogClose variant="primary" onClick={submitDraft}>
          <SendIcon className="size-4" />
          Send
        </DialogClose>
      </DialogFooter>
    </DialogContent>
  );

  const composeTrigger = (from: "side" | "top") => (
    <Dialog open={composeFrom === from} onOpenChange={(open) => (open ? openCompose(from) : setComposeFrom(null))}>
      {from === "side" ? (
        <DialogTrigger
          ref={sideComposeRef}
          variant="plain"
          className={cn(
            "flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98]",
            SETTLE,
            FOCUS,
          )}
        >
          <PencilIcon className="size-4" />
          Compose
        </DialogTrigger>
      ) : (
        <DialogTrigger
          variant="plain"
          aria-label="Compose"
          className={cn(
            "grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98]",
            SETTLE,
            FOCUS,
          )}
        >
          <PencilIcon className="size-4" />
        </DialogTrigger>
      )}
      {composeForm}
    </Dialog>
  );

  // ==========================================
  // RENDER
  // ==========================================
  return (
    <div ref={rootRef} onKeyDown={onKeyDown} className={cn("@container relative w-full", className)}>
      <div
        className={cn(
          "flex h-[38rem] w-full gap-2 overflow-hidden rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60 @3xl:h-[42rem]",
          TRAY,
        )}
      >
        {/* Sidebar: wide containers only */}
        <aside className={cn("hidden w-60 shrink-0 flex-col gap-4 rounded-[1.25rem] p-3 @5xl:flex", WELL)}>
          <div data-intro="side">{composeTrigger("side")}</div>
          <nav aria-label="Folders and labels" data-intro="side" className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            <PillTrack
              axis="y"
              kind="nav"
              label="Folders and labels"
              items={sideItems}
              value={view}
              onChange={changeView}
              itemClassName="h-10 px-3"
            />
          </nav>
        </aside>

        {/* List */}
        <section
          aria-label={title}
          className={cn(
            "min-w-0 flex-col",
            !stacked && "@3xl:flex @3xl:w-[22rem] @3xl:flex-none",
            reading ? "hidden" : "flex flex-1",
          )}
        >
          <div className={cn("flex flex-col gap-3 px-2 pb-3 pt-2", stacked && "@3xl:flex-row @3xl:items-center")}>
            <div data-intro="head" className={cn("flex items-center gap-2", stacked && "@3xl:contents")}>
              <IconButton
                ref={menuRef}
                label="Open folders"
                aria-haspopup="dialog"
                aria-expanded={sheet}
                className="@5xl:hidden"
                onClick={() => setSheet(true)}
              >
                <MenuIcon />
              </IconButton>
              <div className="min-w-0 flex-1">
                <h2 className="truncate text-base font-semibold text-foreground @3xl:text-lg">{title}</h2>
                <p className="text-xs text-muted-foreground">
                  {visible.length} {visible.length === 1 ? "message" : "messages"}
                </p>
              </div>
              <div className={cn("@5xl:hidden", stacked && "@3xl:order-last")}>{composeTrigger("top")}</div>
            </div>
            <label
              data-intro="head"
              className={cn("flex h-10 items-center gap-2.5 rounded-full px-4 text-sm transition-shadow duration-500", stacked && "@3xl:w-64 @3xl:shrink-0", WELL, FIELD, SETTLE)}
            >
              <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
              <input
                ref={searchRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search messages"
                placeholder="Search mail"
                className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground/70 [&::-webkit-search-cancel-button]:hidden"
              />
            </label>
            <div data-intro="head">
              <PillTrack
                axis="x"
                kind="switch"
                label="Filter messages"
                items={FILTERS.map((f) => ({ key: f.key, label: f.label }))}
                value={filter}
                onChange={changeFilter}
                className={cn("w-full rounded-full p-1", stacked && "@3xl:w-auto", WELL)}
                itemClassName={cn("h-7 flex-1 justify-center px-2.5 text-xs", stacked && "@3xl:flex-none @3xl:px-3")}
              />
            </div>
          </div>

          <ul
            ref={listRef}
            {...containerProps}
            className="relative min-h-0 flex-1 overflow-y-auto px-1 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.04] opacity-0"
            />
            {visible.map((m) => {
              const active = m.id === selectedId;
              return (
                <li key={m.id} data-msg-id={String(m.id)} data-intro="rows" className="group/row relative">
                  <button
                    type="button"
                    data-pill=""
                    aria-current={active ? "true" : undefined}
                    onClick={() => select(m.id)}
                    className={cn(
                      "relative z-10 flex w-full cursor-pointer items-start gap-3 rounded-[1.25rem] px-3 py-3 text-left transition-colors duration-500",
                      SETTLE,
                      FOCUS,
                      active && WELL,
                    )}
                  >
                    <span className="relative mt-0.5 shrink-0">
                      <Face name={m.sender} src={m.avatar} size={36} />
                      {m.unread && (
                        <span aria-label="Unread" className="absolute -right-0.5 -top-0.5 size-3 rounded-full bg-primary ring-2 ring-card" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-baseline justify-between gap-2">
                        <span className={cn("truncate text-[13px] @3xl:text-sm", m.unread ? "font-semibold text-foreground" : "font-medium text-foreground/80")}>
                          {folderOf(m) === "sent" && m.to ? `To ${m.to}` : m.sender}
                        </span>
                        <span className="shrink-0 text-xs text-muted-foreground transition-opacity duration-300 group-focus-within/row:opacity-0 group-hover/row:opacity-0">
                          {m.time}
                        </span>
                      </span>
                      <span className={cn("block truncate text-[13px] @3xl:text-sm", m.unread ? "text-foreground" : "text-foreground/70")}>
                        {m.subject}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted-foreground">{snippet(m)}</span>
                      {!!(m.labels?.length || m.attachments?.length) && (
                        <span className="mt-2 flex flex-wrap items-center gap-1.5">
                          {m.labels?.map((l) => (
                            <Chip key={l.name} dot={DOTS[l.tone ?? "slate"]} raised={active}>
                              {l.name}
                            </Chip>
                          ))}
                          {m.attachments?.length ? (
                            <Chip raised={active}>
                              <FileTextIcon className="size-3" animated={false} />
                              {m.attachments.length}
                            </Chip>
                          ) : null}
                        </span>
                      )}
                    </span>
                    {m.starred && <StarIcon animated={false} className="mt-1 size-3.5 shrink-0 fill-current text-amber-500" />}
                  </button>
                  <div className="pointer-events-none absolute right-3 top-2.5 z-20 flex items-center gap-1 opacity-0 transition-opacity duration-300 group-focus-within/row:pointer-events-auto group-focus-within/row:opacity-100 group-hover/row:pointer-events-auto group-hover/row:opacity-100">
                    <IconButton label={m.starred ? "Remove star" : "Star"} className="size-7 [&_svg]:size-3.5" onClick={() => toggle(m.id, "starred")}>
                      <StarIcon className={cn(m.starred && "fill-current text-amber-500")} />
                    </IconButton>
                    <IconButton label="Archive" className="size-7 [&_svg]:size-3.5" onClick={() => archive(m.id)}>
                      <ArchiveIcon />
                    </IconButton>
                    <IconButton label="Delete" className="size-7 [&_svg]:size-3.5" onClick={() => remove(m.id)}>
                      <Trash2Icon />
                    </IconButton>
                  </div>
                </li>
              );
            })}
            {visible.length === 0 && (
              <li className="grid place-items-center gap-2 px-6 py-16 text-center">
                <span className={cn("grid size-11 place-items-center rounded-full text-muted-foreground", WELL)}>
                  <InboxIcon className="size-5" />
                </span>
                <p className="text-sm font-medium text-foreground">{needle ? "No matches" : "Nothing here"}</p>
                <p className="text-xs text-muted-foreground">
                  {needle ? `No message mentions “${query.trim()}”.` : "New mail will land here."}
                </p>
              </li>
            )}
          </ul>
        </section>

        {/* Reader */}
        <section
          ref={readerRef}
          aria-label="Message"
          className={cn("min-w-0 flex-1 flex-col rounded-[1.25rem]", !stacked && "@3xl:flex", WELL, reading ? "flex" : "hidden")}
        >
          {selected ? (
            <>
              <header data-intro="reader" className={cn("flex items-center gap-2 px-3 pb-2 pt-3 @3xl:px-4", stacked && "mx-auto w-full max-w-3xl")}>
                <IconButton label="Back to list" className={cn(!stacked && "@3xl:hidden")} onClick={() => setReading(false)}>
                  <ArrowLeftIcon />
                </IconButton>
                <div className="ml-auto flex items-center gap-1.5">
                  <IconButton label={selected.starred ? "Remove star" : "Star"} onClick={() => toggle(selected.id, "starred")}>
                    <StarIcon className={cn(selected.starred && "fill-current text-amber-500")} />
                  </IconButton>
                  <IconButton label="Mark unread" onClick={() => { toggle(selected.id, "unread"); setReading(false); }}>
                    <MailIcon />
                  </IconButton>
                  <IconButton label="Archive" disabled={folderOf(selected) === "archive"} onClick={() => archive(selected.id)}>
                    <ArchiveIcon />
                  </IconButton>
                  <IconButton label="Delete" onClick={() => remove(selected.id)}>
                    <Trash2Icon />
                  </IconButton>
                </div>
              </header>

              <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 [scrollbar-width:none] @3xl:px-4 [&::-webkit-scrollbar]:hidden">
                <div className={cn(stacked && "mx-auto w-full max-w-3xl")}>
                <h3 data-swap="" className="px-1 pb-3 pt-1 text-lg font-semibold leading-snug text-foreground @3xl:text-xl">
                  {selected.subject}
                </h3>
                <article data-swap="" className={cn("rounded-[1.25rem] bg-card p-4 @3xl:p-5", SURFACE)}>
                  <div className="flex items-center gap-3">
                    <Face name={selected.sender} src={selected.avatar} size={40} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{selected.sender}</p>
                      <p className="truncate text-xs text-muted-foreground">{selected.email}</p>
                    </div>
                    <p className="shrink-0 text-right text-xs text-muted-foreground">{selected.fullDate ?? selected.time}</p>
                  </div>

                  {selected.summary && (
                    <p className={cn("mt-4 flex gap-2.5 rounded-[1.25rem] p-3 text-[13px] leading-5 text-foreground/80 @3xl:text-sm", WELL)}>
                      <SparklesIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      {selected.summary}
                    </p>
                  )}

                  <div className="mt-4 space-y-3 text-[13px] leading-6 text-foreground/90 @3xl:text-sm @3xl:leading-7">
                    {selected.html ? (
                      <div
                        className="[&_a]:text-primary [&_a]:underline [&_blockquote]:my-2 [&_blockquote]:rounded-xl [&_blockquote]:bg-[#F7F7F6] [&_blockquote]:px-3 [&_blockquote]:py-1.5 [&_blockquote]:text-muted-foreground dark:[&_blockquote]:bg-background/50 [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5"
                        dangerouslySetInnerHTML={{ __html: selected.html }}
                      />
                    ) : (
                      selected.body.split(/\n{2,}/).map((para, i) => (
                        <p key={i} className="whitespace-pre-line">
                          {para}
                        </p>
                      ))
                    )}
                  </div>

                  {!!(selected.labels?.length || selected.attachments?.length) && (
                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      {selected.labels?.map((l) => (
                        <Chip key={l.name} dot={DOTS[l.tone ?? "slate"]}>
                          {l.name}
                        </Chip>
                      ))}
                      {selected.attachments?.map((a) => (
                        <span key={a.name} className={cn("inline-flex h-9 items-center gap-2 rounded-full px-3.5 text-xs text-foreground", WELL)}>
                          <FileTextIcon className="size-4 text-muted-foreground" animated={false} />
                          <span className="max-w-[10rem] truncate">{a.name}</span>
                          {a.size && <span className="text-muted-foreground">{a.size}</span>}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
                </div>
              </div>

              {folderOf(selected) !== "sent" && (
                <div data-swap="" className={cn("px-3 pb-3 @3xl:px-4 @3xl:pb-4", stacked && "mx-auto w-full max-w-3xl")}>
                  {replying ? (
                    <form
                      ref={(el) => {
                        if (el && !el.dataset.in && !prefersReducedMotion()) {
                          el.dataset.in = "1";
                          el.animate(
                            [
                              { opacity: 0, filter: "blur(8px)", transform: "translateY(10px)" },
                              { opacity: 1, filter: "blur(0px)", transform: "none" },
                            ],
                            { duration: 600, easing: "cubic-bezier(0.22,1,0.36,1)" },
                          );
                        }
                      }}
                      onSubmit={(e) => {
                        e.preventDefault();
                        submitReply();
                      }}
                      className={cn("flex flex-col gap-2 rounded-[1.5rem] bg-card p-2", SURFACE)}
                    >
                      <RichComposer
                        compact
                        autoFocus
                        placeholder={`Reply to ${selected.sender.split(" ")[0]}`}
                        editorRef={replyEditorRef}
                        defaultHtml={replyHtml}
                        onHtml={setReplyHtml}
                        files={replyFiles}
                        onFiles={setReplyFiles}
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={closeReply}
                          className={cn("h-9 cursor-pointer rounded-full px-4 text-sm text-foreground transition-colors duration-500", WELL, WELL_HOVER, SETTLE, FOCUS)}
                        >
                          Discard
                        </button>
                        <button
                          type="submit"
                          className={cn(
                            "inline-flex h-9 cursor-pointer items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98]",
                            SETTLE,
                            FOCUS,
                          )}
                        >
                          <SendIcon className="size-4" />
                          Send
                        </button>
                      </div>
                    </form>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setReplying(true)}
                      aria-label={`Reply to ${selected.sender}`}
                      className={cn(
                        "flex h-12 w-full cursor-pointer items-center gap-2 rounded-full bg-card pl-4 pr-1.5 text-left text-sm text-muted-foreground/80 transition-shadow duration-500",
                        SURFACE,
                        SETTLE,
                        FOCUS,
                      )}
                    >
                      <ReplyIcon className="size-4 shrink-0 text-muted-foreground" />
                      <span className="min-w-0 flex-1 truncate">Reply to {selected.sender.split(" ")[0]}</span>
                    </button>
                  )}
                </div>
              )}
            </>
          ) : (
            <div data-intro="reader" className="m-auto grid max-w-xs place-items-center gap-2 px-6 text-center">
              <span className="grid size-12 place-items-center rounded-full bg-card text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                <MailIcon className="size-5" />
              </span>
              <p data-swap="" className="text-sm font-medium text-foreground">
                Pick a message
              </p>
              <p data-swap="" className="text-xs text-muted-foreground">
                It opens here. Use J and K to move, E to archive.
              </p>
            </div>
          )}
        </section>
      </div>

      {sheetShown && (
        <div className="absolute inset-0 z-40 @5xl:hidden">
          <div
            ref={veilRef}
            aria-hidden
            onClick={() => setSheet(false)}
            className="absolute inset-0 rounded-[1.75rem] bg-foreground/20 backdrop-blur-[2px]"
          />
          <div
            ref={sheetRef}
            role="dialog"
            aria-modal="true"
            aria-label="Folders and labels"
            className={cn("absolute inset-y-2 left-2 flex w-72 max-w-[calc(100%-1rem)] flex-col gap-3 rounded-[1.25rem] p-3", WELL, RAISED)}
          >
            <div data-sheet="" className="flex items-center justify-between pl-2">
              <p className="text-base font-semibold text-foreground">Mail</p>
              <IconButton ref={sheetCloseRef} label="Close" onClick={() => setSheet(false)}>
                <XIcon />
              </IconButton>
            </div>
            <nav aria-label="Folders and labels" data-sheet="" className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              <PillTrack
                axis="y"
                kind="nav"
                label="Folders and labels"
                items={sideItems}
                value={view}
                onChange={(key) => {
                  changeView(key);
                  setSheet(false);
                }}
                itemClassName="h-11 px-3"
              />
            </nav>
          </div>
        </div>
      )}

      {toast && (
        <div className="pointer-events-none absolute inset-x-0 bottom-5 z-30 flex justify-center px-4">
          <div
            ref={toastRef}
            role="status"
            className={cn("pointer-events-auto flex items-center gap-3 rounded-full bg-card py-1.5 pl-4 pr-1.5 text-sm text-foreground", RAISED)}
          >
            <span>{toast.text}</span>
            {toast.undo && (
              <button
                type="button"
                onClick={undo}
                className={cn(
                  "h-8 cursor-pointer rounded-full px-3.5 text-xs font-medium transition-colors duration-500 active:scale-[0.98]",
                  SETTLE,
                  WELL,
                  WELL_HOVER,
                  FOCUS,
                )}
              >
                Undo
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Mailbox;
