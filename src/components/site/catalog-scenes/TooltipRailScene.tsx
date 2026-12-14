"use client";

import { useEffect, useState } from "react";

import { CalendarIcon, HomeIcon, InboxIcon, SettingsIcon } from "@/components/custom/ui/animated-icons";

const ICONS = [HomeIcon, InboxIcon, CalendarIcon, SettingsIcon];

/**
 * The Tooltip catalog card's scene: the app rail with the pointer on Home and
 * the white tooltip beside it. The real tooltip is portalled to the page with
 * fixed coordinates, so inside a scaled card it would land outside the card;
 * this draws the same surface in place and blurs it in after mount, like the
 * real one. Card-only; lives with the catalog, not the registry.
 */
export default function TooltipRailScene() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 900);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative mx-auto h-fit w-fit p-4">
      <div className="flex flex-col gap-1 rounded-[1.75rem] bg-card p-2 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
        {ICONS.map((Icon, i) => (
          <span
            key={i}
            className={`flex size-11 items-center justify-center rounded-[1.25rem] transition-colors duration-300 ${
              i === 0 && open ? "bg-foreground/[0.06] text-foreground" : "text-muted-foreground"
            }`}
          >
            <Icon className="size-5" />
          </span>
        ))}
      </div>
      <div
        className={`absolute left-full top-[1.5rem] ml-1 flex h-11 items-center gap-2.5 whitespace-nowrap rounded-[1.25rem] bg-card py-2.5 pl-3.5 pr-3 text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] ring-1 ring-[#F7F7F6] transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] dark:ring-border/60 ${
          open ? "translate-x-0 opacity-100 blur-0" : "-translate-x-2 opacity-0 blur-sm"
        }`}
      >
        <span className="text-[13px] font-medium leading-tight">Home</span>
        <span className="flex items-center gap-1">
          {["G", "H"].map((key) => (
            <kbd
              key={key}
              className="inline-flex h-5 min-w-5 items-center justify-center rounded-md bg-[#F7F7F6] px-1.5 font-sans text-[11px] font-medium leading-none text-muted-foreground dark:bg-background/50"
            >
              {key}
            </kbd>
          ))}
        </span>
      </div>
    </div>
  );
}
