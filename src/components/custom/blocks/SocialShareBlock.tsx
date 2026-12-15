"use client";

import { useHoverPill } from "@/lib/animate";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, Share2Icon, XIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React, { useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import {
  BRAND,
  FOCUS,
  NETWORKS,
  SOFT,
  SURFACE_SHADOW,
  TRAY_SHADOW,
  WELL,
  keyOf,
  linkProps,
  markColor,
  type LinkBehaviour,
  type SocialLink,
  type SocialTone,
} from "@/components/custom/ui/social-links-base";

// ==========================================
// SOCIAL SHARE: share a URL
// ==========================================
//   SocialSharePopover  a bubble with a tail above any trigger: a list of apps or a row of icons
//   SocialShareFan      a round button that fans its links out on an arc
//   SocialCopyField     a read-only link field with a copy button

/** Copies text and reports it for a moment, so a button can turn its icon into a check. */
function useCopy(getText: () => string) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the button simply does nothing */
    }
  };
  return { copied, copy };
}

/** While `open`, an outside press or Escape closes it (Escape also returns focus to the trigger). */
function useDismiss(
  open: boolean,
  close: () => void,
  rootRef: React.RefObject<HTMLElement | null>,
  triggerRef: React.RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, rootRef, triggerRef]);
}

/** One arriving cell: it blurs and scales in `i` steps after the surface starts to open, and leaves at once. */
const reveal = (open: boolean, i: number, start = 160, step = 40) => ({
  style: { transitionDelay: open ? `${start + i * step}ms` : "0ms" },
  className: cn(
    "transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none",
    SOFT,
    open ? "scale-100 opacity-100 [filter:none]" : "scale-75 opacity-0 [filter:blur(6px)]",
  ),
});

/** The two icons of a toggle, one blurring out as the other blurs in. */
const SWAP = "absolute transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none";
const swapIn = (on: boolean) => (on ? "opacity-100 [filter:none]" : "scale-75 opacity-0 [filter:blur(4px)]");

// ==========================================
// SocialSharePopover: a bubble with a tail above a trigger
// ==========================================

export interface SocialSharePopoverTrigger {
  open: boolean;
  /** Spread these on your own button: the ref, the toggle and the ARIA state. */
  triggerProps: {
    ref: React.RefObject<HTMLButtonElement | null>;
    onClick: () => void;
    "aria-expanded": boolean;
    "aria-haspopup": "true";
  };
}

export interface SocialSharePopoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">, LinkBehaviour {
  links: SocialLink[];
  /** `list` is a card of rows (mark, name, copy, open); `row` is a capsule of icons. */
  layout?: "list" | "row";
  /** Where the bubble sits over the trigger. The tail always points at the trigger's middle. */
  align?: "start" | "center" | "end";
  tone?: SocialTone;
  /** Add copy buttons: one per row in `list`, one at the end of the capsule in `row`. */
  copyLink?: boolean;
  /** What the copy buttons copy. Defaults to the current page address. */
  url?: string;
  /** A quiet line at the foot of the `list`, such as "Anyone with this link". */
  note?: string;
  /** Open itself shortly after it mounts, so the opening animation plays as a visitor arrives. It still closes on Escape, an outside press or the trigger. */
  defaultOpen?: boolean;
  /** Accessible name of the built-in round button. */
  label?: string;
  /** Your own trigger: a render function that receives `open` and the props for its button. Leave it out for the built-in round share button. */
  children?: (state: SocialSharePopoverTrigger) => React.ReactNode;
}

// `start` and `end` put the tail 14px in, which is the middle of the 40px built-in button.
const ALIGN = {
  start: { bubble: "left-0", tail: "left-3.5" },
  center: { bubble: "left-1/2 -translate-x-1/2", tail: "left-1/2 -translate-x-1/2" },
  end: { bubble: "right-0", tail: "right-3.5" },
} as const;

export const SocialSharePopover = React.forwardRef<HTMLDivElement, SocialSharePopoverProps>(
  (
    { links, layout = "list", align = "center", tone = "brand", copyLink = true, url, note, defaultOpen = false, label = "Share", linkComponent: Link = "a", external = true, className, children, ...props },
    ref,
  ) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);
    const { copied, copy } = useCopy(() => url ?? window.location.href);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
    const close = useCallback(() => setOpen(false), []);
    const a = ALIGN[align];

    // Start closed and open a beat later, so the transition plays instead of the end state just appearing.
    useEffect(() => {
      if (!defaultOpen) return;
      const t = window.setTimeout(() => setOpen(true), 600);
      return () => window.clearTimeout(t);
    }, [defaultOpen]);
    const list = layout === "list";

    useDismiss(open, close, rootRef, triggerRef);
    useEffect(() => {
      if (!open) hide();
    }, [open, hide]);

    return (
      <div ref={rootRef} className={cn("relative inline-flex", className)} {...props}>
        {(() => {
          const triggerProps = { ref: triggerRef, onClick: () => setOpen((v) => !v), "aria-expanded": open, "aria-haspopup": "true" as const };
          if (children) return children({ open, triggerProps });
          return (
            <button
              type="button"
              aria-label={label}
              {...triggerProps}
              className={cn(
                "group relative inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-foreground transition-transform duration-500 active:scale-[0.98] motion-reduce:transition-none",
                SURFACE_SHADOW,
                SOFT,
                FOCUS,
              )}
            >
              <Share2Icon aria-hidden className={cn("size-4", SWAP, SOFT, open ? "scale-75 opacity-0 [filter:blur(4px)]" : "opacity-100 [filter:none]")} />
              <XIcon aria-hidden className={cn("size-4", SWAP, SOFT, swapIn(open))} />
            </button>
          );
        })()}

        {/* The bubble fades and blurs as one piece, so its shadow never pops on its own. */}
        <div
          inert={!open}
          className={cn(
            "absolute bottom-full z-20 mb-3 origin-bottom transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none",
            SOFT,
            a.bubble,
            open ? "translate-y-0 scale-100 opacity-100 [filter:none]" : "pointer-events-none translate-y-2 scale-95 opacity-0 [filter:blur(6px)]",
          )}
        >
          <div
            {...containerProps}
            className={cn(
              "relative bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60",
              TRAY_SHADOW,
              list ? "w-[min(19rem,calc(100vw-3rem))] rounded-[1.75rem] p-2" : "flex w-max max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full p-2",
            )}
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
            />
            {links.map((link, i) => {
              const { label: name, Mark } = NETWORKS[link.network];
              const r = reveal(open, i, 120, 45);
              if (!list) {
                return (
                  <span key={keyOf(link)} data-pill="" style={r.style} className={cn("relative z-10 inline-flex", r.className)}>
                    <Link
                      {...linkProps(link, external)}
                      className={cn("group inline-flex size-11 items-center justify-center rounded-full transition-colors duration-300", markColor(link.network, tone), FOCUS)}
                    >
                      <Mark brand={tone === "brand"} className={cn("size-6 transition-transform duration-500 group-hover:scale-110", SOFT)} />
                    </Link>
                  </span>
                );
              }
              return (
                <div
                  key={keyOf(link)}
                  data-pill=""
                  style={r.style}
                  className={cn("group relative z-10 flex items-center gap-3 rounded-full py-1.5 pl-3 pr-2", r.className)}
                >
                  <Link
                    {...linkProps(link, external)}
                    className={cn(
                      "flex min-w-0 flex-1 items-center gap-3 rounded-full text-sm font-medium text-foreground after:absolute after:inset-0 after:rounded-full",
                      FOCUS,
                    )}
                  >
                    <Mark brand={tone === "brand"} className={cn("size-5 shrink-0", tone === "brand" ? BRAND[link.network] : "text-foreground")} />
                    <span className="truncate">{link.label ?? name}</span>
                  </Link>
                  {copyLink && (
                    <button
                      type="button"
                      onClick={copy}
                      aria-label={copied ? "Link copied" : `Copy link for ${link.label ?? name}`}
                      className={cn(
                        "relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 group-hover:bg-card group-hover:text-foreground",
                        WELL,
                        SOFT,
                        FOCUS,
                      )}
                    >
                      <CopyIcon aria-hidden className={cn("size-3.5", SWAP, SOFT, copied ? "scale-75 opacity-0 [filter:blur(4px)]" : "opacity-100 [filter:none]")} />
                      <CheckIcon aria-hidden className={cn("size-3.5", SWAP, SOFT, "text-emerald-500", swapIn(copied))} />
                    </button>
                  )}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none inline-flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground",
                      WELL,
                      SOFT,
                    )}
                  >
                    <ArrowUpRightIcon className="size-3.5" aria-hidden />
                  </span>
                </div>
              );
            })}
            {list && (note || copyLink) && (
              <div style={reveal(open, links.length, 120, 45).style} className={cn("flex items-center justify-between gap-3 px-3 pb-1 pt-3", reveal(open, links.length, 120, 45).className)}>
                <span className="truncate text-xs text-muted-foreground">{note}</span>
                {copyLink && (
                  <button
                    type="button"
                    onClick={copy}
                    className={cn(
                      "inline-flex h-7 shrink-0 items-center rounded-full px-3 text-xs text-muted-foreground transition-colors duration-500 hover:text-foreground active:scale-[0.98]",
                      WELL,
                      "hover:bg-[#EFEFED] dark:hover:bg-background/70",
                      SOFT,
                      FOCUS,
                    )}
                  >
                    {copied ? "Copied" : "Copy link"}
                  </button>
                )}
              </div>
            )}
            {!list && copyLink && (
              <span data-pill="" style={reveal(open, links.length, 120, 45).style} className={cn("relative z-10 inline-flex", reveal(open, links.length, 120, 45).className)}>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? "Link copied" : "Copy link"}
                  className={cn("relative inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-foreground", FOCUS)}
                >
                  <CopyIcon aria-hidden className={cn("size-5", SWAP, SOFT, copied ? "scale-75 opacity-0 [filter:blur(4px)]" : "opacity-100 [filter:none]")} />
                  <CheckIcon aria-hidden className={cn("size-5", SWAP, SOFT, "text-emerald-500", swapIn(copied))} />
                </button>
              </span>
            )}
          </div>
          <span aria-hidden className={cn("absolute -bottom-1.5 size-3 rotate-45 rounded-[3px] bg-card", a.tail)} />
        </div>
        <span className="sr-only" role="status">
          {copied ? "Link copied" : ""}
        </span>
      </div>
    );
  },
);
SocialSharePopover.displayName = "SocialSharePopover";

// ==========================================
// SocialShareFan: a round button that fans its links out on an arc
// ==========================================

export type SocialFanDirection = "up-left" | "up-right" | "down-left" | "down-right";

export interface SocialShareFanProps extends React.HTMLAttributes<HTMLDivElement>, LinkBehaviour {
  links: SocialLink[];
  /** Which corner the arc opens towards. Leave room on that side. */
  fanDirection?: SocialFanDirection;
  /** Distance from the button's centre to each link's centre, in px. */
  radius?: number;
  tone?: SocialTone;
  /** Accessible name of the button. */
  label?: string;
}

/** The quarter circle each direction spans, in degrees clockwise from the right-hand side. */
const FAN_ARC: Record<SocialFanDirection, [number, number]> = {
  "up-left": [180, 270],
  "up-right": [270, 360],
  "down-left": [90, 180],
  "down-right": [0, 90],
};

export const SocialShareFan = React.forwardRef<HTMLDivElement, SocialShareFanProps>(
  ({ links, fanDirection = "up-left", radius = 92, tone = "brand", label = "Share", linkComponent: Link = "a", external = true, className, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const [from, to] = FAN_ARC[fanDirection];
    useDismiss(open, close, rootRef, triggerRef);

    return (
      <div ref={rootRef} className={cn("relative inline-flex size-16", className)} {...props}>
        {links.map((link, i) => {
          const { Mark } = NETWORKS[link.network];
          const angle = ((links.length === 1 ? (from + to) / 2 : from + ((to - from) * i) / (links.length - 1)) * Math.PI) / 180;
          const x = Math.round(Math.cos(angle) * radius);
          const y = Math.round(Math.sin(angle) * radius);
          return (
            <span
              key={keyOf(link)}
              inert={!open}
              style={{
                transform: open ? `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` : "translate(-50%, -50%) scale(0.4)",
                transitionDelay: open ? `${80 + i * 55}ms` : `${(links.length - 1 - i) * 30}ms`,
              }}
              className={cn(
                "absolute left-1/2 top-1/2 inline-flex transition-[transform,opacity,filter] duration-700 motion-reduce:transition-none",
                SOFT,
                open ? "opacity-100 [filter:none]" : "pointer-events-none opacity-0 [filter:blur(6px)]",
              )}
            >
              <Link
                {...linkProps(link, external)}
                className={cn(
                  "group inline-flex size-12 items-center justify-center rounded-full bg-card transition-transform duration-500 hover:-translate-y-0.5 active:scale-[0.98]",
                  SURFACE_SHADOW,
                  SOFT,
                  markColor(link.network, tone),
                  FOCUS,
                )}
              >
                <Mark brand={tone === "brand"} className={cn("size-5 transition-transform duration-500 group-hover:scale-110", SOFT)} />
              </Link>
            </span>
          );
        })}
        <button
          ref={triggerRef}
          type="button"
          aria-label={label}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "group relative z-10 inline-flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 active:scale-[0.98] motion-reduce:transition-none",
            SURFACE_SHADOW,
            SOFT,
            FOCUS,
          )}
        >
          <Share2Icon aria-hidden className={cn("size-6", SWAP, SOFT, open ? "scale-75 opacity-0 [filter:blur(4px)]" : "opacity-100 [filter:none]")} />
          <XIcon aria-hidden className={cn("size-7", SWAP, SOFT, swapIn(open))} />
        </button>
      </div>
    );
  },
);
SocialShareFan.displayName = "SocialShareFan";

// ==========================================
// SocialCopyField: a read-only link with a copy button
// ==========================================

export interface SocialCopyFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The link to show and copy. */
  url: string;
  /** Accessible name of the field. */
  label?: string;
}

export const SocialCopyField = React.forwardRef<HTMLDivElement, SocialCopyFieldProps>(
  ({ url, label = "Link", className, ...props }, ref) => {
    const { copied, copy } = useCopy(() => url);
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-2 rounded-full p-1.5 pl-5 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30",
          WELL,
          SOFT,
          className,
        )}
        {...props}
      >
        <input
          readOnly
          value={url}
          aria-label={label}
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 flex-1 truncate bg-transparent text-sm text-foreground outline-none"
        />
        <button
          type="button"
          onClick={copy}
          className={cn(
            "relative inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98]",
            SOFT,
            FOCUS,
          )}
        >
          {copied ? <CheckIcon aria-hidden className="size-4" /> : <CopyIcon aria-hidden className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
        <span className="sr-only" role="status">
          {copied ? "Link copied" : ""}
        </span>
      </div>
    );
  },
);
SocialCopyField.displayName = "SocialCopyField";

export default SocialSharePopover;
