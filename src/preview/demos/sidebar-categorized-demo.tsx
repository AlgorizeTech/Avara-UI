"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { SidebarShellPage } from "@/preview/demos/sidebar-examples/shell-page";
import {
  CategorizedSidebar,
  CategorizedSidebarProvider,
  CategorizedSidebarTrigger,
  type CategorizedSidebarGroup,
  type CategorizedSidebarWorkspace,
} from "@/components/custom/blocks/SidebarCategorizedBlock";
import {
  BoxIcon,
  ChartColumnBigIcon,
  CircleHelpIcon,
  LayoutGridIcon,
  SettingsIcon,
  ShoppingBagIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with your own workspaces and routes. Nothing below is read by the component itself.
const WORKSPACES: CategorizedSidebarWorkspace[] = [
  { id: "pro", name: "Avara UI", badge: "Pro", description: "Pro plan" },
  { id: "free", name: "Avara UI", badge: "Free", description: "Free plan" },
];

const COUNTS: Record<string, { products: string; orders: string; team: string }> = {
  pro: { products: "4", orders: "8", team: "3" },
  free: { products: "2", orders: "3", team: "1" },
};

export default function SidebarCategorizedDemo() {
  const { resolvedTheme, setTheme } = useTheme();
  const [workspaceId, setWorkspaceId] = useState("pro");
  const counts = COUNTS[workspaceId];

  const groups: CategorizedSidebarGroup[] = [
    {
      id: "menu",
      label: "Menu",
      items: [
        { id: "dashboard", label: "Dashboard", icon: <LayoutGridIcon /> },
        { id: "products", label: "Products", icon: <BoxIcon />, badge: counts.products },
        {
          id: "orders",
          label: "Orders & Invoices",
          icon: <ShoppingBagIcon />,
          badge: counts.orders,
          children: [
            { id: "orders-all", label: "All orders" },
            {
              id: "orders-invoices",
              label: "Invoices",
              children: [
                { id: "orders-paid", label: "Paid" },
                { id: "orders-overdue", label: "Overdue" },
              ],
            },
          ],
        },
        { id: "analytics", label: "Sales Analytics", icon: <ChartColumnBigIcon /> },
        { id: "insights", label: "Customer Insights", icon: <UsersIcon /> },
      ],
    },
    {
      id: "others",
      label: "Others",
      items: [
        { id: "settings", label: "Settings", icon: <SettingsIcon /> },
        { id: "team", label: "Team Members", icon: <UsersIcon />, badge: counts.team },
        { id: "help", label: "Help Center", icon: <CircleHelpIcon /> },
      ],
    },
  ];

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <CategorizedSidebarProvider className="min-h-[640px] overflow-hidden rounded-[1.4rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <CategorizedSidebar
            workspaces={WORKSPACES}
            workspaceId={workspaceId}
            onWorkspaceChange={(workspace) => setWorkspaceId(workspace.id)}
            groups={groups}
            defaultActiveId="dashboard"
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
              workspaces: "Switch plan",
              light: "Light",
              dark: "Dark",
              theme: "Theme",
            }}
            user={{ name: "Noah Bellingham", caption: "noah@avara.design", online: true }}
            theme={resolvedTheme === "dark" ? "dark" : "light"}
            onThemeChange={setTheme}
          />
          <SidebarShellPage
            leading={<CategorizedSidebarTrigger label="Open menu" />}
            className="bg-[#F7F7F6] dark:bg-background/50"
          />
        </CategorizedSidebarProvider>
      </div>
    </div>
  );
}
