"use client";

import {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type Dispatch,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefObject,
  type SetStateAction,
} from "react";
import { prefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowUpIcon,
  ChartNoAxesColumnIcon,
  CheckIcon,
  CircleHelpIcon,
  CornerDownLeftIcon,
  CreditCardIcon,
  FileTextIcon,
  FolderIcon,
  HashIcon,
  HomeIcon,
  InboxIcon,
  LayersIcon,
  LifeBuoyIcon,
  Link2Icon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
  UserPlusIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";

// ============================================================================
// 1. TYPES
// ============================================================================

/**
 * `linear` is a grouped list of commands, `nested` drills into sub-menus for the
 * record in context, `ai` answers questions with sources.
 */
export type CommandPaletteVariant = "linear" | "nested" | "ai";

type IconLike = ComponentType<{ className?: string }>;

export interface CommandPaletteItemType {
  id: string;
  label: string;
  icon?: IconLike;
  tag?: string;
  shortcuts?: string[];
  keywords?: string[];
  onSelect?: () => void;
  disabled?: boolean;
}

export interface CommandPaletteGroupType {
  heading: string;
  items: CommandPaletteItemType[];
}

export interface NestedPaletteState {
  status: string;
  assignee: string;
  priority: string;
  project: string;
}

type ShellProps = Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "onKeyDown">;

export interface CommandPaletteProps extends ShellProps {
  /** `"linear"` (default), `"nested"` or `"ai"`. */
  variant?: CommandPaletteVariant;
  /** Search field placeholder. Each variant has its own default. */
  placeholder?: string;
  /** Grouped commands for the `linear` variant. */
  groups?: CommandPaletteGroupType[];
  /** Called when a command, page or source is chosen. */
  onSelect?: (item: CommandPaletteItemType) => void;
  /** `nested`: the record's identifier, shown beside the search field. */
  contextId?: string;
  /** `nested`: the record's title, the heading of the first group. */
  contextTitle?: string;
  /** `nested`: current status, assignee, priority and project. */
  nestedState?: NestedPaletteState;
  /** `nested`: called when an option is chosen in a sub-menu. */
  onNestedStateChange?: (next: NestedPaletteState) => void;
}

// ============================================================================
// 2. LOOK
// ============================================================================

/** The well: chips, the search field, the active row, panels inside the tray. */
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
/** The Tray surface: one large rounded container with rows inside. */
const TRAY =
  "rounded-[1.75rem] bg-card text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
/** A card-coloured chip resting on a well. */
const LIFTED =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SCROLL =
  "overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:color-mix(in_oklab,var(--foreground)_16%,transparent)_transparent]";

const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const PILL_SLIDE = `transform 280ms ${SOFT}, width 280ms ${SOFT}, height 280ms ${SOFT}, opacity 150ms ease`;
const PILL_FIRST = "opacity 350ms ease 220ms";

/**
 * Every entrance is the blur recipe: content arrives from blur and 14px away, in
 * order from the top down and from the left of a row to the right. `--i` is the
 * row, `--c` the column, so the order is explicit and never a render counter.
 */
const PALETTE_CSS = `
@keyframes cp-rise-in { from { opacity: 0; transform: translateY(14px); filter: blur(10px); } }
@keyframes cp-cell-in { from { opacity: 0; transform: translateX(-14px); filter: blur(10px); } }
@keyframes cp-chip-in { from { opacity: 0; transform: translateX(12px) scale(0.9); filter: blur(6px); } }
@keyframes cp-leave { to { opacity: 0; transform: translateY(-4px); filter: blur(6px); } }
.cp-rise { animation: cp-rise-in 0.3s ${SOFT} backwards; animation-delay: calc(0.05s + var(--i, 0) * 0.024s); }
.cp-cell { animation: cp-cell-in 0.3s ${SOFT} backwards; animation-delay: calc(0.05s + var(--i, 0) * 0.024s + var(--c, 0) * 0.032s); }
.cp-chip { animation: cp-chip-in 0.3s ${SOFT} backwards; }
.cp-leave { animation: cp-leave 0.14s ease-out forwards; }
@media (prefers-reduced-motion: reduce) {
  .cp-rise, .cp-cell, .cp-chip, .cp-leave { animation: none; }
}
`;

const at = (i: number, c = 0) => ({ "--i": i, "--c": c }) as CSSProperties;

// ============================================================================
// 3. FACES AND STATUS GLYPHS
// ============================================================================

const hueOf = (name: string) => {
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.charCodeAt(0)) % 360;
  return h;
};

/** A real photo when there is one, initials on a stable hue otherwise. */
function Face({ name, src }: { name: string; src?: string }) {
  const [failed, setFailed] = useState(false);

  if (name === "No assignee") {
    return (
      <span
        aria-hidden
        className="block size-9 rounded-full border border-dashed border-muted-foreground/40"
      />
    );
  }
  if (src && !failed) {
    return (
      <img
        src={src}
        alt=""
        loading="lazy"
        onError={() => setFailed(true)}
        className="size-9 rounded-full object-cover"
      />
    );
  }
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span
      aria-hidden
      style={{ background: `oklch(0.62 0.15 ${hueOf(name)})` }}
      className="grid size-9 select-none place-items-center rounded-full text-xs font-medium text-white"
    >
      {initials}
    </span>
  );
}

export function StatusIcon({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const base = cn("size-4 shrink-0", className);
  const ring = <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" />;
  return (
    <svg viewBox="0 0 16 16" fill="none" className={base} aria-hidden>
      {status === "Backlog" && (
        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2 2" />
      )}
      {status === "In progress" && (
        <>
          {ring}
          <path d="M8 2a6 6 0 0 0 0 12V2Z" fill="currentColor" />
        </>
      )}
      {status === "In review" && (
        <>
          {ring}
          <path d="M8 2a6 6 0 1 0 6 6H8V2Z" fill="currentColor" />
        </>
      )}
      {status === "Done" && (
        <>
          <circle cx="8" cy="8" r="6.5" fill="currentColor" />
          <path
            d="M5.25 8.25L7.1 10.1L10.9 6.1"
            className="stroke-card"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      )}
      {status === "Canceled" && (
        <>
          {ring}
          <path
            d="M5.75 5.75L10.25 10.25M10.25 5.75L5.75 10.25"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </>
      )}
      {!["Backlog", "In progress", "In review", "Done", "Canceled"].includes(status) && ring}
    </svg>
  );
}

export function PriorityIcon({
  priority,
  className,
}: {
  priority: string;
  className?: string;
}) {
  const base = cn("size-4 shrink-0", className);
  if (priority === "Urgent") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={base} aria-hidden>
        <rect x="2" y="2" width="12" height="12" rx="3" fill="currentColor" />
        <path d="M8 5v3.5" className="stroke-card" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8" cy="10.9" r="0.85" className="fill-card" />
      </svg>
    );
  }
  if (priority === "No priority") {
    return (
      <svg viewBox="0 0 16 16" fill="none" className={base} aria-hidden>
        {[2.5, 6.75, 11].map((x) => (
          <rect key={x} x={x} y="7.25" width="2.5" height="1.5" rx="0.75" fill="currentColor" />
        ))}
      </svg>
    );
  }
  const lit = { High: 3, Medium: 2, Low: 1 }[priority] ?? 0;
  const bars = [
    { x: 2.5, y: 9.5, h: 4 },
    { x: 6.75, y: 6.5, h: 7 },
    { x: 11, y: 3.5, h: 10 },
  ];
  return (
    <svg viewBox="0 0 16 16" fill="none" className={base} aria-hidden>
      {bars.map((bar, i) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={bar.y}
          width="2.5"
          height={bar.h}
          rx="0.75"
          fill="currentColor"
          fillOpacity={i < lit ? 1 : 0.28}
        />
      ))}
    </svg>
  );
}

// ============================================================================
// 4. DEFAULT DATA
// ============================================================================

export const DEFAULT_COMMAND_PALETTE_GROUPS: CommandPaletteGroupType[] = [
  {
    heading: "Go to",
    items: [
      { id: "goto-home", label: "Home", icon: HomeIcon, shortcuts: ["G", "H"], keywords: ["dashboard", "main", "overview"] },
      { id: "goto-inbox", label: "Inbox", icon: InboxIcon, shortcuts: ["G", "I"], keywords: ["notifications", "messages", "alerts"] },
      { id: "goto-projects", label: "Projects", icon: LayersIcon, shortcuts: ["G", "P"], keywords: ["kanban", "boards", "tasks"] },
      { id: "goto-reports", label: "Reports", icon: ChartNoAxesColumnIcon, shortcuts: ["G", "R"], keywords: ["insights", "data", "sales", "analytics"] },
      { id: "goto-settings", label: "Settings", icon: SettingsIcon, shortcuts: ["G", "S"], keywords: ["preferences", "account", "profile"] },
    ],
  },
  {
    heading: "Actions",
    items: [
      { id: "action-new-project", label: "New project", icon: PlusIcon, shortcuts: ["C"], keywords: ["create", "add", "make", "new"] },
      { id: "action-invite", label: "Invite teammates", icon: UserPlusIcon, shortcuts: ["I"], keywords: ["team", "member", "share", "people"] },
    ],
  },
];

export const DEFAULT_NESTED_PALETTE_STATE: NestedPaletteState = {
  status: "In progress",
  assignee: "Lena Ortiz",
  priority: "High",
  project: "Lifecycle emails",
};

interface NestedOption {
  id: string;
  label: string;
  tag?: string;
  keywords?: string[];
  photo?: string;
}

const PHOTO = (path: string) =>
  `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/${path}`;

type SubPage = "status" | "assignee" | "priority" | "project";
type NestedPage = "root" | SubPage;

const SUB_PAGES: Array<{
  page: SubPage;
  field: keyof NestedPaletteState;
  rootLabel: string;
  chip: string;
  placeholder: string;
  keys: string[];
  keywords: string[];
  options: NestedOption[];
}> = [
  {
    page: "status",
    field: "status",
    rootLabel: "Change status…",
    chip: "Status",
    placeholder: "Change status to…",
    keys: ["S"],
    keywords: ["status", "state", "todo", "done", "progress", "backlog"],
    options: [
      { id: "status-backlog", label: "Backlog", keywords: ["later", "queue"] },
      { id: "status-todo", label: "Todo", keywords: ["open", "next"] },
      { id: "status-in-progress", label: "In progress", keywords: ["active", "doing"] },
      { id: "status-in-review", label: "In review", keywords: ["pr", "reviewing"] },
      { id: "status-done", label: "Done", keywords: ["completed", "finished"] },
      { id: "status-canceled", label: "Canceled", keywords: ["closed", "dropped"] },
    ],
  },
  {
    page: "assignee",
    field: "assignee",
    rootLabel: "Assign to…",
    chip: "Assignee",
    placeholder: "Assign to…",
    keys: ["A"],
    keywords: ["assign", "assignee", "owner", "member", "person"],
    options: [
      { id: "assignee-none", label: "No assignee", keywords: ["unassigned", "clear"] },
      { id: "assignee-lena", label: "Lena Ortiz", tag: "You", keywords: ["me", "self"], photo: PHOTO("v1790145139/pexels-photo-1036623-1790145143487.jpg") },
      { id: "assignee-marcus", label: "Marcus Chen", keywords: ["mc"], photo: PHOTO("v1790145142/pexels-photo-2043590-1790145143488.jpg") },
      { id: "assignee-priya", label: "Priya Nair", keywords: ["pn"], photo: PHOTO("v1790145139/pexels-photo-3775534-1790145143488.jpg") },
      { id: "assignee-tomas", label: "Tomás Rivera", keywords: ["tomas", "tr"], photo: PHOTO("v1790082180/pexels-photo-1520760-1790082180553.jpg") },
      { id: "assignee-aiko", label: "Aiko Tanaka", keywords: ["at"], photo: PHOTO("v1790145139/pexels-photo-1587009-1790145143488.jpg") },
    ],
  },
  {
    page: "priority",
    field: "priority",
    rootLabel: "Set priority…",
    chip: "Priority",
    placeholder: "Set priority to…",
    keys: ["P"],
    keywords: ["priority", "urgent", "high", "medium", "low"],
    options: [
      { id: "priority-none", label: "No priority", keywords: ["clear", "none"] },
      { id: "priority-urgent", label: "Urgent", keywords: ["p0", "critical"] },
      { id: "priority-high", label: "High", keywords: ["p1", "important"] },
      { id: "priority-medium", label: "Medium", keywords: ["p2", "normal"] },
      { id: "priority-low", label: "Low", keywords: ["p3", "minor"] },
    ],
  },
  {
    page: "project",
    field: "project",
    rootLabel: "Move to project…",
    chip: "Project",
    placeholder: "Move to project…",
    keys: ["Shift", "P"],
    keywords: ["project", "move", "folder", "lifecycle"],
    options: [
      { id: "project-none", label: "No project", keywords: ["clear", "remove"] },
      { id: "project-lifecycle", label: "Lifecycle emails", keywords: ["email", "marketing"] },
      { id: "project-onboarding", label: "Onboarding v2", keywords: ["welcome", "growth"] },
      { id: "project-design", label: "Design system", keywords: ["ui", "components"] },
      { id: "project-mobile", label: "Mobile app", keywords: ["ios", "android"] },
    ],
  },
];

const optionLeading = (page: SubPage, label: string, photo?: string) => {
  switch (page) {
    case "status":
      return { node: <StatusIcon status={label} />, bare: false };
    case "priority":
      return { node: <PriorityIcon priority={label} />, bare: false };
    case "assignee":
      return { node: <Face name={label} src={photo} />, bare: true };
    default:
      return { node: <FolderIcon className="size-4" />, bare: false };
  }
};

// ============================================================================
// 5. SHARED PIECES
// ============================================================================

interface PaletteRow {
  id: string;
  label: string;
  /** The note under the label. */
  hint?: string;
  leading: ReactNode;
  /** The leading node is a face and fills the slot with no chip around it. */
  bare?: boolean;
  tag?: string;
  keys?: string[];
  trailing?: ReactNode;
  disabled?: boolean;
  onSelect: () => void;
}

interface PaletteGroup {
  heading?: string;
  rows: PaletteRow[];
}

const matches = (q: string, ...fields: Array<string | string[] | undefined>) =>
  !q ||
  fields.some((field) =>
    (Array.isArray(field) ? field : [field]).some((value) =>
      value?.toLowerCase().includes(q),
    ),
  );

/** Arrow keys move the active row and wrap at both ends. */
function moveActive(
  e: ReactKeyboardEvent,
  count: number,
  set: Dispatch<SetStateAction<number>>,
) {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return false;
  e.preventDefault();
  const step = e.key === "ArrowDown" ? 1 : -1;
  set((i) => (count ? (i + step + count) % count : 0));
  return true;
}

function KeyCap({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1.5 font-sans text-[11px] font-medium leading-none",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

const ROW_KEY =
  `${WELL} text-muted-foreground transition-[background-color,color,box-shadow] duration-500 ${EASE} group-aria-selected:bg-card group-aria-selected:text-foreground group-aria-selected:shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]`;

const ROW_CHIP =
  `grid size-9 shrink-0 place-items-center rounded-full ${WELL} text-muted-foreground transition-[background-color,color,box-shadow] duration-500 ${EASE} group-aria-selected:bg-card group-aria-selected:text-foreground group-aria-selected:shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]`;

/**
 * The listbox. One well-coloured pill slides to whichever row is active, whether
 * the pointer or the arrow keys put it there, so the highlight never jumps.
 */
function ResultList({
  groups,
  activeIndex,
  onActiveChange,
  listId,
  empty,
  className,
}: {
  groups: PaletteGroup[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
  listId: string;
  empty?: ReactNode;
  className?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const shown = useRef(false);
  const pointerIndex = useRef(-1);

  const starts: number[] = [];
  let total = 0;
  for (const group of groups) {
    starts.push(total);
    total += group.rows.length;
  }
  const signature = groups.map((g) => g.rows.map((r) => r.id).join(",")).join("|");

  useLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;
    const place = () => {
      const row = list.querySelector<HTMLElement>(`[data-palette-index="${activeIndex}"]`);
      if (!row) {
        pill.style.opacity = "0";
        shown.current = false;
        return;
      }
      // The first placement fades in where it lands; after that the pill slides.
      pill.style.transition = shown.current
        ? prefersReducedMotion()
          ? "opacity 150ms ease"
          : PILL_SLIDE
        : PILL_FIRST;
      pill.style.transform = `translate(${row.offsetLeft}px, ${row.offsetTop}px)`;
      pill.style.width = `${row.offsetWidth}px`;
      pill.style.height = `${row.offsetHeight}px`;
      pill.style.opacity = "1";
      shown.current = true;
    };
    place();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeIndex, signature]);

  // Keep the active row in view when the arrow keys move it.
  useEffect(() => {
    const list = listRef.current;
    if (!list || pointerIndex.current === activeIndex) return;
    if (activeIndex <= 0) {
      list.scrollTop = 0;
      return;
    }
    const row = list.querySelector<HTMLElement>(`[data-palette-index="${activeIndex}"]`);
    if (!row) return;
    const top = row.offsetTop - 8;
    const bottom = row.offsetTop + row.offsetHeight + 8;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
  }, [activeIndex]);

  return (
    <div
      ref={listRef}
      id={listId}
      role="listbox"
      className={cn("relative px-1 pb-1", className)}
    >
      <span
        ref={pillRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute left-0 top-0 rounded-[1.25rem] opacity-0",
          WELL,
        )}
      />
      {total === 0 && empty ? (
        <div
          role="status"
          style={at(0)}
          className="cp-rise grid h-full min-h-40 place-items-center px-6 text-center text-sm text-muted-foreground"
        >
          {empty}
        </div>
      ) : null}
      {groups.map((group, g) => (
        <div
          key={group.heading ?? g}
          role="group"
          aria-label={group.heading}
          className={g > 0 ? "mt-1" : undefined}
        >
          {group.heading ? (
            <div
              style={at(starts[g] - 1)}
              className="cp-rise px-3 pb-1 pt-2.5 text-xs text-muted-foreground"
            >
              {group.heading}
              <span className="tabular-nums"> · {group.rows.length}</span>
            </div>
          ) : null}
          {group.rows.map((row, r) => {
            const i = starts[g] + r;
            const hasTrail = row.tag || row.keys?.length || row.trailing;
            return (
              <div
                key={row.id}
                id={`${listId}-${i}`}
                role="option"
                data-palette-index={i}
                aria-selected={i === activeIndex}
                aria-disabled={row.disabled || undefined}
                onPointerMove={() => {
                  if (i === activeIndex) return;
                  pointerIndex.current = i;
                  onActiveChange(i);
                }}
                onClick={() => {
                  if (!row.disabled) row.onSelect();
                }}
                className={cn(
                  "group relative z-10 flex cursor-pointer select-none items-center gap-3 rounded-[1.25rem] px-2.5 py-1.5 text-sm",
                  row.disabled && "cursor-not-allowed opacity-55",
                )}
              >
                {row.bare ? (
                  <span style={at(i, 0)} className="cp-cell shrink-0">
                    {row.leading}
                  </span>
                ) : (
                  <span style={at(i, 0)} className={cn("cp-cell", ROW_CHIP)}>
                    {row.leading}
                  </span>
                )}
                <span style={at(i, 1)} className="cp-cell min-w-0 flex-1">
                  <span className="block truncate font-medium text-foreground">
                    {row.label}
                  </span>
                  {row.hint ? (
                    <span className="block truncate text-xs text-muted-foreground">
                      {row.hint}
                    </span>
                  ) : null}
                </span>
                {hasTrail ? (
                  <span
                    style={at(i, 2)}
                    className="cp-cell flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    {row.tag ? <span>{row.tag}</span> : null}
                    {row.keys?.map((key, k) => (
                      <KeyCap key={k} className={ROW_KEY}>
                        {key}
                      </KeyCap>
                    ))}
                    {row.trailing}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** The search field: a well pill with a visible focus ring, no border. */
function SearchField({
  inputRef,
  value,
  onValueChange,
  placeholder,
  listId,
  activeId,
  lead,
  chips,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  listId: string;
  activeId?: string;
  lead: ReactNode;
  chips?: ReactNode;
}) {
  return (
    <div
      style={at(-1)}
      className={cn(
        "cp-rise flex h-12 shrink-0 items-center gap-2.5 rounded-full px-3 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring",
        WELL,
      )}
    >
      <span className="grid size-7 shrink-0 place-items-center text-muted-foreground">
        {lead}
      </span>
      {chips}
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded
        aria-controls={listId}
        aria-activedescendant={activeId}
        aria-autocomplete="list"
        aria-label={placeholder}
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
      />
      {value ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onValueChange("");
            inputRef.current?.focus();
          }}
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors duration-500 hover:text-foreground",
            FOCUS,
          )}
        >
          <XIcon className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}

/** The back control that takes the search icon's place on a sub-page. */
function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "grid size-7 place-items-center rounded-full text-muted-foreground transition-[background-color,color] duration-500 hover:bg-card hover:text-foreground",
        EASE,
        FOCUS,
      )}
    >
      <ArrowLeftIcon className="size-4" />
    </button>
  );
}

function Chip({
  children,
  strong,
}: {
  children: ReactNode;
  strong?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 select-none items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium",
        LIFTED,
        strong ? "text-foreground" : "text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

function Hints({
  items,
}: {
  items: Array<{ keys: ReactNode; label: string; onClick?: () => void }>;
}) {
  return (
    <div
      style={at(7)}
      className={cn(
        "cp-rise mt-1 flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 rounded-[1.25rem] px-4 py-2.5 text-xs text-muted-foreground",
        WELL,
      )}
    >
      {items.map((item) => {
        const body = (
          <>
            <span className="flex items-center gap-1">{item.keys}</span>
            <span>{item.label}</span>
          </>
        );
        return item.onClick ? (
          <button
            key={item.label}
            type="button"
            onClick={item.onClick}
            className={cn(
              "flex items-center gap-1.5 rounded-md transition-colors duration-500 hover:text-foreground",
              FOCUS,
            )}
          >
            {body}
          </button>
        ) : (
          <span key={item.label} className="flex items-center gap-1.5">
            {body}
          </span>
        );
      })}
    </div>
  );
}

const hintCap = `${LIFTED} text-muted-foreground`;
const MOVE_KEYS = (
  <>
    <KeyCap className={hintCap}>
      <ArrowUpIcon animated={false} className="size-3" />
    </KeyCap>
    <KeyCap className={hintCap}>
      <ArrowDownIcon animated={false} className="size-3" />
    </KeyCap>
  </>
);
const ENTER_KEY = (
  <KeyCap className={hintCap}>
    <CornerDownLeftIcon animated={false} className="size-3" />
  </KeyCap>
);

function Shell({
  variant,
  className,
  onKeyDown,
  children,
  ...rest
}: ShellProps & {
  variant: CommandPaletteVariant;
  onKeyDown?: (e: ReactKeyboardEvent) => void;
}) {
  return (
    <div
      {...rest}
      data-variant={variant}
      onKeyDown={(e) => {
        // Keys only drive the palette while the search field has focus, so a
        // focused button (Clear, Back) keeps its own Enter and Space.
        if (e.target instanceof HTMLInputElement) onKeyDown?.(e);
      }}
      className={cn("flex w-full max-w-xl flex-col gap-1 p-2", TRAY, className)}
    >
      <style>{PALETTE_CSS}</style>
      {children}
    </div>
  );
}

// ============================================================================
// 6. LINEAR
// ============================================================================

function LinearPalette({
  placeholder = "Search pages, projects and actions",
  groups,
  onSelect,
  ...shell
}: ShellProps & {
  placeholder?: string;
  groups: CommandPaletteGroupType[];
  onSelect?: (item: CommandPaletteItemType) => void;
}) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const q = query.trim().toLowerCase();
  const result: PaletteGroup[] = groups
    .map((group) => ({
      heading: group.heading,
      rows: group.items
        .filter((item) => matches(q, item.label, item.tag, item.keywords))
        .map<PaletteRow>((item) => {
          const Icon = item.icon ?? SearchIcon;
          return {
            id: item.id,
            label: item.label,
            tag: item.tag,
            keys: item.shortcuts,
            disabled: item.disabled,
            leading: <Icon className="size-4" />,
            onSelect: () => {
              item.onSelect?.();
              onSelect?.(item);
            },
          };
        }),
    }))
    .filter((group) => group.rows.length > 0);

  const flat = result.flatMap((group) => group.rows);
  const current = Math.min(active, Math.max(0, flat.length - 1));

  return (
    <Shell
      {...shell}
      variant="linear"
      onKeyDown={(e) => {
        if (moveActive(e, flat.length, setActive)) return;
        if (e.key === "Enter") {
          e.preventDefault();
          const row = flat[current];
          if (row && !row.disabled) row.onSelect();
        } else if (e.key === "Escape" && query) {
          e.preventDefault();
          setQuery("");
        }
      }}
    >
      <SearchField
        inputRef={inputRef}
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          setActive(0);
        }}
        placeholder={placeholder}
        listId={listId}
        activeId={flat.length ? `${listId}-${current}` : undefined}
        lead={<SearchIcon className="size-4" />}
      />
      <ResultList
        groups={result}
        activeIndex={flat.length ? current : -1}
        onActiveChange={setActive}
        listId={listId}
        empty={<p>No results for &ldquo;{query.trim()}&rdquo;</p>}
        className={cn("h-[26rem]", SCROLL)}
      />
      <Hints
        items={[
          { keys: MOVE_KEYS, label: "Move" },
          { keys: ENTER_KEY, label: "Open" },
        ]}
      />
    </Shell>
  );
}

// ============================================================================
// 7. NESTED
// ============================================================================

function NestedPalette({
  placeholder = "Type a command or search",
  contextId,
  contextTitle,
  nestedState,
  onNestedStateChange,
  onSelect,
  ...shell
}: ShellProps & {
  placeholder?: string;
  contextId: string;
  contextTitle: string;
  nestedState?: NestedPaletteState;
  onNestedStateChange?: (next: NestedPaletteState) => void;
  onSelect?: (item: CommandPaletteItemType) => void;
}) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<number | null>(null);
  const copiedTimer = useRef<number | null>(null);
  const [internal, setInternal] = useState(DEFAULT_NESTED_PALETTE_STATE);
  const [page, setPage] = useState<NestedPage>("root");
  const [leaving, setLeaving] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [copied, setCopied] = useState<string | null>(null);

  const state = nestedState ?? internal;
  const q = query.trim().toLowerCase();

  useEffect(
    () => () => {
      if (timer.current !== null) window.clearTimeout(timer.current);
      if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
    },
    [],
  );

  /** Content leaves in a short blur, then the next page blurs in. */
  const go = (next: NestedPage, startAt = 0) => {
    if (leaving || next === page) return;
    setLeaving(true);
    timer.current = window.setTimeout(
      () => {
        setPage(next);
        setQuery("");
        setActive(startAt);
        setLeaving(false);
        inputRef.current?.focus();
      },
      prefersReducedMotion() ? 0 : 140,
    );
  };

  const choose = (def: (typeof SUB_PAGES)[number], option: NestedOption) => {
    const next = { ...state, [def.field]: option.label };
    setInternal(next);
    onNestedStateChange?.(next);
    onSelect?.({ id: option.id, label: option.label });
    go("root", SUB_PAGES.indexOf(def));
  };

  const copy = (id: string, label: string, value: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    onSelect?.({ id, label });
    setCopied(id);
    if (copiedTimer.current !== null) window.clearTimeout(copiedTimer.current);
    copiedTimer.current = window.setTimeout(() => setCopied(null), 1600);
  };

  const subDef = SUB_PAGES.find((def) => def.page === page);

  let groups: PaletteGroup[];
  if (subDef) {
    groups = [
      {
        rows: subDef.options
          .filter((o) => matches(q, o.label, o.tag, o.keywords))
          .map<PaletteRow>((option) => {
            const lead = optionLeading(subDef.page, option.label, option.photo);
            const selected = state[subDef.field] === option.label;
            return {
              id: option.id,
              label: option.label,
              tag: option.tag,
              leading: lead.node,
              bare: lead.bare,
              trailing: selected ? (
                <CheckIcon animateOnMount className="size-4 text-foreground" />
              ) : undefined,
              onSelect: () => choose(subDef, option),
            };
          }),
      },
    ];
  } else {
    const primary = SUB_PAGES.filter((def) =>
      matches(q, def.rootLabel, state[def.field], def.keywords),
    ).map<PaletteRow>((def) => {
      const lead = optionLeading(
        def.page,
        state[def.field],
        def.options.find((o) => o.label === state[def.field])?.photo,
      );
      return {
        id: `nested-${def.page}`,
        label: def.rootLabel,
        hint: state[def.field],
        keys: def.keys,
        leading: lead.node,
        bare: lead.bare,
        onSelect: () => go(def.page),
      };
    });

    const copiedMark = (
      <>
        <span>Copied</span>
        <CheckIcon animateOnMount className="size-4 text-foreground" />
      </>
    );
    const more = [
      {
        id: "nested-copy-link",
        label: "Copy issue link",
        keys: ["Ctrl", "Shift", "C"],
        keywords: ["url", "link", "share", "copy"],
        leading: <Link2Icon className="size-4" />,
        onSelect: () =>
          copy("nested-copy-link", "Copy issue link", window.location.href),
      },
      {
        id: "nested-copy-id",
        label: "Copy issue ID",
        keys: ["Ctrl", "."],
        keywords: ["id", "identifier", "copy", contextId],
        leading: <HashIcon className="size-4" />,
        onSelect: () => copy("nested-copy-id", `Copy ${contextId}`, contextId),
      },
      {
        id: "nested-create-sub",
        label: "Create sub-issue",
        keys: ["Shift", "C"],
        keywords: ["sub", "child", "add", "new", "issue"],
        leading: <PlusIcon className="size-4" />,
        onSelect: () =>
          onSelect?.({ id: "nested-create-sub", label: "Create sub-issue" }),
      },
    ]
      .filter((item) => matches(q, item.label, item.keywords))
      .map<PaletteRow>(({ keywords: _keywords, ...item }) =>
        copied === item.id
          ? { ...item, keys: undefined, trailing: copiedMark }
          : item,
      );

    groups = [
      { heading: contextTitle, rows: primary },
      { heading: "More", rows: more },
    ].filter((group) => group.rows.length > 0);
  }

  const flat = groups.flatMap((group) => group.rows);
  const current = Math.min(active, Math.max(0, flat.length - 1));

  return (
    <Shell
      {...shell}
      variant="nested"
      onKeyDown={(e) => {
        if (leaving) return;
        if (moveActive(e, flat.length, setActive)) return;
        if (e.key === "Enter") {
          e.preventDefault();
          flat[current]?.onSelect();
        } else if (e.key === "Backspace" && !query && subDef) {
          e.preventDefault();
          go("root", SUB_PAGES.indexOf(subDef));
        } else if (e.key === "Escape") {
          e.preventDefault();
          if (query) setQuery("");
          else if (subDef) go("root", SUB_PAGES.indexOf(subDef));
        }
      }}
    >
      <SearchField
        inputRef={inputRef}
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          setActive(0);
        }}
        placeholder={subDef ? subDef.placeholder : placeholder}
        listId={listId}
        activeId={flat.length ? `${listId}-${current}` : undefined}
        lead={
          subDef ? (
            <BackButton
              label="Back to commands"
              onClick={() => go("root", SUB_PAGES.indexOf(subDef))}
            />
          ) : (
            <SearchIcon className="size-4" />
          )
        }
        chips={
          <>
            {subDef ? (
              <span key={page} className="cp-chip inline-flex">
                <Chip strong>{subDef.chip}</Chip>
              </span>
            ) : null}
          </>
        }
      />
      <div className={cn(leaving && "cp-leave")}>
        <ResultList
          key={page}
          groups={groups}
          activeIndex={flat.length ? current : -1}
          onActiveChange={setActive}
          listId={listId}
          empty={
            <p>
              No {subDef ? "matches" : "commands found"} for &ldquo;{query.trim()}&rdquo;
            </p>
          }
          className={cn("h-[26rem]", SCROLL)}
        />
      </div>
      <Hints
        items={[
          { keys: MOVE_KEYS, label: "Move" },
          { keys: ENTER_KEY, label: subDef ? "Choose" : "Open" },
          ...(subDef
            ? [
                {
                  keys: (
                    <KeyCap className={hintCap}>
                      <ArrowLeftIcon animated={false} className="size-3" />
                    </KeyCap>
                  ),
                  label: "Back",
                  onClick: () => go("root", SUB_PAGES.indexOf(subDef)),
                },
              ]
            : []),
        ]}
      />
    </Shell>
  );
}

// ============================================================================
// 8. ASK AI
// ============================================================================

type AiSegment = { type: "text"; content: string } | { type: "cite"; num: number };

interface AiSource {
  id: string;
  title: string;
  path: string;
  index: number;
}

interface AiEntry {
  id: string;
  question: string;
  keywords: string[];
  durationLabel: string;
  segments: AiSegment[];
  sources: AiSource[];
}

const text = (content: string): AiSegment => ({ type: "text", content });
const cite = (num: number): AiSegment => ({ type: "cite", num });

const AI_KNOWLEDGE_BASE: AiEntry[] = [
  {
    id: "ai-export-csv",
    question: "How do I export a report to CSV?",
    keywords: ["export", "report", "csv", "download", "schedule", "rows"],
    durationLabel: "Answered from 3 pages in 1.8s",
    segments: [
      text("Open the report, choose Export at the top right and pick CSV. "),
      cite(1),
      text(" The file downloads at once for up to 50,000 rows; larger reports are emailed to you as a link. "),
      cite(1),
      text(" "),
      cite(3),
      text(" To get the same file every week, turn on a scheduled export from the same menu. "),
      cite(2),
    ],
    sources: [
      { id: "src-export", title: "Export a report", path: "Help › Reports", index: 1 },
      { id: "src-scheduled", title: "Scheduled exports", path: "Help › Reports", index: 2 },
      { id: "src-limits", title: "Plan limits", path: "Help › Billing", index: 3 },
    ],
  },
  {
    id: "ai-invite-teammates",
    question: "How do I invite teammates?",
    keywords: ["invite", "teammate", "team", "member", "role", "user", "add"],
    durationLabel: "Answered from 3 pages in 1.5s",
    segments: [
      text("Go to Settings › Team and click Invite member at the top right. "),
      cite(1),
      text(" Enter one or more email addresses, choose a workspace role (Admin, Editor, or Viewer), and send. "),
      cite(1),
      text(" "),
      cite(2),
      text(" Pending invitations stay valid for 7 days and can be resent anytime from the Members list. "),
      cite(3),
    ],
    sources: [
      { id: "src-team", title: "Invite workspace members", path: "Help › Team", index: 1 },
      { id: "src-roles", title: "Roles & permissions", path: "Help › Security", index: 2 },
      { id: "src-pending", title: "Manage pending invites", path: "Help › Team", index: 3 },
    ],
  },
  {
    id: "ai-api-key",
    question: "Where do I find my API key?",
    keywords: ["api", "key", "token", "secret", "developer", "auth"],
    durationLabel: "Answered from 3 pages in 1.4s",
    segments: [
      text("Open Settings › Developer › API keys to view or generate keys. "),
      cite(1),
      text(" Secret keys are displayed only once when created, so copy and store them safely in your environment variables. "),
      cite(1),
      text(" "),
      cite(2),
      text(" You can rotate or revoke any key immediately with zero downtime for active webhooks. "),
      cite(3),
    ],
    sources: [
      { id: "src-apikeys", title: "Managing API keys", path: "Help › Developer", index: 1 },
      { id: "src-env", title: "Authentication best practices", path: "Help › Security", index: 2 },
      { id: "src-rotate", title: "Rotating secret keys", path: "Help › Developer", index: 3 },
    ],
  },
];

const AI_NO_MATCH: AiSegment[] = [
  text("I couldn't find this in the help center, so I won't guess. Someone on the support team can answer it."),
];

const AI_GOTO: CommandPaletteItemType[] = [
  { id: "ai-goto-home", label: "Home", icon: HomeIcon, shortcuts: ["G", "H"], keywords: ["dashboard", "overview", "main"] },
  { id: "ai-goto-reports", label: "Reports", icon: ChartNoAxesColumnIcon, shortcuts: ["G", "R"], keywords: ["analytics", "csv", "charts"] },
  { id: "ai-goto-billing", label: "Billing", icon: CreditCardIcon, shortcuts: ["G", "B"], keywords: ["plan", "invoices", "limits", "payment"] },
  { id: "ai-goto-settings", label: "Settings", icon: SettingsIcon, shortcuts: ["G", "S"], keywords: ["preferences", "team", "api", "account"] },
];

const SUPPORT_ITEM: CommandPaletteItemType = {
  id: "ai-contact-support",
  label: "Contact support",
  icon: LifeBuoyIcon,
};

function matchKnowledge(question: string): AiEntry | null {
  const normalized = question.trim().toLowerCase();
  if (!normalized) return null;
  return (
    AI_KNOWLEDGE_BASE.find((e) => e.question.toLowerCase() === normalized) ??
    AI_KNOWLEDGE_BASE.find((e) => e.keywords.some((k) => normalized.includes(k))) ??
    null
  );
}

const segmentLength = (segments: AiSegment[]) =>
  segments.reduce((sum, s) => sum + (s.type === "text" ? s.content.length : 1), 0);

function AiPalette({
  placeholder = "Search or ask a question",
  onSelect,
  ...shell
}: ShellProps & {
  placeholder?: string;
  onSelect?: (item: CommandPaletteItemType) => void;
}) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<{ load?: number; stream?: number; leave?: number }>({});
  const [view, setView] = useState<"search" | "ai">("search");
  const [leaving, setLeaving] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [asked, setAsked] = useState("");
  const [entry, setEntry] = useState<AiEntry | null>(null);
  const [phase, setPhase] = useState<"loading" | "streaming" | "done">("loading");
  const [visible, setVisible] = useState(0);

  const clearTimers = () => {
    window.clearTimeout(timers.current.load);
    window.clearInterval(timers.current.stream);
    window.clearTimeout(timers.current.leave);
  };
  useEffect(() => clearTimers, []);

  /** Swap the body: the old content leaves in a short blur, the new one blurs in. */
  const swap = (change: () => void) => {
    window.clearTimeout(timers.current.leave);
    setLeaving(true);
    timers.current.leave = window.setTimeout(
      () => {
        change();
        setLeaving(false);
        inputRef.current?.focus();
      },
      prefersReducedMotion() ? 0 : 140,
    );
  };

  const ask = (raw: string) => {
    const question = raw.trim();
    if (!question) return;
    clearTimers();
    const found = matchKnowledge(question);
    const total = segmentLength(found ? found.segments : AI_NO_MATCH);
    const instant = prefersReducedMotion();

    swap(() => {
      setView("ai");
      setQuery("");
      setActive(0);
      setAsked(question);
      setEntry(found);
      setPhase(instant ? "done" : "loading");
      setVisible(instant ? total : 0);
      if (instant) return;
      // A skeleton for about a second, then the answer types itself in.
      timers.current.load = window.setTimeout(() => {
        setPhase("streaming");
        let count = 0;
        timers.current.stream = window.setInterval(() => {
          count += 2;
          if (count >= total) {
            window.clearInterval(timers.current.stream);
            setVisible(total);
            setPhase("done");
          } else {
            setVisible(count);
          }
        }, 18);
      }, 1050);
    });
  };

  const back = () => {
    clearTimers();
    swap(() => {
      setView("search");
      setQuery("");
      setActive(0);
    });
  };

  const q = query.trim().toLowerCase();
  const suggested = AI_KNOWLEDGE_BASE.filter((e) => matches(q, e.question, e.keywords));
  const goto = AI_GOTO.filter((i) => matches(q, i.label, i.keywords));

  let groups: PaletteGroup[];
  if (view === "search") {
    groups = [
      {
        heading: "Suggested questions",
        rows: suggested.map((e) => ({
          id: e.id,
          label: e.question,
          leading: <CircleHelpIcon className="size-4" />,
          onSelect: () => ask(e.question),
        })),
      },
      {
        heading: "Go to",
        rows: goto.map((item) => {
          const Icon = item.icon ?? SearchIcon;
          return {
            id: item.id,
            label: item.label,
            keys: item.shortcuts,
            leading: <Icon className="size-4" />,
            onSelect: () => onSelect?.(item),
          };
        }),
      },
      {
        heading: "Ask AI",
        rows:
          !suggested.length && !goto.length && query.trim()
            ? [
                {
                  id: "ai-ask-custom",
                  label: `Ask AI: “${query.trim()}”`,
                  keys: ["↵"],
                  leading: <SparklesIcon className="size-4" />,
                  onSelect: () => ask(query),
                },
              ]
            : [],
      },
    ].filter((group) => group.rows.length > 0);
  } else if (phase === "loading") {
    groups = [];
  } else if (entry) {
    groups = [
      {
        heading: "Sources",
        rows: entry.sources.map((src) => ({
          id: src.id,
          label: src.title,
          hint: src.path,
          keys: [String(src.index)],
          leading: <FileTextIcon className="size-4" />,
          onSelect: () => onSelect?.({ id: src.id, label: src.title, icon: FileTextIcon }),
        })),
      },
    ];
  } else {
    groups = [
      {
        rows: [
          {
            id: SUPPORT_ITEM.id,
            label: SUPPORT_ITEM.label,
            hint: "Usually within a few hours",
            leading: <LifeBuoyIcon className="size-4" />,
            onSelect: () => onSelect?.(SUPPORT_ITEM),
          },
        ],
      },
    ];
  }

  const flat = groups.flatMap((group) => group.rows);
  const current = Math.min(active, Math.max(0, flat.length - 1));
  const answerReady = view === "search" || phase === "done";

  const segments = entry ? entry.segments : AI_NO_MATCH;
  const streamed: ReactNode[] = [];
  let remaining = visible;
  segments.forEach((segment, i) => {
    if (remaining <= 0) return;
    if (segment.type === "text") {
      const slice = segment.content.slice(0, remaining);
      remaining -= slice.length;
      streamed.push(<span key={i}>{slice}</span>);
    } else {
      remaining -= 1;
      streamed.push(
        <span
          key={i}
          className="mx-0.5 inline-grid h-[18px] min-w-[18px] select-none place-items-center rounded-md bg-card px-1 align-baseline text-[11px] font-medium text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
        >
          {segment.num}
        </span>,
      );
    }
  });

  return (
    <Shell
      {...shell}
      variant="ai"
      onKeyDown={(e) => {
        if (leaving) return;
        if (view === "search") {
          if (moveActive(e, flat.length, setActive)) return;
          if (e.key === "Tab") {
            e.preventDefault();
            ask(query.trim() || AI_KNOWLEDGE_BASE[0].question);
          } else if (e.key === "Enter") {
            e.preventDefault();
            if (flat[current]) flat[current].onSelect();
            else ask(query);
          } else if (e.key === "Escape" && query) {
            e.preventDefault();
            setQuery("");
          }
          return;
        }
        if (moveActive(e, flat.length, setActive)) return;
        if (e.key === "Enter") {
          e.preventDefault();
          if (query.trim()) ask(query);
          else if (phase === "done") flat[current]?.onSelect();
        } else if ((e.key === "Backspace" && !query) || e.key === "Escape") {
          e.preventDefault();
          back();
        }
      }}
    >
      <SearchField
        inputRef={inputRef}
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          setActive(0);
        }}
        placeholder={view === "ai" ? "Ask a follow-up" : placeholder}
        listId={listId}
        activeId={answerReady && flat.length ? `${listId}-${current}` : undefined}
        lead={
          view === "ai" ? (
            <BackButton label="Back to search" onClick={back} />
          ) : (
            <SearchIcon className="size-4" />
          )
        }
        chips={
          view === "ai" ? (
            <span className="cp-chip inline-flex">
              <Chip strong>
                <SparklesIcon animated={false} className="size-3.5" />
                Ask AI
              </Chip>
            </span>
          ) : null
        }
      />

      <div className={cn("h-[26rem]", view === "ai" && SCROLL, leaving && "cp-leave")}>
        {view === "search" ? (
          <ResultList
            groups={groups}
            activeIndex={flat.length ? current : -1}
            onActiveChange={setActive}
            listId={listId}
            empty={<p>Nothing to show</p>}
            className={cn("h-full", SCROLL)}
          />
        ) : (
          <div className="px-1 pb-1">
            <div style={at(0)} className="cp-rise px-3 pt-2.5">
              <h3 className="text-[15px] font-medium leading-snug text-foreground">
                {asked}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <SparklesIcon
                  animated={false}
                  className={cn(
                    "size-3.5",
                    phase !== "done" && "animate-pulse motion-reduce:animate-none",
                  )}
                />
                {phase === "done"
                  ? entry
                    ? entry.durationLabel
                    : "Searched the help center: no match"
                  : "Searching the help center"}
              </p>
            </div>
            <div
              style={at(2)}
              aria-live="polite"
              className={cn(
                "cp-rise mt-3 rounded-[1.25rem] p-4 text-sm leading-relaxed text-foreground",
                WELL,
              )}
            >
              {phase === "loading" ? (
                <div className="space-y-2.5 py-1" aria-label="Searching">
                  {["96%", "89%", "54%"].map((width) => (
                    <div
                      key={width}
                      style={{ width }}
                      className="h-3 animate-pulse rounded-full bg-foreground/[0.07] motion-reduce:animate-none"
                    />
                  ))}
                </div>
              ) : (
                <p>
                  {streamed}
                  {phase === "streaming" ? (
                    <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse rounded-xs bg-muted-foreground align-middle motion-reduce:animate-none" />
                  ) : null}
                </p>
              )}
            </div>
            {phase !== "loading" ? (
              <div className="mt-2">
                <ResultList
                  groups={groups}
                  activeIndex={phase === "done" ? current : -1}
                  onActiveChange={setActive}
                  listId={listId}
                />
              </div>
            ) : null}
          </div>
        )}
      </div>

      <Hints
        items={
          view === "search"
            ? [
                { keys: MOVE_KEYS, label: "Move" },
                { keys: ENTER_KEY, label: "Open" },
                {
                  keys: <KeyCap className={hintCap}>Tab</KeyCap>,
                  label: "Ask AI",
                  onClick: () => ask(query.trim() || AI_KNOWLEDGE_BASE[0].question),
                },
              ]
            : [
                { keys: MOVE_KEYS, label: "Sources" },
                { keys: ENTER_KEY, label: "Open" },
                {
                  keys: <KeyCap className={hintCap}>Esc</KeyCap>,
                  label: "Back",
                  onClick: back,
                },
              ]
        }
      />
    </Shell>
  );
}

// ============================================================================
// 9. COMMAND PALETTE
// ============================================================================

/**
 * An always-open command palette. It sits in your layout like any other card:
 * there is no trigger, overlay or shortcut, so wrap it in your own dialog when you
 * want one.
 */
export function CommandPalette({
  variant = "linear",
  placeholder,
  groups = DEFAULT_COMMAND_PALETTE_GROUPS,
  onSelect,
  contextId = "",
  contextTitle = "Rewrite the welcome email",
  nestedState,
  onNestedStateChange,
  ...shell
}: CommandPaletteProps) {
  if (variant === "nested") {
    return (
      <NestedPalette
        {...shell}
        placeholder={placeholder}
        contextId={contextId}
        contextTitle={contextTitle}
        nestedState={nestedState}
        onNestedStateChange={onNestedStateChange}
        onSelect={onSelect}
      />
    );
  }
  if (variant === "ai") {
    return <AiPalette {...shell} placeholder={placeholder} onSelect={onSelect} />;
  }
  return (
    <LinearPalette
      {...shell}
      placeholder={placeholder}
      groups={groups}
      onSelect={onSelect}
    />
  );
}

export default CommandPalette;
