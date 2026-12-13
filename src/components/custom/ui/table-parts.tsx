"use client";

/**
 * Shared parts of Table and DataTable: the tray look, the sliding pill track,
 * the checkbox, the round action button, the search field, the popover menu,
 * the floating selection bar and CSV export. Both tables import from here, so
 * they look and behave the same.
 */

import {
  type ButtonHTMLAttributes,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  Fragment,
  createContext,
  forwardRef,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import {
  Popover,
  PopoverContent,
  PopoverItem,
  PopoverLabel,
  PopoverList,
  PopoverSeparator,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";
import {
  ArrowUpIcon,
  CheckIcon,
  ChevronDownIcon,
  ChevronsUpDownIcon,
  DownloadIcon,
  MinusIcon,
  SearchIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { blurIn, prefersReducedMotion, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";

export type TableAlign = "left" | "center" | "right";

/* -------------------------------------------------------------------------- */
/*  Shared look (DESIGN.md): tray, well, soft settle                          */
/* -------------------------------------------------------------------------- */

export const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
export const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
export const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
export const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
export const PILL =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

/** The header cells join into one rounded well band above the rows. */
export const TH =
  "bg-[#F7F7F6] py-2.5 text-xs font-medium text-muted-foreground first:rounded-l-[1.25rem] last:rounded-r-[1.25rem] dark:bg-background/50";

/** Classes every body cell shares: the row's highlight is rounded at both ends. */
export const TD =
  "px-4 py-3 align-middle transition-colors duration-500 first:rounded-l-[1.25rem] last:rounded-r-[1.25rem]";

export const ALIGN: Record<TableAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
};

export const JUSTIFY: Record<TableAlign, string> = {
  left: "justify-start",
  center: "justify-center",
  right: "justify-end",
};

/* -------------------------------------------------------------------------- */
/*  Pill track: tabs and page numbers share one sliding indicator             */
/* -------------------------------------------------------------------------- */

export interface PillItem {
  value: string;
  label: ReactNode;
  count?: number;
  ariaLabel?: string;
}

export function TablePillTrack({
  items,
  value,
  onChange,
  label,
  kind,
}: {
  items: PillItem[];
  value: string;
  onChange: (value: string) => void;
  label: string;
  kind: "tabs" | "pages";
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { containerProps, pillRef: hoverPillRef, hide } = useHoverPill<HTMLDivElement>();
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const signature = items.map((item) => item.value).join("|");

  useLayoutEffect(() => {
    const measure = () => {
      const el = optionRefs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((prev) =>
        prev && prev.left === next.left && prev.width === next.width ? prev : next,
      );
    };
    measure();
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [value, signature]);

  // The options under a resting pointer change when the list does.
  useEffect(() => hide(), [signature, hide]);

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    if (kind !== "tabs") return;
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : items.length - 1;
    const next = items[(index + step) % items.length];
    onChange(next.value);
    optionRefs.current[next.value]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role={kind === "tabs" ? "tablist" : "group"}
      aria-label={label}
      className={cn(
        "relative flex max-w-full shrink-0 rounded-full p-1 text-sm font-medium [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
      )}
    >
      <span
        ref={hoverPillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full transition-[left,width] duration-700 motion-reduce:transition-none",
            SOFT,
            PILL,
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {items.map((item, index) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            ref={(el) => {
              optionRefs.current[item.value] = el;
            }}
            type="button"
            data-pill
            role={kind === "tabs" ? "tab" : undefined}
            aria-selected={kind === "tabs" ? active : undefined}
            aria-current={kind === "pages" && active ? "page" : undefined}
            aria-label={item.ariaLabel}
            tabIndex={kind === "tabs" && !active ? -1 : 0}
            onClick={() => onChange(item.value)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={cn(
              "relative z-10 flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 tabular-nums transition-colors duration-500",
              SOFT,
              FOCUS,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {item.label}
            {item.count !== undefined && (
              <span
                className={cn(
                  "text-xs transition-colors duration-500",
                  SOFT,
                  active ? "text-foreground/70" : "text-muted-foreground/70",
                )}
              >
                {item.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}


export function TableCheckbox({
  state,
  onChange,
  label,
}: {
  state: boolean | "mixed";
  onChange: () => void;
  label: string;
}) {
  const on = state !== false;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={state}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "grid size-5 place-items-center rounded-md transition-[background-color,color,transform] duration-500 active:scale-[0.94]",
        SOFT,
        FOCUS,
        on
          ? "bg-primary text-primary-foreground"
          : "bg-foreground/10 hover:bg-foreground/15",
      )}
    >
      {state === true && <CheckIcon className="size-3.5" animated={false} animateOnMount />}
      {state === "mixed" && <MinusIcon className="size-3.5" animated={false} animateOnMount />}
    </button>
  );
}

export interface TableActionProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Icon shown before the label, or alone when there are no children. */
  icon?: ReactNode;
  /** Colours the action as destructive. */
  danger?: boolean;
  /** The one main action: filled with the primary colour. */
  primary?: boolean;
}

/** Set by the selection bar: its buttons sit on the primary colour, so they use light fills. */
const OnPrimary = createContext(false);

function tableActionClass({
  primary,
  danger,
  onPrimary,
  labelled,
}: {
  primary?: boolean;
  danger?: boolean;
  onPrimary?: boolean;
  labelled?: boolean;
}) {
  return cn(
    "inline-flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-full text-sm font-medium transition-[background-color,color,transform] duration-500 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55",
    SOFT,
    FOCUS,
    labelled ? "px-3.5" : "w-8",
    onPrimary
      ? cn(
          "focus-visible:outline-primary-foreground/70",
          danger || primary
            ? cn("bg-primary-foreground hover:bg-primary-foreground/90", danger ? "text-destructive" : "text-primary")
            : "bg-primary-foreground/15 text-primary-foreground hover:bg-primary-foreground/25",
        )
      : cn(
          primary ? "bg-primary text-primary-foreground hover:bg-primary/90" : cn(WELL, WELL_HOVER),
          !primary && (danger ? "text-destructive" : "text-foreground"),
        ),
  );
}

/** A round well-coloured button for row and selection actions. */
export const TableAction = forwardRef<HTMLButtonElement, TableActionProps>(function TableAction(
  { icon, danger, primary, className, children, type = "button", ...rest },
  ref,
) {
  const onPrimary = useContext(OnPrimary);
  return (
    <button
      ref={ref}
      type={type}
      {...rest}
      className={cn(tableActionClass({ primary, danger, onPrimary, labelled: Boolean(children) }), className)}
    >
      {icon}
      {children}
    </button>
  );
});

/* -------------------------------------------------------------------------- */
/*  Search field                                                              */
/* -------------------------------------------------------------------------- */

export function TableSearch({
  value,
  onChange,
  placeholder = "Search",
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label
      className={cn(
        "flex h-10 w-full min-w-0 items-center gap-2 rounded-full px-4 text-sm transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30 sm:w-64",
        SOFT,
        WELL,
        className,
      )}
    >
      <SearchIcon className="size-4 shrink-0 text-muted-foreground" />
      <input
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground [&::-webkit-search-cancel-button]:hidden"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className={cn("grid size-5 shrink-0 place-items-center rounded-full text-muted-foreground hover:text-foreground", FOCUS)}
        >
          <XIcon className="size-3.5" />
        </button>
      )}
    </label>
  );
}

/* -------------------------------------------------------------------------- */
/*  Menu: one popover for row actions, column pickers and export              */
/* -------------------------------------------------------------------------- */

export interface TableMenuItem {
  label: ReactNode;
  icon?: ReactNode;
  onSelect?: () => void;
  danger?: boolean;
  disabled?: boolean;
  /** A tick item (a column toggle or a filter option). The menu stays open when it is chosen. */
  checked?: boolean;
  /** Draws a gap above the item, to start a new group. */
  separated?: boolean;
  /** Muted text on the right, such as a count. */
  hint?: ReactNode;
}

export interface TableMenuProps {
  items: TableMenuItem[];
  /** Small heading at the top of the panel. */
  title?: ReactNode;
  /** Icon in the button. With no children the button is a circle. */
  icon?: ReactNode;
  /** Button label. */
  children?: ReactNode;
  "aria-label"?: string;
  /** Which edge of the button the panel lines up with. */
  align?: "start" | "end";
  /** Extra classes for the button. */
  className?: string;
  /** Colours the button as the one main action. */
  primary?: boolean;
}

export function TableMenu({
  items,
  title,
  icon,
  children,
  align = "end",
  className,
  primary,
  "aria-label": ariaLabel,
}: TableMenuProps) {
  const onPrimary = useContext(OnPrimary);
  const hasTick = items.some((item) => item.checked !== undefined);

  return (
    <Popover>
      <PopoverTrigger
        aria-label={ariaLabel}
        className={cn(tableActionClass({ primary, onPrimary, labelled: Boolean(children) }), className)}
      >
        {icon}
        {children}
        {/* A labelled button that opens a menu says so: filters, Columns and Export all end in a chevron. */}
        {children && <ChevronDownIcon className="size-3.5 opacity-60" />}
      </PopoverTrigger>
      {/* Portalled: a row action sits inside the table's scrolling wrapper, which would clip the panel. */}
      <PopoverContent
        portal
        side="bottom"
        align={align === "end" ? "end" : "start"}
        aria-label={ariaLabel}
        className="w-max min-w-44 max-w-[16rem] rounded-[1.25rem] p-1.5 text-[13px] sm:p-1.5 sm:text-[13px]"
      >
        {title && <PopoverLabel>{title}</PopoverLabel>}
        <PopoverList>
          {items.map((item, index) => {
            const tick = item.checked !== undefined;
            return (
              <Fragment key={index}>
                {item.separated && <PopoverSeparator />}
                <PopoverItem
                  role={tick ? "menuitemcheckbox" : "menuitem"}
                  aria-checked={tick ? item.checked : undefined}
                  disabled={item.disabled}
                  destructive={item.danger}
                  closeOnSelect={!tick}
                  compact
                  onClick={() => item.onSelect?.()}
                  leading={
                    hasTick || item.icon ? (
                      tick ? (
                        // The same box as the row checkboxes: an empty outline until chosen, then the primary fill.
                        <span
                          aria-hidden
                          className={cn(
                            "grid size-4 place-items-center rounded-[0.4rem] transition-[background-color,box-shadow] duration-300",
                            SOFT,
                            item.checked
                              ? "bg-primary text-primary-foreground"
                              : "bg-transparent shadow-[inset_0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_18%,transparent)]",
                          )}
                        >
                          {item.checked && <CheckIcon className="size-3" animated={false} animateOnMount />}
                        </span>
                      ) : (
                        <span className="grid size-4 place-items-center [&>svg]:size-4">{item.icon}</span>
                      )
                    ) : undefined
                  }
                  label={item.label}
                  trailing={item.hint !== undefined ? <span className="tabular-nums text-[11px]">{item.hint}</span> : undefined}
                />
              </Fragment>
            );
          })}
        </PopoverList>
      </PopoverContent>
    </Popover>
  );
}

/* -------------------------------------------------------------------------- */
/*  Selection bar: a popup that floats at the bottom while rows are selected  */
/* -------------------------------------------------------------------------- */

/** The floating popup shell: mounts when `show`, blurs in, and blurs out before it unmounts. */
function FloatingBar({
  show,
  label,
  children,
}: {
  show: boolean;
  label: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(show);
  const arrived = useRef(false);
  if (show && !mounted) setMounted(true);

  // Leave: blur out, then unmount. Showing again while it leaves cancels the exit.
  useEffect(() => {
    const el = ref.current;
    if (show || !el) return;
    const leave = el.animate(
      [
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        { opacity: 0, transform: "translateY(8px)", filter: "blur(6px)" },
      ],
      { duration: prefersReducedMotion() ? 1 : 180, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "forwards" },
    );
    leave.onfinish = () => {
      arrived.current = false;
      setMounted(false);
    };
    return () => leave.cancel();
  }, [show]);

  // Arrive: the popup blurs in, then its parts one by one.
  useEffect(() => {
    const el = ref.current;
    if (!mounted || !el || arrived.current) return;
    arrived.current = true;
    blurIn([el], 0, 0, 1.7);
    blurIn(Array.from(el.querySelectorAll<HTMLElement>("[data-arrive]")), 30, 90, 1.7);
  }, [mounted]);

  if (!mounted) return null;
  return (
    <div className="pointer-events-none sticky bottom-0 z-30 h-0">
      <div className="absolute inset-x-0 bottom-4 flex justify-center px-4">
        <div
          ref={ref}
          role="region"
          aria-label={label}
          className="pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-[1.5rem] bg-primary py-2 pl-5 pr-2 text-primary-foreground shadow-[0_1px_2px_rgb(0_0_0/0.08),0_24px_48px_-16px_color-mix(in_oklab,var(--primary)_45%,transparent)] sm:rounded-full"
        >
          <OnPrimary.Provider value>{children}</OnPrimary.Provider>
        </div>
      </div>
    </div>
  );
}

export function TableSelectionBar({
  count,
  onClear,
  children,
}: {
  count: number;
  onClear: () => void;
  children?: ReactNode;
}) {
  // Keep the last count on screen while the bar leaves.
  const [shown, setShown] = useState(count);
  if (count > 0 && shown !== count) setShown(count);
  return (
    <FloatingBar show={count > 0} label="Selected rows">
      <p data-arrive className="text-sm font-medium tabular-nums" aria-live="polite">
        {shown} selected
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {children}
        <span data-arrive className="inline-flex">
          <TableAction aria-label="Clear selection" icon={<XIcon className="size-4" />} onClick={onClear} />
        </span>
      </div>
    </FloatingBar>
  );
}

/**
 * The popup that follows a destructive action: what happened, and an Undo.
 * It dismisses itself after `duration` ms. Pass the message as a string so it
 * stays on screen while the popup leaves.
 */
export function TableNotice({
  message,
  onUndo,
  onDismiss,
  duration = 8000,
}: {
  /** The text to show, or null for no notice. */
  message: string | null;
  onUndo: () => void;
  onDismiss: () => void;
  duration?: number;
}) {
  const [shown, setShown] = useState(message);
  if (message && shown !== message) setShown(message);

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onDismiss, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onDismiss]);

  return (
    <FloatingBar show={Boolean(message)} label="Undo">
      <p data-arrive className="text-sm font-medium" aria-live="polite">
        {shown}
      </p>
      <div className="flex items-center gap-2">
        <span data-arrive className="inline-flex">
          <TableAction primary onClick={onUndo}>
            Undo
          </TableAction>
        </span>
        <span data-arrive className="inline-flex">
          <TableAction aria-label="Dismiss" icon={<XIcon className="size-4" />} onClick={onDismiss} />
        </span>
      </div>
    </FloatingBar>
  );
}

/* -------------------------------------------------------------------------- */
/*  Row exit and entry: delete and undo glide instead of jumping              */
/* -------------------------------------------------------------------------- */

export interface ExitingRow<T> {
  item: T;
  id: string;
  /** True while a removed row is still on screen, fading out. */
  leaving: boolean;
}

const GLIDE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Where every row, every `[data-flip]` part and the card stood. Offsets, not viewport rects, so scrolling never counts as movement. */
function snapshotLayout(body: HTMLElement | null) {
  const tops = new Map<string, number>();
  const card = body?.closest<HTMLElement>("[data-table-card]") ?? null;
  card?.querySelectorAll<HTMLElement>("[data-flip], tr[data-row]:not([data-ghost])").forEach((el) => {
    const id = el.dataset.id ?? `flip:${el.dataset.flip}`;
    tops.set(id, el.getBoundingClientRect().top - card.getBoundingClientRect().top);
  });
  return { tops, height: card?.offsetHeight ?? 0 };
}

/**
 * Smooth deletes and undos. A removed row is kept on screen as a ghost and
 * fades out; then the rows below, the pager and the card itself glide into
 * their new places together (a FLIP: measure before, change, play from the old
 * position). A row that comes back (undo) blurs in while the rest make room.
 *
 * Render `rows` instead of your own list. Give each `<tr>` `data-row`,
 * `data-id={id}` and, while `leaving`, `data-ghost`; mark the card
 * `data-table-card` and anything under the rows (the pager) `data-flip`.
 *
 * `scope` names everything that legitimately swaps the visible set (page, sort,
 * search, filter, tab). Only a change with the same scope is a delete or an
 * undo; the entrance animation must not replay for it, so `settledKey` holds
 * still. Use `settledKey` in place of the row ids in your "rows changed, blur
 * them in" key.
 */
export function useRowExit<T>(
  items: T[],
  getId: (item: T) => string,
  scope: string,
  bodyRef: RefObject<HTMLElement | null>,
) {
  const ids = items.map(getId);
  const key = ids.join("\u0001");
  const [seen, setSeen] = useState({ items, ids, key, scope });
  const [ghosts, setGhosts] = useState<{ item: T; id: string; index: number }[]>([]);
  const [settledKey, setSettledKey] = useState(key);
  // Rows that step in because others left (the next page's first rows). They wait until the ghosts are gone, so the card never grows and then shrinks.
  const [held, setHeld] = useState<string[]>([]);
  const snapshot = useRef<ReturnType<typeof snapshotLayout> | null>(null);
  const lastScope = useRef(scope);

  if (seen.key !== key || seen.scope !== scope) {
    const kept = ids.filter((id) => seen.ids.includes(id));
    const keptBefore = seen.ids.filter((id) => ids.includes(id));
    const removed = seen.ids
      .map((id, index) => ({ id, index, item: seen.items[index] }))
      .filter((entry) => !ids.includes(entry.id));
    const sameScope = seen.scope === scope && kept.every((id, i) => id === keptBefore[i]);
    setSeen({ items, ids, key, scope });
    if (sameScope) {
      // Only this change keeps the entrance quiet. Removed rows stay as ghosts.
      if (removed.length > 0) {
        setGhosts((prev) => [...prev.filter((entry) => !ids.includes(entry.id)), ...removed]);
        setHeld(ids.filter((id) => !seen.ids.includes(id)));
      }
    } else {
      setGhosts([]);
      setHeld([]);
      setSettledKey(key);
    }
  }

  const ghostKey = ghosts.map((entry) => entry.id).join("\u0001");

  // Leave: the removed rows blur out sideways, then they are dropped.
  useLayoutEffect(() => {
    if (ghosts.length === 0) return;
    const body = bodyRef.current;
    const rows = ghosts.flatMap((entry) => {
      const row = body?.querySelector<HTMLElement>(`tr[data-id="${entry.id.replace(/"/g, '\\"')}"]`);
      return row ? [row] : [];
    });
    if (rows.length === 0 || prefersReducedMotion() || typeof rows[0].animate !== "function") {
      setGhosts([]);
      setHeld([]);
      return;
    }
    let live = true;
    const leaves = rows.flatMap((row) =>
      Array.from(row.children).map((cell, i) =>
        (cell as HTMLElement).animate(
          [
            { opacity: 1, transform: "translateX(0)", filter: "blur(0px)" },
            { opacity: 0, transform: "translateX(-12px)", filter: "blur(6px)" },
          ],
          { duration: 240, delay: i * 20, easing: GLIDE, fill: "forwards" },
        ),
      ),
    );
    Promise.all(leaves.map((leave) => leave.finished))
      .then(() => {
        if (!live) return;
        snapshot.current = snapshotLayout(body);
        setGhosts([]);
        setHeld([]);
      })
      .catch(() => {});
    return () => {
      live = false;
      leaves.forEach((leave) => leave.cancel());
    };
    // `ghosts` only changes with `ghostKey`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ghostKey]);

  // After every commit: if rows came or went in the same scope, glide from the
  // old layout to the new one. Then remember the layout for next time.
  useLayoutEffect(() => {
    const body = bodyRef.current;
    const prev = snapshot.current;
    const inScope = lastScope.current === scope;
    lastScope.current = scope;
    if (!body) return;
    const now = snapshotLayout(body);
    snapshot.current = now;
    if (!prev || !inScope || ghosts.length > 0 || prefersReducedMotion()) return;
    const card = body.closest<HTMLElement>("[data-table-card]");
    if (!card) return;
    const base = card.getBoundingClientRect().top;
    card.querySelectorAll<HTMLElement>("[data-flip], tr[data-row]:not([data-ghost])").forEach((el) => {
      const id = el.dataset.id ?? `flip:${el.dataset.flip}`;
      const was = prev.tops.get(id);
      const parts = el.tagName === "TR" ? (Array.from(el.children) as HTMLElement[]) : [el];
      if (was === undefined) {
        // Not there before: an undone row. It blurs in where it belongs.
        if (el.tagName === "TR") blurIn(parts, 25, 0, 1.4);
        return;
      }
      const shift = was - (el.getBoundingClientRect().top - base);
      if (Math.abs(shift) < 1 || typeof el.animate !== "function") return;
      parts.forEach((part) =>
        part.animate([{ transform: `translateY(${shift}px)` }, { transform: "translateY(0)" }], {
          duration: 480,
          easing: GLIDE,
        }),
      );
    });
    if (Math.abs(prev.height - now.height) > 1 && typeof card.animate === "function") {
      // Clipped while it grows, so rows that are already in place never spill out of the card.
      card.animate(
        [
          { height: `${prev.height}px`, overflow: "hidden" },
          { height: `${now.height}px`, overflow: "hidden" },
        ],
        { duration: 480, easing: GLIDE },
      );
    }
  });

  const rows: ExitingRow<T>[] = items
    .map((item, i) => ({ item, id: ids[i], leaving: false }))
    .filter((row) => ghosts.length === 0 || !held.includes(row.id));
  [...ghosts]
    .sort((a, b) => a.index - b.index)
    .forEach((entry) => {
      rows.splice(Math.min(entry.index, rows.length), 0, { item: entry.item, id: entry.id, leaving: true });
    });

  return { rows, settledKey };
}

/* -------------------------------------------------------------------------- */
/*  Export: CSV for all rows, the filtered rows or the selected rows          */
/* -------------------------------------------------------------------------- */

export type TableExportScope = "all" | "filtered" | "selected";

export type CsvValue = string | number | boolean | null | undefined;

/** Downloads a CSV file. Text that starts with = + - @ is quoted so a spreadsheet never runs it as a formula. */
export function downloadCsv(fileName: string, header: string[], rows: CsvValue[][]) {
  const cell = (value: CsvValue) => {
    let text = value == null ? "" : String(value);
    if (typeof value === "string" && /^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return /[",\r\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
  };
  const csv = `﻿${[header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n")}`;
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName.toLowerCase().endsWith(".csv") ? fileName : `${fileName}.csv`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

/** The entries of an Export menu: every row, the rows left after filters (only when filters changed something), and the selection. */
export function tableExportItems({
  total,
  filtered,
  selected,
  onExport,
}: {
  total: number;
  filtered: number;
  selected: number;
  onExport: (scope: TableExportScope) => void;
}): TableMenuItem[] {
  const items: TableMenuItem[] = [
    { label: "All rows", hint: total, icon: <DownloadIcon className="size-4" />, onSelect: () => onExport("all") },
  ];
  if (filtered !== total) {
    items.push({ label: "Filtered rows", hint: filtered, icon: <DownloadIcon className="size-4" />, onSelect: () => onExport("filtered") });
  }
  items.push({
    label: "Selected rows",
    hint: selected,
    icon: <DownloadIcon className="size-4" />,
    disabled: selected === 0,
    onSelect: () => onExport("selected"),
  });
  return items;
}

/* -------------------------------------------------------------------------- */
/*  Sortable header button                                                    */
/* -------------------------------------------------------------------------- */

export function TableSortButton({
  align = "left",
  dir,
  onClick,
  children,
}: {
  align?: TableAlign;
  dir: "asc" | "desc" | false | null;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group -mx-2.5 flex w-[calc(100%+1.25rem)] items-center gap-1.5 rounded-full px-2.5 py-0.5 transition-colors duration-500 hover:text-foreground",
        JUSTIFY[align],
        SOFT,
        FOCUS,
        dir && "text-foreground",
      )}
    >
      {children}
      {dir ? (
        <ArrowUpIcon
          animated={false}
          className={cn("size-3.5 transition-transform duration-500", SOFT, dir === "desc" && "rotate-180")}
        />
      ) : (
        <ChevronsUpDownIcon className="size-3.5 opacity-40 transition-opacity duration-500 group-hover:opacity-100" />
      )}
    </button>
  );
}

/* -------------------------------------------------------------------------- */
/*  Cell helpers                                                              */
/* -------------------------------------------------------------------------- */

/** A stable hue per name, so a face keeps its colour everywhere. */
const hueOf = (name: string) => {
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) % 360;
  return hash;
};

export interface TablePersonProps {
  name: string;
  /** Second line, usually an email. */
  detail?: string;
  /** A photo. Without one the initials show on a colour that stays the same for the name. */
  image?: string;
}

/** The avatar, name and detail cell. */
export function TablePerson({ name, detail, image }: TablePersonProps) {
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  return (
    <div className="flex min-w-0 items-center gap-3">
      {image ? (
        <img src={image} alt="" className="size-9 shrink-0 rounded-full object-cover" />
      ) : (
        <span
          aria-hidden
          className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
          style={{ background: `oklch(0.62 0.15 ${hueOf(name)})` }}
        >
          {initials}
        </span>
      )}
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{name}</p>
        {detail && <p className="truncate text-xs text-muted-foreground">{detail}</p>}
      </div>
    </div>
  );
}

export type TableBadgeTone = "neutral" | "success" | "warning" | "danger" | "info";

const BADGE: Record<TableBadgeTone, { chip: string; dot: string }> = {
  neutral: { chip: "bg-foreground/[0.06] text-foreground", dot: "bg-muted-foreground/60" },
  success: { chip: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400", dot: "bg-emerald-500" },
  warning: { chip: "bg-amber-500/12 text-amber-700 dark:text-amber-400", dot: "bg-amber-500" },
  danger: { chip: "bg-rose-500/10 text-rose-700 dark:text-rose-400", dot: "bg-rose-500" },
  info: { chip: "bg-sky-500/10 text-sky-700 dark:text-sky-400", dot: "bg-sky-500" },
};

/** A status chip: a tinted pill with a small tone dot. */
export function TableBadge({
  tone = "neutral",
  children,
}: {
  tone?: TableBadgeTone;
  children: ReactNode;
}) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium", BADGE[tone].chip)}>
      <span aria-hidden className={cn("size-1.5 rounded-full", BADGE[tone].dot)} />
      {children}
    </span>
  );
}

