"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Eye,
  FileText,
  Play,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

type ReportItem = (typeof data.reportsPage.items)[number];
type ScheduleItem = (typeof data.reportsPage.schedules)[number];

const KPI_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  file: FileText,
  calendar: Calendar,
  download: Download,
  check: CheckCircle2,
};

const REPORT_STATUS_BADGE: Record<string, string> = {
  Ready: "bg-[var(--do-green-bg)] text-[color:var(--do-green-text)]",
  Scheduled: "bg-[var(--do-blue-bg)] text-[color:var(--do-blue-text)]",
};

export function ReportsPageView({
  searchQuery = "",
  periodMultiplier = 1,
}: {
  searchQuery?: string;
  periodMultiplier?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { title, subtitle, createLabel, categories, formats, kpis } =
    data.reportsPage;

  const [reports, setReports] = useState<ReportItem[]>(data.reportsPage.items);
  const [schedules, setSchedules] = useState<ScheduleItem[]>(
    data.reportsPage.schedules,
  );
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedFormat, setSelectedFormat] = useState(formats[0]);
  const [formatOpen, setFormatOpen] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 5;
  const [activeReport, setActiveReport] = useState<ReportItem | null>(null);
  const [showBuilderModal, setShowBuilderModal] = useState(false);
  const [runningScheduleId, setRunningScheduleId] = useState<string | null>(
    null,
  );

  const [newReportName, setNewReportName] = useState("");
  const [newReportCat, setNewReportCat] = useState(categories[1] ?? "Sales");
  const [newReportPeriod, setNewReportPeriod] = useState("Last 30 Days");
  const [newReportFormat, setNewReportFormat] = useState("CSV");

  const formatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (formatRef.current && !formatRef.current.contains(e.target as Node)) {
        setFormatOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const filteredReports = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reports.filter((rep) => {
      const matchCat =
        selectedCategory === "All" || rep.category === selectedCategory;
      const matchFmt =
        selectedFormat === "All Formats" || rep.format === selectedFormat;
      const matchSearch =
        !q ||
        rep.name.toLowerCase().includes(q) ||
        rep.id.toLowerCase().includes(q) ||
        rep.category.toLowerCase().includes(q) ||
        rep.author.toLowerCase().includes(q);
      return matchCat && matchFmt && matchSearch;
    });
  }, [reports, selectedCategory, selectedFormat, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredReports.length / perPage));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * perPage;
  const paginatedReports = filteredReports.slice(startIdx, startIdx + perPage);

  const handleDownloadReport = (rep: ReportItem) => {
    const isJson = rep.format === "JSON";
    const content = isJson
      ? JSON.stringify(
          {
            id: rep.id,
            name: rep.name,
            category: rep.category,
            period: rep.period,
            generatedBy: rep.author,
            highlights: rep.highlights,
          },
          null,
          2,
        )
      : [
          "Metric,Value",
          ...rep.highlights.map((h) => `"${h.label}","${h.value}"`),
        ].join("\n");

    const ext = rep.format === "JSON" ? "json" : rep.format === "CSV" ? "csv" : "txt";
    const blob = new Blob([content], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${rep.id.toLowerCase()}-${rep.category.toLowerCase()}.${ext}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleToggleSchedule = (id: string) => {
    setSchedules((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s)),
    );
  };

  const handleRunScheduleNow = (sch: ScheduleItem) => {
    setRunningScheduleId(sch.id);
    const generated: ReportItem = {
      id: `REP-${309 + reports.length}`,
      name: sch.title,
      category: sch.category,
      period: "On-Demand",
      format: sch.format,
      size: "1.2 MB",
      createdAt: "Just now",
      author: data.user.name,
      status: "Ready",
      highlights: [
        { label: "Schedule", "value": sch.cadence },
        { label: "Category", "value": sch.category },
        { label: "Status", "value": "Completed" },
      ],
    };
    setReports((prev) => [generated, ...prev]);
    setPage(1);
    window.setTimeout(() => setRunningScheduleId(null), 1200);
  };

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newReportName.trim();
    if (!trimmed) return;
    const created: ReportItem = {
      id: `REP-${309 + reports.length}`,
      name: trimmed,
      category: newReportCat,
      period: newReportPeriod,
      format: newReportFormat,
      size: "1.1 MB",
      createdAt: "Just now",
      author: data.user.name,
      status: "Ready",
      highlights: [
        { label: "Report Scope", value: newReportCat },
        { label: "Timeframe", value: newReportPeriod },
        { label: "Export Format", value: newReportFormat },
      ],
    };
    setReports((prev) => [created, ...prev]);
    setNewReportName("");
    setShowBuilderModal(false);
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
          onClick={() => setShowBuilderModal(true)}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-2.5 @sm:px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>{createLabel}</span>
        </button>
      </motion.div>

      {/* Two-Layer KPI Strip */}
      <section className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @4xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = KPI_ICON_MAP[kpi.icon] ?? FileText;
          const isUp = kpi.trend === "up";
          const isPct = "suffix" in kpi && kpi.suffix === "%";
          const targetVal = isPct
            ? kpi.value
            : Math.round(kpi.value * periodMultiplier);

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
                    <CountUpNumber
                      value={targetVal}
                      suffix={"suffix" in kpi ? kpi.suffix : ""}
                      decimals={"decimals" in kpi ? kpi.decimals : 0}
                    />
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

      {/* Scheduled Automations Strip */}
      <section className="grid grid-cols-1 gap-3 @2xl:grid-cols-3">
        {schedules.map((sch, idx) => {
          const isRunning = runningScheduleId === sch.id;
          return (
            <motion.div
              key={sch.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.42,
                delay: prefersReducedMotion ? 0 : 0.1 + idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-3.5 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="rounded bg-[var(--do-muted)] px-1.5 py-0.5 text-[9px] font-semibold text-[color:var(--do-text-muted)]">
                      {sch.format}
                    </span>
                    <span className="text-[10px] text-[color:var(--do-text-faint)]">
                      {sch.category}
                    </span>
                  </div>
                  <p className="mt-1.5 truncate text-[12px] font-semibold text-[color:var(--do-text)]">
                    {sch.title}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[10px] text-[color:var(--do-text-subtle)]">
                    <Clock className="size-2.5" />
                    <span>{sch.cadence}</span>
                  </p>
                </div>

                {/* Toggle Switch */}
                <button
                  type="button"
                  role="switch"
                  aria-checked={sch.enabled}
                  aria-label={`Toggle ${sch.title}`}
                  onClick={() => handleToggleSchedule(sch.id)}
                  className={cn(
                    "relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors cursor-pointer",
                    sch.enabled ? "bg-[var(--do-primary)]" : "bg-[var(--do-border-strong)]",
                  )}
                >
                  <span
                    className={cn(
                      "inline-block size-3.5 rounded-full bg-[var(--do-card)] transition-transform",
                      sch.enabled ? "translate-x-4.5" : "translate-x-1",
                    )}
                  />
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between border-t border-[color:var(--do-border)] pt-2.5">
                <span
                  className={cn(
                    "text-[10px] font-medium",
                    sch.enabled ? "text-[color:var(--do-green-text)]" : "text-[color:var(--do-text-faint)]",
                  )}
                >
                  {sch.enabled ? "Auto-schedule active" : "Paused"}
                </span>
                <button
                  type="button"
                  onClick={() => handleRunScheduleNow(sch)}
                  className="inline-flex h-6 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10px] font-medium text-[color:var(--do-text)] hover:bg-[var(--do-muted)] cursor-pointer"
                >
                  {isRunning ? (
                    <>
                      <Check className="size-2.5 text-[color:var(--do-green-text)]" />
                      <span>Generated</span>
                    </>
                  ) : (
                    <>
                      <Play className="size-2.5" />
                      <span>Run Now</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          );
        })}
      </section>

      {/* Main Reports Archive Card */}
      <motion.section
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
      >
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[color:var(--do-border)] pb-3">
          <LayoutGroup id="reports-cat-tabs">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--do-surface)] p-1">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setPage(1);
                    }}
                    className={cn(
                      "relative rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                      active ? "text-[color:var(--do-primary-fg)]" : "text-[color:var(--do-text-muted)] hover:text-[color:var(--do-text)]",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="reports-cat-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-[var(--do-primary)]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Format Dropdown */}
          <div ref={formatRef} className="relative">
            <button
              type="button"
              onClick={() => setFormatOpen((v) => !v)}
              className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[10.5px] text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
            >
              <span>{selectedFormat}</span>
              <ChevronDown className="size-3 text-[color:var(--do-text-subtle)]" />
            </button>
            {formatOpen && (
              <div className="absolute left-0 top-8 z-30 w-36 rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1 shadow-lg @sm:left-auto @sm:right-0">
                {formats.map((fmt) => {
                  const active = fmt === selectedFormat;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      onClick={() => {
                        setSelectedFormat(fmt);
                        setPage(1);
                        setFormatOpen(false);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[10.5px] cursor-pointer",
                        active
                          ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                          : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                      )}
                    >
                      <span>{fmt}</span>
                      {active && <Check className="size-3 text-[color:var(--do-text)]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Reports Table */}
        {paginatedReports.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[13px] font-medium text-[color:var(--do-text)]">
              No reports found
            </p>
            <p className="mt-1 text-[11px] text-[color:var(--do-text-subtle)]">
              Try clearing your search or switching category/format filters.
            </p>
          </div>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[660px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[color:var(--do-border)] text-[10px] font-medium tracking-[0.04em] text-[color:var(--do-text-faint)] uppercase">
                  <th className="py-2.5 pr-3">Report</th>
                  <th className="py-2.5 pr-3">Category</th>
                  <th className="py-2.5 pr-3">Period</th>
                  <th className="py-2.5 pr-3">Format</th>
                  <th className="py-2.5 pr-3">Created</th>
                  <th className="py-2.5 pr-3">Status</th>
                  <th className="py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--do-border-subtle)] text-[11.5px]">
                {paginatedReports.map((rep) => (
                  <tr
                    key={rep.id}
                    className="transition-colors hover:bg-[var(--do-muted-hover)]"
                  >
                    <td className="py-2.5 pr-3">
                      <p className="font-medium text-[color:var(--do-text)]">{rep.name}</p>
                      <p className="text-[10px] text-[color:var(--do-text-faint)]">
                        {rep.id} · by {rep.author}
                      </p>
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)]">
                      {rep.category}
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)]">{rep.period}</td>
                    <td className="py-2.5 pr-3">
                      <span className="rounded bg-[var(--do-muted)] px-1.5 py-0.5 text-[10px] font-semibold text-[color:var(--do-text-secondary)]">
                        {rep.format}
                      </span>{" "}
                      <span className="ml-1 text-[10px] text-[color:var(--do-text-faint)]">
                        {rep.size}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-subtle)]">
                      {rep.createdAt}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          REPORT_STATUS_BADGE[rep.status] ??
                            "bg-[var(--do-muted)] text-[color:var(--do-text-muted)]",
                        )}
                      >
                        {rep.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => setActiveReport(rep)}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10.5px] font-medium text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted)] cursor-pointer"
                        >
                          <Eye className="size-3" />
                          <span>Preview</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDownloadReport(rep)}
                          aria-label={`Download ${rep.name}`}
                          className="flex size-7 items-center justify-center rounded-md bg-[var(--do-primary)] text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                        >
                          <Download className="size-3" />
                        </button>
                      </div>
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
              {filteredReports.length === 0 ? 0 : startIdx + 1}
            </strong>
            –
            <strong className="text-[color:var(--do-text)]">
              {Math.min(startIdx + perPage, filteredReports.length)}
            </strong>{" "}
            of <strong className="text-[color:var(--do-text)]">{filteredReports.length}</strong>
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

      {/* Report Preview Modal */}
      <AnimatePresence>
        {activeReport && (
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
              className="w-full max-w-[400px] overflow-hidden rounded-2xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] shadow-[0_18px_40px_-12px_rgba(16,24,40,0.22)]"
            >
              <div className="flex items-center justify-between border-b border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]">
                    <FileText className="size-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                      {activeReport.name}
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      {activeReport.id} · {activeReport.period} ·{" "}
                      {activeReport.format}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveReport(null)}
                  aria-label="Close report preview"
                  className="rounded-lg p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-border)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <div className="space-y-3 p-4 text-[11.5px]">
                <div className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-3 space-y-2">
                  {activeReport.highlights.map((h) => (
                    <div
                      key={h.label}
                      className="flex items-center justify-between"
                    >
                      <span className="text-[color:var(--do-text-subtle)]">{h.label}</span>
                      <span className="font-semibold text-[color:var(--do-text)]">
                        {h.value}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between text-[10.5px] text-[color:var(--do-text-subtle)]">
                  <span>Prepared by {activeReport.author}</span>
                  <span>{activeReport.size}</span>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveReport(null)}
                    className="h-8 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-3 text-[11px] font-medium text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadReport(activeReport)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    <Download className="size-3.5" />
                    <span>Download {activeReport.format}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Generate Report Modal */}
      <AnimatePresence>
        {showBuilderModal && (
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
              className="w-full max-w-[400px] overflow-hidden rounded-2xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] shadow-[0_18px_40px_-12px_rgba(16,24,40,0.22)]"
            >
              <div className="flex items-center justify-between border-b border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-4 py-3">
                <div className="flex items-center gap-2">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]">
                    <Sparkles className="size-3.5" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                      Generate Custom Report
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      Configure scope, timeframe, and export format.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowBuilderModal(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-border)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <form onSubmit={handleCreateReport} className="space-y-3 p-4">
                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Report Title
                  </label>
                  <input
                    type="text"
                    required
                    value={newReportName}
                    onChange={(e) => setNewReportName(e.target.value)}
                    placeholder="e.g. Holiday Campaign Performance"
                    className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                  />
                </div>

                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Category
                  </label>
                  <div className="mt-1 grid grid-cols-4 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                    {categories
                      .filter((c) => c !== "All")
                      .map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setNewReportCat(cat)}
                          className={cn(
                            "rounded-md px-1.5 py-1 text-[10px] font-medium cursor-pointer",
                            newReportCat === cat
                              ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs ring-1 ring-[color:var(--do-border-strong)]"
                              : "text-[color:var(--do-text-subtle)]",
                          )}
                        >
                          {cat}
                        </button>
                      ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Timeframe
                    </label>
                    <div className="mt-1 grid grid-cols-2 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                      {["Last 30 Days", "Q4 2025"].map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setNewReportPeriod(p)}
                          className={cn(
                            "truncate rounded-md px-1.5 py-1 text-[9.5px] font-medium cursor-pointer",
                            newReportPeriod === p
                              ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs"
                              : "text-[color:var(--do-text-subtle)]",
                          )}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Format
                    </label>
                    <div className="mt-1 grid grid-cols-3 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                      {["CSV", "JSON", "PDF"].map((fmt) => (
                        <button
                          key={fmt}
                          type="button"
                          onClick={() => setNewReportFormat(fmt)}
                          className={cn(
                            "rounded-md px-1.5 py-1 text-[10px] font-medium cursor-pointer",
                            newReportFormat === fmt
                              ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs"
                              : "text-[color:var(--do-text-subtle)]",
                          )}
                        >
                          {fmt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-[color:var(--do-border)] pt-3">
                  <button
                    type="button"
                    onClick={() => setShowBuilderModal(false)}
                    className="h-8 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-3 text-[11px] font-medium text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-3.5 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    <Sparkles className="size-3.5" />
                    <span>Generate</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
