"use client";

import React, { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  BarChart2,
  Box,
  ChevronRight,
  ChevronUp,
  ChevronsUpDown,
  Crown,
  FileText,
  HelpCircle,
  Home,
  Lightbulb,
  Lock,
  LogOut,
  MoreHorizontal,
  Settings,
  ShoppingBag,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import data from "../data.json";

const NAV_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  home: Home,
  box: Box,
  "shopping-bag": ShoppingBag,
  "bar-chart": BarChart2,
  lightbulb: Lightbulb,
  "file-text": FileText,
  settings: Settings,
  users: Users,
  "help-circle": HelpCircle,
  "log-out": LogOut,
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
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (title: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const activeLabel =
    data.navGroups
      .flatMap((g) => g.items)
      .find((item) => item.id === activeNav)?.label ?? "Dashboard";

  return (
    <div className="flex h-full min-h-full flex-col justify-between bg-white px-3.5 py-4 text-[#18181b]">
      <div>
        {/* Workspace Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#111827] text-white">
              <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
                <path
                  d="M7 8.5L11.5 16L17.5 8"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <p className="truncate text-[12.5px] font-semibold leading-tight text-[#111827]">
                  {data.brand.name}
                </p>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-[#dcfce7] px-1.5 py-0.5 text-[9px] font-semibold leading-none text-[#15803d]">
                  <Crown className="size-2.5" />
                  <span>{data.brand.badge}</span>
                </span>
              </div>
              <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[#71717a]">
                <Lock className="size-2.5 text-[#9ca3af]" />
                <span>{data.brand.visibility}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <ChevronsUpDown className="size-3.5 text-[#9ca3af]" />
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
                className="ml-0.5 rounded-md p-1 text-[#71717a] hover:bg-[#f4f4f5] @4xl:hidden cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Breadcrumb + Greeting */}
        <div className="mt-4">
          <div className="flex items-center gap-1 text-[10px] text-[#9ca3af]">
            <span>{data.brand.name}</span>
            <ChevronRight className="size-2.5" />
            <span className="font-medium text-[#52525b]">{activeLabel}</span>
          </div>
          <h2 className="mt-1.5 text-[15.5px] font-semibold leading-[1.28] tracking-[-0.02em] text-[#111827]">
            <span className="block">{data.user.greetingPrefix}</span>
            <span className="block">{data.user.name} 👋</span>
          </h2>
        </div>

        {/* Navigation Groups */}
        <LayoutGroup id="design-office-sidebar">
          <nav aria-label="Dashboard navigation" className="mt-5 space-y-4">
            {data.navGroups.map((group, groupIdx) => {
              const isCollapsed = Boolean(collapsedGroups[group.title]);
              return (
                <div
                  key={group.title}
                  className={cn(
                    groupIdx > 0 && "border-t border-[#f1f1f4] pt-3.5",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.title)}
                    className="flex w-full items-center justify-between px-1 text-[10px] font-medium tracking-[0.06em] text-[#9ca3af] uppercase hover:text-[#52525b] cursor-pointer"
                  >
                    <span>{group.title}</span>
                    <ChevronUp
                      className={cn(
                        "size-3 transition-transform duration-200",
                        isCollapsed && "rotate-180",
                      )}
                    />
                  </button>

                  {!isCollapsed && (
                    <ul className="mt-2 space-y-1">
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
                                "relative flex w-full items-center justify-between rounded-full px-3 py-2 text-left text-[12px] transition-colors cursor-pointer",
                                isActive
                                  ? "font-medium text-white"
                                  : "font-normal text-[#3f3f46] hover:bg-[#f4f4f5] hover:text-[#111827]",
                              )}
                            >
                              {isActive && (
                                <motion.span
                                  layoutId="design-office-active-pill"
                                  transition={{
                                    type: "spring",
                                    stiffness: 380,
                                    damping: 32,
                                  }}
                                  className="absolute inset-0 rounded-full bg-gradient-to-b from-[#2c2c30] to-[#09090b]"
                                />
                              )}
                              <span className="relative z-10 flex items-center gap-2.5">
                                <Icon
                                  className={cn(
                                    "size-3.5 shrink-0 transition-colors",
                                    isActive ? "text-white" : "text-[#71717a]",
                                  )}
                                />
                                <span>{item.label}</span>
                              </span>
                              {"badge" in item && typeof item.badge === "number" && (
                                <span className="relative z-10 inline-flex size-4 items-center justify-center rounded-full bg-[#f97316] text-[9.5px] font-semibold leading-none tabular-nums text-white">
                                  {item.badge}
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              );
            })}
          </nav>
        </LayoutGroup>
      </div>

      {/* Bottom User Profile */}
      <div className="mt-5 flex items-center justify-between gap-2 border-t border-[#f1f1f4] pt-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={data.user.avatar}
            alt={data.user.name}
            className="size-8 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-[11.5px] font-semibold leading-tight text-[#111827]">
              {data.user.name}
            </p>
            <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-[#71717a]">
              <span className="size-1.5 shrink-0 rounded-full bg-[#10b981]" />
              <span className="truncate">{data.user.email}</span>
            </p>
          </div>
        </div>
        <MoreHorizontal className="size-3.5 shrink-0 text-[#71717a]" />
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
      <aside className="hidden h-full w-[220px] shrink-0 overflow-y-auto border-r border-[#ececef] bg-white @4xl:block [scrollbar-width:thin] [scrollbar-color:#d4d4d8_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#d4d4d8]">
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
              className="relative z-10 h-full w-[236px] shrink-0 overflow-y-auto border-r border-[#ececef] bg-white [scrollbar-width:thin] [scrollbar-color:#d4d4d8_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#d4d4d8]"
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
