"use client";

import {
  WalletDashboard,
  type WalletDashboardData,
  type WalletLabels,
} from "@/components/custom/blocks/WalletDashboardBlock";
import {
  PillRailProvider,
  PillRailSidebar,
  PillRailTrigger,
  type PillRailItem,
} from "@/components/custom/blocks/SidebarPillRailBlock";
import {
  BellIcon,
  ChartColumnBigIcon,
  CreditCardIcon,
  LayoutGridIcon,
  ListTodoIcon,
  LogOutIcon,
  MailIcon,
  PercentIcon,
  SearchIcon,
  SettingsIcon,
  ShoppingBagIcon,
  StoreIcon,
  TagIcon,
  UsersIcon,
  WalletIcon,
  WifiIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const RAIL_GROUPS: PillRailItem[][] = [
  [
    { id: "overview", label: "Overview", icon: <LayoutGridIcon /> },
    { id: "reports", label: "Reports", icon: <ChartColumnBigIcon /> },
    { id: "wallets", label: "Wallets", icon: <WalletIcon /> },
    { id: "tasks", label: "Tasks", icon: <ListTodoIcon /> },
  ],
  [
    { id: "cards", label: "Cards", icon: <CreditCardIcon /> },
    { id: "inbox", label: "Inbox", icon: <MailIcon /> },
    { id: "offers", label: "Offers", icon: <PercentIcon /> },
  ],
];
const RAIL_FOOTER: PillRailItem[] = [
  { id: "settings", label: "Settings", icon: <SettingsIcon /> },
  { id: "logout", label: "Log out", icon: <LogOutIcon /> },
];

const logo = (icon: React.ReactNode) => <span className="text-primary">{icon}</span>;

const DATA: WalletDashboardData = {
  brand: {
    name: "Walletly",
    logo: (
      <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground [&_svg]:size-4">
        <WalletIcon animated={false} />
      </span>
    ),
  },
  nav: [
    { id: "dashboard", label: "Dashboard" },
    { id: "reports", label: "Reports" },
    { id: "documents", label: "Documents" },
    { id: "history", label: "History" },
    { id: "contacts", label: "Contacts" },
  ],
  topActions: [
    { id: "search", label: "Search", icon: <SearchIcon /> },
    { id: "notifications", label: "Notifications", icon: <BellIcon />, dot: true },
  ],
  user: {
    name: "Jordan Lee",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  },
  userMenu: [
    { id: "profile", label: "Profile", icon: <UsersIcon /> },
    { id: "settings", label: "Settings", icon: <SettingsIcon /> },
    { id: "logout", label: "Log out", icon: <LogOutIcon />, destructive: true },
  ],
  greeting: { lead: "Welcome Back,", name: "Jordan" },
  ranges: [
    { id: "summer", label: "Summer", from: "2025-06-29", to: "2025-08-29" },
    { id: "spring", label: "Spring", from: "2025-03-01", to: "2025-05-31" },
    { id: "year", label: "This year", from: "2025-01-01", to: "2025-12-31" },
  ],
  currencies: ["USD", "EUR", "GBP"],
  goal: {
    title: "Payment Goal",
    subtitle: "Total amount goal",
    card: {
      tone: "primary",
      title: "Credit Card",
      amount: 78989.09,
      number: "•••• 909090",
      expiry: "09/26",
      brand: <span className="text-base font-bold italic tracking-tight">VISA</span>,
      network: <WifiIcon className="size-4 rotate-90" />,
    },
  },
  revenue: { label: "Weekly Revenue", value: 3945, unit: "USD", change: 12.8 },
  engagement: {
    title: "Engagement Rate",
    icon: <CreditCardIcon />,
    periods: [
      { id: "monthly", label: "Monthly" },
      { id: "annually", label: "Annually" },
    ],
    activeIndex: 3,
    series: {
      monthly: [
        { label: "JAN", value: 2100, change: 6.2 },
        { label: "FEB", value: 4200, change: 9.4 },
        { label: "MAR", value: 2900, change: 3.1 },
        { label: "APR", value: 4900, change: 17.8 },
        { label: "MAY", value: 3900, change: 8.5 },
        { label: "JUN", value: 4300, change: 11.2 },
      ],
      annually: [
        { label: "2020", value: 1800, change: 4.1 },
        { label: "2021", value: 2600, change: 7.7 },
        { label: "2022", value: 3400, change: 9.9 },
        { label: "2023", value: 4100, change: 12.3 },
        { label: "2024", value: 4600, change: 15.6 },
        { label: "2025", value: 4900, change: 17.8 },
      ],
    },
  },
  balance: {
    title: "Payment Goal",
    subtitle: "Total amount goal",
    label: "Total Balance",
    value: 32678.9,
    series: {
      values: [18, 20, 29, 36, 28, 24, 30, 38, 27, 21, 26, 35, 28, 24, 31, 38].map((n) => n * 700),
      labels: ["1 Jun", "3 Jun", "5 Jun", "7 Jun", "9 Jun", "11 Jun", "13 Jun", "15 Jun", "17 Jun", "19 Jun", "21 Jun", "23 Jun", "25 Jun", "27 Jun", "29 Jun", "30 Jun"],
    },
  },
  credit: {
    title: "Amount of credit",
    subtitle: "Total refund amount with fee",
    icon: <CreditCardIcon />,
    value: 8945.89,
    change: 12.8,
    mandatory: {
      title: "Mandatory Payments",
      subtitle: "Recent payments",
      visible: 3,
      people: [
        { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg", alt: "Ana Watson" },
        { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg", alt: "Tom Hardy" },
        { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg", alt: "Leo Silva" },
        { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg", alt: "June Carter" },
        { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg", alt: "Sam Wilson" },
      ],
    },
  },
  history: {
    title: "Payment History",
    subtitle: "Recent payments history",
    columns: { name: "Name", date: "Date", time: "Time", status: "Status", amount: "Amount" },
    rows: [
      { id: "p1", name: "Design Studio", logo: logo(<TagIcon />), change: 18.67, at: "2025-06-16T22:30:00", status: "success", statusLabel: "Successful", amount: 89345.23 },
      { id: "p2", name: "Pay Services", logo: logo(<StoreIcon />), change: 9.34, at: "2025-06-15T23:45:00", status: "success", statusLabel: "Successful", amount: 12345.89, highlighted: true },
      { id: "p3", name: "Online Shop", logo: logo(<ShoppingBagIcon />), change: 12.23, at: "2025-06-14T22:15:00", status: "success", statusLabel: "Successful", amount: 32123.67 },
    ],
  },
};

const LABELS: WalletLabels = {
  menu: "Main menu",
  userMenu: "Account menu",
  open: "Open",
  dateRange: "Date range",
  addWallet: "Add New Wallet",
  send: "Send",
  receive: "Receive",
  direction: "Transfer direction",
  period: "Period",
  engagementChart: "Engagement rate by period",
  balanceChart: "Balance over time",
  emptyHistory: "No payments yet.",
  dialog: {
    title: "Add New Wallet",
    description: "Name the wallet and pick its currency.",
    name: "Wallet name",
    namePlaceholder: "Travel fund",
    currency: "Currency",
    cancel: "Cancel",
    action: "Add wallet",
  },
};

export default function DashboardWalletDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <PillRailProvider defaultCollapsed className="overflow-hidden rounded-[1.4rem] bg-[#F1F1F0] dark:bg-background/50">
          <PillRailSidebar
            groups={RAIL_GROUPS}
            footerItems={RAIL_FOOTER}
            defaultActiveId="overview"
            offsetTop={150}
            labels={{ navigation: "Main navigation", collapse: "Collapse sidebar", expand: "Expand sidebar", menuTitle: "Menu" }}
          />
          <WalletDashboard
            data={DATA}
            labels={LABELS}
            leading={<PillRailTrigger label="Open menu" className="bg-muted" />}
          />
        </PillRailProvider>
      </div>
    </div>
  );
}
