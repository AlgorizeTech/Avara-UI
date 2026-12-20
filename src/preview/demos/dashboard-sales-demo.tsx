"use client";

import {
  SalesDashboard,
  type SalesDashboardData,
  type SalesLabels,
} from "@/components/custom/blocks/SalesDashboardBlock";
import {
  IndicatorSidebar,
  IndicatorSidebarProvider,
  IndicatorSidebarTrigger,
  type IndicatorSidebarGroup,
} from "@/components/custom/blocks/SidebarIndicatorBlock";
import {
  ArrowUpRightIcon,
  BellIcon,
  CircleHelpIcon,
  DownloadIcon,
  FunnelIcon,
  LayoutGridIcon,
  MessageCircleIcon,
  PackageIcon,
  RocketIcon,
  SettingsIcon,
  ShoppingBagIcon,
  UserIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const GROUPS: IndicatorSidebarGroup[] = [
  {
    id: "main",
    label: "Main Menu",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <LayoutGridIcon /> },
      { id: "products", label: "Products", icon: <PackageIcon /> },
      { id: "order", label: "Order", icon: <ShoppingBagIcon /> },
      { id: "customers", label: "Customers", icon: <UsersIcon /> },
      { id: "chat", label: "Chat", icon: <MessageCircleIcon />, badge: "16" },
    ],
  },
  {
    id: "other",
    label: "Other",
    items: [
      { id: "account", label: "Account", icon: <UserIcon /> },
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
      { id: "help", label: "Help Center", icon: <CircleHelpIcon /> },
    ],
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_VALUES = [8000, 11000, 15000, 19000, 26000, 28500, 25000, 21000, 14000, 20500, 12000, 7000];

const DATA: SalesDashboardData = {
  title: "Dashboard",
  subtitle: "Welcome to Analysis dashboard",
  topActions: [{ id: "notifications", label: "Notifications", icon: <BellIcon />, dot: true }],
  kpis: [
    { id: "revenue", label: "Gross Revenue", value: 3541.09, caption: "From Dec 01, 2024 - Jan 30, 2025" },
    { id: "average", label: "Avg. Order Value", value: 87.29, caption: "From Dec 01, 2024 - Jan 30, 2025" },
    { id: "orders", label: "Total Order", value: 401.09, caption: "From Dec 01, 2024 - Jan 30, 2025" },
  ],
  activity: {
    title: "Transaction Activity",
    total: 3541.09,
    periods: [
      { value: "year", label: "This Years" },
      { value: "quarter", label: "This Quarter" },
      { value: "month", label: "This Month" },
    ],
    series: MONTHS.map((label, i) => ({ label, value: MONTH_VALUES[i] })),
    average: 25300,
    activeIndex: 6,
    legend: [
      { label: "Total Transaction", tone: "primary" },
      { label: "Success Transaction", tone: "muted" },
    ],
  },
  performance: {
    title: "Sale Performance",
    value: 76,
    secondary: 6,
    caption: "Since yesterday",
    legend: [
      { label: "Total Saler perday", tone: "primary" },
      { label: "Average Sale", tone: "tint" },
    ],
  },
  users: {
    title: "Active User",
    values: [
      [0, 0, 0, 3, 0, 0, 0, 0, 0],
      [0, 1, 1, 3, 1, 0, 1, 0, 1],
      [1, 1, 2, 4, 3, 4, 2, 1, 0],
      [0, 1, 1, 2, 3, 1, 0, 0, 0],
      [0, 0, 0, 3, 0, 0, 0, 0, 0],
    ],
  },
  transactions: {
    title: "Recent Transaction",
    columns: { reference: "ID Product", product: "Product", sales: "Sales", amount: "Amount", status: "Status" },
    filters: [
      { value: "success", label: "Success" },
      { value: "pending", label: "Pending" },
      { value: "failed", label: "Failed" },
    ],
    rows: [
      { id: "1", reference: "#847-392", product: "Vintage T-shirt", sales: 11, amount: 440.03, status: "success", statusLabel: "Success" },
      { id: "2", reference: "#732-293", product: "Black T-shirt", sales: 3, amount: 80, status: "pending", statusLabel: "Pending" },
      { id: "3", reference: "#732-328", product: "White Polo", sales: 4, amount: 102.03, status: "success", statusLabel: "Success" },
    ],
  },
};

const LABELS: SalesLabels = {
  export: "Export",
  dateRange: "Date range",
  rangeCaption: "From {from} - {to}",
  filter: "Filter",
  period: "Period",
  selectAll: "Select all rows",
  selectRow: "Select row",
  openDetails: "Open details",
  emptyTransactions: "No transactions match.",
  activityLabel: "Transactions by month",
  gaugeLabel: "Sale performance",
  usersLabel: "Active users by day and hour",
  averagePrefix: "Avg.",
};

export default function DashboardSalesDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <IndicatorSidebarProvider className="overflow-hidden rounded-[1.4rem] bg-card">
          <IndicatorSidebar
            groups={GROUPS}
            defaultActiveId="dashboard"
            brand={{ name: "Brand", logo: <span className="inline-grid size-5 place-items-center rounded-md bg-foreground text-[10px] font-bold text-background">B</span> }}
            promo={{
              title: "Start Premium Service",
              actionLabel: "Upgrade Now",
              icon: <RocketIcon />,
              actionIcon: <ArrowUpRightIcon />,
            }}
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
          />
          <SalesDashboard
            data={DATA}
            labels={LABELS}
            locale="en-US"
            defaultRange={{ from: "2024-12-01", to: "2025-01-30" }}
            exportIcon={<DownloadIcon />}
            filterIcon={<FunnelIcon />}
            leading={<IndicatorSidebarTrigger label="Open menu" className="bg-card" />}
          />
        </IndicatorSidebarProvider>
      </div>
    </div>
  );
}
