"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  type ComponentType,
  type CSSProperties,
  type Dispatch,
  type HTMLAttributes,
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  type RefObject,
  type SetStateAction,
} from "react";
import { prefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  ArrowDownIcon,
  ArrowLeftIcon,
  ArrowUpIcon,
  CornerDownLeftIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";

/**
 * `linear` is a grouped list of commands, `nested` drills into sub-menus for the
 * record in context, `ai` answers questions with sources.
 */
export type CommandPaletteVariant = "linear" | "nested" | "ai";

export type IconLike = ComponentType<{ className?: string }>;

export interface CommandPaletteItemType {
  id: string;
  label: string;
  icon?: IconLike;
  tag?: string;
  shortcuts?: string[];
  keywords?: string[];
  onSelect?: () => void;
  disabled?: boolean;
}

export type ShellProps = Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "onKeyDown">;

/** The well: chips, the search field, the active row, panels inside the tray. */
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** The Tray surface: one large rounded container with rows inside. */
export const TRAY =
  "rounded-[1.75rem] bg-card text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** A card-coloured chip resting on a well. */
export const LIFTED =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export const SCROLL =
  "overflow-y-auto overscroll-contain [scrollbar-width:thin] [scrollbar-color:color-mix(in_oklab,var(--foreground)_16%,transparent)_transparent]";

export const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

export const PILL_SLIDE = `transform 280ms ${SOFT}, width 280ms ${SOFT}, height 280ms ${SOFT}, opacity 150ms ease`;

export const PILL_FIRST = "opacity 350ms ease 220ms";

/**
 * Every entrance is the blur recipe: content arrives from blur and 14px away, in
 * order from the top down and from the left of a row to the right. `--i` is the
 * row, `--c` the column, so the order is explicit and never a render counter.
 */
export const PALETTE_CSS = `
@keyframes cp-rise-in { from { opacity: 0; transform: translateY(14px); filter: blur(10px); } }
@keyframes cp-cell-in { from { opacity: 0; transform: translateX(-14px); filter: blur(10px); } }
@keyframes cp-chip-in { from { opacity: 0; transform: translateX(12px) scale(0.9); filter: blur(6px); } }
@keyframes cp-leave { to { opacity: 0; transform: translateY(-4px); filter: blur(6px); } }
.cp-rise { animation: cp-rise-in 0.3s ${SOFT} backwards; animation-delay: calc(0.05s + var(--i, 0) * 0.024s); }
.cp-cell { animation: cp-cell-in 0.3s ${SOFT} backwards; animation-delay: calc(0.05s + var(--i, 0) * 0.024s + var(--c, 0) * 0.032s); }
.cp-chip { animation: cp-chip-in 0.3s ${SOFT} backwards; }
.cp-leave { animation: cp-leave 0.14s ease-out forwards; }
@media (prefers-reduced-motion: reduce) {
  .cp-rise, .cp-cell, .cp-chip, .cp-leave { animation: none; }
}
`;

export const at = (i: number, c = 0) => ({ "--i": i, "--c": c }) as CSSProperties;

export interface PaletteRow {
  id: string;
  label: string;
  /** The note under the label. */
  hint?: string;
  leading: ReactNode;
  /** The leading node is a face and fills the slot with no chip around it. */
  bare?: boolean;
  tag?: string;
  keys?: string[];
  trailing?: ReactNode;
  disabled?: boolean;
  onSelect: () => void;
}

export interface PaletteGroup {
  heading?: string;
  rows: PaletteRow[];
}

export const matches = (q: string, ...fields: Array<string | string[] | undefined>) =>
  !q ||
  fields.some((field) =>
    (Array.isArray(field) ? field : [field]).some((value) =>
      value?.toLowerCase().includes(q),
    ),
  );

/** Arrow keys move the active row and wrap at both ends. */
export function moveActive(
  e: ReactKeyboardEvent,
  count: number,
  set: Dispatch<SetStateAction<number>>,
) {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return false;
  e.preventDefault();
  const step = e.key === "ArrowDown" ? 1 : -1;
  set((i) => (count ? (i + step + count) % count : 0));
  return true;
}

export function KeyCap({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "inline-flex h-5 min-w-5 select-none items-center justify-center rounded-md px-1.5 font-sans text-[11px] font-medium leading-none",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

export const ROW_KEY =
  `${WELL} text-muted-foreground transition-[background-color,color,box-shadow] duration-500 ${EASE} group-aria-selected:bg-card group-aria-selected:text-foreground group-aria-selected:shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]`;

export const ROW_CHIP =
  `grid size-9 shrink-0 place-items-center rounded-full ${WELL} text-muted-foreground transition-[background-color,color,box-shadow] duration-500 ${EASE} group-aria-selected:bg-card group-aria-selected:text-foreground group-aria-selected:shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]`;

/**
 * The listbox. One well-coloured pill slides to whichever row is active, whether
 * the pointer or the arrow keys put it there, so the highlight never jumps.
 */
export function ResultList({
  groups,
  activeIndex,
  onActiveChange,
  listId,
  empty,
  className,
}: {
  groups: PaletteGroup[];
  activeIndex: number;
  onActiveChange: (index: number) => void;
  listId: string;
  empty?: ReactNode;
  className?: string;
}) {
  const listRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);
  const shown = useRef(false);
  const pointerIndex = useRef(-1);

  const starts: number[] = [];
  let total = 0;
  for (const group of groups) {
    starts.push(total);
    total += group.rows.length;
  }
  const signature = groups.map((g) => g.rows.map((r) => r.id).join(",")).join("|");

  useLayoutEffect(() => {
    const list = listRef.current;
    const pill = pillRef.current;
    if (!list || !pill) return;
    const place = () => {
      const row = list.querySelector<HTMLElement>(`[data-palette-index="${activeIndex}"]`);
      if (!row) {
        pill.style.opacity = "0";
        shown.current = false;
        return;
      }
      // The first placement fades in where it lands; after that the pill slides.
      pill.style.transition = shown.current
        ? prefersReducedMotion()
          ? "opacity 150ms ease"
          : PILL_SLIDE
        : PILL_FIRST;
      pill.style.transform = `translate(${row.offsetLeft}px, ${row.offsetTop}px)`;
      pill.style.width = `${row.offsetWidth}px`;
      pill.style.height = `${row.offsetHeight}px`;
      pill.style.opacity = "1";
      shown.current = true;
    };
    place();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(place);
    observer.observe(list);
    return () => observer.disconnect();
  }, [activeIndex, signature]);

  // Keep the active row in view when the arrow keys move it.
  useEffect(() => {
    const list = listRef.current;
    if (!list || pointerIndex.current === activeIndex) return;
    if (activeIndex <= 0) {
      list.scrollTop = 0;
      return;
    }
    const row = list.querySelector<HTMLElement>(`[data-palette-index="${activeIndex}"]`);
    if (!row) return;
    const top = row.offsetTop - 8;
    const bottom = row.offsetTop + row.offsetHeight + 8;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (bottom > list.scrollTop + list.clientHeight)
      list.scrollTop = bottom - list.clientHeight;
  }, [activeIndex]);

  return (
    <div
      ref={listRef}
      id={listId}
      role="listbox"
      className={cn("relative px-1 pb-1", className)}
    >
      <span
        ref={pillRef}
        aria-hidden
        className={cn(
          "pointer-events-none absolute left-0 top-0 rounded-[1.25rem] opacity-0",
          WELL,
        )}
      />
      {total === 0 && empty ? (
        <div
          role="status"
          style={at(0)}
          className="cp-rise grid h-full min-h-40 place-items-center px-6 text-center text-sm text-muted-foreground"
        >
          {empty}
        </div>
      ) : null}
      {groups.map((group, g) => (
        <div
          key={group.heading ?? g}
          role="group"
          aria-label={group.heading}
          className={g > 0 ? "mt-1" : undefined}
        >
          {group.heading ? (
            <div
              style={at(starts[g] - 1)}
              className="cp-rise px-3 pb-1 pt-2.5 text-xs text-muted-foreground"
            >
              {group.heading}
              <span className="tabular-nums"> · {group.rows.length}</span>
            </div>
          ) : null}
          {group.rows.map((row, r) => {
            const i = starts[g] + r;
            const hasTrail = row.tag || row.keys?.length || row.trailing;
            return (
              <div
                key={row.id}
                id={`${listId}-${i}`}
                role="option"
                data-palette-index={i}
                aria-selected={i === activeIndex}
                aria-disabled={row.disabled || undefined}
                onPointerMove={() => {
                  if (i === activeIndex) return;
                  pointerIndex.current = i;
                  onActiveChange(i);
                }}
                onClick={() => {
                  if (!row.disabled) row.onSelect();
                }}
                className={cn(
                  "group relative z-10 flex cursor-pointer select-none items-center gap-3 rounded-[1.25rem] px-2.5 py-1.5 text-sm",
                  row.disabled && "cursor-not-allowed opacity-55",
                )}
              >
                {row.bare ? (
                  <span style={at(i, 0)} className="cp-cell shrink-0">
                    {row.leading}
                  </span>
                ) : (
                  <span style={at(i, 0)} className={cn("cp-cell", ROW_CHIP)}>
                    {row.leading}
                  </span>
                )}
                <span style={at(i, 1)} className="cp-cell min-w-0 flex-1">
                  <span className="block truncate font-medium text-foreground">
                    {row.label}
                  </span>
                  {row.hint ? (
                    <span className="block truncate text-xs text-muted-foreground">
                      {row.hint}
                    </span>
                  ) : null}
                </span>
                {hasTrail ? (
                  <span
                    style={at(i, 2)}
                    className="cp-cell flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground"
                  >
                    {row.tag ? <span>{row.tag}</span> : null}
                    {row.keys?.map((key, k) => (
                      <KeyCap key={k} className={ROW_KEY}>
                        {key}
                      </KeyCap>
                    ))}
                    {row.trailing}
                  </span>
                ) : null}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** The search field: a well pill with a visible focus ring, no border. */
export function SearchField({
  inputRef,
  value,
  onValueChange,
  placeholder,
  listId,
  activeId,
  lead,
  chips,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  onValueChange: (value: string) => void;
  placeholder: string;
  listId: string;
  activeId?: string;
  lead: ReactNode;
  chips?: ReactNode;
}) {
  return (
    <div
      style={at(-1)}
      className={cn(
        "cp-rise flex h-12 shrink-0 items-center gap-2.5 rounded-full px-3 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring",
        WELL,
      )}
    >
      <span className="grid size-7 shrink-0 place-items-center text-muted-foreground">
        {lead}
      </span>
      {chips}
      <input
        ref={inputRef}
        type="text"
        role="combobox"
        aria-expanded
        aria-controls={listId}
        aria-activedescendant={activeId}
        aria-autocomplete="list"
        aria-label={placeholder}
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent text-[15px] text-foreground outline-none placeholder:text-muted-foreground"
      />
      {value ? (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => {
            onValueChange("");
            inputRef.current?.focus();
          }}
          className={cn(
            "grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-colors duration-500 hover:text-foreground",
            FOCUS,
          )}
        >
          <XIcon className="size-3.5" />
        </button>
      ) : null}
    </div>
  );
}

/** The back control that takes the search icon's place on a sub-page. */
export function BackButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "grid size-7 place-items-center rounded-full text-muted-foreground transition-[background-color,color] duration-500 hover:bg-card hover:text-foreground",
        EASE,
        FOCUS,
      )}
    >
      <ArrowLeftIcon className="size-4" />
    </button>
  );
}

export function Chip({
  children,
  strong,
}: {
  children: ReactNode;
  strong?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 select-none items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-xs font-medium",
        LIFTED,
        strong ? "text-foreground" : "text-muted-foreground",
      )}
    >
      {children}
    </span>
  );
}

export function Hints({
  items,
}: {
  items: Array<{ keys: ReactNode; label: string; onClick?: () => void }>;
}) {
  return (
    <div
      style={at(7)}
      className={cn(
        "cp-rise mt-1 flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1 rounded-[1.25rem] px-4 py-2.5 text-xs text-muted-foreground",
        WELL,
      )}
    >
      {items.map((item) => {
        const body = (
          <>
            <span className="flex items-center gap-1">{item.keys}</span>
            <span>{item.label}</span>
          </>
        );
        return item.onClick ? (
          <button
            key={item.label}
            type="button"
            onClick={item.onClick}
            className={cn(
              "flex items-center gap-1.5 rounded-md transition-colors duration-500 hover:text-foreground",
              FOCUS,
            )}
          >
            {body}
          </button>
        ) : (
          <span key={item.label} className="flex items-center gap-1.5">
            {body}
          </span>
        );
      })}
    </div>
  );
}

export const hintCap = `${LIFTED} text-muted-foreground`;

export const MOVE_KEYS = (
  <>
    <KeyCap className={hintCap}>
      <ArrowUpIcon animated={false} className="size-3" />
    </KeyCap>
    <KeyCap className={hintCap}>
      <ArrowDownIcon animated={false} className="size-3" />
    </KeyCap>
  </>
);

export const ENTER_KEY = (
  <KeyCap className={hintCap}>
    <CornerDownLeftIcon animated={false} className="size-3" />
  </KeyCap>
);

export function Shell({
  variant,
  className,
  onKeyDown,
  children,
  ...rest
}: ShellProps & {
  variant: CommandPaletteVariant;
  onKeyDown?: (e: ReactKeyboardEvent) => void;
}) {
  return (
    <div
      {...rest}
      data-variant={variant}
      onKeyDown={(e) => {
        // Keys only drive the palette while the search field has focus, so a
        // focused button (Clear, Back) keeps its own Enter and Space.
        if (e.target instanceof HTMLInputElement) onKeyDown?.(e);
      }}
      className={cn("flex w-full max-w-xl flex-col gap-1 p-2", TRAY, className)}
    >
      <style>{PALETTE_CSS}</style>
      {children}
    </div>
  );
}
