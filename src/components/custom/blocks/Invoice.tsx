"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type RefObject } from "react";
import { cn } from "@/lib/utils";
import { arriveIn, blurIn, prefersReducedMotion, useHoverPill, useSwapBlur } from "@/lib/animate";
import {
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  EyeIcon,
  FileTextIcon,
  GlobeIcon,
  MailIcon,
  MapPinIcon,
  PencilIcon,
  PhoneIcon,
  PlusIcon,
  PrinterIcon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";
import { getThemeStyles } from "./invoice-theme";

// ==========================================
// TYPES
// ==========================================
export type InvoiceVariant = "default" | "split" | "geometric";

export type InvoiceColor = "primary" | "indigo" | "rose" | "emerald" | "zinc" | (string & {});

export type InvoiceStatus = "paid" | "due" | "overdue" | "draft";

export type InvoiceItem = {
  item: string;
  description?: string;
  qty: number | string;
  unitPrice?: string;
  total: string;
};

export type InvoiceData = {
  invoiceNumber: string;
  dateIssued: string;
  dateDue?: string;
  status?: InvoiceStatus;
  companyName?: string;
  tagline?: string;
  invoiceTo: {
    name: string;
    company?: string;
    address?: string;
    phone?: string;
    email?: string;
    description?: string;
  };
  invoiceFrom?: {
    name?: string;
    company?: string;
    address?: string;
    phone?: string;
    email?: string;
  };
  /** Bank details, shown by the default layout. */
  billTo?: {
    bankName?: string;
    iban?: string;
    swift?: string;
  };
  /** Account details, shown by the split layout. */
  paymentMethod?: {
    accountNo?: string;
    accountName?: string;
    branchName?: string;
  };
  items: InvoiceItem[];
  subtotal: string;
  discount?: string;
  tax?: string;
  grandTotal: string;
  salesPerson?: string;
  note?: string;
  terms?: string[];
  signatory?: { name: string; title?: string };
  companyContact?: {
    phone?: string;
    email?: string;
    website?: string;
    address?: string;
  };
};

// ==========================================
// SHARED STYLE
// ==========================================
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] print:shadow-none";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const HOVER_PILL = "pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0";
const INPUT_ON_SOLID = "bg-current/15 dark:bg-current/15 text-inherit";
const LABEL = "text-xs text-muted-foreground";

type Theme = ReturnType<typeof getThemeStyles>["theme"];

/** The accent fill without its hover step, for surfaces that are not buttons. */
const solid = (classes: string) => classes.replace(/\s?hover:\S+/g, "");

// ==========================================
// STATE
// ==========================================
type Json = Record<string, unknown>;

const getIn = (obj: unknown, path: string[]): unknown =>
  path.reduce<unknown>((o, key) => (o && typeof o === "object" ? (o as Json)[key] : undefined), obj);

const setIn = (obj: unknown, [key, ...rest]: string[], value: string): unknown => {
  const copy: Json = Array.isArray(obj) ? ([...obj] as unknown as Json) : { ...(obj as Json) };
  copy[key] = rest.length ? setIn(copy[key], rest, value) : value;
  return copy;
};


// ==========================================
// EXPORT: the sheet alone, laid out as on desktop
// ==========================================

/** The width the sheet is laid out at for print and PDF, wide enough for the desktop layouts. */
const SHEET_WIDTH = 896;

/** A standalone HTML document of the sheet: the page's styles and theme tokens inlined, controls removed, light mode. */
function sheetDocument(root: HTMLElement, title: string) {
  const css = Array.from(document.styleSheets)
    .map((sheet) => {
      try {
        return Array.from(sheet.cssRules).map((rule) => rule.cssText).join("\n");
      } catch {
        return ""; // a cross-origin sheet can't be read
      }
    })
    .join("\n");
  const clone = root.cloneNode(true) as HTMLElement;
  clone.querySelectorAll('[class*="print:hidden"]').forEach((node) => node.remove());
  const safeTitle = title.replace(/[<&]/g, "");
  const attr = (value: string) => value.replace(/"/g, "&quot;");
  // The colour picker and theme presets live in inline styles on <html> and <body>; without them the sheet falls back to the default palette.
  const htmlClass = document.documentElement.className.replace(/\bdark\b/g, "");
  return `<!doctype html><html lang="en" class="${attr(htmlClass)}" style="${attr(document.documentElement.style.cssText)}"><head><meta charset="utf-8"><title>${safeTitle}</title><base href="${document.baseURI}"><style>${css}</style><style>*{-webkit-print-color-adjust:exact;print-color-adjust:exact}html,body{margin:0;background:#fff;min-height:0}.sheet{width:${SHEET_WIDTH}px;padding:0}</style></head><body class="${attr(document.body.className)}" style="${attr(document.body.style.cssText)}"><div class="sheet">${clone.outerHTML}</div></body></html>`;
}

/** Loads the sheet in a hidden frame exactly SHEET_WIDTH wide, so its media queries pick the desktop layout. */
function mountSheet(root: HTMLElement, title: string, host: Document = document) {
  return new Promise<{ frame: HTMLIFrameElement; height: number }>((resolve) => {
    const frame = host.createElement("iframe");
    frame.setAttribute("aria-hidden", "true");
    frame.style.cssText = `position:fixed;left:-99999px;top:0;width:${SHEET_WIDTH}px;height:100px;border:0`;
    frame.onload = () => {
      const doc = frame.contentDocument;
      const done = () => resolve({ frame, height: doc?.documentElement.scrollHeight ?? 0 });
      // Fonts change the height, so measure once they are in.
      if (doc?.fonts?.ready) doc.fonts.ready.then(done, done);
      else done();
    };
    frame.srcdoc = sheetDocument(root, title);
    host.body.appendChild(frame);
  });
}

/** Prints only the sheet, scaled to fit the page, so the surrounding page never reaches the paper. */
async function printSheet(root: HTMLElement, title: string) {
  const { frame: sheet, height } = await mountSheet(root, title);
  const html = sheet.srcdoc;
  sheet.remove();

  // A4 less 10mm margins, in CSS pixels. The sheet is laid out wider than that, so it is scaled down, never reflowed.
  const pageW = 718;
  const pageH = 1040;
  const scale = Math.min(pageW / SHEET_WIDTH, pageH / height, 1);

  const frame = document.createElement("iframe");
  frame.setAttribute("aria-hidden", "true");
  frame.style.cssText = "position:fixed;right:0;bottom:0;width:0;height:0;border:0";
  const remove = () => frame.remove();
  frame.onload = () => {
    const win = frame.contentWindow;
    const inner = frame.contentDocument?.querySelector("iframe");
    if (!win || !inner) return remove();
    inner.onload = () => {
      win.onafterprint = remove;
      win.focus();
      win.print();
      setTimeout(remove, 60_000);
    };
    inner.srcdoc = html;
  };
  frame.srcdoc = `<!doctype html><html><head><meta charset="utf-8"><title>${title.replace(/[<&]/g, "")}</title><style>@page{margin:10mm}html,body{margin:0}.box{width:${SHEET_WIDTH * scale}px;height:${height * scale}px;overflow:hidden}iframe{display:block;border:0;width:${SHEET_WIDTH}px;height:${height}px;transform:scale(${scale});transform-origin:0 0}</style></head><body><div class="box"><iframe></iframe></div></body></html>`;
  document.body.appendChild(frame);
}

/** Renders the sheet to an image through the browser's own engine (SVG foreignObject), then lays it onto A4 pages. */
async function downloadSheet(root: HTMLElement, title: string, fileName: string) {
  const { frame, height } = await mountSheet(root, title);
  const doc = frame.contentDocument;
  if (!doc) return frame.remove();
  const xhtml = new XMLSerializer().serializeToString(doc.documentElement);
  frame.remove();

  const scale = 2;
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${SHEET_WIDTH}" height="${height}"><foreignObject width="100%" height="100%">${xhtml}</foreignObject></svg>`;
  const img = new Image();
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  await img.decode();

  const canvas = document.createElement("canvas");
  canvas.width = SHEET_WIDTH * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const { default: jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const pageW = pdf.internal.pageSize.getWidth();
  const pageH = pdf.internal.pageSize.getHeight();
  const imgH = (height / SHEET_WIDTH) * pageW;
  const data = canvas.toDataURL("image/jpeg", 0.95);
  for (let y = 0, page = 0; y < imgH - 0.5; y += pageH, page++) {
    if (page) pdf.addPage();
    pdf.addImage(data, "JPEG", 0, -y, pageW, imgH);
  }
  pdf.save(fileName);
}

function useInvoice(
  initial: InvoiceData,
  root: RefObject<HTMLElement | null>,
  onChange?: (data: InvoiceData) => void,
) {
  const [data, setData] = useState<InvoiceData>(initial);
  const [isEditing, setIsEditing] = useState(false);
  const seed = useRef(initial);
  const report = useRef(onChange);
  useEffect(() => {
    report.current = onChange;
  });
  useEffect(() => {
    if (data !== seed.current) report.current?.(data);
  }, [data]);

  const read = (path: string) => {
    const value = getIn(data, path.split("."));
    return value == null ? "" : String(value);
  };

  /** Props for a `Field` bound to a dotted path such as `invoiceTo.name` or `items.0.qty`. */
  const f = (path: string) => ({
    value: read(path),
    isEditing,
    onChange: (next: string) => setData((prev) => setIn(prev, path.split("."), next) as InvoiceData),
  });

  /** Whether a field has something to show: always while editing, otherwise only when filled in. */
  const has = (...paths: string[]) => isEditing || paths.some((path) => read(path) !== "");

  const addItem = () =>
    setData((prev) => ({
      ...prev,
      items: [...prev.items, { item: "New item", description: "Describe it", qty: 1, unitPrice: "$0.00", total: "$0.00" }],
    }));

  const removeItem = (index: number, row: HTMLElement | null) => {
    const commit = () => setData((prev) => ({ ...prev, items: prev.items.filter((_, i) => i !== index) }));
    if (!row || prefersReducedMotion() || typeof row.animate !== "function") return commit();
    const leaving = row.animate(
      [{ opacity: 1 }, { opacity: 0, transform: "translateY(-4px)", filter: "blur(6px)" }],
      { duration: 160, easing: "ease-out", fill: "forwards" },
    );
    const done = () => {
      leaving.cancel();
      commit();
    };
    leaving.finished.then(done, done);
  };

  const title = `Invoice ${data.invoiceNumber}`;
  const print = () => root.current && printSheet(root.current, title);
  const download = () =>
    root.current && downloadSheet(root.current, title, `Invoice_${data.invoiceNumber.replace(/[^\w-]/g, "")}.pdf`);

  return { data, isEditing, setIsEditing, f, has, addItem, removeItem, print, download };
}

type InvoiceState = ReturnType<typeof useInvoice>;
type LayoutProps = { s: InvoiceState; theme: Theme };

// ==========================================
// BUILDING BLOCKS
// ==========================================

/** Plain text while previewing, a soft well input (or textarea) while editing. Empty optional fields render nothing. */
function Field({
  value,
  onChange,
  isEditing,
  placeholder,
  className,
  inputClassName,
  align = "left",
  multiline = false,
}: {
  value: string;
  onChange: (next: string) => void;
  isEditing: boolean;
  placeholder: string;
  className?: string;
  inputClassName?: string;
  align?: "left" | "right";
  multiline?: boolean;
}) {
  if (!isEditing) return value ? <span className={cn("block break-words", className)}>{value}</span> : null;

  const classes = cn(
    "block w-full min-w-0 rounded-lg px-2.5 py-1 outline-none transition-shadow duration-500 focus:ring-1 focus:ring-inset focus:ring-ring/40",
    SOFT,
    WELL,
    align === "right" && "text-right",
    className,
    inputClassName,
  );
  return multiline ? (
    <textarea aria-label={placeholder} placeholder={placeholder} rows={3} value={value} onChange={(e) => onChange(e.target.value)} className={cn(classes, "resize-none")} />
  ) : (
    <input aria-label={placeholder} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} className={classes} />
  );
}

const STATUS: Record<InvoiceStatus, { label: string; dot: string }> = {
  paid: { label: "Paid", dot: "bg-emerald-500" },
  due: { label: "Due", dot: "bg-amber-500" },
  overdue: { label: "Overdue", dot: "bg-rose-500" },
  draft: { label: "Draft", dot: "bg-muted-foreground" },
};

function StatusChip({ status = "due" }: { status?: InvoiceStatus }) {
  const { label, dot } = STATUS[status];
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium text-foreground", WELL)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", dot)} />
      {label}
    </span>
  );
}

/** Preview / Edit: one pill glides to the active option (Calendar switch spec). */
function ModeSwitch({ isEditing, onChange }: { isEditing: boolean; onChange: (editing: boolean) => void }) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const options = [
    { editing: false, label: "Preview", Icon: EyeIcon },
    { editing: true, label: "Edit", Icon: PencilIcon },
  ];
  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const group = e.currentTarget;
    onChange(!isEditing);
    requestAnimationFrame(() => group.querySelector<HTMLElement>('[aria-checked="true"]')?.focus());
  };

  return (
    <div
      {...containerProps}
      role="radiogroup"
      aria-label="Invoice mode"
      onKeyDown={onKeyDown}
      className={cn("relative grid grid-cols-2 rounded-full p-1", WELL)}
    >
      <span ref={pillRef} aria-hidden className={HOVER_PILL} />
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-transform duration-700 motion-reduce:transition-none",
          SOFT,
          isEditing && "translate-x-full",
        )}
      />
      {options.map(({ editing, label, Icon }) => {
        const active = editing === isEditing;
        return (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            data-pill
            onClick={() => onChange(editing)}
            className={cn(
              "relative z-10 inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 text-xs font-medium transition-colors duration-500 sm:text-sm",
              FOCUS,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" />
            {label}
          </button>
        );
      })}
    </div>
  );
}

function Toolbar({ s }: { s: InvoiceState }) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const actions = [
    { label: "Print or save as PDF", onClick: s.print, Icon: PrinterIcon },
    { label: "Download invoice", onClick: s.download, Icon: DownloadIcon },
  ];
  return (
    <div data-arrive className="flex items-center gap-2 print:hidden">
      <ModeSwitch isEditing={s.isEditing} onChange={s.setIsEditing} />
      <div {...containerProps} className={cn("relative flex rounded-full p-1", WELL)}>
        <span ref={pillRef} aria-hidden className={HOVER_PILL} />
        {actions.map(({ label, onClick, Icon }) => (
          <button
            key={label}
            type="button"
            data-pill
            aria-label={label}
            title={label}
            onClick={onClick}
            className={cn(
              "relative z-10 grid size-8 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-foreground active:scale-[0.98]",
              FOCUS,
            )}
          >
            <Icon className="size-4" />
          </button>
        ))}
      </div>
    </div>
  );
}

function CopyChip({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = () => {
    navigator.clipboard?.writeText(text);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? "Copied" : label}
      className={cn(
        "inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-card px-2.5 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)] transition-transform duration-200 active:scale-[0.98] print:hidden",
        FOCUS,
      )}
    >
      {copied ? <CheckIcon className="size-3.5" animateOnMount /> : <CopyIcon className="size-3.5" />}
      {copied ? "Copied" : "Copy"}
    </button>
  );
}

function AddItemButton({ onClick }: { onClick: () => void }) {
  const ref = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (ref.current) blurIn([ref.current]);
  }, []);
  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      className={cn(
        "mt-2 inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-medium text-foreground transition-colors duration-500 active:scale-[0.98] print:hidden",
        SOFT,
        WELL,
        WELL_HOVER,
        FOCUS,
      )}
    >
      <PlusIcon className="size-4" />
      Add line item
    </button>
  );
}

function RemoveButton({ onClick }: { onClick: (e: { currentTarget: HTMLElement }) => void }) {
  return (
    <button
      type="button"
      aria-label="Remove item"
      onClick={onClick}
      className={cn(
        "grid size-7 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors duration-500 hover:text-destructive active:scale-[0.98]",
        SOFT,
        WELL_HOVER,
        FOCUS,
      )}
    >
      <Trash2Icon className="size-4" />
    </button>
  );
}

const COLS = "grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_6rem_3.5rem_6.5rem]";
const COLS_EDIT = "grid-cols-[minmax(0,1fr)_auto] sm:grid-cols-[minmax(0,1fr)_6rem_3.5rem_6.5rem_2rem]";

/** Line items: a header, then one row per item. Rows arrive cell by cell, left to right. */
function Items({
  s,
  headClassName,
  rowClassName,
}: {
  s: InvoiceState;
  headClassName?: string;
  rowClassName?: string;
}) {
  const rows = useRef<HTMLDivElement>(null);
  const count = s.data.items.length;
  const last = useRef(count);

  // A row added after mount plays its own cells in; the first render is the page arrival.
  useEffect(() => {
    const grew = count > last.current;
    last.current = count;
    const row = rows.current?.lastElementChild;
    if (grew && row) blurIn(Array.from(row.querySelectorAll<HTMLElement>("[data-arrive]")), 55, 120);
  }, [count]);

  const cols = s.isEditing ? COLS_EDIT : COLS;
  const remove = (index: number) => (e: { currentTarget: HTMLElement }) =>
    s.removeItem(index, e.currentTarget.closest<HTMLElement>("[data-row]"));

  return (
    <div role="table" aria-label="Line items" data-swap>
      <div role="row" data-row className={cn("grid items-center gap-x-3 px-3 py-2 text-xs sm:px-4", cols, headClassName ?? "text-muted-foreground")}>
        <span role="columnheader" data-arrive>Description</span>
        <span role="columnheader" data-arrive className="hidden text-right sm:block">Rate</span>
        <span role="columnheader" data-arrive className="hidden text-right sm:block">Qty</span>
        <span role="columnheader" data-arrive className="text-right">Amount</span>
        {s.isEditing && <span aria-hidden className="hidden sm:block" />}
      </div>

      <div ref={rows} className="mt-1 flex flex-col gap-0.5">
        {s.data.items.map((item, i) => {
          const at = (key: string) => s.f(`items.${i}.${key}`);
          const rate = item.unitPrice ?? "";
          return (
            <div
              key={i}
              role="row"
              data-row
              className={cn(
                "grid items-start gap-x-3 gap-y-1 rounded-2xl px-3 py-3 transition-colors duration-500 hover:bg-muted/50 sm:px-4",
                SOFT,
                cols,
                rowClassName,
              )}
            >
              <div role="cell" data-arrive className="min-w-0 space-y-1.5">
                <Field {...at("item")} placeholder="Item" className="text-sm font-medium text-foreground" />
                <Field {...at("description")} placeholder="Description" className="text-xs text-muted-foreground" />
              </div>
              <div role="cell" data-arrive className="hidden text-right text-sm text-muted-foreground tabular-nums sm:block">
                <Field {...at("unitPrice")} placeholder="Rate" align="right" />
              </div>
              <div role="cell" data-arrive className="hidden text-right text-sm text-muted-foreground tabular-nums sm:block">
                <Field {...at("qty")} placeholder="Qty" align="right" />
              </div>
              <div role="cell" data-arrive className="text-right text-sm font-medium text-foreground tabular-nums">
                <Field {...at("total")} placeholder="Amount" align="right" />
              </div>
              {s.isEditing && (
                <div role="cell" data-arrive className="hidden justify-end sm:flex">
                  <RemoveButton onClick={remove(i)} />
                </div>
              )}
              {/* Small screens fold quantity and rate under the name. */}
              <div data-arrive className="col-span-2 flex items-center gap-2 text-xs text-muted-foreground tabular-nums sm:hidden">
                {s.isEditing ? (
                  <>
                    <div className="w-14"><Field {...at("qty")} placeholder="Qty" /></div>
                    <span aria-hidden>×</span>
                    <div className="w-24"><Field {...at("unitPrice")} placeholder="Rate" /></div>
                    <span className="ml-auto"><RemoveButton onClick={remove(i)} /></span>
                  </>
                ) : (
                  <span>{rate ? `${item.qty} × ${rate}` : `Qty ${item.qty}`}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
      {s.isEditing && <AddItemButton onClick={s.addItem} />}
    </div>
  );
}

function Totals({ s, theme }: LayoutProps) {
  const row = (label: string, path: string) =>
    s.has(path) && (
      <div className="flex items-center justify-between gap-6 px-1 text-sm">
        <span className="text-muted-foreground">{label}</span>
        <div className="w-32 text-right font-medium text-foreground tabular-nums">
          <Field {...s.f(path)} placeholder={label} align="right" />
        </div>
      </div>
    );
  return (
    <div data-arrive className="space-y-2.5">
      {row("Subtotal", "subtotal")}
      {row("Discount", "discount")}
      {row("Tax", "tax")}
      <div className={cn("flex items-center justify-between gap-6 rounded-[1.25rem] px-4 py-3", solid(theme.bg))}>
        <span className="text-sm font-medium">Total due</span>
        <div className="w-36 text-right text-xl font-semibold tabular-nums sm:text-2xl">
          <Field {...s.f("grandTotal")} placeholder="Total due" align="right" inputClassName={INPUT_ON_SOLID} />
        </div>
      </div>
    </div>
  );
}

function Terms({ s }: { s: InvoiceState }) {
  const terms = s.data.terms ?? [];
  if (!terms.length && !s.data.signatory) return null;
  return (
    <div className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
      <div data-arrive className="space-y-1.5">
        {terms.length > 0 && <p className="text-xs font-medium text-foreground">Terms</p>}
        {terms.map((_, i) => (
          <Field key={i} {...s.f(`terms.${i}`)} placeholder="Term" multiline className="max-w-prose text-xs leading-relaxed text-muted-foreground" />
        ))}
      </div>
      {s.data.signatory && (
        <div data-arrive className="min-w-40 space-y-0.5 sm:text-right">
          <div aria-hidden className="mb-2 h-px w-full bg-foreground/15" />
          <Field {...s.f("signatory.name")} placeholder="Signatory" className="text-sm font-medium text-foreground" align="right" />
          <Field {...s.f("signatory.title")} placeholder="Title" className="text-xs text-muted-foreground" align="right" />
        </div>
      )}
    </div>
  );
}

function ContactLine({
  s,
  path,
  Icon,
  tone = "text-muted-foreground",
  accent,
  onSolid = false,
}: {
  s: InvoiceState;
  path: string;
  Icon: typeof PhoneIcon;
  tone?: string;
  accent?: string;
  onSolid?: boolean;
}) {
  if (!s.has(path)) return null;
  return (
    <div className={cn("flex items-start gap-2.5 text-sm", tone)}>
      <span className={cn("mt-0.5 grid size-5 shrink-0 place-items-center rounded-full", accent)}>
        <Icon animated={false} className="size-3" />
      </span>
      <div className="min-w-0 flex-1">
        <Field {...s.f(path)} placeholder="Contact" inputClassName={onSolid ? INPUT_ON_SOLID : undefined} />
      </div>
    </div>
  );
}

function Meta({ s, rows }: { s: InvoiceState; rows: [string, string][] }) {
  return (
    <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-1.5 text-sm">
      {rows.map(([label, path]) =>
        s.has(path) ? (
          <div key={path} className="contents">
            <dt className="text-muted-foreground">{label}</dt>
            <dd className="text-right font-medium text-foreground tabular-nums">
              <Field {...s.f(path)} placeholder={label} align="right" />
            </dd>
          </div>
        ) : null,
      )}
    </dl>
  );
}

// ==========================================
// DEFAULT: clean tray with soft wells
// ==========================================
function DefaultLayout({ s, theme }: LayoutProps) {
  const { data } = s;
  return (
    <div className={cn(TRAY, "p-3 sm:p-6 md:p-8")}>
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div data-arrive className="flex min-w-0 items-center gap-3">
          <span className={cn("grid size-10 shrink-0 place-items-center rounded-full", theme.lightBg)}>
            <FileTextIcon animated={false} className="size-5" />
          </span>
          <div className="min-w-0">
            <Field {...s.f("companyName")} placeholder="Company" className="text-sm font-medium text-foreground" />
            <Field {...s.f("companyContact.address")} placeholder="Address" className="text-xs text-muted-foreground" />
          </div>
        </div>
        <Toolbar s={s} />
      </header>

      <section data-arrive className="mt-6 space-y-2 sm:mt-8">
        <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>Invoice</span>
          <div className={cn("font-medium text-foreground", s.isEditing && "w-28")}><Field {...s.f("invoiceNumber")} placeholder="Number" /></div>
          <StatusChip status={data.status} />
        </div>
        <div className="text-4xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
          <Field {...s.f("grandTotal")} placeholder="Total" inputClassName="text-2xl" />
        </div>
        {s.has("dateDue") && (
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <span>Due</span>
            <div className="w-40"><Field {...s.f("dateDue")} placeholder="Due date" className="text-foreground" /></div>
          </div>
        )}
      </section>

      <section className="mt-6 grid gap-2 sm:mt-8 sm:grid-cols-3">
        <div data-arrive className={cn("space-y-1 rounded-[1.25rem] p-4", WELL)}>
          <p className={cn(LABEL, "mb-2")}>Billed to</p>
          <Field {...s.f("invoiceTo.name")} placeholder="Client" className="text-sm font-medium text-foreground" />
          <Field {...s.f("invoiceTo.company")} placeholder="Company" className="text-xs text-muted-foreground" />
          <Field {...s.f("invoiceTo.email")} placeholder="Email" className="text-xs text-muted-foreground" />
          <Field {...s.f("invoiceTo.address")} placeholder="Address" className="text-xs text-muted-foreground" />
        </div>
        <div data-arrive className={cn("space-y-1 rounded-[1.25rem] p-4", WELL)}>
          <p className={cn(LABEL, "mb-2")}>From</p>
          <Field {...s.f("invoiceFrom.name")} placeholder="Name" className="text-sm font-medium text-foreground" />
          <Field {...s.f("invoiceFrom.company")} placeholder="Company" className="text-xs text-muted-foreground" />
          <Field {...s.f("companyContact.email")} placeholder="Email" className="text-xs text-muted-foreground" />
          <Field {...s.f("companyContact.phone")} placeholder="Phone" className="text-xs text-muted-foreground" />
        </div>
        <div data-arrive className={cn("rounded-[1.25rem] p-4", WELL)}>
          <p className={cn(LABEL, "mb-2")}>Details</p>
          <Meta s={s} rows={[["Issued", "dateIssued"], ["Due", "dateDue"], ["Sales rep", "salesPerson"]]} />
        </div>
      </section>

      <section className="mt-6 sm:mt-8">
        <p data-arrive className={cn(LABEL, "mb-1 px-1")}>Services · {data.items.length}</p>
        <Items s={s} />
      </section>

      <footer className="mt-6 grid gap-6 sm:mt-8 md:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="space-y-4">
          {s.has("billTo.bankName", "billTo.iban", "billTo.swift") && (
            <div data-arrive className={cn("space-y-2 rounded-[1.25rem] p-4 text-sm", WELL)}>
              <div className="flex items-center justify-between gap-3">
                <p className={LABEL}>Pay by bank transfer</p>
                {data.billTo?.iban && <CopyChip text={data.billTo.iban} label="Copy IBAN" />}
              </div>
              <Field {...s.f("billTo.bankName")} placeholder="Bank" className="font-medium text-foreground" />
              <Field {...s.f("billTo.iban")} placeholder="IBAN" className="text-xs text-muted-foreground tabular-nums" />
              <Field {...s.f("billTo.swift")} placeholder="SWIFT" className="text-xs text-muted-foreground tabular-nums" />
            </div>
          )}
          {s.has("note") && (
            <div data-arrive>
              <Field {...s.f("note")} placeholder="Note" multiline className="max-w-prose text-xs leading-relaxed text-muted-foreground" />
            </div>
          )}
        </div>
        <Totals s={s} theme={theme} />
      </footer>
    </div>
  );
}

// ==========================================
// SPLIT: a dark inset panel beside a light document
// ==========================================
function SplitLayout({ s, theme }: LayoutProps) {
  const onDark = "text-background/70";
  const chip = "bg-background/15";
  return (
    <div className={cn(TRAY, "p-2")}>
      <div className="grid gap-2 md:grid-cols-[minmax(0,4fr)_minmax(0,9fr)]">
        <aside className="flex flex-col gap-7 rounded-[1.25rem] bg-foreground p-5 text-background sm:p-6">
          <div data-arrive className="flex items-center gap-3">
            <span className={cn("grid size-11 shrink-0 place-items-center rounded-full", theme.inverse)}>
              <FileTextIcon animated={false} className="size-5" />
            </span>
            <div className="min-w-0">
              <Field {...s.f("companyName")} placeholder="Company" inputClassName={INPUT_ON_SOLID} className="text-base font-medium" />
              <Field {...s.f("tagline")} placeholder="Tagline" inputClassName={INPUT_ON_SOLID} className={cn("text-xs", onDark)} />
            </div>
          </div>

          <div data-arrive className="space-y-2">
            <p className="text-xs text-background/60">Billed to</p>
            <Field {...s.f("invoiceTo.name")} placeholder="Client" inputClassName={INPUT_ON_SOLID} className="text-xl font-medium tracking-tight" />
            <Field {...s.f("invoiceTo.company")} placeholder="Company" inputClassName={INPUT_ON_SOLID} className={cn("text-sm", onDark)} />
            <div className="space-y-2 pt-1">
              <ContactLine s={s} path="invoiceTo.phone" Icon={PhoneIcon} tone={onDark} accent={chip} onSolid />
              <ContactLine s={s} path="invoiceTo.email" Icon={MailIcon} tone={onDark} accent={chip} onSolid />
              <ContactLine s={s} path="invoiceTo.address" Icon={MapPinIcon} tone={onDark} accent={chip} onSolid />
            </div>
          </div>

          {s.has("paymentMethod.accountNo", "paymentMethod.accountName", "paymentMethod.branchName") && (
            <div data-arrive className="space-y-2">
              <p className="text-xs text-background/60">Payment method</p>
              <div className="space-y-1 text-sm">
                <Field {...s.f("paymentMethod.accountNo")} placeholder="Account no." inputClassName={INPUT_ON_SOLID} className="font-medium tabular-nums" />
                <Field {...s.f("paymentMethod.accountName")} placeholder="Account name" inputClassName={INPUT_ON_SOLID} className={onDark} />
                <Field {...s.f("paymentMethod.branchName")} placeholder="Branch" inputClassName={INPUT_ON_SOLID} className={onDark} />
              </div>
            </div>
          )}

          <div data-arrive className="mt-auto space-y-2">
            <ContactLine s={s} path="companyContact.phone" Icon={PhoneIcon} tone={onDark} accent={chip} onSolid />
            <ContactLine s={s} path="companyContact.email" Icon={MailIcon} tone={onDark} accent={chip} onSolid />
            <ContactLine s={s} path="companyContact.website" Icon={GlobeIcon} tone={onDark} accent={chip} onSolid />
          </div>
        </aside>

        <div className="flex min-w-0 flex-col gap-6 p-3 sm:gap-7 sm:p-6">
          <div className="flex justify-end"><Toolbar s={s} /></div>

          <div data-arrive className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">Invoice</h2>
            <StatusChip status={s.data.status} />
          </div>

          <div data-arrive className={cn("grid gap-x-6 gap-y-3 rounded-[1.25rem] p-4 sm:grid-cols-2", WELL)}>
            <Meta s={s} rows={[["Invoice no.", "invoiceNumber"], ["Date", "dateIssued"], ["Due", "dateDue"]]} />
            {s.has("invoiceFrom.name", "invoiceFrom.company") && (
              <div className="space-y-0.5">
                <p className={LABEL}>From</p>
                <Field {...s.f("invoiceFrom.name")} placeholder="Name" className="text-sm font-medium text-foreground" />
                <Field {...s.f("invoiceFrom.company")} placeholder="Company" className="text-xs text-muted-foreground" />
                <Field {...s.f("invoiceFrom.email")} placeholder="Email" className="text-xs text-muted-foreground" />
              </div>
            )}
          </div>

          <Items s={s} />

          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_17rem]">
            <div className="hidden lg:block" />
            <Totals s={s} theme={theme} />
          </div>
          <Terms s={s} />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// GEOMETRIC: soft shape tiles, big title, accent bars
// ==========================================
function Tiles({ theme }: { theme: Theme }) {
  const ref = useRef<HTMLDivElement>(null);
  const fill = solid(theme.bg);
  const tiles = [
    [fill, "rounded-tl-full"],
    [theme.lightBg, "rounded-r-full"],
    [fill, "rounded-br-full rounded-tl-lg"],
    [theme.lightBg, "rounded-l-full"],
    [fill, "rounded-tr-full rounded-bl-full"],
    [theme.lightBg, "rounded-full"],
  ];

  // Shapes scale and blur in one by one, 55 ms apart.
  useEffect(() => {
    const host = ref.current;
    if (!host || prefersReducedMotion()) return;
    const animations = Array.from(host.children).map((tile, i) =>
      (tile as HTMLElement).animate(
        [
          { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
          { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
        ],
        { duration: 450, delay: i * 55, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
      ),
    );
    return () => animations.forEach((a) => a.cancel());
  }, []);

  return (
    <div ref={ref} aria-hidden className="grid h-[4.5rem] w-28 grid-cols-3 grid-rows-2 gap-1 select-none sm:h-20 sm:w-32">
      {tiles.map(([color, shape], i) => (
        <div key={i} className={cn(color, shape)} />
      ))}
    </div>
  );
}

function Arcs() {
  return (
    <svg viewBox="0 0 160 160" aria-hidden fill="none" className="pointer-events-none absolute -bottom-16 -right-16 size-72 select-none text-foreground/[0.05]">
      {[28, 50, 72, 94, 116, 138, 160].map((r) => (
        <circle key={r} cx="160" cy="160" r={r} stroke="currentColor" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

function GeometricLayout({ s, theme }: LayoutProps) {
  const fill = solid(theme.bg);
  return (
    <div className={cn(TRAY, "relative overflow-hidden p-4 sm:p-8 md:p-10")}>
      <Arcs />
      <div className="relative flex flex-col gap-6 sm:gap-8">
        <div className="flex justify-end"><Toolbar s={s} /></div>

        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-3">
            <Tiles theme={theme} />
            <div data-arrive className="max-w-64">
              <Field {...s.f("tagline")} placeholder="Tagline" className={cn("text-xs font-medium leading-relaxed", theme.text)} />
            </div>
          </div>
          <div data-arrive className="flex items-center gap-2.5">
            <Field {...s.f("companyName")} placeholder="Company" className="text-sm font-semibold tracking-tight text-foreground" />
            <span className={cn("grid size-8 place-items-center rounded-full", fill)}>
              <FileTextIcon animated={false} className="size-4" />
            </span>
          </div>
        </header>

        <div data-arrive className="space-y-2">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 className="text-5xl font-semibold tracking-tight text-foreground sm:text-7xl">Invoice</h2>
            <StatusChip status={s.data.status} />
          </div>
          <div aria-hidden className={cn("h-1 w-full rounded-full", fill)} />
        </div>

        <section className="grid gap-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-8">
          <div className="min-w-0 space-y-3">
            <p data-arrive className="text-sm font-medium text-foreground">Invoice to</p>
            <div data-arrive className={cn("inline-block max-w-full rounded-full px-5 py-2", fill)}>
              <Field {...s.f("invoiceTo.name")} placeholder="Client" inputClassName={INPUT_ON_SOLID} className="truncate text-lg font-semibold tracking-tight sm:text-xl" />
            </div>
            <div data-arrive className="max-w-lg text-sm leading-relaxed text-muted-foreground">
              <Field {...s.f("invoiceTo.description")} placeholder="Description" multiline />
            </div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  ["invoiceTo.phone", PhoneIcon],
                  ["invoiceTo.email", MailIcon],
                  ["invoiceTo.address", MapPinIcon],
                ] as const
              ).map(([path, Icon]) =>
                s.has(path) ? (
                  <div key={path} data-arrive className={cn("flex min-w-0 max-w-full items-center gap-2 rounded-full py-1 pl-1 pr-3 text-xs font-medium text-foreground", WELL)}>
                    <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", theme.lightBg)}>
                      <Icon animated={false} className="size-3" />
                    </span>
                    <Field {...s.f(path)} placeholder="Contact" />
                  </div>
                ) : null,
              )}
            </div>
          </div>
          <div data-arrive className={cn("h-fit min-w-52 rounded-[1.25rem] p-4", WELL)}>
            <Meta s={s} rows={[["No.", "invoiceNumber"], ["Date", "dateIssued"], ["Due", "dateDue"]]} />
          </div>
        </section>

        <Items
          s={s}
          headClassName={cn("rounded-full py-2.5 text-xs font-semibold", fill)}
          rowClassName="even:bg-[#F7F7F6] dark:even:bg-background/50"
        />

        <div className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_19rem]">
          <div className="space-y-5">
            <Terms s={s} />
            <div data-arrive className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
              <ContactLine s={s} path="companyContact.phone" Icon={PhoneIcon} accent={theme.lightBg} />
              <ContactLine s={s} path="companyContact.email" Icon={MailIcon} accent={theme.lightBg} />
              <ContactLine s={s} path="companyContact.address" Icon={MapPinIcon} accent={theme.lightBg} />
            </div>
          </div>
          <Totals s={s} theme={theme} />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// INVOICE
// ==========================================
const LAYOUTS: Record<InvoiceVariant, (props: LayoutProps) => ReactNode> = {
  default: DefaultLayout,
  split: SplitLayout,
  geometric: GeometricLayout,
};

export default function Invoice({
  invoiceData,
  variant = "default",
  color = "primary",
  onChange,
}: {
  invoiceData: InvoiceData;
  variant?: InvoiceVariant;
  color?: InvoiceColor;
  /** Called with the full invoice after every edit. */
  onChange?: (data: InvoiceData) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const s = useInvoice(invoiceData, root, onChange);
  const { theme, style } = getThemeStyles(color);
  const Layout = LAYOUTS[variant] ?? DefaultLayout;

  // The whole sheet arrives top to bottom, each row left to right.
  useEffect(() => {
    if (root.current) arriveIn(root.current, 0);
  }, [variant]);
  useSwapBlur(root, s.isEditing);

  return (
    <div ref={root} style={style} className="w-full max-w-full font-sans">
      <Layout s={s} theme={theme} />
    </div>
  );
}
