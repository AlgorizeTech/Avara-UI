"use client";

import { useEffect, useRef, useState } from "react";
import type { CSSProperties, ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { accentStyle } from "@/lib/accent";
import { useHoverPill } from "@/lib/animate";
import { ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import type { NotFoundAction, ShortcutItem } from "./not-found-types";

/* The one place the not-found designs share: the section shell, the entrance
 * keyframes, the two buttons and the shortcuts list. Each design only draws its
 * own picture and decides the order things arrive in. */

/** The Tray surface from DESIGN.md: a white card lit by shadow, no border. */
export const NOT_FOUND_TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** A soft gray well, one step darker than the card. */
export const NOT_FOUND_WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** Soft settle, the curve every hover and slide uses. */
export const NOT_FOUND_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const STYLES = `
@keyframes nf-rise{from{opacity:0;transform:translateY(14px);filter:blur(10px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes nf-focus{from{opacity:0;transform:scale(.94);filter:blur(22px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes nf-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes nf-flow{to{stroke-dashoffset:-24}}
@keyframes nf-breathe{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.08)}}
@keyframes nf-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
@keyframes nf-ripple{0%{transform:scale(.4);opacity:.28}100%{transform:scale(1.7);opacity:0}}
@keyframes nf-scan{from{transform:translateX(-100%)}to{transform:translateX(300%)}}
@keyframes nf-drift{from{transform:translate3d(-1.5%,0,0) scale(1.02)}to{transform:translate3d(1.5%,-1%,0) scale(1.06)}}
@keyframes nf-warp{0%{transform:translateX(4vmin) scaleX(.1);opacity:0}18%{opacity:.85}100%{transform:translateX(64vmin) scaleX(1.7);opacity:0}}
@keyframes nf-plug-l{0%,100%{transform:translateX(-5px)}50%{transform:translateX(3px)}}
@keyframes nf-plug-r{0%,100%{transform:translateX(5px)}50%{transform:translateX(-3px)}}
@keyframes nf-spark{0%,100%{opacity:.25;transform:scale(.7)}50%{opacity:1;transform:scale(1.1)}}
.nf-rise{animation:nf-rise .5s cubic-bezier(.22,1,.36,1) backwards;animation-delay:var(--nf-d,0ms)}
.nf-focus{animation:nf-focus .9s cubic-bezier(.22,1,.36,1) backwards;animation-delay:var(--nf-d,0ms)}
.nf-draw{stroke-dasharray:1;animation:nf-draw 1.1s cubic-bezier(.22,1,.36,1) backwards;animation-delay:var(--nf-d,0ms)}
[data-nf-paused="true"] .nf-loop{animation-play-state:paused}
@media (prefers-reduced-motion:reduce){.nf-rise,.nf-focus,.nf-draw,.nf-loop{animation:none!important}}
`;

/** Delay for the nth thing to arrive: 60 ms apart, top to bottom. */
export const rise = (index: number, base = 0): CSSProperties =>
  ({ "--nf-d": `${base + index * 60}ms` }) as CSSProperties;

/** A small stable number in [0, 1), so a generated scene is identical on server and client. */
export function seeded(index: number, salt: number): number {
  const x = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 100) / 100;
}

export interface NotFoundShellProps extends HTMLAttributes<HTMLElement> {
  color?: string;
}

/** The section every design sits in. Pauses its looping animation while off screen. */
export function NotFoundShell({ color, className, style, children, ...props }: NotFoundShellProps) {
  const ref = useRef<HTMLElement>(null);
  const [live, setLive] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setLive(entry?.isIntersecting ?? true));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      data-nf-paused={!live}
      style={{ ...accentStyle(color), ...style }}
      className={cn(
        "relative isolate flex min-h-[620px] w-full flex-col items-center justify-center overflow-hidden px-4 py-14 text-center font-sans text-foreground sm:px-6",
        className,
      )}
      {...props}
    >
      <style>{STYLES}</style>
      {children}
    </section>
  );
}

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function Slot({
  action,
  linkComponent: Link = "a",
  className,
  children,
}: {
  action: NotFoundAction;
  linkComponent?: ElementType;
  className: string;
  children: ReactNode;
}) {
  if (action.href) {
    return (
      <Link href={action.href} onClick={action.onClick} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" onClick={action.onClick} className={className}>
      {children}
    </button>
  );
}

const BUTTON = `group/btn inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-medium whitespace-nowrap transition-[transform,background-color,box-shadow] duration-500 ${NOT_FOUND_EASE} active:scale-[0.98] ${FOCUS}`;

export interface NotFoundActionsProps {
  primary?: NotFoundAction;
  secondary?: NotFoundAction;
  linkComponent?: ElementType;
  /** Arrival order of the first button; the second follows it. */
  index?: number;
  className?: string;
}

/** The primary action (accent) and the secondary one (a soft well). */
export function NotFoundActions({ primary, secondary, linkComponent, index = 0, className }: NotFoundActionsProps) {
  if (!primary && !secondary) return null;
  return (
    <div className={cn("flex w-full flex-col items-center justify-center gap-2.5 sm:w-auto sm:flex-row", className)}>
      {primary && (
        <div className="nf-rise w-full sm:w-auto" style={rise(index)}>
          <Slot
            action={primary}
            linkComponent={linkComponent}
            className={cn(
              BUTTON,
              "w-full bg-primary text-primary-foreground shadow-[0_1px_2px_rgb(0_0_0/0.1),0_12px_24px_-12px_color-mix(in_oklab,var(--primary)_70%,transparent)] hover:bg-primary/90 sm:w-auto",
            )}
          >
            {primary.icon}
            {primary.label}
          </Slot>
        </div>
      )}
      {secondary && (
        <div className="nf-rise w-full sm:w-auto" style={rise(index + 1)}>
          <Slot
            action={secondary}
            linkComponent={linkComponent}
            className={cn(
              BUTTON,
              NOT_FOUND_WELL,
              "w-full text-foreground hover:bg-[#EFEFED] dark:hover:bg-background/70 sm:w-auto",
            )}
          >
            {secondary.icon}
            {secondary.label}
          </Slot>
        </div>
      )}
    </div>
  );
}

export interface NotFoundShortcutsProps {
  title?: string;
  items?: ShortcutItem[];
  linkComponent?: ElementType;
  /** "row" wraps the links in a pill track, "list" stacks them as rows. */
  layout?: "row" | "list";
  index?: number;
  className?: string;
}

/** Quick links with one hover pill that slides to the link under the pointer. */
export function NotFoundShortcuts({
  title,
  items,
  linkComponent: Link = "a",
  layout = "row",
  index = 0,
  className,
}: NotFoundShortcutsProps) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  if (!items || items.length === 0) return null;
  const list = layout === "list";

  return (
    <div className={cn("nf-rise w-full", list ? "max-w-sm" : "max-w-xl", className)} style={rise(index)}>
      {title && <p className={cn("mb-2.5 text-xs text-muted-foreground", list ? "text-left" : "text-center")}>{title}</p>}
      <div
        {...containerProps}
        className={cn(
          "relative",
          list
            ? "flex flex-col gap-0.5"
            : `flex flex-wrap items-center justify-center gap-1 rounded-[1.5rem] p-1.5 ${NOT_FOUND_WELL}`,
        )}
      >
        <span
          ref={pillRef}
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0 top-0 bg-foreground/[0.06] opacity-0",
            list ? "rounded-xl" : "rounded-full",
          )}
        />
        {items.map((item) => {
          const className = cn(
            `group/link relative z-10 flex items-center gap-2 text-sm text-muted-foreground transition-colors duration-300 hover:text-foreground ${FOCUS}`,
            list ? "rounded-xl px-3 py-2.5 text-left" : "rounded-full px-3.5 py-2",
          );
          const content = (
            <>
              {item.icon && <span className="shrink-0 [&_svg]:size-4">{item.icon}</span>}
              <span className="truncate">{item.label}</span>
              {list && (
                <ArrowUpRightIcon className="ml-auto size-3.5 opacity-0 transition-opacity duration-500 group-hover/link:opacity-100 group-focus-visible/link:opacity-100" />
              )}
            </>
          );
          return item.href ? (
            <Link key={item.label} data-pill href={item.href} onClick={item.onClick} className={className}>
              {content}
            </Link>
          ) : (
            <button key={item.label} data-pill type="button" onClick={item.onClick} className={className}>
              {content}
            </button>
          );
        })}
      </div>
    </div>
  );
}
