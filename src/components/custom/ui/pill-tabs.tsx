"use client";

import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import type { IconComponent } from "@/components/custom/ui/animated-icons";
import { FOCUS, SETTLE_CLASS, WELL, useControllable, useIsoLayoutEffect } from "@/components/custom/ui/overlay";
import React, { useCallback, useEffect, useId, useRef, useState } from "react";

/** A tab strip where one pill slides to the active tab and a fainter one follows the pointer. Shared by drawer. */
export type PillTab = {
  value: string;
  label: string;
  icon?: IconComponent;
  /** A small count after the label. */
  count?: number;
};

export type PillTabsProps = {
  tabs: PillTab[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  className?: string;
};

export const PillTabs = ({ tabs, value, defaultValue, onValueChange, className }: PillTabsProps) => {
  const [active, setActive] = useControllable(value, defaultValue ?? tabs[0]?.value ?? "", onValueChange);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [rect, setRect] = useState<{ left: number; width: number } | null>(null);
  const [ready, setReady] = useState(false);
  const id = useId();

  const measure = useCallback(() => {
    const el = refs.current[active];
    if (el) setRect({ left: el.offsetLeft, width: el.offsetWidth });
  }, [active]);

  useIsoLayoutEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure, tabs.length]);

  // The pill appears in place on first paint; only later moves glide.
  useEffect(() => {
    if (!rect || ready) return;
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [rect, ready]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const index = tabs.findIndex((t) => t.value === active);
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % tabs.length;
    else if (e.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = tabs.length - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(tabs[next].value);
    refs.current[tabs[next].value]?.focus();
  };

  return (
    <div
      role="tablist"
      data-arrive=""
      onKeyDown={onKeyDown}
      {...containerProps}
      className={cn(
        "relative flex shrink-0 gap-0.5 rounded-full p-1 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
        className,
      )}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        style={{ left: rect?.left ?? 0, width: rect?.width ?? 0, opacity: rect ? 1 : 0, transitionProperty: ready ? "left,width" : "none" }}
        className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      />
      {tabs.map((tab) => {
        const selected = tab.value === active;
        const Icon = tab.icon;
        return (
          <button
            key={tab.value}
            ref={(node) => {
              refs.current[tab.value] = node;
            }}
            id={`${id}-${tab.value}`}
            role="tab"
            type="button"
            data-pill=""
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => setActive(tab.value)}
            className={cn(
              "relative z-10 flex h-9 min-w-fit flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full px-3 text-sm font-medium transition-colors duration-500",
              SETTLE_CLASS,
              FOCUS,
              selected ? "text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {Icon && <Icon className="size-4 shrink-0" />}
            {tab.label}
            {tab.count !== undefined && <span className="text-xs tabular-nums text-muted-foreground">{tab.count}</span>}
          </button>
        );
      })}
    </div>
  );
};
