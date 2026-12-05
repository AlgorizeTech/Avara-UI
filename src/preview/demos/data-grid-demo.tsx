"use client";

import { useState } from "react";
import { DataGrid, type GridColumn } from "@/components/custom/blocks/DataGrid";

const INVOICE_COLUMNS: GridColumn[] = [
  { field: "id", header: "Invoice", width: 110, readOnly: true },
  { field: "customer", header: "Customer", type: "person", width: 200 },
  { field: "amount", header: "Amount", type: "currency", width: 130 },
  {
    field: "status",
    header: "Status",
    type: "status",
    width: 140,
    options: [
      { value: "paid", label: "Paid", tone: "success" },
      { value: "pending", label: "Pending", tone: "warning" },
      { value: "overdue", label: "Overdue", tone: "danger" },
    ],
  },
  { field: "due", header: "Due", type: "date", width: 130 },
];

const INVOICE_ROWS = [
  { id: "INV-101", customer: "Acme Corp", amount: 4500.5, status: "paid", due: "2026-10-12" },
  { id: "INV-102", customer: "Global Tech", amount: 1200, status: "pending", due: "2026-10-14" },
  { id: "INV-103", customer: "Stark Industries", amount: 8900.25, status: "overdue", due: "2026-09-30" },
  { id: "INV-104", customer: "Wayne Enterprises", amount: 15500, status: "paid", due: "2026-10-01" },
  { id: "INV-105", customer: "Initech", amount: 340, status: "paid", due: "2026-10-15" },
  { id: "INV-106", customer: "Soylent Corp", amount: 950.75, status: "pending", due: "2026-10-16" },
  { id: "INV-107", customer: "Umbrella Group", amount: 12000, status: "paid", due: "2026-10-10" },
  { id: "INV-108", customer: "Massive Dynamic", amount: 450, status: "overdue", due: "2026-09-18" },
];

const STOCK_COLUMNS: GridColumn[] = [
  { field: "sku", header: "SKU", width: 110, readOnly: true },
  { field: "item", header: "Item", width: 200 },
  { field: "qty", header: "In stock", type: "number", width: 120 },
  { field: "price", header: "Price", type: "currency", width: 120 },
];

const STOCK_ROWS = [
  { sku: "TS-01", item: "Cotton tee", qty: 128, price: 24 },
  { sku: "HD-04", item: "Fleece hoodie", qty: 42, price: 68 },
  { sku: "CP-02", item: "Canvas cap", qty: 0, price: 19.5 },
  { sku: "TB-09", item: "Tote bag", qty: 215, price: 14 },
  { sku: "SK-03", item: "Wool socks", qty: 76, price: 12 },
];

export default function DataGridDemo({
  example = "default",
}: {
  example?: "default" | "readonly" | "stock";
}) {
  const [invoices, setInvoices] = useState(INVOICE_ROWS);
  const [stock, setStock] = useState(STOCK_ROWS);

  if (example === "stock") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
          <DataGrid
            title="Inventory"
            description="Click a cell and type to change it."
            columns={STOCK_COLUMNS}
            data={stock}
            onChange={setStock}
            density="compact"
            showExport={false}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl lg:p-4">
        <DataGrid
          title="Invoices"
          description={
            example === "readonly"
              ? "View only. You can still move, sort and copy."
              : "Press Enter on a cell to edit it."
          }
          columns={INVOICE_COLUMNS}
          data={invoices}
          onChange={setInvoices}
          readOnly={example === "readonly"}
        />
      </div>
    </div>
  );
}
