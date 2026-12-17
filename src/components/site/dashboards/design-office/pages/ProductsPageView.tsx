"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from "motion/react";
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Box,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  DollarSign,
  LayoutGrid,
  List,
  Plus,
  Star,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CountUpNumber } from "../CountUpNumber";
import data from "../data.json";

type ProductItem = (typeof data.productsPage.items)[number];

const KPI_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  box: Box,
  check: CheckCircle2,
  alert: AlertTriangle,
  dollar: DollarSign,
};

const STATUS_BADGE: Record<string, string> = {
  "In Stock": "bg-[var(--do-green-bg)] text-[color:var(--do-green-text)]",
  "Low Stock": "bg-[var(--do-amber-bg)] text-[color:var(--do-amber-text)]",
  "Out of Stock": "bg-[var(--do-red-bg)] text-[color:var(--do-red-text)]",
};

export function ProductsPageView({
  searchQuery = "",
  periodMultiplier = 1,
}: {
  searchQuery?: string;
  periodMultiplier?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { title, subtitle, addLabel, categories, statuses, sortOptions, kpis } =
    data.productsPage;

  const [products, setProducts] = useState<ProductItem[]>(data.productsPage.items);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);
  const [selectedStatus, setSelectedStatus] = useState(statuses[0]);
  const [sortBy, setSortBy] = useState(sortOptions[0].id);
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(5);
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({});
  const [openDropdown, setOpenDropdown] = useState<"status" | "sort" | "perPage" | null>(
    null,
  );
  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState("");
  const [newSku, setNewSku] = useState("");
  const [newCategory, setNewCategory] = useState(categories[1] ?? "Outerwear");
  const [catOpen, setCatOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<string>("In Stock");
  const [newPrice, setNewPrice] = useState("180");
  const [newStock, setNewStock] = useState("25");
  const [newRating, setNewRating] = useState("4.8");
  const [newImage, setNewImage] = useState(
    data.productsPage.items[0]?.image ?? "",
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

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

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((item) => {
      const matchCat =
        selectedCategory === "All" || item.category === selectedCategory;
      const matchStatus =
        selectedStatus === "All Status" || item.status === selectedStatus;
      const matchSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchStatus && matchSearch;
    });

    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "sales-desc") {
      return [...list].sort((a, b) => b.sales - a.sales);
    }
    return list;
  }, [products, selectedCategory, selectedStatus, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * perPage;
  const paginatedItems = filteredProducts.slice(startIdx, startIdx + perPage);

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

  const handleAdjustStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const nextStock = Math.max(0, item.stock + delta);
        const nextStatus =
          nextStock === 0
            ? "Out of Stock"
            : nextStock <= 10
              ? "Low Stock"
              : "In Stock";
        return { ...item, stock: nextStock, status: nextStatus };
      }),
    );
  };

  const handleDeleteSelected = () => {
    setProducts((prev) => prev.filter((item) => !selectedIds[item.id]));
    setSelectedIds({});
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setNewImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const priceNum = Math.max(1, Number(newPrice) || 120);
    const stockNum =
      newStatus === "Out of Stock" ? 0 : Math.max(0, Number(newStock) || 0);
    const ratingNum = Math.min(5, Math.max(1, Number(newRating) || 4.8));

    const nextItem: ProductItem = {
      id: `PRD-${100 + products.length + 1}`,
      sku: newSku.trim() || `DO-NEW-${products.length + 1}`,
      name: trimmed,
      category: newCategory,
      price: priceNum,
      stock: stockNum,
      sales: 0,
      status: newStatus,
      rating: ratingNum,
      image:
        newImage ||
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=160&q=80",
    };

    setProducts((prev) => [nextItem, ...prev]);
    setNewName("");
    setNewSku("");
    setNewStatus("In Stock");
    setNewPrice("180");
    setNewStock("25");
    setNewRating("4.8");
    setShowAddModal(false);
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
          onClick={() => setShowAddModal(true)}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-2.5 @sm:px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
        >
          <Plus className="size-3.5" />
          <span>{addLabel}</span>
        </button>
      </motion.div>

      {/* Two-Layer KPI Strip */}
      <section className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @4xl:grid-cols-4">
        {kpis.map((kpi, idx) => {
          const Icon = KPI_ICON_MAP[kpi.icon] ?? Box;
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

      {/* Main Catalog Card */}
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
          {/* Category Pills */}
          <LayoutGroup id="products-category-tabs">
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
                        layoutId="products-category-pill"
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

          {/* Right Controls: Bulk Delete + Status + Sort + View Mode */}
          <div className="flex flex-wrap items-center gap-1.5">
            {selectedCount > 0 && (
              <button
                type="button"
                onClick={handleDeleteSelected}
                className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-red-text)]/30 bg-[var(--do-red-bg)] px-2.5 text-[10.5px] font-medium text-[color:var(--do-red-text)] hover:bg-[var(--do-red-bg)] cursor-pointer"
              >
                <Trash2 className="size-3" />
                <span>Delete ({selectedCount})</span>
              </button>
            )}

            {/* Status Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() =>
                  setOpenDropdown((prev) => (prev === "status" ? null : "status"))
                }
                className="inline-flex h-7 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[10.5px] text-[color:var(--do-text-secondary)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
              >
                <span>{selectedStatus}</span>
                <ChevronDown className="size-3 text-[color:var(--do-text-subtle)]" />
              </button>
              {openDropdown === "status" && (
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
                          setOpenDropdown(null);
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

            {/* View Toggle */}
            <div className="flex items-center rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-muted-hover)] p-0.5">
              <button
                type="button"
                aria-label="Table view"
                onClick={() => setViewMode("table")}
                className={cn(
                  "rounded p-1 cursor-pointer",
                  viewMode === "table"
                    ? "bg-[var(--do-card)] text-[color:var(--do-text)] shadow-xs"
                    : "text-[color:var(--do-text-subtle)] hover:text-[color:var(--do-text)]",
                )}
              >
                <List className="size-3.5" />
              </button>
              <button
                type="button"
                aria-label="Grid view"
                onClick={() => setViewMode("grid")}
                className={cn(
                  "rounded p-1 cursor-pointer",
                  viewMode === "grid"
                    ? "bg-[var(--do-card)] text-[color:var(--do-text)] shadow-xs"
                    : "text-[color:var(--do-text-subtle)] hover:text-[color:var(--do-text)]",
                )}
              >
                <LayoutGrid className="size-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {paginatedItems.length === 0 ? (
          <div className="py-12 text-center">
            <p className="text-[13px] font-medium text-[color:var(--do-text)]">
              No products found
            </p>
            <p className="mt-1 text-[11px] text-[color:var(--do-text-subtle)]">
              Try clearing your search or switching category/status filters.
            </p>
          </div>
        ) : viewMode === "table" ? (
          /* Table View */
          <div className="mt-2 overflow-x-auto">
            <table className="w-full min-w-[620px] border-collapse text-left">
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
                  <th className="py-2.5 pr-3">Product</th>
                  <th className="py-2.5 pr-3">Category</th>
                  <th className="py-2.5 pr-3">Price</th>
                  <th className="py-2.5 pr-3">Stock</th>
                  <th className="py-2.5 pr-3">Sales</th>
                  <th className="py-2.5 pr-3">Status</th>
                  <th className="py-2.5 text-right">Rating</th>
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
                        aria-label={`Select ${item.name}`}
                        className="size-3.5 rounded border-[color:var(--do-border-strong)] accent-[var(--do-primary)] cursor-pointer"
                      />
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="size-9 shrink-0 rounded-lg object-cover bg-[var(--do-muted)]"
                        />
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[color:var(--do-text)]">
                            {item.name}
                          </p>
                          <p className="text-[10px] text-[color:var(--do-text-faint)]">{item.sku}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)]">{item.category}</td>
                    <td className="py-2.5 pr-3 font-semibold text-[color:var(--do-text)] tabular-nums">
                      ${item.price}
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="inline-flex items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-1.5 py-0.5 tabular-nums">
                        <button
                          type="button"
                          onClick={() => handleAdjustStock(item.id, -1)}
                          aria-label="Decrease stock"
                          className="px-1 text-[color:var(--do-text-subtle)] hover:text-[color:var(--do-text)] cursor-pointer"
                        >
                          -
                        </button>
                        <span className="min-w-5 text-center text-[11px] font-medium text-[color:var(--do-text)]">
                          {item.stock}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleAdjustStock(item.id, 1)}
                          aria-label="Increase stock"
                          className="px-1 text-[color:var(--do-text-subtle)] hover:text-[color:var(--do-text)] cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-[color:var(--do-text-muted)] tabular-nums">
                      {item.sales} sold
                    </td>
                    <td className="py-2.5 pr-3">
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-[10px] font-semibold",
                          STATUS_BADGE[item.status] ?? "bg-[var(--do-muted)] text-[color:var(--do-text-muted)]",
                        )}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-2.5 text-right tabular-nums">
                      <span className="inline-flex items-center gap-1 font-medium text-[color:var(--do-text)]">
                        <Star className="size-3 fill-[#f59e0b] text-[#f59e0b]" />
                        <span>{item.rating.toFixed(1)}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          /* Grid View */
          <div className="mt-3 grid grid-cols-1 gap-3 @sm:grid-cols-2 @3xl:grid-cols-3">
            {paginatedItems.map((item) => (
              <div
                key={item.id}
                className="rounded-[14px] border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1"
              >
                <div className="flex items-center justify-between px-2.5 py-1.5 text-[10px] font-medium text-[color:var(--do-text-subtle)]">
                  <span>{item.sku}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[9.5px] font-semibold",
                      STATUS_BADGE[item.status] ?? "bg-[var(--do-card)] text-[color:var(--do-text-muted)]",
                    )}
                  >
                    {item.status}
                  </span>
                </div>
                <div className="rounded-[10px] border border-[color:var(--do-border)] bg-[var(--do-card)] p-2.5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-12 shrink-0 rounded-lg object-cover bg-[var(--do-muted)]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[12px] font-semibold text-[color:var(--do-text)]">
                        {item.name}
                      </p>
                      <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                        {item.category} · {item.sales} sold
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-[color:var(--do-border)] pt-2 text-[11px]">
                    <span className="text-[14px] font-semibold text-[color:var(--do-text)] tabular-nums">
                      ${item.price}
                    </span>
                    <span className="text-[color:var(--do-text-subtle)] tabular-nums">
                      Stock: <strong className="text-[color:var(--do-text)]">{item.stock}</strong>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Pagination Footer */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[color:var(--do-border)] pt-3 text-[11px] text-[color:var(--do-text-subtle)]">
          <div className="flex items-center gap-2">
            <span className="tabular-nums">
              Showing{" "}
              <strong className="text-[color:var(--do-text)]">
                {filteredProducts.length === 0 ? 0 : startIdx + 1}
              </strong>
              –
              <strong className="text-[color:var(--do-text)]">
                {Math.min(startIdx + perPage, filteredProducts.length)}
              </strong>{" "}
              of <strong className="text-[color:var(--do-text)]">{filteredProducts.length}</strong>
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
                  {[5, 8, 12].map((count) => (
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

      {/* Add Product Modal (scoped inside dashboard container) */}
      <AnimatePresence>
        {showAddModal && (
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
              className="flex max-h-[92%] w-full max-w-[430px] flex-col overflow-hidden rounded-2xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] shadow-[0_18px_40px_-12px_rgba(16,24,40,0.22)]"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-7 items-center justify-center rounded-lg bg-[var(--do-primary)] text-[color:var(--do-primary-fg)]">
                    <Box className="size-3.5" />
                  </span>
                  <div>
                    <p className="text-[12.5px] font-semibold leading-tight text-[color:var(--do-text)]">
                      Add New Product
                    </p>
                    <p className="text-[10px] text-[color:var(--do-text-subtle)]">
                      Upload media, set status, pricing, and inventory.
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  aria-label="Close modal"
                  className="rounded-lg p-1 text-[color:var(--do-text-subtle)] hover:bg-[var(--do-border)] hover:text-[color:var(--do-text)] cursor-pointer"
                >
                  <X className="size-3.5" />
                </button>
              </div>

              {/* Modal Form */}
              <form
                onSubmit={handleAddProduct}
                className="flex-1 space-y-3 overflow-y-auto p-4 [scrollbar-width:thin] [scrollbar-color:var(--do-scrollbar)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--do-scrollbar)]"
              >
                {/* Image Upload + Quick Presets */}
                <div className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] p-2.5">
                  <div className="flex items-center gap-3">
                    <img
                      src={newImage}
                      alt="Product preview"
                      className="size-14 shrink-0 rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-[color:var(--do-text)]">
                        Product Image
                      </p>
                      <p className="text-[9.5px] text-[color:var(--do-text-subtle)]">
                        Upload from device or pick a preset below.
                      </p>
                      <div className="mt-1.5 flex items-center gap-1.5">
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="inline-flex h-6 items-center gap-1 rounded-md border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2 text-[10px] font-medium text-[color:var(--do-text)] hover:bg-[var(--do-muted)] cursor-pointer"
                        >
                          <Upload className="size-2.5" />
                          <span>Upload Image</span>
                        </button>
                        <div className="flex items-center gap-1">
                          {data.productsPage.items.slice(0, 4).map((preset) => (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => setNewImage(preset.image)}
                              className={cn(
                                "size-6 overflow-hidden rounded-md border transition-all cursor-pointer",
                                newImage === preset.image
                                  ? "border-[color:var(--do-primary)] ring-1 ring-[color:var(--do-primary)]"
                                  : "border-[color:var(--do-border-strong)] opacity-75 hover:opacity-100",
                              )}
                            >
                              <img
                                src={preset.image}
                                alt={preset.name}
                                className="h-full w-full object-cover"
                              />
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Name + SKU */}
                <div className="grid grid-cols-1 gap-2.5 @sm:grid-cols-3">
                  <div className="@sm:col-span-2">
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Product Name
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="e.g. Merino Crewneck"
                      className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[11.5px] text-[color:var(--do-text)] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      SKU
                    </label>
                    <input
                      type="text"
                      value={newSku}
                      onChange={(e) => setNewSku(e.target.value)}
                      placeholder={`DO-NEW-${products.length + 1}`}
                      className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[11px] text-[color:var(--do-text)] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                </div>

                {/* Category */}
                <div className="relative">
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Category
                  </label>
                  <button
                    type="button"
                    onClick={() => setCatOpen((prev) => !prev)}
                    className="mt-1 flex h-8 w-full items-center justify-between rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[11.5px] text-[color:var(--do-text)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                  >
                    <span>{newCategory}</span>
                    <ChevronDown
                      className={cn(
                        "size-3.5 text-[color:var(--do-text-subtle)] transition-transform duration-150",
                        catOpen && "rotate-180",
                      )}
                    />
                  </button>
                  {catOpen && (
                    <div className="absolute left-0 top-[58px] z-30 w-full rounded-xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-1 shadow-lg">
                      {categories
                        .filter((c) => c !== "All")
                        .map((c) => {
                          const active = c === newCategory;
                          return (
                            <button
                              key={c}
                              type="button"
                              onClick={() => {
                                setNewCategory(c);
                                setCatOpen(false);
                              }}
                              className={cn(
                                "flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-[11px] cursor-pointer",
                                active
                                  ? "bg-[var(--do-muted)] font-semibold text-[color:var(--do-text)]"
                                  : "text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)]",
                              )}
                            >
                              <span>{c}</span>
                              {active && (
                                <Check className="size-3 text-[color:var(--do-text)]" />
                              )}
                            </button>
                          );
                        })}
                    </div>
                  )}
                </div>

                {/* Status (Single-line Segmented Control) */}
                <div>
                  <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                    Status
                  </label>
                  <div className="mt-1 grid grid-cols-3 gap-1 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1">
                    {statuses
                      .filter((s) => s !== "All Status")
                      .map((st) => {
                        const active = newStatus === st;
                        const dotColor =
                          st === "In Stock"
                            ? "bg-[#16a34a]"
                            : st === "Low Stock"
                              ? "bg-[#d97706]"
                              : "bg-[#ef4444]";
                        return (
                          <button
                            key={st}
                            type="button"
                            onClick={() => {
                              setNewStatus(st);
                              if (st === "Out of Stock") setNewStock("0");
                              else if (st === "Low Stock" && Number(newStock) > 10)
                                setNewStock("6");
                              else if (st === "In Stock" && Number(newStock) <= 10)
                                setNewStock("25");
                            }}
                            className={cn(
                              "flex items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-2 py-1.5 text-[10.5px] font-medium transition-all cursor-pointer",
                              active
                                ? "bg-[var(--do-card)] font-semibold text-[color:var(--do-text)] shadow-xs ring-1 ring-[color:var(--do-border-strong)]"
                                : "text-[color:var(--do-text-subtle)] hover:text-[color:var(--do-text)]",
                            )}
                          >
                            <span
                              className={cn("size-1.5 shrink-0 rounded-full", dotColor)}
                            />
                            <span>{st}</span>
                          </button>
                        );
                      })}
                  </div>
                </div>

                {/* Price, Stock, Rating */}
                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Price ($)
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={newPrice}
                      onChange={(e) => setNewPrice(e.target.value)}
                      className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[11.5px] text-[color:var(--do-text)] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Stock
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={newStock}
                      onChange={(e) => {
                        const val = e.target.value;
                        setNewStock(val);
                        const num = Number(val) || 0;
                        setNewStatus(
                          num === 0
                            ? "Out of Stock"
                            : num <= 10
                              ? "Low Stock"
                              : "In Stock",
                        );
                      }}
                      className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[11.5px] text-[color:var(--do-text)] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                      Rating
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={5}
                      step={0.1}
                      value={newRating}
                      onChange={(e) => setNewRating(e.target.value)}
                      className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-2.5 text-[11.5px] text-[color:var(--do-text)] outline-none focus:border-[color:var(--do-primary)]"
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-end gap-2 border-t border-[color:var(--do-border)] pt-3">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="h-8 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-3 text-[11px] font-medium text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted-hover)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[var(--do-primary)] px-3.5 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                  >
                    <Plus className="size-3.5" />
                    <span>Save Product</span>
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
