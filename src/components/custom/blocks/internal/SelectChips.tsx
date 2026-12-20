"use client";

import { XIcon } from "@/components/custom/ui/animated-icons";
import { prefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";
import React, { useCallback } from "react";
import type { SelectOption } from "../SelectBlock";

// ==========================================
// The chips of a multiple select: one per picked option, the "+N" that stands in for
// the ones that do not fit, and the card that lists them. SelectBlock measures the
// line and decides how many to show; everything the chips look like lives here.
// ==========================================
export const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Colours of one `variant`; SelectBlock holds the table. */
export interface Skin {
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

/** Sizes of one `size`; SelectBlock holds the table. */
export interface Scale {
  field: string;
  text: string;
  tile: string;
  chipTile: string;
  option: string;
  /** Overrides the 24 px box around the chevron (the `xs` size). */
  chevronBox?: string;
  /** Overrides the 16 px chevron. */
  chevron?: string;
}

/** A logo tile. The logo fills it, whatever its own size. */
export function Tile({ className, children }: { className: string; children: React.ReactNode }) {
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
export function Chip({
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
export function MoreChip({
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
export function MoreCard({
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
