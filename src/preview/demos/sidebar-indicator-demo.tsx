"use client";

import { SidebarShellPage } from "@/preview/demos/sidebar-examples/shell-page";
import {
  IndicatorSidebar,
  IndicatorSidebarProvider,
  IndicatorSidebarTrigger,
  type IndicatorSidebarGroup,
} from "@/components/custom/blocks/SidebarIndicatorBlock";
import {
  ArrowUpRightIcon,
  CircleHelpIcon,
  LayoutGridIcon,
  MessageCircleIcon,
  PackageIcon,
  RocketIcon,
  SettingsIcon,
  ShoppingBagIcon,
  UserIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with your own routes. Nothing below is read by the component itself.
const GROUPS: IndicatorSidebarGroup[] = [
  {
    id: "main",
    label: "Main Menu",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <LayoutGridIcon /> },
      {
        id: "products",
        label: "Products",
        icon: <PackageIcon />,
        children: [
          { id: "products-all", label: "All products" },
          {
            id: "products-catalog",
            label: "Catalog",
            children: [
              { id: "products-categories", label: "Categories" },
              { id: "products-brands", label: "Brands" },
            ],
          },
          { id: "products-stock", label: "Stock" },
        ],
      },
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

export default function SidebarIndicatorDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <IndicatorSidebarProvider className="min-h-[640px] overflow-hidden rounded-[1.4rem] bg-[#F7F7F6] dark:bg-background/50">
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
          <SidebarShellPage leading={<IndicatorSidebarTrigger label="Open menu" className="bg-card" />} />
        </IndicatorSidebarProvider>
      </div>
    </div>
  );
}
