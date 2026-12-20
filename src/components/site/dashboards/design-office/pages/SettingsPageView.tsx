"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  Bell,
  Check,
  ChevronDown,
  Copy,
  CreditCard,
  Download,
  Eye,
  EyeOff,
  Key,
  Laptop,
  Lock,
  Plus,
  Shield,
  Sliders,
  Trash2,
  Upload,
} from "lucide-react";
import { cn } from "@/lib/utils";
import data from "../data.json";

type SettingsTabId = "general" | "security" | "notifications" | "billing" | "api";

export function SettingsPageView() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const cfg = data.settingsPage;

  const [activeTab, setActiveTab] = useState<SettingsTabId>("general");
  const [saved, setSaved] = useState(false);

  // General state
  const [workspaceName, setWorkspaceName] = useState(cfg.general.workspaceName);
  const [supportEmail, setSupportEmail] = useState(cfg.general.supportEmail);
  const [website, setWebsite] = useState(cfg.general.website);
  const [timezone, setTimezone] = useState(cfg.general.timezone);
  const [tzOpen, setTzOpen] = useState(false);
  const [currency, setCurrency] = useState(cfg.general.currency);
  const [visibility, setVisibility] = useState(cfg.general.visibility);
  const [workspaceAvatar, setWorkspaceAvatar] = useState(data.user.avatar);
  const fileRef = useRef<HTMLInputElement>(null);

  // Security state
  const [twoFactor, setTwoFactor] = useState(cfg.security.twoFactorEnabled);
  const [newPassword, setNewPassword] = useState("");
  const [sessions, setSessions] = useState(cfg.security.sessions);

  // Notifications state
  const [notifPrefs, setNotifPrefs] = useState(cfg.notifications);

  // API & Integrations state
  const [apiKeys, setApiKeys] = useState(cfg.apiKeys);
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [copiedKeyId, setCopiedKeyId] = useState<string | null>(null);
  const [integrations, setIntegrations] = useState(cfg.integrations);

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") setWorkspaceAvatar(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const passwordScore =
    newPassword.length === 0
      ? 0
      : newPassword.length < 6
        ? 1
        : newPassword.length < 10
          ? 2
          : 3;

  const handleCopyToken = (id: string, token: string) => {
    navigator.clipboard?.writeText(token).catch(() => {});
    setCopiedKeyId(id);
    window.setTimeout(() => setCopiedKeyId(null), 1600);
  };

  const handleCreateApiKey = () => {
    const rand = Math.random().toString(16).slice(2, 10);
    setApiKeys((prev) => [
      {
        id: `key-${Date.now()}`,
        name: `Custom Key #${prev.length + 1}`,
        token: `do_live_${rand}f8c2a1`,
        created: "Just now",
      },
      ...prev,
    ]);
  };

  const handleDownloadBillingReceipt = (inv: {
    id: string;
    date: string;
    amount: string;
    status: string;
  }) => {
    const text = `${workspaceName} — Billing Receipt\nInvoice: ${inv.id}\nDate: ${inv.date}\nPlan: ${cfg.billing.planName}\nAmount: ${inv.amount}\nStatus: ${inv.status}\n`;
    const blob = new Blob([text], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${inv.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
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
            {cfg.title}
          </h1>
          <p className="mt-0.5 text-[11px] @sm:text-[11.5px] text-[color:var(--do-text-subtle)]">
            {cfg.subtitle}
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
        >
          {saved && <Check className="size-3.5 text-[#4ade80]" />}
          <span>{saved ? cfg.savedLabel : cfg.saveLabel}</span>
        </button>
      </motion.div>

      {/* Sub-Navigation Tabs */}
      <LayoutGroup id="settings-tabs">
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
          {cfg.tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as SettingsTabId)}
                className={cn(
                  "relative rounded-lg px-3 py-1.5 text-[11px] font-medium transition-colors cursor-pointer",
                  active ? "text-[color:var(--do-primary-fg)]" : "text-[color:var(--do-text-muted)] hover:text-[color:var(--do-text)]",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="settings-tab-pill"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[var(--do-primary)]"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </LayoutGroup>

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        {activeTab === "general" && (
          <motion.div
            key="general"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12"
          >
            {/* Left: Workspace Profile */}
            <section className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-8">
              <div className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                <Sliders className="size-3.5 text-[color:var(--do-text-subtle)]" />
                <span>WORKSPACE PROFILE</span>
              </div>

              {/* Avatar Upload */}
              <div className="mt-3.5 flex flex-wrap items-center gap-3 rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-3">
                <img
                  src={workspaceAvatar}
                  alt={workspaceName}
                  className="size-12 rounded-full object-cover ring-1 ring-[color:var(--do-border-strong)]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[11.5px] font-semibold text-[color:var(--do-text)]">
                    Workspace Avatar
                  </p>
                  <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                    PNG, JPG up to 2MB. Displayed in sidebar & reports.
                  </p>
                </div>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex h-7 items-center gap-1 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[10.5px] font-medium text-[color:var(--do-text)] hover:bg-[var(--do-muted)] cursor-pointer"
                >
                  <Upload className="size-3" />
                  <span>Upload</span>
                </button>
              </div>

              <div className="mt-3.5 grid grid-cols-1 gap-3 @sm:grid-cols-2">
                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Workspace Name
                  </label>
                  <input
                    type="text"
                    value={workspaceName}
                    onChange={(e) => setWorkspaceName(e.target.value)}
                    className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                  />
                </div>
                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Support Email
                  </label>
                  <input
                    type="email"
                    value={supportEmail}
                    onChange={(e) => setSupportEmail(e.target.value)}
                    className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                  />
                </div>
                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Demo Domain
                  </label>
                  <input
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                  />
                </div>

                {/* Custom Timezone Dropdown */}
                <div className="relative">
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Timezone
                  </label>
                  <button
                    type="button"
                    onClick={() => setTzOpen((v) => !v)}
                    className="mt-1 flex h-8 w-full items-center justify-between rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[11px] text-[color:var(--do-text)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                  >
                    <span className="truncate">{timezone}</span>
                    <ChevronDown className="size-3.5 text-[color:var(--do-text-subtle)]" />
                  </button>
                  {tzOpen && (
                    <div className="absolute left-0 top-[58px] z-30 w-full rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1 shadow-lg">
                      {cfg.general.timezones.map((tz) => (
                        <button
                          key={tz}
                          type="button"
                          onClick={() => {
                            setTimezone(tz);
                            setTzOpen(false);
                          }}
                          className={cn(
                            "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[10.5px] cursor-pointer",
                            tz === timezone
                              ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                              : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                          )}
                        >
                          <span className="truncate">{tz}</span>
                          {tz === timezone && <Check className="size-3" />}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </section>

            {/* Right: Visibility + Currency + Danger Zone */}
            <div className="flex flex-col gap-3.5 @3xl:col-span-4">
              <section className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] space-y-3">
                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Workspace Visibility
                  </label>
                  <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                    {cfg.general.visibilities.map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVisibility(v)}
                        className={cn(
                          "rounded-md px-1.5 py-1 text-[10px] font-medium cursor-pointer",
                          visibility === v
                            ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs ring-1 ring-[color:var(--do-border-strong)]"
                            : "text-[color:var(--do-text-subtle)]",
                        )}
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Default Currency
                  </label>
                  <div className="mt-1.5 grid grid-cols-3 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                    {cfg.general.currencies.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCurrency(c)}
                        className={cn(
                          "rounded-md px-1.5 py-1 text-[10px] font-medium cursor-pointer",
                          currency === c
                            ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs ring-1 ring-[color:var(--do-border-strong)]"
                            : "text-[color:var(--do-text-subtle)]",
                        )}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
              </section>

              {/* Danger Zone */}
              <section className="rounded-xl border border-[color:var(--do-red-text)]/30 bg-[var(--do-red-bg)]/60 p-4">
                <p className="text-[11.5px] font-semibold text-[color:var(--do-red-text)]">
                  Danger Zone
                </p>
                <p className="mt-0.5 text-[10px] text-[color:var(--do-red-text)]">
                  Reset workspace demo state or revoke all active sessions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setWorkspaceName(cfg.general.workspaceName);
                    setSupportEmail(cfg.general.supportEmail);
                    setVisibility(cfg.general.visibility);
                    handleSave();
                  }}
                  className="mt-3 inline-flex h-7 items-center gap-1 rounded-lg border border-[color:var(--do-red-text)]/30 bg-[var(--do-card)] px-2.5 text-[10.5px] font-medium text-[color:var(--do-red-text)] hover:bg-[var(--do-red-bg)] cursor-pointer"
                >
                  <Trash2 className="size-3" />
                  <span>Reset Defaults</span>
                </button>
              </section>
            </div>
          </motion.div>
        )}

        {activeTab === "security" && (
          <motion.div
            key="security"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12"
          >
            {/* 2FA + Password */}
            <section className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-6 space-y-3.5">
              <div className="flex items-center justify-between rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-8 items-center justify-center rounded-lg bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]">
                    <Shield className="size-4" />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-semibold text-[color:var(--do-text)]">
                      Two-Factor Authentication
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      Protect admin logins with an authenticator app.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={twoFactor}
                  onClick={() => setTwoFactor((v) => !v)}
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                    twoFactor ? "bg-[var(--do-primary)]" : "bg-[var(--do-border-strong)]",
                  )}
                >
                  <span
                    className={cn(
                      "inline-block size-3.5 rounded-full bg-[var(--do-card)] transition-transform",
                      twoFactor ? "translate-x-4.5" : "translate-x-1",
                    )}
                  />
                </button>
              </div>

              <div className="space-y-2.5">
                <p className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                  <Lock className="size-3.5 text-[color:var(--do-text-subtle)]" />
                  <span>UPDATE PASSWORD</span>
                </p>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password..."
                  className="h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                />
                {/* Password Strength Bar */}
                <div className="grid grid-cols-3 gap-1.5">
                  {[1, 2, 3].map((lvl) => (
                    <div
                      key={lvl}
                      className={cn(
                        "h-1.5 rounded-full transition-colors",
                        passwordScore >= lvl
                          ? passwordScore === 1
                            ? "bg-[#ef4444]"
                            : passwordScore === 2
                              ? "bg-[#f59e0b]"
                              : "bg-[#16a34a]"
                          : "bg-[var(--do-muted)]",
                      )}
                    />
                  ))}
                </div>
              </div>
            </section>

            {/* Active Sessions */}
            <section className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-6">
              <p className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                <Laptop className="size-3.5 text-[color:var(--do-text-subtle)]" />
                <span>ACTIVE SESSIONS ({sessions.length})</span>
              </p>

              <div className="mt-3 divide-y divide-[color:var(--do-border-subtle)]">
                {sessions.map((ses) => (
                  <div
                    key={ses.id}
                    className="flex items-center justify-between gap-2 py-2.5 first:pt-1 last:pb-0"
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[11.5px] font-medium text-[color:var(--do-text)]">
                        {ses.device}
                      </p>
                      <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                        {ses.location} · {ses.lastSeen}
                      </p>
                    </div>
                    {ses.current ? (
                      <span className="rounded-full bg-[var(--do-green-bg)] px-2 py-0.5 text-[9.5px] font-semibold text-[color:var(--do-green-text)]">
                        Current
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          setSessions((prev) =>
                            prev.filter((s) => s.id !== ses.id),
                          )
                        }
                        className="rounded-md border border-[color:var(--do-border-strong)] px-2 py-1 text-[10px] font-medium text-[color:var(--do-red-text)] hover:bg-[var(--do-red-bg)] cursor-pointer"
                      >
                        Revoke
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === "notifications" && (
          <motion.section
            key="notifications"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
          >
            <p className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <Bell className="size-3.5 text-[color:var(--do-text-subtle)]" />
              <span>NOTIFICATION PREFERENCES</span>
            </p>
            <div className="mt-3 divide-y divide-[color:var(--do-border-subtle)]">
              {notifPrefs.map((pref) => (
                <div
                  key={pref.id}
                  className="flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-0"
                >
                  <div>
                    <p className="text-[12px] font-medium text-[color:var(--do-text)]">
                      {pref.title}
                    </p>
                    <p className="text-[10.5px] text-[color:var(--do-text-subtle)]">
                      {pref.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={pref.enabled}
                    onClick={() =>
                      setNotifPrefs((prev) =>
                        prev.map((p) =>
                          p.id === pref.id ? { ...p, enabled: !p.enabled } : p,
                        ),
                      )
                    }
                    className={cn(
                      "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                      pref.enabled ? "bg-[var(--do-primary)]" : "bg-[var(--do-border-strong)]",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-block size-3.5 rounded-full bg-[var(--do-card)] transition-transform",
                        pref.enabled ? "translate-x-4.5" : "translate-x-1",
                      )}
                    />
                  </button>
                </div>
              ))}
            </div>
          </motion.section>
        )}

        {activeTab === "billing" && (
          <motion.div
            key="billing"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12"
          >
            {/* Current Plan & Usage */}
            <section className="rounded-[14px] border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1 @3xl:col-span-6">
              <div className="flex items-center justify-between px-3 py-2 text-[10px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                <span className="flex items-center gap-1.5">
                  <CreditCard className="size-3" />
                  <span>CURRENT PLAN</span>
                </span>
                <span>Next invoice: {cfg.billing.nextInvoice}</span>
              </div>
              <div className="rounded-[10px] border border-[color:var(--do-border)] bg-[var(--do-card)] p-3.5">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-[14px] font-semibold text-[color:var(--do-text)]">
                      {cfg.billing.planName}
                    </p>
                    <p className="text-[10.5px] text-[color:var(--do-text-subtle)]">
                      {cfg.billing.cardBrand} ending in {cfg.billing.cardLast4}
                    </p>
                  </div>
                  <p className="text-[20px] font-semibold text-[color:var(--do-text)] tabular-nums">
                    {cfg.billing.price}
                    <span className="text-[11px] font-normal text-[color:var(--do-text-subtle)]">
                      {cfg.billing.cycle}
                    </span>
                  </p>
                </div>

                <div className="mt-4 space-y-2.5">
                  {cfg.billing.usage.map((u) => (
                    <div key={u.label}>
                      <div className="flex justify-between text-[10.5px]">
                        <span className="text-[color:var(--do-text-muted)]">{u.label}</span>
                        <span className="font-semibold text-[color:var(--do-text)] tabular-nums">
                          {u.used}
                        </span>
                      </div>
                      <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[var(--do-muted)]">
                        <div
                          style={{ width: `${u.pct}%` }}
                          className="h-full rounded-full bg-[var(--do-primary)]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Billing History */}
            <section className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-6">
              <p className="text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                BILLING HISTORY
              </p>
              <div className="mt-3 divide-y divide-[color:var(--do-border-subtle)]">
                {cfg.billing.invoices.map((inv) => (
                  <div
                    key={inv.id}
                    className="flex items-center justify-between py-2.5 text-[11.5px]"
                  >
                    <div>
                      <p className="font-medium text-[color:var(--do-text)] tabular-nums">
                        {inv.id}
                      </p>
                      <p className="text-[10px] text-[color:var(--do-text-faint)]">{inv.date}</p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="font-semibold text-[color:var(--do-text)] tabular-nums">
                        {inv.amount}
                      </span>
                      <span className="rounded-full bg-[var(--do-green-bg)] px-2 py-0.5 text-[9.5px] font-semibold text-[color:var(--do-green-text)]">
                        {inv.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDownloadBillingReceipt(inv)}
                        aria-label={`Download ${inv.id}`}
                        className="rounded-md border border-[color:var(--do-border-strong)] p-1.5 text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                      >
                        <Download className="size-3" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === "api" && (
          <motion.div
            key="api"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.22 }}
            className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12"
          >
            {/* API Keys */}
            <section className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-7">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                  <Key className="size-3.5 text-[color:var(--do-text-subtle)]" />
                  <span>API KEYS</span>
                </span>
                <button
                  type="button"
                  onClick={handleCreateApiKey}
                  className="inline-flex h-7 items-center gap-1 rounded-md bg-[var(--do-primary)] px-2.5 text-[10.5px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                >
                  <Plus className="size-3" />
                  <span>Create Key</span>
                </button>
              </div>

              <div className="mt-3 space-y-2">
                {apiKeys.map((k) => {
                  const isShown = Boolean(revealedKeys[k.id]);
                  const masked = `${k.token.slice(0, 8)}••••••••${k.token.slice(-4)}`;
                  return (
                    <div
                      key={k.id}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-2.5"
                    >
                      <div className="min-w-0">
                        <p className="text-[11.5px] font-semibold text-[color:var(--do-text)]">
                          {k.name}
                        </p>
                        <p className="mt-0.5 font-mono text-[10px] text-[color:var(--do-text-subtle)]">
                          {isShown ? k.token : masked} · {k.created}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() =>
                            setRevealedKeys((p) => ({ ...p, [k.id]: !p[k.id] }))
                          }
                          className="rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1.5 text-[color:var(--do-text-muted)] hover:text-[color:var(--do-text)] cursor-pointer"
                          aria-label="Toggle key visibility"
                        >
                          {isShown ? (
                            <EyeOff className="size-3" />
                          ) : (
                            <Eye className="size-3" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyToken(k.id, k.token)}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10px] font-medium text-[color:var(--do-text)] hover:bg-[var(--do-muted)] cursor-pointer"
                        >
                          {copiedKeyId === k.id ? (
                            <>
                              <Check className="size-3 text-[color:var(--do-green-text)]" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="size-3" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Connected Integrations */}
            <section className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-5">
              <p className="text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
                CONNECTED APPS
              </p>
              <div className="mt-3 divide-y divide-[color:var(--do-border-subtle)]">
                {integrations.map((app) => (
                  <div
                    key={app.id}
                    className="flex items-center justify-between py-2.5 first:pt-1 last:pb-0"
                  >
                    <div>
                      <p className="text-[11.5px] font-medium text-[color:var(--do-text)]">
                        {app.name}
                      </p>
                      <p className="text-[10px] text-[color:var(--do-text-faint)]">
                        {app.category}
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={app.connected}
                      onClick={() =>
                        setIntegrations((prev) =>
                          prev.map((a) =>
                            a.id === app.id
                              ? { ...a, connected: !a.connected }
                              : a,
                          ),
                        )
                      }
                      className={cn(
                        "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                        app.connected ? "bg-[var(--do-primary)]" : "bg-[var(--do-border-strong)]",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-block size-3.5 rounded-full bg-[var(--do-card)] transition-transform",
                          app.connected ? "translate-x-4.5" : "translate-x-1",
                        )}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
