"use client";

import { SidebarShellPage } from "@/preview/demos/sidebar-examples/shell-page";
import { useTheme } from "next-themes";
import {
  CompactSidebar,
  CompactSidebarFooter,
  CompactSidebarProvider,
  CompactSidebarTrigger,
  type CompactSidebarGroup,
} from "@/components/custom/blocks/SidebarCompactBlock";
import {
  GlobeIcon,
  HomeIcon,
  MailIcon,
  RouteIcon,
  SettingsIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with your own routes and user. Nothing below is read by the component itself.
const GROUPS: CompactSidebarGroup[] = [
  {
    id: "main",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <HomeIcon /> },
      {
        id: "orders",
        label: "Orders",
        icon: <TruckIcon />,
        children: [
          { id: "orders-all", label: "All orders" },
          {
            id: "orders-open",
            label: "Open",
            children: [
              { id: "orders-pending", label: "Pending" },
              { id: "orders-packed", label: "Packed" },
            ],
          },
          { id: "orders-returns", label: "Returns" },
        ],
      },
      { id: "shipments", label: "Shipments", icon: <RouteIcon /> },
      { id: "map", label: "Map Overview", icon: <GlobeIcon /> },
      { id: "messages", label: "Messages", icon: <MailIcon />, badge: "2" },
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
    ],
  },
];

export default function SidebarCompactDemo() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <CompactSidebarProvider className="min-h-[640px] overflow-hidden rounded-[1.4rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <CompactSidebar
            groups={GROUPS}
            defaultActiveId="orders"
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
            brand={{
              name: "Cargoly",
              logo: <span aria-hidden className="size-[18px] rounded-full border-[5px] border-primary" />,
            }}
            footer={({ collapsed }) => (
              <CompactSidebarFooter
                collapsed={collapsed}
                user={{
                  name: "Jordan Lee",
                  caption: "Austin, TX",
                  image:
                    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
                  online: true,
                }}
                labels={{ light: "Light", dark: "Dark", theme: "Theme" }}
                theme={resolvedTheme === "dark" ? "dark" : "light"}
                onThemeChange={setTheme}
              />
            )}
          />
          <SidebarShellPage leading={<CompactSidebarTrigger label="Open menu" />} className="bg-[#F7F7F6] dark:bg-background/50" />
        </CompactSidebarProvider>
      </div>
    </div>
  );
}
