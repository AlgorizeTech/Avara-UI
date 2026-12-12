---
title: "Shadcn Button"
description: "An animated button with a glowing line that runs around its border, a click ripple, loading states and colours that follow your theme. Free shadcn/ui component."
url: https://avaraui.com/docs/nextjs/button
---

# Shadcn Button

An animated Button component with a spinning conic-gradient border, click ripple physics, 3D press, loading states, and theme-synced variants.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/button
```

## 4-Side Spinning Glowing Line Animated Button

- Feature `variant="outline"` renders a continuous spinning conic-gradient glowing line with solid white/black bg and hover theme fill.

```tsx
import Button from "@/components/custom/blocks/Button";
import { ArrowRightIcon, BellIcon, DownloadIcon } from "@/components/custom/ui/animated-icons";

export default function GlowingBorderButtonDemo() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-wrap items-center justify-center gap-8 py-4">
        {/* 1. Single Conic Spinning Border */}
        <Button variant="outline" iconRight={<ArrowRightIcon />}>
          Spinning Border
        </Button>

        {/* 2. Smooth Aura Beacon Pulse */}
        <Button variant="beacon-radar-pulse" iconRight={<DownloadIcon />}>
          Beacon Pulse
        </Button>

        {/* 3. Glossy Shine Sweep */}
        <Button variant="shine-sweep" iconLeft={<BellIcon />}>
          Shine Sweep
        </Button>
      </div>
    </div>
  );
}
```

## Parameter Control Panel Tiles

White pill tiles with a soft shadow for parameter panels: colour pickers, selects, sliders and toggles.

- Shards Control `variant="shards-control"` renders a white, shadowed control tile supporting `controlType='color' | 'select' | 'slider' | 'toggle'`.
- Effect `effect="sparkle" | "orbit" | "beacon" | "shimmer"` plays when the tile lands on something: a slider reaching full, a toggle switching on, or a new select / colour pick. Any tile can take any effect; the colour tile tints its effect with the picked colour.
- Mode `effectMode="once" | "continuous"` `once` plays a single time per landing; `continuous` loops while the tile stays active and fades out when it no longer is. Override when it counts as active with `effectActive`. Skipped under `prefers-reduced-motion`.

```tsx
"use client";

import { useState } from "react";
import Button, { type ShardsEffectMode } from "@/components/custom/blocks/Button";

const EFFECT_MODES: Record<string, ShardsEffectMode> = {
  "One time": "once",
  Continuous: "continuous",
};

export default function ControlButtonsDemo() {
  const [effectMode, setEffectMode] = useState<ShardsEffectMode>("once");

  return (
    <div className="mx-auto w-full max-w-6xl">
    <div className="grid grid-cols-1 gap-3.5 pb-80 font-sans sm:grid-cols-2 lg:grid-cols-5 xl:gap-4">
      {/* 0. Effect mode picker: one-time plays or continuous loops */}
      <Button
        variant="shards-control"
        controlType="select"
        label="Animation"
        value="One time"
        options={Object.keys(EFFECT_MODES)}
        onValueChange={(label) => setEffectMode(EFFECT_MODES[label])}
        className="sm:col-span-2 lg:col-span-1"
      />

      {/* 1. Color Picker Button - shimmer on every pick, tinted with the colour */}
      <Button
        variant="shards-control"
        controlType="color"
        label="Shards"
        colorHex="#a855f7"
        effect="shimmer"
        effectMode={effectMode}
      />

      {/* 2. Dropdown Select Button - beams orbit the edge on a new pick */}
      <Button
        variant="shards-control"
        controlType="select"
        label="Placement"
        value="Full"
        options={["Full", "Center", "Top", "Bottom"]}
        effect="orbit"
        effectMode={effectMode}
      />

      {/* 3. Range Slider Button - sparkles when dragged to full */}
      <Button
        variant="shards-control"
        controlType="slider"
        label="Scale"
        value={1}
        min={0}
        max={3}
        step={0.1}
        effect="sparkle"
        effectMode={effectMode}
      />

      {/* 4. Toggle Switch Button - beacon pings when switched on */}
      <Button
        variant="shards-control"
        controlType="toggle"
        label="Hold to Gather"
        checked={true}
        effect="beacon"
        effectMode={effectMode}
      />
    </div>
    </div>
  );
}
```

## Interactive Sliding Icon & Text Motion Variants

- Icon Expand `variant="expand-icon"` radial color expansion fills button from icon center.
- Icon Slide `variant="slide-icon"` rounded icon slides out to right while new icon enters from left.
- Icon Loop `variant="slide-icon-loop"` same rounded icon, but the arrow keeps travelling right and re-entering from the left on its own — no hover needed. Holds still under `prefers-reduced-motion`.
- 3D Press `variant="3d"` a raised face over a darker edge and a ground shadow; the face sinks toward the edge on hover and all the way down on press. Colours come from the button accent, black by default.
- Background Wipe `variant="slide-bg"` background wipes horizontally from left to right.
- Text Roll Motion `variant="slide-text" | "slide-text-down" | "slide-text-bounce"` vertical text sliding and hero spring character bounce.

```tsx
import Button from "@/components/custom/blocks/Button";
import {
  ArrowRightIcon,
  CheckIcon,
  DownloadIcon,
  MailIcon,
  PlusIcon,
  SettingsIcon,
  Share2Icon,
  StarIcon,
} from "@/components/custom/ui/animated-icons";

export default function MotionButtonDemo() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="flex flex-col gap-8">
        <section className="w-full">
          <p className="mb-3 text-xs text-muted-foreground">Icon motion</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="expand-icon" iconLeft={<ArrowRightIcon animated={false} />}>
              Radial Expand
            </Button>
            <Button variant="slide-icon" iconRight={<ArrowRightIcon animated={false} />}>
              Sliding Icon
            </Button>
            <Button variant="slide-icon-loop" iconRight={<ArrowRightIcon animated={false} />}>
              Looping Icon
            </Button>
            <Button variant="icon-rotate" iconLeft={<SettingsIcon animated={false} />}>
              Icon Rotate
            </Button>
            <Button variant="icon-bounce" iconRight={<ArrowRightIcon animated={false} />}>
              Icon Bounce
            </Button>
            <Button variant="icon-spin" iconLeft={<SettingsIcon animated={false} />}>
              Icon Spin
            </Button>
          </div>
        </section>

        <section className="w-full">
          <p className="mb-3 text-xs text-muted-foreground">Press and depth</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="3d" iconRight={<ArrowRightIcon />}>
              3D Press
            </Button>
            <Button variant="scale-up" iconRight={<StarIcon />}>
              Scale Pop
            </Button>
            <Button variant="border-expand" iconRight={<CheckIcon />}>
              Border Expand
            </Button>
          </div>
        </section>

        <section className="w-full">
          <p className="mb-3 text-xs text-muted-foreground">Background fills</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="slide-bg" iconRight={<DownloadIcon />}>
              Background Wipe
            </Button>
            <Button variant="slide-bg-top" iconLeft={<MailIcon />}>
              Slide Top
            </Button>
            <Button variant="slide-bg-bottom" iconRight={<ArrowRightIcon />}>
              Slide Bottom
            </Button>
            <Button variant="slide-bg-right" iconLeft={<SettingsIcon />}>
              Slide Right
            </Button>
            <Button variant="skew-slide" iconLeft={<PlusIcon />}>
              Skew Slide
            </Button>
            <Button variant="curtain-reveal" iconRight={<Share2Icon />}>
              Curtain Reveal
            </Button>
            <Button variant="liquid-fill" iconLeft={<MailIcon />}>
              Liquid Fill
            </Button>
          </div>
        </section>

        <section className="w-full">
          <p className="mb-3 text-xs text-muted-foreground">Text roll</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Button variant="slide-text-bounce">Spring Bounce</Button>
            <Button variant="slide-text" iconRight={<ArrowRightIcon animated={false} />}>
              Upward Roll
            </Button>
            <Button variant="slide-text-down" iconLeft={<MailIcon animated={false} />}>
              Downward Roll
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
```

## Icon only

Omit the children and the button collapses to a square icon target. Give it an `aria-label`.

```tsx
import Button from "@/components/custom/blocks/Button";
import {
  SearchIcon,
  BellIcon,
  MailIcon,
  PhoneIcon,
  SettingsIcon,
  PlusIcon,
  MinusIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";

export default function IconOnlyButtonDemo() {
  return (
    <div className="mx-auto w-full max-w-xl">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="inline-flex">
          <Button variant="auth-social" aria-label="Search" iconLeft={<SearchIcon />} />
        </div>
        <div className="inline-flex">
          <Button variant="auth-social" aria-label="Notifications" iconLeft={<BellIcon />} />
        </div>
        <div className="inline-flex">
          <Button variant="auth-social" aria-label="Mail" iconLeft={<MailIcon />} />
        </div>
        <div className="inline-flex">
          <Button variant="auth-social" aria-label="Call" iconLeft={<PhoneIcon />} />
        </div>
        <div className="inline-flex">
          <Button variant="auth-social" aria-label="Settings" iconLeft={<SettingsIcon />} />
        </div>
        <div className="inline-flex">
          <Button variant="auth-social" aria-label="Add" iconLeft={<PlusIcon />} />
        </div>
        <div className="inline-flex">
          <Button variant="auth-social" aria-label="Remove" iconLeft={<MinusIcon />} />
        </div>
        <div className="inline-flex">
          <Button variant="auth-social" aria-label="Close" iconLeft={<XIcon />} />
        </div>
      </div>
    </div>
  );
}
```

## Social login

Brand SVGs from the bundled icon set as leading icons.

```tsx
import Button from "@/components/custom/blocks/Button";
import { MailIcon } from "@/components/custom/ui/animated-icons";
import {
  GoogleIcon,
  GitHubIcon,
  FacebookIcon,
  XIcon2,
  AppleIcon,
  MicrosoftIcon,
  SlackIcon,
  LinkedInIcon,
} from "@/components/custom/blocks/Icons";

export default function SocialButtonDemo() {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <div className="flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<MailIcon />}>
            Login with Email
          </Button>
        </div>
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<GoogleIcon />}>
            Continue with Google
          </Button>
        </div>
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<GitHubIcon />}>
            Continue with GitHub
          </Button>
        </div>
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<FacebookIcon />}>
            Login with Facebook
          </Button>
        </div>
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<XIcon2 />}>
            Login with X
          </Button>
        </div>
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<AppleIcon />}>
            Login with Apple
          </Button>
        </div>
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<MicrosoftIcon />}>
            Login with Microsoft
          </Button>
        </div>
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<SlackIcon />}>
            Login with Slack
          </Button>
        </div>
        <div className="inline-flex w-full sm:w-auto">
          <Button variant="auth-social" className="w-full justify-center sm:w-auto" iconLeft={<LinkedInIcon />}>
            Login with LinkedIn
          </Button>
        </div>
      </div>
    </div>
  );
}
```

## Auth, Glass, Liquid-Glass, Scenic & Ribbon Buttons

Dedicated button surfaces used across Auth Forms (Default, Split, Minimal, Frosted Glass, Liquid Glass, Scenic Onboarding, and Ribbon Drift) — available standalone for any glassmorphic or multi-step UI.

- Auth Social `variant="auth-social"` white card button with a soft shadow, for GitHub/Google social sign-in.
- Frosted Glass Social `variant="glass-social"` soft gray well button with a hover step, for frosted cards.
- Liquid Glass Primary `variant="liquid-glass-primary"` primary refractive glass CTA with specular top highlight and ambient glow.
- Liquid Glass Social `variant="liquid-glass-social"` translucent white/12 refractive glass button with inset highlight for dark/image backdrops.
- Scenic Primary & Secondary `variant="scenic-primary" | "scenic-secondary" | "scenic-option"` pill action, secondary pill, and 52px social/email option buttons from Scenic auth flows.
- Ribbon Drift `variant="ribbon-primary" | "ribbon-social"` full-pill gradient-hover primary CTA and a white social button from Ribbon Drift.

```tsx
import Button from "@/components/custom/blocks/Button";
import { AppleIcon, GitHubIcon, GoogleIcon } from "@/components/custom/blocks/Icons";

export default function AuthAndGlassButtonsDemo() {
  return (
    <div className="mx-auto w-full max-w-4xl">
      <div className="flex flex-wrap items-center justify-center gap-4">
        <div className="inline-flex">
          <Button variant="auth-social" iconLeft={<GitHubIcon />}>
            Auth Social
          </Button>
        </div>
        <div className="inline-flex">
          <Button variant="glass-social" iconLeft={<GoogleIcon />}>
            Glass Social
          </Button>
        </div>
        <div className="inline-flex">
          <Button variant="liquid-glass-primary" showArrow>
            Liquid Glass Primary
          </Button>
        </div>
        <div className="inline-flex">
          <Button variant="liquid-glass-social" iconLeft={<GoogleIcon />}>
            Liquid Glass Social
          </Button>
        </div>
        <div className="inline-flex">
          <Button variant="scenic-primary" showArrow>
            Scenic Primary
          </Button>
        </div>
        <div className="inline-flex">
          <Button variant="scenic-secondary">
            Scenic Secondary
          </Button>
        </div>
        <div className="inline-flex">
          <Button variant="scenic-option" iconLeft={<AppleIcon />}>
            Scenic Option
          </Button>
        </div>
        <div className="inline-flex">
          <Button variant="ribbon-primary" showArrow>
            Ribbon Primary
          </Button>
        </div>
        <div className="inline-flex">
          <Button variant="ribbon-social" iconLeft={<GoogleIcon />}>
            Ribbon Social
          </Button>
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Button

**What it is.** A versatile `Button` component with 20+ visual and motion variants — including a 4-side conic-gradient glowing outline, 3D raised press, sliding icons, vertical text roll, `shards-control` parameter tiles, and auth/glass surfaces. Every button is a pill and is black and white by default.

**How it is built.** Engineered with Tailwind CSS, CSS custom properties (`--btn-primary`, `--btn-primary-foreground`), and GPU-friendly transforms. Continuous animations such as `slide-icon-loop` and `shards-control` effects automatically respect `prefers-reduced-motion`.

**When to use it.** Use `Button` for standard triggers, CTAs, social sign-in buttons, icon-only toolbar actions, and interactive parameter tiles. For async progress, slide-to-confirm, or hold-to-confirm workflows, use [Action Button](https://avaraui.com/docs/nextjs/action-buttons).

**Features.**

- **4-Side Animated Glowing Border**: Conic-gradient spinning line that continuously sweeps around the 4 edges of the button matching Form Engine submitting buttons.
- **Interactive Sliding Icon Physics**: `variant="slide-icon"` provides a rounded background icon on the right that slides out to the right on hover, while a new rounded icon slides in smoothly from the left.
- **Looping Icon Motion**: `variant="slide-icon-loop"` keeps the same rounded icon on the right, but the arrow continuously exits to the right and re-enters from the left inside the circle, without any hover.
- **3D Press**: `variant="3d"` stacks a raised primary face over a darkened edge and a soft ground shadow. Hover lowers the face a step; pressing seats it on the edge, so the click reads as a real push.
- **Vertical Text Roll Animation**: `variant="slide-text"` moves the button text smoothly upwards on hover while another text label rolls up smoothly into position from below.
- **Ripple Click Physics**: Interactive radial ripple expansion on mouse click.

## For AI agents

**When to use**

- Standard actions, form submits, icon-only buttons, and social login triggers
- Animated hover/press buttons (`variant="outline"`, `"3d"`, `"slide-icon"`, `"slide-text"`) or parameter tiles (`variant="shards-control"`)

**When not to use**

- Async progress, slide-to-confirm, or hold-to-confirm buttons — use [Action Button](https://avaraui.com/docs/nextjs/action-buttons)
- One-click clipboard copy with copied confirmation — use [Copy Button](https://avaraui.com/docs/nextjs/copy-button)
- Binary pressed/unpressed state controls — use [Toggle](https://avaraui.com/docs/nextjs/toggle)

**Agent notes**

- Default export: `import Button from "@/components/custom/blocks/Button"`
- Pass `loading` for the built-in spinner and disabled state; omit `children` and pass `iconLeft` for an icon-only square button
- `shards-control` tiles accept `controlType="color" | "select" | "slider" | "toggle"` and `effect="sparkle" | "orbit" | "beacon" | "shimmer"`

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"outline" \| "default" \| "secondary" \| "destructive" \| "ghost" \| "link" \| "slide-icon" \| "slide-icon-loop" \| "slide-text" \| "3d" \| "shards-control" \| "auth-social" \| "glass-social" \| "liquid-glass-primary" \| "liquid-glass-social" \| "scenic-primary" \| "scenic-secondary" \| "scenic-option" \| "ribbon-primary" \| "ribbon-social" \| ...` | `"outline"` | Choose between 4-side border glow, sliding/looping icon, vertical text roll, raised 3D press, parameter control tiles, Auth &amp; Glass surfaces (`"auth-social"`, `"glass-social"`, `"liquid-glass-primary"`, `"liquid-glass-social"`, `"scenic-primary"`, `"scenic-secondary"`, `"scenic-option"`, `"ribbon-primary"`, `"ribbon-social"`). |
| `controlType` | `"color" \| "select" \| "slider" \| "toggle"` | `"select"` | Input type for `variant="shards-control"` (color picker, select dropdown, range slider, or toggle switch). |
| `label` · `value` · `options` | `string \| number \| string[]` | `—` | Label title, active value, and option choices for control tiles. |
| `effect` | `"none" \| "sparkle" \| "orbit" \| "beacon" \| "shimmer"` | `undefined` | Effect a control tile plays when a slider reaches full, a toggle switches on, or a select / colour pick changes. `sparkle` is a floor glow with twinkling specks, `orbit` runs two beams around the edge, `beacon` pings rings outward, `shimmer` wipes a bright band across. Unset keeps the built-in feedback (slider beacon at full, colour burst); `"none"` turns all of it off. |
| `effectMode` | `"once" \| "continuous"` | `"once"` | `once` plays a single time per change; `continuous` loops while the tile is active. |
| `effectActive` | `boolean` | `—` | Forces a `continuous` effect on or off. By default it runs while the slider is full, the toggle is on, or once a select / colour tile has been picked. |
| `size` | `"default" \| "sm" \| "lg"` | `"default"` | Controls the padding and height of the button. |
| `loading` | `boolean` | `false` | If true, replaces the leading icon with a spinner and disables user interaction. |
| `iconLeft` | `React.ReactNode` | `undefined` | Renders an icon or element to the left of the text. |
| `iconRight` | `React.ReactNode` | `undefined` | Renders an icon or element to the right of the text. |
| `showArrow` | `boolean` | `false` | If true, automatically displays an interactive trailing arrow icon (`ArrowRightIcon`) without needing to supply `iconRight`. |

## Works with other components

- Pair `Button` as the trigger inside [Dialog](https://avaraui.com/docs/nextjs/dialog), [Popover](https://avaraui.com/docs/nextjs/popover), or [Drawer](https://avaraui.com/docs/nextjs/drawer).
- Use `variant="auth-social"` or `"glass-social"` inside [Auth Forms](https://avaraui.com/docs/nextjs/auth-forms).

## How do I create an icon-only Button?

Pass your icon via `iconLeft` (or `iconRight`) and omit `children`. When no text children are provided, `Button` automatically collapses into a square icon target.

## How do the shards-control parameter tiles work?

Set `variant="shards-control"` along with `controlType` (`"color"`, `"select"`, `"slider"`, or `"toggle"`). You can attach an interactive completion animation with `effect` (`"sparkle"`, `"orbit"`, `"beacon"`, or `"shimmer"`) and control whether it plays once or loops via `effectMode`.

## Does Button respect reduced-motion preferences?

Yes. Continuous animations like `variant="slide-icon-loop"` and `shards-control` effects automatically pause or skip motion when `prefers-reduced-motion: reduce` is enabled.

## Is Button accessible?

Yes. It renders a native `<button>` and forwards its ref, so keyboard activation, focus and form submission work as usual. While `loading` is true it is disabled, and decorative layers such as the glowing border and ripples are hidden from assistive technology. Give icon-only buttons an `aria-label`.

## Does Button need extra dependencies, and does it work without Next.js?

No extra packages. It needs only React and the `cn` helper, with no `next/*` imports and no animation library, so it runs in Next.js, Vite and any other React app.

## How do I change the Button colour?

Pass `color` with a named preset such as `"indigo"` or `"rose"`, or any hex value. Leave it unset and the button follows your theme's `--primary`.

## How is Button different from Action Button?

Button is the general-purpose trigger with 20+ visual variants. [Action Button](https://avaraui.com/docs/nextjs/action-buttons) wraps an async `action` with pending, success and failed states, plus slide-to-confirm and hold-to-confirm gestures. Use Button for plain triggers and Action Button when the click starts something slow or hard to undo.

---

Live previews and every example: https://avaraui.com/docs/nextjs/button
