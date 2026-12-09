---
title: "Shadcn Toggle"
description: "A two-state pressed button (`Toggle`) in soft and solid looks, with logo support and a blurred check. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/toggle
---

# Shadcn Toggle

A two-state pressed button (`Toggle`) in soft and solid looks, with logo support and a blurred check.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/toggle.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/toggle
```

## Save

A save button on an article row. The label and the bookmark follow the state.

- Control `pressed` with `onPressedChange` to swap the label.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BookmarkIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

export default function SaveArticle() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-sm items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-foreground">Designing calm interfaces</p>
          <p className="text-xs text-muted-foreground">6 min read</p>
        </div>
        <Toggle pressed={saved} onPressedChange={setSaved}>
          <BookmarkIcon />
          {saved ? "Saved" : "Save"}
        </Toggle>
      </div>
    </div>
  );
}
```

## Call controls

Mute, camera and share on a video call. Muted and camera-off take the solid look.

- Use `variant="solid"` for states that should stand out, such as muted.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { MicIcon, MicOffIcon, ScreenShareIcon, VideoIcon, VideoOffIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

export default function CallControls() {
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [sharing, setSharing] = useState(false);

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <Toggle variant="solid" pressed={muted} onPressedChange={setMuted}>
          {muted ? <MicOffIcon /> : <MicIcon />}
          {muted ? "Muted" : "Mute"}
        </Toggle>
        <Toggle variant="solid" pressed={cameraOff} onPressedChange={setCameraOff}>
          {cameraOff ? <VideoOffIcon /> : <VideoIcon />}
          {cameraOff ? "Camera off" : "Camera"}
        </Toggle>
        <Toggle pressed={sharing} onPressedChange={setSharing}>
          <ScreenShareIcon />
          {sharing ? "Sharing" : "Share"}
        </Toggle>
      </div>
    </div>
  );
}
```

## Formatting

Square icon toggles for an editor toolbar.

- Set `iconOnly` and give each toggle an `aria-label`.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BoldIcon, ItalicIcon, UnderlineIcon } from "@/components/custom/ui/animated-icons";

export default function FormattingToggles() {

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex items-center justify-center gap-2">
        <Toggle iconOnly aria-label="Bold" defaultPressed>
          <BoldIcon />
        </Toggle>
        <Toggle iconOnly aria-label="Italic">
          <ItalicIcon />
        </Toggle>
        <Toggle iconOnly aria-label="Underline">
          <UnderlineIcon />
        </Toggle>
      </div>
    </div>
  );
}
```

## Notifications

Settings where each channel is on or off. A check blurs in when pressed.

- Add `indicator` so the on state does not rely on colour alone.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BellIcon, MailIcon, SmartphoneIcon } from "@/components/custom/ui/animated-icons";

export default function NotifyMeBy() {

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-sm flex-col gap-3">
        <p className="text-sm font-medium text-foreground">Notify me by</p>
        <div className="flex flex-wrap gap-2">
          <Toggle indicator defaultPressed>
            <MailIcon />
            Email
          </Toggle>
          <Toggle indicator defaultPressed>
            <BellIcon />
            Push
          </Toggle>
          <Toggle indicator>
            <SmartphoneIcon />
            SMS
          </Toggle>
        </div>
      </div>
    </div>
  );
}
```

## Integrations

Logo toggles for connecting tools, in the solid look.

- Pass `BrandMark` (or any SVG) as the first child. It stays grey until pressed.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";

export default function ConnectedTools() {

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex w-full max-w-md flex-col gap-3">
        <p className="text-sm font-medium text-foreground">Connected tools</p>
        <div className="flex flex-wrap gap-2">
          <Toggle variant="solid" indicator defaultPressed>
            <BrandMark name="react" />
            React
          </Toggle>
          <Toggle variant="solid" indicator defaultPressed>
            <BrandMark name="typescript" />
            TypeScript
          </Toggle>
          <Toggle variant="solid" indicator>
            <BrandMark name="tailwind" />
            Tailwind
          </Toggle>
        </div>
      </div>
    </div>
  );
}
```

## Sizes

Three heights; text shrinks on phones.

- Use `size` to set height and padding.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BellIcon } from "@/components/custom/ui/animated-icons";

export default function ToggleSizes() {

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <Toggle size="sm" indicator defaultPressed>
          <BellIcon />
          Small
        </Toggle>
        <Toggle size="md" indicator defaultPressed>
          <BellIcon />
          Medium
        </Toggle>
        <Toggle size="lg" indicator defaultPressed>
          <BellIcon />
          Large
        </Toggle>
      </div>
    </div>
  );
}
```

## Disabled

A disabled toggle keeps its state, faded.

- Set `disabled` to lock it.

```tsx
"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { MailIcon, SmartphoneIcon } from "@/components/custom/ui/animated-icons";

export default function LockedToggles() {

  return (
    <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
        <Toggle indicator disabled defaultPressed>
          <MailIcon />
          Email
        </Toggle>
        <Toggle indicator disabled>
          <SmartphoneIcon />
          SMS
        </Toggle>
      </div>
    </div>
  );
}
```

## About Shadcn Toggle

**What it is.** A two-state button with `aria-pressed`, in a soft tinted look and a solid accent look, with an optional animated check.

**How it is built.** One button and a lookup table of skins. State changes run as CSS transitions on the Soft settle curve (500 ms), with a blur on the check. It imports the check from `ui-animated-icons`, uses theme tokens only, and honours `prefers-reduced-motion`.

**When to use it.** Stack and feature pickers, mute and pin controls, and any independent on/off option. Logos work better than icons when the option is a product or brand.

## For AI agents

**When to use**

- Independent on/off options: features, filters, pins
- Logo or brand pickers where each option is separate

**When not to use**

- Options that share one value: use [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group)
- A one-off action: use [Button](https://avaraui.com/docs/nextjs/button)

**Agent notes**

- Import `{ Toggle }` from `@/components/custom/blocks/ToggleBlock`.
- Icon-only toggles need `iconOnly` and an `aria-label`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Toggle` `pressed / defaultPressed` | `boolean` | `false` | Controlled or starting state. |
| `Toggle` `onPressedChange` | `(pressed: boolean) => void` | `undefined` | Called with the new state. |
| `Toggle` `variant` | `"soft" \| "solid"` | `"soft"` | Pressed look: an accent tint, or a full accent fill. |
| `Toggle` `size` | `"sm" \| "md" \| "lg"` | `"md"` | Height and padding. Text is smaller on phones. |
| `Toggle` `indicator` | `boolean` | `false` | A check blurs in beside the label while pressed. |
| `Toggle` `iconOnly` | `boolean` | `false` | Squares the toggle for one logo or icon. Add an `aria-label`. |

## Works with other components

- Upgrade to [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group) when toggles need coordinated single or multiple selection.
- Pair icon-only `Toggle` controls with [Tooltip](https://avaraui.com/docs/nextjs/tooltip).
- Use [Button](https://avaraui.com/docs/nextjs/button) for one-off actions.

## How do I make a toggle button with pressed state in React?

Render `Toggle` and let it manage itself (`defaultPressed`) or control it with `pressed` and `onPressedChange`. It keeps `aria-pressed` and `data-state` in sync.

## What does the indicator do?

With `indicator`, a check draws in and the toggle widens over 500 ms with a blur, so the on state is clear without relying on colour alone.

## Which variants and sizes exist?

`variant` is `soft` (default) or `solid`, and `size` is `sm`, `md` or `lg`. The old `default`, `outline` and `ghost` variants were removed.

## How do I label an icon-only Toggle?

Set `iconOnly` and add an `aria-label`. A logo passed as a direct-child SVG is faded and grey until the toggle is pressed.

## Should I use Toggle or ToggleGroup?

Use `Toggle` for independent on/off states. Use [Toggle Group](https://avaraui.com/docs/nextjs/toggle-group) when options share one value.

---

Live previews and every example: https://avaraui.com/docs/nextjs/toggle
