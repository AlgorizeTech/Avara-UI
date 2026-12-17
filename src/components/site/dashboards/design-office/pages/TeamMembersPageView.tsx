"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Mail,
  Plus,
  Shield,
  SlidersHorizontal,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

type MemberItem = (typeof data.teamMembersPage.members)[number];

const KPI_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  check: CheckCircle2,
  shield: Shield,
  mail: Mail,
};

const MEMBER_STATUS_BADGE: Record<string, string> = {
  Active: "bg-[var(--do-green-bg)] text-[color:var(--do-green-text)]",
  Away: "bg-[var(--do-amber-bg)] text-[color:var(--do-amber-text)]",
  Invited: "bg-[var(--do-blue-bg)] text-[color:var(--do-blue-text)]",
};

const ALL_PERMISSIONS = [
  "Manage Billing",
  "Edit Products",
  "Export Reports",
  "Invite Users",
];

export function TeamMembersPageView({
  searchQuery = "",
}: {
  searchQuery?: string;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { title, subtitle, inviteLabel, roles, statuses, kpis } =
    data.teamMembersPage;

  const [members, setMembers] = useState<MemberItem[]>(
    data.teamMembersPage.members,
  );
  const [selectedRole, setSelectedRole] = useState(roles[0]);
  const [selectedStatus, setSelectedStatus] = useState(statuses[0]);
  const [statusOpen, setStatusOpen] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 5;

  const [activeMember, setActiveMember] = useState<MemberItem | null>(null);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteStep, setInviteStep] = useState<"avatar" | "details">("avatar");
  const [inviteAvatar, setInviteAvatar] = useState(
    data.topbar.avatarPresets[0] ?? data.user.avatar,
  );
  const [inviteName, setInviteName] = useState("");
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Designer");
  const [inviteDept, setInviteDept] = useState("Product");

  const statusRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (statusRef.current && !statusRef.current.contains(e.target as Node)) {
        setStatusOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return members.filter((m) => {
      const matchRole = selectedRole === "All" || m.role === selectedRole;
      const matchStatus =
        selectedStatus === "All Status" || m.status === selectedStatus;
      const matchSearch =
        !q ||
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q);
      return matchRole && matchStatus && matchSearch;
    });
  }, [members, selectedRole, selectedStatus, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / perPage));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * perPage;
  const paginatedMembers = filteredMembers.slice(startIdx, startIdx + perPage);

  const handleTogglePermission = (memberId: string, perm: string) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        const has = m.permissions.includes(perm);
        const nextPerms = has
          ? m.permissions.filter((p) => p !== perm)
          : [...m.permissions, perm];
        const updated = { ...m, permissions: nextPerms };
        if (activeMember?.id === memberId) setActiveMember(updated);
        return updated;
      }),
    );
  };

  const handleChangeMemberRole = (memberId: string, nextRole: string) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.id !== memberId) return m;
        const updated = { ...m, role: nextRole };
        if (activeMember?.id === memberId) setActiveMember(updated);
        return updated;
      }),
    );
  };

  const handleRemoveMember = (memberId: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId));
    setActiveMember(null);
  };

  const handleInviteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const name = inviteName.trim();
    if (!name) return;
    const created: MemberItem = {
      id: `MEM-0${members.length + 1}`,
      name,
      email:
        inviteEmail.trim() ||
        `${name.toLowerCase().replace(/\s+/g, ".")}@designoffice.io`,
      role: inviteRole,
      department: inviteDept.trim() || "Product",
      status: "Invited",
      lastActive: "Invite sent just now",
      avatar: inviteAvatar,
      permissions:
        inviteRole === "Admin"
          ? [...ALL_PERMISSIONS]
          : ["Edit Products", "Export Reports"],
    };
    setMembers((prev) => [created, ...prev]);
    setInviteName("");
    setInviteEmail("");
    setInviteStep("avatar");
    setShowInviteModal(false);
    setPage(1);
  };

  return (
    <div className="space-y-3.5">
      {/* Header Row */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-start justify-between gap-3"
      >
        <div className="min-w-0">
          <h1 className="text-[17px] font-semibold tracking-[-0.02em] text-[color:var(--do-text)]">
            {title}
          </h1>
          <p className="mt-0.5 text-[11px] @sm:text-[11.5px] text-[color:var(--do-text-subtle)]">
            {subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setInviteStep("avatar");
            setShowInviteModal(true);
          }}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-2.5 @sm:px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>{inviteLabel}</span>
        </button>
      </motion.div>

      {/* Two-Layer KPI Strip */}
      <section className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @4xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = KPI_ICON_MAP[kpi.icon] ?? Users;
          const isUp = kpi.trend === "up";
          const dynamicVal =
            kpi.id === "tm-total"
              ? members.length
              : kpi.id === "tm-online"
                ? members.filter((m) => m.status === "Active").length
                : kpi.id === "tm-admins"
                  ? members.filter((m) => m.role === "Admin").length
                  : members.filter((m) => m.status === "Invited").length;

          return (
            <motion.article
              key={kpi.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[14px] border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1"
            >
              <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                <Icon className="size-3 text-[color:var(--do-text-muted)]" />
                <span>{kpi.title}</span>
              </div>
              <div className="rounded-[10px] border border-[color:var(--do-border)] bg-[var(--do-card)] px-3 py-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[20px] font-semibold leading-none tracking-[-0.025em] text-[color:var(--do-text)] tabular-nums">
                    <CountUpNumber value={dynamicVal} />
                  </span>
                  <ArrowUpRight className="size-3.5 shrink-0 text-[color:var(--do-text-muted)]" />
                </div>
                <div className="mt-2.5 flex items-center gap-1.5 text-[10.5px]">
                  <span
                    className={cn(
                      "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold tabular-nums",
                      isUp
                        ? "bg-[var(--do-green-bg)] text-[color:var(--do-green-text)]"
                        : "bg-[var(--do-red-bg)] text-[color:var(--do-red-text)]",
                    )}
                  >
                    {isUp ? (
                      <ArrowUpRight className="size-2.5" />
                    ) : (
                      <ArrowDownRight className="size-2.5" />
                    )}
                    <span>{kpi.delta}</span>
                  </span>
                  <span className="text-[color:var(--do-text-subtle)]">{kpi.note}</span>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Member Directory Card */}
      <motion.section
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
      >
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[color:var(--do-border)] pb-3">
          <LayoutGroup id="team-role-tabs">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--do-surface)] p-1">
              {roles.map((r) => {
                const active = selectedRole === r;
                return (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setSelectedRole(r);
                      setPage(1);
                    }}
                    className={cn(
                      "relative rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                      active ? "text-[color:var(--do-primary-fg)]" : "text-[color:var(--do-text-muted)] hover:text-[color:var(--do-text)]",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="team-role-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-[var(--do-primary)]"
                      />
                    )}
                    <span className="relative z-10">{r}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Status Filter Dropdown */}
          <div ref={statusRef} className="relative">
            <button
              type="button"
              onClick={() => setStatusOpen((v) => !v)}
              className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[10.5px] text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
            >
              <span>{selectedStatus}</span>
              <ChevronDown className="size-3 text-[color:var(--do-text-subtle)]" />
            </button>
            {statusOpen && (
              <div className="absolute left-0 top-8 z-30 w-36 rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1 shadow-lg @sm:left-auto @sm:right-0">
                {statuses.map((st) => {
                  const active = st === selectedStatus;
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        setSelectedStatus(st);
                        setPage(1);
                        setStatusOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[10.5px] cursor-pointer",
                        active
                          ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                          : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                      )}
                    >
                      <span>{st}</span>
                      {active && <Check className="size-3 text-[color:var(--do-text)]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Members Table */}
        {paginatedMembers.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[13px] font-medium text-[color:var(--do-text)]">
              No team members found
            </p>
            <p className="mt-1 text-[11px] text-[color:var(--do-text-subtle)]">
              Try clearing your search or switching role/status filters.
            </p>
          </div>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[color:var(--do-border)] text-[10px] font-medium tracking-[0.04em] text-[color:var(--do-text-faint)] uppercase">
                  <th className="py-2.5 pr-3">Member</th>
                  <th className="py-2.5 pr-3">Role</th>
                  <th className="py-2.5 pr-3">Department</th>
                  <th className="py-2.5 pr-3">Status</th>
                  <th className="py-2.5 pr-3">Last Active</th>
                  <th className="py-2.5 text-right">Manage</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--do-border-subtle)] text-[11.5px]">
                {paginatedMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="transition-colors hover:bg-[var(--do-muted-hover)]"
                  >
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2.5">
                        <div className="relative shrink-0">
                          <img
                            src={member.avatar}
                            alt={member.name}
                            className="size-8 rounded-full object-cover ring-1 ring-[color:var(--do-border)]"
                          />
                          <span
                            className={cn(
                              "absolute bottom-0 right-0 size-2 rounded-full ring-2 ring-[color:var(--do-bg)]",
                              member.status === "Active"
                                ? "bg-[#10b981]"
                                : member.status === "Away"
                                  ? "bg-[#f59e0b]"
                                  : "bg-[#3b82f6]",
                            )}
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[color:var(--do-text)]">
                            {member.name}
                          </p>
                          <p className="truncate text-[10px] text-[color:var(--do-text-faint)]">
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 font-medium text-[color:var(--do-text-secondary)]">
                      {member.role}
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)]">
                      {member.department}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          MEMBER_STATUS_BADGE[member.status] ??
                            "bg-[var(--do-muted)] text-[color:var(--do-text-muted)]",
                        )}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-subtle)]">
                      {member.lastActive}
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => setActiveMember(member)}
                        className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10.5px] font-medium text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted)] hover:text-[color:var(--do-text)] cursor-pointer"
                      >
                        <SlidersHorizontal className="size-3" />
                        <span>Permissions</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[color:var(--do-border)] pt-3 text-[11px] text-[color:var(--do-text-subtle)]">
          <span className="tabular-nums">
            Showing{" "}
            <strong className="text-[color:var(--do-text)]">
              {filteredMembers.length === 0 ? 0 : startIdx + 1}
            </strong>
            –
            <strong className="text-[color:var(--do-text)]">
              {Math.min(startIdx + perPage, filteredMembers.length)}
            </strong>{" "}
            of <strong className="text-[color:var(--do-text)]">{filteredMembers.length}</strong>
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10.5px] font-medium text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] disabled:opacity-45 cursor-pointer"
            >
              <ChevronLeft className="size-3" />
              <span>Prev</span>
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => {
              const active = num === safePage;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => setPage(num)}
                  className={cn(
                    "flex size-7 items-center justify-center rounded-md text-[11px] font-medium tabular-nums transition-colors cursor-pointer",
                    active
                      ? "bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]"
                      : "border border-[color:var(--do-border-strong)] bg-[var(--do-card)] text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                  )}
                >
                  {num}
                </button>
              );
            })}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10.5px] font-medium text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] disabled:opacity-45 cursor-pointer"
            >
              <span>Next</span>
              <ChevronRight className="size-3" />
            </button>
          </div>
        </div>
      </motion.section>

      {/* Member Permissions Modal */}
      <AnimatePresence>
        {activeMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/30 p-3 backdrop-blur-[1px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[390px] overflow-hidden rounded-2xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] shadow-[0_18px_40px_-12px_rgba(16,24,40,0.22)]"
            >
              <div className="flex items-center justify-between border-b border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src={activeMember.avatar}
                    alt={activeMember.name}
                    className="size-9 rounded-full object-cover ring-1 ring-[color:var(--do-border-strong)]"
                  />
                  <div>
                    <p className="text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                      {activeMember.name}
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      {activeMember.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMember(null)}
                  aria-label="Close permissions modal"
                  className="rounded-lg p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-border)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <div className="space-y-3 p-4 text-[11.5px]">
                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Workspace Role
                  </label>
                  <div className="mt-1 grid grid-cols-4 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                    {roles
                      .filter((r) => r !== "All")
                      .map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() =>
                            handleChangeMemberRole(activeMember.id, r)
                          }
                          className={cn(
                            "rounded-md px-1.5 py-1 text-[10px] font-medium cursor-pointer",
                            activeMember.role === r
                              ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs ring-1 ring-[color:var(--do-border-strong)]"
                              : "text-[color:var(--do-text-subtle)]",
                          )}
                        >
                          {r}
                        </button>
                      ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Permissions
                  </label>
                  <div className="mt-1.5 space-y-1.5">
                    {ALL_PERMISSIONS.map((perm) => {
                      const enabled = activeMember.permissions.includes(perm);
                      return (
                        <button
                          key={perm}
                          type="button"
                          onClick={() =>
                            handleTogglePermission(activeMember.id, perm)
                          }
                          className="flex w-full items-center justify-between rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-3 py-2 text-left hover:bg-[var(--do-muted)] cursor-pointer"
                        >
                          <span className="font-medium text-[color:var(--do-text)]">
                            {perm}
                          </span>
                          <span
                            className={cn(
                              "inline-flex h-5 w-9 items-center rounded-full transition-colors",
                              enabled ? "bg-[var(--do-primary)]" : "bg-[var(--do-border-strong)]",
                            )}
                          >
                            <span
                              className={cn(
                                "inline-block size-3.5 rounded-full bg-[var(--do-card)] transition-transform",
                                enabled ? "translate-x-4.5" : "translate-x-1",
                              )}
                            />
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[color:var(--do-border)] pt-3">
                  <button
                    type="button"
                    onClick={() => handleRemoveMember(activeMember.id)}
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[color:var(--do-red-text)]/30 bg-[var(--do-red-bg)] px-2.5 text-[10.5px] font-medium text-[color:var(--do-red-text)] hover:bg-[var(--do-red-bg)] cursor-pointer"
                  >
                    <Trash2 className="size-3" />
                    <span>Remove</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMember(null)}
                    className="h-8 rounded-lg bg-[var(--do-primary)] px-3.5 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2-Step Invite Member Modal */}
      <AnimatePresence>
        {showInviteModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/30 p-3 backdrop-blur-[1px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[380px] overflow-hidden rounded-2xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] shadow-[0_18px_40px_-12px_rgba(16,24,40,0.22)]"
            >
              <div className="flex items-center justify-between border-b border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-4 py-3">
                <div className="flex items-center gap-2">
                  {inviteStep === "details" && (
                    <button
                      type="button"
                      onClick={() => setInviteStep("avatar")}
                      aria-label="Back to avatar"
                      className="rounded-md p-0.5 text-[color:var(--do-text-muted)] hover:bg-[var(--do-border)] cursor-pointer"
                    >
                      <ArrowLeft className="size-3.5" />
                    </button>
                  )}
                  <div>
                    <p className="text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                      {inviteStep === "avatar"
                        ? "Choose Avatar"
                        : "Member Details"}
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      Step {inviteStep === "avatar" ? "1" : "2"} of 2
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowInviteModal(false)}
                  aria-label="Close invite modal"
                  className="rounded-lg p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-border)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              {inviteStep === "avatar" ? (
                <div className="p-4">
                  <p className="text-[11px] text-[color:var(--do-text-subtle)]">
                    Select an avatar for the new workspace member:
                  </p>
                  <div className="mt-3 grid grid-cols-4 gap-2.5">
                    {data.topbar.avatarPresets.map((url) => {
                      const active = inviteAvatar === url;
                      return (
                        <button
                          key={url}
                          type="button"
                          onClick={() => setInviteAvatar(url)}
                          className={cn(
                            "relative flex items-center justify-center rounded-xl p-1.5 transition-all cursor-pointer",
                            active
                              ? "bg-[var(--do-muted)] ring-2 ring-[color:var(--do-primary)]"
                              : "ring-1 ring-[color:var(--do-border)] hover:bg-[var(--do-muted-hover)]",
                          )}
                        >
                          <img
                            src={url}
                            alt="Avatar option"
                            className="size-12 rounded-full object-cover"
                          />
                          {active && (
                            <span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-[var(--do-primary)] text-[color:var(--do-primary-fg)] ring-2 ring-[color:var(--do-bg)]">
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
                    className="mt-4 flex h-8 w-full items-center justify-center rounded-lg bg-[var(--do-primary)] text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    Next
                  </button>
                </div>
              ) : (
                <form onSubmit={handleInviteSubmit} className="space-y-2.5 p-4">
                  <div className="flex items-center gap-2.5 rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-2.5">
                    <img
                      src={inviteAvatar}
                      alt="Selected avatar"
                      className="size-10 rounded-full object-cover ring-1 ring-[color:var(--do-border-strong)]"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[11.5px] font-semibold text-[color:var(--do-text)]">
                        {inviteName.trim() || "New Member"}
                      </p>
                      <p className="truncate text-[10px] text-[color:var(--do-text-subtle)]">
                        {inviteRole} · {inviteDept || "Product"}
                      </p>
                    </div>
                  </div>

                  <input
                    type="text"
                    required
                    value={inviteName}
                    onChange={(e) => setInviteName(e.target.value)}
                    placeholder="Full name (e.g. Marcus Lee)"
                    autoFocus
                    className="h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                  />
                  <input
                    type="email"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    placeholder="Email address"
                    className="h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={inviteRole}
                      onChange={(e) => setInviteRole(e.target.value)}
                      className="h-8 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[11px] outline-none focus:border-[color:var(--do-primary)]"
                    >
                      {roles
                        .filter((r) => r !== "All")
                        .map((r) => (
                          <option key={r} value={r}>
                            {r}
                          </option>
                        ))}
                    </select>
                    <input
                      type="text"
                      value={inviteDept}
                      onChange={(e) => setInviteDept(e.target.value)}
                      placeholder="Department"
                      className="h-8 rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11px] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="mt-1 flex h-8 w-full items-center justify-center rounded-lg bg-[var(--do-primary)] text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    Send Invite
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
