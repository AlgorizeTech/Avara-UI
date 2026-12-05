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
