"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  FileText,
  Plus,
  RotateCcw,
  ShoppingBag,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

type OrderItem = (typeof data.ordersPage.items)[number];

const KPI_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  bag: ShoppingBag,
  check: CheckCircle2,
  clock: Clock,
  rotate: RotateCcw,
};

const ORDER_STATUS_BADGE: Record<string, string> = {
  Paid: "bg-[var(--do-green-bg)] text-[color:var(--do-green-text)]",
  Processing: "bg-[var(--do-blue-bg)] text-[color:var(--do-blue-text)]",
  Pending: "bg-[var(--do-amber-bg)] text-[color:var(--do-amber-text)]",
  Refunded: "bg-[var(--do-red-bg)] text-[color:var(--do-red-text)]",
};

export function OrdersInvoicesPageView({
  searchQuery = "",
  periodMultiplier = 1,
}: {
  searchQuery?: string;
  periodMultiplier?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { title, subtitle, createLabel, statuses, paymentMethods, sortOptions, kpis } =
    data.ordersPage;

  const [orders, setOrders] = useState<OrderItem[]>(data.ordersPage.items);
  const [selectedStatus, setSelectedStatus] = useState(statuses[0]);
  const [selectedMethod, setSelectedMethod] = useState(paymentMethods[0]);
  const [sortBy, setSortBy] = useState(sortOptions[0].id);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [openDropdown, setOpenDropdown] = useState<"method" | "sort" | "perPage" | null>(
    null,
  );
  const [activeInvoice, setActiveInvoice] = useState<OrderItem | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);

  const [newCustomer, setNewCustomer] = useState("");
  const [newEmail, setNewEmail] = useState("");
  const [newItemSummary, setNewItemSummary] = useState("");
  const [newAmount, setNewAmount] = useState("240");
  const [newMethod, setNewMethod] = useState(paymentMethods[1] ?? "Card");
  const [newStatus, setNewStatus] = useState("Paid");

  const dropdownWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (
        dropdownWrapRef.current &&
        !dropdownWrapRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", onOutside);
    return () => document.removeEventListener("mousedown", onOutside);
  }, []);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = orders.filter((item) => {
      const matchStatus =
        selectedStatus === "All" || item.status === selectedStatus;
      const matchMethod =
        selectedMethod === "All Methods" || item.method === selectedMethod;
      const matchSearch =
        !q ||
        item.id.toLowerCase().includes(q) ||
        item.invoiceNo.toLowerCase().includes(q) ||
        item.customer.toLowerCase().includes(q) ||
        item.itemSummary.toLowerCase().includes(q);
      return matchStatus && matchMethod && matchSearch;
    });

    if (sortBy === "amount-desc") {
      return [...list].sort((a, b) => b.amount - a.amount);
    }
    if (sortBy === "amount-asc") {
      return [...list].sort((a, b) => a.amount - b.amount);
    }
    return list;
  }, [orders, selectedStatus, selectedMethod, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / perPage));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * perPage;
  const paginatedItems = filteredOrders.slice(startIdx, startIdx + perPage);

  const selectedCount = Object.values(selectedIds).filter(Boolean).length;
  const allPageSelected =
    paginatedItems.length > 0 &&
    paginatedItems.every((item) => Boolean(selectedIds[item.id]));

  const toggleSelectAllPage = () => {
    setSelectedIds((prev) => {
      const next = { ...prev };
      paginatedItems.forEach((item) => {
        next[item.id] = !allPageSelected;
      });
      return next;
    });
  };

  const handleMarkSelectedPaid = () => {
    setOrders((prev) =>
      prev.map((item) =>
        selectedIds[item.id] ? { ...item, status: "Paid" } : item,
      ),
    );
    setSelectedIds({});
  };

  const handleDownloadInvoice = (inv: OrderItem) => {
    const lines = [
      `${data.brand.name} — INVOICE ${inv.invoiceNo}`,
      `Order ID: ${inv.id}`,
      `Date: ${inv.date}`,
      `Customer: ${inv.customer} (${inv.email})`,
      `Items: ${inv.itemSummary}`,
      `Payment Method: ${inv.method}`,
      `Subtotal: $${inv.amount - inv.tax}.00`,
      `Tax: $${inv.tax}.00`,
      `Total: $${inv.amount}.00`,
      `Status: ${inv.status}`,
    ];
    const blob = new Blob([lines.join("\n")], {
      type: "text/plain;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${inv.invoiceNo}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCreateInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = newCustomer.trim();
    const summary = newItemSummary.trim();
    if (!customer || !summary) return;
    const total = Math.max(10, Number(newAmount) || 240);
    const tax = Math.round(total * 0.08);
    const nextNumber = 4822 + orders.length;
    const nextInvNum = 90 + orders.length;

    const created: OrderItem = {
      id: `ORD-${nextNumber}`,
      invoiceNo: `INV-2025-0${nextInvNum}`,
      customer,
      email:
        newEmail.trim() ||
        `${customer.toLowerCase().replace(/\s+/g, ".")}@client.io`,
      avatar: data.topbar.avatarPresets[0] ?? data.user.avatar,
      itemSummary: summary,
      date: "Today",
      method: newMethod,
      amount: total,
      tax,
      status: newStatus,
    };

    setOrders((prev) => [created, ...prev]);
    setNewCustomer("");
    setNewEmail("");
    setNewItemSummary("");
    setNewAmount("240");
    setShowCreateModal(false);
    setPage(1);
  };

  const currentSortLabel =
    sortOptions.find((s) => s.id === sortBy)?.label ?? sortOptions[0].label;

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
          onClick={() => setShowCreateModal(true)}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-2.5 @sm:px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>{createLabel}</span>
        </button>
      </motion.div>

      {/* Two-Layer KPI Strip */}
      <section className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @4xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = KPI_ICON_MAP[kpi.icon] ?? ShoppingBag;
          const isUp = kpi.trend === "up";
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
                      value={Math.round(kpi.value * periodMultiplier)}
                      prefix={"prefix" in kpi ? kpi.prefix : ""}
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

      {/* Main Orders & Invoices Card */}
      <motion.section
        initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
      >
        {/* Filter Bar */}
        <div
          ref={dropdownWrapRef}
          className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[color:var(--do-border)] pb-3"
        >
          {/* Status Pills */}
          <LayoutGroup id="orders-status-tabs">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-[var(--do-surface)] p-1">
              {statuses.map((st) => {
                const active = selectedStatus === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => {
                      setSelectedStatus(st);
                      setPage(1);
                    }}
                    className={cn(
                      "relative rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
                      active ? "text-[color:var(--do-primary-fg)]" : "text-[color:var(--do-text-muted)] hover:text-[color:var(--do-text)]",
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="orders-status-pill"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-md bg-[var(--do-primary)]"
                      />
                    )}
                    <span className="relative z-10">{st}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Right Controls */}
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedCount > 0 && (
              <button
                type="button"
                onClick={handleMarkSelectedPaid}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-green-text)]/30 bg-[var(--do-green-bg)] px-2.5 text-[10.5px] font-medium text-[color:var(--do-green-text)] hover:bg-[var(--do-green-bg)] cursor-pointer"
              >
                <Check className="size-3" />
                <span>Mark Paid ({selectedCount})</span>
              </button>
            )}

            {/* Payment Method Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "method" ? null : "method"))
                }
                className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[10.5px] text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
              >
                <span>{selectedMethod}</span>
                <ChevronDown className="size-3 text-[color:var(--do-text-subtle)]" />
              </button>
              {openDropdown === "method" && (
                <div className="absolute left-0 top-8 z-30 w-36 rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1 shadow-lg @sm:left-auto @sm:right-0">
                  {paymentMethods.map((m) => {
                    const active = m === selectedMethod;
                    return (
                      <button
                        key={m}
                        type="button"
                        onClick={() => {
                          setSelectedMethod(m);
                          setPage(1);
                          setOpenDropdown(null);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[10.5px] cursor-pointer",
                          active
                            ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                            : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                        )}
                      >
                        <span>{m}</span>
                        {active && <Check className="size-3 text-[color:var(--do-text)]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "sort" ? null : "sort"))
                }
                className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[10.5px] text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
              >
                <span>{currentSortLabel}</span>
                <ChevronDown className="size-3 text-[color:var(--do-text-subtle)]" />
              </button>
              {openDropdown === "sort" && (
                <div className="absolute left-0 top-8 z-30 w-40 rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1 shadow-lg @sm:left-auto @sm:right-0">
                  {sortOptions.map((opt) => {
                    const active = opt.id === sortBy;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSortBy(opt.id);
                          setPage(1);
                          setOpenDropdown(null);
                        }}
                        className={cn(
                          "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[10.5px] cursor-pointer",
                          active
                            ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                            : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                        )}
                      >
                        <span>{opt.label}</span>
                        {active && <Check className="size-3 text-[color:var(--do-text)]" />}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Table */}
        {paginatedItems.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[13px] font-medium text-[color:var(--do-text)]">
              No orders or invoices found
            </p>
            <p className="mt-1 text-[11px] text-[color:var(--do-text-subtle)]">
              Try clearing your search or switching status/payment filters.
            </p>
          </div>
        ) : (
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[color:var(--do-border)] text-[10px] font-medium tracking-[0.04em] text-[color:var(--do-text-faint)] uppercase">
                  <th className="w-8 py-2.5 pl-1">
                    <input
                      type="checkbox"
                      checked={allPageSelected}
                      onChange={toggleSelectAllPage}
                      aria-label="Select all on page"
                      className="size-3.5 rounded border-[color:var(--do-border-strong)] accent-[var(--do-primary)] cursor-pointer"
                    />
                  </th>
                  <th className="py-2.5 pr-3">Order & Invoice</th>
                  <th className="py-2.5 pr-3">Customer</th>
                  <th className="py-2.5 pr-3">Items</th>
                  <th className="py-2.5 pr-3">Date</th>
                  <th className="py-2.5 pr-3">Method</th>
                  <th className="py-2.5 pr-3">Amount</th>
                  <th className="py-2.5 pr-3">Status</th>
                  <th className="py-2.5 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[color:var(--do-border-subtle)] text-[11.5px]">
                {paginatedItems.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-[var(--do-muted-hover)]"
                  >
                    <td className="py-2.5 pl-1">
                      <input
                        type="checkbox"
                        checked={Boolean(selectedIds[item.id])}
                        onChange={() =>
                          setSelectedIds((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        aria-label={`Select ${item.id}`}
                        className="size-3.5 rounded border-[color:var(--do-border-strong)] accent-[var(--do-primary)] cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 pr-3">
                      <p className="font-semibold text-[color:var(--do-text)] tabular-nums">
                        #{item.id}
                      </p>
                      <p className="text-[10px] text-[color:var(--do-text-faint)] tabular-nums">
                        {item.invoiceNo}
                      </p>
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2">
                        <img
                          src={item.avatar}
                          alt={item.customer}
                          className="size-7 shrink-0 rounded-full object-cover ring-1 ring-[color:var(--do-border)]"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[color:var(--do-text)]">
                            {item.customer}
                          </p>
                          <p className="truncate text-[10px] text-[color:var(--do-text-faint)]">
                            {item.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)]">
                      {item.itemSummary}
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-subtle)] tabular-nums">
                      {item.date}
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)]">{item.method}</td>
                    <td className="py-2.5 pr-3 font-semibold text-[color:var(--do-text)] tabular-nums">
                      ${item.amount.toLocaleString("en-US")}
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          ORDER_STATUS_BADGE[item.status] ??
                            "bg-[var(--do-muted)] text-[color:var(--do-text-muted)]",
                        )}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => setActiveInvoice(item)}
                        className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10.5px] font-medium text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted)] hover:text-[color:var(--do-text)] cursor-pointer"
                      >
                        <FileText className="size-3" />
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
          <div className="flex items-center gap-2">
            <span className="tabular-nums">
              Showing{" "}
              <strong className="text-[color:var(--do-text)]">
                {filteredOrders.length === 0 ? 0 : startIdx + 1}
              </strong>
              –
              <strong className="text-[color:var(--do-text)]">
                {Math.min(startIdx + perPage, filteredOrders.length)}
              </strong>{" "}
              of <strong className="text-[color:var(--do-text)]">{filteredOrders.length}</strong>
            </span>

            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) =>
                    prev === "perPage" ? null : "perPage",
                  )
                }
                className="inline-flex h-6 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10.5px] text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
              >
                <span>{perPage} / page</span>
                <ChevronDown className="size-3 text-[color:var(--do-text-subtle)]" />
              </button>
              {openDropdown === "perPage" && (
                <div className="absolute bottom-7 left-0 z-30 w-24 rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1 shadow-lg">
                  {[5, 8, 10].map((count) => (
                    <button
                      key={count}
                      type="button"
                      onClick={() => {
                        setPerPage(count);
                        setPage(1);
                        setOpenDropdown(null);
                      }}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-2 py-1 text-[10.5px] cursor-pointer",
                        perPage === count
                          ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                          : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                      )}
                    >
                      <span>{count} / page</span>
                      {perPage === count && <Check className="size-3" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Page Buttons */}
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

      {/* Invoice Preview Modal */}
      <AnimatePresence>
        {activeInvoice && (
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
                  <div>
                    <p className="text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                      {activeInvoice.invoiceNo}
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      Order #{activeInvoice.id} · {activeInvoice.date}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveInvoice(null)}
                  aria-label="Close invoice"
                  className="rounded-lg p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-border)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <div className="space-y-3 p-4 text-[11.5px]">
                <div className="flex items-center justify-between rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={activeInvoice.avatar}
                      alt={activeInvoice.customer}
                      className="size-8 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-[color:var(--do-text)]">
                        {activeInvoice.customer}
                      </p>
                      <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                        {activeInvoice.email}
                      </p>
                    </div>
                  </div>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[10px] font-semibold",
                      ORDER_STATUS_BADGE[activeInvoice.status] ??
                        "bg-[var(--do-muted)] text-[color:var(--do-text-muted)]",
                    )}
                  >
                    {activeInvoice.status}
                  </span>
                </div>

                <div className="rounded-xl border border-[color:var(--do-border)] p-3 space-y-2">
                  <div className="flex justify-between text-[color:var(--do-text-muted)]">
                    <span>{activeInvoice.itemSummary}</span>
                    <span className="font-medium text-[color:var(--do-text)] tabular-nums">
                      ${activeInvoice.amount - activeInvoice.tax}.00
                    </span>
                  </div>
                  <div className="flex justify-between text-[color:var(--do-text-subtle)]">
                    <span>Tax (8%)</span>
                    <span className="tabular-nums">${activeInvoice.tax}.00</span>
                  </div>
                  <div className="flex justify-between border-t border-[color:var(--do-border)] pt-2 text-[13px] font-semibold text-[color:var(--do-text)]">
                    <span>Total ({activeInvoice.method})</span>
                    <span className="tabular-nums">${activeInvoice.amount}.00</span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveInvoice(null)}
                    className="h-8 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-3 text-[11px] font-medium text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadInvoice(activeInvoice)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    <Download className="size-3.5" />
                    <span>Download Invoice</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Create Invoice Modal */}
      <AnimatePresence>
        {showCreateModal && (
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
                  <div>
                    <p className="text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                      Create New Invoice
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      Generate an order & invoice record.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-border)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              <form onSubmit={handleCreateInvoice} className="space-y-2.5 p-4">
                <div className="grid grid-cols-1 gap-2 @sm:grid-cols-2">
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Customer Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newCustomer}
                      onChange={(e) => setNewCustomer(e.target.value)}
                      placeholder="e.g. Jordan Lee"
                      className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Email
                    </label>
                    <input
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="jordan@studio.io"
                      className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Item Summary
                  </label>
                  <input
                    type="text"
                    required
                    value={newItemSummary}
                    onChange={(e) => setNewItemSummary(e.target.value)}
                    placeholder="e.g. Obsidian Field Jacket × 1"
                    className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Amount ($)
                    </label>
                    <input
                      type="number"
                      min={10}
                      value={newAmount}
                      onChange={(e) => setNewAmount(e.target.value)}
                      className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Payment Method
                    </label>
                    <div className="mt-1 grid grid-cols-3 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                      {paymentMethods
                        .filter((m) => m !== "All Methods")
                        .map((m) => (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setNewMethod(m)}
                            className={cn(
                              "truncate rounded-md px-1 py-1 text-[9.5px] font-medium cursor-pointer",
                              newMethod === m
                                ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs"
                                : "text-[color:var(--do-text-subtle)]",
                            )}
                          >
                            {m === "Bank Transfer" ? "Bank" : m}
                          </button>
                        ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Status
                  </label>
                  <div className="mt-1 grid grid-cols-4 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                    {statuses
                      .filter((s) => s !== "All")
                      .map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setNewStatus(st)}
                          className={cn(
                            "rounded-md px-1.5 py-1 text-[10px] font-medium cursor-pointer",
                            newStatus === st
                              ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs ring-1 ring-[color:var(--do-border-strong)]"
                              : "text-[color:var(--do-text-subtle)]",
                          )}
                        >
                          {st}
                        </button>
                      ))}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 border-t border-[color:var(--do-border)] pt-3">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="h-8 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-3 text-[11px] font-medium text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-3.5 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    <Plus className="size-3.5" />
                    <span>Save Invoice</span>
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
