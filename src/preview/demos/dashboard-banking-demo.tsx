"use client";

import { useTheme } from "next-themes";
import {
  BankingDashboard,
  type BankingDashboardData,
  type BankingLabels,
} from "@/components/custom/blocks/BankingDashboardBlock";
import {
  FloatingRailProvider,
  FloatingRailSidebar,
  FloatingRailTrigger,
  type FloatingRailItem,
} from "@/components/custom/blocks/SidebarFloatingRailBlock";
import {
  BellIcon,
  CalendarIcon,
  CircleAlertIcon,
  CircleHelpIcon,
  CoinsIcon,
  CreditCardIcon,
  FileTextIcon,
  LayersIcon,
  LayoutGridIcon,
  LogOutIcon,
  MailIcon,
  PackageIcon,
  PlaneIcon,
  ReceiptTextIcon,
  SearchIcon,
  SettingsIcon,
  ShoppingBagIcon,
  StoreIcon,
  TagIcon,
  UsersIcon,
  WalletIcon,
  WifiIcon,
} from "@/components/custom/ui/animated-icons";
import { BrandMark } from "@/components/custom/ui/brand-marks";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const RAIL_ITEMS: FloatingRailItem[] = [
  { id: "overview", label: "Overview", icon: <LayoutGridIcon /> },
  { id: "calendar", label: "Calendar", icon: <CalendarIcon /> },
  { id: "inbox", label: "Inbox", icon: <MailIcon /> },
  { id: "documents", label: "Documents", icon: <FileTextIcon /> },
  { id: "team", label: "Team", icon: <UsersIcon /> },
  { id: "products", label: "Products", icon: <LayersIcon /> },
  { id: "settings", label: "Settings", icon: <SettingsIcon /> },
];
const RAIL_FOOTER: FloatingRailItem[] = [
  { id: "help", label: "Help", icon: <CircleHelpIcon /> },
  { id: "logout", label: "Log out", icon: <LogOutIcon /> },
];

const rowIcon = (icon: React.ReactNode) => <span className="text-primary">{icon}</span>;

const DATA: BankingDashboardData = {
  brand: {
    name: "Bankly",
    logo: (
      <span className="grid size-7 place-items-center rounded-full bg-primary text-primary-foreground [&_svg]:size-4">
        <WalletIcon animated={false} />
      </span>
    ),
  },
  nav: [
    { id: "overview", label: "Overview" },
    { id: "activity", label: "Activity" },
    { id: "manage", label: "Manage" },
    { id: "program", label: "Program" },
    { id: "account", label: "Account" },
    { id: "reports", label: "Reports" },
  ],
  topActions: [
    { id: "search", label: "Search", icon: <SearchIcon /> },
    { id: "notifications", label: "Notifications", icon: <BellIcon />, dot: true },
    { id: "alerts", label: "Alerts", icon: <CircleAlertIcon /> },
  ],
  user: {
    name: "Jordan Lee",
    email: "jordan.lee@example.com",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  },
  userMenu: [
    { id: "profile", label: "Profile", icon: <UsersIcon /> },
    { id: "settings", label: "Settings", icon: <SettingsIcon /> },
    { id: "logout", label: "Log out", icon: <LogOutIcon />, destructive: true },
  ],
  greeting: { title: "Good morning, Jordan", subtitle: "Stay on top of your tasks, monitor progress, and track status." },
  balance: {
    title: "Total Balance",
    accounts: [
      { code: "USD", flag: "us", amount: 689372, change: 5 },
      { code: "EUR", flag: "de", amount: 631420.5, change: 3.2 },
      { code: "GBP", flag: "gb", amount: 540118.25, change: -1.4 },
    ],
    changeLabel: "than last month",
    walletsTitle: "Wallets",
    walletsSummary: "Total 6 wallets",
    wallets: [
      { id: "w1", code: "USD", flag: "us", amount: 22678, limit: 10000, active: true },
      { id: "w2", code: "EUR", flag: "de", amount: 18345, limit: 7500, active: true },
      { id: "w3", code: "GBP", flag: "gb", amount: 15000, limit: 7500, active: false },
    ],
    walletMenu: [
      { id: "details", label: "View details" },
      { id: "freeze", label: "Freeze wallet", destructive: true },
    ],
  },
  kpis: [
    { id: "earnings", label: "Total Earnings", value: 950, icon: <WalletIcon />, change: 7, tone: "primary" },
    { id: "spending", label: "Total Spending", value: 700, icon: <ShoppingBagIcon />, change: -5 },
    { id: "income", label: "Total Income", value: 1050, icon: <CoinsIcon />, change: 8 },
    { id: "revenue", label: "Total Revenue", value: 850, icon: <PackageIcon />, change: 4 },
  ],
  income: {
    title: "Total Income",
    subtitle: "View your income in a certain period of time",
    chartTitle: "Profit and Loss",
    legend: [
      { label: "Profit", tone: "primary" },
      { label: "Loss", tone: "foreground" },
    ],
    series: [
      { label: "Jan", base: 20000, value: 14000 },
      { label: "Feb", base: 14000, value: 24000 },
      { label: "Mar", base: 10000, value: 16000 },
      { label: "Apr", base: 18000, value: 18000 },
      { label: "May", base: 15000, value: 25000 },
      { label: "Jun", base: 26000, value: 22000 },
      { label: "Jul", base: 15000, value: 18000 },
      { label: "Aug", base: 11000, value: 17000 },
    ],
  },
  limit: { title: "Monthly Spending Limit", spent: 1400, limit: 5500, spentLabel: "spent out of" },
  cards: {
    title: "My Cards",
    icon: <CreditCardIcon />,
    items: [
      {
        id: "c1",
        tone: "foreground",
        title: "Card Number",
        number: "•••• •••• 6782",
        expiry: "09/29",
        cvv: "611",
        status: "Active",
        brand: <WifiIcon className="size-4 rotate-90" />,
        network: <BrandMark name="mastercard" className="size-8" />,
      },
      {
        id: "c2",
        tone: "primary",
        title: "Card Number",
        number: "•••• •••• 4356",
        expiry: "03/28",
        cvv: "204",
        status: "Active",
        brand: <WifiIcon className="size-4 rotate-90" />,
        network: <BrandMark name="visa" className="size-8" />,
      },
    ],
  },
  activities: {
    title: "Recent Activities",
    columns: { id: "Order ID", activity: "Activity", price: "Price", status: "Status", date: "Date" },
    filters: [
      { value: "completed", label: "Completed" },
      { value: "pending", label: "Pending" },
      { value: "progress", label: "In Progress" },
    ],
    rowMenu: [
      { id: "view", label: "View details" },
      { id: "download", label: "Download receipt" },
      { id: "delete", label: "Delete", destructive: true },
    ],
    rows: [
      { id: "a1", reference: "INV_000076", name: "Mobile App Purchase", icon: rowIcon(<StoreIcon />), amount: 25500, status: "completed", statusLabel: "Completed", at: "2026-04-17T15:45:00" },
      { id: "a2", reference: "INV_000075", name: "Hotel Booking", icon: rowIcon(<TagIcon />), amount: 32750, status: "pending", statusLabel: "Pending", at: "2026-04-15T11:30:00" },
      { id: "a3", reference: "INV_000074", name: "Flight Ticket Booking", icon: rowIcon(<PlaneIcon />), amount: 40200, status: "completed", statusLabel: "Completed", at: "2026-04-15T12:00:00" },
      { id: "a4", reference: "INV_000073", name: "Grocery Purchase", icon: rowIcon(<ShoppingBagIcon />), amount: 50200, status: "progress", statusLabel: "In Progress", at: "2026-04-14T09:15:00" },
      { id: "a5", reference: "INV_000072", name: "Software License", icon: rowIcon(<ReceiptTextIcon />), amount: 15900, status: "completed", statusLabel: "Completed", at: "2026-04-10T06:00:00" },
      { id: "a6", reference: "INV_000071", name: "Electricity Bill", icon: rowIcon(<ReceiptTextIcon />), amount: 8400, status: "completed", statusLabel: "Completed", at: "2026-04-09T10:20:00" },
      { id: "a7", reference: "INV_000070", name: "Restaurant Dinner", icon: rowIcon(<StoreIcon />), amount: 6350, status: "completed", statusLabel: "Completed", at: "2026-04-08T20:10:00" },
    ],
  },
};

const LABELS: BankingLabels = {
  menu: "Main menu",
  search: "Search activities",
  userMenu: "Account menu",
  transfer: "Transfer",
  request: "Request",
  addCard: "Add new",
  searchPlaceholder: "Search",
  filter: "Filter",
  selectAll: "Select all rows",
  selectRow: "Select row",
  moreActions: "More actions",
  currency: "Currency",
  emptyActivities: "No activities match.",
  statusActive: "Active",
  statusInactive: "Inactive",
  limitPrefix: "Limit is",
  limitSuffix: "a month",
  periodLabel: "This month",
  chartLabel: "Profit and loss by month",
  limitLabel: "Spent of the monthly limit",
};

export default function DashboardBankingDemo() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <FloatingRailProvider defaultCollapsed className="overflow-hidden rounded-[1.4rem] bg-[#F7F7F6] dark:bg-background/50">
          <FloatingRailSidebar
            items={RAIL_ITEMS}
            footerItems={RAIL_FOOTER}
            defaultActiveId="overview"
            defaultCollapsed
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
              light: "Light",
              dark: "Dark",
              theme: "Theme",
            }}
            theme={resolvedTheme === "dark" ? "dark" : "light"}
            onThemeChange={setTheme}
          />
          <BankingDashboard
            data={DATA}
            labels={LABELS}
            locale="en-US"
            leading={<FloatingRailTrigger label="Open menu" className="bg-card" />}
          />
        </FloatingRailProvider>
      </div>
    </div>
  );
}
