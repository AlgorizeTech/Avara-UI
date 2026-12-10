---
title: "Shadcn Tilted Card"
description: "A 3D tilt card with parallax, adjustable tilt strength, an optional glare and a lift on hover. Free shadcn/ui Tilted Card component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/tilted-card
---

# Shadcn Tilted Card

A dependency-free 3D pointer-tilt wrapper (`TiltedCard`) with spring-eased rotation, a shadow that follows the tilt, hover lift and a cursor-tracking glare.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/tilted-card.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/tilted-card
```

## Depth product card

A store product card: the shoe, its colour disc, shadow and badge sit on separate layers lifted off the card with translateZ, so they float in front of it.

- `translateZ` on a child pushes it toward the viewer. Keep `overflow-hidden` off its ancestors or the layers flatten.

```tsx
"use client";

import { useState } from "react";
import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";
import { HeartIcon, ShoppingBagIcon, StarIcon } from "@/components/custom/ui/animated-icons";

export default function DepthProductCard() {
  const [liked, setLiked] = useState(false);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
        <div className="mx-auto w-full max-w-[340px]">
          <TiltedCard tiltIntensity={14} glareOpacity={0.08} scaleOnHover={1.03} innerClassName="rounded-[1.75rem]">
            {/* No overflow-hidden on the face: layers lifted with translateZ must stay in 3D. */}
            <div data-icon-host className="relative w-full rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] dark:ring-border/60" style={{ transformStyle: "preserve-3d" }}>
              {/* Stage: the product floats on its own layers above the well. */}
              <div className="relative h-64" style={{ transformStyle: "preserve-3d" }}>
                <div className="absolute inset-0 rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50" style={{ transform: "translateZ(10px)" }} />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-[22%] size-40 rounded-full bg-sky-400/20"
                  style={{ transform: "translateX(-50%) translateZ(30px)" }}
                />
                <div
                  aria-hidden
                  className="absolute bottom-6 left-1/2 h-5 w-32 rounded-full bg-foreground/25 blur-xl"
                  style={{ transform: "translateX(-50%) translateZ(40px)" }}
                />
                <img
                  src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796913074/3d-rendering-of-a-sports-shoes-on-transparent-background-png-1-1796913168409.png"
                  alt="Sky blue trail running shoe"
                  className="pointer-events-none absolute left-1/2 top-[15%] w-[64%] drop-shadow-[0_28px_28px_rgb(0_0_0/0.28)]"
                  style={{ transform: "translateX(-50%) translateZ(100px)" }}
                />
                <span
                  className="absolute left-4 top-4 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
                  style={{ transform: "translateZ(70px)" }}
                >
                  New season
                </span>
              </div>

              {/* Details */}
              <div className="px-2 pb-2 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium uppercase tracking-[0.14em] text-muted-foreground">Trail running</span>
                  <span className="flex items-center gap-1 font-medium text-foreground">
                    <StarIcon className="size-3.5 text-amber-500" /> 4.8
                    <span className="font-normal text-muted-foreground">(1,204)</span>
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">Trail Runner X</h3>

                <div className="mt-4 flex items-end justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold tracking-tight text-foreground">$139</span>
                    <span className="text-sm text-muted-foreground line-through">$169</span>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">-18%</span>
                </div>

                <div className="mt-4 flex gap-2" style={{ transform: "translateZ(24px)" }}>
                  <button
                    type="button"
                    aria-label="Save to wishlist"
                    aria-pressed={liked}
                    onClick={() => setLiked((v) => !v)}
                    className={"flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F7F7F6] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70 " + (liked ? "text-rose-500" : "text-foreground")}
                  >
                    <HeartIcon className={"size-5 " + (liked ? "fill-current" : "")} />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <ShoppingBagIcon className="size-4" /> Add to bag
                  </button>
                </div>
              </div>
            </div>
          </TiltedCard>
        </div>
      </div>
    </div>
  );
}
```

## Access key

A membership pass that tilts toward the pointer, with its shadow sliding away from the raised edge.

- `tiltIntensity={20}` caps the rotation at 20 degrees on each axis.
- `scaleOnHover={1.04}` lifts the card toward the viewer on hover.

```tsx
import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";
import { Cpu, Fingerprint, Nfc } from "lucide-react";

export default function AccessKeyCard() {
  const accent = "var(--primary)";
  const onAccent = "var(--primary-foreground)";

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
        <div className="relative z-10 mx-auto aspect-[3/4] w-full max-w-[340px]">
          <TiltedCard tiltIntensity={20} scaleOnHover={1.04}>
            <div className="w-full h-full bg-gradient-to-br from-card via-card/90 to-muted/80 backdrop-blur-2xl border border-border/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between overflow-hidden relative shadow-[inset_0_1px_0_rgba(255,255,255,0.8)] dark:shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)]">
              <div
                className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-[50px] opacity-20 dark:opacity-30 pointer-events-none"
                style={{ backgroundColor: accent }}
              />
              <div
                className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full blur-[60px] opacity-15 dark:opacity-20 pointer-events-none"
                style={{ backgroundColor: accent }}
              />

              <div className="relative z-10 flex justify-between items-start">
                <div
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shadow-sm border border-border/60"
                  style={{ backgroundColor: accent, color: onAccent }}
                >
                  <Nfc className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <Cpu className="w-6 h-6 sm:w-8 sm:h-8 text-muted-foreground/60" />
              </div>

              <div className="relative z-10 mt-auto">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                  <Fingerprint className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" />
                  <div className="h-1.5 w-12 sm:w-16 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-full bg-gradient-to-r from-transparent via-muted-foreground to-transparent animate-[shimmer_2s_infinite]" />
                  </div>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight uppercase mb-1 drop-shadow-sm">
                  Access Key
                </h3>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground font-mono tracking-widest">
                  ID // 0x8F92A
                </p>
              </div>
            </div>
          </TiltedCard>
        </div>
      </div>
    </div>
  );
}
```

## Glass bank card

Frosted glass over a photo that fills the whole stage, with a soft-light glare that reads as a reflection.

- `glareOpacity={0.35}` is the peak strength of the pointer-tracking highlight.
- `glareClassName="mix-blend-soft-light"` blends the glare into the glass instead of tinting it.

```tsx
import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";
import { SmartphoneNfcIcon } from "@/components/custom/ui/animated-icons";

export default function GlassBankCard() {
  return (
    <div className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden p-6 sm:p-10">
      {/* The photo fills the whole width and height of the stage. */}
      <img
        src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80"
        alt=""
        className="absolute inset-0 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-black/10" />

      <div className="relative aspect-[1.586/1] w-full max-w-[400px]">
        <TiltedCard tiltIntensity={12} glareOpacity={0.35} innerClassName="rounded-[1.75rem]" glareClassName="mix-blend-soft-light">
          <div
            data-icon-host
            className="flex h-full w-full flex-col justify-between rounded-[1.75rem] bg-black/20 p-6 text-white [text-shadow:0_1px_10px_rgb(0_0_0/0.4)] shadow-[inset_0_1px_0_rgb(255_255_255/0.45),inset_0_0_0_1px_rgb(255_255_255/0.12)] backdrop-blur-xl sm:p-7"
          >
            <div className="flex items-start justify-between">
              <span className="h-8 w-11 rounded-md bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500 shadow-[inset_0_1px_1px_rgb(255_255_255/0.6)]" />
              <SmartphoneNfcIcon className="size-6 text-white/80" />
            </div>
            <div>
              <p className="font-mono text-lg tracking-[0.22em] sm:text-xl">•••• •••• •••• 4242</p>
              <div className="mt-4 flex items-end justify-between text-xs">
                <div>
                  <p className="text-white/70">Card holder</p>
                  <p className="mt-0.5 text-sm font-medium tracking-wide">Ada Lovelace</p>
                </div>
                <div className="text-right">
                  <p className="text-white/70">Expires</p>
                  <p className="mt-0.5 text-sm font-medium">09/29</p>
                </div>
              </div>
            </div>
          </div>
        </TiltedCard>
      </div>
    </div>
  );
}
```

## Event ticket

A restrained tilt for something people read: poster, date and venue, seat wells, a perforation and a barcode stub.

- `tiltIntensity={8}` keeps text legible while the card still moves.

```tsx
import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";
import {
  CalendarDaysIcon,
  ClockIcon,
  MapPinIcon,
} from "@/components/custom/ui/animated-icons";

export default function EventTicket() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
        <div className="mx-auto w-full max-w-[320px]">
          <TiltedCard tiltIntensity={8} scaleOnHover={1.02} innerClassName="rounded-[1.75rem]">
            <div
              data-icon-host
              className="relative flex w-full flex-col overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60"
            >
              {/* Poster */}
              <div className="relative h-40 shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80"
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-neutral-900 backdrop-blur">
                  General admission
                </span>
                <div className="absolute inset-x-5 bottom-4 text-white">
                  <p className="text-xs text-white/75">Harbour Sound presents</p>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight">Night Signals Festival</h3>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 px-5 pt-5">
                <ul className="space-y-2 text-sm text-foreground">
                  <li className="flex items-center gap-2.5"><CalendarDaysIcon className="size-4 text-muted-foreground" />Sat, 14 June 2026</li>
                  <li className="flex items-center gap-2.5"><ClockIcon className="size-4 text-muted-foreground" />Doors 6:30 PM · Show 8:00 PM</li>
                  <li className="flex items-center gap-2.5"><MapPinIcon className="size-4 text-muted-foreground" />Pier 9, Harbour Stage</li>
                </ul>
                <div className="grid grid-cols-3 gap-2">
                  {[["Gate", "B"], ["Row", "12"], ["Seat", "7"]].map(([k, v]) => (
                    <div key={k} className="rounded-[1.25rem] bg-[#F7F7F6] px-3 py-2 dark:bg-background/50">
                      <p className="text-xs text-muted-foreground">{k}</p>
                      <p className="text-base font-semibold text-foreground">{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perforation: dashed line with a punched half-circle at each edge. */}
              <div className="relative mt-5 h-px">
                <span aria-hidden className="absolute -left-3 -top-3 size-6 rounded-full bg-[#F7F7F6] dark:bg-background/50" />
                <span aria-hidden className="absolute -right-3 -top-3 size-6 rounded-full bg-[#F7F7F6] dark:bg-background/50" />
                <div aria-hidden className="mx-5 h-px bg-[repeating-linear-gradient(90deg,var(--muted-foreground)_0_6px,transparent_6px_12px)] opacity-40" />
              </div>

              {/* Stub: barcode */}
              <div className="px-5 pb-5 pt-5">
                <div
                  aria-hidden
                  className="h-12 w-full rounded-md bg-[repeating-linear-gradient(90deg,var(--foreground)_0_2px,transparent_2px_4px,var(--foreground)_4px_5px,transparent_5px_9px,var(--foreground)_9px_12px,transparent_12px_14px)] opacity-85"
                />
                <p className="mt-2 text-center font-mono text-xs tracking-[0.3em] text-muted-foreground">NS-2026-048201</p>
              </div>
            </div>
          </TiltedCard>
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Tilted Card

**What it is.** `TiltedCard` wraps any card content with interactive 3D pointer-tracking tilt (`tiltIntensity`), hover lift (`scaleOnHover`), and a radial specular highlight (`glareOpacity`).

**How it is built.** A built-in spring loop (no animation library) eases rotation, lift, the glare and a tilt-following shadow toward the pointer. Children can use `translateZ` for depth. With `prefers-reduced-motion` the card stays still.

**When to use it.** Use `TiltedCard` for hero feature cards, membership passes, and product highlights. For multi-card grids without 3D tilt, use [Card](https://avaraui.com/docs/nextjs/card).

## For AI agents

**When to use**

- Interactive 3D hover-tilt wrappers around cards, badges, or media showcases (`tiltIntensity`, `glareOpacity`, `scaleOnHover`)

**When not to use**

- Static editorial or ecommerce cards — use [Card](https://avaraui.com/docs/nextjs/card)

**Agent notes**

- Named export: `import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock"`
- Keep `tiltIntensity` around `6`–`20` for natural perspective (values above ~25 start to shear); set `glareOpacity={0}` to disable glare. Pass the face's radius as `innerClassName` (for example `rounded-[1.75rem]`) so the shadow and glare follow its corners. Ask the user which card face they want: access key, glass card, ticket or depth product are all content, not props

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `TiltedCard` | `children` | `ReactNode` | Required | The internal content and visual design of the card to be mapped into the 3D space. |
| `TiltedCard` | `tiltIntensity` | `number` | `15` | The maximum rotational degree the card can reach when the mouse hits the absolute edge of the bounding box. |
| `TiltedCard` | `glareOpacity` | `number` | `0.2` | The maximum opacity (from 0 to 1) of the mouse-tracking radial gradient light reflection. Set to 0 to disable the glare. |
| `TiltedCard` | `scaleOnHover` | `number` | `1.02` | The transform scale multiplier applied to the entire component when the mouse enters the bounding box, creating a subtle lift effect. |
| `TiltedCard` | `className` | `string` | `undefined` | Custom Tailwind CSS classes to apply to the outermost perspective wrapper. |
| `TiltedCard` | `innerClassName` | `string` | `undefined` | Classes for the tilting surface. Set the face's radius here so the shadow and glare match its corners. |
| `TiltedCard` | `glareClassName` | `string` | `undefined` | Classes for the glare layer, for example a blend mode. |
| `TiltedCard` | `showShadow` | `boolean` | `true` | The soft shadow that slides away from the raised edge and deepens on lift. Turn it off if the face draws its own. |
| `TiltedCard` | `initialScale` | `number` | `1` | Resting scale before hover. |

## Works with other components

- Wrap [Card](https://avaraui.com/docs/nextjs/card) or [Profile Card](https://avaraui.com/docs/nextjs/profile-card) surfaces inside `TiltedCard` for interactive 3D hover tilt.

## How do I add a 3D tilt hover effect to a card in React?

Wrap your card markup in `TiltedCard`. Anything you render inside tilts with the pointer, with spring-eased rotation on the X and Y axes. It uses a small built-in spring loop, so no animation library is installed alongside it.

## How do I control how far the card tilts?

Set `tiltIntensity`, the maximum rotation in degrees when the pointer is at the very edge of the card. It defaults to `15`. Lower values give a subtle, premium feel, while higher values make the 3D effect much more dramatic.

## How do I disable the radial glare layer on TiltedCard?

Pass `glareOpacity={0}` to remove the specular highlight while keeping the 3D tilt and `scaleOnHover`. The default is `0.2`, and the value runs from `0` to `1`, so a higher number makes the cursor-tracking light brighter.

## How do I remove or change the hover lift?

`scaleOnHover` is the scale multiplier applied while the pointer is over the card, and it defaults to `1.02`. Set it to `1` to remove the lift and keep only the rotation. Use `className` to style the outermost perspective wrapper.

## What can I put inside TiltedCard?

Any content, such as a [Card](https://avaraui.com/docs/nextjs/card) or [Profile Card](https://avaraui.com/docs/nextjs/profile-card). `TiltedCard` only supplies the 3D wrapper, perspective and glare, so your own children define the colours, images and layout inside it.

---

Live previews and every example: https://avaraui.com/docs/nextjs/tilted-card
