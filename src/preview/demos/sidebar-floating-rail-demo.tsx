"use client";

import { SidebarShellPage } from "@/preview/demos/sidebar-examples/shell-page";
import { useTheme } from "next-themes";
import {
  FloatingRailProvider,
  FloatingRailSidebar,
  FloatingRailTrigger,
  type FloatingRailItem,
} from "@/components/custom/blocks/SidebarFloatingRailBlock";
import {
  CalendarIcon,
  CircleHelpIcon,
  FileTextIcon,
  LayersIcon,
  LayoutGridIcon,
  LogOutIcon,
  MailIcon,
  SettingsIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with your own routes. Nothing below is read by the component itself.
const ITEMS: FloatingRailItem[] = [
  { id: "overview", label: "Overview", icon: <LayoutGridIcon /> },
  { id: "calendar", label: "Calendar", icon: <CalendarIcon /> },
  { id: "inbox", label: "Inbox", icon: <MailIcon /> },
  {
    id: "documents",
    label: "Documents",
    icon: <FileTextIcon />,
    children: [
      { id: "docs-recent", label: "Recent" },
      {
        id: "docs-shared",
        label: "Shared",
        children: [
          { id: "docs-with-me", label: "With me" },
          { id: "docs-by-me", label: "By me" },
        ],
      },
    ],
  },
  { id: "team", label: "Team", icon: <UsersIcon /> },
  { id: "products", label: "Products", icon: <LayersIcon /> },
  { id: "settings", label: "Settings", icon: <SettingsIcon /> },
];
const FOOTER: FloatingRailItem[] = [
  { id: "help", label: "Help", icon: <CircleHelpIcon /> },
  { id: "logout", label: "Log out", icon: <LogOutIcon /> },
];

export default function SidebarFloatingRailDemo() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <FloatingRailProvider defaultCollapsed className="min-h-[640px] overflow-hidden rounded-[1.4rem] bg-[#F7F7F6] dark:bg-background/50">
          <FloatingRailSidebar
            items={ITEMS}
            footerItems={FOOTER}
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
          <SidebarShellPage leading={<FloatingRailTrigger label="Open menu" className="bg-card" />} />
        </FloatingRailProvider>
      </div>
    </div>
  );
}
