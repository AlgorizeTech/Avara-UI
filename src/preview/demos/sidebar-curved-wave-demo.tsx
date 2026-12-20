"use client";

import { SidebarShellPage } from "@/preview/demos/sidebar-examples/shell-page";
import {
  CurvedWaveSidebar,
  CurvedWaveSidebarProvider,
  CurvedWaveSidebarTrigger,
  type WaveSidebarItem,
} from "@/components/custom/blocks/SidebarCurvedWaveBlock";
import {
  BellIcon,
  CalendarIcon,
  CircleHelpIcon,
  ClockIcon,
  FileTextIcon,
  LayoutGridIcon,
  MessageSquareIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with your own routes. Nothing below is read by the component itself.
const ITEMS: WaveSidebarItem[] = [
  { id: "dashboard", label: "Dashboard", icon: <LayoutGridIcon /> },
  { id: "profile", label: "User Profile", icon: <UsersIcon /> },
  { id: "tracker", label: "Time Tracker", icon: <ClockIcon /> },
  { id: "notifications", label: "Notifications", icon: <BellIcon />, badge: "3" },
  {
    id: "calendar",
    label: "Calendar",
    icon: <CalendarIcon />,
    children: [
      { id: "calendar-month", label: "Month view" },
      {
        id: "calendar-events",
        label: "Events",
        children: [
          { id: "calendar-meetings", label: "Meetings" },
          { id: "calendar-reminders", label: "Reminders" },
        ],
      },
    ],
  },
  { id: "messages", label: "Messages", icon: <MessageSquareIcon /> },
  { id: "notes", label: "Notes & Tasks", icon: <FileTextIcon /> },
  { id: "help", label: "Help & Support", icon: <CircleHelpIcon /> },
];

export default function SidebarCurvedWaveDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <CurvedWaveSidebarProvider className="min-h-[640px] overflow-hidden rounded-[1.4rem] bg-[#F7F7F6] dark:bg-background/50">
          <CurvedWaveSidebar
            items={ITEMS}
            defaultActiveRoute="dashboard"
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              menuTitle: "Menu",
            }}
          />
          <SidebarShellPage leading={<CurvedWaveSidebarTrigger label="Open menu" className="bg-card" />} />
        </CurvedWaveSidebarProvider>
      </div>
    </div>
  );
}
