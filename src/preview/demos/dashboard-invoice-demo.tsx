"use client";

import {
  GroupedSidebar,
  GroupedSidebarProvider,
  GroupedSidebarTrigger,
  type GroupedSidebarGroup,
} from "@/components/custom/blocks/SidebarGroupedBlock";
import {
  CircleHelpIcon,
  LayoutGridIcon as SidebarDashboardIcon,
  LogOutIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";

import {
  InvoiceDashboard,
  type InvoiceDashboardData,
  type InvoiceLabels,
} from "@/components/custom/blocks/InvoiceDashboardBlock";
import {
  BellIcon,
  CoinsIcon,
  LayoutGridIcon,
  PencilIcon,
  ReceiptTextIcon,
  RefreshCwIcon,
  SettingsIcon,
  Share2Icon,
  Trash2Icon,
  WalletIcon,
  WandSparklesIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const FACES = ["https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg", "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg", "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg", "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg", "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg", "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg"];
const NAMES = ["Ana Watson", "Tom Hardy", "Mara Jade", "Leo Silva", "June Carter", "Sam Wilson"];

const THUMB =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='100' viewBox='0 0 160 100'><rect width='160' height='100' rx='4' fill='#fff'/><rect x='12' y='10' width='40' height='5' rx='2' fill='#ddd'/><rect x='100' y='10' width='48' height='8' rx='2' fill='#bbb'/><rect x='12' y='30' width='136' height='4' rx='2' fill='#eee'/><rect x='12' y='42' width='136' height='4' rx='2' fill='#eee'/><rect x='12' y='54' width='136' height='4' rx='2' fill='#eee'/><rect x='12' y='66' width='136' height='4' rx='2' fill='#eee'/><rect x='104' y='82' width='44' height='6' rx='2' fill='#ccc'/></svg>",
  );

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const series = (values: number[]) => MONTHS.map((label, i) => ({ label, value: values[i] }));

const DATA: InvoiceDashboardData = {
  brand: {
    name: "Brand",
    logo: <span className="inline-grid size-6 place-items-center rounded-md bg-primary text-[11px] font-bold text-primary-foreground">B</span>,
  },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "payment", label: "Payment" },
    { id: "invoice", label: "Invoice" },
    { id: "clients", label: "Clients" },
    { id: "report", label: "Report" },
    { id: "email", label: "Email" },
  ],
  user: { name: "Alex Morgan", image: FACES[0] },
  greeting: "Good Morning, Alex!",
  dateLine: "Thursday, 26 Jun 2025",
  stats: [
    { id: "paid", label: "Paid Invoices", value: 10890, icon: <CoinsIcon />, delta: 20, deltaCaption: "from last month" },
    { id: "due", label: "Due Invoices", value: 7880, icon: <WalletIcon />, delta: 20, deltaCaption: "from last month" },
    { id: "overdue", label: "Overdue Invoices", value: 4490, icon: <ReceiptTextIcon />, delta: -20, deltaCaption: "from last month" },
  ],
  collaborators: FACES.slice(0, 6).map((src: string, i: number) => ({ src, alt: NAMES[i], name: NAMES[i] })),
  balances: {
    title: "Current Balances",
    deltaCaption: "from last month",
    currencies: [
      { code: "USD", total: 15890, delta: 20, series: series([9000, 6500, 17000, 19500, 6500, 10890]), average: 10890, activeIndex: 5 },
      { code: "IDR", total: 12400, delta: 12, series: series([7000, 8000, 11000, 13000, 9000, 12400]), average: 9000, activeIndex: 5 },
      { code: "EUR", total: 14210, delta: 8, series: series([8000, 9000, 12000, 15000, 7000, 14210]), average: 10000, activeIndex: 5 },
      { code: "USG", total: 9300, delta: -4, series: series([5000, 6000, 8000, 9500, 7000, 9300]), average: 7000, activeIndex: 5 },
      { code: "GBP", total: 11120, delta: 6, series: series([6000, 7500, 9000, 12000, 8000, 11120]), average: 8500, activeIndex: 5 },
    ],
  },
  reminders: {
    title: "Email Reminders",
    items: [
      {
        id: "r1",
        name: NAMES[0],
        email: "ana@example.com",
        image: FACES[0],
        message: "Expenses incurred during the business visit to Madrid covered airfare, accommodation for two nights, and regional transport.",
        timeLabel: "1 hours ago",
        unread: false,
      },
      { id: "r2", name: NAMES[1], email: "tom@example.com", image: FACES[1], message: "Invoice #INV-089 is due in three days.", timeLabel: "3 hours ago", unread: true },
      { id: "r3", name: NAMES[2], email: "mara@example.com", image: FACES[2], message: "Please confirm the revised amount for June.", timeLabel: "Yesterday", unread: true },
    ],
  },
  generator: {
    title: "Invoice Generator",
    maxWords: 200,
    tabs: [
      { id: "prompt", label: "Generate by prompt", kind: "prompt", placeholder: "Describe your invoice with AI" },
      { id: "file", label: "Generate by file", kind: "file", placeholder: "Drop a file or" },
    ],
  },
  templates: {
    title: "Invoices Template",
    items: [
      { id: "t1", title: "Simple Invoices", usage: "used by 1000 user", imageSrc: THUMB, imageAlt: "Simple invoice template" },
      { id: "t2", title: "Creative Invoices", usage: "used by 800 user", imageSrc: THUMB, imageAlt: "Creative invoice template" },
    ],
  },
  invoices: {
    title: "All Invoices",
    columns: { number: "Invoice ID", client: "Client", date: "Date", amount: "Total Amount", status: "Status", action: "Action" },
    clients: [
      { value: "c1", label: NAMES[2] },
      { value: "c2", label: NAMES[0] },
      { value: "c3", label: NAMES[3] },
    ],
    statuses: [
      { value: "due", label: "Due" },
      { value: "paid", label: "Paid" },
      { value: "overdue", label: "Overdue" },
    ],
    dates: [
      { value: "2025-06-27", label: "27 Jun, 2025" },
      { value: "2025-06-20", label: "20 Jun, 2025" },
    ],
    rows: [
      { id: "i1", number: "#INV-091", client: { id: "c1", name: NAMES[2], image: FACES[2] }, date: "2025-06-27", amount: 12, status: "due", statusLabel: "Due" },
      { id: "i2", number: "#INV-089", client: { id: "c2", name: NAMES[0], image: FACES[0] }, date: "2025-06-27", amount: 12, status: "paid", statusLabel: "Paid" },
      { id: "i3", number: "#INV-087", client: { id: "c3", name: NAMES[3], image: FACES[3] }, date: "2025-06-20", amount: 240, status: "overdue", statusLabel: "Overdue" },
    ],
  },
};

const LABELS: InvoiceLabels = {
  navigation: "Main navigation",
  openMenu: "Open menu",
  search: "Search",
  settings: "Settings",
  notifications: "Notifications",
  profile: "Your profile",
  dateRange: "Date range",
  more: "More",
  openDetails: "Open details",
  seeDetail: "See Detail",
  expand: "Show message",
  generate: "Generate Invoice",
  wordsSuffix: "words",
  chooseFile: "Choose file",
  useTemplate: "Use template",
  allClients: "All Client",
  allStatuses: "All Status",
  allDates: "All Date",
  filterClient: "Filter by client",
  filterStatus: "Filter by status",
  filterDate: "Filter by date",
  selectAll: "Select all invoices",
  selectRow: "Select invoice",
  edit: "Edit",
  remove: "Delete",
  emptyInvoices: "No invoices match.",
  balanceChart: "Balance by month",
  createTitle: "New invoice",
  createDescription: "Add a client and an amount.",
  createClient: "Client",
  createAmount: "Amount",
  createSubmit: "Create",
  createCancel: "Cancel",
  views: "Change layout",
  share: "Share",
  refresh: "Refresh",
  add: "New invoice",
};

const SIDEBAR_GROUPS: GroupedSidebarGroup[] = [
  {
    id: "main",
    label: "Main menu",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <SidebarDashboardIcon /> },
      { id: "invoices", label: "Invoices", icon: <ReceiptTextIcon />, badge: "8" },
      { id: "clients", label: "Clients", icon: <UsersIcon /> },
      { id: "payments", label: "Payments", icon: <CoinsIcon /> },
    ],
  },
  {
    id: "general",
    label: "General",
    items: [
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
      { id: "help", label: "Help desk", icon: <CircleHelpIcon /> },
      { id: "logout", label: "Log out", icon: <LogOutIcon /> },
    ],
  },
];

export default function DashboardInvoiceDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <GroupedSidebarProvider className="overflow-hidden rounded-[1.4rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <GroupedSidebar
            variant="solid"
            groups={SIDEBAR_GROUPS}
            defaultActiveId="invoices"
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
            brand={{
              name: "Invoicely",
              logo: (
                <span className="grid size-[22px] place-items-center rounded-md bg-primary text-primary-foreground [&_svg]:size-3.5">
                  <ReceiptTextIcon animated={false} />
                </span>
              ),
            }}
          />
          <InvoiceDashboard
            data={DATA}
            labels={LABELS}
            locale="en-US"
            unreadNotifications
            defaultRange={{ from: "2025-06-01", to: "2025-06-26" }}
            icons={{
              settings: <SettingsIcon />,
              notifications: <BellIcon />,
              views: <LayoutGridIcon />,
              share: <Share2Icon />,
              refresh: <RefreshCwIcon />,
              edit: <PencilIcon />,
              remove: <Trash2Icon />,
              generate: <WandSparklesIcon />,
            }}
            leading={<GroupedSidebarTrigger label="Open menu" />}
          />
        </GroupedSidebarProvider>
      </div>
    </div>
  );
}
