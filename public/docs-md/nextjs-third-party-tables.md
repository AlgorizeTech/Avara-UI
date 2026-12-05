---
title: "Data Tables"
description: "Two very different answers to the same problem. TanStack Table is headless — it computes sorting, filtering, pagination and selection, and renders nothing at…"
url: https://avaraui.com/docs/nextjs/third-party/tables
---

# Data Tables

Two very different answers to the same problem. TanStack Table is headless — it
computes sorting, filtering, pagination and selection, and renders nothing at
all, so the markup is yours. AG Grid is the opposite: it owns the viewport,
virtualises rows, and is themed rather than composed. For a table that brings
its own search, tabs, sorting and paging, use [Table](https://avaraui.com/docs/nextjs/table).

## TanStack Table

TanStack supplies the row model and the state; you render them. The example uses a
plain `<table>` on theme tokens, with Avara UI `Badge` and `Button` in the cells and pager.

### Sortable, searchable, paged

Sort by clicking a header, search across every column, five rows to a page. `Badge` renders the status cell and `Button` drives the pager — TanStack renders none of it.

- Register features in `tableFeatures` — v9 compiles in nothing you do not name. `table.state.sorting` does not exist until `rowSortingFeature` is in that object.
- `sortFns` must name the comparators your columns resolve to. A string column picks `text`, a numeric one picks `basic`; leave either out and that column logs a warning and silently refuses to sort.
- `state` and `onGlobalFilterChange` go together. A change handler without the matching controlled value takes ownership of the slice and then never writes it back.
- `FlexRender` is a component on the table instance in v9 — `<table.FlexRender header={header} />`, not the standalone `flexRender(...)` call from v8.

```tsx
"use client";

// Mirrors the Usage snippet on the Third Party Integration pages verbatim.
// Edit the docs snippet and this file together — they are the same code.

import { useState } from "react";
import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  useTable,
} from "@tanstack/react-table";
import { Badge } from "@/components/custom/ui/badge";
import Button from "@/components/custom/blocks/Button";

type Invoice = {
  id: string;
  customer: string;
  status: "paid" | "pending" | "overdue";
  amount: number;
  issued: string;
};

const invoices: Invoice[] = [
  { id: "INV-1042", customer: "Northwind Traders", status: "paid", amount: 4820, issued: "2026-01-12" },
  { id: "INV-1043", customer: "Contoso Ltd", status: "pending", amount: 1290, issued: "2026-01-18" },
  { id: "INV-1044", customer: "Fabrikam Inc", status: "overdue", amount: 7350, issued: "2026-01-21" },
  { id: "INV-1045", customer: "Adventure Works", status: "paid", amount: 2140, issued: "2026-02-02" },
  { id: "INV-1046", customer: "Tailspin Toys", status: "pending", amount: 960, issued: "2026-02-09" },
  { id: "INV-1047", customer: "Wide World Importers", status: "paid", amount: 5610, issued: "2026-02-14" },
  { id: "INV-1048", customer: "Proseware Inc", status: "overdue", amount: 3080, issued: "2026-02-23" },
  { id: "INV-1049", customer: "Lucerne Publishing", status: "paid", amount: 1875, issued: "2026-03-01" },
  { id: "INV-1050", customer: "Litware Inc", status: "pending", amount: 4390, issued: "2026-03-07" },
];

/**
 * v9 registers features explicitly. Nothing you do not list here is compiled
 * in — and, just as importantly, `table.getState().sorting` does not exist
 * until `rowSortingFeature` is in this object.
 */
const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  columnFilteringFeature,
  globalFilteringFeature,
  filteredRowModel: createFilteredRowModel(),
  filterFns: { includesString: filterFn_includesString },
  rowPaginationFeature,
  paginatedRowModel: createPaginatedRowModel(),
  /**
   * v9 only compiles in the sort/filter functions you name. `text` is what
   * a string column resolves to automatically and `basic` what a numeric one
   * does — leave either out and that column logs "sortFn not registered" and
   * silently refuses to sort.
   */
  sortFns: { text: sortFn_text, basic: sortFn_basic },
});

const helper = createColumnHelper<typeof features, Invoice>();

const money = (value: number) =>
  value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });

const STATUS_VARIANT = {
  paid: "default",
  pending: "secondary",
  overdue: "destructive",
} as const;

const columns = helper.columns([
  helper.accessor("id", { header: "Invoice" }),
  helper.accessor("customer", { header: "Customer" }),
  helper.accessor("status", {
    header: "Status",
    enableSorting: false,
    cell: (info) => {
      const status = info.getValue();
      return <Badge variant={STATUS_VARIANT[status]}>{status}</Badge>;
    },
  }),
  helper.accessor("amount", {
    header: "Amount",
    cell: (info) => <span className="tabular-nums">{money(info.getValue())}</span>,
  }),
  helper.accessor("issued", { header: "Issued" }),
]);

/**
 * TanStack Table is headless: it hands back header groups, a row model and
 * the sort/filter/page state, and renders nothing. So the markup is yours, here
 * a plain table on theme tokens.
 */
export default function TanStackDataTable() {
  const [globalFilter, setGlobalFilter] = useState("");

  const table = useTable({
    features,
    data: invoices,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    globalFilterFn: "includesString",
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  });

  const rows = table.getRowModel().rows;

  return (
    <div className="w-full max-w-4xl rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-2 pb-3">
        <div>
          <h3 className="text-base font-semibold">Invoices</h3>
          <p className="text-sm text-muted-foreground">Sorted, filtered and paged by TanStack Table</p>
        </div>
        <input
          value={globalFilter}
          onChange={(event) => setGlobalFilter(event.target.value)}
          placeholder="Search invoices…"
          aria-label="Search invoices"
          className="h-10 w-56 rounded-full bg-[#F7F7F6] px-4 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring dark:bg-background/50"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[32rem] text-sm">
          <thead>
            {table.getHeaderGroups().map((group) => (
              <tr key={group.id}>
                {group.headers.map((header) => (
                  <th
                    key={header.id}
                    scope="col"
                    className={`px-3 py-2 text-xs font-medium text-muted-foreground ${header.column.id === "amount" ? "text-right" : "text-left"}`}
                  >
                    {header.column.getCanSort() ? (
                      <button type="button" onClick={() => header.column.toggleSorting()} className="hover:text-foreground">
                        {header.isPlaceholder ? null : <table.FlexRender header={header} />}
                        {{ asc: " ↑", desc: " ↓" }[header.column.getIsSorted() as string] ?? ""}
                      </button>
                    ) : (
                      <table.FlexRender header={header} />
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={columns.length} className="px-3 py-10 text-center text-muted-foreground">
                  No invoices match that search.
                </td>
              </tr>
            )}
            {rows.map((row) => (
              <tr key={row.id} className="hover:bg-foreground/[0.04]">
                {row.getAllCells().map((cell) => (
                  <td key={cell.id} className={`px-3 py-3 ${cell.column.id === "amount" ? "text-right" : "text-left"}`}>
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between gap-3 px-2 pt-3">
        <p className="text-sm text-muted-foreground">
          Page {table.state.pagination.pageIndex + 1} of {Math.max(table.getPageCount(), 1)}
        </p>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
            Previous
          </Button>
          <Button size="sm" variant="outline" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}
```

### Installation

The example uses `Badge` and `Button`:

### Coming from v8

The v9 API is a real break, and most examples still online are v8. Three
differences account for nearly every migration error:

| v8 | v9 |
| --- | --- |
| `{'useReactTable({ getCoreRowModel: getCoreRowModel() })'}` | `{'useTable({ features })'}`, with row models registered as feature slots |
| Features always present | `{'tableFeatures({ rowSortingFeature, ... })'}` — opt in, or the state does not exist |
| `{'table.getState().pagination'}` | `{'table.state.pagination'}` |
| `{'flexRender(cell.column.columnDef.cell, cell.getContext())'}` | `{'<table.FlexRender cell={cell} />'}` |

Keep `features`, `data` and `columns` stable across renders. A fresh array
literal as a fallback (`data={rows ?? []}`) invalidates every data-dependent row
model on every render.

## AG Grid

AG Grid renders its own viewport, so the integration point moves: instead of
building markup yourself, you theme the grid and drop our components into its
cells.

### Themed grid with a Badge cell

The same `useChartTokens` hook from the Charts page feeds AG Grid's Theming API, and the status column renders our `Badge`. Sorting, filtering, resizing and pagination are the grid's own.

- Call `ModuleRegistry.registerModules` once at module scope. v33+ is modular — without it the grid renders empty and logs a missing-module error.
- `theme` replaced the CSS-file themes. There is no `ag-theme-alpine` import any more; `themeQuartz.withParams({...})` takes the token values directly.
- `cellRenderer` takes an ordinary React component. `{ value }` is the cell value, so a `Badge` drops straight in.
- `quickFilterText` is a controlled prop — the input above the grid is ours, the matching is the grid's.

```tsx
import { useMemo, useState } from "react";
import {
  AllCommunityModule,
  ModuleRegistry,
  themeQuartz,
  type ColDef,
} from "ag-grid-community";
import { AgGridReact } from "ag-grid-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/custom/blocks/CardBlock";
import { Badge } from "@/components/custom/ui/badge";
import Button from "@/components/custom/blocks/Button";
import { useChartTokens } from "@/lib/chart-tokens";

/**
 * AG Grid v33+ is modular: register once, at module scope. `AllCommunityModule`
 * is the batteries-included option — swap it for the individual modules you
 * use when bundle size matters.
 */
ModuleRegistry.registerModules([AllCommunityModule]);

type Item = {
  sku: string;
  product: string;
  warehouse: string;
  onHand: number;
  reserved: number;
  status: "in-stock" | "low" | "backorder";
};

const inventory: Item[] = [
  { sku: "AZ-1001", product: "Aurora Desk Lamp", warehouse: "Rotterdam", onHand: 412, reserved: 38, status: "in-stock" },
  { sku: "AZ-1002", product: "Vector Mechanical Keyboard", warehouse: "Austin", onHand: 96, reserved: 74, status: "low" },
  { sku: "AZ-1003", product: "Halo Monitor Arm", warehouse: "Rotterdam", onHand: 0, reserved: 120, status: "backorder" },
  { sku: "AZ-1004", product: "Drift Office Chair", warehouse: "Osaka", onHand: 233, reserved: 12, status: "in-stock" },
  { sku: "AZ-1005", product: "Nimbus Standing Desk", warehouse: "Austin", onHand: 54, reserved: 41, status: "low" },
  { sku: "AZ-1006", product: "Pulse Webcam 4K", warehouse: "Osaka", onHand: 611, reserved: 87, status: "in-stock" },
  { sku: "AZ-1007", product: "Cobalt USB-C Hub", warehouse: "Rotterdam", onHand: 0, reserved: 64, status: "backorder" },
];

const STATUS_VARIANT = {
  "in-stock": "default",
  low: "secondary",
  backorder: "destructive",
} as const;

/**
 * The Theming API takes plain values, so a `Badge` cell renderer and a themed
 * grid can share one design language. Cell renderers are ordinary React
 * components — this is where your own components go into someone else's grid.
 */
const StatusCell = ({ value }: { value: Item["status"] }) => (
  <Badge variant={STATUS_VARIANT[value]}>{value.replace("-", " ")}</Badge>
);

export default function AgGridInventory() {
  const [quickFilter, setQuickFilter] = useState("");
  const tokens = useChartTokens();

  const columnDefs = useMemo<ColDef<Item>[]>(
    () => [
      { field: "sku", headerName: "SKU", width: 120, pinned: "left" },
      { field: "product", headerName: "Product", flex: 2, minWidth: 200 },
      { field: "warehouse", headerName: "Warehouse", flex: 1, minWidth: 130 },
      { field: "onHand", headerName: "On hand", type: "numericColumn", width: 120 },
      { field: "reserved", headerName: "Reserved", type: "numericColumn", width: 120 },
      {
        field: "status",
        headerName: "Status",
        width: 140,
        cellRenderer: StatusCell,
        filter: true,
      },
    ],
    [],
  );

  /**
   * v33+ replaced the CSS-file themes (`ag-theme-alpine`) with a theme object.
   * Nothing to import in globals.css — and every value here can come straight
   * from your token scale.
   */
  const theme = useMemo(
    () =>
      themeQuartz.withParams({
        accentColor: tokens.series[0],
        backgroundColor: tokens.card,
        foregroundColor: tokens.foreground,
        borderColor: tokens.border,
        chromeBackgroundColor: tokens.card,
        headerTextColor: tokens.muted,
        headerFontWeight: 600,
        fontFamily: "inherit",
        borderRadius: 8,
        wrapperBorderRadius: 12,
        spacing: 8,
      }),
    [tokens],
  );

  return (
    <Card className="w-full max-w-4xl">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <CardTitle>Inventory</CardTitle>
            <CardDescription>AG Grid Community, themed with the Theming API</CardDescription>
          </div>
          <div className="flex items-center gap-2">
            <input
              value={quickFilter}
              onChange={(event) => setQuickFilter(event.target.value)}
              placeholder="Quick filter…"
              className="h-9 w-48 rounded-md border border-border bg-background px-3 text-sm outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring"
            />
            <Button size="sm" variant="ghost" onClick={() => setQuickFilter("")}>
              Clear
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent>
        <div style={{ height: 360 }}>
          <AgGridReact<Item>
            theme={theme}
            rowData={inventory}
            columnDefs={columnDefs}
            quickFilterText={quickFilter}
            defaultColDef={{ sortable: true, resizable: true }}
            pagination
            paginationPageSize={5}
            paginationPageSizeSelector={[5, 10, 20]}
          />
        </div>
      </CardContent>
    </Card>
  );
}
```

### Installation

This example also uses these Avara UI components — install whichever
your project does not already have:

The grid takes its colours from `useChartTokens`, which the `chart-tokens` item
installs (with the small `accent` helper it imports) — the same file the
[Charts](https://avaraui.com/docs/nextjs/third-party/charts) page sets up, so it is a no-op
if you already have it.

## Which one

|  | TanStack Table | AG Grid Community |
| --- | --- | --- |
| Markup | Yours, entirely | The grid's |
| Bundle | ~15 kB | ~500 kB+ |
| Row virtualisation | Add TanStack Virtual | Built in |
| Column resize, pinning, quick filter | Wire it up | Built in |
| Matching a design system | Nothing to override | Theming API |
| Excel export, pivoting, master detail | — | Enterprise licence |

Under a few thousand rows, and where the table should look like the rest of the
page, TanStack Table is less code and a far smaller bundle. Reach for AG Grid
when you want a spreadsheet — virtualised rows, resizable pinned columns, and a
filter UI you did not have to build.

---

Live previews and every example: https://avaraui.com/docs/nextjs/third-party/tables
