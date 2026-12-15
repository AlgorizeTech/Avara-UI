"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { prefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  ArrowLeftIcon,
  CheckIcon,
  FolderIcon,
  HashIcon,
  Link2Icon,
  PlusIcon,
  SearchIcon,
} from "@/components/custom/ui/animated-icons";
import {
  SCROLL,
  at,
  matches,
  moveActive,
  KeyCap,
  ResultList,
  SearchField,
  BackButton,
  Chip,
  Hints,
  hintCap,
  MOVE_KEYS,
  ENTER_KEY,
  Shell,
  type CommandPaletteItemType,
  type ShellProps,
  type PaletteRow,
  type PaletteGroup,
} from "@/components/custom/ui/command-palette-parts";

export interface NestedPaletteState {
  status: string;
  assignee: string;
  priority: string;
  project: string;
}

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

export interface CommandPaletteNestedProps extends ShellProps {
  /** Search field placeholder. */
  placeholder?: string;
  /** The record's identifier, shown beside the search field. */
  contextId?: string;
  /** The record's title, the heading of the first group. */
  contextTitle?: string;
  /** Current status, assignee, priority and project. */
  nestedState?: NestedPaletteState;
  /** Called when an option is chosen in a sub-menu. */
  onNestedStateChange?: (next: NestedPaletteState) => void;
  /** Called when a command or page is chosen. */
  onSelect?: (item: CommandPaletteItemType) => void;
}

export function CommandPaletteNested({
  placeholder = "Type a command or search",
  contextId = "",
  contextTitle = "Rewrite the welcome email",
  nestedState,
  onNestedStateChange,
  onSelect,
  ...shell
}: CommandPaletteNestedProps) {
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

export default CommandPaletteNested;
