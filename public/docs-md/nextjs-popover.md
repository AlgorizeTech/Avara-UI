---
title: "Shadcn Popover"
description: "A soft, lit panel that blurs in from its trigger, with a sliding hover highlight, logo-ready rows and tabs. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/popover
---

# Shadcn Popover

A soft, lit panel that blurs in from its trigger, with a sliding hover highlight, logo-ready rows and tabs.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/popover.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/popover
```

## Account menu

A face, a plan chip and a list of actions. One highlight slides to the row under the pointer.

- `align="end"` on `PopoverContent` lines the panel's right edge up with the trigger.
- `destructive` on `PopoverItem` turns the label red for a destructive action.

```tsx
"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverItem,
  PopoverLabel,
  PopoverList,
  PopoverSeparator,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";
import {
  CreditCardIcon,
  KeyboardIcon,
  LogOutIcon,
  SettingsIcon,
  UserRoundIcon,
} from "@/components/custom/ui/animated-icons";

const PHOTO =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg";

export default function AccountPopover() {
  return (
    <div className="mx-auto flex min-h-[560px] w-full max-w-xl items-start justify-center p-4 pt-10 sm:p-6 sm:pt-10">
      <Popover>
        <PopoverTrigger className="rounded-full">
          <img
            src={PHOTO}
            alt="Open account menu"
            className="size-11 rounded-full object-cover ring-2 ring-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-105"
          />
        </PopoverTrigger>

        <PopoverContent side="bottom" avoidCollisions={false} align="end" className="w-[17.5rem]">
          <PopoverHeader
            leading={
              <img
                src={PHOTO}
                alt=""
                className="size-10 rounded-full object-cover"
              />
            }
            title="Maya Chen"
            description="maya@orbit.co"
            trailing={
              <span className="rounded-full bg-[#F7F7F6] px-2 py-0.5 text-[11px] font-medium text-muted-foreground dark:bg-background/50">
                Pro
              </span>
            }
          />
          <PopoverSeparator />
          <PopoverLabel>Account</PopoverLabel>
          <PopoverList>
            <PopoverItem
              leading={<UserRoundIcon className="size-[18px]" />}
              label="Profile"
              trailing="⌘P"
            />
            <PopoverItem
              leading={<CreditCardIcon className="size-[18px]" />}
              label="Billing"
              trailing="7 of 10 seats"
            />
            <PopoverItem
              leading={<SettingsIcon className="size-[18px]" />}
              label="Settings"
              trailing="⌘,"
            />
            <PopoverItem
              leading={<KeyboardIcon className="size-[18px]" />}
              label="Shortcuts"
              trailing="⌘K"
            />
          </PopoverList>
          <PopoverSeparator />
          <PopoverList>
            <PopoverItem
              destructive
              leading={<LogOutIcon className="size-[18px]" />}
              label="Log out"
            />
          </PopoverList>
        </PopoverContent>
      </Popover>
    </div>
  );
}
```

## Integrations

Brand logos in a row, each with a toggle. The panel stays open while you choose.

- `closeOnSelect={false}` on `PopoverItem` keeps the panel open after a choice.
- `leading` takes any node: a logo, a face or an animated icon.

```tsx
"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverItem,
  PopoverList,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";
import {
  CheckIcon,
  ChevronDownIcon,
  PlusIcon,
} from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const LOGO = (name: string) => `https://svgl.app/library/${name}.svg`;

const APPS = [
  {
    id: "slack",
    name: "Slack",
    note: "Channels and threads",
    logo: LOGO("slack"),
  },
  {
    id: "notion",
    name: "Notion",
    note: "Docs and wikis",
    logo: LOGO("notion"),
  },
  { id: "figma", name: "Figma", note: "Design files", logo: LOGO("figma") },
  {
    id: "drive",
    name: "Google Drive",
    note: "Files and folders",
    logo: LOGO("drive"),
  },
  {
    id: "linear",
    name: "Linear",
    note: "Issues and cycles",
    logo: LOGO("linear"),
  },
];

function Logo({ src }: { src: string }) {
  return (
    <span className="grid size-8 place-items-center rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.2)] sm:size-9">
      <img src={src} alt="" className="size-[18px] sm:size-5" />
    </span>
  );
}

export default function IntegrationsPopover() {
  const [connected, setConnected] = useState<string[]>(["slack", "figma"]);
  const toggle = (id: string) =>
    setConnected((list) =>
      list.includes(id) ? list.filter((x) => x !== id) : [...list, id],
    );

  return (
    <div className="mx-auto flex min-h-[560px] w-full max-w-xl items-start justify-center p-4 pt-10 sm:p-6 sm:pt-10">
      <Popover>
        <PopoverTrigger>
          <span className="flex h-11 items-center gap-2.5 rounded-full bg-card py-1 pl-1.5 pr-4 text-sm font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
            <span className="flex -space-x-2">
              {APPS.slice(0, 3).map((app) => (
                <img
                  key={app.id}
                  src={app.logo}
                  alt=""
                  className="size-8 rounded-full bg-white p-1.5 ring-2 ring-card"
                />
              ))}
            </span>
            Integrations
            <ChevronDownIcon className="size-4 text-muted-foreground" />
          </span>
        </PopoverTrigger>

        <PopoverContent side="bottom" avoidCollisions={false} align="center" className="w-[19rem]">
          <PopoverHeader
            title="Connect your tools"
            description={`${connected.length} of ${APPS.length} connected`}
          />
          <PopoverList>
            {APPS.map((app) => {
              const on = connected.includes(app.id);
              return (
                <PopoverItem
                  key={app.id}
                  closeOnSelect={false}
                  onClick={() => toggle(app.id)}
                  leading={<Logo src={app.logo} />}
                  label={app.name}
                  description={app.note}
                  trailing={
                    <span
                      className={
                        on
                          ? "flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-medium text-primary-foreground"
                          : "flex items-center gap-1 rounded-full bg-[#F7F7F6] px-2.5 py-1 text-[11px] font-medium text-foreground dark:bg-background/50"
                      }
                    >
                      {on ? (
                        <CheckIcon className="size-3" />
                      ) : (
                        <PlusIcon className="size-3" />
                      )}
                      {on ? "On" : "Add"}
                    </span>
                  }
                />
              );
            })}
          </PopoverList>
        </PopoverContent>
      </Popover>
    </div>
  );
}
```

## Notifications with tabs

Tabs inside a popover. One pill slides to the active tab and the list blurs in on every switch.

- `variant="pill"` on `VerticalTabs` is the house tab design, shared with the rest of the library.

```tsx
"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverItem,
  PopoverList,
  PopoverTabs,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";
import { BellIcon } from "@/components/custom/ui/animated-icons";
import { useSwapBlur } from "@/lib/animate";
import { useRef, useState } from "react";

const LOGO = (name: string) => `https://svgl.app/library/${name}.svg`;

type Note = {
  id: string;
  logo: string;
  title: string;
  body: string;
  time: string;
};

const INBOX: Note[] = [
  {
    id: "1",
    logo: LOGO("slack"),
    title: "Daniel mentioned you",
    body: "in #launch: can you review the copy?",
    time: "2m",
  },
  {
    id: "2",
    logo: LOGO("figma"),
    title: "New comment on Onboarding",
    body: "Priya left feedback on frame 4",
    time: "18m",
  },
  {
    id: "3",
    logo: LOGO("linear"),
    title: "AVA-214 moved to Review",
    body: "Assigned to you by Maya",
    time: "1h",
  },
];

const BILLING: Note[] = [
  {
    id: "4",
    logo: LOGO("stripe"),
    title: "Invoice paid",
    body: "Orbit Studio paid $480.00",
    time: "3h",
  },
  {
    id: "5",
    logo: LOGO("stripe"),
    title: "Card expiring",
    body: "Visa ending 4242 expires in 30 days",
    time: "1d",
  },
];

function Logo({ src }: { src: string }) {
  return (
    <span className="grid size-8 place-items-center rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.2)] sm:size-9">
      <img src={src} alt="" className="size-[18px] sm:size-5" />
    </span>
  );
}

const List = ({ notes }: { notes: Note[] }) => (
  <PopoverList data-swap="" className="pt-1">
    {notes.map((n) => (
      <PopoverItem
        key={n.id}
        closeOnSelect={false}
        leading={<Logo src={n.logo} />}
        label={n.title}
        description={n.body}
        trailing={n.time}
      />
    ))}
  </PopoverList>
);

const TABS = [
  { id: "inbox", label: "Inbox" },
  { id: "billing", label: "Billing" },
];

export default function NotificationsPopover() {
  const [tab, setTab] = useState("inbox");
  const body = useRef<HTMLDivElement>(null);
  // The list blurs in each time the tab changes.
  useSwapBlur(body, tab, 0, 1.7);

  return (
    <div className="mx-auto flex min-h-[560px] w-full max-w-xl items-start justify-center p-4 pt-10 sm:p-6 sm:pt-10">
      <Popover>
        <PopoverTrigger className="relative rounded-full">
          <span className="grid size-11 place-items-center rounded-full bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
            <BellIcon className="size-5" />
          </span>
          <span className="absolute right-0.5 top-0.5 flex size-3">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
            <span className="relative inline-flex size-3 rounded-full bg-emerald-500 ring-2 ring-card" />
          </span>
        </PopoverTrigger>

        <PopoverContent side="bottom" avoidCollisions={false} align="end" className="w-[21rem]">
          <PopoverHeader title="Notifications" description="3 new today" />
          <div className="px-2 pb-1">
            <PopoverTabs tabs={TABS} value={tab} onValueChange={setTab} />
          </div>
          <div ref={body}>
            <List notes={tab === "inbox" ? INBOX : BILLING} />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
```

## Placement

Four sides, each flipping to the opposite edge when it runs out of room.

- `side` on `PopoverContent` is the preferred side; `avoidCollisions` flips it near an edge.
- `sideOffset={12}` is the gap in pixels between trigger and panel.

```tsx
"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";

const SIDES = ["top", "right", "bottom", "left"] as const;

export default function PlacementPopover() {
  return (
    <div className="mx-auto flex min-h-[440px] w-full max-w-xl flex-wrap content-center items-center justify-center gap-3 p-4 sm:p-6">
      {SIDES.map((side) => (
        <Popover key={side}>
          <PopoverTrigger className="rounded-full">
            <span className="flex h-10 items-center rounded-full bg-card px-5 text-sm font-medium capitalize text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50">
              {side}
            </span>
          </PopoverTrigger>
          <PopoverContent side={side} sideOffset={12} className="w-56">
            <PopoverHeader
              title={`Opens ${side}`}
              description="Flips if there is no room."
            />
          </PopoverContent>
        </Popover>
      ))}
    </div>
  );
}
```

## About Shadcn Popover

**What it is.** A click-triggered floating panel: `Popover`, `PopoverTrigger` and `PopoverContent`, plus optional parts (`PopoverHeader`, `PopoverLabel`, `PopoverList`, `PopoverItem`, `PopoverTabs`, `PopoverSeparator`, `PopoverFooter`, `PopoverClose`) for menus, pickers and inboxes.

**How it is built.** The root is a box the size of the trigger and the panel sits inside it, placed by CSS, so it follows the trigger when the page scrolls. On open it flips, slides and caps its height to stay on screen (`avoidCollisions`), then blurs in with the Web Animations API (no animation library) and blurs out on close. `PopoverList` and `PopoverTabs` use the shared `useHoverPill` hook. Surfaces use theme tokens and the Tray shadow, with no border, and `prefers-reduced-motion` shows the end state.

**When to use it.** Account menus, quick settings, integration lists and small inboxes. On a phone the type and padding step down so the panel keeps its room. For hover hints use [Tooltip](https://avaraui.com/docs/nextjs/tooltip), for a blocking task use [Dialog](https://avaraui.com/docs/nextjs/dialog).

## For AI agents

**When to use**

- Click-triggered floating panels: account menus, filters, quick settings, small inboxes

**When not to use**

- Hover or focus text hints: use [Tooltip](https://avaraui.com/docs/nextjs/tooltip)
- Blocking confirmations or forms that need focus trapping: use [Dialog](https://avaraui.com/docs/nextjs/dialog)

**Agent notes**

- Named exports from `@/components/custom/blocks/PopoverBlock`: `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverHeader`, `PopoverLabel`, `PopoverList`, `PopoverItem`, `PopoverTabs`, `PopoverSeparator`, `PopoverFooter`, `PopoverClose`
- Put `PopoverItem`s inside a `PopoverList` to get the sliding hover highlight; `leading` takes a logo, face or icon
- `PopoverTabs` is a panel-less switch: keep the active id in state and render the content under it
- Uncontrolled by default; pass `open` and `onOpenChange` to control it
- `PopoverTrigger` renders its own `div`; nest your element inside it (`asChild` is not implemented)

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Popover` | `open` | `boolean` | `undefined` | Controlled open state. Pair it with `onOpenChange`. |
| `Popover` | `defaultOpen` | `boolean` | `false` | Initial state when uncontrolled. |
| `Popover` | `onOpenChange` | `(open: boolean) => void` | `undefined` | Fires on a trigger click, an outside press, `Escape` and an item with `closeOnSelect`. |
| `PopoverHeader` | `title / description` | `ReactNode` | `-` | The heading lines. `leading` and `trailing` take a logo, face or chip. |
| `PopoverItem` | `label / description` | `ReactNode` | `-` | The row text. `leading` takes a logo, face or icon; `trailing` a shortcut, count or chip. |
| `PopoverItem` | `closeOnSelect` | `boolean` | `true` | Close the popover after the item is chosen. Call `preventDefault()` in `onClick` to keep it open for one press. |
| `PopoverItem` | `destructive` | `boolean` | `false` | Red label for a destructive action. |
| `PopoverTabs` | `tabs / value / onValueChange` | `{"{ id, label }[]"} / string / (id) => void` | `-` | A controlled, panel-less switch with one sliding pill. Render the content under it, keyed on `value`. |
| `PopoverContent` | `side` | `"top" \| "bottom" \| "left" \| "right"` | `"bottom"` | The preferred side of the trigger to render the popover content. |
| `PopoverContent` | `align` | `"start" \| "center" \| "end"` | `"center"` | The preferred alignment against the chosen side. For example, `side="bottom" align="start"` aligns the left edge of the popover with the left edge of the trigger. |
| `PopoverContent` | `sideOffset` | `number` | `8` | The distance (in pixels) to render the popover away from the trigger element. |
| `PopoverContent` | `avoidCollisions` | `boolean` | `true` | Flips the panel to the opposite side and shifts it back into view when the preferred placement would overflow the viewport — this is what keeps `side="left" / "right"` and `align="start" / "end"` from being cropped on phones. Set to `false` to pin the panel to `side`/ `align` regardless. |
| `PopoverContent` | `collisionPadding` | `number` | `8` | Minimum gap (in pixels) kept between the panel and the viewport edges when `avoidCollisions` is on. |
| All Components | `className` | `string` | `undefined` | Standard Tailwind CSS overrides. By default, `PopoverContent` has a fixed width (`w-72`), which you can easily override here. |

## Works with other components

- Pair `Popover` with [Button](https://avaraui.com/docs/nextjs/button) triggers and [Color Picker](https://avaraui.com/docs/nextjs/color-picker) or [Date Picker](https://avaraui.com/docs/nextjs/date-picker) panels.
- Use [Context Menu](https://avaraui.com/docs/nextjs/context-menu) for right-click menus instead of left-click popovers.

## Why does the panel stay put when the page scrolls?

The panel is not portalled to `document.body` or placed from page coordinates. `Popover` is a box exactly the size of the trigger and `PopoverContent` is positioned inside it with CSS, so it moves with the trigger. Placement is measured once on open and again on window resize. The trade-off: an ancestor with `overflow: hidden` around the trigger will clip the panel, so keep the popover outside such containers.

## How do I control the Popover open state?

Pass `open` and `onOpenChange` to `Popover`. Without them it keeps its own state: it toggles on a trigger click, `Enter` or `Space` (`ArrowDown` opens it), and closes on an outside `pointerdown`, on `Escape`, or when a `PopoverItem` with `closeOnSelect` is chosen.

## How do I get the sliding highlight on my own rows?

Put `PopoverItem`s inside a `PopoverList`. The list wraps `useHoverPill` from `@/lib/animate`, so one pill slides to the row under the pointer or keyboard focus. Plain markup inside `PopoverContent` works too, but gets no highlight.

## How do I put a brand logo in a row?

Pass an `<img>` (or any node) to `leading` on `PopoverItem` or `PopoverHeader`. The integrations example sets a white round badge around an SVG from a logo library, which keeps dark logos readable in dark mode.

## How do I stop PopoverContent from flipping or moving on small screens?

Pass `avoidCollisions={false}` to pin the panel to `side` and `align`, which also turns off viewport clamping and height capping. By default it flips to the opposite side when there is more room there, drops to above or below the trigger when neither horizontal side fits, slides back inside the screen, and scrolls if still too tall.

## Is Popover keyboard accessible?

Mostly. `PopoverTrigger` is a `div` with `role="button"`, `tabIndex={0}`, `aria-haspopup="dialog"` and `aria-expanded`, and opens with `Enter` or `Space`. The panel has `role="dialog"`, takes focus when it opens, returns focus to the trigger when it closes and closes on `Escape`; `ArrowUp`, `ArrowDown`, `Home` and `End` move between `PopoverItem`s. Focus is not trapped, so use [Dialog](https://avaraui.com/docs/nextjs/dialog) for modal tasks.

---

Live previews and every example: https://avaraui.com/docs/nextjs/popover
