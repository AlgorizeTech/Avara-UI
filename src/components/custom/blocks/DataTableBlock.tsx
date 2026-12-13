"use client";

import {
  type ColumnDef,
  type ColumnFiltersState,
  type ExpandedState,
  type RowData,
  type RowSelectionState,
  type SortingState,
  type ColumnVisibilityState,
  columnFacetingFeature,
  columnFilteringFeature,
  columnVisibilityFeature,
  createColumnHelper,
  createExpandedRowModel,
  createFacetedRowModel,
  createFacetedUniqueValues,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowExpandingFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { type ReactNode, useEffect, useId, useMemo, useRef, useState } from "react";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  DownloadIcon,
  SlidersHorizontalIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import {
  ALIGN,
  SOFT,
  TD,
  TH,
  TRAY,
  WELL,
  type CsvValue,
  type PillItem,
  TableAction,
  type TableAlign,
  TableCheckbox,
  TableMenu,
  type TableMenuItem,
  TablePillTrack,
  TableSearch,
  TableSelectionBar,
  TableSortButton,
  type TableExportScope,
  downloadCsv,
  tableExportItems,
  useRowExit,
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
  type TableBadgeTone,
  type TableMenuItem,
  type TablePersonProps,
} from "@/components/custom/ui/table-parts";

/* -------------------------------------------------------------------------- */
/*  TanStack Table v9: the features this component compiles in                */
/* -------------------------------------------------------------------------- */

/** Keeps a row when its value is one of the picked options. An empty pick keeps every row. */
const oneOf = Object.assign(
  (row: { getValue: (columnId: string) => unknown }, columnId: string, picked: string[]) =>
    !picked || picked.length === 0 || picked.includes(String(row.getValue(columnId))),
  { autoRemove: (picked: unknown) => !Array.isArray(picked) || picked.length === 0 },
);

/** What each column may declare in `meta`. */
export interface DataTableColumnMeta {
  /** Aligns the heading and the cells. Numbers read best on the right. */
  align?: TableAlign;
  /** Name in the Columns menu, the filter menus and the CSV header. Defaults to `header` when that is text. */
  label?: string;
  /** Extra classes for the heading and every cell of the column. */
  className?: string;
}

export const dataTableFeatures = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  columnFacetingFeature,
  facetedRowModel: createFacetedRowModel(),
  facetedUniqueValues: createFacetedUniqueValues(),
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  rowSelectionFeature,
  columnVisibilityFeature,
  rowExpandingFeature,
  expandedRowModel: createExpandedRowModel(),
  // v9 compiles in only the functions you name. `text` and `basic` are what string and number columns resolve to.
  sortFns: { text: sortFn_text, basic: sortFn_basic, alphanumeric: sortFn_alphanumeric, datetime: sortFn_datetime },
  filterFns: { includesString: filterFn_includesString, oneOf },
  columnMeta: {} as DataTableColumnMeta,
});

export type DataTableFeatures = typeof dataTableFeatures;
export type DataTableColumn<T extends RowData> = ColumnDef<DataTableFeatures, T>;

/** The v9 column helper, bound to this table's features: `createDataTableColumns<Order>().accessor("id", { ... })`. */
export const createDataTableColumns = <T extends RowData>() => createColumnHelper<DataTableFeatures, T>();

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export interface DataTableFilter {
  /** The id of the column to filter. */
  column: string;
  /** Button label. Defaults to the column's label. */
  title?: string;
  /** The choices. Defaults to every distinct value in the column, with counts. */
  options?: { value: string; label?: string }[];
}

/** Everything that decides which rows a page holds. Hand it to your API in server mode. */
export interface DataTableQuery {
  pageIndex: number;
  pageSize: number;
  sorting: SortingState;
  search: string;
  filters: ColumnFiltersState;
}

export interface DataTableProps<T extends RowData> {
  data: T[];
  columns: DataTableColumn<T>[];
  /** Stable id per row. Defaults to the row's `id` field, then its index. */
  getRowId?: (row: T, index: number) => string;
  title?: ReactNode;
  description?: ReactNode;
  /** Controls at the top right, beside the title. */
  actions?: ReactNode;
  /** Show the search field. Matches any text in the row. */
  searchable?: boolean;
  searchPlaceholder?: string;
  /** One filter menu per entry, with live counts. */
  filters?: DataTableFilter[];
  /** Adds a Columns menu that shows and hides columns. */
  columnToggle?: boolean;
  /** Adds an Export menu: all rows, the rows left after filters, or the selected rows, as CSV. */
  exportable?: boolean;
  /** File name for the CSV, without the extension. */
  exportFileName?: string;
  /** Server mode: runs when "All rows" is chosen, so you can fetch every row and call `downloadCsv`. */
  onExportAll?: () => void | Promise<void>;
  /** Show a checkbox on every row. */
  selectable?: boolean;
  /** Content of the popup that floats up once rows are selected. Gets the rows, a `clear` function and the selected ids. */
  /** Floating popup content shown after the selection bar, such as a `TableNotice` with Undo. */
  overlay?: ReactNode;
  selectionActions?: (selected: T[], clear: () => void, ids: string[]) => ReactNode;
  onSelectionChange?: (ids: string[]) => void;
  /** Adds an expand chevron to every row and renders this beneath the open one. */
  renderExpanded?: (row: T) => ReactNode;
  /** Rows per page when the table keeps its own state. `0` shows every row. */
  pageSize?: number;
  pageSizeOptions?: number[];
  /**
   * Server mode. Pass the current query, `rowCount` and one page of `data`: sorting,
   * filtering and paging then happen in your API, and every change arrives in `onQueryChange`.
   */
  query?: DataTableQuery;
  onQueryChange?: (query: DataTableQuery) => void;
  /** Total rows on the server. Needed for the page count in server mode. */
  rowCount?: number;
  /** Dims the rows, or shows placeholders on the first load, while a request runs. */
  loading?: boolean;
  /** Shown when no row matches. */
  empty?: ReactNode;
  /** Accessible name when there is no `title`. */
  label?: string;
  className?: string;
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                   */
/* -------------------------------------------------------------------------- */

const labelOf = (id: string, header: unknown, meta?: DataTableColumnMeta) =>
  meta?.label ?? (typeof header === "string" ? header : id.replace(/[_-]/g, " "));

const defaultRowId = (row: unknown, index: number) => {
  const id = (row as { id?: unknown } | null)?.id;
  return typeof id === "string" || typeof id === "number" ? String(id) : String(index);
};

function ExpandedRow({ colSpan, children }: { colSpan: number; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) blurIn([ref.current], 0, 0, 1.7);
  }, []);
  return (
    <tr>
      <td colSpan={colSpan} className="px-0 pb-2 pt-0">
        <div ref={ref} className={cn("mx-2 rounded-[1.25rem] p-4 text-sm", WELL)}>
          {children}
        </div>
      </td>
    </tr>
  );
}

function SkeletonRow({ cells }: { cells: number }) {
  return (
    <tr aria-hidden>
      {Array.from({ length: cells }, (_, i) => (
        <td key={i} className={TD}>
          <span
            className="block h-4 animate-pulse rounded-full bg-foreground/[0.06] motion-reduce:animate-none"
            style={{ width: `${55 + ((i * 17) % 35)}%` }}
          />
        </td>
      ))}
    </tr>
  );
}

/* -------------------------------------------------------------------------- */
/*  DataTable                                                                 */
/* -------------------------------------------------------------------------- */

export function DataTable<T extends RowData>({
  data,
  columns,
  getRowId,
  title,
  description,
  actions,
  searchable = false,
  searchPlaceholder = "Search",
  filters,
  columnToggle = false,
  exportable = false,
  exportFileName = "data",
  onExportAll,
  selectable = false,
  selectionActions,
  overlay,
  onSelectionChange,
  renderExpanded,
  pageSize = 8,
  pageSizeOptions,
  query,
  onQueryChange,
  rowCount,
  loading = false,
  empty,
  label,
  className,
}: DataTableProps<T>) {
  const rootRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLTableSectionElement>(null);
  const titleId = useId();
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  useBlurReveal(rootRef);

  const server = query !== undefined;

  // Sorting, search, filters and the page live in one query: yours in server mode, ours otherwise.
  const [inner, setInner] = useState<DataTableQuery>({
    pageIndex: 0,
    pageSize: pageSize > 0 ? pageSize : Number.MAX_SAFE_INTEGER,
    sorting: [],
    search: "",
    filters: [],
  });
  const q = query ?? inner;
  const patch = (change: (prev: DataTableQuery) => DataTableQuery) => {
    const next = change(q);
    if (!server) setInner(next);
    onQueryChange?.(next);
  };

  const [rowSelection, setRowSelection] = useState<RowSelectionState>({});
  const [columnVisibility, setColumnVisibility] = useState<ColumnVisibilityState>({});
  const [expanded, setExpanded] = useState<ExpandedState>({});

  const table = useTable({
    features: dataTableFeatures,
    data,
    columns,
    getRowId: getRowId ?? defaultRowId,
    state: {
      pagination: { pageIndex: q.pageIndex, pageSize: q.pageSize },
      sorting: q.sorting,
      globalFilter: q.search,
      columnFilters: q.filters,
      rowSelection,
      columnVisibility,
      expanded,
    },
    onPaginationChange: (updater) =>
      patch((prev) => {
        const next = typeof updater === "function" ? updater({ pageIndex: prev.pageIndex, pageSize: prev.pageSize }) : updater;
        return { ...prev, ...next };
      }),
    onSortingChange: (updater) =>
      patch((prev) => ({
        ...prev,
        pageIndex: 0,
        sorting: typeof updater === "function" ? updater(prev.sorting) : updater,
      })),
    onGlobalFilterChange: (updater) =>
      patch((prev) => ({
        ...prev,
        pageIndex: 0,
        search: String(typeof updater === "function" ? updater(prev.search) : updater ?? ""),
      })),
    onColumnFiltersChange: (updater) =>
      patch((prev) => ({
        ...prev,
        pageIndex: 0,
        filters: typeof updater === "function" ? updater(prev.filters) : updater,
      })),
    onRowSelectionChange: setRowSelection,
    onColumnVisibilityChange: setColumnVisibility,
    onExpandedChange: setExpanded,
    globalFilterFn: "includesString",
    enableRowSelection: selectable,
    getRowCanExpand: () => Boolean(renderExpanded),
    manualPagination: server,
    manualSorting: server,
    manualFiltering: server,
    rowCount: server ? rowCount : undefined,
  });

  const rows = table.getRowModel().rows;
  const visibleColumns = table.getVisibleLeafColumns();
  const allColumns = table.getAllLeafColumns();
  const colSpan = visibleColumns.length + (selectable ? 1 : 0) + (renderExpanded ? 1 : 0);

  const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id]);
  const selectedRows = table.getSelectedRowModel().rows.map((row) => row.original);

  const total = server ? (rowCount ?? data.length) : table.getCoreRowModel().rows.length;
  const matching = server ? (rowCount ?? data.length) : table.getPrePaginatedRowModel().rows.length;
  const pageCount = Math.max(1, table.getPageCount());
  const current = Math.min(q.pageIndex + 1, pageCount);
  const size = q.pageSize;
  const from = matching === 0 ? 0 : (current - 1) * Math.min(size, matching) + 1;
  const to = Math.min(current * size, matching);
  const narrowed = q.search !== "" || q.filters.length > 0;

  // Rows blur in again whenever the visible set changes, not on every keystroke.
  const exit = useRowExit(rows, (row) => row.id, `${current}|${JSON.stringify(q.sorting)}|${q.search}|${JSON.stringify(q.filters)}`, bodyRef);
  const swapKey = `${current}|${JSON.stringify(q.sorting)}|${exit.settledKey}`;
  const lastKey = useRef(swapKey);
  useEffect(() => {
    if (lastKey.current === swapKey) return;
    lastKey.current = swapKey;
    hide();
    bodyRef.current?.querySelectorAll<HTMLElement>("tr[data-row]").forEach((tr, i) => {
      blurIn(Array.from(tr.children) as HTMLElement[], 30, Math.min(i, 9) * 40);
    });
  }, [swapKey, hide]);

  const selectionKey = selectedIds.join(",");
  const lastSelection = useRef(selectionKey);
  useEffect(() => {
    if (lastSelection.current === selectionKey) return;
    lastSelection.current = selectionKey;
    onSelectionChange?.(selectedIds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectionKey]);

  const clearSelection = () => table.resetRowSelection(true);

  const exportCsv = (scope: TableExportScope) => {
    if (scope === "all" && onExportAll) {
      void onExportAll();
      return;
    }
    const chosen =
      scope === "all"
        ? table.getCoreRowModel().rows
        : scope === "filtered"
          ? table.getPrePaginatedRowModel().rows
          : table.getSelectedRowModel().rows;
    // Display columns (actions, menus) have no accessor, so they have nothing to export.
    const exported = visibleColumns.filter((column) => column.accessorFn);
    downloadCsv(
      exportFileName,
      exported.map((column) => labelOf(column.id, column.columnDef.header, column.columnDef.meta)),
      chosen.map((row) => exported.map((column) => row.getValue(column.id) as CsvValue)),
    );
  };

  const exportItems: TableMenuItem[] = server
    ? [
        ...(onExportAll
          ? [{ label: "All rows", hint: total, icon: <DownloadIcon className="size-4" />, onSelect: () => exportCsv("all") }]
          : []),
        { label: "This page", hint: rows.length, icon: <DownloadIcon className="size-4" />, onSelect: () => exportCsv("filtered") },
        {
          label: "Selected rows",
          hint: selectedRows.length,
          icon: <DownloadIcon className="size-4" />,
          disabled: selectedRows.length === 0,
          onSelect: () => exportCsv("selected"),
        },
      ]
    : tableExportItems({ total, filtered: matching, selected: selectedRows.length, onExport: exportCsv });

  const columnItems: TableMenuItem[] = allColumns
    .filter((column) => column.getCanHide())
    .map((column) => ({
      label: labelOf(column.id, column.columnDef.header, column.columnDef.meta),
      checked: column.getIsVisible(),
      // The last visible column stays, so the table never goes blank.
      disabled: column.getIsVisible() && visibleColumns.length === 1,
      onSelect: () => column.toggleVisibility(),
    }));

  const pageItems: PillItem[] = useMemo(() => {
    const span = Math.min(5, pageCount);
    const start = Math.min(Math.max(1, current - Math.floor(span / 2)), pageCount - span + 1);
    return Array.from({ length: span }, (_, i) => {
      const n = start + i;
      return { value: String(n), label: String(n), ariaLabel: `Page ${n}` };
    });
  }, [current, pageCount]);

  const hasToolbar = searchable || (filters && filters.length > 0) || columnToggle || exportable;
  const showFooter = pageSize > 0 || server;

  return (
    <section
      data-table-card
      ref={rootRef}
      data-reveal-root
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : label}
      aria-busy={loading || undefined}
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
        <div data-reveal className="flex flex-wrap items-center gap-2 px-6 pt-5">
          {searchable && (
            <TableSearch
              value={q.search}
              placeholder={searchPlaceholder}
              onChange={(value) => table.setGlobalFilter(value)}
              className="sm:w-60"
            />
          )}
          {filters?.map((filter) => {
            const column = table.getColumn(filter.column);
            if (!column) return null;
            const picked = (column.getFilterValue() as string[] | undefined) ?? [];
            const counts = column.getFacetedUniqueValues();
            const options: { value: string; label?: string }[] =
              filter.options ??
              Array.from(counts.keys())
                .map((value) => ({ value: String(value) }))
                .sort((a, b) => a.value.localeCompare(b.value));
            const items: TableMenuItem[] = options.map((option) => ({
              label: option.label ?? option.value.charAt(0).toUpperCase() + option.value.slice(1),
              // Counts come from the rows in hand, so in server mode they would only describe one page.
              hint: server ? undefined : (counts.get(option.value) ?? 0),
              checked: picked.includes(option.value),
              onSelect: () => {
                const next = picked.includes(option.value)
                  ? picked.filter((value) => value !== option.value)
                  : [...picked, option.value];
                column.setFilterValue(next.length > 0 ? next : undefined);
              },
            }));
            if (picked.length > 0) {
              items.push({
                label: "Clear filter",
                separated: true,
                icon: <XIcon className="size-4" />,
                onSelect: () => column.setFilterValue(undefined),
              });
            }
            const name = filter.title ?? labelOf(column.id, column.columnDef.header, column.columnDef.meta);
            return (
              <TableMenu
                key={filter.column}
                align="start"
                title={`Filter by ${name.toLowerCase()}`}
                aria-label={`Filter by ${name.toLowerCase()}`}
                items={items}
                className={picked.length > 0 ? "text-primary" : undefined}
              >
                {name}
                {picked.length > 0 && (
                  <span className="rounded-full bg-primary/10 px-1.5 text-xs tabular-nums">{picked.length}</span>
                )}
              </TableMenu>
            );
          })}
          {narrowed && (
            <TableAction
              icon={<XIcon className="size-4" />}
              className="bg-transparent text-muted-foreground hover:text-foreground"
              onClick={() => {
                patch((prev) => ({ ...prev, pageIndex: 0, search: "", filters: [] }));
              }}
            >
              Reset
            </TableAction>
          )}
          <div className="ml-auto flex items-center gap-2">
            {columnToggle && (
              <TableMenu title="Show columns" icon={<SlidersHorizontalIcon className="size-4" />} items={columnItems}>
                Columns
              </TableMenu>
            )}
            {exportable && (
              <TableMenu title="Export as CSV" icon={<DownloadIcon className="size-4" />} items={exportItems}>
                Export
              </TableMenu>
            )}
          </div>
        </div>
      )}

      <div {...containerProps} className="relative mt-4 px-3 [overflow-x:auto] [overflow-y:hidden] [scrollbar-width:thin]">
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.04] opacity-0"
        />
        <table className="relative z-10 w-full min-w-[40rem] border-separate border-spacing-0 text-sm">
          <thead data-reveal>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {renderExpanded && (
                  <th scope="col" className={cn(TH, "w-10 pl-4 pr-0")}>
                    <span className="sr-only">Expand</span>
                  </th>
                )}
                {selectable && (
                  <th scope="col" className={cn(TH, "w-12 pl-4 pr-1 text-left")}>
                    <TableCheckbox
                      state={
                        table.getIsAllPageRowsSelected() ? true : table.getIsSomePageRowsSelected() ? "mixed" : false
                      }
                      onChange={() => table.toggleAllPageRowsSelected()}
                      label="Select all rows on this page"
                    />
                  </th>
                )}
                {group.headers.map((header) => {
                  const meta = header.column.columnDef.meta;
                  const align = meta?.align ?? "left";
                  const dir = header.column.getIsSorted();
                  const content = header.isPlaceholder ? null : <table.FlexRender header={header} />;
                  return (
                    <th
                      key={header.id}
                      scope="col"
                      aria-sort={dir ? (dir === "asc" ? "ascending" : "descending") : header.column.getCanSort() ? "none" : undefined}
                      className={cn(TH, "px-4", ALIGN[align], meta?.className)}
                    >
                      {header.column.getCanSort() ? (
                        <TableSortButton align={align} dir={dir} onClick={() => header.column.toggleSorting()}>
                          {content}
                        </TableSortButton>
                      ) : (
                        content
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody ref={bodyRef} data-reveal className={cn("transition-opacity duration-500", SOFT, loading && rows.length > 0 && "opacity-55")}>
            <tr aria-hidden className="h-2">
              <td colSpan={colSpan} className="p-0" />
            </tr>
            {exit.rows.length === 0 ? (
              loading ? (
                Array.from({ length: Math.min(size, 6) }, (_, i) => <SkeletonRow key={i} cells={colSpan} />)
              ) : (
                <tr>
                  <td colSpan={colSpan} className="px-4 py-14 text-center text-sm text-muted-foreground">
                    {empty ?? "No results match."}
                  </td>
                </tr>
              )
            ) : (
              exit.rows.map(({ item: row, leaving }) => {
                const checked = row.getIsSelected();
                const open = row.getIsExpanded();
                const cell = cn(TD, SOFT, checked && WELL);
                return (
                  <FragmentRow key={row.id}>
                    <tr
                      data-row
                      data-id={row.id}
                      data-ghost={leaving ? "" : undefined}
                      data-pill={leaving ? undefined : ""}
                      aria-hidden={leaving || undefined}
                      className={leaving ? "pointer-events-none" : undefined}
                      aria-selected={selectable ? checked : undefined}
                    >
                      {renderExpanded && (
                        <td className={cn(cell, "w-10 pl-3 pr-0")}>
                          <TableAction
                            aria-label={open ? "Collapse row" : "Expand row"}
                            aria-expanded={open}
                            className="bg-transparent text-muted-foreground hover:text-foreground"
                            icon={
                              <ChevronRightIcon
                                animated={false}
                                className={cn("size-4 transition-transform duration-500", SOFT, open && "rotate-90")}
                              />
                            }
                            onClick={() => row.toggleExpanded()}
                          />
                        </td>
                      )}
                      {selectable && (
                        <td className={cn(cell, "w-12 pl-4 pr-1")}>
                          <TableCheckbox state={checked} onChange={() => row.toggleSelected()} label="Select row" />
                        </td>
                      )}
                      {row.getAllCells().map((c) => {
                        const meta = c.column.columnDef.meta;
                        return (
                          <td key={c.id} className={cn(cell, ALIGN[meta?.align ?? "left"], "tabular-nums", meta?.className)}>
                            <table.FlexRender cell={c} />
                          </td>
                        );
                      })}
                    </tr>
                    {open && renderExpanded && <ExpandedRow colSpan={colSpan}>{renderExpanded(row.original)}</ExpandedRow>}
                  </FragmentRow>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {showFooter && (
        <footer data-flip="pager" className="flex flex-wrap items-center justify-between gap-3 px-6 pb-5 pt-3">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-sm tabular-nums text-muted-foreground" aria-live="polite">
              {matching === 0 ? "No rows" : `${from}–${to} of ${matching}`}
            </p>
            {pageSizeOptions && pageSizeOptions.length > 1 && (
              <TableMenu
                align="start"
                title="Rows per page"
                aria-label="Rows per page"
                items={pageSizeOptions.map((option) => ({
                  label: `${option} rows`,
                  checked: option === size,
                  onSelect: () => patch((prev) => ({ ...prev, pageIndex: 0, pageSize: option })),
                }))}
              >
                {size} / page
              </TableMenu>
            )}
          </div>
          {pageCount > 1 && (
            <nav aria-label="Pagination" className="flex items-center gap-2">
              <TableAction
                aria-label="Previous page"
                disabled={!table.getCanPreviousPage()}
                icon={<ChevronLeftIcon className="size-4" />}
                onClick={() => table.previousPage()}
              />
              <TablePillTrack
                kind="pages"
                label="Pages"
                value={String(current)}
                onChange={(value) => table.setPageIndex(Number(value) - 1)}
                items={pageItems}
              />
              <TableAction
                aria-label="Next page"
                disabled={!table.getCanNextPage()}
                icon={<ChevronRightIcon className="size-4" />}
                onClick={() => table.nextPage()}
              />
            </nav>
          )}
        </footer>
      )}
      {!showFooter && <div className="h-3" />}

      {selectable && (
        <TableSelectionBar count={selectedIds.length} onClear={clearSelection}>
          {selectionActions?.(selectedRows, clearSelection, selectedIds)}
        </TableSelectionBar>
      )}
      {overlay}
    </section>
  );
}

/** Groups a row with the panel under it; a fragment that can carry a key. */
function FragmentRow({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
