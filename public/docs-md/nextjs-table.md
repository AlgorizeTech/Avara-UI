---
title: "Shadcn Table"
description: "A shadcn table with sliding-pill tabs, search, sorting, paging and row selection, softly blurred in. Free shadcn/ui Table component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/table
---

# Shadcn Table

A shadcn table with sliding-pill tabs, search, sorting, paging and row selection, softly blurred in.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/table.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/table
```

## Team members

Filter by status, search, sort a column, tick rows for the batch bar and page through 14 people.

```tsx
"use client";

import { Table, TableAction, TableBadge, type TableBadgeTone, type TableColumn, TablePerson, type TableTab } from "@/components/custom/blocks/TableBlock";
import { PenLineIcon, PlusIcon, Trash2Icon, DownloadIcon } from "@/components/custom/ui/animated-icons";

type Status = "active" | "invited" | "suspended";

interface Member {
  id: string;
  // Nested on purpose: cells read whatever shape your API returns.
  person: { name: string; email: string; image?: string };
  role: string;
  status: Status;
  seats: number;
  mrr: number;
}

const photo = (path: string) =>
  `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/${path}`;

const MEMBERS: Member[] = [
  { id: "m1", person: { name: "Amara Okafor", email: "amara@northwind.io", image: photo("v1790145139/pexels-photo-1036623-1790145143487.jpg") }, role: "Owner", status: "active", seats: 24, mrr: 4820 },
  { id: "m2", person: { name: "Liam Chen", email: "liam@lumen.studio", image: photo("v1790145142/pexels-photo-2043590-1790145143488.jpg") }, role: "Admin", status: "active", seats: 12, mrr: 2160 },
  { id: "m3", person: { name: "Sofia Marin", email: "sofia@acme.io", image: photo("v1790145139/pexels-photo-1587009-1790145143488.jpg") }, role: "Billing", status: "invited", seats: 0, mrr: 0 },
  { id: "m4", person: { name: "Noah Williams", email: "noah@fabrikam.co", image: photo("v1790145139/pexels-photo-3775534-1790145143488.jpg") }, role: "Developer", status: "active", seats: 8, mrr: 1290 },
  { id: "m5", person: { name: "Priya Raman", email: "priya@tailspin.dev", image: photo("v1790082180/pexels-photo-1520760-1790082180553.jpg") }, role: "Designer", status: "suspended", seats: 5, mrr: 740 },
  { id: "m6", person: { name: "Mateo Silva", email: "mateo@contoso.com", image: photo("v1790145141/pexels-photo-6311475-1790145143489.jpg") }, role: "Developer", status: "active", seats: 16, mrr: 3080 },
  { id: "m7", person: { name: "Hana Kobayashi", email: "hana@proseware.jp" }, role: "Admin", status: "active", seats: 9, mrr: 1875 },
  { id: "m8", person: { name: "Oliver Grant", email: "oliver@litware.io" }, role: "Viewer", status: "invited", seats: 0, mrr: 0 },
  { id: "m9", person: { name: "Zainab Bello", email: "zainab@wideworld.ng" }, role: "Developer", status: "active", seats: 21, mrr: 5610 },
  { id: "m10", person: { name: "Lucas Meyer", email: "lucas@adventure.de" }, role: "Designer", status: "suspended", seats: 3, mrr: 450 },
  { id: "m11", person: { name: "Isla Murray", email: "isla@lucerne.co.uk" }, role: "Billing", status: "active", seats: 6, mrr: 960 },
  { id: "m12", person: { name: "Kenji Aoki", email: "kenji@northwind.io" }, role: "Viewer", status: "active", seats: 2, mrr: 320 },
  { id: "m13", person: { name: "Camila Duarte", email: "camila@lumen.studio" }, role: "Developer", status: "invited", seats: 0, mrr: 0 },
  { id: "m14", person: { name: "Ethan Brooks", email: "ethan@acme.io" }, role: "Admin", status: "active", seats: 11, mrr: 2240 },
];

const TONE: Record<Status, TableBadgeTone> = {
  active: "success",
  invited: "warning",
  suspended: "danger",
};

const money = (value: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value);

const columns: TableColumn<Member>[] = [
  {
    key: "person",
    header: "Member",
    sort: (row) => row.person.name,
    cell: (row) => <TablePerson name={row.person.name} detail={row.person.email} image={row.person.image} />,
  },
  { key: "role", header: "Role", sort: true, cell: (row) => <span className="text-muted-foreground">{row.role}</span> },
  {
    key: "status",
    header: "Status",
    sort: true,
    cell: (row) => <TableBadge tone={TONE[row.status]}>{row.status[0].toUpperCase() + row.status.slice(1)}</TableBadge>,
  },
  { key: "seats", header: "Seats", align: "right", sort: true },
  {
    key: "mrr",
    header: "MRR",
    align: "right",
    sort: true,
    cell: (row) => <span className="font-medium text-foreground">{money(row.mrr)}</span>,
  },
  {
    key: "actions",
    header: <span className="sr-only">Actions</span>,
    align: "right",
    cell: (row) => (
      <TableAction
        aria-label={`Edit ${row.person.name}`}
        icon={<PenLineIcon className="size-4" />}
        className="bg-transparent text-muted-foreground hover:text-foreground"
      />
    ),
  },
];

const tabs: TableTab<Member>[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active", match: (row) => row.status === "active" },
  { value: "invited", label: "Invited", match: (row) => row.status === "invited" },
  { value: "suspended", label: "Suspended", match: (row) => row.status === "suspended" },
];

export default function TableDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <Table
          title="Team members"
          description="Everyone with access to this workspace."
          actions={
            <TableAction primary icon={<PlusIcon className="size-4" />}>
              Invite member
            </TableAction>
          }
          rows={MEMBERS}
          columns={columns}
          tabs={tabs}
          searchable
          searchPlaceholder="Search members"
          selectable
          pageSize={6}
          selectionActions={(selected) => (
            <>
              <TableAction icon={<DownloadIcon className="size-4" />}>Export {selected.length}</TableAction>
              <TableAction danger icon={<Trash2Icon className="size-4" />}>
                Remove
              </TableAction>
            </>
          )}
        />
      </div>
    </div>
  );
}
```

## About Shadcn Table

**What it is.** `Table` takes `rows` and `columns` and returns a finished data table: filter tabs with live counts, a search field, sortable headers, a row highlight that glides under the pointer, checkboxes with a batch bar, and a pager. State lives inside it, so a working table is one component and two arrays.

**How it is built.** It renders a native `<table>` with `aria-sort`, `aria-selected` and labelled controls. The tabs and page numbers share one sliding pill, rows and cells blur in with a short stagger whenever the page, tab or sort changes, and reduced motion shows the end state at once. Colours come from your theme tokens.

**When to use it.** Reach for it when people scan, filter and act on a list of records. Use [Data Grid](https://avaraui.com/docs/nextjs/data-grid) when they edit values in place, and a plain `<table>` when you need an arrangement `Table` does not offer.

## For AI agents

**When to use**

- Read-only record lists with filter tabs, search, sorting, paging and row selection
- Any API shape: `cell` receives the whole row, so nested fields need no mapping

**When not to use**

- Spreadsheet-style cell editing: use [Data Grid](https://avaraui.com/docs/nextjs/data-grid)
- Server-side sorting or paging: render your own `<table>`, or hand `Table` one page of rows with `pageSize={0}`

**Agent notes**

- Named exports from `@/components/custom/blocks/TableBlock`: `Table`, `TablePerson`, `TableBadge`, `TableAction`
- `columns` is stable config: define it outside the component, or memoise it
- Sorting, search, tab and page state are internal; read selection with `onSelectionChange`
- `sort` on a column is `true` (sort by its `key` field) or a function returning the value to sort by

## Props Reference

### `Table`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `T[]` | — | The records to show. |
| `columns` | `TableColumn<T>[]` | — | One entry per column. |
| `getRowId` | `(row, index) => string` | `row.id` | Stable id used for selection and row animation. |
| `title`, `description` | `ReactNode` | — | Heading block at the top left. |
| `actions` | `ReactNode` | — | Controls at the top right. |
| `tabs` | `TableTab<T>[]` | — | Filter tabs. `match` keeps a row; leave it out for an All tab. Counts follow the search. |
| `searchable` | `boolean` | `false` | Search field. Matches any text in the row, including nested fields. |
| `searchPlaceholder` | `string` | `"Search"` | Placeholder and accessible name of the field. |
| `pageSize` | `number` | `8` | Rows per page. `0` shows every row and hides the pager. |
| `selectable` | `boolean` | `false` | Checkbox column and a header checkbox for the current page. |
| `selectionActions` | `(selected, clear) => ReactNode` | — | Buttons in the bar that appears once rows are selected. |
| `onSelectionChange` | `(selected: T[]) => void` | — | Fires with the selected rows. |
| `empty` | `ReactNode` | `"No results match."` | Shown when nothing matches. |
| `label` | `string` | — | Accessible name when there is no `title`. |

### `TableColumn`

| Field | Type | Description |
| --- | --- | --- |
| `key` | `string` | Unique id, and the row field read by default for the cell and for sorting. |
| `header` | `ReactNode` | Column heading. |
| `cell` | `(row) => ReactNode` | Custom cell. Defaults to the `key` field. |
| `sort` | `boolean \| (row) => string \| number` | Makes the header sortable. A function returns the value to sort by. |
| `align` | `"left" \| "center" \| "right"` | Aligns the heading and cells. Numbers read best on the right. |
| `className` | `string` | Extra classes for the heading and every cell. |

### Cell helpers

| Component | Props | Renders |
| --- | --- | --- |
| `TablePerson` | `name`, `detail`, `image` | Avatar, name and a muted second line. Without `image` the initials sit on a colour that stays the same for that name. |
| `TableBadge` | `tone`: neutral, success, warning, danger, info | A status pill with a tone dot. |
| `TableAction` | `icon`, `danger`, button props | A round button. Icon only is a circle; with children it is a pill. |

## Works with other components

- Put [Avatar Stack](https://avaraui.com/docs/nextjs/avatar-stack) or [Verify Badge](https://avaraui.com/docs/nextjs/verify-badge) inside a cell.
- Open a [Dialog](https://avaraui.com/docs/nextjs/dialog) from a row action to confirm a delete.
- Show a [Skeleton](https://avaraui.com/docs/nextjs/skeleton) of the same shape while the rows load.
- Pair it with [Date Range Picker](https://avaraui.com/docs/nextjs/date-range-picker) in `actions` to filter by period.

## Is Table the same as a data table?

Yes. `Table` is the data table: one component that takes rows and columns and brings search, filter tabs, sorting, paging and selection with it.

## How do I make a column sortable?

Set `sort: true` on the column to sort by its `key` field, or give it a function such as `sort: (row) => row.person.name` when the value is nested or computed. Clicking the header cycles ascending, descending and off.

## How do I filter with tabs?

Pass `tabs` with a `match` function for each one, such as `match: (row) => row.status === "active"`. A tab with no `match` shows every row. Each tab's count follows the search box.

## How do I act on selected rows?

Add `selectable`, then return buttons from `selectionActions`. It receives the selected rows and a `clear` function. Use `onSelectionChange` when you need the selection elsewhere.

## Can I page on the server?

Pass the current page of rows with `pageSize={0}` so `Table` does not page again, and render your own pager below it. Sorting and search still run on the rows you pass.

---

Live previews and every example: https://avaraui.com/docs/nextjs/table
