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
