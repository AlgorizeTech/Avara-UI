"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import {
  BarChart2,
  Box,
  Check,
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
  const [userStatus, setUserStatus] = useState<string>(data.user.defaultStatus ?? "online");
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!userMenuOpen) return;
    const handlePointerDown = (e: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setUserMenuOpen(false);
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [userMenuOpen]);

  const currentStatus =
    data.user.statuses.find((s) => s.id === userStatus) ?? data.user.statuses[0];

  const toggleGroup = (title: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const activeLabel =
    data.navGroups
      .flatMap((g) => g.items)
      .find((item) => item.id === activeNav)?.label ?? "Dashboard";

  return (
    <div className="flex h-full min-h-full flex-col justify-between bg-[var(--do-bg)] px-3.5 py-4 text-[color:var(--do-text)]">
      <div>
        {/* Workspace Header */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]">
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
                <p className="truncate text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                  {data.brand.name}
                </p>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-[var(--do-green-bg)] px-1.5 py-0.5 text-[9px] font-semibold leading-none text-[color:var(--do-green-text)]">
                  <Crown className="size-2.5" />
                  <span>{data.brand.badge}</span>
                </span>
              </div>
              <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[color:var(--do-text-subtle)]">
                <Lock className="size-2.5 text-[color:var(--do-text-faint)]" />
                <span>{data.brand.visibility}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <ChevronsUpDown className="size-3.5 text-[color:var(--do-text-faint)]" />
            {onCloseMobile && (
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close sidebar"
                className="ml-0.5 rounded-md p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-muted)] @4xl:hidden cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Breadcrumb + Greeting */}
        <div className="mt-4">
          <div className="flex items-center gap-1 text-[10px] text-[color:var(--do-text-faint)]">
            <span>{data.brand.name}</span>
            <ChevronRight className="size-2.5" />
            <span className="font-medium text-[color:var(--do-text-muted)]">{activeLabel}</span>
          </div>
          <h2 className="mt-1.5 text-[15.5px] font-semibold leading-[1.28] tracking-[-0.02em] text-[color:var(--do-text)]">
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
                    groupIdx > 0 && "border-t border-[color:var(--do-border-subtle)] pt-3.5",
                  )}
                >
                  <button
                    type="button"
                    onClick={() => toggleGroup(group.title)}
                    className="flex w-full items-center justify-between px-1 text-[10px] font-medium tracking-[0.06em] text-[color:var(--do-text-faint)] uppercase hover:text-[color:var(--do-text-muted)] cursor-pointer"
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
                                  : "font-normal text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted)] hover:text-[color:var(--do-text)]",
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
                                  className="absolute inset-0 rounded-full bg-gradient-to-b from-[var(--do-pill-from)] to-[var(--do-pill-to)] ring-1 ring-white/10"
                                />
                              )}
                              <span className="relative z-10 flex items-center gap-2.5">
                                <Icon
                                  className={cn(
                                    "size-3.5 shrink-0 transition-colors",
                                    isActive ? "text-white" : "text-[color:var(--do-text-subtle)]",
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
      <div
        ref={userMenuRef}
        className="relative mt-5 flex items-center justify-between gap-2 border-t border-[color:var(--do-border-subtle)] pt-3"
      >
        <AnimatePresence>
          {userMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: 6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.97 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="absolute bottom-full left-0 right-0 z-30 mb-2 overflow-hidden rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.22)]"
            >
              {/* Status Switcher */}
              <div className="px-2 py-1">
                <p className="mb-1.5 text-[9.5px] font-semibold tracking-[0.06em] text-[color:var(--do-text-faint)] uppercase">
                  {data.user.quickMenu.statusTitle}
                </p>
                <div className="space-y-0.5">
                  {data.user.statuses.map((status) => {
                    const isSelected = status.id === currentStatus.id;
                    return (
                      <button
                        key={status.id}
                        type="button"
                        onClick={() => setUserStatus(status.id)}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-2 py-1.5 text-[11px] transition-colors cursor-pointer",
                          isSelected
                            ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                            : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-surface)] hover:text-[color:var(--do-text)]",
                        )}
                      >
                        <span className="flex items-center gap-2">
                          <span
                            className="size-2 shrink-0 rounded-full"
                            style={{ backgroundColor: status.dotColor }}
                          />
                          <span>{status.label}</span>
                        </span>
                        {isSelected && <Check className="size-3 text-[color:var(--do-text)]" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="my-1 border-t border-[color:var(--do-border-subtle)]" />

              {/* Quick Navigation & Sign Out */}
              <div className="space-y-0.5">
                {data.user.quickMenu.items.map((item) => {
                  const Icon = NAV_ICON_MAP[item.icon] ?? Settings;
                  const isDanger = "danger" in item && Boolean(item.danger);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setUserMenuOpen(false);
                        onSelectNav(item.id);
                        onCloseMobile?.();
                      }}
                      className={cn(
                        "flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left text-[11px] font-medium transition-colors cursor-pointer",
                        isDanger
                          ? "text-[color:var(--do-red-text)] hover:bg-[var(--do-red-bg)]"
                          : "text-[color:var(--do-text-secondary)] hover:bg-[var(--do-surface)] hover:text-[color:var(--do-text)]",
                      )}
                    >
                      <Icon
                        className={cn(
                          "size-3.5 shrink-0",
                          isDanger ? "text-[color:var(--do-red-text)]" : "text-[color:var(--do-text-subtle)]",
                        )}
                      />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex min-w-0 items-center gap-2.5">
          <img
            src={data.user.avatar}
            alt={data.user.name}
            className="size-8 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0">
            <p className="truncate text-[11.5px] font-semibold leading-tight text-[color:var(--do-text)]">
              {data.user.name}
            </p>
            <p className="mt-0.5 flex items-center gap-1 truncate text-[10px] text-[color:var(--do-text-subtle)]">
              <span
                className="size-1.5 shrink-0 rounded-full transition-colors"
                style={{ backgroundColor: currentStatus.dotColor }}
              />
              <span className="truncate">{data.user.email}</span>
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setUserMenuOpen((prev) => !prev)}
          aria-label="Open user quick menu"
          aria-expanded={userMenuOpen}
          className={cn(
            "rounded-md p-1 text-[color:var(--do-text-subtle)] transition-colors hover:bg-[var(--do-muted)] hover:text-[color:var(--do-text)] cursor-pointer",
            userMenuOpen && "bg-[var(--do-muted)] text-[color:var(--do-text)]",
          )}
        >
          <MoreHorizontal className="size-3.5 shrink-0" />
        </button>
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
      <aside className="hidden h-full w-[220px] shrink-0 overflow-y-auto border-r border-[color:var(--do-border)] bg-[var(--do-bg)] @4xl:block [scrollbar-width:thin] [scrollbar-color:var(--do-scrollbar)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--do-scrollbar)]">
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
              className="absolute inset-0 bg-black/40 backdrop-blur-[1px]"
            />
            <motion.aside
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 h-full w-[236px] shrink-0 overflow-y-auto border-r border-[color:var(--do-border)] bg-[var(--do-bg)] [scrollbar-width:thin] [scrollbar-color:var(--do-scrollbar)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--do-scrollbar)]"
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
