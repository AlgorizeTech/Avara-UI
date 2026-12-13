"use client";

import { useEffect, useState } from "react";
import {
  DataTable,
  type DataTableQuery,
  TableAction,
  TableBadge,
  type TableBadgeTone,
  createDataTableColumns,
  downloadCsv,
} from "@/components/custom/blocks/DataTableBlock";
import { DownloadIcon, TruckIcon } from "@/components/custom/ui/animated-icons";

type Status = "paid" | "shipped" | "refunded" | "pending";

interface Order {
  id: string;
  customer: string;
  channel: string;
  status: Status;
  placed: string;
  total: number;
}

/* ---- A stand-in for your API. Replace `fetchOrders` with a call to your server. ---- */

const CUSTOMERS = ["Northwind Traders", "Contoso Ltd", "Fabrikam Inc", "Adventure Works", "Tailspin Toys", "Wide World Importers", "Proseware Inc", "Lucerne Publishing", "Litware Inc", "Lumen Studio"];
const CHANNELS = ["Web", "Mobile", "Marketplace", "Retail"];
const STATUSES: Status[] = ["paid", "shipped", "pending", "paid", "refunded", "shipped"];

const DB: Order[] = Array.from({ length: 64 }, (_, i) => ({
  id: `#${10240 - i}`,
  customer: CUSTOMERS[(i * 7) % CUSTOMERS.length],
  channel: CHANNELS[(i * 3) % CHANNELS.length],
  status: STATUSES[(i * 5) % STATUSES.length],
  placed: new Date(Date.UTC(2026, 11, 12 - Math.floor(i * 1.7))).toISOString().slice(0, 10),
  total: 48 + ((i * 937) % 1900),
}));

const fetchOrders = (query: DataTableQuery, db: Order[]) =>
  new Promise<{ rows: Order[]; total: number }>((resolve) => {
    setTimeout(() => {
      const needle = query.search.trim().toLowerCase();
      let rows = db.filter((order) => !needle || `${order.id} ${order.customer} ${order.channel}`.toLowerCase().includes(needle));
      for (const filter of query.filters) {
        const picked = filter.value as string[];
        rows = rows.filter((order) => picked.includes(String(order[filter.id as keyof Order])));
      }
      const [sort] = query.sorting;
      if (sort) {
        const key = sort.id as keyof Order;
        rows = [...rows].sort((a, b) => (a[key] < b[key] ? -1 : a[key] > b[key] ? 1 : 0) * (sort.desc ? -1 : 1));
      }
      const start = query.pageIndex * query.pageSize;
      resolve({ rows: rows.slice(start, start + query.pageSize), total: rows.length });
    }, 450);
  });

/* ---- The component ---- */

const TONE: Record<Status, TableBadgeTone> = {
  paid: "success",
  shipped: "info",
  pending: "warning",
  refunded: "neutral",
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const column = createDataTableColumns<Order>();

const columns = column.columns([
  column.accessor("id", { header: "Order", cell: (info) => <span className="font-medium text-foreground">{info.getValue()}</span> }),
  column.accessor("customer", { header: "Customer" }),
  column.accessor("channel", { header: "Channel", cell: (info) => <span className="text-muted-foreground">{info.getValue()}</span> }),
  column.accessor("status", {
    header: "Status",
    cell: (info) => (
      <TableBadge tone={TONE[info.getValue()]}>{info.getValue()[0].toUpperCase() + info.getValue().slice(1)}</TableBadge>
    ),
  }),
  column.accessor("placed", {
    header: "Placed",
    cell: (info) => (
      <span className="text-muted-foreground">
        {new Date(`${info.getValue()}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
      </span>
    ),
  }),
  column.accessor("total", {
    header: "Total",
    meta: { align: "right" },
    cell: (info) => <span className="font-medium text-foreground">{money(info.getValue())}</span>,
  }),
]);

export default function DataTableOrdersDemo() {
  const [db, setDb] = useState(DB);
  const [query, setQuery] = useState<DataTableQuery>({ pageIndex: 0, pageSize: 8, sorting: [], search: "", filters: [] });
  // The newest answer, tagged with the request it belongs to.
  const [answer, setAnswer] = useState<{ query: DataTableQuery; db: Order[]; rows: Order[]; total: number } | null>(null);

  // One request per query. A newer query makes the older answer stale.
  useEffect(() => {
    let stale = false;
    fetchOrders(query, db).then((result) => {
      if (!stale) setAnswer({ query, db, ...result });
    });
    return () => {
      stale = true;
    };
  }, [query, db]);

  const loading = answer?.query !== query || answer?.db !== db;
  const page = { rows: answer?.rows ?? [], total: answer?.total ?? 0 };

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <DataTable
          title="Orders"
          data={page.rows}
          columns={columns}
          query={query}
          onQueryChange={setQuery}
          rowCount={page.total}
          loading={loading}
          searchable
          searchPlaceholder="Search orders"
          filters={[
            { column: "status", options: ["paid", "shipped", "pending", "refunded"].map((value) => ({ value })) },
            { column: "channel", options: CHANNELS.map((value) => ({ value })) },
          ]}
          exportable
          exportFileName="orders"
          onExportAll={async () => {
            const all = await fetchOrders({ ...query, pageIndex: 0, pageSize: db.length }, db);
            downloadCsv(
              "orders",
              ["Order", "Customer", "Channel", "Status", "Placed", "Total"],
              all.rows.map((order) => [order.id, order.customer, order.channel, order.status, order.placed, order.total]),
            );
          }}
          selectable
          pageSizeOptions={[8, 16, 32]}
          selectionActions={(_, clear, ids) => (
            <>
              <TableAction
                icon={<DownloadIcon className="size-4" />}
                onClick={() =>
                  downloadCsv(
                    "selected-orders",
                    ["Order", "Customer", "Status", "Total"],
                    db.filter((order) => ids.includes(order.id)).map((order) => [order.id, order.customer, order.status, order.total]),
                  )
                }
              >
                Export
              </TableAction>
              <TableAction
                primary
                icon={<TruckIcon className="size-4" />}
                onClick={() => {
                  setDb((prev) => prev.map((order) => (ids.includes(order.id) ? { ...order, status: "shipped" } : order)));
                  clear();
                }}
              >
                Mark shipped
              </TableAction>
            </>
          )}
        />
      </div>
    </div>
  );
}
