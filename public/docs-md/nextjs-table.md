---
title: "Shadcn Table"
description: "A shadcn table with sliding-pill tabs, search, sorting, paging, a Columns menu, CSV export and row selection, softly blurred in. Free shadcn/ui Table component."
url: https://avaraui.com/docs/nextjs/table
---

# Shadcn Table

A shadcn table with sliding-pill tabs, search, sorting, paging, a Columns menu, CSV export and row selection, softly blurred in.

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

Filter by status, search, sort a column, hide columns, export all, filtered or selected rows, act from the row menu, and tick rows to raise a popup with bulk actions.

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
  Table,
  TableAction,
  TableBadge,
  type TableBadgeTone,
  type TableColumn,
  TableMenu,
  TableNotice,
  TablePerson,
  type TableTab,
  downloadCsv,
} from "@/components/custom/blocks/TableBlock";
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

const tabs: TableTab<Member>[] = [
  { value: "all", label: "All" },
  { value: "active", label: "Active", match: (row) => row.status === "active" },
  { value: "invited", label: "Invited", match: (row) => row.status === "invited" },
  { value: "suspended", label: "Suspended", match: (row) => row.status === "suspended" },
];

export default function TableDemo() {
  const [members, setMembers] = useState(MEMBERS);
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

  const columns = useMemo<TableColumn<Member>[]>(
    () => [
      {
        key: "person",
        header: "Member",
        sort: (row) => row.person.name,
        exportValue: (row) => row.person.name,
        cell: (row) => <TablePerson name={row.person.name} detail={row.person.email} image={row.person.image} />,
      },
      { key: "email", label: "Email", header: "Email", exportValue: (row) => row.person.email, cell: (row) => <span className="text-muted-foreground">{row.person.email}</span> },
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
        hideable: false,
        align: "right",
        cell: (row) => (
          <TableMenu
            aria-label={`Actions for ${row.person.name}`}
            icon={<EllipsisIcon className="size-4" />}
            className="bg-transparent text-muted-foreground hover:text-foreground"
            items={[
              {
                label: "Copy email",
                icon: <CopyIcon className="size-4" />,
                onSelect: () => void navigator.clipboard?.writeText(row.person.email),
              },
              row.status === "suspended"
                ? { label: "Reactivate", icon: <PlayIcon className="size-4" />, onSelect: () => toggleSuspended(row.id) }
                : { label: "Suspend", icon: <PauseIcon className="size-4" />, onSelect: () => toggleSuspended(row.id) },
              {
                label: "Remove",
                danger: true,
                separated: true,
                icon: <Trash2Icon className="size-4" />,
                onSelect: () => remove([row.id]),
              },
            ]}
          />
        ),
      },
    ],
    [],
  );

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
          rows={members}
          columns={columns}
          tabs={tabs}
          searchable
          searchPlaceholder="Search members"
          exportable
          exportFileName="team-members"
          columnToggle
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
                    selected.map((row) => [row.person.name, row.person.email, row.role, row.status, row.mrr]),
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
                    ids: selected.map((row) => row.id),
                    people: selected.map((row) => ({ name: row.person.name, email: row.person.email, image: row.person.image })),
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

## About Shadcn Table

**What it is.** `Table` takes `rows` and `columns` and returns a finished table: filter tabs with live counts, a search field, sortable headers, a Columns menu, CSV export, a row highlight that glides under the pointer, checkboxes with a popup of bulk actions, and a pager. State lives inside it, so a working table is one component and two arrays.

**How it is built.** It renders a native `<table>` with `aria-sort`, `aria-selected` and labelled controls. The tabs and page numbers share one sliding pill, rows and cells blur in with a short stagger whenever the page, tab or sort changes, and reduced motion shows the end state at once. Colours come from your theme tokens.

**When to use it.** Reach for it when people scan, filter and act on a list of records. Use [Data Table](https://avaraui.com/docs/nextjs/data-table) when you need multi-select filters, expandable rows or server-side paging, [Data Grid](https://avaraui.com/docs/nextjs/data-grid) when they edit values in place, and a plain `<table>` when you need an arrangement `Table` does not offer.

## For AI agents

**When to use**

- Read-only record lists with filter tabs, search, sorting, paging, column visibility, CSV export and row selection
- Any API shape: `cell` receives the whole row, so nested fields need no mapping

**When not to use**

- Spreadsheet-style cell editing: use [Data Grid](https://avaraui.com/docs/nextjs/data-grid)
- Server-side sorting, filtering or paging, multi-select filters or expandable rows: use [Data Table](https://avaraui.com/docs/nextjs/data-table)

**Agent notes**

- Named exports from `@/components/custom/blocks/TableBlock`: `Table`, `TablePerson`, `TableBadge`, `TableAction`, `TableMenu`, `downloadCsv`
- Bulk Delete in the examples asks first: it opens a [Dialog](https://avaraui.com/docs/nextjs/dialog) whose confirm button is the liquid fill button from [Action Buttons](https://avaraui.com/docs/nextjs/action-buttons) (`LiquidFillButton`, installed with the `liquid-fill-button` item). When it has poured "Deleted" the rows are removed and a `TableNotice` offers Undo (pass it as `overlay`). Removed rows fade out and the rows below slide up; this is built in (`useRowExit`), so just remove the row from your data.
- `exportable` adds an Export menu (all, filtered or selected rows) and `columnToggle` a Columns menu. Give a column `exportValue` when its cell is not plain text, and `hideable: false` for an actions column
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
| `selectionActions` | `(selected, clear) => ReactNode` | — | Buttons in the popup that floats up at the bottom once rows are selected. |
| `overlay` | `ReactNode` | — | Floating popup content after the selection bar, such as a `TableNotice` with Undo. |
| `onSelectionChange` | `(selected: T[]) => void` | — | Fires with the selected rows. |
| `exportable` | `boolean` | `false` | Export menu: all rows, the rows left after search and tabs, or the selected rows, as CSV. |
| `exportFileName` | `string` | `"table"` | CSV file name, without the extension. |
| `columnToggle` | `boolean` | `false` | Columns menu that shows and hides columns. |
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
| `label` | `string` | Name in the Columns menu and the CSV header. Defaults to `header` when that is text. |
| `exportValue` | `(row) => string \| number` | What the CSV holds for this column. Defaults to the `key` field; a column with neither is left out. |
| `hideable` | `boolean` | `false` keeps the column out of the Columns menu. |

### Cell helpers

| Component | Props | Renders |
| --- | --- | --- |
| `TablePerson` | `name`, `detail`, `image` | Avatar, name and a muted second line. Without `image` the initials sit on a colour that stays the same for that name. |
| `TableBadge` | `tone`: neutral, success, warning, danger, info | A status pill with a tone dot. |
| `TableAction` | `icon`, `danger`, `primary`, button props | A round button. Icon only is a circle; with children it is a pill. |
| `TableMenu` | `items`, `icon`, `title`, `align` | A button that opens a menu. Items take `label`, `icon`, `onSelect`, `danger`, `disabled`, `checked`, `separated`, `hint`. Use it for row actions. |
| `downloadCsv` | `(fileName, header, rows)` | Downloads a CSV. Text starting with `=`, `+`, `-` or `@` is quoted so a spreadsheet never runs it as a formula. |

## Works with other components

- Put [Avatar Stack](https://avaraui.com/docs/nextjs/avatar-stack) or [Verify Badge](https://avaraui.com/docs/nextjs/verify-badge) inside a cell.
- Open a [Dialog](https://avaraui.com/docs/nextjs/dialog) from a row action to confirm a delete.
- Show a [Skeleton](https://avaraui.com/docs/nextjs/skeleton) of the same shape while the rows load.
- Pair it with [Date Range Picker](https://avaraui.com/docs/nextjs/date-range-picker) in `actions` to filter by period.

## Is Table the same as Data Table?

No. `Table` is the small one: rows and columns in, filter tabs, search, sorting, paging, export and selection out, with no dependency. [Data Table](https://avaraui.com/docs/nextjs/data-table) is built on TanStack Table v9 and adds multi-select filters, expandable rows and a server mode.

## How do I make a column sortable?

Set `sort: true` on the column to sort by its `key` field, or give it a function such as `sort: (row) => row.person.name` when the value is nested or computed. Clicking the header cycles ascending, descending and off.

## How do I filter with tabs?

Pass `tabs` with a `match` function for each one, such as `match: (row) => row.status === "active"`. A tab with no `match` shows every row. Each tab's count follows the search box.

## How do I act on selected rows?

Add `selectable`, then return buttons from `selectionActions`. They appear in a popup that floats up at the bottom of the table while rows are ticked, and the popup receives the selected rows and a `clear` function. Use `onSelectionChange` when you need the selection elsewhere.

## How do I export all rows, not only the selection?

Set `exportable`. The Export menu offers every row, the rows left after search and tabs (shown when they differ), and the selected rows, each as a CSV. Give a column `exportValue` when its cell is not plain text, such as a person with an avatar.

## Can I sort and page on the server?

Not with `Table`, which sorts, searches and pages the rows you hand it. For a server that does that work, use [Data Table](https://avaraui.com/docs/nextjs/data-table) with `query` and `onQueryChange`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/table
