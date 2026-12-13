"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import {
  ArrowUpIcon,
  CheckIcon,
  ChevronDownIcon,
  DownloadIcon,
  SearchIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type GridTone = "success" | "warning" | "danger" | "info" | "neutral";

export interface GridOption {
  value: string;
  /** Shown instead of `value`. */
  label?: string;
  tone?: GridTone;
}

export type GridColumnType =
  | "text"
  | "person"
  | "number"
  | "currency"
  | "date"
  | "status";

export interface GridColumn {
  /** The key to read from each row. */
  field: string;
  header: string;
  /** Minimum width in px. Columns share the spare space. Default 140. */
  width?: number;
  /** How the cell is drawn and edited. Default `"text"`. */
  type?: GridColumnType;
  /** The choices of a `status` column, with the tone each one is drawn in. */
  options?: GridOption[];
  /** ISO currency code for a `currency` column. Default `"USD"`. */
  currency?: string;
  readOnly?: boolean;
  /** Click the header to sort. Default true. */
  sortable?: boolean;
}

export interface DataGridProps<T extends object = Record<string, unknown>>
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "children"> {
  columns: GridColumn[];
  data: T[];
  /** Fires with the whole row array after a cell is saved, pasted or cleared. */
  onChange?: (rows: T[]) => void;
  title?: string;
  description?: string;
  /** Lock every cell. Navigation, copy and sorting still work. */
  readOnly?: boolean;
  /** Filter tabs from the first `status` column. Default true. */
  tabs?: boolean;
  /** The search field. Default true. */
  searchable?: boolean;
  /** The export button. Default true. */
  showExport?: boolean;
  /** CSV file name, without the extension. Defaults to the slugified title. */
  exportFileName?: string;
  /** Row height. Default `"comfortable"`. */
  density?: "comfortable" | "compact";
  /** Show the 1-based row number gutter. Default true. */
  showRowNumbers?: boolean;
  /** Caps the grid's height in px and scrolls past it, with the header pinned. Default: grows with its rows. */
  maxHeight?: number;
}

/* -------------------------------------------------------------------------- */
/*  Small helpers                                                             */
/* -------------------------------------------------------------------------- */

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const GUTTER = 44;

/** Whole class names, so Tailwind sees every one. */
const TONE: Record<GridTone, { chip: string; dot: string }> = {
  success: {
    chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
    dot: "bg-emerald-500",
  },
  warning: {
    chip: "bg-amber-500/12 text-amber-700 dark:text-amber-400",
    dot: "bg-amber-500",
  },
  danger: {
    chip: "bg-rose-500/10 text-rose-700 dark:text-rose-400",
    dot: "bg-rose-500",
  },
  info: {
    chip: "bg-sky-500/10 text-sky-700 dark:text-sky-400",
    dot: "bg-sky-500",
  },
  neutral: {
    chip: "bg-foreground/[0.06] text-muted-foreground",
    dot: "bg-muted-foreground/60",
  },
};

const isNumeric = (c: GridColumn) => c.type === "number" || c.type === "currency";

const asText = (v: unknown) => (v === null || v === undefined ? "" : String(v));

function formatValue(col: GridColumn, value: unknown): string {
  if (value === null || value === undefined || value === "") return "";
  if (col.type === "currency") {
    const n = Number(value);
    if (!Number.isFinite(n)) return asText(value);
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: col.currency ?? "USD",
    }).format(n);
  }
  if (col.type === "number") {
    const n = Number(value);
    return Number.isFinite(n) ? new Intl.NumberFormat("en-US").format(n) : asText(value);
  }
  if (col.type === "date") {
    const d = new Date(asText(value));
    if (Number.isNaN(d.getTime())) return asText(value);
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      timeZone: "UTC",
    }).format(d);
  }
  if (col.type === "status") {
    const opt = col.options?.find((o) => o.value === value);
    return opt?.label ?? asText(value);
  }
  return asText(value);
}

/** What goes into the editor, and what copy puts on the clipboard. */
const rawValue = (value: unknown) => asText(value);

function parseInput(col: GridColumn, text: string): unknown {
  if (isNumeric(col)) {
    const n = Number(text.replace(/[^0-9.\-]/g, ""));
    return Number.isFinite(n) ? n : 0;
  }
  return text;
}

/** A stable hue per name, so a face keeps its colour everywhere. */
function hueOf(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * 31 + name.charCodeAt(i)) % 360;
  return h;
}

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

const csvCell = (v: unknown) => `"${asText(v).replace(/"/g, '""')}"`;

function downloadCsv(name: string, columns: GridColumn[], rows: Record<string, unknown>[]) {
  const head = columns.map((c) => csvCell(c.header)).join(",");
  const body = rows.map((r) => columns.map((c) => csvCell(r[c.field])).join(","));
  const blob = new Blob([[head, ...body].join("\n")], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/** The blur recipe on one element: opacity 0, 14px down, blur 10px, to rest. */
function blurInto(el: HTMLElement, delay: number, duration = 420) {
  if (prefersReducedMotion() || typeof el.animate !== "function") return undefined;
  return el.animate(
    [
      { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
      { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
    ],
    { duration, delay, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", fill: "backwards" },
  );
}

/**
 * Cells rise 14px as they enter, which would push the last row past the
 * scroller's edge and flash a scrollbar. Clip it until they have settled.
 */
function clipWhile(scroller: HTMLElement | null, animations: (Animation | undefined)[]) {
  const running = animations.filter((a): a is Animation => !!a);
  if (!scroller || running.length === 0) return;
  scroller.style.overflow = "hidden";
  void Promise.allSettled(running.map((a) => a.finished)).then(() => {
    scroller.style.overflow = "";
  });
}

/* -------------------------------------------------------------------------- */
/*  Cells                                                                     */
/* -------------------------------------------------------------------------- */

function StatusChip({ col, value }: { col: GridColumn; value: unknown }) {
  const opt = col.options?.find((o) => o.value === value);
  const tone = TONE[opt?.tone ?? "neutral"];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
        tone.chip,
      )}
    >
      <span className={cn("size-1.5 rounded-full", tone.dot)} />
      {formatValue(col, value)}
    </span>
  );
}

function Face({ name }: { name: string }) {
  return (
    <span
      aria-hidden
      className="grid size-7 shrink-0 place-items-center rounded-full text-[10px] font-semibold text-white"
      style={{ background: `oklch(0.62 0.15 ${hueOf(name)})` }}
    >
      {initialsOf(name)}
    </span>
  );
}

function CellContent({ col, value }: { col: GridColumn; value: unknown }) {
  if (col.type === "status") {
    return value === "" || value == null ? null : <StatusChip col={col} value={value} />;
  }
  if (col.type === "person") {
    const name = asText(value);
    return (
      <span className="flex min-w-0 items-center gap-2.5">
        {name && <Face name={name} />}
        <span className="truncate font-medium text-foreground">{name}</span>
      </span>
    );
  }
  return (
    <span
      className={cn(
        "truncate",
        isNumeric(col) && "tabular-nums",
        col.type === "date" ? "text-muted-foreground" : "text-foreground",
        col.field === "id" && "text-muted-foreground",
      )}
    >
      {formatValue(col, value)}
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

type Sort = { field: string; dir: "asc" | "desc" } | null;
type Cell = { row: number; col: number };

const SHELL =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

const WELL = "bg-[#F7F7F6] dark:bg-background/50";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function DataGridImpl<T extends object = Record<string, unknown>>({
  columns,
  data,
  onChange,
  title,
  description,
  readOnly = false,
  tabs = true,
  searchable = true,
  showExport = true,
  exportFileName,
  density = "comfortable",
  showRowNumbers = true,
  maxHeight,
  className,
  ...props
}: DataGridProps<T>) {
  const uid = useId();
  const [rows, setRows] = useState<Record<string, unknown>[]>(data as Record<string, unknown>[]);
  const [prevData, setPrevData] = useState(data);
  if (data !== prevData) {
    setPrevData(data);
    setRows(data as Record<string, unknown>[]);
  }

  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("all");
  const [sort, setSort] = useState<Sort>(null);
  const [active, setActive] = useState<Cell | null>(null);
  const [editing, setEditing] = useState<{ cell: Cell; draft: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const gridRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const cellRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const editorRef = useRef<HTMLInputElement | HTMLSelectElement | null>(null);
  const cursorPlaced = useRef(false);
  const editingRef = useRef<typeof editing>(null);
  editingRef.current = editing;
  const copyTimer = useRef<number | undefined>(undefined);

  const statusCol = useMemo(() => columns.find((c) => c.type === "status"), [columns]);
  const showTabs = tabs && !!statusCol?.options?.length;

  /* ---- the visible rows: filter, search, sort ---------------------------- */

  const view = useMemo(() => {
    let list = rows.map((row, index) => ({ row, index }));
    if (showTabs && statusCol && tab !== "all") {
      list = list.filter((r) => r.row[statusCol.field] === tab);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter((r) =>
        columns.some((c) => formatValue(c, r.row[c.field]).toLowerCase().includes(q)),
      );
    }
    if (sort) {
      const col = columns.find((c) => c.field === sort.field);
      const sign = sort.dir === "asc" ? 1 : -1;
      list = [...list].sort((a, b) => {
        const x = a.row[sort.field];
        const y = b.row[sort.field];
        if (col && isNumeric(col)) return (Number(x) - Number(y)) * sign;
        return asText(x).localeCompare(asText(y), undefined, { numeric: true }) * sign;
      });
    }
    return list;
  }, [rows, columns, query, tab, sort, showTabs, statusCol]);

  const counts = useMemo(() => {
    const out: Record<string, number> = { all: rows.length };
    if (statusCol) {
      for (const r of rows) {
        const k = asText(r[statusCol.field]);
        out[k] = (out[k] ?? 0) + 1;
      }
    }
    return out;
  }, [rows, statusCol]);

  /* ---- layout ------------------------------------------------------------ */

  const template = useMemo(
    () =>
      [
        showRowNumbers ? `${GUTTER}px` : null,
        ...columns.map((c) => `minmax(${c.width ?? 140}px, 1fr)`),
      ]
        .filter(Boolean)
        .join(" "),
    [columns, showRowNumbers],
  );
  const minWidth = useMemo(
    () => (showRowNumbers ? GUTTER : 0) + columns.reduce((s, c) => s + (c.width ?? 140), 0),
    [columns, showRowNumbers],
  );
  const rowH = density === "compact" ? "h-10" : "h-14";

  /* ---- sliding row hover pill ------------------------------------------- */

  const hover = useHoverPill<HTMLDivElement>();
  const hidePill = hover.hide;
  useEffect(() => {
    hidePill();
  }, [view, hidePill]);

  /* ---- sliding cell cursor ---------------------------------------------- */

  const placeCursor = useCallback(() => {
    const el = cursorRef.current;
    if (!el) return;
    const cell = active ? cellRefs.current[`${active.row}:${active.col}`] : null;
    if (!cell) {
      el.style.opacity = "0";
      cursorPlaced.current = false;
      return;
    }
    const jump = !cursorPlaced.current || prefersReducedMotion();
    el.style.transition = jump
      ? "opacity 200ms ease"
      : `transform 280ms ${SOFT}, width 280ms ${SOFT}, height 280ms ${SOFT}, opacity 200ms ease`;
    el.style.width = `${cell.offsetWidth - 6}px`;
    el.style.height = `${cell.offsetHeight - 14}px`;
    el.style.transform = `translate(${cell.offsetLeft + 3}px, ${cell.offsetTop + 7}px)`;
    el.style.opacity = "1";
    cursorPlaced.current = true;
  }, [active]);

  useIsoLayoutEffect(placeCursor, [placeCursor, view, density, columns]);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => {
      cursorPlaced.current = false;
      placeCursor();
    });
    ro.observe(body);
    return () => ro.disconnect();
  }, [placeCursor]);

  /* ---- first load: header, then rows top to bottom, cells left to right -- */

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const head = Array.from(grid.querySelectorAll<HTMLElement>("[data-head]"));
    const lines = Array.from(grid.querySelectorAll<HTMLElement>("[data-line]")).slice(0, 12);
    clipWhile(scrollerRef.current, [
      ...head.map((el, i) => blurInto(el, i * 30)),
      ...lines.flatMap((line, r) =>
        Array.from(line.querySelectorAll<HTMLElement>("[data-cell]")).map((el, c) =>
          blurInto(el, 120 + r * 45 + c * 30),
        ),
      ),
    ]);
  }, []);

  /* ---- switching tab or sort: the rows blur back in -------------------- */

  const swapKey = `${tab}|${sort?.field ?? ""}|${sort?.dir ?? ""}`;
  const lastSwap = useRef(swapKey);
  useEffect(() => {
    if (lastSwap.current === swapKey) return;
    lastSwap.current = swapKey;
    const lines = Array.from(gridRef.current?.querySelectorAll<HTMLElement>("[data-line]") ?? []).slice(0, 12);
    clipWhile(
      scrollerRef.current,
      lines.flatMap((line, r) =>
        Array.from(line.querySelectorAll<HTMLElement>("[data-cell]")).map((el, c) =>
          blurInto(el, r * 35 + c * 20, 360),
        ),
      ),
    );
  }, [swapKey]);

  /* ---- keep the active cell valid and in view --------------------------- */

  useEffect(() => {
    setActive((a) => {
      if (!a) return a;
      if (view.length === 0) return null;
      return a.row > view.length - 1 ? { ...a, row: view.length - 1 } : a;
    });
  }, [view.length]);

  useEffect(() => {
    if (!active || editing) return;
    cellRefs.current[`${active.row}:${active.col}`]?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [active, editing]);

  useEffect(() => {
    if (editing) editorRef.current?.focus();
  }, [editing]);

  useEffect(() => () => window.clearTimeout(copyTimer.current), []);

  /* ---- editing ----------------------------------------------------------- */

  const canEdit = (cell: Cell) => !readOnly && !columns[cell.col]?.readOnly;

  const commit = useCallback(
    (cell: Cell, value: unknown) => {
      const item = view[cell.row];
      const col = columns[cell.col];
      if (!item || !col) return;
      const next = rows.map((r, i) => (i === item.index ? { ...r, [col.field]: value } : r));
      setRows(next);
      onChange?.(next as unknown as T[]);
    },
    [view, columns, rows, onChange],
  );

  const startEdit = (cell: Cell, seed?: string) => {
    if (!canEdit(cell)) return;
    const col = columns[cell.col];
    const current = rawValue(view[cell.row]?.row[col.field]);
    setEditing({ cell, draft: seed ?? current });
  };

  const finishEdit = (save: boolean) => {
    const current = editingRef.current;
    if (!current) return;
    // Cleared first: removing the editor can fire a blur that would save twice.
    editingRef.current = null;
    if (save) commit(current.cell, parseInput(columns[current.cell.col], current.draft));
    setEditing(null);
    gridRef.current?.focus({ preventScroll: true });
  };

  /* ---- keyboard ---------------------------------------------------------- */

  const move = (dr: number, dc: number) =>
    setActive((a) => {
      const from = a ?? { row: 0, col: 0 };
      const rowsN = view.length;
      if (rowsN === 0) return null;
      return {
        row: Math.max(0, Math.min(rowsN - 1, from.row + dr)),
        col: Math.max(0, Math.min(columns.length - 1, from.col + dc)),
      };
    });

  const copyActive = async () => {
    if (!active) return;
    const v = rawValue(view[active.row]?.row[columns[active.col].field]);
    try {
      await navigator.clipboard.writeText(v);
    } catch {
      /* clipboard unavailable: nothing to copy to */
    }
    setCopied(true);
    window.clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 1400);
  };

  const onGridKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (editing || e.target !== e.currentTarget) return;
    const mod = e.metaKey || e.ctrlKey;
    switch (e.key) {
      case "ArrowDown": e.preventDefault(); move(1, 0); return;
      case "ArrowUp": e.preventDefault(); move(-1, 0); return;
      case "ArrowRight": e.preventDefault(); move(0, 1); return;
      case "ArrowLeft": e.preventDefault(); move(0, -1); return;
      case "Home": e.preventDefault(); setActive((a) => ({ row: mod ? 0 : (a?.row ?? 0), col: 0 })); return;
      case "End":
        e.preventDefault();
        setActive((a) => ({ row: mod ? view.length - 1 : (a?.row ?? 0), col: columns.length - 1 }));
        return;
      case "Tab": {
        if (!active) return;
        const last = columns.length - 1;
        const dir = e.shiftKey ? -1 : 1;
        const nextCol = active.col + dir;
        if (nextCol < 0 && active.row === 0) return;
        if (nextCol > last && active.row === view.length - 1) return;
        e.preventDefault();
        if (nextCol > last) setActive({ row: active.row + 1, col: 0 });
        else if (nextCol < 0) setActive({ row: active.row - 1, col: last });
        else setActive({ row: active.row, col: nextCol });
        return;
      }
      case "Enter":
      case "F2":
        if (active) { e.preventDefault(); startEdit(active); }
        return;
      case "Escape":
        setActive(null);
        return;
      case "Delete":
      case "Backspace":
        if (active && canEdit(active)) {
          e.preventDefault();
          commit(active, isNumeric(columns[active.col]) ? 0 : "");
        }
        return;
      default:
        break;
    }
    if (mod && e.key.toLowerCase() === "c") {
      e.preventDefault();
      void copyActive();
      return;
    }
    if (active && !mod && !e.altKey && e.key.length === 1 && columns[active.col].type !== "status") {
      e.preventDefault();
      startEdit(active, e.key);
    }
  };

  const onPaste = (e: React.ClipboardEvent<HTMLDivElement>) => {
    if (editing || !active || !canEdit(active)) return;
    const text = e.clipboardData.getData("text").split(/\r?\n/)[0]?.split("\t")[0] ?? "";
    e.preventDefault();
    const col = columns[active.col];
    if (col.type === "status" && !col.options?.some((o) => o.value === text)) return;
    commit(active, parseInput(col, text));
  };

  const onEditorKeyDown = (e: React.KeyboardEvent) => {
    if (!editing) return;
    if (e.key === "Enter") {
      e.preventDefault();
      const { cell } = editing;
      finishEdit(true);
      if (cell.row < view.length - 1) setActive({ row: cell.row + 1, col: cell.col });
    } else if (e.key === "Tab") {
      e.preventDefault();
      const { cell } = editing;
      finishEdit(true);
      const col = Math.max(0, Math.min(columns.length - 1, cell.col + (e.shiftKey ? -1 : 1)));
      setActive({ row: cell.row, col });
    } else if (e.key === "Escape") {
      e.preventDefault();
      finishEdit(false);
    }
  };

  /* ---- sort -------------------------------------------------------------- */

  const cycleSort = (field: string) =>
    setSort((s) => {
      if (!s || s.field !== field) return { field, dir: "asc" };
      if (s.dir === "asc") return { field, dir: "desc" };
      return null;
    });

  /* ---- render ------------------------------------------------------------ */

  const filtered = view.length !== rows.length;
  const activeId = active ? `${uid}-r${active.row}c${active.col}` : undefined;

  const exportName = exportFileName ?? (title ? slugify(title) : "data-grid");

  return (
    <div
      {...props}
      className={cn("w-full overflow-hidden", SHELL, className)}
    >
      {/* Heading, tabs and tools */}
      <div className="flex flex-col gap-4 px-5 pb-3 pt-5 sm:px-6 sm:pt-6">
        {(title || description || showExport) && (
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              {title && <h3 className="text-base font-semibold text-foreground">{title}</h3>}
              {description && (
                <p className="mt-0.5 text-sm text-muted-foreground">{description}</p>
              )}
            </div>
            {showExport && (
              <button
                type="button"
                onClick={() => downloadCsv(exportName, columns, view.map((v) => v.row))}
                className={cn(
                  "group inline-flex h-9 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-medium text-foreground",
                  "transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98]",
                  "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70",
                  FOCUS,
                )}
              >
                <DownloadIcon className="size-4" />
                Export
              </button>
            )}
          </div>
        )}

        {(showTabs || searchable) && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            {showTabs && statusCol ? (
              <StatusTabs
                value={tab}
                onChange={setTab}
                options={[
                  { value: "all", label: "All" },
                  ...(statusCol.options ?? []).map((o) => ({
                    value: o.value,
                    label: o.label ?? o.value,
                  })),
                ]}
                counts={counts}
              />
            ) : (
              <span />
            )}
            {searchable && (
              <label
                className={cn(
                  "flex h-10 w-full items-center gap-2 rounded-full px-4 text-sm sm:w-64",
                  "focus-within:ring-2 focus-within:ring-ring transition-shadow duration-500",
                  WELL,
                )}
              >
                <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search rows"
                  className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery("")}
                    className={cn("grid size-5 place-items-center rounded-full text-muted-foreground hover:text-foreground", FOCUS)}
                  >
                    <XIcon className="size-3.5" />
                  </button>
                )}
              </label>
            )}
          </div>
        )}
      </div>

      {/* The grid */}
      <div className="px-2 pb-2 sm:px-3 sm:pb-3">
        <div
          ref={scrollerRef}
          className="overflow-auto rounded-[1.25rem] [scrollbar-width:thin]"
          style={{ maxHeight }}
        >
          <div
            ref={gridRef}
            role="grid"
            aria-label={title ?? "Data grid"}
            aria-rowcount={view.length + 1}
            aria-colcount={columns.length}
            aria-activedescendant={activeId}
            aria-readonly={readOnly || undefined}
            tabIndex={0}
            onKeyDown={onGridKeyDown}
            onPaste={onPaste}
            onFocus={(e) => {
              if (e.target === e.currentTarget && !active && view.length) setActive({ row: 0, col: 0 });
            }}
            className={cn("relative text-sm outline-none", "focus-visible:ring-2 focus-visible:ring-ring rounded-[1.25rem]")}
            style={{ minWidth }}
          >
            {/* Header */}
            <div
              role="row"
              className={cn("sticky top-0 z-20 grid h-10 items-center rounded-[1.25rem] text-xs text-muted-foreground", WELL)}
              style={{ gridTemplateColumns: template }}
            >
              {showRowNumbers && <div role="presentation" />}
              {columns.map((c, ci) => {
                const sorted = sort?.field === c.field ? sort.dir : null;
                const canSort = c.sortable !== false;
                return (
                  <div
                    key={c.field}
                    role="columnheader"
                    aria-colindex={ci + 1}
                    aria-sort={sorted ? (sorted === "asc" ? "ascending" : "descending") : undefined}
                    data-head
                    className={cn("flex min-w-0 px-4", isNumeric(c) && "justify-end")}
                  >
                    {canSort ? (
                      <button
                        type="button"
                        onClick={() => cycleSort(c.field)}
                        className={cn(
                          "group inline-flex items-center gap-1.5 rounded-full py-1 font-medium transition-colors duration-500",
                          "hover:text-foreground",
                          sorted && "text-foreground",
                          FOCUS,
                        )}
                      >
                        <span className="truncate">{c.header}</span>
                        <ArrowUpIcon
                          animated={false}
                          className={cn(
                            "size-3.5 shrink-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                            sorted ? "opacity-100" : "opacity-0 group-hover:opacity-40",
                            sorted === "desc" && "rotate-180",
                          )}
                        />
                      </button>
                    ) : (
                      <span className="py-1 font-medium">{c.header}</span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Body */}
            <div ref={bodyRef} role="rowgroup" className="relative isolate pt-1" {...hover.containerProps}>
              <span
                ref={hover.pillRef}
                aria-hidden
                className="pointer-events-none absolute -z-10 left-0 top-0 rounded-[1.25rem] bg-foreground/[0.045] opacity-0"
              />
              <span
                ref={cursorRef}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 -z-[5] rounded-full opacity-0 bg-[#F7F7F6] dark:bg-background/50"
              />

              {view.map(({ row, index }, ri) => (
                <div
                  key={index}
                  role="row"
                  aria-rowindex={ri + 2}
                  data-pill
                  data-line
                  className={cn("grid items-center", rowH)}
                  style={{ gridTemplateColumns: template }}
                >
                  {showRowNumbers && (
                    <div
                      role="presentation"
                      data-cell
                      className="pl-4 text-xs tabular-nums text-muted-foreground/70"
                    >
                      {ri + 1}
                    </div>
                  )}
                  {columns.map((c, ci) => {
                    const isActive = active?.row === ri && active.col === ci;
                    const isEditing =
                      editing?.cell.row === ri && editing.cell.col === ci;
                    const locked = readOnly || c.readOnly;
                    return (
                      <div
                        key={c.field}
                        ref={(el) => {
                          cellRefs.current[`${ri}:${ci}`] = el;
                        }}
                        id={`${uid}-r${ri}c${ci}`}
                        role="gridcell"
                        aria-colindex={ci + 1}
                        aria-selected={isActive || undefined}
                        aria-readonly={locked || undefined}
                        data-cell
                        onClick={() => {
                          if (!isEditing) {
                            setActive({ row: ri, col: ci });
                            gridRef.current?.focus({ preventScroll: true });
                          }
                        }}
                        onDoubleClick={() => startEdit({ row: ri, col: ci })}
                        className={cn(
                          "flex h-full min-w-0 items-center px-4",
                          isNumeric(c) && "justify-end",
                          locked && "cursor-default",
                        )}
                      >
                        {isEditing ? (
                          <Editor
                            col={c}
                            draft={editing.draft}
                            onDraft={(draft) => setEditing({ cell: editing.cell, draft })}
                            onKeyDown={onEditorKeyDown}
                            onBlur={() => finishEdit(true)}
                            onPick={(value) => {
                              editingRef.current = null;
                              commit(editing.cell, value);
                              setEditing(null);
                              gridRef.current?.focus({ preventScroll: true });
                            }}
                            editorRef={editorRef}
                          />
                        ) : (
                          <CellContent col={c} value={row[c.field]} />
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}

              {view.length === 0 && (
                <div role="row" className="grid h-32 place-items-center text-sm text-muted-foreground">
                  <span role="gridcell">No rows match.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 pb-5 text-xs text-muted-foreground sm:px-6">
        <span aria-live="polite">
          {filtered ? `${view.length} of ${rows.length} rows` : `${rows.length} rows`}
        </span>
        <span className="flex items-center gap-1.5">
          {copied ? (
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <CheckIcon animateOnMount className="size-3.5" /> Copied
            </span>
          ) : (
            <>
              <Key>↑↓←→</Key> move
              {!readOnly && (
                <>
                  <Key>Enter</Key> edit
                </>
              )}
              <Key>⌘C</Key> copy
            </>
          )}
        </span>
      </div>
    </div>
  );
}

const Key = ({ children }: { children: React.ReactNode }) => (
  <kbd className={cn("ml-1 rounded-md px-1.5 py-0.5 font-sans text-[11px] text-foreground/70", WELL)}>
    {children}
  </kbd>
);

/* -------------------------------------------------------------------------- */
/*  Editor                                                                    */
/* -------------------------------------------------------------------------- */

function Editor({
  col,
  draft,
  onDraft,
  onKeyDown,
  onBlur,
  onPick,
  editorRef,
}: {
  col: GridColumn;
  draft: string;
  onDraft: (v: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onBlur: () => void;
  onPick: (v: string) => void;
  editorRef: React.MutableRefObject<HTMLInputElement | HTMLSelectElement | null>;
}) {
  const base =
    "h-8 w-full min-w-0 rounded-full bg-transparent px-3 text-sm text-foreground outline-none transition-shadow duration-300 focus:ring-4 focus:ring-foreground/[0.06]";

  if (col.type === "status") {
    return (
      <StatusSelect
        col={col}
        value={draft}
        onDraft={onDraft}
        onKeyDown={onKeyDown}
        onBlur={onBlur}
        onPick={onPick}
        editorRef={editorRef}
      />
    );
  }
  return (
    <input
      ref={(el) => {
        editorRef.current = el;
      }}
      value={draft}
      type={col.type === "date" ? "date" : "text"}
      inputMode={isNumeric(col) ? "decimal" : undefined}
      onChange={(e) => onDraft(e.target.value)}
      onKeyDown={onKeyDown}
      onBlur={onBlur}
      onFocus={(e) => {
        const el = e.currentTarget;
        const end = el.value.length;
        try {
          el.setSelectionRange(end, end);
        } catch {
          /* date inputs have no selection */
        }
      }}
      className={cn(base, isNumeric(col) && "text-right tabular-nums")}
    />
  );
}

function StatusSelect({
  col,
  value,
  onDraft,
  onKeyDown,
  onBlur,
  onPick,
  editorRef,
}: {
  col: GridColumn;
  value: string;
  onDraft: (v: string) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  onBlur: () => void;
  onPick: (v: string) => void;
  editorRef: React.MutableRefObject<HTMLInputElement | HTMLSelectElement | null>;
}) {
  const btnRef = useRef<HTMLButtonElement>(null);
  const [box, setBox] = useState<{ left: number; top: number; width: number } | null>(null);
  const options = col.options ?? [];

  useIsoLayoutEffect(() => {
    const r = btnRef.current?.getBoundingClientRect();
    if (r) setBox({ left: r.left, top: r.bottom + 6, width: Math.max(r.width, 160) });
  }, []);

  const step = (dir: 1 | -1) => {
    const i = options.findIndex((o) => o.value === value);
    const next = options[(i + dir + options.length) % options.length];
    if (next) onDraft(next.value);
  };

  return (
    <>
      <button
        type="button"
        ref={(el) => {
          btnRef.current = el;
          editorRef.current = el as unknown as HTMLSelectElement | null;
        }}
        role="combobox"
        aria-expanded="true"
        aria-haspopup="listbox"
        onKeyDown={(e) => {
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            step(e.key === "ArrowDown" ? 1 : -1);
          } else onKeyDown(e);
        }}
        onBlur={onBlur}
        className="flex h-8 w-full min-w-0 items-center justify-between gap-2 rounded-full bg-transparent px-1 text-sm outline-none transition-shadow duration-300 focus:ring-4 focus:ring-foreground/[0.06]"
      >
        <StatusChip col={col} value={value} />
        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
      </button>
      {box &&
        createPortal(
          <div
            role="listbox"
            style={{ position: "fixed", left: box.left, top: box.top, minWidth: box.width }}
            // Keeps focus on the trigger so picking doesn't blur-save first.
            onMouseDown={(e) => e.preventDefault()}
            className="z-50 rounded-2xl border border-border bg-popover p-1 text-popover-foreground shadow-lg"
          >
            {options.map((o) => {
              const selected = o.value === value;
              return (
                <div
                  key={o.value}
                  role="option"
                  aria-selected={selected}
                  onClick={() => onPick(o.value)}
                  className={cn(
                    "flex cursor-pointer items-center justify-between gap-3 rounded-xl px-2 py-1.5 transition-colors hover:bg-foreground/[0.05]",
                    selected && "bg-foreground/[0.05]",
                  )}
                >
                  <StatusChip col={col} value={o.value} />
                  {selected && <CheckIcon className="size-4 text-muted-foreground" />}
                </div>
              );
            })}
          </div>,
          document.body,
        )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*  Tabs: one pill slides to the active option                                */
/* -------------------------------------------------------------------------- */

function StatusTabs({
  value,
  onChange,
  options,
  counts,
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  counts: Record<string, number>;
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);
  const hover = useHoverPill<HTMLDivElement>();

  const measure = useCallback(() => {
    const el = refs.current[value];
    if (el) setBox({ left: el.offsetLeft, width: el.offsetWidth });
  }, [value]);

  useIsoLayoutEffect(measure, [measure, options]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  const onKey = (e: React.KeyboardEvent) => {
    const i = options.findIndex((o) => o.value === value);
    let n = i;
    if (e.key === "ArrowRight") n = (i + 1) % options.length;
    else if (e.key === "ArrowLeft") n = (i - 1 + options.length) % options.length;
    else if (e.key === "Home") n = 0;
    else if (e.key === "End") n = options.length - 1;
    else return;
    e.preventDefault();
    onChange(options[n].value);
    refs.current[options[n].value]?.focus();
  };

  return (
    <div
      {...hover.containerProps}
      role="tablist"
      aria-label="Filter rows"
      onKeyDown={onKey}
      className={cn(
        "relative inline-flex max-w-full items-center gap-0.5 rounded-full p-1 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
      )}
    >
      <span
        ref={hover.pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute bottom-1 left-0 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
          "transition-[transform,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          !box && "opacity-0",
        )}
        style={box ? { width: box.width, transform: `translateX(${box.left}px)` } : undefined}
      />
      {options.map((o) => {
        const isActive = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[o.value] = el;
            }}
            type="button"
            role="tab"
            data-pill
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(o.value)}
            className={cn(
              "relative z-10 inline-flex h-8 shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-3.5 text-sm font-medium transition-colors duration-500",
              isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
              FOCUS,
            )}
          >
            {o.label}
            <span className="text-xs tabular-nums text-muted-foreground">{counts[o.value] ?? 0}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Generic over the row shape, so `data` infers T and `onChange` accepts the
 * matching setState function without a cast.
 */
export const DataGrid = DataGridImpl;
