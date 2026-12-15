"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  BarChart2,
  Box,
  ChevronsUpDown,
  Gauge,
  GitFork,
  Home,
  Mail,
  MessageSquare,
  Settings,
  ShoppingBag,
  UserCircle2,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import data from "../data.json";

const NAV_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  box: Box,
  "shopping-bag": ShoppingBag,
  users: Users,
  "message-square": MessageSquare,
  mail: Mail,
  "bar-chart": BarChart2,
  "git-fork": GitFork,
  gauge: Gauge,
  "user-plus": UserPlus,
  "user-circle": UserCircle2,
  settings: Settings,
};

interface SidebarSectionProps {
  activeNav: string;
  onSelectNav: (id: string) => void;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

function SidebarContent({
  activeNav,
  onSelectNav,
  onCloseMobile,
}: SidebarSectionProps) {
  return (
    <div className="flex h-full min-h-full flex-col justify-between bg-[#fbfbfc] px-3 py-3 text-[#18181b]">
      <div>
        {/* Workspace Switcher */}
        <div className="flex items-center justify-between gap-2 rounded-xl border border-[#ececef] bg-white px-2.5 py-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-[#141519]">
              <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
                <path
                  d="M6 15.5L13.5 5.5H18L10.5 15.5H6Z"
                  fill="#60a5fa"
                />
                <path
                  d="M6 18.5L13.5 8.5H18L10.5 18.5H6Z"
                  fill="#34d399"
                  fillOpacity="0.9"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <p className="truncate text-[12.5px] font-semibold leading-tight text-[#111827]">
                {data.brand.name}
              </p>
              <p className="truncate text-[10.5px] text-[#71717a]">
                {data.brand.subtitle}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <ChevronsUpDown className="size-3.5 text-[#71717a]" />
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
                className="ml-1 rounded-md p-1 text-[#71717a] hover:bg-[#f4f4f5] @4xl:hidden"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Groups */}
        <nav aria-label="Dashboard navigation" className="mt-3 space-y-3">
          {data.navGroups.map((group) => (
            <div key={group.title}>
              <p className="px-2.5 text-[10px] font-medium tracking-[0.06em] text-[#9ca3af] uppercase">
                {group.title}
              </p>
              <ul className="mt-1.5 space-y-0.5">
                {group.items.map((item) => {
                  const Icon = NAV_ICON_MAP[item.icon] ?? Home;
                  const isActive = activeNav === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectNav(item.id);
                          onCloseMobile?.();
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[12px] transition-colors cursor-pointer",
                          isActive
                            ? "bg-white font-medium text-[#111827] shadow-[0_1px_2px_rgba(16,24,40,0.05)] ring-1 ring-[#ececef]"
                            : "font-normal text-[#52525b] hover:bg-[#f4f4f5] hover:text-[#111827]",
                        )}
                      >
                        <span className="flex items-center gap-2.5">
                          <Icon
                            className={cn(
                              "size-3.5 shrink-0",
                              isActive ? "text-[#111827]" : "text-[#71717a]",
                            )}
                          />
                          <span>{item.label}</span>
                        </span>
                        {"badge" in item && typeof item.badge === "number" && (
                          <span className="flex size-4 items-center justify-center rounded-full bg-[#ef4444] text-[9.5px] font-semibold text-white">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom User Profile */}
      <div className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-[#ececef] bg-white px-2.5 py-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={data.user.avatar}
            alt={data.user.name}
            className="size-7 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-[11.5px] font-medium leading-tight text-[#111827]">
              {data.user.name}
            </p>
            <p className="truncate text-[10px] text-[#71717a]">
              {data.user.email}
            </p>
          </div>
        </div>
        <ChevronsUpDown className="size-3.5 shrink-0 text-[#71717a]" />
      </div>
    </div>
  );
}

export function SidebarSection({
  activeNav,
  onSelectNav,
  mobileOpen = false,
  onCloseMobile,
}: SidebarSectionProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden h-full w-[212px] shrink-0 overflow-y-auto border-r border-[#ececef] bg-[#fbfbfc] @4xl:block">
        <SidebarContent activeNav={activeNav} onSelectNav={onSelectNav} />
      </aside>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="absolute inset-0 z-40 flex items-stretch @4xl:hidden">
            <motion.button
              type="button"
              aria-label="Close navigation overlay"
              onClick={onCloseMobile}
              initial={{ opacity: 0 }}
              animate={{
                opacity: 1,
                transition: { duration: 0.45, delay: 0.14, ease: "easeOut" },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.25, ease: "easeIn" },
              }}
              className="absolute inset-0 bg-black/25 backdrop-blur-[1px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 h-full w-[230px] shrink-0 overflow-y-auto border-r border-[#ececef] bg-[#fbfbfc]"
            >
              <SidebarContent
                activeNav={activeNav}
                onSelectNav={onSelectNav}
                onCloseMobile={onCloseMobile}
              />
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
