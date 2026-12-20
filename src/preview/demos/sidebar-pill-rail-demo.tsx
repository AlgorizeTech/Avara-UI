"use client";

import { SidebarShellPage } from "@/preview/demos/sidebar-examples/shell-page";
import {
  PillRailProvider,
  PillRailSidebar,
  PillRailTrigger,
  type PillRailItem,
} from "@/components/custom/blocks/SidebarPillRailBlock";
import {
  ChartColumnBigIcon,
  CreditCardIcon,
  LayoutGridIcon,
  ListTodoIcon,
  LogOutIcon,
  MailIcon,
  PercentIcon,
  SettingsIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with your own routes. Nothing below is read by the component itself.
const GROUPS: PillRailItem[][] = [
  [
    { id: "overview", label: "Overview", icon: <LayoutGridIcon /> },
    {
      id: "reports",
      label: "Reports",
      icon: <ChartColumnBigIcon />,
      children: [
        { id: "reports-sales", label: "Sales" },
        {
          id: "reports-finance",
          label: "Finance",
          children: [
            { id: "reports-revenue", label: "Revenue" },
            { id: "reports-expenses", label: "Expenses" },
          ],
        },
      ],
    },
    { id: "wallets", label: "Wallets", icon: <WalletIcon /> },
    { id: "tasks", label: "Tasks", icon: <ListTodoIcon /> },
  ],
  [
    { id: "cards", label: "Cards", icon: <CreditCardIcon /> },
    { id: "inbox", label: "Inbox", icon: <MailIcon /> },
    { id: "offers", label: "Offers", icon: <PercentIcon /> },
  ],
];
const FOOTER: PillRailItem[] = [
  { id: "settings", label: "Settings", icon: <SettingsIcon /> },
  { id: "logout", label: "Log out", icon: <LogOutIcon /> },
];

export default function SidebarPillRailDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <PillRailProvider defaultCollapsed className="min-h-[640px] overflow-hidden rounded-[1.4rem] bg-[#F1F1F0] dark:bg-background/50">
          <PillRailSidebar
            groups={GROUPS}
            footerItems={FOOTER}
            defaultActiveId="overview"
            labels={{ navigation: "Main navigation", collapse: "Collapse sidebar", expand: "Expand sidebar", menuTitle: "Menu" }}
          />
          <SidebarShellPage leading={<PillRailTrigger label="Open menu" className="bg-card" />} />
        </PillRailProvider>
      </div>
    </div>
  );
}
