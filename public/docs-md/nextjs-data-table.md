---
title: "Shadcn Data Table"
description: "Shadcn Data Table. A shadcn data table on TanStack Table v9, with filters, column picker, CSV export, row actions and server-side paging, softly blurred in."
url: https://avaraui.com/docs/nextjs/data-table
---

# Shadcn Data Table

A shadcn data table on TanStack Table v9, with filters, column picker, CSV export, row actions and server-side paging, softly blurred in.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/data-table.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/data-table
```

## Team directory

Everything in memory: search, role and status filters with counts, a Columns menu, CSV export of all, filtered or selected rows, a row menu that suspends or removes, and a popup that floats up when rows are ticked.

```tsx
"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogBody,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/custom/blocks/DialogBlock";
import { LiquidFillButton } from "@/components/custom/blocks/LiquidFillButton";
import {
  DataTable,
  TableAction,
  TableBadge,
  TableMenu,
  TableNotice,
  TablePerson,
  type TableBadgeTone,
  createDataTableColumns,
  downloadCsv,
} from "@/components/custom/blocks/DataTableBlock";
import {
  CopyIcon,
  DownloadIcon,
  EllipsisIcon,
  PauseIcon,
  PlayIcon,
  PlusIcon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";

type Status = "active" | "invited" | "suspended";

interface Member {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: string;
  status: Status;
  joined: string;
  mrr: number;
}

const photo = (path: string) =>
  `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/${path}`;

const INITIAL: Member[] = [
  { id: "m1", name: "Amara Okafor", email: "amara@northwind.io", image: photo("v1790145139/pexels-photo-1036623-1790145143487.jpg"), role: "Owner", status: "active", joined: "2024-02-12", mrr: 4820 },
  { id: "m2", name: "Liam Chen", email: "liam@lumen.studio", image: photo("v1790145142/pexels-photo-2043590-1790145143488.jpg"), role: "Admin", status: "active", joined: "2024-03-04", mrr: 2160 },
  { id: "m3", name: "Sofia Marin", email: "sofia@acme.io", image: photo("v1790145139/pexels-photo-1587009-1790145143488.jpg"), role: "Billing", status: "invited", joined: "2026-11-21", mrr: 0 },
  { id: "m4", name: "Noah Williams", email: "noah@fabrikam.co", image: photo("v1790145139/pexels-photo-3775534-1790145143488.jpg"), role: "Developer", status: "active", joined: "2024-06-18", mrr: 1290 },
  { id: "m5", name: "Priya Raman", email: "priya@tailspin.dev", image: photo("v1790082180/pexels-photo-1520760-1790082180553.jpg"), role: "Designer", status: "suspended", joined: "2025-01-09", mrr: 740 },
  { id: "m6", name: "Mateo Silva", email: "mateo@contoso.com", image: photo("v1790145141/pexels-photo-6311475-1790145143489.jpg"), role: "Developer", status: "active", joined: "2025-02-27", mrr: 3080 },
  { id: "m7", name: "Hana Kobayashi", email: "hana@proseware.jp", role: "Admin", status: "active", joined: "2025-04-15", mrr: 1875 },
  { id: "m8", name: "Oliver Grant", email: "oliver@litware.io", role: "Viewer", status: "invited", joined: "2026-12-01", mrr: 0 },
  { id: "m9", name: "Zainab Bello", email: "zainab@wideworld.ng", role: "Developer", status: "active", joined: "2025-05-30", mrr: 5610 },
  { id: "m10", name: "Lucas Meyer", email: "lucas@adventure.de", role: "Designer", status: "suspended", joined: "2025-07-08", mrr: 450 },
  { id: "m11", name: "Isla Murray", email: "isla@lucerne.co.uk", role: "Billing", status: "active", joined: "2025-08-19", mrr: 960 },
  { id: "m12", name: "Kenji Aoki", email: "kenji@northwind.io", role: "Viewer", status: "active", joined: "2025-09-23", mrr: 320 },
  { id: "m13", name: "Camila Duarte", email: "camila@lumen.studio", role: "Developer", status: "invited", joined: "2026-11-28", mrr: 0 },
  { id: "m14", name: "Ethan Brooks", email: "ethan@acme.io", role: "Admin", status: "active", joined: "2025-10-06", mrr: 2240 },
];

const TONE: Record<Status, TableBadgeTone> = {
  active: "success",
  invited: "warning",
  suspended: "danger",
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

const day = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const column = createDataTableColumns<Member>();

export default function DataTableDemo() {
  const [members, setMembers] = useState(INITIAL);
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [pending, setPending] = useState<{ ids: string[]; people: { name: string; email: string; image?: string }[]; clear: () => void }>({ ids: [], people: [], clear: () => {} });
  const [undo, setUndo] = useState<{ message: string; snapshot: typeof members } | null>(null);
  const deleteRef = useRef<HTMLButtonElement>(null);
  const dismissUndo = useCallback(() => setUndo(null), []);
  const count = pending.ids.length;

  // Runs after the liquid button has poured "Deleted": remove the rows and offer Undo.
  const finishDelete = () => {
    setUndo({ message: `${count} ${count === 1 ? "member" : "members"} deleted`, snapshot: members });
    remove(pending.ids);
    pending.clear();
    setOpen(false);
  };

  const remove = (ids: string[]) => setMembers((prev) => prev.filter((member) => !ids.includes(member.id)));
  const toggleSuspended = (id: string) =>
    setMembers((prev) =>
      prev.map((member) =>
        member.id === id ? { ...member, status: member.status === "suspended" ? "active" : "suspended" } : member,
      ),
    );

  const columns = useMemo(
    () =>
      column.columns([
        column.accessor("name", {
          header: "Member",
          meta: { label: "Member" },
          cell: ({ row }) => (
            <TablePerson name={row.original.name} detail={row.original.email} image={row.original.image} />
          ),
        }),
        column.accessor("role", {
          header: "Role",
          filterFn: "oneOf",
          cell: (info) => <span className="text-muted-foreground">{info.getValue()}</span>,
        }),
        column.accessor("status", {
          header: "Status",
          filterFn: "oneOf",
          cell: (info) => (
            <TableBadge tone={TONE[info.getValue()]}>
              {info.getValue()[0].toUpperCase() + info.getValue().slice(1)}
            </TableBadge>
          ),
        }),
        column.accessor("joined", {
          header: "Joined",
          cell: (info) => <span className="text-muted-foreground">{day(info.getValue())}</span>,
        }),
        column.accessor("mrr", {
          header: "MRR",
          meta: { align: "right" },
          cell: (info) => <span className="font-medium text-foreground">{money(info.getValue())}</span>,
        }),
        column.display({
          id: "actions",
          header: () => <span className="sr-only">Actions</span>,
          enableSorting: false,
          enableHiding: false,
          meta: { align: "right" },
          cell: ({ row }) => (
            <TableMenu
              aria-label={`Actions for ${row.original.name}`}
              icon={<EllipsisIcon className="size-4" />}
              className="bg-transparent text-muted-foreground hover:text-foreground"
              items={[
                {
                  label: "Copy email",
                  icon: <CopyIcon className="size-4" />,
                  onSelect: () => void navigator.clipboard?.writeText(row.original.email),
                },
                row.original.status === "suspended"
                  ? { label: "Reactivate", icon: <PlayIcon className="size-4" />, onSelect: () => toggleSuspended(row.original.id) }
                  : { label: "Suspend", icon: <PauseIcon className="size-4" />, onSelect: () => toggleSuspended(row.original.id) },
                {
                  label: "Remove",
                  danger: true,
                  separated: true,
                  icon: <Trash2Icon className="size-4" />,
                  onSelect: () => remove([row.original.id]),
                },
              ]}
            />
          ),
        }),
      ]),
    [],
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <DataTable
          title="Team members"
          actions={
            <TableAction primary icon={<PlusIcon className="size-4" />}>
              Invite member
            </TableAction>
          }
          data={members}
          columns={columns}
          searchable
          searchPlaceholder="Search members"
          filters={[{ column: "role" }, { column: "status" }]}
          columnToggle
          exportable
          exportFileName="team-members"
          selectable
          pageSize={6}
          overlay={
            <TableNotice
              message={undo?.message ?? null}
              onDismiss={dismissUndo}
              onUndo={() => {
                if (undo) setMembers(undo.snapshot);
                setUndo(null);
              }}
            />
          }
          selectionActions={(selected, clear) => (
            <>
              <TableAction
                icon={<DownloadIcon className="size-4" />}
                onClick={() =>
                  downloadCsv(
                    "selected-members",
                    ["Member", "Email", "Role", "Status", "MRR"],
                    selected.map((member) => [member.name, member.email, member.role, member.status, member.mrr]),
                  )
                }
              >
                Export
              </TableAction>
              <TableAction
                ref={deleteRef}
                danger
                icon={<Trash2Icon className="size-4" />}
                onClick={() => {
                  setPending({
                    ids: selected.map((member) => member.id),
                    people: selected.map((member) => ({ name: member.name, email: member.email, image: member.image })),
                    clear,
                  });
                  setOpen(true);
                }}
              >
                Delete
              </TableAction>
            </>
          )}
        />
      </div>

      {/* Our own Dialog, opened from the bar's Delete button. No icon, one-line description. */}
      <Dialog open={open} onOpenChange={(next) => !busy && setOpen(next)} triggerRef={deleteRef}>
        <DialogContent size="sm" closeButton={false}>
          <DialogHeader>
            <DialogTitle>
              Delete {count} {count === 1 ? "member" : "members"}?
            </DialogTitle>
            <DialogDescription>They lose access straight away.</DialogDescription>
          </DialogHeader>
          <DialogBody>
            {/* Who is about to go, so the confirmation is about real people and not a number. */}
            <ul className="grid gap-1 rounded-[1.25rem] bg-[#F7F7F6] p-2 dark:bg-background/50">
              {pending.people.slice(0, 3).map((person) => (
                <li key={person.email} className="rounded-full px-2 py-1">
                  <TablePerson name={person.name} detail={person.email} image={person.image} />
                </li>
              ))}
              {count > 3 && <li className="px-4 py-1 text-xs text-muted-foreground">and {count - 3} more</li>}
            </ul>
          </DialogBody>
          <DialogFooter className="sm:grid sm:grid-cols-2">
            <DialogClose disabled={busy} className="w-full">
              Cancel
            </DialogClose>
            <LiquidFillButton
              className="w-full"
              tone="destructive"
              loadingText="Deleting"
              doneText="Deleted"
              action={() => new Promise((resolve) => setTimeout(resolve, 900))} // your delete request
              holdMs={600}
              onStatusChange={(status) => setBusy(status !== "idle")}
              onDone={finishDelete}
            >
              Delete
            </LiquidFillButton>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

## Server-side table

When the data lives behind an API, pass the current `query` and one page of `data`. Sorting, search, filters and paging then happen on your server, and every change arrives in `onQueryChange`. The stand-in `fetchOrders` in the example is the only part you replace.

### Orders from an API

A 450 ms request on every change, placeholders on the first load, dimmed rows on the next. "All rows" in the Export menu calls `onExportAll`, so you fetch everything instead of one page.

```tsx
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
```

## Expandable rows

Give the table `renderExpanded` and every row gets a chevron. What you return sits beneath the open row, so a line item, a log or a form can live in the table without a drawer.

### Invoices with line items

Open a row to read its line items and mark it paid. The amount column is computed, filters and export read it like any other column.

```tsx
"use client";

import { useMemo, useState } from "react";
import {
  DataTable,
  TableAction,
  TableBadge,
  type TableBadgeTone,
  createDataTableColumns,
} from "@/components/custom/blocks/DataTableBlock";
import { CheckIcon, PlusIcon } from "@/components/custom/ui/animated-icons";

type Status = "paid" | "open" | "overdue";

interface Line {
  item: string;
  qty: number;
  price: number;
}

interface Invoice {
  id: string;
  client: string;
  status: Status;
  issued: string;
  due: string;
  lines: Line[];
}

const INITIAL: Invoice[] = [
  { id: "INV-1042", client: "Northwind Traders", status: "paid", issued: "2026-10-04", due: "2026-11-03", lines: [{ item: "Brand identity", qty: 1, price: 3200 }, { item: "Design review", qty: 6, price: 160 }] },
  { id: "INV-1043", client: "Contoso Ltd", status: "open", issued: "2026-11-18", due: "2026-12-18", lines: [{ item: "Website build", qty: 1, price: 4800 }, { item: "Hosting (annual)", qty: 1, price: 240 }] },
  { id: "INV-1044", client: "Fabrikam Inc", status: "overdue", issued: "2026-10-21", due: "2026-11-20", lines: [{ item: "Product photography", qty: 24, price: 85 }, { item: "Retouching", qty: 24, price: 40 }, { item: "Licensing", qty: 1, price: 450 }] },
  { id: "INV-1045", client: "Adventure Works", status: "paid", issued: "2026-11-02", due: "2026-12-02", lines: [{ item: "Quarterly retainer", qty: 1, price: 2140 }] },
  { id: "INV-1046", client: "Tailspin Toys", status: "open", issued: "2026-12-01", due: "2026-12-31", lines: [{ item: "App prototype", qty: 1, price: 1900 }, { item: "User testing", qty: 4, price: 220 }] },
  { id: "INV-1047", client: "Wide World Importers", status: "paid", issued: "2026-11-09", due: "2026-12-09", lines: [{ item: "Packaging design", qty: 3, price: 1250 }, { item: "Print supervision", qty: 1, price: 600 }] },
  { id: "INV-1048", client: "Proseware Inc", status: "overdue", issued: "2026-10-12", due: "2026-11-11", lines: [{ item: "Copywriting", qty: 12, price: 190 }, { item: "Editing", qty: 12, price: 70 }] },
  { id: "INV-1049", client: "Lucerne Publishing", status: "open", issued: "2026-12-05", due: "2027-01-04", lines: [{ item: "Book layout", qty: 280, price: 9 }, { item: "Cover design", qty: 1, price: 780 }] },
  { id: "INV-1050", client: "Litware Inc", status: "paid", issued: "2026-09-15", due: "2026-10-15", lines: [{ item: "Strategy workshop", qty: 2, price: 2200 }] },
  { id: "INV-1051", client: "Lumen Studio", status: "open", issued: "2026-12-08", due: "2027-01-07", lines: [{ item: "Motion graphics", qty: 5, price: 640 }, { item: "Sound design", qty: 1, price: 380 }] },
];

const TONE: Record<Status, TableBadgeTone> = { paid: "success", open: "info", overdue: "danger" };

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

const day = (value: string) =>
  new Date(`${value}T00:00:00`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

const totalOf = (invoice: Invoice) => invoice.lines.reduce((sum, line) => sum + line.qty * line.price, 0);

const column = createDataTableColumns<Invoice>();

export default function DataTableInvoicesDemo() {
  const [invoices, setInvoices] = useState(INITIAL);

  const markPaid = (id: string) =>
    setInvoices((prev) => prev.map((invoice) => (invoice.id === id ? { ...invoice, status: "paid" } : invoice)));

  const columns = useMemo(
    () =>
      column.columns([
        column.accessor("id", { header: "Invoice", cell: (info) => <span className="font-medium text-foreground">{info.getValue()}</span> }),
        column.accessor("client", { header: "Client" }),
        column.accessor("status", {
          header: "Status",
          filterFn: "oneOf",
          cell: (info) => (
            <TableBadge tone={TONE[info.getValue()]}>{info.getValue()[0].toUpperCase() + info.getValue().slice(1)}</TableBadge>
          ),
        }),
        column.accessor("due", {
          header: "Due",
          cell: (info) => <span className="text-muted-foreground">{day(info.getValue())}</span>,
        }),
        column.accessor((invoice) => totalOf(invoice), {
          id: "amount",
          header: "Amount",
          meta: { align: "right", label: "Amount" },
          cell: (info) => <span className="font-medium text-foreground">{money(info.getValue())}</span>,
        }),
      ]),
    [],
  );


  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <DataTable
          title="Invoices"
          actions={
            <TableAction primary icon={<PlusIcon className="size-4" />}>
              New invoice
            </TableAction>
          }
          data={invoices}
          columns={columns}
          searchable
          searchPlaceholder="Search invoices"
          filters={[{ column: "status" }]}
          exportable
          exportFileName="invoices"
          pageSize={5}
          pageSizeOptions={[5, 10]}
          renderExpanded={(invoice) => (
            <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
              <div>
                <p className="text-xs text-muted-foreground">Issued {day(invoice.issued)}</p>
                <ul className="mt-2 space-y-1.5">
                  {invoice.lines.map((line) => (
                    <li key={line.item} className="flex items-baseline justify-between gap-6">
                      <span className="text-foreground">
                        {line.item}
                        <span className="ml-2 text-xs text-muted-foreground">
                          {line.qty} × {money(line.price)}
                        </span>
                      </span>
                      <span className="tabular-nums text-muted-foreground">{money(line.qty * line.price)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {invoice.status !== "paid" && (
                <TableAction primary icon={<CheckIcon className="size-4" />} onClick={() => markPaid(invoice.id)}>
                  Mark as paid
                </TableAction>
              )}
            </div>
          )}
        />
      </div>
    </div>
  );
}
```

## About Shadcn Data Table

**What it is.** `DataTable` takes `data` and `columns` and returns a finished table: a search field, filter menus that count what each choice would keep, sortable headers, a Columns menu, an Export menu, row selection with a popup of actions, expandable rows and a pager. It is the same tray as [Table](https://avaraui.com/docs/nextjs/table), with TanStack Table doing the row work.

**How it is built.** TanStack Table v9 is headless, so it computes sorting, filtering, faceting, paging, selection, visibility and expansion and renders nothing. `DataTable` registers those features once (`dataTableFeatures`), draws the markup with theme tokens, and exports `createDataTableColumns` so your column definitions are typed against the same features. Pass `query` and it switches to server mode: the table stops sorting, filtering and paging, and reports what it needs instead. Menus are portalled, rows and cells blur in, and reduced motion shows the end state at once.

**When to use it.** Reach for it for admin lists, order books, user directories and invoice screens, where people search, narrow, hide columns, act on several rows and take the data with them. Use [Table](https://avaraui.com/docs/nextjs/table) when you want tabs and no extra dependency, and [Data Grid](https://avaraui.com/docs/nextjs/data-grid) when people edit values in the cells.

## For AI agents

**When to use**

- Record lists that need filters, a column picker, CSV export, selection actions or expandable rows
- Server-side sorting, filtering and paging: pass `query`, `onQueryChange` and `rowCount`
- Columns defined with TanStack's column helper, typed through `createDataTableColumns<Row>()`

**When not to use**

- A short list with tabs and no TanStack dependency: use [Table](https://avaraui.com/docs/nextjs/table)
- Editing values in place: use [Data Grid](https://avaraui.com/docs/nextjs/data-grid)
- A wall of thousands of rows that must scroll: virtualise with TanStack Virtual, or page on the server

**Agent notes**

- Named exports from `@/components/custom/blocks/DataTableBlock`: `DataTable`, `createDataTableColumns`, `TableAction`, `TableBadge`, `TableMenu`, `TablePerson`, `downloadCsv`
- Bulk Delete in the examples asks first: it opens a [Dialog](https://avaraui.com/docs/nextjs/dialog) whose confirm button is the liquid fill button from [Action Buttons](https://avaraui.com/docs/nextjs/action-buttons) (`LiquidFillButton`, installed with the `liquid-fill-button` item). When it has poured "Deleted" the rows are removed and a `TableNotice` offers Undo (pass it as `overlay`). Removed rows fade out and the rows below slide up; this is built in (`useRowExit`), so just remove the row from your data.
- Needs `@tanstack/react-table` v9, which the install adds. v9 differs from v8: features are registered up front, so use `createDataTableColumns` and `filterFn: "oneOf"` rather than importing v8 helpers
- Keep `columns` and `data` stable references (`useMemo` or module scope), or the table rebuilds every render
- A filter menu in `filters` needs `filterFn: "oneOf"` on its column. In server mode the filter value reaches your API as an array of strings per column id
- Export reads each column's accessor value, so give computed columns an accessor, not only a `cell`
- The popup for selected rows is `selectionActions(rows, clear, ids)`. In server mode `rows` holds the current page, so act on `ids`

## Props Reference

### `DataTable`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `T[]` | — | The records to show. In server mode, one page of them. |
| `columns` | `DataTableColumn<T>[]` | — | Built with `createDataTableColumns<T>()`. |
| `getRowId` | `(row, index) => string` | `row.id` | Stable id used for selection and expansion. |
| `title`, `description` | `ReactNode` | — | Heading block at the top left. |
| `actions` | `ReactNode` | — | Controls at the top right. |
| `searchable` | `boolean` | `false` | Search field across every column. |
| `filters` | `DataTableFilter[]` | — | One menu per entry: `{ column, title?, options? }`. Options default to the column's distinct values, with counts. |
| `columnToggle` | `boolean` | `false` | Columns menu. A column with `enableHiding: false` is not listed. |
| `exportable` | `boolean` | `false` | Export menu: all rows, filtered rows (when filters changed something) and selected rows. |
| `exportFileName` | `string` | `"data"` | CSV file name, without the extension. |
| `onExportAll` | `() => void \| Promise<void>` | — | Server mode: runs for "All rows" so you can fetch every row and call `downloadCsv`. |
| `selectable` | `boolean` | `false` | Checkbox column and a header checkbox for the current page. |
| `selectionActions` | `(rows, clear, ids) => ReactNode` | — | Buttons in the popup that floats up once rows are selected. |
| `overlay` | `ReactNode` | — | Floating popup content after the selection bar, such as a `TableNotice` with Undo. |
| `onSelectionChange` | `(ids: string[]) => void` | — | Fires with the selected row ids. |
| `renderExpanded` | `(row: T) => ReactNode` | — | Adds an expand chevron to every row and renders this under the open one. |
| `pageSize` | `number` | `8` | Rows per page when the table keeps its own state. `0` shows every row. |
| `pageSizeOptions` | `number[]` | — | Adds a "rows per page" menu. |
| `query` | `DataTableQuery` | — | Server mode. `{ pageIndex, pageSize, sorting, search, filters }`, owned by you. |
| `onQueryChange` | `(query) => void` | — | Runs on every sort, search, filter and page change. |
| `rowCount` | `number` | — | Total rows on the server, for the page count. |
| `loading` | `boolean` | `false` | Placeholders on the first load, dimmed rows afterwards. |
| `empty` | `ReactNode` | `"No results match."` | Shown when nothing matches. |
| `label` | `string` | — | Accessible name when there is no `title`. |

### Column `meta`

| Field | Type | Description |
| --- | --- | --- |
| `align` | `"left" \| "center" \| "right"` | Aligns the heading and cells. Numbers read best on the right. |
| `label` | `string` | Name in the Columns and filter menus and the CSV header. Defaults to `header` when that is text. |
| `className` | `string` | Extra classes for the heading and every cell. |

### Cell helpers

| Export | Props | Renders |
| --- | --- | --- |
| `TablePerson` | `name`, `detail`, `image` | Avatar, name and a muted second line. Without `image` the initials sit on a colour that stays the same for that name. |
| `TableBadge` | `tone`: neutral, success, warning, danger, info | A status pill with a tone dot. |
| `TableAction` | `icon`, `danger`, `primary`, button props | A round button. Icon only is a circle; with children it is a pill. |
| `TableNotice` | `message`, `onUndo`, `onDismiss`, `duration` | A popup at the bottom with a message and an Undo button. Pass it as the table's `overlay`; `message={null}` hides it. |
| `TableMenu` | `items`, `icon`, `title`, `align` | A button that opens a menu. Items take `label`, `icon`, `onSelect`, `danger`, `disabled`, `checked`, `separated`, `hint`. Use it for row actions. |
| `downloadCsv` | `(fileName, header, rows)` | Downloads a CSV. Text starting with `=`, `+`, `-` or `@` is quoted so a spreadsheet never runs it as a formula. |

## Works with other components

- Use [Table](https://avaraui.com/docs/nextjs/table) for a smaller list with filter tabs and no TanStack dependency.
- Put [Avatar Stack](https://avaraui.com/docs/nextjs/avatar-stack) or [Verify Badge](https://avaraui.com/docs/nextjs/verify-badge) inside a cell.
- Open a [Dialog](https://avaraui.com/docs/nextjs/dialog) from a row action to confirm a delete or edit a record.
- Show a [Skeleton](https://avaraui.com/docs/nextjs/skeleton) of the same shape while the first request runs, or pass `loading`.

## What is the difference between Table and Data Table?

`Table` has no dependency and brings filter tabs, search, sorting and paging from its own state. `DataTable` is built on TanStack Table v9 and adds multi-select filter menus with counts, expandable rows and a server mode where your API sorts, filters and pages. Both share the same tray, menus, export and selection popup.

## How do I add a filter menu?

Give the column `filterFn: "oneOf"`, then list it in `filters`, such as `filters={[{ column: "status" }]}`. The menu offers every distinct value with a count, or the `options` you pass. Several picks in one menu keep rows that match any of them.

## How do I export all rows, not only the selection?

Set `exportable`. The Export menu offers All rows, Filtered rows (shown when a search or filter has removed some) and Selected rows. In server mode the table only holds one page, so pass `onExportAll` and fetch everything there, then call `downloadCsv`.

## How do I load rows from my server?

Hold a `DataTableQuery` in state, pass it as `query` with `onQueryChange`, `rowCount` and the current page of `data`. The table stops sorting, filtering and paging itself and reports each change. Refetch when the query changes, as the orders example does.

## Which TanStack Table version does it need?

Version 9, which registers features explicitly. The `dataTableFeatures` object lists the ones in use, and `createDataTableColumns` is the column helper bound to them. Code written for v8 imports such as `getCoreRowModel` will not apply.

---

Live previews and every example: https://avaraui.com/docs/nextjs/data-table
