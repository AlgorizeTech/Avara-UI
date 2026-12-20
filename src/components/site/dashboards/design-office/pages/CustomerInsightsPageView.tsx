"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  Eye,
  Heart,
  Mail,
  MapPin,
  PieChart,
  Star,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

type CustomerItem = (typeof data.customerInsightsPage.customers)[number];

const KPI_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  users: Users,
  dollar: DollarSign,
  heart: Heart,
  alert: AlertTriangle,
};

const SEGMENT_BADGE: Record<string, string> = {
  VIP: "bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]",
  Repeat: "bg-[var(--do-blue-bg)] text-[color:var(--do-blue-text)]",
  New: "bg-[var(--do-green-bg)] text-[color:var(--do-green-text)]",
  "At Risk": "bg-[var(--do-amber-bg)] text-[color:var(--do-amber-text)]",
};

export function CustomerInsightsPageView({
  searchQuery = "",
  periodMultiplier = 1,
}: {
  searchQuery?: string;
  periodMultiplier?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const {
    title,
    subtitle,
    segmentFilters,
    kpis,
    cohorts,
    csatScore,
    csatReviews,
    segments,
    customers,
  } = data.customerInsightsPage;

  const [selectedSegment, setSelectedSegment] = useState(segmentFilters[0]);
  const [sortBy, setSortBy] = useState<"ltv" | "orders">("ltv");
  const [page, setPage] = useState(1);
  const perPage = 5;
  const [activeCustomer, setActiveCustomer] = useState<CustomerItem | null>(
    null,
  );
  const [sentMessageId, setSentMessageId] = useState<string | null>(null);

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = customers.filter((c) => {
      const matchSeg =
        selectedSegment === "All" || c.segment === selectedSegment;
      const matchSearch =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.segment.toLowerCase().includes(q);
      return matchSeg && matchSearch;
    });
    return [...list].sort((a, b) => b[sortBy] - a[sortBy]);
  }, [customers, selectedSegment, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredCustomers.length / perPage));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * perPage;
  const paginatedCustomers = filteredCustomers.slice(
    startIdx,
    startIdx + perPage,
  );

  return (
    <div className="space-y-3.5">
      {/* Header Row */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-wrap items-start justify-between gap-3"
      >
        <div className="min-w-0">
          <h1 className="text-[17px] font-semibold tracking-[-0.02em] text-[color:var(--do-text)]">
            {title}
          </h1>
          <p className="mt-0.5 text-[11px] @sm:text-[11.5px] text-[color:var(--do-text-subtle)]">
            {subtitle}
          </p>
        </div>

        {/* Segment Filter Pills */}
        <LayoutGroup id="customer-segment-tabs">
          <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
            {segmentFilters.map((seg) => {
              const active = selectedSegment === seg;
              return (
                <button
                  key={seg}
                  type="button"
                  onClick={() => {
                    setSelectedSegment(seg);
                    setPage(1);
                  }}
                  className={cn(
                    "relative rounded-md px-2.5 py-1 text-[10.5px] font-medium transition-colors cursor-pointer",
                    active ? "text-[color:var(--do-primary-fg)]" : "text-[color:var(--do-text-muted)] hover:text-[color:var(--do-text)]",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="customer-segment-pill"
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-md bg-[var(--do-primary)]"
                    />
                  )}
                  <span className="relative z-10">{seg}</span>
                </button>
              );
            })}
          </div>
        </LayoutGroup>
      </motion.div>

      {/* Two-Layer KPI Strip */}
      <section className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @4xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = KPI_ICON_MAP[kpi.icon] ?? Users;
          const isUp = kpi.trend === "up";
          const isRate = "suffix" in kpi && kpi.suffix === "%";
          const targetVal = isRate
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
                      prefix={"prefix" in kpi ? kpi.prefix : ""}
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

      {/* Middle Row: Retention Cohort + Segments */}
      <div className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12">
        {/* Retention Cohort Bars */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <TrendingUp className="size-3.5 text-[color:var(--do-text-subtle)]" />
              <span>RETENTION COHORTS</span>
            </span>

            <div className="flex items-center gap-1.5 rounded-full border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-2.5 py-1 text-[10.5px]">
              <Star className="size-3 fill-[#f59e0b] text-[#f59e0b]" />
              <strong className="text-[color:var(--do-text)] tabular-nums">{csatScore}</strong>
              <span className="text-[color:var(--do-text-subtle)]">({csatReviews})</span>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            {cohorts.map((cohort, idx) => (
              <div key={cohort.label}>
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[color:var(--do-text)]">
                    {cohort.label}
                  </span>
                  <span className="text-[color:var(--do-text-muted)] tabular-nums">
                    <CountUpNumber
                      value={Math.round(cohort.retained * periodMultiplier)}
                    />{" "}
                    <span className="font-semibold text-[color:var(--do-text)]">
                      ({cohort.pct}%)
                    </span>
                  </span>
                </div>
                <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[var(--do-muted)]">
                  <motion.div
                    initial={prefersReducedMotion ? false : { width: "0%" }}
                    animate={{ width: `${cohort.pct}%` }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : 0.16 + idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "h-full rounded-full",
                      idx === 0
                        ? "bg-[var(--do-primary)]"
                        : idx === 1
                          ? "bg-[#3b82f6]"
                          : idx === 2
                            ? "bg-[#60a5fa]"
                            : idx === 3
                              ? "bg-[#16a34a]"
                              : "bg-[#22c55e]",
                    )}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Customer Segments Breakdown */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-5"
        >
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <PieChart className="size-3.5 text-[color:var(--do-text-subtle)]" />
              <span>BUYER SEGMENTS</span>
            </span>
            <span className="text-[10px] text-[color:var(--do-text-faint)]">Click to filter</span>
          </div>

          {/* Stacked Bar */}
          <div className="mt-4 flex h-3 w-full overflow-hidden rounded-full bg-[var(--do-muted)]">
            {segments.map((seg) => (
              <div
                key={seg.name}
                style={{ width: `${seg.share}%` }}
                className={cn("h-full", seg.tone)}
                title={`${seg.name}: ${seg.share}%`}
              />
            ))}
          </div>

          <div className="mt-4 space-y-2">
            {segments.map((seg) => {
              const active = selectedSegment === seg.name;
              return (
                <button
                  key={seg.name}
                  type="button"
                  onClick={() => {
                    setSelectedSegment((prev) =>
                      prev === seg.name ? "All" : seg.name,
                    );
                    setPage(1);
                  }}
                  className={cn(
                    "flex w-full items-center justify-between rounded-xl border p-2.5 text-left transition-colors cursor-pointer",
                    active
                      ? "border-[color:var(--do-primary)] bg-[var(--do-muted-hover)]"
                      : "border-[color:var(--do-border)] bg-[var(--do-card)] hover:bg-[var(--do-muted-hover)]",
                  )}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={cn("size-2.5 rounded-full", seg.tone)} />
                    <div>
                      <p className="text-[11.5px] font-semibold text-[color:var(--do-text)]">
                        {seg.name} Buyers
                      </p>
                      <p className="text-[10px] text-[color:var(--do-text-subtle)] tabular-nums">
                        <CountUpNumber
                          value={Math.round(seg.count * periodMultiplier)}
                        />{" "}
                        customers
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[11.5px] font-semibold text-[color:var(--do-text)] tabular-nums">
                      ${seg.avgSpend}
                    </p>
                    <p className="text-[9.5px] text-[color:var(--do-text-faint)]">Avg LTV</p>
                  </div>
                </button>
              );
            })}
          </div>
        </motion.section>
      </div>

      {/* Bottom Row: Customer Directory Table */}
      <motion.section
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
      >
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[color:var(--do-border)] pb-3">
          <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
            <Users className="size-3.5 text-[color:var(--do-text-subtle)]" />
            <span>TOP CUSTOMERS</span>
          </span>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() =>
                setSortBy((s) => (s === "ltv" ? "orders" : "ltv"))
              }
              className="rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 py-1 text-[10.5px] font-medium text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
            >
              Sort: {sortBy === "ltv" ? "Lifetime Spend" : "Orders"}
            </button>
          </div>
        </div>

        {paginatedCustomers.length === 0 ? (
          <div className="py-10 text-center">
            <p className="text-[13px] font-medium text-[color:var(--do-text)]">
              No matching customers
            </p>
            <p className="mt-1 text-[11px] text-[color:var(--do-text-subtle)]">
              Try clearing your search or selecting All segments.
            </p>
          </div>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[color:var(--do-border)] text-[10px] font-medium tracking-[0.04em] text-[color:var(--do-text-faint)] uppercase">
                  <th className="py-2.5 pr-3">Customer</th>
                  <th className="py-2.5 pr-3">Location</th>
                  <th className="py-2.5 pr-3">Segment</th>
                  <th className="py-2.5 pr-3">Orders</th>
                  <th className="py-2.5 pr-3">Lifetime Spend</th>
                  <th className="py-2.5 pr-3">Last Active</th>
                  <th className="py-2.5 text-right">Profile</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--do-border-subtle)] text-[11.5px]">
                {paginatedCustomers.map((cust) => (
                  <tr
                    key={cust.id}
                    className="transition-colors hover:bg-[var(--do-muted-hover)]"
                  >
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={cust.avatar}
                          alt={cust.name}
                          className="size-8 shrink-0 rounded-full object-cover ring-1 ring-[color:var(--do-border)]"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[color:var(--do-text)]">
                            {cust.name}
                          </p>
                          <p className="truncate text-[10px] text-[color:var(--do-text-faint)]">
                            {cust.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)]">{cust.location}</td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          SEGMENT_BADGE[cust.segment] ??
                            "bg-[var(--do-muted)] text-[color:var(--do-text-muted)]",
                        )}
                      >
                        {cust.segment}
                      </span>
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)] tabular-nums">
                      {cust.orders}
                    </td>
                    <td className="py-2.5 pr-3 font-semibold text-[color:var(--do-text)] tabular-nums">
                      ${cust.ltv.toLocaleString("en-US")}
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-subtle)]">
                      {cust.lastActive}
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => setActiveCustomer(cust)}
                        className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10.5px] font-medium text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted)] hover:text-[color:var(--do-text)] cursor-pointer"
                      >
                        <Eye className="size-3" />
                        <span>View</span>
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
              {filteredCustomers.length === 0 ? 0 : startIdx + 1}
            </strong>
            –
            <strong className="text-[color:var(--do-text)]">
              {Math.min(startIdx + perPage, filteredCustomers.length)}
            </strong>{" "}
            of <strong className="text-[color:var(--do-text)]">{filteredCustomers.length}</strong>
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

      {/* Customer Profile Modal */}
      <AnimatePresence>
        {activeCustomer && (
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
                <div className="flex items-center gap-2.5">
                  <img
                    src={activeCustomer.avatar}
                    alt={activeCustomer.name}
                    className="size-9 rounded-full object-cover ring-1 ring-[color:var(--do-border-strong)]"
                  />
                  <div>
                    <p className="text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                      {activeCustomer.name}
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      {activeCustomer.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveCustomer(null)}
                  aria-label="Close customer profile"
                  className="rounded-lg p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-border)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <div className="space-y-3 p-4 text-[11.5px]">
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-2.5">
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">Lifetime Spend</p>
                    <p className="mt-0.5 text-[16px] font-semibold text-[color:var(--do-text)] tabular-nums">
                      ${activeCustomer.ltv.toLocaleString("en-US")}
                    </p>
                  </div>
                  <div className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-2.5">
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">Total Orders</p>
                    <p className="mt-0.5 text-[16px] font-semibold text-[color:var(--do-text)] tabular-nums">
                      {activeCustomer.orders} orders
                    </p>
                  </div>
                </div>

                <div className="space-y-1.5 rounded-xl border border-[color:var(--do-border)] p-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1.5 text-[color:var(--do-text-subtle)]">
                      <MapPin className="size-3" />
                      <span>Location</span>
                    </span>
                    <span className="font-medium text-[color:var(--do-text)]">
                      {activeCustomer.location}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[color:var(--do-text-subtle)]">Favorite Category</span>
                    <span className="font-medium text-[color:var(--do-text)]">
                      {activeCustomer.favoriteCategory}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[color:var(--do-text-subtle)]">Last Active</span>
                    <span className="font-medium text-[color:var(--do-text)]">
                      {activeCustomer.lastActive}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveCustomer(null)}
                    className="h-8 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-3 text-[11px] font-medium text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSentMessageId(activeCustomer.id);
                      window.setTimeout(() => setSentMessageId(null), 1800);
                    }}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    <Mail className="size-3.5" />
                    <span>
                      {sentMessageId === activeCustomer.id
                        ? "Email Sent"
                        : "Send Offer"}
                    </span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
