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
