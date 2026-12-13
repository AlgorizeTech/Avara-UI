"use client";

import { type ReactNode, useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  SlidersHorizontalIcon,
} from "@/components/custom/ui/animated-icons";
import {
  ALIGN,
  SOFT,
  TD,
  TH,
  TRAY,
  WELL,
  type PillItem,
  TableAction,
  type TableAlign,
  TableCheckbox,
  TableMenu,
  type TableMenuItem,
  TablePillTrack,
  TableSearch,
  useRowExit,
  TableSelectionBar,
  TableSortButton,
  downloadCsv,
  tableExportItems,
  type TableExportScope,
} from "@/components/custom/ui/table-parts";
import { blurIn, useBlurReveal, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";

export {
  TableAction,
  TableBadge,
  TableMenu,
  TableNotice,
  TablePerson,
  downloadCsv,
  type TableActionProps,
  type TableAlign,
  type TableBadgeTone,
  type TableMenuItem,
  type TablePersonProps,
} from "@/components/custom/ui/table-parts";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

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
  /** Name in the Columns menu and the CSV header. Defaults to `header` when that is text, else `key`. */
  label?: string;
  /** The value written to the CSV. Defaults to the `key` field. A column with neither is left out of the export. */
  exportValue?: (row: T) => string | number;
  /** `false` keeps the column out of the Columns menu, so it can never be hidden. */
  hideable?: boolean;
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
  /** Floating popup content shown after the selection bar, such as a `TableNotice` with Undo. */
  overlay?: ReactNode;
  selectionActions?: (selected: T[], clear: () => void) => ReactNode;
  onSelectionChange?: (selected: T[]) => void;
  /** Adds an Export menu: every row, the rows left after search and tabs, or the selected rows, as CSV. */
  exportable?: boolean;
  /** File name for the CSV, without the extension. */
  exportFileName?: string;
  /** Adds a Columns menu that shows and hides columns. */
  columnToggle?: boolean;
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
/*  Small parts                                                               */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/*  Table                                                                     */
/* -------------------------------------------------------------------------- */

export function Table<T>({
  rows,
  columns: allColumns,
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
  overlay,
  onSelectionChange,
  exportable = false,
  exportFileName = "table",
  columnToggle = false,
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
  const [hidden, setHidden] = useState<ReadonlySet<string>>(new Set());
  const columns = useMemo(() => allColumns.filter((column) => !hidden.has(column.key)), [allColumns, hidden]);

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
    const column = sort ? allColumns.find((item) => item.key === sort.key) : undefined;
    if (!sort || !column) return filtered;
    const sign = sort.dir === "asc" ? 1 : -1;
    return [...filtered].sort((a, b) => {
      const left = sortValue(column, a.row);
      const right = sortValue(column, b.row);
      if (typeof left === "number" && typeof right === "number") return (left - right) * sign;
      return String(left).localeCompare(String(right), undefined, { numeric: true }) * sign;
    });
  }, [filtered, sort, allColumns]);

  const pageCount = pageSize > 0 ? Math.max(1, Math.ceil(sorted.length / pageSize)) : 1;
  const current = Math.min(page, pageCount);
  const visible = pageSize > 0 ? sorted.slice((current - 1) * pageSize, current * pageSize) : sorted;
  const from = sorted.length === 0 ? 0 : (current - 1) * Math.max(pageSize, 0) + 1;
  const to = pageSize > 0 ? Math.min(current * pageSize, sorted.length) : sorted.length;

  // Rows blur in again whenever the visible set changes, not on every keystroke.
  const exit = useRowExit(visible, (entry) => entry.id, `${current}|${tab}|${query}|${sort?.key}${sort?.dir}`, bodyRef);
  const swapKey = `${current}|${tab}|${sort?.key}${sort?.dir}|${exit.settledKey}`;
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
  const hasToolbar = (tabs && tabs.length > 0) || searchable || exportable || columnToggle;

  const labelOf = (column: TableColumn<T>) =>
    column.label ?? (typeof column.header === "string" ? column.header : column.key);

  // CSV: the visible columns that carry data (an actions column has none), for the chosen rows.
  const exportRows = (scope: TableExportScope) => {
    const chosen =
      scope === "all" ? indexed.map((entry) => entry.row) : scope === "filtered" ? sorted.map((entry) => entry.row) : selectedRows;
    const exported = columns.filter(
      (column) => column.exportValue || indexed.some((entry) => fieldOf(entry.row, column.key) !== undefined),
    );
    downloadCsv(
      exportFileName,
      exported.map(labelOf),
      chosen.map((row) =>
        exported.map((column) => (column.exportValue ? column.exportValue(row) : textOf(fieldOf(row, column.key)))),
      ),
    );
  };

  const columnItems: TableMenuItem[] = allColumns.filter((column) => column.hideable !== false).map((column) => ({
    label: labelOf(column),
    checked: !hidden.has(column.key),
    // The last visible column stays, so the table never goes blank.
    disabled: !hidden.has(column.key) && columns.length === 1,
    onSelect: () =>
      setHidden((prev) => {
        const next = new Set(prev);
        if (!next.delete(column.key)) next.add(column.key);
        return next;
      }),
  }));

  return (
    <section
      data-table-card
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
            <TablePillTrack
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
          {(searchable || exportable || columnToggle) && (
            <div className="ml-auto flex w-full min-w-0 flex-wrap items-center justify-end gap-2 sm:w-auto">
              {searchable && (
                <TableSearch
                  value={query}
                  placeholder={searchPlaceholder}
                  onChange={(value) => {
                    setQuery(value);
                    setPage(1);
                  }}
                />
              )}
              {columnToggle && (
                <TableMenu
                  title="Show columns"
                  icon={<SlidersHorizontalIcon className="size-4" />}
                  items={columnItems}
                >
                  Columns
                </TableMenu>
              )}
              {exportable && (
                <TableMenu
                  title="Export as CSV"
                  icon={<DownloadIcon className="size-4" />}
                  items={tableExportItems({
                    total: indexed.length,
                    filtered: sorted.length,
                    selected: selected.size,
                    onExport: exportRows,
                  })}
                >
                  Export
                </TableMenu>
              )}
            </div>
          )}
        </div>
      )}

      <div
        {...containerProps}
        className="relative mt-4 px-3 [overflow-x:auto] [overflow-y:hidden] [scrollbar-width:thin]"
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
                  <TableCheckbox state={headState} onChange={togglePage} label="Select all rows on this page" />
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
                      <TableSortButton align={align} dir={dir} onClick={() => cycleSort(column.key)}>
                        {column.header}
                      </TableSortButton>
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
            {exit.rows.length === 0 ? (
              <tr>
                <td colSpan={colSpan} className="px-4 py-14 text-center text-sm text-muted-foreground">
                  {empty ?? "No results match."}
                </td>
              </tr>
            ) : (
              exit.rows.map(({ item: { row }, id, leaving }) => {
                const checked = selected.has(id);
                const cell = cn(TD, SOFT, checked && WELL);
                return (
                  <tr
                    key={id}
                    data-row
                    data-id={id}
                    data-ghost={leaving ? "" : undefined}
                    data-pill={leaving ? undefined : ""}
                    aria-hidden={leaving || undefined}
                    className={leaving ? "pointer-events-none" : undefined}
                    aria-selected={selectable ? checked : undefined}
                  >
                    {selectable && (
                      <td className={cn(cell, "w-12 pl-4 pr-1")}>
                        <TableCheckbox state={checked} onChange={() => toggleRow(id)} label="Select row" />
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

      {pageSize > 0 && (
        <footer data-flip="pager" className="flex flex-wrap items-center justify-between gap-3 px-6 pb-5 pt-3">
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
              <TablePillTrack kind="pages" label="Pages" value={String(current)} onChange={(value) => setPage(Number(value))} items={pageItems} />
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

      {selectable && (
        <TableSelectionBar count={selected.size} onClear={clearSelection}>
          {selectionActions?.(selectedRows, clearSelection)}
        </TableSelectionBar>
      )}
      {overlay}
    </section>
  );
}
