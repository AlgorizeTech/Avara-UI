"use client";

import React, {
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { resolveAccent } from "@/lib/accent";
import { blurIn } from "@/lib/animate";
import { LogoPlate } from "./logo-plate";
import {
  XIcon,
} from "./animated-icons";
import { Popover, PopoverClose, PopoverContent, PopoverTrigger } from "@/components/custom/blocks/PopoverBlock";

// ==========================================
// 1. TYPES
// ==========================================

/** One highlighted phrase and the panel that opens under it. */
export interface HoverPeekPopupItem {
  /** Matches the `**phrase**` in the statement by `word` or `id`, ignoring case. */
  id: string;
  word: string;
  /** Any node. The ready-made panels below are the usual choice. */
  content: ReactNode;
  /** Which side of the phrase the panel opens on. Defaults to "bottom". */
  side?: "top" | "bottom";
}

export interface HoverPeekPopupProps extends HTMLAttributes<HTMLDivElement> {
  /** Optional eyebrow above the statement. */
  badge?: string;
  /** The statement. Wrap each phrase that opens a panel in `**double asterisks**`. */
  statement?: string;
  popups: HoverPeekPopupItem[];
  /** Accent for the eyebrow and the open phrase. Unset follows the theme. */
  themeColor?: string;
}

// ==========================================
// 2. STYLE TABLES
// ==========================================

export const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export const ui = {
  well: "bg-[#F7F7F6] dark:bg-background/50",
  field: cn(
    "w-full rounded-full bg-[#F7F7F6] px-4 py-2.5 text-[13px] text-foreground outline-none placeholder:text-muted-foreground/70 sm:text-sm",
    "transition-shadow duration-500 focus-visible:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_28%,transparent)] dark:bg-background/50",
    SETTLE,
  ),
  primary: cn(
    "inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-[13px] font-medium text-primary-foreground outline-none sm:text-sm",
    "transition-[transform,opacity,box-shadow] duration-500 hover:opacity-90 focus-visible:shadow-[0_0_0_4px_color-mix(in_oklab,var(--primary)_28%,transparent)] active:scale-[0.98] disabled:opacity-60",
    SETTLE,
  ),
  logo: "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_8px_16px_-8px_rgba(0,0,0,0.3)]",
} as const;

const PANEL = "w-[min(22rem,calc(100vw-2rem))] !p-3 sm:!p-4";

// ==========================================
// 3. SHARED PARTS
// ==========================================

/** A brand mark: an image URL fills the plate, a node is shown as given. */
function Brand({ logo, title }: { logo?: string | ReactNode; title: string }) {
  if (typeof logo === "string") {
    return (
      <img
        src={logo}
        alt=""
        draggable={false}
        className={cn("size-10 shrink-0 rounded-[0.9rem] object-cover", ui.logo)}
      />
    );
  }
  return <LogoPlate title={title} logo={logo} className={cn("size-10", ui.logo)} />;
}

export function PanelHeader({
  logo,
  title,
  note,
  trailing,
}: {
  logo?: string | ReactNode;
  title: string;
  note: string;
  trailing?: ReactNode;
}) {
  return (
    <div data-row className="flex items-center gap-3">
      <span data-arrive>
        <Brand logo={logo} title={title} />
      </span>
      <div data-arrive className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold leading-tight text-foreground sm:text-[15px]">
          {title}
        </p>
        <p className="mt-0.5 text-xs leading-snug text-muted-foreground">{note}</p>
      </div>
      {trailing ? <span data-arrive>{trailing}</span> : null}
      <PopoverClose data-arrive>
        <button
          type="button"
          aria-label="Close"
          className={cn(
            "grid size-7 place-items-center rounded-full text-muted-foreground outline-none transition-colors duration-500 hover:bg-[#EFEFED] hover:text-foreground focus-visible:bg-[#EFEFED] dark:hover:bg-background/70",
            SETTLE,
            ui.well,
          )}
        >
          <XIcon className="size-3.5" />
        </button>
      </PopoverClose>
    </div>
  );
}

/** Blurs its child in whenever the key changes (form to thank-you, say). */
export function Swap({ k, children }: { k: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (ref.current) blurIn([ref.current], 0, 0, 1.4);
  }, [k]);
  return <div ref={ref}>{children}</div>;
}

export const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

// ==========================================
// 5. THE STATEMENT
// ==========================================

const OPEN_DELAY = 90;

export function HoverPeekPopup({
  badge,
  statement = "Questions? **Join the newsletter**, **send us a note** or **chat with the assistant**.",
  popups,
  themeColor,
  className,
  ...props
}: HoverPeekPopupProps) {
  const accent = resolveAccent(themeColor);
  const [openId, setOpenId] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const tokens = useMemo(
    () =>
      statement.split(/(\*\*.*?\*\*)/g).map((part) => {
        if (!(part.startsWith("**") && part.endsWith("**"))) return { text: part };
        const word = part.slice(2, -2).trim();
        const item = popups.find(
          (p) => p.word.toLowerCase() === word.toLowerCase() || p.id.toLowerCase() === word.toLowerCase(),
        );
        return { text: word, item };
      }),
    [statement, popups],
  );

  return (
    <section
      className={cn(
        // The statement sits at the top so a panel opening below it has the room.
        "relative flex min-h-[28rem] w-full flex-col items-center justify-start px-4 pb-10 pt-10 sm:px-8 sm:pb-14 sm:pt-14",
        className,
      )}
      {...props}
    >
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center px-2 text-center sm:px-6">
        {badge ? (
          <span
            className="mb-5 text-xs font-medium tracking-wider text-muted-foreground sm:mb-8 sm:text-sm"
            style={{ color: accent ?? undefined }}
          >
            {badge}
          </span>
        ) : null}
        <div className="text-lg font-normal leading-[1.9] tracking-tight text-foreground/85 sm:text-2xl sm:leading-[1.7] md:text-3xl lg:text-[2.25rem]">
          {tokens.map((t, i) => {
            const item = "item" in t ? t.item : undefined;
            if (!item) return <React.Fragment key={i}>{t.text}</React.Fragment>;
            const open = openId === item.id;
            return (
              <span
                key={i}
                className="mx-0.5 inline-block align-baseline"
                // Hover (after a short intent delay), tap or keyboard focus opens it.
                // It stays open until Escape, a press outside, or the close button.
                onPointerEnter={() => {
                  if (timer.current) clearTimeout(timer.current);
                  timer.current = setTimeout(() => setOpenId(item.id), OPEN_DELAY);
                }}
                onPointerLeave={() => {
                  if (timer.current) clearTimeout(timer.current);
                }}
              >
                <Popover
                  open={open}
                  onOpenChange={(next) => setOpenId(next ? item.id : null)}
                  className="inline-flex align-baseline"
                >
                  <PopoverTrigger
                    onClick={(e) => {
                      // Opens only; closing is Escape, an outside press or the close button.
                      e.preventDefault();
                      setOpenId(item.id);
                    }}
                    className={cn(
                      "rounded-lg px-1.5 font-serif italic underline decoration-foreground/40 decoration-1 underline-offset-[6px] sm:underline-offset-[8px]",
                      "transition-[color,background-color,text-decoration-color] duration-500",
                      SETTLE,
                      "hover:text-foreground hover:decoration-foreground",
                      open && "bg-foreground/[0.06] text-foreground decoration-foreground decoration-2",
                    )}
                    style={{ textDecorationColor: open && accent ? accent : undefined }}
                  >
                    {item.word}
                  </PopoverTrigger>
                  <PopoverContent side={item.side ?? "bottom"} align="center" sideOffset={14} className={PANEL}>
                    {item.content}
                  </PopoverContent>
                </Popover>
              </span>
            );
          })}
        </div>
      </div>
    </section>
  );
}
