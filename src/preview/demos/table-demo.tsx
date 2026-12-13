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
