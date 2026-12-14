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
