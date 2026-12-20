"use client";

import { SidebarShellPage } from "@/preview/demos/sidebar-examples/shell-page";
import {
  GroupedSidebar,
  GroupedSidebarProvider,
  GroupedSidebarTrigger,
  type GroupedSidebarGroup,
} from "@/components/custom/blocks/SidebarGroupedBlock";
import {
  ChartColumnBigIcon,
  CircleHelpIcon,
  CreditCardIcon,
  CrownIcon,
  FileTextIcon,
  LayersIcon,
  LayoutGridIcon,
  LogOutIcon,
  MessageCircleIcon,
  SettingsIcon,
  ShieldUserIcon,
  WalletIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with your routes. `badge` and `children` are optional.
const GROUPS: GroupedSidebarGroup[] = [
  {
    id: "main",
    label: "Main menu",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <LayoutGridIcon /> },
      { id: "analytics", label: "Analytics", icon: <ChartColumnBigIcon />, badge: "20" },
      {
        id: "transactions",
        label: "Transactions",
        icon: <CreditCardIcon />,
        children: [
          { id: "tx-all", label: "All activity" },
          {
            id: "tx-payments",
            label: "Payments",
            children: [
              { id: "tx-incoming", label: "Incoming" },
              { id: "tx-outgoing", label: "Outgoing" },
            ],
          },
          { id: "tx-refunds", label: "Refunds" },
        ],
      },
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

export default function SidebarGroupedDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <GroupedSidebarProvider className="min-h-[640px] overflow-hidden rounded-[1.4rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <GroupedSidebar
            groups={GROUPS}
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
          <SidebarShellPage leading={<GroupedSidebarTrigger label="Open menu" />} className="bg-[#F7F7F6] dark:bg-background/50" />
        </GroupedSidebarProvider>
      </div>
    </div>
  );
}
