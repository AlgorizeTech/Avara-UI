"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  Bell,
  Calendar,
  Check,
  ChevronDown,
  Menu,
  Plus,
  Search,
  SlidersHorizontal,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import data from "../data.json";

interface TopbarSectionProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedPeriod: string;
  onPeriodChange: (periodId: string) => void;
  selectedChannel: string;
  onChannelChange: (channel: string) => void;
  onOpenMobileMenu: () => void;
}

type OpenMenu = "invite" | "period" | "filter" | "notifications" | null;

export function TopbarSection({
  searchQuery,
  onSearchChange,
  selectedPeriod,
  onPeriodChange,
  selectedChannel,
  onChannelChange,
  onOpenMobileMenu,
}: TopbarSectionProps) {
  const [openMenu, setOpenMenu] = useState<OpenMenu>(null);
  const [team, setTeam] = useState(data.topbar.teamAvatars);
  const [inviteName, setInviteName] = useState("");
  const [unreadCount, setUnreadCount] = useState(
    data.topbar.notifications.length,
  );
  const [exported, setExported] = useState(false);
  const controlsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        controlsRef.current &&
        !controlsRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentPeriod =
    data.topbar.periods.find((p) => p.id === selectedPeriod) ??
    data.topbar.periods[1];

  const handleAddMember = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inviteName.trim();
    if (!trimmed) return;
    setTeam((prev) => [
      ...prev,
      {
        name: trimmed,
        src: data.user.avatar,
      },
    ]);
    setInviteName("");
    setOpenMenu(null);
  };

  const handleExport = () => {
    const rows = [
      ["Metric", "Value", "Change", "Period"],
      ...data.kpis.map((k) => [k.title, k.value, k.delta, currentPeriod.label]),
    ];
    const csv = rows.map((r) => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `design-office-${currentPeriod.id}-report.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExported(true);
    window.setTimeout(() => setExported(false), 1800);
  };

  return (
    <header className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[#f0f0f3] bg-white px-4 py-3 @md:px-5">
      {/* Left: Mobile Menu + Search */}
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#e4e4e7] bg-white text-[#3f3f46] hover:bg-[#f4f4f5] @4xl:hidden cursor-pointer"
        >
          <Menu className="size-4" />
        </button>

        <div className="relative w-full max-w-[210px]">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-[#9ca3af]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={data.topbar.searchPlaceholder}
            className="h-8 w-full rounded-lg border border-[#e4e4e7] bg-[#fafafa] pl-8 pr-6 text-[11.5px] text-[#111827] placeholder:text-[#9ca3af] outline-none focus:border-[#d4d4d8] focus:bg-white"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#9ca3af] hover:text-[#111827] cursor-pointer"
            >
              <X className="size-3" />
            </button>
          )}
        </div>
      </div>

      {/* Right: Team Avatars + Period + Filter + Bell + Export */}
      <div ref={controlsRef} className="relative flex flex-wrap items-center gap-2">
        {/* Overlapping Avatars + Invite */}
        <div className="relative hidden items-center @md:flex">
          <div className="flex -space-x-2">
            {team.slice(0, 5).map((member, idx) => (
              <img
                key={`${member.name}-${idx}`}
                src={member.src}
                alt={member.name}
                title={member.name}
                className="size-6 rounded-full object-cover ring-2 ring-white"
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === "invite" ? null : "invite"))
            }
            aria-label="Invite team member"
            className="-ml-1.5 flex size-6 items-center justify-center rounded-full bg-[#18181b] text-white ring-2 ring-white hover:bg-[#27272a] cursor-pointer"
          >
            <Plus className="size-3" />
          </button>

          {openMenu === "invite" && (
            <div className="absolute right-0 top-9 z-30 w-56 rounded-xl border border-[#e4e4e7] bg-white p-2.5 shadow-lg">
              <p className="text-[10.5px] font-semibold text-[#111827]">
                Team ({team.length})
              </p>
              <div className="mt-1.5 max-h-24 space-y-1 overflow-y-auto">
                {team.map((m, idx) => (
                  <div
                    key={`${m.name}-${idx}`}
                    className="flex items-center gap-2 text-[11px] text-[#3f3f46]"
                  >
                    <img
                      src={m.src}
                      alt={m.name}
                      className="size-4 rounded-full object-cover"
                    />
                    <span className="truncate">{m.name}</span>
                  </div>
                ))}
              </div>
              <form onSubmit={handleAddMember} className="mt-2 flex gap-1">
                <input
                  type="text"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  placeholder={data.topbar.invitePlaceholder}
                  className="h-7 min-w-0 flex-1 rounded-md border border-[#e4e4e7] px-2 text-[11px] outline-none focus:border-[#18181b]"
                />
                <button
                  type="submit"
                  className="h-7 rounded-md bg-[#18181b] px-2 text-[10.5px] font-medium text-white hover:bg-[#27272a] cursor-pointer"
                >
                  Add
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Period Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === "period" ? null : "period"))
            }
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#e4e4e7] bg-white px-2.5 text-[11px] font-medium text-[#3f3f46] hover:bg-[#fafafa] cursor-pointer"
          >
            <Calendar className="size-3 text-[#71717a]" />
            <span>{currentPeriod.label}</span>
            <ChevronDown className="size-3 text-[#71717a]" />
          </button>

          {openMenu === "period" && (
            <div className="absolute right-0 top-9 z-30 w-40 rounded-xl border border-[#e4e4e7] bg-white p-1 shadow-lg">
              {data.topbar.periods.map((period) => {
                const active = period.id === currentPeriod.id;
                return (
                  <button
                    key={period.id}
                    type="button"
                    onClick={() => {
                      onPeriodChange(period.id);
                      setOpenMenu(null);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[11px] cursor-pointer",
                      active
                        ? "bg-[#f4f4f5] font-semibold text-[#111827]"
                        : "text-[#52525b] hover:bg-[#fafafa]",
                    )}
                  >
                    <span>{period.label}</span>
                    {active && <Check className="size-3 text-[#111827]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Filter Button */}
        <div className="relative hidden @sm:inline-flex">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) => (prev === "filter" ? null : "filter"))
            }
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-[#e4e4e7] bg-white px-2.5 text-[11px] font-medium text-[#3f3f46] hover:bg-[#fafafa] cursor-pointer"
          >
            <SlidersHorizontal className="size-3 text-[#71717a]" />
            <span>{data.topbar.filterLabel}</span>
          </button>

          {openMenu === "filter" && (
            <div className="absolute right-0 top-9 z-30 w-40 rounded-xl border border-[#e4e4e7] bg-white p-1 shadow-lg">
              {data.topbar.channelFilters.map((ch) => {
                const active = ch === selectedChannel;
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => {
                      onChannelChange(ch);
                      setOpenMenu(null);
                    }}
                    className={cn(
                      "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[11px] cursor-pointer",
                      active
                        ? "bg-[#f4f4f5] font-semibold text-[#111827]"
                        : "text-[#52525b] hover:bg-[#fafafa]",
                    )}
                  >
                    <span>{ch}</span>
                    {active && <Check className="size-3 text-[#111827]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Notification Bell */}
        <div className="relative">
          <button
            type="button"
            onClick={() =>
              setOpenMenu((prev) =>
                prev === "notifications" ? null : "notifications",
              )
            }
            aria-label="Notifications"
            className="relative flex size-8 items-center justify-center rounded-lg border border-[#e4e4e7] bg-white text-[#52525b] hover:bg-[#fafafa] cursor-pointer"
          >
            <Bell className="size-3.5" />
            {unreadCount > 0 && (
              <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-[#ef4444]" />
            )}
          </button>

          {openMenu === "notifications" && (
            <div className="absolute right-0 top-9 z-30 w-64 rounded-xl border border-[#e4e4e7] bg-white p-2.5 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[#111827]">
                  {data.topbar.notificationsTitle}
                </span>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setUnreadCount(0)}
                    className="text-[10px] font-medium text-[#3b82f6] hover:underline cursor-pointer"
                  >
                    {data.topbar.markReadLabel}
                  </button>
                )}
              </div>
              <ul className="mt-2 space-y-1.5">
                {data.topbar.notifications.map((n) => (
                  <li
                    key={n.id}
                    className="rounded-lg bg-[#fafafa] px-2.5 py-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[11px] font-medium text-[#111827]">
                        {n.title}
                      </p>
                      <span className="shrink-0 text-[9.5px] text-[#9ca3af]">
                        {n.time}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[10px] text-[#71717a]">
                      {n.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Export Button */}
        <button
          type="button"
          onClick={handleExport}
          className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#18181b] px-3 text-[11px] font-medium text-white hover:bg-[#27272a] cursor-pointer"
        >
          <Upload className="size-3" />
          <span>{exported ? data.topbar.exportedLabel : data.topbar.exportLabel}</span>
        </button>
      </div>
    </header>
  );
}
