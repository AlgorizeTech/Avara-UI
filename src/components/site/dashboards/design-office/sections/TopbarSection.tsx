"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  Bell,
  Calendar,
  Check,
  CheckCheck,
  ChevronDown,
  Menu,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Target,
  TrendingUp,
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

const NOTIF_META: Record<
  string,
  { icon: React.ComponentType<{ className?: string }>; bg: string; fg: string }
> = {
  order: { icon: ShoppingBag, bg: "bg-[#f4f4f5]", fg: "text-[#18181b]" },
  traffic: { icon: TrendingUp, bg: "bg-[#ecfdf3]", fg: "text-[#16a34a]" },
  goal: { icon: Target, bg: "bg-[#eff6ff]", fg: "text-[#2563eb]" },
};

type OpenMenu = "invite" | "period" | "filter" | "notifications" | null;
type InviteStep = "list" | "avatar" | "details";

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
  const [inviteStep, setInviteStep] = useState<InviteStep>("list");
  const [selectedAvatar, setSelectedAvatar] = useState(
    data.topbar.avatarPresets[0] ?? data.user.avatar,
  );
  const [inviteName, setInviteName] = useState("");
  const [inviteRole, setInviteRole] = useState("");
  const [readIds, setReadIds] = useState<Record<string, boolean>>({});
  const [exported, setExported] = useState(false);
  const controlsRef = useRef<HTMLDivElement>(null);

  const unreadCount = data.topbar.notifications.filter(
    (n) => !readIds[n.id],
  ).length;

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
        role: inviteRole.trim() || "Team Member",
        src: selectedAvatar,
      },
    ]);
    setInviteName("");
    setInviteRole("");
    setInviteStep("list");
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
    <header
      ref={controlsRef}
      className="relative z-20 flex items-center justify-between gap-1.5 border-b border-[#f0f0f3] bg-white px-3 py-2.5 @sm:gap-2 @md:px-5 @md:py-3"
    >
      {/* Left: Mobile Menu + Search */}
      <div className="flex min-w-0 flex-1 items-center gap-1.5 @sm:gap-2.5">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="Open menu"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#e4e4e7] bg-white text-[#3f3f46] hover:bg-[#f4f4f5] @4xl:hidden cursor-pointer"
        >
          <Menu className="size-4" />
        </button>

        <div className="relative min-w-[72px] w-full max-w-[210px]">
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
      <div className="flex shrink-0 items-center gap-1.5 @md:gap-2">
        {/* Overlapping Avatars + Invite */}
        <div className="flex items-center">
          <div className="flex -space-x-2">
            {team.slice(0, 4).map((member, idx) => (
              <img
                key={`${member.name}-${idx}`}
                src={member.src}
                alt={member.name}
                title={member.name}
                className={cn(
                  "size-6 rounded-full object-cover ring-2 ring-white",
                  idx >= 2 && "hidden @sm:block",
                )}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setInviteStep("list");
              setOpenMenu((prev) => (prev === "invite" ? null : "invite"));
            }}
            aria-label="Invite team member"
            className="-ml-1.5 flex size-6 items-center justify-center rounded-full bg-[#18181b] text-white ring-2 ring-white hover:bg-[#27272a] cursor-pointer"
          >
            <Plus className="size-3" />
          </button>

          <AnimatePresence>
            {openMenu === "invite" && (
              <motion.div
                initial={{ opacity: 0, y: -6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4, scale: 0.98 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute left-2 right-2 top-12 z-30 mx-auto max-w-[300px] overflow-hidden rounded-2xl border border-[#e4e4e7] bg-white shadow-[0_14px_34px_-10px_rgba(16,24,40,0.16)] @md:left-auto @md:right-5 @md:mx-0 @md:w-[284px]"
              >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-[#f0f0f3] bg-[#fafafa] px-3.5 py-2.5">
                  <div className="flex items-center gap-2">
                    {inviteStep !== "list" && (
                      <button
                        type="button"
                        onClick={() =>
                          setInviteStep(
                            inviteStep === "details" ? "avatar" : "list",
                          )
                        }
                        aria-label="Go back"
                        className="rounded-md p-0.5 text-[#52525b] hover:bg-[#ececef] hover:text-[#111827] cursor-pointer"
                      >
                        <ArrowLeft className="size-3.5" />
                      </button>
                    )}
                    <span className="text-[12px] font-semibold text-[#111827]">
                      {inviteStep === "list"
                        ? "Team Members"
                        : inviteStep === "avatar"
                          ? "Choose Avatar"
                          : "Member Details"}
                    </span>
                    {inviteStep === "list" && (
                      <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#18181b] px-1.5 text-[9.5px] font-semibold leading-none tabular-nums text-white">
                        {team.length}
                      </span>
                    )}
                  </div>
                  {inviteStep === "list" ? (
                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-[#16a34a]">
                      <span className="size-1.5 rounded-full bg-[#10b981]" />
                      <span>Online</span>
                    </span>
                  ) : (
                    <span className="text-[10px] font-medium text-[#71717a] tabular-nums">
                      Step {inviteStep === "avatar" ? "1" : "2"} of 2
                    </span>
                  )}
                </div>

                {/* Step 0: Member List */}
                {inviteStep === "list" && (
                  <>
                    <div className="max-h-44 divide-y divide-[#f4f4f5] overflow-y-auto p-1.5">
                      {team.map((m, idx) => (
                        <div
                          key={`${m.name}-${idx}`}
                          className="flex items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 hover:bg-[#fafafa]"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <img
                              src={m.src}
                              alt={m.name}
                              className="size-7 shrink-0 rounded-full object-cover ring-1 ring-[#ececef]"
                            />
                            <div className="min-w-0">
                              <p className="truncate text-[11.5px] font-medium text-[#111827]">
                                {m.name}
                              </p>
                              <p className="truncate text-[10px] text-[#71717a]">
                                {m.role}
                              </p>
                            </div>
                          </div>
                          <span className="size-1.5 shrink-0 rounded-full bg-[#10b981]" />
                        </div>
                      ))}
                    </div>

                    <div className="border-t border-[#f0f0f3] bg-[#fafafa] p-2.5">
                      <button
                        type="button"
                        onClick={() => setInviteStep("avatar")}
                        className="flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-[#18181b] text-[11px] font-medium text-white hover:bg-[#27272a] cursor-pointer"
                      >
                        <Plus className="size-3.5" />
                        <span>Invite Member</span>
                      </button>
                    </div>
                  </>
                )}

                {/* Step 1: Choose Avatar */}
                {inviteStep === "avatar" && (
                  <div className="p-3">
                    <p className="text-[10.5px] text-[#71717a]">
                      Pick an avatar for the new teammate:
                    </p>
                    <div className="mt-2.5 grid grid-cols-4 gap-2">
                      {data.topbar.avatarPresets.map((avatarUrl) => {
                        const isSelected = selectedAvatar === avatarUrl;
                        return (
                          <button
                            key={avatarUrl}
                            type="button"
                            onClick={() => setSelectedAvatar(avatarUrl)}
                            className={cn(
                              "relative flex items-center justify-center rounded-xl p-1 transition-all cursor-pointer",
                              isSelected
                                ? "bg-[#f4f4f5] ring-2 ring-[#18181b]"
                                : "hover:bg-[#fafafa] ring-1 ring-[#ececef]",
                            )}
                          >
                            <img
                              src={avatarUrl}
                              alt="Avatar preset"
                              className="size-11 rounded-full object-cover"
                            />
                            {isSelected && (
                              <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[#18181b] text-white ring-2 ring-white">
                                <Check className="size-2.5" />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => setInviteStep("details")}
                      className="mt-3 flex h-8 w-full items-center justify-center rounded-lg bg-[#18181b] text-[11px] font-medium text-white hover:bg-[#27272a] cursor-pointer"
                    >
                      Next
                    </button>
                  </div>
                )}

                {/* Step 2: Enter Name & Role */}
                {inviteStep === "details" && (
                  <form onSubmit={handleAddMember} className="p-3 space-y-2.5">
                    <div className="flex items-center gap-2.5 rounded-xl border border-[#f0f0f3] bg-[#fafafa] p-2">
                      <img
                        src={selectedAvatar}
                        alt="Selected avatar"
                        className="size-9 rounded-full object-cover ring-1 ring-[#e4e4e7]"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-[11.5px] font-medium text-[#111827]">
                          {inviteName.trim() || "New Member"}
                        </p>
                        <p className="truncate text-[10px] text-[#71717a]">
                          {inviteRole.trim() || "Team Member"}
                        </p>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={inviteName}
                      onChange={(e) => setInviteName(e.target.value)}
                      placeholder={data.topbar.invitePlaceholder}
                      autoFocus
                      className="h-8 w-full rounded-lg border border-[#e4e4e7] bg-white px-2.5 text-[11px] text-[#111827] placeholder:text-[#9ca3af] outline-none focus:border-[#18181b]"
                    />
                    <input
                      type="text"
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value)}
                      placeholder={data.topbar.rolePlaceholder}
                      className="h-8 w-full rounded-lg border border-[#e4e4e7] bg-white px-2.5 text-[11px] text-[#111827] placeholder:text-[#9ca3af] outline-none focus:border-[#18181b]"
                    />

                    <button
                      type="submit"
                      disabled={!inviteName.trim()}
                      className="flex h-8 w-full items-center justify-center rounded-lg bg-[#18181b] text-[11px] font-medium text-white hover:bg-[#27272a] disabled:opacity-45 cursor-pointer"
                    >
                      Add Member
                    </button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-1.5 @md:gap-2">
          {/* Period Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "period" ? null : "period"))
              }
              aria-label={`Period: ${currentPeriod.label}`}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#e4e4e7] bg-white px-2 text-[10.5px] font-medium text-[#3f3f46] hover:bg-[#fafafa] @sm:gap-1.5 @sm:px-2.5 @sm:text-[11px] cursor-pointer"
            >
              <Calendar className="size-3 text-[#71717a]" />
              <span className="hidden @md:inline">{currentPeriod.label}</span>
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
          <div className="relative inline-flex">
            <button
              type="button"
              onClick={() =>
                setOpenMenu((prev) => (prev === "filter" ? null : "filter"))
              }
              aria-label={data.topbar.filterLabel}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#e4e4e7] bg-white px-2 text-[10.5px] font-medium text-[#3f3f46] hover:bg-[#fafafa] @sm:gap-1.5 @sm:px-2.5 @sm:text-[11px] cursor-pointer"
            >
              <SlidersHorizontal className="size-3 text-[#71717a]" />
              <span className="hidden @md:inline">{data.topbar.filterLabel}</span>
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
          <div>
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

            <AnimatePresence>
              {openMenu === "notifications" && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -4, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute left-2 right-2 top-12 z-30 mx-auto max-w-[310px] overflow-hidden rounded-2xl border border-[#e4e4e7] bg-white shadow-[0_14px_34px_-10px_rgba(16,24,40,0.16)] @md:left-auto @md:right-5 @md:mx-0 @md:w-[310px]"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between border-b border-[#f0f0f3] bg-[#fafafa] px-3.5 py-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-semibold text-[#111827]">
                        {data.topbar.notificationsTitle}
                      </span>
                      {unreadCount > 0 && (
                        <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#18181b] px-1.5 text-[9.5px] font-semibold leading-none tabular-nums text-white">
                          {unreadCount}
                        </span>
                      )}
                    </div>
                    {unreadCount > 0 ? (
                      <button
                        type="button"
                        onClick={() => {
                          const all: Record<string, boolean> = {};
                          data.topbar.notifications.forEach((n) => {
                            all[n.id] = true;
                          });
                          setReadIds(all);
                        }}
                        className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#52525b] hover:text-[#111827] cursor-pointer"
                      >
                        <CheckCheck className="size-3" />
                        <span>{data.topbar.markReadLabel}</span>
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10.5px] font-medium text-[#16a34a]">
                        <CheckCheck className="size-3" />
                        <span>{data.topbar.markedAllLabel}</span>
                      </span>
                    )}
                  </div>

                  {/* Items */}
                  <ul className="divide-y divide-[#f4f4f5] p-1.5">
                    {data.topbar.notifications.map((n) => {
                      const isRead = Boolean(readIds[n.id]);
                      const meta = NOTIF_META[n.type] ?? NOTIF_META.order;
                      const NotifIcon = meta.icon;
                      return (
                        <li key={n.id}>
                          <button
                            type="button"
                            onClick={() =>
                              setReadIds((prev) => ({ ...prev, [n.id]: true }))
                            }
                            className={cn(
                              "flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2.5 text-left transition-colors hover:bg-[#fafafa] cursor-pointer",
                              !isRead && "bg-[#fbfbfd]",
                            )}
                          >
                            <span
                              className={cn(
                                "mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg",
                                meta.bg,
                                meta.fg,
                              )}
                            >
                              <NotifIcon className="size-3.5" />
                            </span>

                            <div className="min-w-0 flex-1">
                              <div className="flex items-start justify-between gap-2">
                                <p
                                  className={cn(
                                    "text-[11.5px] leading-snug text-[#111827]",
                                    !isRead ? "font-semibold" : "font-medium",
                                  )}
                                >
                                  {n.title}
                                </p>
                                <div className="flex shrink-0 items-center gap-1.5 pt-0.5">
                                  <span className="text-[9.5px] text-[#9ca3af] tabular-nums">
                                    {n.time}
                                  </span>
                                  {!isRead && (
                                    <span className="size-1.5 rounded-full bg-[#3b82f6]" />
                                  )}
                                </div>
                              </div>
                              <p className="mt-0.5 text-[10.5px] text-[#71717a]">
                                {n.detail}
                              </p>
                            </div>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Export Button */}
          <button
            type="button"
            onClick={handleExport}
            aria-label={data.topbar.exportLabel}
            className="inline-flex h-8 items-center gap-1 rounded-lg bg-[#18181b] px-2.5 text-[10.5px] font-medium text-white hover:bg-[#27272a] @md:gap-1.5 @md:px-3 @md:text-[11px] cursor-pointer"
          >
            <Upload className="size-3" />
            <span className="hidden @md:inline">
              {exported ? data.topbar.exportedLabel : data.topbar.exportLabel}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
