"use client";

import {
  FinanceDashboard,
  type FinanceDashboardData,
  type FinanceLabels,
} from "@/components/custom/blocks/FinanceDashboardBlock";
import {
  GroupedSidebar,
  GroupedSidebarProvider,
  GroupedSidebarTrigger,
  type GroupedSidebarGroup,
} from "@/components/custom/blocks/SidebarGroupedBlock";
import {
  BellIcon,
  ChartColumnBigIcon,
  CircleHelpIcon,
  CreditCardIcon,
  CrownIcon,
  DownloadIcon,
  FileTextIcon,
  LayersIcon,
  LayoutGridIcon,
  LifeBuoyIcon,
  ListTodoIcon,
  LogOutIcon,
  MailIcon,
  MessageCircleIcon,
  PackageIcon,
  SettingsIcon,
  ShieldUserIcon,
  ShoppingBagIcon,
  TagIcon,
  TargetIcon,
  LightbulbIcon,
  ArrowLeftRightIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const SIDEBAR_GROUPS: GroupedSidebarGroup[] = [
  {
    id: "main",
    label: "Main menu",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <LayoutGridIcon /> },
      { id: "analytics", label: "Analytics", icon: <ChartColumnBigIcon />, badge: "20" },
      { id: "transactions", label: "Transactions", icon: <CreditCardIcon /> },
      { id: "invoices", label: "Invoices", icon: <FileTextIcon /> },
    ],
  },
  {
    id: "features",
    label: "Features",
    items: [
      { id: "recurring", label: "Recurring", icon: <LayersIcon />, badge: "16" },
      { id: "subscriptions", label: "Subscriptions", icon: <ShieldUserIcon /> },
      { id: "feedback", label: "Feedback", icon: <MessageCircleIcon /> },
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

const LABELS: FinanceLabels = {
  searchPlaceholder: "Search",
  dateRange: "Date range",
  searchLabel: "Search the dashboard",
  export: "Export",
  send: "Send money",
  request: "Request money",
  addWallet: "Add new",
  filter: "Filter",
  moreActions: "More actions",
  userMenu: "Account menu",
  currency: "Currency",
  period: "Period",
  emptyOverview: "No earnings yet",
  emptySavings: "No savings goals yet",
  emptyTransactions: "No transactions match",
  loading: "Loading",
  goalProgress: "Saved",
  dialog: {
    cancel: "Cancel",
    recipient: "Recipient",
    recipientPlaceholder: "Email or account number",
    amount: "Amount",
    currency: "Currency",
    note: "Note",
    sendTitle: "Send money",
    sendDescription: "Transfer funds from your balance to another account.",
    sendAction: "Send",
    requestTitle: "Request money",
    requestDescription: "Ask for a payment into your balance.",
    requestAction: "Request",
    walletTitle: "Add a wallet",
    walletDescription: "Hold and exchange another currency.",
    walletAction: "Add wallet",
  },
};

const DATA: FinanceDashboardData = {
  user: {
    name: "Alex Morgan",
    image:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  },
  greeting: {
    title: "Welcome back Alex Morgan",
    subtitle: "Monitor and control what happens with your money today for financial health.",
  },
  date: "2026-06-14",
  topActions: [
    { id: "help", label: "Help", icon: <CircleHelpIcon /> },
    { id: "messages", label: "Messages", icon: <MailIcon /> },
    { id: "notifications", label: "Notifications", icon: <BellIcon />, dot: true },
  ],
  userMenu: [
    { id: "profile", label: "Profile" },
    { id: "billing", label: "Billing" },
    { id: "signout", label: "Sign out", destructive: true },
  ],
  account: {
    title: "Account balance",
    icon: <WalletIcon />,
    changeLabel: "from last month",
    accounts: [
      { code: "USD", flag: "US", balance: 35340.89, change: 3.2 },
      { code: "EUR", flag: "DE", balance: 32118.4, change: 1.4 },
      { code: "GBP", flag: "GB", balance: 27905.1, change: -0.6 },
    ],
  },
  wallets: {
    title: "My wallet",
    items: [
      { id: "usd", code: "USD", flag: "US", amount: 22678, status: "active", statusLabel: "Active" },
      { id: "eur", code: "EUR", flag: "DE", amount: 18345, status: "active", statusLabel: "Active" },
      { id: "bdt", code: "BDT", flag: "BD", amount: 122678, locale: "en-IN", status: "active", statusLabel: "Active" },
      { id: "gbp", code: "GBP", flag: "GB", amount: 15000, status: "inactive", statusLabel: "Inactive" },
    ],
    available: [
      { code: "JPY", flag: "JP", label: "Japanese yen" },
      { code: "CAD", flag: "CA", label: "Canadian dollar" },
      { code: "AUD", flag: "AU", label: "Australian dollar" },
    ],
  },
  stats: [
    {
      id: "expenses",
      label: "Total expenses",
      icon: <ArrowLeftRightIcon />,
      value: 9845.2,
      currency: "USD",
      change: -2.1,
      changeLabel: "from last month",
      menu: [
        { id: "details", label: "View details" },
        { id: "export", label: "Export CSV", icon: <DownloadIcon /> },
      ],
    },
    {
      id: "savings",
      label: "Total savings",
      icon: <TargetIcon />,
      value: 18420.75,
      currency: "USD",
      change: 4.5,
      changeLabel: "from last month",
      menu: [
        { id: "details", label: "View details" },
        { id: "export", label: "Export CSV", icon: <DownloadIcon /> },
      ],
    },
  ],
  overview: {
    title: "Overview",
    icon: <ListTodoIcon />,
    seriesLabel: "Earnings",
    periods: [
      { value: "year", label: "This year" },
      { value: "last-year", label: "Last year" },
    ],
    menu: [{ id: "export", label: "Export CSV", icon: <DownloadIcon /> }],
    points: [
      { label: "Jan", fullLabel: "January", value: 18800 },
      { label: "Feb", fullLabel: "February", value: 27700 },
      { label: "Mar", fullLabel: "March", value: 32700 },
      { label: "Apr", fullLabel: "April", value: 19200 },
      { label: "May", fullLabel: "May", value: 25800 },
      { label: "Jun", fullLabel: "June", value: 8500 },
      { label: "Jul", fullLabel: "July", value: 19200 },
      { label: "Aug", fullLabel: "August", value: 35400 },
      { label: "Sep", fullLabel: "September", value: 23800 },
      { label: "Oct", fullLabel: "October", value: 31500 },
      { label: "Nov", fullLabel: "November", value: 13000 },
      { label: "Dec", fullLabel: "December", value: 23500 },
    ],
  },
  savings: {
    title: "My savings plan",
    icon: <LightbulbIcon />,
    menu: [{ id: "add", label: "Add a goal" }],
    goals: [
      {
        id: "investment",
        name: "Investment goal",
        icon: <TargetIcon />,
        current: 15600,
        target: 25000,
        details: [
          { label: "Monthly deposit", value: "$850" },
          { label: "Target date", value: "Dec 2026" },
        ],
      },
      {
        id: "emergency",
        name: "Emergency fund",
        icon: <LifeBuoyIcon />,
        current: 9100,
        target: 10000,
        details: [
          { label: "Monthly deposit", value: "$300" },
          { label: "Target date", value: "Aug 2026" },
        ],
      },
      {
        id: "home",
        name: "New home",
        icon: <LayersIcon />,
        current: 4200,
        target: 60000,
        details: [
          { label: "Monthly deposit", value: "$1,200" },
          { label: "Target date", value: "Jun 2031" },
        ],
      },
    ],
  },
  transactions: {
    title: "Recent transaction",
    icon: <ArrowLeftRightIcon />,
    columns: { activity: "Activity", date: "Date", price: "Price", status: "Status" },
    filters: [
      { value: "success", label: "Success" },
      { value: "pending", label: "Pending" },
      { value: "failed", label: "Failed" },
    ],
    rowMenu: [
      { id: "view", label: "View receipt" },
      { id: "dispute", label: "Report a problem", destructive: true },
    ],
    rows: [
      {
        id: "t1",
        activity: "Mobile app purchase",
        icon: (
          <span className="grid size-[18px] place-items-center rounded-[5px] bg-primary/10 text-primary [&_svg]:size-3">
            <PackageIcon />
          </span>
        ),
        date: "2026-06-12",
        amount: 806.5,
        status: "success",
        statusLabel: "Success",
      },
      {
        id: "t2",
        activity: "Software license",
        icon: (
          <span className="grid size-[18px] place-items-center rounded-[5px] bg-primary/10 text-primary [&_svg]:size-3">
            <TagIcon />
          </span>
        ),
        date: "2026-06-11",
        amount: 102.99,
        status: "success",
        statusLabel: "Success",
      },
      {
        id: "t3",
        activity: "Grocery purchase",
        icon: (
          <span className="grid size-[18px] place-items-center rounded-[5px] bg-primary/10 text-primary [&_svg]:size-3">
            <ShoppingBagIcon />
          </span>
        ),
        date: "2026-06-09",
        amount: 2500,
        status: "success",
        statusLabel: "Success",
      },
      {
        id: "t4",
        activity: "Cloud hosting",
        icon: (
          <span className="grid size-[18px] place-items-center rounded-[5px] bg-primary/10 text-primary [&_svg]:size-3">
            <LayersIcon />
          </span>
        ),
        date: "2026-06-08",
        amount: 64,
        status: "pending",
        statusLabel: "Pending",
      },
    ],
  },
};

export default function DashboardFinanceDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <GroupedSidebarProvider className="overflow-hidden rounded-xl bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <GroupedSidebar
            groups={SIDEBAR_GROUPS}
            defaultActiveId="dashboard"
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
            brand={{
              name: "Finlo",
              logo: (
                <span className="grid size-[22px] place-items-center rounded-md bg-primary text-primary-foreground [&_svg]:size-3.5">
                  <WalletIcon animated={false} />
                </span>
              ),
            }}
            promo={{
              title: "Upgrade Pro!",
              description: "Higher productivity with better organization",
              actionLabel: "Upgrade",
              icon: <CrownIcon />,
            }}
          />
          <FinanceDashboard
            data={DATA}
            labels={LABELS}
            locale="en-GB"
            leading={<GroupedSidebarTrigger label="Open menu" />}
          />
        </GroupedSidebarProvider>
      </div>
    </div>
  );
}
