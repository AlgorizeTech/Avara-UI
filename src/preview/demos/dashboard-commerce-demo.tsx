"use client";

import {
  IndicatorSidebar,
  IndicatorSidebarProvider,
  IndicatorSidebarTrigger,
  type IndicatorSidebarGroup,
} from "@/components/custom/blocks/SidebarIndicatorBlock";
import {
  CircleHelpIcon,
  LayoutGridIcon,
  MessageCircleIcon,
  PackageIcon,
  SettingsIcon,
  ShoppingBagIcon,
} from "@/components/custom/ui/animated-icons";

import {
  CommerceDashboard,
  type CommerceDashboardData,
  type CommerceLabels,
} from "@/components/custom/blocks/CommerceDashboardBlock";
import {
  ChartLineIcon,
  CoinsIcon,
  RotateCcwIcon,
  UsersIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const FACE =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg";

const thumb = (fill: string) =>
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><rect width='64' height='64' rx='10' fill='#f1f1ef'/><rect x='18' y='14' width='28' height='36' rx='7' fill='${fill}'/><rect x='24' y='22' width='16' height='10' rx='3' fill='#fff' fill-opacity='.55'/></svg>`,
  );

const MONTHS = ["May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const REVENUE = [38000, 52000, 41000, 30000, 49000, 83000, 47000, 36000];
const SALES = [61200, 75400, 68100, 52300, 73940, 91200, 70800, 59900];

const DATA: CommerceDashboardData = {
  brand: {
    name: "Brand",
    logo: <span className="inline-grid size-6 place-items-center rounded-md bg-foreground text-[11px] font-bold text-background">B</span>,
  },
  nav: [
    { id: "dashboard", label: "Dashboard" },
    { id: "sales", label: "Sales" },
    { id: "customers", label: "Customers" },
    { id: "reports", label: "Reports" },
    { id: "orders", label: "Orders" },
  ],
  user: { name: "Alex Morgan", role: "Admin", image: FACE },
  greeting: "Welcome, Alex",
  greetingEmoji: <span aria-hidden>👋</span>,
  subtitle: "An overview of customer insights, sales performance, and revenue analytics.",
  stats: [
    { id: "sales", label: "Total Sales", value: 12485, kind: "number", icon: <ChartLineIcon />, delta: 3.1, deltaCaption: "vs Last Week" },
    { id: "revenue", label: "Total Revenue", value: 68837, kind: "money", icon: <CoinsIcon />, delta: 2.4, deltaCaption: "vs Last Week" },
    { id: "customers", label: "Active Customers", value: 4263, kind: "number", icon: <UsersIcon />, delta: 1.8, deltaCaption: "New Customers" },
    { id: "refunds", label: "Refund Requests", value: 187, kind: "number", icon: <RotateCcwIcon />, delta: -0.6, deltaCaption: "vs Last Week" },
  ],
  profit: {
    title: "Total Profit Overview",
    total: 98643.24,
    delta: 8.4,
    legend: { sales: "Total Sales", revenue: "Total Revenue" },
    activeIndex: 4,
    series: MONTHS.map((label, i) => ({ label, fullLabel: `${label} 2026`, value: REVENUE[i], sales: SALES[i] })),
  },
  success: {
    title: "Success Rate",
    value: 72.5,
    caption: "Sales Growth",
    stats: [
      { id: "number", label: "Sales Number", value: 2543, kind: "number", icon: <ChartLineIcon />, delta: 4.2, deltaCaption: "" },
      { id: "revenue", label: "Total Revenue", value: 31400, kind: "money", icon: <WalletIcon />, delta: 5.1, deltaCaption: "" },
    ],
  },
  orders: {
    title: "Recent Orders",
    subtitle: "Keep track of all orders here",
    columns: { number: "Order ID", product: "Product Name", customer: "Customer", date: "Date", payment: "Payment", amount: "Amount", status: "Status", action: "Action" },
    categories: [
      { value: "wearables", label: "Wearables" },
      { value: "home", label: "Home Office" },
      { value: "audio", label: "Audio" },
    ],
    statuses: [
      { value: "completed", label: "Completed" },
      { value: "pending", label: "Pending" },
      { value: "cancelled", label: "Cancelled" },
    ],
    rows: [
      { id: "o1", number: "#10248", product: { name: "Smartwatch Pro X", imageSrc: thumb("#e11d48"), extra: "+3 other products" }, customer: "Shakil Ahmed", date: "2026-01-21", payment: "Mastercard", amount: 299, category: "wearables", status: "completed", statusLabel: "Completed" },
      { id: "o2", number: "#10246", product: { name: "Office Chair Deluxe", imageSrc: thumb("#3f3f46") }, customer: "Arafat Hossain", date: "2026-01-21", payment: "Visa", amount: 450, category: "home", status: "pending", statusLabel: "Pending" },
      { id: "o3", number: "#10247", product: { name: "Laptop Stand Ergonomic", imageSrc: thumb("#a1a1aa") }, customer: "Nusrat Jahan", date: "2026-01-22", payment: "PayPal", amount: 89.5, category: "home", status: "completed", statusLabel: "Completed" },
      { id: "o4", number: "#10245", product: { name: "Wireless Earbuds Max", imageSrc: thumb("#27272a"), extra: "+2 other products" }, customer: "Tania Akter", date: "2026-01-22", payment: "Mastercard", amount: 120, category: "audio", status: "cancelled", statusLabel: "Cancelled" },
    ],
  },
  sales: {
    title: "Sales Overview",
    segments: [
      { id: "organic", label: "Organic", value: 40.78 },
      { id: "referral", label: "Referral", value: 28.24 },
      { id: "direct", label: "Direct", value: 21.16 },
    ],
    columns: { product: "Product Name", percent: "Percent", earnings: "Earnings" },
    products: [
      { id: "p1", name: "EcoBottle Smart Flask", imageSrc: thumb("#2563eb"), percent: 40, earnings: 27000 },
      { id: "p2", name: "ZERO Wireless Earbuds", imageSrc: thumb("#18181b"), percent: 35, earnings: 23600 },
      { id: "p3", name: "ErgoFlex Standing Desk", imageSrc: thumb("#0ea5e9"), percent: 25, earnings: 16800 },
    ],
  },
};

const LABELS: CommerceLabels = {
  navigation: "Main navigation",
  openMenu: "Open menu",
  notifications: "Notifications",
  profile: "Your profile",
  exportReport: "Export Report",
  details: "Details",
  search: "Search",
  filter: "Filter",
  allCategories: "All Category",
  allStatuses: "All status",
  filterCategory: "Filter by category",
  selectAll: "Select all orders",
  selectRow: "Select order",
  emptyOrders: "No orders match.",
  profitChart: "Revenue by month",
  gauge: "Success rate",
  cardMenu: [
    { id: "export", label: "Export" },
    { id: "refresh", label: "Refresh" },
  ],
  rowMenu: [
    { id: "view", label: "View order" },
    { id: "refund", label: "Refund" },
  ],
  openMenuFor: "Open menu for",
};

const SIDEBAR_GROUPS: IndicatorSidebarGroup[] = [
  {
    id: "main",
    label: "Main Menu",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <LayoutGridIcon /> },
      { id: "products", label: "Products", icon: <PackageIcon /> },
      { id: "orders", label: "Orders", icon: <ShoppingBagIcon /> },
      { id: "customers", label: "Customers", icon: <UsersIcon /> },
      { id: "chat", label: "Chat", icon: <MessageCircleIcon />, badge: "16" },
    ],
  },
  {
    id: "other",
    label: "Other",
    items: [
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
      { id: "help", label: "Help Center", icon: <CircleHelpIcon /> },
    ],
  },
];

export default function DashboardCommerceDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <IndicatorSidebarProvider className="overflow-hidden rounded-[1.4rem] bg-card">
          <IndicatorSidebar
            groups={SIDEBAR_GROUPS}
            defaultActiveId="dashboard"
            brand={{
              name: "Shoply",
              logo: <span className="inline-grid size-5 place-items-center rounded-md bg-foreground text-[10px] font-bold text-background">S</span>,
            }}
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
          />
          <CommerceDashboard
            data={DATA}
            labels={LABELS}
            locale="en-US"
            currency="USD"
            unreadNotifications
            leading={<IndicatorSidebarTrigger label="Open menu" className="bg-card" />}
          />
        </IndicatorSidebarProvider>
      </div>
    </div>
  );
}
