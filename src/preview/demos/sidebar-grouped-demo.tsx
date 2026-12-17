"use client";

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

export default function SidebarGroupedDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <GroupedSidebarProvider className="min-h-[600px] overflow-hidden rounded-[1.75rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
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
          <div className="min-w-0 flex-1 bg-[#F7F7F6] p-4 dark:bg-background/50">
            <div className="flex items-center gap-3">
              <GroupedSidebarTrigger label="Open menu" />
              <div>
                <p className="text-sm font-semibold text-foreground">Page content</p>
                <p className="text-xs text-muted-foreground">Fold the sidebar with the round button, or shrink the preview.</p>
              </div>
            </div>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div className="h-32 rounded-xl bg-card" />
              <div className="h-32 rounded-xl bg-card" />
              <div className="h-40 rounded-xl bg-card sm:col-span-2" />
            </div>
          </div>
        </GroupedSidebarProvider>
      </div>
    </div>
  );
}
