"use client";

import {
  CheckIcon,
  ChevronDownIcon,
  CircleAlertIcon,
  SearchIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { arriveIn, prefersReducedMotion, useHoverPill, useSwapBlur } from "@/lib/animate";
import { cn } from "@/lib/utils";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// ==========================================
// TYPES
// ==========================================
export type SelectVariant = "default" | "well";
export type SelectSize = "sm" | "md" | "lg";

export interface SelectOption {
  label: string;
  value: string;
  /** A muted second line under the label. */
  description?: string;
  /** A logo, avatar or icon, drawn on a small tile. Size comes from the select. */
  leading?: React.ReactNode;
  /** Options that share a group are listed together under its heading. */
  group?: string;
  disabled?: boolean;
}

/** Everything the two selection modes share. */
interface SelectBlockBaseProps {
  options: SelectOption[];
  placeholder?: string;
  /** `default` is a lifted card, `well` is a gray well for fields inside a card or form. */
  variant?: SelectVariant;
  size?: SelectSize;
  label?: string;
  helperText?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  /** Adds a filter box above the options. */
  searchable?: boolean;
  /** Form field name. Renders hidden inputs so a native form posts the value. */
  name?: string;
  id?: string;
}

/** The default: one option at a time, so the value is a plain string. */
export interface SelectBlockSingleProps extends SelectBlockBaseProps {
  multiple?: false;
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
}

/** `multiple`: value and callback both deal in arrays. */
export interface SelectBlockMultipleProps extends SelectBlockBaseProps {
  multiple: true;
  value?: string[];
  defaultValue?: string[];
  onChange?: (value: string[]) => void;
}

export type SelectBlockProps = SelectBlockSingleProps | SelectBlockMultipleProps;

type SelectBlockImplProps = SelectBlockBaseProps & {
  multiple?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onChange?: (value: string | string[]) => void;
};

// ==========================================
// STYLE TABLES (colours live here, markup below stays the same for every skin)
// ==========================================
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const SURFACE_HOVER = "hover:shadow-[0_1px_2px_rgba(0,0,0,0.06),0_16px_36px_-14px_rgba(0,0,0,0.24)]";
const RAISED = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

interface Skin {
  field: string;
  panel: string;
  pill: string;
  tile: string;
  chip: string;
  search: string;
  ink: string;
  mute: string;
  ring: string;
}

const skins: Record<SelectVariant, Skin> = {
  default: {
    field: `bg-card ${SURFACE} ${SURFACE_HOVER}`,
    panel: `bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 ${RAISED}`,
    pill: "bg-foreground/[0.06]",
    tile: "bg-[#F7F7F6] dark:bg-background/60",
    chip: `${WELL}`,
    search: `${WELL}`,
    ink: "text-foreground",
    mute: "text-muted-foreground",
    ring: "focus-within:ring-ring/25",
  },
  well: {
    field: `${WELL} hover:bg-[#EFEFED] dark:hover:bg-background/70`,
    panel: `bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 ${RAISED}`,
    pill: "bg-foreground/[0.06]",
    tile: "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]",
    chip: "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]",
    search: `${WELL}`,
    ink: "text-foreground",
    mute: "text-muted-foreground",
    ring: "focus-within:ring-ring/25",
  },
};

interface Scale {
  field: string;
  text: string;
  tile: string;
  chipTile: string;
  option: string;
}

const scales: Record<SelectSize, Scale> = {
  sm: {
    field: "min-h-9 gap-1.5 py-1 pl-3 pr-2 text-xs",
    text: "text-xs",
    tile: "size-5 rounded-md p-[3px]",
    chipTile: "size-3.5 rounded p-px",
    option: "gap-2.5 px-2.5 py-1.5 text-xs",
  },
  md: {
    field: "min-h-11 gap-2 py-1.5 pl-4 pr-2.5 text-[13px] sm:text-sm",
    text: "text-[13px] sm:text-sm",
    tile: "size-6 rounded-lg p-[3px]",
    chipTile: "size-4 rounded-md p-px",
    option: "gap-3 px-3 py-2 text-[13px] sm:text-sm",
  },
  lg: {
    field: "min-h-12 gap-2.5 py-2 pl-5 pr-3 text-sm sm:text-base",
    text: "text-sm sm:text-base",
    tile: "size-7 rounded-lg p-1",
    chipTile: "size-5 rounded-md p-0.5",
    option: "gap-3 px-3.5 py-2.5 text-sm sm:text-base",
  },
};

// ==========================================
// HELPERS
// ==========================================
/** First ancestor that clips vertical overflow: that, not the viewport, crops the menu. */
const getClippingRect = (el: HTMLElement): DOMRect | null => {
  let node = el.parentElement;
  while (node && node !== document.body) {
    if (/(auto|scroll|hidden|clip)/.test(window.getComputedStyle(node).overflowY)) {
      return node.getBoundingClientRect();
    }
    node = node.parentElement;
  }
  return null;
};

const MENU_MAX = 288;

type Row = { kind: "group"; label: string } | { kind: "option"; option: SelectOption };

/** Options in order, with a heading wherever a group starts (a group is gathered at its first option). */
const toRows = (options: SelectOption[]): Row[] => {
  const hasGroups = options.some((o) => o.group);
  if (!hasGroups) return options.map((option) => ({ kind: "option", option }));
  const groups = new Map<string, SelectOption[]>();
  for (const option of options) {
    const key = option.group ?? "";
    groups.set(key, [...(groups.get(key) ?? []), option]);
  }
  const rows: Row[] = [];
  groups.forEach((items, key) => {
    if (key) rows.push({ kind: "group", label: key });
    items.forEach((option) => rows.push({ kind: "option", option }));
  });
  return rows;
};

/** A logo tile. The logo fills it, whatever its own size. */
function Tile({ className, children }: { className: string; children: React.ReactNode }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center overflow-hidden [&>img]:size-full [&>img]:object-contain [&>svg]:size-full",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A selected value in a multi-select: blurs and scales in once, like the avatar chips elsewhere. */
function Chip({
  option,
  scale,
  skin,
  disabled,
  onRemove,
  ghost = false,
}: {
  option: SelectOption;
  scale: Scale;
  skin: Skin;
  disabled: boolean;
  onRemove?: () => void;
  /** An unclickable copy used only to measure how wide the chip is. */
  ghost?: boolean;
}) {
  const enter = useCallback((el: HTMLElement | null) => {
    if (!el || prefersReducedMotion() || typeof el.animate !== "function") return;
    el.animate(
      [
        { opacity: 0, transform: "scale(0.5)", filter: "blur(6px)" },
        { opacity: 1, transform: "scale(1)", filter: "blur(0px)" },
      ],
      { duration: 320, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, []);
  return (
    <span
      ref={ghost ? undefined : enter}
      data-chip
      className={cn(
        "inline-flex max-w-[10rem] shrink-0 items-center gap-1.5 rounded-full py-0.5 pl-1.5 pr-0.5 text-xs font-medium sm:max-w-[12rem]",
        skin.chip,
      )}
    >
      {option.leading ? <Tile className={cn(scale.chipTile, skin.tile)}>{option.leading}</Tile> : null}
      <span className="truncate">{option.label}</span>
      <button
        type="button"
        disabled={disabled}
        tabIndex={ghost ? -1 : undefined}
        aria-label={`Remove ${option.label}`}
        onClick={(e) => {
          e.stopPropagation();
          onRemove?.();
        }}
        className={cn(
          "grid size-5 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-500",
          SOFT,
          skin.mute,
          "hover:bg-foreground/10 hover:text-current focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
        )}
      >
        <XIcon className="size-3" />
      </button>
    </span>
  );
}

/** The "+N" that stands in for chips that do not fit on the line. */
function MoreChip({
  count,
  skin,
  tipId,
  ghost = false,
  ...rest
}: { count: number; skin: Skin; tipId?: string; ghost?: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      data-more
      tabIndex={ghost ? -1 : undefined}
      aria-label={`${count} more selected`}
      aria-describedby={tipId}
      {...rest}
      className={cn(
        "inline-flex h-6 shrink-0 cursor-pointer items-center rounded-full px-2.5 text-xs font-medium tabular-nums transition-colors duration-500",
        SOFT,
        skin.chip,
        "hover:bg-foreground/10 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
      )}
    >
      +{count}
    </button>
  );
}

/** The options hidden behind "+N", listed on a small card that blurs in under the field. */
function MoreCard({
  id,
  show,
  options,
  scale,
  skin,
}: {
  id: string;
  show: boolean;
  options: SelectOption[];
  scale: Scale;
  skin: Skin;
}) {
  return (
    <div
      id={id}
      role="tooltip"
      className={cn(
        "pointer-events-none absolute right-2 top-full z-40 mt-2 w-max min-w-[11rem] max-w-[min(18rem,calc(100vw-3rem))] rounded-[1.25rem] p-1.5",
        "transition-[opacity,filter,translate] duration-300 motion-reduce:transition-none",
        SOFT,
        skin.panel,
        show ? "translate-y-0 opacity-100 blur-0" : "translate-y-2 opacity-0 blur-[6px]",
      )}
    >
      <p className={cn("px-2.5 pb-1 pt-1.5 text-[11px] font-medium sm:text-xs", skin.mute)}>
        {options.length} more selected
      </p>
      {options.map((o, i) => (
        <div
          key={o.value}
          style={{ transitionDelay: show ? `${60 + i * 30}ms` : "0ms" }}
          className={cn(
            "flex items-center gap-2.5 rounded-[1rem] px-2.5 py-1.5 transition-[opacity,filter,translate] duration-300 motion-reduce:transition-none",
            SOFT,
            show ? "translate-y-0 opacity-100 blur-0" : "translate-y-1 opacity-0 blur-[4px]",
          )}
        >
          {o.leading ? <Tile className={cn(scale.tile, skin.tile)}>{o.leading}</Tile> : null}
          <span className="min-w-0">
            <span className="block truncate text-[13px] font-medium sm:text-sm">{o.label}</span>
            {o.description ? (
              <span className={cn("block truncate text-[11px] sm:text-xs", skin.mute)}>{o.description}</span>
            ) : null}
          </span>
        </div>
      ))}
    </div>
  );
}

// ==========================================
// SELECT
// ==========================================
const SelectBlockImpl = forwardRef<HTMLDivElement, SelectBlockImplProps>(
  (
    {
      options = [],
      value,
      defaultValue,
      onChange,
      placeholder = "Select an option",
      variant = "default",
      size = "md",
      label,
      helperText,
      error,
      disabled = false,
      className,
      multiple = false,
      searchable = false,
      name,
      id,
    },
    ref,
  ) => {
    const uid = useId();
    const fieldId = id ?? `${uid}-select`;
    const listId = `${uid}-list`;
    const skin = skins[variant] ?? skins.default;
    const scale = scales[size] ?? scales.md;

    const rootRef = useRef<HTMLDivElement>(null);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const panelRef = useRef<HTMLDivElement>(null);
    const listRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);
    const triggerTextRef = useRef<HTMLSpanElement>(null);
    const restoreFocus = useRef(false);
    const typeahead = useRef({ buffer: "", timer: 0 });
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);

    const [open, setOpen] = useState(false);
    const [present, setPresent] = useState(false);
    const [dropUp, setDropUp] = useState(false);
    const [query, setQuery] = useState("");
    const [inner, setInner] = useState<string | string[]>(defaultValue ?? (multiple ? [] : ""));
    const { containerProps, pillRef, hide: hidePill } = useHoverPill<HTMLDivElement>();

    const current = value ?? inner;
    const selected = useMemo(
      () => (Array.isArray(current) ? current : current ? [current] : []),
      [current],
    );
    const selectedOptions = useMemo(
      () =>
        selected
          .map((v) => options.find((o) => o.value === v))
          .filter((o): o is SelectOption => Boolean(o)),
      [selected, options],
    );
    const single = multiple ? undefined : selectedOptions[0];

    // Multiple keeps to one line: chips that do not fit collapse into "+N", whose
    // hover card lists them. Every chip is measured on an invisible copy.
    const chipsRef = useRef<HTMLDivElement>(null);
    const ghostRef = useRef<HTMLDivElement>(null);
    const [fit, setFit] = useState(Number.POSITIVE_INFINITY);
    const [tip, setTip] = useState(false);
    const shownChips = Math.min(fit, selectedOptions.length);
    const hiddenOptions = selectedOptions.slice(shownChips);

    const measure = useCallback(() => {
      const box = chipsRef.current;
      const ghost = ghostRef.current;
      if (!box || !ghost) return;
      const widths = Array.from(ghost.querySelectorAll<HTMLElement>("[data-chip]")).map((c) => c.offsetWidth);
      const more = ghost.querySelector<HTMLElement>("[data-more]")?.offsetWidth ?? 44;
      const GAP = 6;
      const room = box.clientWidth;
      let k = widths.length;
      while (k > 0) {
        const used = widths.slice(0, k).reduce((a, w) => a + w, 0) + (k - 1) * GAP;
        if (used + (k < widths.length ? GAP + more : 0) <= room) break;
        k--;
      }
      setFit(k);
    }, []);

    const rows = useMemo(() => {
      const q = query.trim().toLowerCase();
      const visible = q
        ? options.filter((o) => `${o.label} ${o.description ?? ""}`.toLowerCase().includes(q))
        : options;
      return toRows(visible);
    }, [options, query]);
    const visibleCount = rows.filter((r) => r.kind === "option").length;

    useLayoutEffect(() => {
      if (!multiple) return;
      measure();
      const box = chipsRef.current;
      if (!box || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(measure);
      ro.observe(box);
      return () => ro.disconnect();
    }, [multiple, measure, selectedOptions, size]);

    useSwapBlur(triggerTextRef, single?.value ?? "", 0, 1.7);

    const commit = (next: string | string[]) => {
      if (value === undefined) setInner(next);
      onChange?.(next);
    };

    const close = useCallback((returnFocus: boolean) => {
      restoreFocus.current = returnFocus;
      setOpen(false);
    }, []);

    const toggle = () => {
      if (disabled) return;
      if (open) return close(true);
      const root = rootRef.current;
      if (root) {
        const field = root.getBoundingClientRect();
        const clip = getClippingRect(root);
        const rowHeight = options.some((o) => o.description) ? 52 : 40;
        const wanted = Math.min(MENU_MAX, options.length * rowHeight + 12) + (searchable ? 56 : 0) + 8;
        const below = Math.min(window.innerHeight, clip ? clip.bottom : Infinity) - field.bottom;
        const above = field.top - Math.max(0, clip ? clip.top : 0);
        setDropUp(below < wanted && above > below);
      }
      setQuery("");
      setPresent(true);
      setOpen(true);
    };

    const pick = (option: SelectOption) => {
      if (option.disabled) return;
      if (multiple) {
        commit(selected.includes(option.value) ? selected.filter((v) => v !== option.value) : [...selected, option.value]);
      } else {
        commit(option.value);
        close(true);
      }
    };

    // The panel blurs in, then its rows arrive top to bottom. Closing blurs out
    // and unmounts. Reduced motion shows the end state at once.
    useLayoutEffect(() => {
      const panel = panelRef.current;
      if (open) {
        if (!panel || prefersReducedMotion() || typeof panel.animate !== "function") return;
        const from = dropUp ? 8 : -8;
        const a = panel.animate(
          [
            { opacity: 0, transform: `translateY(${from}px)`, filter: "blur(8px)" },
            { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
          ],
          { duration: 300, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
        arriveIn(panel, 80, "", 1.7);
        return () => a.cancel();
      }
      if (!present) return;
      if (!panel || prefersReducedMotion() || typeof panel.animate !== "function") {
        setPresent(false);
        return;
      }
      const a = panel.animate(
        [
          { opacity: 1, filter: "blur(0px)" },
          { opacity: 0, transform: `translateY(${dropUp ? 4 : -4}px)`, filter: "blur(6px)" },
        ],
        { duration: 160, easing: "ease-out", fill: "forwards" },
      );
      a.onfinish = () => setPresent(false);
      return () => {
        a.onfinish = null;
        a.cancel();
      };
    }, [open, present, dropUp]);

    // Focus moves with the state: into the panel on open, back to the trigger on close.
    useEffect(() => {
      if (open) {
        const id = requestAnimationFrame(() => {
          if (searchable) return searchRef.current?.focus({ preventScroll: true });
          const target =
            listRef.current?.querySelector<HTMLElement>('[role="option"][aria-selected="true"]') ??
            listRef.current?.querySelector<HTMLElement>('[role="option"]:not([aria-disabled="true"])');
          target?.focus({ preventScroll: true });
        });
        return () => cancelAnimationFrame(id);
      }
      hidePill();
      if (restoreFocus.current) {
        restoreFocus.current = false;
        triggerRef.current?.focus({ preventScroll: true });
      }
    }, [open, searchable, hidePill]);

    // A filter reshuffles the rows under the pointer.
    useEffect(() => hidePill(), [query, hidePill]);

    // An outside press closes without taking focus back.
    useEffect(() => {
      if (!open) return;
      const onDown = (e: PointerEvent) => {
        if (rootRef.current && !rootRef.current.contains(e.target as Node)) close(false);
      };
      document.addEventListener("pointerdown", onDown);
      return () => document.removeEventListener("pointerdown", onDown);
    }, [open, close]);

    const enabledOptions = () =>
      Array.from(listRef.current?.querySelectorAll<HTMLElement>('[role="option"]:not([aria-disabled="true"])') ?? []);

    const onPanelKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === "Tab") return close(false);
      const items = enabledOptions();
      const at = items.indexOf(document.activeElement as HTMLElement);
      const go = (i: number) => {
        e.preventDefault();
        items[Math.max(0, Math.min(items.length - 1, i))]?.focus({ preventScroll: false });
      };
      if (e.key === "ArrowDown") return go(at + 1);
      if (e.key === "ArrowUp") {
        if (at <= 0 && searchable) {
          e.preventDefault();
          return searchRef.current?.focus();
        }
        return go(at - 1);
      }
      if (e.key === "Home" && at >= 0) return go(0);
      if (e.key === "End" && at >= 0) return go(items.length - 1);
      if (e.target === searchRef.current) {
        if (e.key === "Enter") {
          e.preventDefault();
          const first = rows.find((r): r is Extract<Row, { kind: "option" }> => r.kind === "option" && !r.option.disabled);
          if (first) pick(first.option);
        }
        return;
      }
      // Typing on an option: filter when searchable, else jump to a match.
      if (e.key.length === 1 && !e.metaKey && !e.ctrlKey && !e.altKey && e.key !== " ") {
        if (searchable) return searchRef.current?.focus();
        const t = typeahead.current;
        window.clearTimeout(t.timer);
        t.buffer += e.key.toLowerCase();
        t.timer = window.setTimeout(() => (t.buffer = ""), 600);
        const hit = items.find((el) => el.dataset.label?.startsWith(t.buffer));
        hit?.focus();
      }
    };

    const onTriggerKeyDown = (e: React.KeyboardEvent) => {
      if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
        e.preventDefault();
        toggle();
      }
    };

    const hasError = Boolean(error);
    const describedBy = hasError || helperText ? `${fieldId}-note` : undefined;

    return (
      <div
        ref={rootRef}
        className={cn("relative w-full", className)}
        onKeyDown={(e) => {
          if (open && e.key === "Escape") {
            e.preventDefault();
            close(true);
          }
        }}
      >
        {label ? (
          <label htmlFor={fieldId} className={cn("mb-1.5 block text-xs font-medium sm:text-[13px]", skin.ink)}>
            {label}
          </label>
        ) : null}

        <div className="relative">
          <div
            onClick={(e) => e.target === e.currentTarget && toggle()}
            className={cn(
              "relative flex w-full flex-nowrap items-center rounded-full ring-2 ring-transparent transition-[background-color,box-shadow] duration-500",
              SOFT,
              "motion-reduce:transition-none",
              scale.field,
              skin.field,
              skin.ink,
              skin.ring,
              hasError && "ring-destructive/30 focus-within:ring-destructive/30",
              disabled && "pointer-events-none opacity-55",
            )}
          >
            {multiple && selectedOptions.length > 0 ? (
              <>
                <div
                  ref={chipsRef}
                  onClick={(e) => e.target === e.currentTarget && toggle()}
                  className="flex min-w-0 flex-1 items-center gap-1.5 self-stretch"
                >
                  {selectedOptions.slice(0, shownChips).map((o) => (
                    <Chip
                      key={o.value}
                      option={o}
                      scale={scale}
                      skin={skin}
                      disabled={disabled}
                      onRemove={() => {
                        commit(selected.filter((v) => v !== o.value));
                        triggerRef.current?.focus({ preventScroll: true });
                      }}
                    />
                  ))}
                  {hiddenOptions.length > 0 ? (
                    <MoreChip
                      count={hiddenOptions.length}
                      skin={skin}
                      tipId={`${uid}-more`}
                      onPointerEnter={(e) => e.pointerType !== "touch" && setTip(true)}
                      onPointerLeave={() => setTip(false)}
                      onFocus={() => setTip(true)}
                      onBlur={() => setTip(false)}
                      onClick={(e) => {
                        e.stopPropagation();
                        setTip((t) => !t);
                      }}
                    />
                  ) : null}
                </div>
                <div
                  ref={ghostRef}
                  aria-hidden
                  className="pointer-events-none invisible absolute left-0 top-0 -z-10 flex w-max gap-1.5"
                >
                  {selectedOptions.map((o) => (
                    <Chip key={o.value} ghost option={o} scale={scale} skin={skin} disabled />
                  ))}
                  <MoreChip ghost count={Math.max(selectedOptions.length, 10)} skin={skin} />
                </div>
              </>
            ) : null}

            <button
              ref={triggerRef}
              id={fieldId}
              type="button"
              role="combobox"
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls={present ? listId : undefined}
              aria-invalid={hasError || undefined}
              aria-describedby={describedBy}
              disabled={disabled}
              onClick={toggle}
              onKeyDown={onTriggerKeyDown}
              className={cn(
                "group flex cursor-pointer items-center gap-2.5 self-stretch rounded-full text-left outline-none",
                "focus-visible:outline-none",
                multiple && selectedOptions.length > 0 ? "flex-none" : "min-w-[4.5rem] flex-1",
              )}
            >
              {single?.leading ? <Tile className={cn(scale.tile, skin.tile)}>{single.leading}</Tile> : null}
              <span ref={triggerTextRef} className={cn("min-w-0", !(multiple && selectedOptions.length > 0) && "flex-1")}>
                {multiple ? (
                  selectedOptions.length === 0 ? (
                    <span className={cn("block truncate font-medium", skin.mute)}>{placeholder}</span>
                  ) : (
                    <span className="sr-only">{selectedOptions.length} selected</span>
                  )
                ) : single ? (
                  <span data-swap className="block truncate font-medium">
                    {single.label}
                  </span>
                ) : (
                  <span className={cn("block truncate font-medium", skin.mute)}>{placeholder}</span>
                )}
              </span>
              <span
                aria-hidden
                className={cn(
                  "grid size-6 shrink-0 place-items-center rounded-full transition-transform duration-500",
                  SOFT,
                  skin.mute,
                  open && "rotate-180",
                )}
              >
                <ChevronDownIcon className="size-4" />
              </span>
            </button>
          </div>

          {multiple && hiddenOptions.length > 0 ? (
            <MoreCard
              id={`${uid}-more`}
              show={tip && !open}
              options={hiddenOptions}
              scale={scale}
              skin={skin}
            />
          ) : null}

          {present ? (
            <div
              ref={panelRef}
              onKeyDown={onPanelKeyDown}
              className={cn(
                "absolute inset-x-0 z-50 overflow-hidden rounded-[1.5rem]",
                dropUp ? "bottom-full mb-2" : "top-full mt-2",
                open ? "" : "pointer-events-none",
                skin.panel,
              )}
            >
              {searchable ? (
                <div data-arrive className="px-2 pb-1 pt-2">
                  <div className={cn("flex h-10 items-center gap-2 rounded-full px-3.5 ring-2 ring-transparent focus-within:ring-ring/25", skin.search)}>
                    <SearchIcon className={cn("size-4 shrink-0", skin.mute)} />
                    <input
                      ref={searchRef}
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search"
                      aria-label="Search options"
                      aria-controls={listId}
                      autoComplete="off"
                      spellCheck={false}
                      className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-current placeholder:opacity-50 sm:text-sm"
                    />
                  </div>
                </div>
              ) : null}

              <div
                ref={listRef}
                id={listId}
                role="listbox"
                aria-multiselectable={multiple || undefined}
                aria-labelledby={label ? undefined : fieldId}
                aria-label={label}
                {...containerProps}
                className="relative max-h-[min(18rem,45vh)] p-1.5 [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                <span
                  ref={pillRef}
                  aria-hidden
                  className={cn("pointer-events-none absolute left-0 top-0 rounded-[1rem] opacity-0", skin.pill)}
                />
                {visibleCount === 0 ? (
                  <p data-arrive className={cn("px-3 py-6 text-center text-xs", skin.mute)}>
                    Nothing matches “{query}”
                  </p>
                ) : null}
                {rows.map((row, i) => {
                  if (row.kind === "group") {
                    return (
                      <div
                        key={`g-${row.label}`}
                        data-arrive
                        role="presentation"
                        className={cn("px-3 pb-1 text-[11px] font-medium sm:text-xs", i === 0 ? "pt-1.5" : "pt-3", skin.mute)}
                      >
                        {row.label}
                      </div>
                    );
                  }
                  const o = row.option;
                  const isOn = selected.includes(o.value);
                  return (
                    <div
                      key={o.value}
                      data-pill
                      data-row
                      data-label={o.label.toLowerCase()}
                      role="option"
                      aria-selected={isOn}
                      aria-disabled={o.disabled || undefined}
                      tabIndex={-1}
                      onClick={() => pick(o)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          pick(o);
                        }
                      }}
                      className={cn(
                        "relative z-10 flex cursor-pointer items-center rounded-[1rem] outline-none transition-colors duration-300",
                        scale.option,
                        isOn ? skin.ink : cn(skin.mute, "hover:text-current focus-visible:text-current"),
                        o.disabled && "cursor-not-allowed opacity-50",
                      )}
                    >
                      {o.leading ? (
                        <span data-arrive className="flex">
                          <Tile className={cn(scale.tile, skin.tile)}>{o.leading}</Tile>
                        </span>
                      ) : null}
                      <span data-arrive className="min-w-0 flex-1">
                        <span className="block truncate font-medium">{o.label}</span>
                        {o.description ? (
                          <span className={cn("block truncate text-[11px] font-normal sm:text-xs", skin.mute)}>
                            {o.description}
                          </span>
                        ) : null}
                      </span>
                      <span data-arrive aria-hidden className="grid size-5 shrink-0 place-items-center">
                        {isOn ? <CheckIcon animateOnMount className="size-4" /> : null}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : null}
        </div>

        {hasError ? (
          <p id={`${fieldId}-note`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-destructive">
            <CircleAlertIcon animateOnMount className="size-3.5 shrink-0" />
            {error}
          </p>
        ) : helperText ? (
          <p id={`${fieldId}-note`} className={cn("mt-1.5 text-xs", skin.mute)}>
            {helperText}
          </p>
        ) : null}

        {name
          ? selected.map((v) => <input key={v} type="hidden" name={name} value={v} />)
          : null}
      </div>
    );
  },
);
SelectBlockImpl.displayName = "SelectBlock";

/** Exposes the discriminated pair: a single select hands `onChange` a `string`, a multiple one a `string[]`. */
export const SelectBlock = SelectBlockImpl as React.ForwardRefExoticComponent<
  SelectBlockProps & React.RefAttributes<HTMLDivElement>
>;
