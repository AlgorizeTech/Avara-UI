---
title: "Shadcn Sonner Toast"
description: "Stacked, blur-soft toasts you fire from anywhere: mount `<Toaster />` once, call `toast()` from any file, no provider. Free shadcn/ui Sonner Toast component."
url: https://avaraui.com/docs/nextjs/sonner
---

# Shadcn Sonner Toast

Stacked, blur-soft toasts you fire from anywhere: mount `<Toaster />` once, call `toast()` from any file, no provider.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/sonner.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/sonner
```

## Sonner

Mount `<Toaster />` once, then call `toast()` from anywhere. New toasts stack on top and the stack stays open.

- `expand` keeps every toast in full, newest on top. `meta` adds a small timestamp and `description` a second line.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const notifications = [
  () => toast.success("Payment received", { description: "$480.00 from Northwind Ltd.", meta: "now" }),
  () => toast("Sam Rivera joined the workspace", { description: "Invited by you 2 days ago.", meta: "now" }),
  () => toast.warning("Storage almost full", { description: "You have used 92% of your 10 GB plan." }),
  () => toast.info("New version available", { description: "Reload to get v2.4 with faster search." }),
];

export default function Notifications() {
  const next = useRef(0);

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast.info("Deploy finished", { ...keep, description: "web-app@4f2a9c1 is live in production.", meta: "12m" }),
      () =>
        toast("Maya Chen mentioned you", {
          ...keep,
          icon: <img src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" alt="" className="size-full object-cover" />,
          description: "“Can you review the pricing copy before noon?”",
          meta: "5m",
          action: { label: "Reply" },
        }),
      () => toast.success("Payment received", { ...keep, description: "$2,400.00 from Acme Inc. landed in your balance.", meta: "2m" }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      {/* Mount <Toaster /> once, at the root of your app. */}
      <Toaster expand />

      <button className={PRIMARY} onClick={() => notifications[next.current++ % notifications.length]()}>
        New notification
      </button>
    </>
  );
}
```

## Types

Status toasts for the moments every product has: saved, failed, nearly full, heads-up, working.

- Use `toast.success` `error`, `warning`, `info` and `loading` for the matching icon and colour. They take the same arguments as `toast()`.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";

const WELL =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-[13px] font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70 sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const Dot = ({ className }: { className: string }) => (
  <span aria-hidden className={"size-2 rounded-full " + className} />
);

export default function ToastTypes() {
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast.warning("Storage almost full", { ...keep, description: "You have used 92% of your 10 GB plan." }),
      () => toast.error("Payment failed", { ...keep, description: "Your card was declined. Try another payment method." }),
      () => toast.success("Changes saved", { ...keep, description: "Your profile is up to date." }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <Toaster expand />

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button className={WELL} onClick={() => toast.success("Changes saved", { description: "Your profile is up to date." })}>
          <Dot className="bg-emerald-500" />
          Success
        </button>
        <button className={WELL} onClick={() => toast.error("Payment failed", { description: "Your card was declined. Try another payment method." })}>
          <Dot className="bg-red-500" />
          Error
        </button>
        <button className={WELL} onClick={() => toast.warning("Storage almost full", { description: "You have used 92% of your 10 GB plan." })}>
          <Dot className="bg-amber-500" />
          Warning
        </button>
        <button className={WELL} onClick={() => toast.info("Scheduled maintenance", { description: "Sunday 02:00 UTC, about 15 minutes." })}>
          <Dot className="bg-blue-500" />
          Info
        </button>
        <button className={WELL} onClick={() => toast.loading("Syncing workspace…", { duration: 3000 })}>
          <Dot className="bg-muted-foreground" />
          Loading
        </button>
      </div>
    </>
  );
}
```

## Actions

Undo and dismiss buttons that slide a soft highlight between them as you hover.

- Pass `action` and `cancel` as `{ label, onClick }`. Either click runs your handler and dismisses the toast.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const WELL =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-[13px] font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70 sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function UndoToasts() {
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast("Invite sent to sam@acme.com", { ...keep, description: "They have 7 days to accept.", cancel: { label: "Revoke" } }),
      () => toast("Conversation archived", { ...keep, description: "Moved out of your inbox.", action: { label: "Undo" }, cancel: { label: "Dismiss" } }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <Toaster expand />

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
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
          className={WELL}
          onClick={() =>
            toast.error("report-q3.pdf moved to trash", {
              description: "It will be deleted permanently in 30 days.",
              action: { label: "Undo", onClick: () => toast.success("report-q3.pdf restored") },
            })
          }
        >
          Delete file
        </button>
      </div>
    </>
  );
}
```

## Promise

One toast follows a request from working to done or failed, changing in place.

- `toast.promise` shows a loading toast, then turns it into the success or error message. It returns your promise, so you can still `await` it.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const WELL =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-[13px] font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70 sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function ExportReport() {
  useEffect(() => {
    const timer = setTimeout(
      () => toast.success("Report exported", { duration: Infinity, description: "q3-revenue.csv is in your downloads." }),
      150,
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Toaster expand />

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          className={PRIMARY}
          onClick={() =>
            toast.promise(new Promise<number>((resolve) => setTimeout(() => resolve(1284), 2200)), {
              loading: "Exporting report…",
              success: (rows) => "Exported " + rows.toLocaleString() + " rows",
              error: "Export failed",
            })
          }
        >
          Export report
        </button>
        <button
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
      </div>
    </>
  );
}
```

## Rich notifications

Messages from people: an avatar, a timestamp and two buttons.

- `icon` takes any node (an avatar, a logo) and replaces the status icon.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const person = <img src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" alt="" className="size-full object-cover" />;

export default function CommentAlerts() {
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () =>
        toast("Jordan Lee shared a file", {
          ...keep,
          icon: person,
          description: "Brand-guidelines-v4.pdf · 12 MB",
          meta: "1h",
          action: { label: "Open" },
          cancel: { label: "Later" },
        }),
      () =>
        toast("Maya Chen commented on Roadmap", {
          ...keep,
          icon: person,
          description: "“Can we ship the billing fix before Friday?”",
          meta: "now",
          action: { label: "Reply" },
          cancel: { label: "Mute" },
        }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      <Toaster expand />

      <button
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
    </>
  );
}
```

## Collapsed stack

The default pile: older toasts recede behind the newest and fan out when you hover, focus or tap.

- Leave `expand` off to save space. The countdown pauses while the pile is open.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

export default function UploadQueue() {
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast.success("File uploaded", { ...keep, description: "notes.md" }),
      () => toast.success("File uploaded", { ...keep, description: "invoice-114.pdf" }),
      () => toast.success("File uploaded", { ...keep, description: "report-q3.pdf" }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <>
      {/* Without "expand", the toasts pile up and fan out on hover, focus or tap. */}
      <Toaster />

      <button className={PRIMARY} onClick={() => toast.success("File uploaded", { description: "design-system.fig" })}>
        Upload a file
      </button>
    </>
  );
}
```

## Variants

Three skins of the same toast. Glass is made for imagery, solid is inverted.

- `variant` is `default`, `glass` or `solid`.

```tsx
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Toaster, type ToasterProps } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";
import { useHoverPill } from "@/lib/animate";

type Variant = NonNullable<ToasterProps["variant"]>;

const VARIANTS: { value: Variant; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "glass", label: "Glass" },
  { value: "solid", label: "Solid" },
];

/** One pill glides to the chosen option; a fainter one follows the pointer. */
function PillPicker<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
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
      style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
      className="relative grid w-full max-w-md gap-1 rounded-[1.25rem] bg-[#F7F7F6] p-1.5 dark:bg-background/50"
    >
      <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0" />
      {pill && (
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[transform,width,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ width: pill.w, height: pill.h, transform: "translate(" + pill.x + "px, " + pill.y + "px)" }}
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
          className={
            "relative z-10 h-10 cursor-pointer rounded-2xl px-2 text-xs font-medium transition-colors duration-500 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:text-sm " +
            (value === option.value ? "text-foreground" : "text-muted-foreground hover:text-foreground")
          }
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function ToastLooks() {
  const [variant, setVariant] = useState<Variant>("default");

  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast.info("Deploy finished", { ...keep, description: "web-app@4f2a9c1 is live in production." }),
      () => toast.success("Payment received", { ...keep, description: "$2,400.00 from Acme Inc." }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="rounded-[1.75rem] bg-gradient-to-br from-indigo-400/30 via-fuchsia-300/20 to-amber-200/30 p-6">
      <Toaster expand variant={variant} />

      <PillPicker label="Toast variant" value={variant} options={VARIANTS} onChange={setVariant} />
    </div>
  );
}
```

## Position

Anchor the stack to any of the six edges.

- `position` runs from `top-left` to `bottom-right`. Toasts enter from the side they are anchored to.

```tsx
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Toaster, type ToasterProps } from "@/components/custom/blocks/SonnerBlock";
import { toast } from "@/components/custom/blocks/sonner-store";
import { useHoverPill } from "@/lib/animate";

type Position = NonNullable<ToasterProps["position"]>;

const POSITIONS: { value: Position; label: string }[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

/** One pill glides to the chosen option; a fainter one follows the pointer. */
function PillPicker<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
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
      style={{ gridTemplateColumns: "repeat(3, minmax(0, 1fr))" }}
      className="relative grid w-full max-w-md gap-1 rounded-[1.25rem] bg-[#F7F7F6] p-1.5 dark:bg-background/50"
    >
      <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0" />
      {pill && (
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[transform,width,height] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ width: pill.w, height: pill.h, transform: "translate(" + pill.x + "px, " + pill.y + "px)" }}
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
          className={
            "relative z-10 h-10 cursor-pointer rounded-2xl px-2 text-xs font-medium transition-colors duration-500 outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:text-sm " +
            (value === option.value ? "text-foreground" : "text-muted-foreground hover:text-foreground")
          }
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export default function ToastCorner() {
  const [position, setPosition] = useState<Position>("bottom-right");

  useEffect(() => {
    const timer = setTimeout(
      () => toast("Notifications live here", { duration: Infinity, description: "Pick a corner below." }),
      150,
    );
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <Toaster expand position={position} />

      <PillPicker
        label="Toast position"
        value={position}
        options={POSITIONS}
        onChange={(value) => {
          toast.clear();
          setPosition(value);
          setTimeout(() => toast("Notifications live here", { description: "Anchored to " + value + ".", duration: Infinity }), 80);
        }}
      />
    </>
  );
}
```

## About Shadcn Sonner Toast

**What it is.** `SonnerBlock` gives you `<Toaster />` and an imperative `toast()` with `success`, `error`, `warning`, `info`, `loading` and `promise`, plus `action` and `cancel` buttons, an `icon` slot for avatars, a `meta` timestamp, three `variant` skins and six positions.

**How it is built.** A module-level store (`sonner-store`) holds the toasts and `<Toaster />` subscribes to it, so `toast()` works from any file with no provider. The card, the stack and the motion come from the shared `toast-stack` UI file, which also powers [Toast](https://avaraui.com/docs/nextjs/toast). It uses theme tokens, the animated icon set and the Web Animations API (no animation library). Every part of a toast blurs in one after another, a thin ring around the close button counts down the timer, swiping sideways dismisses on touch, and reduced motion shows the end state.

**When to use it.** Use Sonner when you want to fire notifications from event handlers, data helpers or server-action callbacks without threading a provider. Hover, keyboard focus and tap fan the stack out and pause the timers; `expand` keeps it open. If you want provider-scoped toasts through a hook, use [Toast](https://avaraui.com/docs/nextjs/toast).

## For AI agents

**When to use**

- Imperative `toast()`, `toast.promise()` and `toast.success()` notifications without a React Context provider
- Stacked corner notifications with Undo or Reply buttons, avatars and loading-to-result updates

**When not to use**

- Provider-scoped toasts called through a hook, use [Toast](https://avaraui.com/docs/nextjs/toast)
- Persistent inline page banners, use [Alert](https://avaraui.com/docs/nextjs/alert)

**Agent notes**

- Import `Toaster` from `@/components/custom/blocks/SonnerBlock` and `toast` from `@/components/custom/blocks/sonner-store`; `toast` is not exported from `SonnerBlock`.
- Mount `<Toaster />` once in your layout. `variant` is `default`, `glass` or `solid`; ask the user which look they want. Pass `duration: Infinity` to keep a toast until dismissed.
- `toast()` returns the toast id; pass that `id` back in the options to update the toast in place, `toast.dismiss(id)` removes one and `toast.clear()` removes all.

## Props Reference

| Target | Prop / Argument | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `{row[0]}` | `{row[1]}` | `{row[2]}` | `{row[3]}` | {row[4]} |

## Works with other components

- Pair `toast()` with [Copy Button](https://avaraui.com/docs/nextjs/copy-button), [Table](https://avaraui.com/docs/nextjs/table) batch actions, or [Dialog](https://avaraui.com/docs/nextjs/dialog) submissions.
- Use [Alert](https://avaraui.com/docs/nextjs/alert) instead when a message should remain inline on the page.
- Switch to [Toast](https://avaraui.com/docs/nextjs/toast) if you want a `ToastProvider` and a `useToast` hook.

## Do I need a Provider for Sonner?

No. Mount `<Toaster />` once in your layout and import `toast` from `sonner-store` wherever you need it, including plain helper functions outside React components. The store lives at module level and `<Toaster />` subscribes to it, so there is no context to wrap around your tree.

## How do I keep the Sonner stack expanded or a toast persistent?

Pass `expand` to `<Toaster expand />` and the stack stays open instead of collapsing into a pile. Hover, keyboard focus and a tap on touch open the pile too, and they pause the timers. For a single toast that never auto-dismisses, pass `duration: Infinity` in its options; otherwise the default is 4000 milliseconds.

## How do I show loading, then success or error, in one toast?

Use `toast.promise(promise, { loading, success, error })`. It shows a loading toast, then replaces it in place with the success or error message when the promise settles, and returns your promise so you can still `await` it. For manual control, call `toast.loading("Saving…")`, keep the returned id, and call `toast("Saved", { id, type: "success" })` later.

## How do I add an Undo button to a Sonner toast?

Pass `action: { label: "Undo", onClick }` in the options of `toast()`. Clicking it runs your `onClick` and then dismisses the toast. Add `cancel: { label: "Dismiss" }` for a second button. The two share one soft highlight that slides to whichever one you hover.

## How many toasts can Sonner show at once?

The store keeps the five newest toasts by default and drops older ones; change that with `createToastStore({ limit })`. While the stack is collapsed only the front three are visible, scaled down slightly behind the newest.

## Can I dismiss Sonner toasts by swiping or from code?

On touch, swipe a toast sideways by about 70 pixels to dismiss it. From code, `toast()` and its shorthands return the toast id: pass it to `toast.dismiss(id)` to remove one toast, or call `toast.clear()` to empty the stack.

## How is Sonner different from the Toast component?

They look and animate the same, because both render the shared `toast-stack` file. Sonner is driven by an imperative `toast()` and a module-level store, so it needs no provider. [Toast](https://avaraui.com/docs/nextjs/toast) uses a `ToastProvider` and a `useToast` hook, so its queue lives in React state under that provider.

---

Live previews and every example: https://avaraui.com/docs/nextjs/sonner
