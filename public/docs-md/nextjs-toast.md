---
title: "Shadcn Toast"
description: "A toast notification system with typed variants, action buttons, custom durations and glow, glass, stacked and minimal styles. Free shadcn/ui Toast component."
url: https://avaraui.com/docs/nextjs/toast
---

# Shadcn Toast

Stacked, blur-soft toasts for React: wrap your app in `<ToastProvider>`, then call `toast()` from the `useToast` hook anywhere below it.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/toast.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/toast
```

## Toast

Wrap the app in `ToastProvider`, then call `toast()` from the `useToast` hook. New toasts stack on top and the stack stays open.

- `expand` on the provider keeps every toast in full. `position` and `variant` are set once, on the provider.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { ToastProvider } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function SaveButton() {
  const { toast } = useToast();
  const [saving, setSaving] = useState(false);

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ type: "info", title: "Role updated", description: "Priya Nair is now an admin of Northwind.", meta: "8m", ...keep }),
      () => toast({ type: "success", title: "Settings saved", description: "Your notification preferences were updated.", meta: "2m", ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <button
      disabled={saving}
      className={PRIMARY + " disabled:opacity-60"}
      onClick={() => {
        setSaving(true);
        setTimeout(() => {
          setSaving(false);
          toast({
            type: "success",
            title: "Changes saved",
            description: "Your workspace settings are up to date.",
            meta: "now",
          });
        }, 700);
      }}
    >
      {saving ? "Saving…" : "Save changes"}
    </button>
  );
}

// <ToastProvider> wraps your app once, at the root.
export default function App() {
  return (
    <ToastProvider expand>
      <SaveButton />
    </ToastProvider>
  );
}
```

## Types

Status toasts for the moments every product has: saved, failed, nearly full, heads-up.

- `type` is `success`, `error`, `warning`, `info`, `loading` or `default` and picks the icon and colour.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { ToastProvider } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";

const WELL =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-[13px] font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70 sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const Dot = ({ className }: { className: string }) => (
  <span aria-hidden className={"size-2 rounded-full " + className} />
);

function ToastTypes() {
  const { toast } = useToast();

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan.", ...keep }),
      () => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method.", ...keep }),
      () => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date.", ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button className={WELL} onClick={() => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date." })}>
        <Dot className="bg-emerald-500" />
        Success
      </button>
      <button className={WELL} onClick={() => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method." })}>
        <Dot className="bg-red-500" />
        Error
      </button>
      <button className={WELL} onClick={() => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan." })}>
        <Dot className="bg-amber-500" />
        Warning
      </button>
      <button className={WELL} onClick={() => toast({ type: "info", title: "Scheduled maintenance", description: "Sunday 02:00 UTC, about 15 minutes." })}>
        <Dot className="bg-blue-500" />
        Info
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider expand>
      <ToastTypes />
    </ToastProvider>
  );
}
```

## Actions

Undo and dismiss buttons that slide a soft highlight between them as you hover.

- Pass `action` and `cancel` as `{ label, onClick }`. Either click runs your handler and dismisses the toast.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { ToastProvider } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const WELL =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-[13px] font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70 sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function UndoToasts() {
  const { toast } = useToast();

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ title: "Invite sent to sam@acme.com", description: "They have 7 days to accept.", cancel: { label: "Revoke" }, ...keep }),
      () => toast({ title: "Conversation archived", description: "Moved out of your inbox.", action: { label: "Undo" }, cancel: { label: "Dismiss" }, ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button
        className={PRIMARY}
        onClick={() =>
          toast({
            title: "Conversation archived",
            description: "Moved out of your inbox.",
            action: { label: "Undo", onClick: () => toast({ type: "success", title: "Restored to your inbox" }) },
            cancel: { label: "Dismiss" },
          })
        }
      >
        Archive conversation
      </button>
      <button
        className={WELL}
        onClick={() =>
          toast({
            type: "error",
            title: "report-q3.pdf moved to trash",
            description: "It will be deleted permanently in 30 days.",
            action: { label: "Undo", onClick: () => toast({ type: "success", title: "report-q3.pdf restored" }) },
          })
        }
      >
        Delete file
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider expand>
      <UndoToasts />
    </ToastProvider>
  );
}
```

## Update in place

One toast follows an upload from working to done, changing where it stands.

- `id` is returned by `toast()`. Pass it back in a later call to replace that toast's content instead of adding another.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { ToastProvider } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function UploadButton() {
  const { toast } = useToast();

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ type: "success", title: "Report exported", description: "q3-revenue.csv is in your downloads.", ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <button
      className={PRIMARY}
      onClick={() => {
        // The same id swaps the toast's content where it stands.
        const id = toast({ type: "loading", title: "Uploading design-system.fig", description: "48 MB · about 3 seconds left" });
        setTimeout(() => {
          toast({
            id,
            type: "success",
            title: "design-system.fig uploaded",
            description: "Shared with 6 people in Northwind.",
            action: { label: "Copy link" },
          });
        }, 2400);
      }}
    >
      Upload a file
    </button>
  );
}

export default function App() {
  return (
    <ToastProvider expand>
      <UploadButton />
    </ToastProvider>
  );
}
```

## Collapsed stack

The default pile: older toasts recede behind the newest and fan out when you hover, focus or tap.

- Leave `expand` off to save space. The countdown pauses while the pile is open.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { ToastProvider } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";

const PRIMARY =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-[13px] font-medium text-primary-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-primary/90 active:scale-[0.98] sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function UploadQueue() {
  const { toast } = useToast();
  const count = useRef(0);

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ type: "success", title: "File uploaded", description: "notes.md", ...keep }),
      () => toast({ type: "success", title: "File uploaded", description: "invoice-114.pdf", ...keep }),
      () => toast({ type: "success", title: "File uploaded", description: "report-q3.pdf", ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <button
      className={PRIMARY}
      onClick={() => toast({ type: "success", title: "File uploaded", description: "design-system-" + ++count.current + ".fig" })}
    >
      Upload a file
    </button>
  );
}

export default function App() {
  // Without "expand", the toasts pile up and fan out on hover, focus or tap.
  return (
    <ToastProvider>
      <UploadQueue />
    </ToastProvider>
  );
}
```

## Variants

Three skins of the same toast. Glass is made for imagery, solid is inverted.

- `variant` is `default`, `glass` or `solid`.

```tsx
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ToastProvider, type ToastVariant } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";
import { useHoverPill } from "@/lib/animate";

const VARIANTS: { value: ToastVariant; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "glass", label: "Glass" },
  { value: "solid", label: "Solid" },
];

/** One pill glides to the chosen option; a fainter one follows the pointer. */
function PillPicker({
  value,
  onChange,
}: {
  value: ToastVariant;
  onChange: (value: ToastVariant) => void;
}) {
  const cells = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const { toast } = useToast();

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ type: "info", title: "Deploy finished", description: "web-app@4f2a9c1 is live in production.", ...keep }),
      () => toast({ type: "success", title: "Payment received", description: "$2,400.00 from Acme Inc.", ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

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
      aria-label="Toast variant"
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
      {VARIANTS.map((option) => (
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

export default function App() {
  const [variant, setVariant] = useState<ToastVariant>("default");

  return (
    <div className="rounded-[1.75rem] bg-gradient-to-br from-indigo-400/30 via-fuchsia-300/20 to-amber-200/30 p-6">
      <ToastProvider expand variant={variant}>
        <PillPicker value={variant} onChange={setVariant} />
      </ToastProvider>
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
import { ToastProvider, type ToastPosition } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";
import { useHoverPill } from "@/lib/animate";

const POSITIONS: { value: ToastPosition; label: string }[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

/** One pill glides to the chosen option; a fainter one follows the pointer. */
function PillPicker({
  value,
  onChange,
}: {
  value: ToastPosition;
  onChange: (value: ToastPosition) => void;
}) {
  const cells = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const { toast, clear } = useToast();

  useEffect(() => {
    const timer = setTimeout(
      () => toast({ title: "Notifications live here", description: "Pick a corner below.", duration: Infinity }),
      150,
    );
    return () => clearTimeout(timer);
  }, []);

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
      aria-label="Toast position"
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
      {POSITIONS.map((option) => (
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
          onClick={() => {
            clear();
            onChange(option.value);
            setTimeout(() => toast({ title: "Notifications live here", description: "Anchored to " + option.value + ".", duration: Infinity }), 80);
          }}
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

export default function App() {
  const [position, setPosition] = useState<ToastPosition>("bottom-right");

  return (
    <ToastProvider expand position={position}>
      <PillPicker value={position} onChange={setPosition} />
    </ToastProvider>
  );
}
```

## Glass

The frosted skin over a gradient. It lets the page show through, so it suits imagery and bold backgrounds.

- Set `variant` to `glass` on the provider. Give it something to frost.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { ToastProvider } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";

const WELL =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-[13px] font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70 sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const Dot = ({ className }: { className: string }) => (
  <span aria-hidden className={"size-2 rounded-full " + className} />
);

function ToastTypes() {
  const { toast } = useToast();

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan.", ...keep }),
      () => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method.", ...keep }),
      () => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date.", ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button className={WELL} onClick={() => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date." })}>
        <Dot className="bg-emerald-500" />
        Success
      </button>
      <button className={WELL} onClick={() => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method." })}>
        <Dot className="bg-red-500" />
        Error
      </button>
      <button className={WELL} onClick={() => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan." })}>
        <Dot className="bg-amber-500" />
        Warning
      </button>
      <button className={WELL} onClick={() => toast({ type: "info", title: "Scheduled maintenance", description: "Sunday 02:00 UTC, about 15 minutes." })}>
        <Dot className="bg-blue-500" />
        Info
      </button>
    </div>
  );
}

export default function App() {
  return (
    <div className="rounded-[1.75rem] bg-gradient-to-br from-indigo-400/30 via-fuchsia-300/20 to-amber-200/30 p-6">
      <ToastProvider expand variant="glass">
        <ToastTypes />
      </ToastProvider>
    </div>
  );
}
```

## Solid

An inverted card, dark on light themes and light on dark, for confirmations that must be noticed.

- Set `variant` to `solid` on the provider.

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { ToastProvider } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";

const WELL =
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-[13px] font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70 sm:px-5 sm:text-sm outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const Dot = ({ className }: { className: string }) => (
  <span aria-hidden className={"size-2 rounded-full " + className} />
);

function ToastTypes() {
  const { toast } = useToast();

  // Open already stacked: a few notifications that stay put.
  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan.", ...keep }),
      () => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method.", ...keep }),
      () => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date.", ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-wrap items-center justify-center gap-2">
      <button className={WELL} onClick={() => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date." })}>
        <Dot className="bg-emerald-500" />
        Success
      </button>
      <button className={WELL} onClick={() => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method." })}>
        <Dot className="bg-red-500" />
        Error
      </button>
      <button className={WELL} onClick={() => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan." })}>
        <Dot className="bg-amber-500" />
        Warning
      </button>
      <button className={WELL} onClick={() => toast({ type: "info", title: "Scheduled maintenance", description: "Sunday 02:00 UTC, about 15 minutes." })}>
        <Dot className="bg-blue-500" />
        Info
      </button>
    </div>
  );
}

export default function App() {
  return (
    <ToastProvider expand variant="solid">
      <ToastTypes />
    </ToastProvider>
  );
}
```

## About Shadcn Toast

**What it is.** `ToastProvider` plus the `useToast` hook: `toast()` takes an object with `title`, `description`, `type` (`success`, `error`, `warning`, `info`, `loading`, `default`), `action` and `cancel` buttons, an `icon` slot for avatars, a `meta` timestamp and an `id` for updating a toast in place. Three `variant` skins and six positions are set on the provider.

**How it is built.** The provider keeps the queue in React state and renders the shared `toast-stack` UI file, which also powers [Sonner](https://avaraui.com/docs/nextjs/sonner). It uses theme tokens, the animated icon set and the Web Animations API (no animation library). Every part of a toast blurs in one after another, a thin ring around the close button counts down the timer, hover and focus pause it, swiping sideways dismisses on touch, and reduced motion shows the end state.

**When to use it.** Use Toast when notifications belong to a React tree: a settings form, a dashboard, an app shell. Scope a second provider to a panel with `contained`. To fire toasts from code outside React with no provider, use [Sonner](https://avaraui.com/docs/nextjs/sonner).

## For AI agents

**When to use**

- App-wide notifications called through `useToast()` inside client components
- Stacked notifications with Undo or Reply buttons, avatars and loading-to-result updates, styled `default`, `glass` or `solid`

**When not to use**

- Calling `toast()` outside React components without a provider, use [Sonner](https://avaraui.com/docs/nextjs/sonner)
- Persistent inline page messages, use [Alert](https://avaraui.com/docs/nextjs/alert)

**Agent notes**

- Wrap the root layout in `<ToastProvider>` from `@/components/custom/blocks/ToastBlock` and call `const { toast } = useToast()` from `@/components/custom/blocks/toast-context` inside client components. `variant`, `position`, `expand` and `limit` live on the provider, so ask the user which look they want.
- `toast({ title, ... })` takes one object and returns the toast id; pass `duration: Infinity` to keep it until dismissed and `id` to update it in place.
- `stack`, and the `glow` and `minimal` variants, were removed: the stack is always on (`expand` opens it) and the skins are `default`, `glass` and `solid`.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/toast

**When to use it.** A provider-and-hook notification system with stacked, blur-soft cards, in three skins: a white card, frosted glass and an inverted solid card.

**Gotchas:**

- All three are looks of the one `toast` item: install it once and set `variant` on `ToastProvider`.
- The stack is always on (`expand` keeps it open); it is a prop, not a design.
- Types (`success`, `error`, `warning`, `info`, `loading`), `action` and `cancel` buttons, an `icon` slot and the duration are props on any skin.

### The 3 variants

1. **Default** (`default`): A white card lit by a soft shadow, with a tinted status chip and a countdown ring on the close button.
   - Live: https://avaraui.com/view/toast/default
   - Best for: notifications on a normal light or dark interface; dashboards, settings and admin screens
   - Avoid if: the page behind the toast is a busy photo
   - Traits: white card, soft shadow, status chip
   - Install: `npx shadcn@latest add @avara-ui/toast`
   - Set these props: `{"variant":"default"}`
   - Docs: https://avaraui.com/docs/nextjs/toast#toast
2. **Glass** (`glass`): A frosted translucent card that lets the page show through, for use over imagery or gradients.
   - Live: https://avaraui.com/view/toast/glass
   - Best for: an interface over photography, gradients or video
   - Avoid if: the background is plain and there is nothing to frost
   - Traits: frosted blur, translucent card
   - Install: `npx shadcn@latest add @avara-ui/toast`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/toast#glass
3. **Solid** (`solid`): An inverted card, dark on light themes and light on dark, so the notification stands out.
   - Live: https://avaraui.com/view/toast/solid
   - Best for: a calm interface where a notification must be noticed; confirmations that should feel decisive
   - Avoid if: you want the toast to blend into the page
   - Traits: inverted colours, high contrast
   - Install: `npx shadcn@latest add @avara-ui/toast`
   - Set these props: `{"variant":"solid"}`
   - Docs: https://avaraui.com/docs/nextjs/toast#solid

## Props Reference

| Target | Prop / Argument | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `{row[0]}` | `{row[1]}` | `{row[2]}` | `{row[3]}` | {row[4]} |

## Works with other components

- Pair `toast()` with [Copy Button](https://avaraui.com/docs/nextjs/copy-button), [Table](https://avaraui.com/docs/nextjs/table) batch actions or [Dialog](https://avaraui.com/docs/nextjs/dialog) submissions.
- Use [Alert](https://avaraui.com/docs/nextjs/alert) instead when a message should remain inline on the page.
- Switch to [Sonner](https://avaraui.com/docs/nextjs/sonner) if you want an imperative `toast()` with no provider.

## How do I show a toast notification in React?

Wrap your app in `<ToastProvider>` from `ToastBlock`, then call `const { toast } = useToast()` in any client component below it and run `toast({ type: "success", title: "Saved" })`. Add `description`, `action` or `meta` as needed.

## Why do I need ToastProvider?

The queue lives in React state under the provider, which also renders the stack once at the position you chose. `useToast()` throws outside a provider, so a missing wrapper fails loudly instead of silently dropping toasts. If you would rather call `toast()` from anywhere with no wrapper, use [Sonner](https://avaraui.com/docs/nextjs/sonner).

## How do I make a toast stay open until dismissed?

Pass `duration: Infinity` (or `0`) in the toast. Loading toasts never auto-dismiss on their own. Otherwise the default is 4000 milliseconds, and hovering or focusing the stack pauses every countdown.

## How do I add an Undo button to a toast?

Pass `action: { label: "Undo", onClick }`. Clicking it runs your `onClick` and dismisses the toast. Add `cancel: { label: "Dismiss" }` for a second button; the two share one soft highlight that slides to whichever you hover.

## How do I turn a loading toast into a success message?

`toast()` returns an id. Show `toast({ type: "loading", title: "Uploading…" })`, keep the id, then call `toast({ id, type: "success", title: "Uploaded" })`. The same toast changes where it stands, and its icon, title and buttons blur in again.

## How do I stack toasts and change their style?

Stacking is always on: the newest toast sits in front and older ones recede behind it, then fan out on hover, focus or tap. Set `expand` on the provider to keep them open, `limit` to cap how many are kept, and `variant` to `default`, `glass` or `solid`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/toast
