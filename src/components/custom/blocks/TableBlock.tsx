"use client";

import {
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ArrowUpIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  ChevronsUpDownIcon,
  MinusIcon,
  SearchIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, useBlurReveal, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";

/* -------------------------------------------------------------------------- */
/*  Shared look (DESIGN.md): tray, well, soft settle                          */
/* -------------------------------------------------------------------------- */

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const PILL =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type TableAlign = "left" | "center" | "right";

export interface TableColumn<T> {
  /** Unique id. Also the field read by default for the cell, search and sort. */
  key: string;
  header: ReactNode;
  /** What the cell shows. Defaults to the row's `key` field. */
  cell?: (row: T) => ReactNode;
  /** `true` sorts by the `key` field; a function returns the value to sort by. */
  sort?: boolean | ((row: T) => string | number);
  align?: TableAlign;
  /** Extra classes for the header and every cell of this column. */
  className?: string;
}

export interface TableTab<T> {
  value: string;
  label: string;
  /** Rows this tab keeps. Leave it out for an "All" tab. */
  match?: (row: T) => boolean;
}

export interface TableProps<T> {
  rows: T[];
  columns: TableColumn<T>[];
  /** Stable id per row. Defaults to the row's `id` field, then its index. */
  getRowId?: (row: T, index: number) => string;
  title?: ReactNode;
  description?: ReactNode;
  /** Controls at the top right, beside the title. */
  actions?: ReactNode;
  /** Filter tabs with a live count each; the first one starts selected. */
  tabs?: TableTab<T>[];
  /** Show the search field. Matches any text in the row. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** Rows per page. `0` shows every row and hides the pager. */
  pageSize?: number;
  /** Show a checkbox on every row. */
  selectable?: boolean;
  /** Content of the bar that appears once rows are selected. */
  selectionActions?: (selected: T[], clear: () => void) => ReactNode;
  onSelectionChange?: (selected: T[]) => void;
  /** Shown when no row matches. */
  empty?: ReactNode;
  /** Accessible name when there is no `title`. */
  label?: string;
  className?: string;
}

type SortState = { key: string; dir: "asc" | "desc" } | null;

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

/** The header cells join into one rounded well band above the rows. */
const TH =
  "bg-[#F7F7F6] py-2.5 text-xs font-medium text-muted-foreground first:rounded-l-[1.25rem] last:rounded-r-[1.25rem] dark:bg-background/50";

const ALIGN: Record<TableAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

const JUSTIFY: Record<TableAlign, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

const fieldOf = (row: unknown, key: string) => (row as Record<string, unknown>)[key];

/** Every string and number in a row, however deeply nested, for search. */
function textOf(value: unknown): string {
  if (value == null) return "";
  if (typeof value === "string" || typeof value === "number") return String(value);
  if (Array.isArray(value)) return value.map(textOf).join(" ");
  if (typeof value === "object") return Object.values(value).map(textOf).join(" ");
  return "";
}

function sortValue<T>(column: TableColumn<T>, row: T): string | number {
  if (typeof column.sort === "function") return column.sort(row);
  const value = fieldOf(row, column.key);
  return typeof value === "number" ? value : textOf(value);
}

/* -------------------------------------------------------------------------- */
/*  Pill track: tabs and page numbers share one sliding indicator             */
/* -------------------------------------------------------------------------- */

interface PillItem {
  value: string;
  label: ReactNode;
  count?: number;
  ariaLabel?: string;
}

function PillTrack({
  items,
  value,
  onChange,
  label,
  kind,
}: {
  items: PillItem[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  kind: "tabs" | "pages";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { containerProps, pillRef: hoverPillRef, hide } = useHoverPill<HTMLDivElement>();
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const signature = items.map((item) => item.value).join("|");

  useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((prev) =>
        prev && prev.left === next.left && prev.width === next.width ? prev : next,
      );
    };
    measure();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [value, signature]);

  // The options under a resting pointer change when the list does.
  useEffect(() => hide(), [signature, hide]);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    if (kind !== "tabs") return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : items.length - 1;
    const next = items[(index + step) % items.length];
    onChange(next.value);
    optionRefs.current[next.value]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role={kind === "tabs" ? "tablist" : "group"}
      aria-label={label}
      className={cn(
        "relative flex max-w-full shrink-0 rounded-full p-1 text-sm font-medium [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
      )}
    >
      <span
        ref={hoverPillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full transition-[left,width] duration-700 motion-reduce:transition-none",
            SOFT,
            PILL,
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {items.map((item, index) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            ref={(el) => {
              optionRefs.current[item.value] = el;
            }}
            type="button"
            data-pill
            role={kind === "tabs" ? "tab" : undefined}
            aria-selected={kind === "tabs" ? active : undefined}
            aria-current={kind === "pages" && active ? "page" : undefined}
            aria-label={item.ariaLabel}
            tabIndex={kind === "tabs" && !active ? -1 : 0}
            onClick={() => onChange(item.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "relative z-10 flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 tabular-nums transition-colors duration-500",
              SOFT,
              FOCUS,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  "text-xs transition-colors duration-500",
                  SOFT,
                  active ? "text-foreground/70" : "text-muted-foreground/70",
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Small parts                                                               */
/* -------------------------------------------------------------------------- */

function Checkbox({
  state,
  onChange,
  label,
}: {
  state: boolean | "mixed";
  onChange: () => void;
  label: string;
}) {
  const on = state !== false;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={state}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "grid size-5 place-items-center rounded-md transition-[background-color,color,transform] duration-500 active:scale-[0.94]",
        SOFT,
        FOCUS,
        on
          ? "bg-primary text-primary-foreground"
          : "bg-foreground/10 hover:bg-foreground/15",
      )}
    >
      {state === true && <CheckIcon className="size-3.5" animated={false} animateOnMount />}
      {state === "mixed" && <MinusIcon className="size-3.5" animated={false} animateOnMount />}
    </button>
  );
}

export interface TableActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon shown before the label, or alone when there are no children. */
  icon?: ReactNode;
  /** Colours the action as destructive. */
  danger?: boolean;
  /** The one main action: filled with the primary colour. */
  primary?: boolean;
}

/** A round well-coloured button for row and selection actions. */
export function TableAction({ icon, danger, primary, className, children, type = "button", ...rest }: TableActionProps) {
  return (
    <button
      type={type}
      {...rest}
      className={cn(
        "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-[background-color,color,transform] duration-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
        SOFT,
        FOCUS,
        primary ? "bg-primary text-primary-foreground hover:bg-primary/90" : cn(WELL, WELL_HOVER),
        children ? "px-3.5" : "w-8",
        !primary && (danger ? "text-destructive" : "text-foreground"),
        className,
      )}
    >
      {icon}
      {children}
    </button>
  );
}

const hueOf = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) % 360;
  return hash;
};

export interface TablePersonProps {
  name: string;
  /** Second line, usually an email. */
  detail?: string;
  /** A photo. Without one the initials show on a colour that stays the same for the name. */
  image?: string;
}

/** The avatar, name and detail cell. */
export function TablePerson({ name, detail, image }: TablePersonProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return (
    <div className="flex min-w-0 items-center gap-3">
      {image ? (
        <img src={image} alt="" className="size-9 shrink-0 rounded-full object-cover" />
      ) : (
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
          style={{ background: `oklch(0.62 0.15 ${hueOf(name)})` }}
        >
          {initials}
        </span>
      )}
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{name}</p>
        {detail && <p className="truncate text-xs text-muted-foreground">{detail}</p>}
      </div>
    </div>
  );
}

export type TableBadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

const BADGE: Record<TableBadgeTone, { chip: string; dot: string }> = {
  neutral: { chip: "bg-foreground/[0.06] text-foreground", dot: "bg-muted-foreground/60" },
  success: { chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400", dot: "bg-emerald-500" },
  warning: { chip: "bg-amber-500/12 text-amber-700 dark:text-amber-400", dot: "bg-amber-500" },
  danger: { chip: "bg-rose-500/10 text-rose-700 dark:text-rose-400", dot: "bg-rose-500" },
  info: { chip: "bg-sky-500/10 text-sky-700 dark:text-sky-400", dot: "bg-sky-500" },
};

/** A status chip: a tinted pill with a small tone dot. */
export function TableBadge({
  tone = "neutral",
  children,
}: {
  tone?: TableBadgeTone;
  children: ReactNode;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", BADGE[tone].chip)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", BADGE[tone].dot)} />
      {children}
    </span>
  );
}

function BatchBar({ count, children, onClear }: { count: number; children: ReactNode; onClear: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) blurIn([ref.current], 0, 0);
  }, []);
  return (
    <div
      ref={ref}
      role="region"
      aria-label="Selected rows"
      className={cn("mx-3 mb-3 flex flex-wrap items-center gap-3 rounded-[1.25rem] px-4 py-2.5", WELL)}
    >
      <p className="text-sm font-medium tabular-nums text-foreground" aria-live="polite">
        {count} selected
      </p>
      <div className="ml-auto flex flex-wrap items-center gap-2">
        {children}
        <TableAction aria-label="Clear selection" icon={<XIcon className="size-4" />} onClick={onClear} />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Table                                                                     */
/* -------------------------------------------------------------------------- */

export function Table<T>({
  rows,
  columns,
  getRowId,
  title,
  description,
  actions,
  tabs,
  searchable = false,
  searchPlaceholder = "Search",
  pageSize = 8,
  selectable = false,
  selectionActions,
  onSelectionChange,
  empty,
  label,
  className,
}: TableProps<T>) {
  const rootRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLTableSectionElement>(null);
  const titleId = useId();
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  useBlurReveal(rootRef);

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState(tabs?.[0]?.value ?? "");
  const [sort, setSort] = useState<SortState>(null);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());

  const idOf = useCallback(
    (row: T, index: number) => {
      if (getRowId) return getRowId(row, index);
      const id = fieldOf(row, "id");
      return typeof id === "string" || typeof id === "number" ? String(id) : String(index);
    },
    [getRowId],
  );

  const indexed = useMemo(() => rows.map((row, index) => ({ row, id: idOf(row, index) })), [rows, idOf]);

  const searched = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return needle ? indexed.filter((entry) => textOf(entry.row).toLowerCase().includes(needle)) : indexed;
  }, [indexed, query]);

  const activeTab = tabs?.find((item) => item.value === tab);
  const filtered = useMemo(
    () => (activeTab?.match ? searched.filter((entry) => activeTab.match?.(entry.row)) : searched),
    [searched, activeTab],
  );

  const sorted = useMemo(() => {
    const column = sort ? columns.find((item) => item.key === sort.key) : undefined;
    if (!sort || !column) return filtered;
    const sign = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const left = sortValue(column, a.row);
      const right = sortValue(column, b.row);
      if (typeof left === "number" && typeof right === "number") return (left - right) * sign;
      return String(left).localeCompare(String(right), undefined, { numeric: true }) * sign;
    });
  }, [filtered, sort, columns]);

  const pageCount = pageSize > 0 ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const current = Math.min(page, pageCount);
  const visible = pageSize > 0 ? sorted.slice((current - 1) * pageSize, current * pageSize) : sorted;
  const from = sorted.length === 0 ? 0 : (current - 1) * Math.max(pageSize, 0) + 1;
  const to = pageSize > 0 ? Math.min(current * pageSize, sorted.length) : sorted.length;

  // Rows blur in again whenever the visible set changes, not on every keystroke.
  const swapKey = `${current}|${tab}|${sort?.key}${sort?.dir}|${visible.map((entry) => entry.id).join(",")}`;
  const lastKey = useRef(swapKey);
  useEffect(() => {
    if (lastKey.current === swapKey) return;
    lastKey.current = swapKey;
    hide();
    bodyRef.current?.querySelectorAll<HTMLElement>("tr[data-row]").forEach((tr, i) => {
      blurIn(Array.from(tr.children) as HTMLElement[], 30, Math.min(i, 9) * 40);
    });
  }, [swapKey, hide]);

  const tabCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const item of tabs ?? []) {
      counts[item.value] = item.match ? searched.filter((entry) => item.match?.(entry.row)).length : searched.length;
    }
    return counts;
  }, [tabs, searched]);

  const commit = (next: Set<string>) => {
    setSelected(next);
    onSelectionChange?.(indexed.filter((entry) => next.has(entry.id)).map((entry) => entry.row));
  };
  const toggleRow = (id: string) => {
    const next = new Set(selected);
    if (!next.delete(id)) next.add(id);
    commit(next);
  };
  const pageIds = visible.map((entry) => entry.id);
  const selectedOnPage = pageIds.filter((id) => selected.has(id)).length;
  const headState: boolean | "mixed" =
    pageIds.length > 0 && selectedOnPage === pageIds.length ? true : selectedOnPage > 0 ? "mixed" : false;
  const togglePage = () => {
    const next = new Set(selected);
    for (const id of pageIds) {
      if (headState === true) next.delete(id);
      else next.add(id);
    }
    commit(next);
  };
  const clearSelection = () => commit(new Set());
  const selectedRows = indexed.filter((entry) => selected.has(entry.id)).map((entry) => entry.row);

  const cycleSort = (key: string) => {
    setPage(1);
    setSort((prev) => {
      if (!prev || prev.key !== key) return { key, dir: "asc" };
      return prev.dir === "asc" ? { key, dir: "desc" } : null;
    });
  };

  const pageItems: PillItem[] = useMemo(() => {
    const span = Math.min(5, pageCount);
    const start = Math.min(Math.max(1, current - Math.floor(span / 2)), pageCount - span + 1);
    return Array.from({ length: span }, (_, i) => {
      const n = start + i;
      return { value: String(n), label: String(n), ariaLabel: `Page ${n}` };
    });
  }, [current, pageCount]);

  const colSpan = columns.length + (selectable ? 1 : 0);
  const hasToolbar = (tabs && tabs.length > 0) || searchable;

  return (
    <section
      ref={rootRef}
      data-reveal-root
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : label}
      className={cn("w-full text-foreground selection:bg-primary/20", TRAY, className)}
    >
      {(title || description || actions) && (
        <header data-reveal className="flex flex-wrap items-start justify-between gap-4 px-6 pt-6">
          <div className="min-w-0">
            {title && (
              <h2 id={titleId} className="text-lg font-semibold tracking-tight">
                {title}
              </h2>
            )}
            {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
          </div>
          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </header>
      )}

      {hasToolbar && (
        <div data-reveal className="flex flex-wrap items-center justify-between gap-3 px-6 pt-5">
          {tabs && tabs.length > 0 && (
            <PillTrack
              kind="tabs"
              label="Filter rows"
              value={tab}
              onChange={(value) => {
                setTab(value);
                setPage(1);
              }}
              items={tabs.map((item) => ({ value: item.value, label: item.label, count: tabCounts[item.value] }))}
            />
          )}
          {searchable && (
            <label
              className={cn(
                "ml-auto flex h-10 w-full min-w-0 items-center gap-2 rounded-full px-4 text-sm transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring sm:w-64",
                SOFT,
                WELL,
              )}
            >
              <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
              <input
                type="search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setPage(1);
                }}
                placeholder={searchPlaceholder}
                aria-label={searchPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    setPage(1);
                  }}
                  className={cn("grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground", FOCUS)}
                >
                  <XIcon className="size-3.5" />
                </button>
              )}
            </label>
          )}
        </div>
      )}

      <div
        {...containerProps}
        className="relative mt-4 px-3 [overflow-x:auto] [scrollbar-width:thin]"
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.04] opacity-0"
        />
        <table className="relative z-10 w-full min-w-[40rem] border-separate border-spacing-0 text-sm">
          <thead data-reveal>
            <tr>
              {selectable && (
                <th scope="col" className={cn(TH, "w-12 pl-4 pr-1 text-left")}>
                  <Checkbox state={headState} onChange={togglePage} label="Select all rows on this page" />
                </th>
              )}
              {columns.map((column) => {
                const align = column.align ?? "left";
                const sortable = Boolean(column.sort);
                const dir = sort?.key === column.key ? sort.dir : null;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    aria-sort={dir ? (dir === "asc" ? "ascending" : "descending") : sortable ? "none" : undefined}
                    className={cn(TH, "px-4", ALIGN[align], column.className)}
                  >
                    {sortable ? (
                      <button
                        type="button"
                        onClick={() => cycleSort(column.key)}
                        className={cn(
                          "group -mx-2.5 flex w-[calc(100%+1.25rem)] items-center gap-1.5 rounded-full px-2.5 py-0.5 transition-colors duration-500 hover:text-foreground",
                          JUSTIFY[align],
                          SOFT,
                          FOCUS,
                          dir && "text-foreground",
                        )}
                      >
                        {column.header}
                        {dir ? (
                          <ArrowUpIcon
                            animated={false}
                            className={cn("size-3.5 transition-transform duration-500", SOFT, dir === "desc" && "rotate-180")}
                          />
                        ) : (
                          <ChevronsUpDownIcon className="size-3.5 opacity-40 transition-opacity duration-500 group-hover:opacity-100" />
                        )}
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody ref={bodyRef} data-reveal>
            <tr aria-hidden className="h-2">
              <td colSpan={colSpan} className="p-0" />
            </tr>
            {visible.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="px-4 py-14 text-center text-sm text-muted-foreground">
                  {empty ?? "No results match."}
                </td>
              </tr>
            ) : (
              visible.map(({ row, id }) => {
                const checked = selected.has(id);
                const cell = cn(
                  "px-4 py-3 align-middle transition-colors duration-500 first:rounded-l-[1.25rem] last:rounded-r-[1.25rem]",
                  SOFT,
                  checked && WELL,
                );
                return (
                  <tr key={id} data-row data-pill aria-selected={selectable ? checked : undefined}>
                    {selectable && (
                      <td className={cn(cell, "w-12 pl-4 pr-1")}>
                        <Checkbox state={checked} onChange={() => toggleRow(id)} label="Select row" />
                      </td>
                    )}
                    {columns.map((column) => (
                      <td key={column.key} className={cn(cell, ALIGN[column.align ?? "left"], "tabular-nums", column.className)}>
                        {column.cell ? column.cell(row) : textOf(fieldOf(row, column.key))}
                      </td>
                    ))}
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {selectable && selected.size > 0 && (
        <div className="mt-3">
          <BatchBar count={selected.size} onClear={clearSelection}>
            {selectionActions?.(selectedRows, clearSelection)}
          </BatchBar>
        </div>
      )}

      {pageSize > 0 && (
        <footer className="flex flex-wrap items-center justify-between gap-3 px-6 pb-5 pt-3">
          <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
            {sorted.length === 0 ? "No rows" : `${from}–${to} of ${sorted.length}`}
          </p>
          {pageCount > 1 && (
            <nav aria-label="Pagination" className="flex items-center gap-2">
              <TableAction
                aria-label="Previous page"
                disabled={current === 1}
                icon={<ChevronLeftIcon className="size-4" />}
                onClick={() => setPage(current - 1)}
              />
              <PillTrack kind="pages" label="Pages" value={String(current)} onChange={(value) => setPage(Number(value))} items={pageItems} />
              <TableAction
                aria-label="Next page"
                disabled={current === pageCount}
                icon={<ChevronRightIcon className="size-4" />}
                onClick={() => setPage(current + 1)}
              />
            </nav>
          )}
        </footer>
      )}
      {pageSize <= 0 && <div className="h-3" />}
    </section>
  );
}
