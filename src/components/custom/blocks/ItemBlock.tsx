"use client";

import * as React from "react";
import { useBlurReveal, useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";

/**
 * Item: one row (or tile) of a list, built from small parts.
 *
 *   <ItemGroup>
 *     <ItemGroupLabel>Team · 3</ItemGroupLabel>
 *     <Item onClick={...}>
 *       <ItemMedia variant="avatar" src="..." name="Ana Watson" />
 *       <ItemContent>
 *         <ItemTitle>Ana Watson</ItemTitle>
 *         <ItemDescription>Design lead</ItemDescription>
 *       </ItemContent>
 *       <ItemMeta>2m</ItemMeta>
 *       <ItemActions>...</ItemActions>
 *     </Item>
 *   </ItemGroup>
 */

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const RAISED_SHADOW = "hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const TRAY =
  "rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

export type ItemVariant = "plain" | "well" | "card";
export type ItemOrientation = "horizontal" | "vertical";
export type ItemSize = "default" | "sm";

const GroupContext = React.createContext(false);
const ItemContext = React.createContext<{ titleId: string }>({ titleId: "" });

/* -------------------------------------------------------------------------- */
/* ItemGroup                                                                   */
/* -------------------------------------------------------------------------- */

export interface ItemGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `tray` sits the rows on one soft white surface; `none` leaves them bare. */
  surface?: "tray" | "none";
}

/**
 * A list of items. Interactive plain items share one hover pill that glides to
 * the row under the pointer or keyboard focus instead of each row lighting up.
 */
export function ItemGroup({ surface = "tray", className, children, ...props }: ItemGroupProps) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

  return (
    <GroupContext.Provider value>
      <div
        role="list"
        {...containerProps}
        {...props}
        className={cn("relative flex flex-col gap-0.5", surface === "tray" && TRAY, className)}
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
        />
        {children}
      </div>
    </GroupContext.Provider>
  );
}

/** A small heading above a run of rows, like `Going · 3`. */
export function ItemGroupLabel({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-reveal
      className={cn("px-3 pb-1 pt-2 text-[11px] text-muted-foreground sm:text-xs", className)}
      {...props}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* Item                                                                        */
/* -------------------------------------------------------------------------- */

export interface ItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onClick"> {
  /** `plain` is borderless, `well` a soft gray well, `card` a lit surface. */
  variant?: ItemVariant;
  /** `vertical` stacks media, text and actions into a tile. */
  orientation?: ItemOrientation;
  size?: ItemSize;
  /** Marks the row as the current choice: it lifts to the card surface. */
  selected?: boolean;
  disabled?: boolean;
  /** Makes the whole row a link. Buttons in `ItemActions` stay clickable. */
  href?: string;
  /** Makes the whole row a button. Buttons in `ItemActions` stay clickable. */
  onClick?: () => void;
  /** Link component for `href`, such as the router's `Link`. Defaults to `a`. */
  linkComponent?: React.ElementType;
  /** Blur each part in once when the row scrolls into view. Default true. */
  reveal?: boolean;
  ref?: React.Ref<HTMLDivElement>;
}

export function Item({
  variant = "plain",
  orientation = "horizontal",
  size = "default",
  selected,
  disabled,
  href,
  onClick,
  linkComponent: Link = "a",
  reveal = true,
  className,
  children,
  ref,
  ...props
}: ItemProps) {
  const grouped = React.useContext(GroupContext);
  const titleId = React.useId();
  const innerRef = React.useRef<HTMLDivElement>(null);
  const interactive = Boolean(href || onClick);
  const vertical = orientation === "vertical";
  // Only bare rows in a group share the gliding pill; wells and cards keep their own step.
  const pilled = grouped && interactive && variant === "plain" && !disabled;

  useBlurReveal(innerRef, reveal);

  const setRef = React.useCallback(
    (node: HTMLDivElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  return (
    <ItemContext.Provider value={{ titleId }}>
      <div
        ref={setRef}
        role={grouped ? "listitem" : undefined}
        data-slot="item"
        data-reveal-root=""
        data-icon-host=""
        data-orientation={orientation}
        data-size={size}
        data-pill={pilled ? "" : undefined}
        data-selected={selected ? "" : undefined}
        aria-disabled={disabled || undefined}
        {...props}
        className={cn(
          "group/item relative z-10 flex min-w-0 transition-[background-color,box-shadow,transform] duration-500 active:duration-200",
          SOFT,
          vertical ? "flex-col items-start" : "items-center",
          size === "sm" ? "gap-2.5 px-2.5 py-1.5" : "gap-3 px-3 py-2.5",
          vertical && "gap-3 p-4",
          "rounded-[1.25rem]",
          variant === "well" && cn(WELL, interactive && !disabled && WELL_HOVER),
          variant === "card" &&
            cn("bg-card", SURFACE_SHADOW, interactive && !disabled && RAISED_SHADOW),
          variant === "plain" && interactive && !disabled && !grouped && "hover:bg-muted/50",
          selected && variant !== "card" && cn("bg-card", SURFACE_SHADOW),
          interactive && !disabled && "active:scale-[0.98]",
          disabled && "opacity-55",
          className,
        )}
      >
        {interactive &&
          (href ? (
            <Link
              href={disabled ? undefined : href}
              aria-labelledby={titleId}
              aria-current={selected ? "true" : undefined}
              aria-disabled={disabled || undefined}
              className={OVERLAY}
            />
          ) : (
            <button
              type="button"
              onClick={onClick}
              disabled={disabled}
              aria-labelledby={titleId}
              aria-pressed={selected === undefined ? undefined : selected}
              className={OVERLAY}
            />
          ))}
        {children}
      </div>
    </ItemContext.Provider>
  );
}

/** The stretched control that makes the whole row clickable without nesting buttons. */
const OVERLAY =
  "absolute inset-0 z-[1] rounded-[inherit] outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/* -------------------------------------------------------------------------- */
/* Parts                                                                       */
/* -------------------------------------------------------------------------- */

export type ItemStatus = "online" | "away";

export interface ItemMediaProps extends React.HTMLAttributes<HTMLDivElement> {
  /** `icon` is a round well, `avatar` a face, `image` a rounded thumbnail. */
  variant?: "icon" | "avatar" | "image";
  /** Avatar photo. Without it, or if it fails, the initials of `name` show. */
  src?: string;
  /** Avatar name, for the initials and the stable colour. */
  name?: string;
  /** A small presence dot on the corner. */
  status?: ItemStatus;
}

const hueOf = (name: string) => {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return hash;
};

export function ItemMedia({
  variant = "icon",
  src,
  name = "",
  status,
  className,
  children,
  style,
  ...props
}: ItemMediaProps) {
  const [failed, setFailed] = React.useState(false);
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
  const showPhoto = variant === "avatar" && src && !failed;

  return (
    <div
      data-reveal
      data-slot="item-media"
      className={cn(
        "relative flex shrink-0 items-center justify-center",
        "size-9 sm:size-10 group-data-[size=sm]/item:size-8 group-data-[orientation=vertical]/item:size-11",
        variant === "image" ? "rounded-xl" : "rounded-full",
        variant === "icon" &&
          cn(WELL, "text-foreground [&_svg]:size-4 sm:[&_svg]:size-[18px]"),
        variant === "avatar" && "text-[11px] font-medium text-white sm:text-xs",
        className,
      )}
      style={
        variant === "avatar" && !showPhoto && name
          ? { background: `oklch(0.62 0.15 ${hueOf(name)})`, ...style }
          : style
      }
      {...props}
    >
      {showPhoto ? (
        <img
          src={src}
          alt={name}
          loading="lazy"
          onError={() => setFailed(true)}
          className="size-full rounded-[inherit] object-cover"
        />
      ) : variant === "avatar" ? (
        initials
      ) : variant === "image" ? (
        <span className="size-full overflow-hidden rounded-[inherit] [&>img]:size-full [&>img]:object-cover">
          {children}
        </span>
      ) : (
        children
      )}
      {status && (
        <span
          aria-label={status}
          role="img"
          className={cn(
            "absolute -bottom-px -right-px size-2.5 rounded-full ring-2 ring-card",
            status === "online" ? "bg-emerald-500" : "bg-amber-400",
          )}
        >
          {status === "online" && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-emerald-500/60 animate-ping motion-reduce:animate-none"
            />
          )}
        </span>
      )}
    </div>
  );
}

export function ItemContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-reveal
      data-slot="item-content"
      className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
      {...props}
    />
  );
}

export function ItemTitle({ className, id, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const { titleId } = React.useContext(ItemContext);
  return (
    <div
      id={id ?? titleId}
      data-slot="item-title"
      className={cn(
        "truncate text-[13px] font-medium leading-snug text-foreground sm:text-sm",
        "group-data-[orientation=vertical]/item:whitespace-normal",
        className,
      )}
      {...props}
    />
  );
}

export function ItemDescription({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="item-description"
      className={cn(
        "line-clamp-2 text-[11px] leading-snug text-muted-foreground sm:text-xs",
        "group-data-[orientation=vertical]/item:line-clamp-3",
        className,
      )}
      {...props}
    />
  );
}

/** A right-aligned note such as a time, a price or a count. */
export function ItemMeta({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-reveal
      data-slot="item-meta"
      className={cn(
        "shrink-0 text-[11px] tabular-nums text-muted-foreground sm:text-xs",
        className,
      )}
      {...props}
    />
  );
}

/** Buttons and controls. They sit above the row's own click target; the gaps between them click through. */
export function ItemActions({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-reveal
      data-slot="item-actions"
      className={cn(
        "pointer-events-none relative z-[2] flex shrink-0 items-center gap-1.5 [&>*]:pointer-events-auto",
        "group-data-[orientation=vertical]/item:mt-auto group-data-[orientation=vertical]/item:w-full group-data-[orientation=vertical]/item:pt-1",
        className,
      )}
      {...props}
    />
  );
}
