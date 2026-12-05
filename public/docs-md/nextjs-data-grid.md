---
title: "Shadcn Data Grid"
description: "A soft, editable data grid with a gliding cell cursor, sliding status tabs, search and keyboard editing. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/data-grid
---

# Shadcn Data Grid

A soft, editable data grid with a gliding cell cursor, sliding status tabs, search and keyboard editing.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/data-grid.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/data-grid
```

## Data grid

- Give each column a `type` to format and edit it. A `status` column also builds the filter tabs.
- `onChange` receives the whole row array after every save.

```tsx
"use client";

import { useState } from "react";
import { DataGrid, type GridColumn } from "@/components/custom/blocks/DataGrid";

const columns: GridColumn[] = [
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

const rows = [
  { id: "INV-101", customer: "Acme Corp", amount: 4500.5, status: "paid", due: "2026-10-12" },
  { id: "INV-102", customer: "Global Tech", amount: 1200, status: "pending", due: "2026-10-14" },
  { id: "INV-103", customer: "Stark Industries", amount: 8900.25, status: "overdue", due: "2026-09-30" },
  { id: "INV-104", customer: "Wayne Enterprises", amount: 15500, status: "paid", due: "2026-10-01" },
  { id: "INV-105", customer: "Initech", amount: 340, status: "paid", due: "2026-10-15" },
  { id: "INV-106", customer: "Soylent Corp", amount: 950.75, status: "pending", due: "2026-10-16" },
  { id: "INV-107", customer: "Umbrella Group", amount: 12000, status: "paid", due: "2026-10-10" },
  { id: "INV-108", customer: "Massive Dynamic", amount: 450, status: "overdue", due: "2026-09-18" },
];

export default function Invoices() {
  const [data, setData] = useState(rows);

  return (
    <div className="mx-auto w-full max-w-7xl lg:p-4">
      <DataGrid
        title="Invoices"
        description="Press Enter on a cell to edit it."
        columns={columns}
        data={data}
        onChange={setData}
      />
    </div>
  );
}
```

## Read only

- Pass `readOnly` to lock every cell. Moving, sorting and copying still work.

```tsx
"use client";

import { useState } from "react";
import { DataGrid, type GridColumn } from "@/components/custom/blocks/DataGrid";

const columns: GridColumn[] = [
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

const rows = [
  { id: "INV-101", customer: "Acme Corp", amount: 4500.5, status: "paid", due: "2026-10-12" },
  { id: "INV-102", customer: "Global Tech", amount: 1200, status: "pending", due: "2026-10-14" },
  { id: "INV-103", customer: "Stark Industries", amount: 8900.25, status: "overdue", due: "2026-09-30" },
  { id: "INV-104", customer: "Wayne Enterprises", amount: 15500, status: "paid", due: "2026-10-01" },
  { id: "INV-105", customer: "Initech", amount: 340, status: "paid", due: "2026-10-15" },
  { id: "INV-106", customer: "Soylent Corp", amount: 950.75, status: "pending", due: "2026-10-16" },
  { id: "INV-107", customer: "Umbrella Group", amount: 12000, status: "paid", due: "2026-10-10" },
  { id: "INV-108", customer: "Massive Dynamic", amount: 450, status: "overdue", due: "2026-09-18" },
];

export default function ReadOnlyInvoices() {
  const [data, setData] = useState(rows);

  return (
    <div className="mx-auto w-full max-w-7xl lg:p-4">
      <DataGrid
        title="Invoices"
        description="View only. You can still move, sort and copy."
        columns={columns}
        data={data}
        onChange={setData}
        readOnly
      />
    </div>
  );
}
```

## Compact numbers

- Use `density="compact"` for tighter rows. Numbers right-align on their own.

```tsx
"use client";

import { useState } from "react";
import { DataGrid, type GridColumn } from "@/components/custom/blocks/DataGrid";

const columns: GridColumn[] = [
  { field: "sku", header: "SKU", width: 110, readOnly: true },
  { field: "item", header: "Item", width: 200 },
  { field: "qty", header: "In stock", type: "number", width: 120 },
  { field: "price", header: "Price", type: "currency", width: 120 },
];

const rows = [
  { sku: "TS-01", item: "Cotton tee", qty: 128, price: 24 },
  { sku: "HD-04", item: "Fleece hoodie", qty: 42, price: 68 },
  { sku: "CP-02", item: "Canvas cap", qty: 0, price: 19.5 },
  { sku: "TB-09", item: "Tote bag", qty: 215, price: 14 },
  { sku: "SK-03", item: "Wool socks", qty: 76, price: 12 },
];

export default function Inventory() {
  const [data, setData] = useState(rows);

  return (
    <div className="mx-auto w-full max-w-7xl lg:p-4">
      <DataGrid
        title="Inventory"
        description="Click a cell and type to change it."
        columns={columns}
        data={data}
        onChange={setData}
        density="compact"
        showExport={false}
      />
    </div>
  );
}
```

## About Shadcn Data Grid

**What it is.** **Shadcn Data Grid** (`DataGrid`) is an editable grid for values people change in place: invoices, stock, prices, scores. It has typed columns, status chips, search, sortable headers and a footer count.

**How it is built.** One cursor glides between cells, one pill slides between rows on hover and one pill slides between status tabs. There is no grid or animation library: just React, the Web Animations API and your theme tokens.

**When to use it.** Use it when readers edit. For read-only reporting with pagination and selection use [Table](https://avaraui.com/docs/nextjs/table).

## For AI agents

**When to use**

- Spreadsheet-like editing of invoices, stock, pricing and gradebooks
- Small and medium row counts that people scan, filter and fix in place

**When not to use**

- Read-only reports with pagination, row selection or batch actions: use [Table](https://avaraui.com/docs/nextjs/table)
- Thousands of rows: the grid renders every row, with no virtualization

**Agent notes**

- `DataGrid` takes `columns`, `data` and `onChange`. A column is `{ field, header, width?, type?, options?, currency?, readOnly?, sortable? }`.
- `type` is `text`, `person`, `number`, `currency`, `date` or `status`. A `status` column needs `options` (`{ value, label?, tone? }`), and builds the filter tabs.
- Keep `data` a stable reference (state or a constant). The grid resets its rows when the `data` identity changes.
- Edits save on Enter, Tab or click-away. Numbers saved from an empty or invalid entry become `0`.
- Keys: arrows move, Enter or F2 edits, typing starts an edit, Escape cancels, Delete clears, Cmd/Ctrl+C copies, paste fills the cell.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `GridColumn[]` | Required | The schema. Each `field` must match a key of your rows. |
| `data` | `T[]` | Required | The row objects. |
| `onChange` | `(rows: T[]) => void` | - | Fires with the whole array after a cell is saved, pasted or cleared. |
| `title`, `description` | `string` | - | The heading above the grid. |
| `readOnly` | `boolean` | `false` | Locks every cell. |
| `tabs` | `boolean` | `true` | Filter tabs from the first `status` column. |
| `searchable` | `boolean` | `true` | Shows the search field. |
| `showExport` | `boolean` | `true` | Shows the CSV export button. It exports the rows currently shown. |
| `exportFileName` | `string` | slug of `title` | The CSV name, without the extension. |
| `density` | `"comfortable" \| "compact"` | `"comfortable"` | The row height. |
| `maxHeight` | `number` | - | Caps the height in px and scrolls past it with the header pinned. Without it the grid grows with its rows. |
| `showRowNumbers` | `boolean` | `true` | Shows the row number gutter. |

### GridColumn

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `field`, `header` | `string` | Required | The row key and the header text. |
| `type` | `"text" \| "person" \| "number" \| "currency" \| "date" \| "status"` | `"text"` | How the cell is drawn and edited. `person` adds a face on a stable colour. |
| `options` | `{ value: string; label?: string; tone?: "success" \| "warning" \| "danger" \| "info" \| "neutral" }[]` | - | The choices of a `status` column. |
| `currency` | `string` | `"USD"` | ISO code for a `currency` column. |
| `width` | `number` | `140` | Minimum width in px. Spare space is shared. |
| `readOnly`, `sortable` | `boolean` | `false`, `true` | Lock one column, or turn off its header sort. |

## Works with other components

- Use [Table](https://avaraui.com/docs/nextjs/table) for simple static tables.
- Pair it with [Toast](https://avaraui.com/docs/nextjs/toast) to confirm saves from `onChange`.
- Put it beside a [Chart](https://avaraui.com/docs/nextjs/chart) to edit the numbers behind it.

## What does Data Grid add over Data Table?

Data Grid is for editing. It has a cell cursor, keyboard editing, copy and paste, and typed cells. Data Table is for reading: pagination, row selection and batch actions. The two names follow the usual split in grid libraries, so a reader knows which one edits.

## How do I edit a cell?

Click it, then press `Enter` or `F2`, double-click it, or just start typing. `Enter` saves and moves down, `Tab` saves and moves right, `Escape` cancels. A status cell opens a list of its options.

## Can I copy and paste cells?

Yes. `Cmd/Ctrl+C` copies the active cell as plain text. Paste into a cell to fill it. Pasted text goes through the same parsing as typing, so a number column stores a number, and a status column only accepts one of its option values.

## How do the filter tabs work?

Add a `status` column with `options`. The grid builds an All tab plus one per option, with counts. Search and tabs combine, and both leave your `data` untouched. Set `tabs={false}` to hide them.

## Does it need a grid or animation library?

No. Motion uses the Web Animations API and CSS, the icons come from the shipped animated icon set, and nothing imports `next/*`. It works in Next.js and Vite.

---

Live previews and every example: https://avaraui.com/docs/nextjs/data-grid
