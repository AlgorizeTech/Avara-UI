"use client";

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
      { id: "orders", label: "Orders", icon: <TruckIcon /> },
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
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <CompactSidebarProvider className="min-h-[560px] overflow-hidden rounded-[1.75rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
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
          <div className="min-w-0 flex-1 bg-[#F7F7F6] p-4 dark:bg-background/50">
            <div className="flex items-center gap-3">
              <CompactSidebarTrigger label="Open menu" />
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
        </CompactSidebarProvider>
      </div>
    </div>
  );
}
