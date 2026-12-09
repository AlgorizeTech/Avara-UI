---
title: "Shadcn Tooltip"
description: "Shadcn Tooltip. A calm, blurred hover and focus hint: a white card or a dark pill with a title, a description and key chips."
url: https://avaraui.com/docs/nextjs/tooltip
---

# Shadcn Tooltip

A calm, blurred hover and focus hint: a white card or a dark pill with a title, a description and key chips, that glides from one trigger to the next.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/tooltip.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/tooltip
```

## Editor toolbar

Icon buttons with a label, a hint and their shortcut. One pill follows the pointer; the tooltip glides between buttons.

- Pass `shortcut=["⌘", "B"]` to show key chips beside the title.
- Wrap `TooltipProvider` around the group so the next tooltip opens at once and glides over from the last.

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/custom/blocks/TooltipBlock";
import {
  BoldIcon,
  CodeIcon,
  ItalicIcon,
  LinkIcon,
  UnderlineIcon,
} from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";

export default function Toolbar() {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const tools = [
    { label: "Bold", hint: "Make the selection heavier", keys: ["⌘", "B"], Icon: BoldIcon },
    { label: "Italic", hint: "Slant the selection", keys: ["⌘", "I"], Icon: ItalicIcon },
    { label: "Underline", hint: "Draw a line under it", keys: ["⌘", "U"], Icon: UnderlineIcon },
    { label: "Link", hint: "Attach a URL to the text", keys: ["⌘", "K"], Icon: LinkIcon },
    { label: "Code", hint: "Set it in monospace", keys: ["⌘", "E"], Icon: CodeIcon },
  ];

  return (
    <TooltipProvider>
      <div
        {...containerProps}
        className="relative flex items-center gap-0.5 rounded-full bg-card p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        {tools.map(({ label, hint, keys, Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <button
                type="button"
                data-pill
                aria-label={label}
                className="relative z-10 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-10"
              >
                <Icon className="size-4 sm:size-[18px]" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" title={label} description={hint} shortcut={keys} />
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
```

## Team presence

Faces with their name, role and status on hover.

- Use `showArrow` for a pointer toward a small target such as a face.
- `title / description` give a bold name over a muted line.

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/custom/blocks/TooltipBlock";
import {

} from "@/components/custom/ui/animated-icons";

export default function Team() {
  const people = [
    { name: "Amara Okafor", role: "Design lead", hue: 25, status: "Online now" },
    { name: "Jonas Weber", role: "Frontend engineer", hue: 155, status: "In a meeting" },
    { name: "Priya Nair", role: "Product manager", hue: 285, status: "Online now" },
    { name: "Mateo Silva", role: "Backend engineer", hue: 215, status: "Away" },
  ];

  return (
    <TooltipProvider>
      <div className="flex items-center rounded-full bg-card p-2 pr-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
        <div className="flex items-center">
          {people.map((p) => (
            <Tooltip key={p.name}>
              <TooltipTrigger className="-ml-2 first:ml-0">
                <span
                  className="flex size-9 items-center justify-center rounded-full text-xs font-medium text-white ring-2 ring-card"
                  style={{ background: `oklch(0.62 0.15 ${p.hue})` }}
                >
                  {p.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
              </TooltipTrigger>
              <TooltipContent side="top" showArrow title={p.name} description={`${p.role} · ${p.status}`} />
            </Tooltip>
          ))}
        </div>
        <span className="ml-3 text-xs text-muted-foreground sm:text-sm">4 people editing</span>
      </div>
    </TooltipProvider>
  );
}
```

## App rail

A collapsed sidebar whose labels and go-to keys appear beside each icon.

- Use `variant="inverted"` for the dark pill, with side set to right for a rail on the left edge.

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/custom/blocks/TooltipBlock";
import {
  CalendarIcon,
  HomeIcon,
  InboxIcon,
  SettingsIcon,
} from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";

export default function Dock() {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const items = [
    { label: "Home", keys: ["G", "H"], Icon: HomeIcon },
    { label: "Inbox", keys: ["G", "I"], Icon: InboxIcon },
    { label: "Calendar", keys: ["G", "C"], Icon: CalendarIcon },
    { label: "Settings", keys: ["G", "S"], Icon: SettingsIcon },
  ];

  return (
    <TooltipProvider>
      <div
        {...containerProps}
        className="relative flex flex-col gap-1 rounded-[1.75rem] bg-card p-2 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]"
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
        />
        {items.map(({ label, keys, Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <button
                type="button"
                data-pill
                aria-label={label}
                className="relative z-10 flex size-10 items-center justify-center rounded-[1.25rem] text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-11"
              >
                <Icon className="size-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" variant="inverted" sideOffset={12} title={label} shortcut={keys} />
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}
```

## Field help

An info icon beside a form label explains the field in two lines.

- Use `align="start"` to keep a long tip anchored to the small help icon.

```tsx
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/custom/blocks/TooltipBlock";
import {
  CircleHelpIcon,
} from "@/components/custom/ui/animated-icons";

export default function FieldHelp() {
  const fields = [
    {
      label: "API key",
      value: "sk_live_4f9a…c21e",
      title: "Keep this secret",
      description: "It signs every server request. Rotate it from Settings if it ever leaks.",
    },
    {
      label: "Webhook URL",
      value: "https://acme.dev/hooks/billing",
      title: "Where events are sent",
      description: "We POST a signed JSON payload here within seconds of each event.",
    },
  ];

  return (
    <TooltipProvider>
      <div className="w-full max-w-sm space-y-3 rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] sm:p-5">
        {fields.map((f) => (
          <div key={f.label} className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-medium text-foreground sm:text-sm">{f.label}</label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={`About ${f.label}`}
                    className="flex size-5 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <CircleHelpIcon className="size-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top" align="start" title={f.title} description={f.description} />
              </Tooltip>
            </div>
            <div className="truncate rounded-full bg-[#F7F7F6] px-4 py-2.5 font-mono text-xs text-muted-foreground dark:bg-background/50">
              {f.value}
            </div>
          </div>
        ))}
      </div>
    </TooltipProvider>
  );
}
```

## About Shadcn Tooltip

**What it is.** `Tooltip`, `TooltipTrigger` and `TooltipContent` show a non-interactive hint on hover or keyboard focus. Content is a plain label, or a title with a description, an icon badge and key chips. `TooltipProvider` groups tooltips so the second one opens at once and glides from the first.

**How it is built.** The bubble portals into `document.body`, so `overflow` never clips it, and flips to the opposite side when it has no room. Entrances and exits use the Web Animations API (blur, a short rise from the trigger, then the content cascading in), with no animation library. Colours are theme tokens (`bg-card`, or `bg-foreground` for `variant="inverted"`) lit by a soft shadow, not a border. Reduced motion shows the end state at once.

**When to use it.** Use it for labels on icon-only buttons, shortcut hints and one-line explanations. Text stays at 11px below the `sm` breakpoint and the box never exceeds the viewport. When the panel needs clicks, use [Popover](https://avaraui.com/docs/reactjs/popover).

## For AI agents

**When to use**

- Hover and keyboard-focus hints on icon buttons, rails, avatars and form help icons

**When not to**

- Anything the user must click inside the panel: use [Popover](https://avaraui.com/docs/reactjs/popover)
- Essential information that must show on touch without a tap: put it in the page

**Agent notes**

- Named exports `TooltipProvider`, `Tooltip`, `TooltipTrigger`, `TooltipContent` from `@/components/custom/blocks/TooltipBlock`; wrap a group in `TooltipProvider` for the glide
- Use `<TooltipTrigger asChild>` around a button so the button itself is the anchor and the only tab stop
- `variant` is `default` (white card) or `inverted` (dark pill); ask the user which they want

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `TooltipProvider` | `delayDuration` | `number` | `200` | Milliseconds a first hover waits before opening. |
| `TooltipProvider` | `skipDelayDuration` | `number` | `300` | After one tooltip closes, a neighbour opened within this time shows at once and glides over. |
| `Tooltip` | `delayDuration` | `number` | provider | Overrides the provider's delay for this tooltip. |
| `TooltipTrigger` | `asChild` | `boolean` | `false` | Anchors to the child element instead of a wrapper. |
| `TooltipContent` | `side` | `"top" \| "right" \| "bottom" \| "left"` | `"top"` | Preferred side. It flips when there is no room. |
| `TooltipContent` | `align` | `"start" \| "center" \| "end"` | `"center"` | Alignment along the trigger's edge. |
| `TooltipContent` | `sideOffset` | `number` | `8` | Gap in px from the trigger. |
| `TooltipContent` | `variant` | `"default" \| "inverted"` | `"default"` | White card or dark pill. |
| `TooltipContent` | `title / description / icon` | `ReactNode` | none | A bold line, a muted line and an icon badge. `des` is an alias for `description`. |
| `TooltipContent` | `shortcut` | `string \| string[]` | none | Key chips, such as `["⌘", "K"]`. |
| `TooltipContent` | `showArrow` | `boolean` | `false` | A pointer toward the trigger. |
| `TooltipContent` | `animated` | `boolean` | `true` | Set `false` to skip the blur entrance. |

## Works with other components

- Pair it with icon-only [Button](https://avaraui.com/docs/reactjs/button) and [Toggle](https://avaraui.com/docs/reactjs/toggle) controls.
- Show shortcuts with the [Kbd](https://avaraui.com/docs/reactjs/kbd) block when you need raised keycaps outside a tooltip.
- Use [Popover](https://avaraui.com/docs/reactjs/popover) when users must click inside the floating panel.

## How do I add a tooltip to an icon button?

Wrap the button in `<TooltipTrigger asChild>`, inside a `Tooltip`, and add a `TooltipContent` with a `title`. Give the button an `aria-label`, since the tooltip is a hint and not its name. It opens on hover and on keyboard focus (not on a mouse click).

## How do tooltips glide between neighbouring buttons?

Put them under one `TooltipProvider`. When a tooltip closes and another trigger is entered within `skipDelayDuration` (300 ms), the new one skips the delay and slides in from where the last one sat.

## How do I show a keyboard shortcut?

Pass `shortcut={["⌘", "K"]}` on `TooltipContent`. Each entry becomes a small key chip beside the title. For raised, platform-aware keys elsewhere use the Kbd block.

## Does it work on touch devices?

Touch has no hover, so a tap shows the tooltip for about two seconds and then it steps away. Keep essential information on the page itself.

## How do I change where the tooltip appears?

Set `side` and `align` on `TooltipContent`. If the preferred side has no room, it flips to the opposite one, and the box is kept inside the viewport with the arrow still pointing at the trigger.

---

Live previews and every example: https://avaraui.com/docs/nextjs/tooltip
