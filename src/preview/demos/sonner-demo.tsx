"use client";

import { Toaster, type ToasterProps } from "@/components/custom/blocks/SonnerBlock";
import { createToastStore } from "@/components/custom/blocks/sonner-store";
import { useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

type Position = NonNullable<ToasterProps["position"]>;
type Example =
  | "basic"
  | "types"
  | "action"
  | "promise"
  | "rich"
  | "collapsed"
  | "position";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export const PRIMARY = cn(
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground sm:px-5 sm:text-sm",
  "transition-[background-color,transform] duration-500 hover:bg-primary/90 active:scale-[0.98]",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  SOFT,
);

export const WELL = cn(
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-[13px] font-medium text-foreground sm:px-5 sm:text-sm",
  "transition-[background-color,transform] duration-500 hover:bg-[#EFEFED] active:scale-[0.98]",
  "dark:bg-background/50 dark:hover:bg-background/70",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  SOFT,
);

export const Dot = ({ className }: { className: string }) => (
  <span aria-hidden className={cn("size-2 rounded-full", className)} />
);

const AVATAR =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg";

export const POSITIONS: { value: Position; label: string }[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

/** One pill glides to the chosen option; a fainter one follows the pointer. */
export function PillPicker<T extends string>({
  label,
  value,
  options,
  columns,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  columns: number;
  onChange: (value: T) => void;
}) {
  const cells = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

  useLayoutEffect(() => {
    const measure = () => {
      const el = cells.current[value];
      if (el) setPill({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value]);

  return (
    <div
      {...containerProps}
      role="radiogroup"
      aria-label={label}
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
      className="relative grid w-full max-w-md gap-1 rounded-[1.25rem] bg-[#F7F7F6] p-1.5 dark:bg-background/50"
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0 top-0 rounded-2xl bg-card transition-[transform,width,height] duration-700 motion-reduce:transition-none",
            "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
            SOFT,
          )}
          style={{ width: pill.w, height: pill.h, transform: `translate(${pill.x}px, ${pill.y}px)` }}
        />
      )}
      {options.map((option) => (
        <button
          key={option.value}
          ref={(el) => {
            cells.current[option.value] = el;
          }}
          type="button"
          role="radio"
          data-pill
          aria-checked={value === option.value}
          tabIndex={value === option.value ? 0 : -1}
          onClick={() => onChange(option.value)}
          className={cn(
            "relative z-10 h-10 cursor-pointer rounded-2xl px-2 text-xs font-medium transition-colors duration-500 sm:text-sm",
            "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
            value === option.value ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function SonnerDemo({
  example = "basic",
  position = "bottom-right",
  variant = "default",
  expand = true,
}: {
  example?: Example;
  position?: ToasterProps["position"];
  variant?: ToasterProps["variant"];
  expand?: boolean;
}) {
  // Each preview owns its toast channel, so a toast fired here never shows up
  // in another example's Toaster on the same page.
  const [{ toast, toastState }] = useState(() => createToastStore({ limit: 3 }));
  const [activePosition, setActivePosition] = useState<Position>(position ?? "bottom-right");
  const next = useRef(0);

  const person = (
    <img src={AVATAR} alt="" className="size-full object-cover" />
  );

  // Open already stacked: a few real-looking notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds: Record<Example, (() => void)[]> = {
      basic: [
        () => toast.info("Deploy finished", { ...keep, description: "web-app@4f2a9c1 is live in production.", meta: "12m" }),
        () => toast("Maya Chen mentioned you", { ...keep, icon: person, description: "“Can you review the pricing copy before noon?”", meta: "5m", action: { label: "Reply" } }),
        () => toast.success("Payment received", { ...keep, description: "$2,400.00 from Acme Inc. landed in your balance.", meta: "2m" }),
      ],
      types: [
        () => toast.warning("Storage almost full", { ...keep, description: "You have used 92% of your 10 GB plan." }),
        () => toast.error("Payment failed", { ...keep, description: "Your card was declined. Try another payment method." }),
        () => toast.success("Changes saved", { ...keep, description: "Your profile is up to date." }),
      ],
      action: [
        () => toast("Invite sent to sam@acme.com", { ...keep, description: "They have 7 days to accept.", cancel: { label: "Revoke" } }),
        () => toast("Conversation archived", { ...keep, description: "Moved out of your inbox.", action: { label: "Undo" }, cancel: { label: "Dismiss" } }),
      ],
      promise: [() => toast.success("Report exported", { ...keep, description: "q3-revenue.csv is in your downloads." })],
      rich: [
        () => toast("Jordan Lee shared a file", { ...keep, icon: person, description: "Brand-guidelines-v4.pdf · 12 MB", meta: "1h", action: { label: "Open" }, cancel: { label: "Later" } }),
        () => toast("Maya Chen commented on Roadmap", { ...keep, icon: person, description: "“Can we ship the billing fix before Friday?”", meta: "now", action: { label: "Reply" }, cancel: { label: "Mute" } }),
      ],
      collapsed: [
        () => toast.success("File uploaded", { ...keep, description: "notes.md" }),
        () => toast.success("File uploaded", { ...keep, description: "invoice-114.pdf" }),
        () => toast.success("File uploaded", { ...keep, description: "report-q3.pdf" }),
      ],
      position: [() => toast("Notifications live here", { ...keep, description: "Pick a corner below." })],
    };
    const timers = seeds[example].map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [example]);

  const notifications = [
    () => toast.success("Payment received", { description: "$480.00 from Northwind Ltd.", meta: "now" }),
    () => toast("Sam Rivera joined the workspace", { description: "Invited by you 2 days ago.", meta: "now" }),
    () => toast.warning("Storage almost full", { description: "You have used 92% of your 10 GB plan." }),
    () => toast.info("New version available", { description: "Reload to get v2.4 with faster search." }),
  ];

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        {/* The stage is the toasts' positioned ancestor, so they stay inside it. */}
        <div
          className={cn(
            "relative flex min-h-[380px] w-full flex-col items-center gap-3",
            example === "position" ? "justify-center" : "justify-start pt-2 sm:pt-4",
          )}
        >
          <Toaster
            store={toastState}
            contained
            position={example === "position" ? activePosition : position}
            variant={variant}
            expand={example === "collapsed" ? false : expand}
          />

          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 sm:gap-3">
            {example === "basic" && (
              <button
                type="button"
                className={PRIMARY}
                onClick={() => notifications[next.current++ % notifications.length]()}
              >
                New notification
              </button>
            )}

            {example === "types" && (
              <>
                <button type="button" className={WELL} onClick={() => toast.success("Changes saved", { description: "Your profile is up to date." })}>
                  <Dot className="bg-emerald-500" />
                  Success
                </button>
                <button type="button" className={WELL} onClick={() => toast.error("Payment failed", { description: "Your card was declined. Try another payment method." })}>
                  <Dot className="bg-red-500" />
                  Error
                </button>
                <button type="button" className={WELL} onClick={() => toast.warning("Storage almost full", { description: "You have used 92% of your 10 GB plan." })}>
                  <Dot className="bg-amber-500" />
                  Warning
                </button>
                <button type="button" className={WELL} onClick={() => toast.info("Scheduled maintenance", { description: "Sunday 02:00 UTC, about 15 minutes." })}>
                  <Dot className="bg-blue-500" />
                  Info
                </button>
                <button type="button" className={WELL} onClick={() => toast.loading("Syncing workspace…", { duration: 3000 })}>
                  <Dot className="bg-muted-foreground" />
                  Loading
                </button>
              </>
            )}

            {example === "action" && (
              <>
                <button
                  type="button"
                  className={PRIMARY}
                  onClick={() =>
                    toast("Conversation archived", {
                      description: "Moved out of your inbox.",
                      action: { label: "Undo", onClick: () => toast.success("Restored to your inbox") },
                      cancel: { label: "Dismiss" },
                    })
                  }
                >
                  Archive conversation
                </button>
                <button
                  type="button"
                  className={WELL}
                  onClick={() =>
                    toast.error("report-q3.pdf moved to trash", {
                      description: "Deleted for good in 30 days.",
                      action: { label: "Undo", onClick: () => toast.success("report-q3.pdf restored") },
                    })
                  }
                >
                  Delete file
                </button>
              </>
            )}

            {example === "promise" && (
              <>
                <button
                  type="button"
                  className={PRIMARY}
                  onClick={() =>
                    toast.promise(new Promise<number>((resolve) => setTimeout(() => resolve(1284), 2200)), {
                      loading: "Exporting report…",
                      success: (rows) => `Exported ${rows.toLocaleString()} rows`,
                      error: "Export failed",
                    })
                  }
                >
                  Export report
                </button>
                <button
                  type="button"
                  className={WELL}
                  onClick={() =>
                    toast
                      .promise(new Promise<void>((_, reject) => setTimeout(() => reject(new Error("offline")), 1800)), {
                        loading: "Publishing changes…",
                        success: "Published",
                        error: "Could not publish. Check your connection.",
                      })
                      .catch(() => {})
                  }
                >
                  Publish (fails)
                </button>
              </>
            )}

            {example === "rich" && (
              <button
                type="button"
                className={PRIMARY}
                onClick={() =>
                  toast("Maya Chen commented on Roadmap", {
                    icon: person,
                    description: "“Can we ship the billing fix before Friday?”",
                    meta: "now",
                    action: { label: "Reply" },
                    cancel: { label: "Mute" },
                  })
                }
              >
                Simulate a comment
              </button>
            )}

            {example === "collapsed" && (
              <button
                type="button"
                className={PRIMARY}
                onClick={() => toast.success("File uploaded", { description: "design-system.fig" })}
              >
                Upload a file
              </button>
            )}

            {example === "position" && (
              <PillPicker
                label="Toast position"
                value={activePosition}
                options={POSITIONS}
                columns={3}
                onChange={(value) => {
                  toast.clear();
                  setActivePosition(value);
                  setTimeout(() => toast("Notifications live here", { description: `Anchored to ${value}.`, duration: Infinity }), 80);
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
