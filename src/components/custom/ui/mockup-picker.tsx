"use client";

import React, { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { CheckIcon, ChevronDownIcon, SmartphoneIcon } from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";

export interface MockupPickerOption {
  value: string;
  label: string;
  /** A short line under the label. */
  note?: string;
}

export interface MockupPickerProps {
  options: MockupPickerOption[];
  value: string;
  onChange: (value: string) => void;
  /** Accessible name for the control, e.g. "Device model". */
  label?: string;
  className?: string;
}

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const SOFT_SETTLE = "cubic-bezier(0.22, 1, 0.36, 1)";
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

// The tray grows in place (grid rows 0fr to 1fr) and its rows blur in one after
// another. Written as a stylesheet so the install needs no config or global CSS.
const PICKER_CSS = `
.ui-mp{--ui-mp-ease:cubic-bezier(.22,1,.36,1)}
.ui-mp-panel{display:grid;grid-template-rows:0fr;visibility:hidden;opacity:0;filter:blur(8px);transition:grid-template-rows 700ms var(--ui-mp-ease),opacity 200ms ease-in,filter 200ms ease-in,visibility 0s linear 700ms}
.ui-mp-panel[data-state="open"]{grid-template-rows:1fr;visibility:visible;opacity:1;filter:none;transition:grid-template-rows 700ms var(--ui-mp-ease),opacity 320ms var(--ui-mp-ease),filter 320ms var(--ui-mp-ease),visibility 0s}
.ui-mp-inner{min-height:0;overflow:hidden}
@keyframes ui-mp-in{from{opacity:0;translate:0 14px;filter:blur(10px)}}
.ui-mp-panel[data-state="open"] .ui-mp-row{animation:ui-mp-in 440ms var(--ui-mp-ease) calc(var(--d,0) * 1ms) backwards}
@keyframes ui-mp-pop{from{opacity:0;scale:.5;filter:blur(6px)}}
.ui-mp-swatch{animation:ui-mp-pop 380ms var(--ui-mp-ease) backwards}
@media (prefers-reduced-motion:reduce){.ui-mp-panel{transition-duration:1ms!important;transition-delay:0s!important}.ui-mp-row,.ui-mp-swatch{animation:none!important}}
`;

/**
 * A model dropdown in the same tray as the theme picker: a collapsed pill that
 * grows in place, with its options blurring in row by row. Two pills slide
 * inside the list: a faint one that follows the pointer and a lighter one
 * resting on the chosen option.
 *
 * It floats: the root keeps the collapsed height (4rem), so opening it never
 * pushes the page. Place it with `className` (for example `absolute right-4 top-4`).
 */
export function MockupPicker({ options, value, onChange, label = "Device model", className }: MockupPickerProps) {
  const [open, setOpen] = useState(false);
  const [rect, setRect] = useState<{ top: number; height: number } | null>(null);
  const [armed, setArmed] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const panelId = useId();
  const state = open ? "open" : "closed";
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

  const selected = options.find((o) => o.value === value) ?? options[0];

  // Park the active pill on the chosen option; it only slides once the list has been opened.
  useIsoLayoutEffect(() => {
    const el = optionRefs.current[value];
    if (el) setRect({ top: el.offsetTop, height: el.offsetHeight });
  }, [value, options]);

  useEffect(() => {
    if (!open) {
      setArmed(false);
      hide();
      return;
    }
    const frame = requestAnimationFrame(() => setArmed(true));
    return () => cancelAnimationFrame(frame);
  }, [open, hide]);

  // An outside press closes it.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const move = (from: number, step: number) => {
    const next = options[(from + step + options.length) % options.length];
    optionRefs.current[next.value]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!open) return;
    const index = options.findIndex((o) => o.value === document.activeElement?.getAttribute("data-value"));
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (step) {
      e.preventDefault();
      move(index, step);
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      move(e.key === "Home" ? -1 : 0, e.key === "Home" ? 1 : -1);
    } else if (e.key === "Escape") {
      e.stopPropagation();
      close();
    }
  };

  return (
    <div
      ref={rootRef}
      data-state={state}
      onKeyDown={onKeyDown}
      className={cn("relative z-10 h-16 w-full max-w-[19rem] data-[state=open]:z-50", className)}
    >
      <div
        data-state={state}
        className={cn(
          "ui-mp absolute inset-x-0 top-0 rounded-[1.75rem] bg-card p-1.5 text-card-foreground",
          "ring-1 ring-[#F7F7F6] dark:ring-border/60",
          "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
          "transition-shadow duration-700 motion-reduce:transition-none",
          SOFT,
          "data-[state=open]:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
        )}
      >
        <style>{PICKER_CSS}</style>
        <button
          ref={triggerRef}
          type="button"
          aria-label={label}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((o) => !o)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown" && !open) {
              e.preventDefault();
              setOpen(true);
              requestAnimationFrame(() => optionRefs.current[value]?.focus());
            }
          }}
          className={cn(
            "group flex w-full items-center gap-3 rounded-[1.25rem] p-2 text-left",
            "transition-[background-color,scale] duration-500 hover:bg-muted/50 active:scale-[0.98] motion-reduce:transition-none",
            SOFT,
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          )}
        >
          <span className={cn("ui-mp-swatch grid size-9 shrink-0 place-items-center rounded-full text-foreground", WELL)}>
            <SmartphoneIcon className="size-4" />
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-medium text-foreground">{selected?.label}</span>
            {selected?.note ? (
              <span className="block truncate text-xs text-muted-foreground">{selected.note}</span>
            ) : null}
          </span>
          <span
            className={cn(
              "grid size-8 shrink-0 place-items-center rounded-full",
              "transition-[background-color,color] duration-700 motion-reduce:transition-none",
              SOFT,
              open ? "bg-primary text-primary-foreground" : cn(WELL, "text-muted-foreground group-hover:text-foreground"),
            )}
          >
            <ChevronDownIcon
              className={cn("size-4 transition-transform duration-700 motion-reduce:transition-none", SOFT, open && "rotate-180")}
            />
          </span>
        </button>

        <div id={panelId} data-state={state} className="ui-mp-panel">
          <div className="ui-mp-inner">
            <div
              role="listbox"
              aria-label={label}
              {...containerProps}
              className="relative flex max-h-[24rem] flex-col gap-0.5 overflow-y-auto px-0.5 pb-1 pt-1.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {/* Hover pill: follows the pointer. Before the active pill in the DOM. */}
              <span
                ref={pillRef}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
              />
              {/* Active pill: rests on the chosen option and glides to a new one. */}
              {rect && (
                <span
                  aria-hidden
                  className={cn("pointer-events-none absolute inset-x-0.5 rounded-[1.25rem] motion-reduce:!transition-none", WELL)}
                  style={{
                    top: rect.top,
                    height: rect.height,
                    transition: armed ? `top 0.7s ${SOFT_SETTLE}, height 0.7s ${SOFT_SETTLE}` : "none",
                  }}
                />
              )}

              {options.map((o, i) => {
                const active = o.value === value;
                return (
                  <button
                    key={o.value}
                    ref={(el) => {
                      optionRefs.current[o.value] = el;
                    }}
                    type="button"
                    role="option"
                    aria-selected={active}
                    data-pill
                    data-value={o.value}
                    tabIndex={open && active ? 0 : -1}
                    onClick={() => {
                      onChange(o.value);
                      close();
                    }}
                    style={{ "--d": 120 + i * 55 } as React.CSSProperties}
                    className={cn(
                      "ui-mp-row relative z-10 flex w-full items-center justify-between gap-3 rounded-[1.25rem] px-3 py-2 text-left",
                      "transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">{o.label}</span>
                      {o.note ? <span className="block truncate text-xs text-muted-foreground">{o.note}</span> : null}
                    </span>
                    <CheckIcon
                      className={cn("size-4 shrink-0 text-foreground transition-opacity duration-500", active ? "opacity-100" : "opacity-0")}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
