---
title: "Shadcn Mobile Mockups"
description: "Twelve device mockups, from the iPhone 18 Pro Max to an Android tablet, with ready-made app screens to put inside them. Free shadcn/ui Mobile Mockups component."
url: https://avaraui.com/docs/nextjs/mobile-mockup
---

# Shadcn Mobile Mockups

Twelve device mockups, from the iPhone 18 Pro Max to an Android tablet, with ready-made app screens to put inside them.

Each device is its own exported component that wraps whatever you put inside it: a screenshot, a looping video, a live React tree or one of the shipped screens (`WalletScreen`, `HealthScreen`, `DashboardScreen`). Frames are plain CSS lit by a soft shadow, with no bezel images, so they stay crisp at any zoom.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/mobile-mockup.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/mobile-mockup
```

## iPhone

Six iPhones from the 18 Pro Max back to the iPhone 5. Pick a model from the dropdown; the app screen blurs in as it changes.

- Pass `children` to embed a live screen; `src` and `videoSrc` swap in a screenshot or a looping video instead.

```tsx
import { useEffect, useRef, useState } from "react";
import {
  Iphone12ProMaxMockup,
  Iphone14ProMaxMockup,
  Iphone16ProMockup,
  Iphone17ProMaxMockup,
  Iphone18ProMaxMockup,
  Iphone5Mockup,
  MockupFit,
} from "@/components/custom/blocks/MobileMockupBlock";
import { MockupPicker } from "@/components/custom/ui/mockup-picker";
import { WalletScreen } from "@/components/custom/ui/mockup-screens";

const MODELS = [
  { id: "iphone-18-pro-max", name: "iPhone 18 Pro Max", note: "Slim Dynamic Island and Camera Control", Device: Iphone18ProMaxMockup, Screen: WalletScreen },
  { id: "iphone-17-pro-max", name: "iPhone 17 Pro Max", note: "Near-uniform bezel and a compact island", Device: Iphone17ProMaxMockup, Screen: WalletScreen },
  { id: "iphone-16-pro", name: "iPhone 16 Pro", note: "Uniform bezel and a flush perimeter", Device: Iphone16ProMockup, Screen: WalletScreen },
  { id: "iphone-14-pro-max", name: "iPhone 14 Pro Max", note: "Wider island and a chunkier bezel", Device: Iphone14ProMaxMockup, Screen: WalletScreen },
  { id: "iphone-12-pro-max", name: "iPhone 12 Pro Max", note: "Flat edges and a notch", Device: Iphone12ProMaxMockup, Screen: WalletScreen },
  { id: "iphone-5", name: "iPhone 5", note: "Home button and a 16:9 screen", Device: Iphone5Mockup, Screen: WalletScreen },
];

export default function IphoneGallery() {
  const [value, setValue] = useState(MODELS[0].id);
  const model = MODELS.find((m) => m.id === value) ?? MODELS[0];
  const deviceRef = useRef<HTMLDivElement>(null);

  // The new device blurs in from 14px below.
  useEffect(() => {
    const el = deviceRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = el.animate(
      [
        { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
    );
    return () => animation.cancel();
  }, [value]);

  return (
    <div className="relative w-full">
      <MockupPicker
        className="absolute right-4 top-4 sm:right-6 sm:top-6"
        value={value}
        onChange={setValue}
        options={MODELS.map((m) => ({ value: m.id, label: m.name, note: m.note }))}
      />
      <div className="mx-auto w-full max-w-xl p-4 pt-24 sm:p-6 sm:pt-24 md:p-8 md:pt-24">
        <div className="flex justify-center sm:min-h-[740px]">
          <div ref={deviceRef} className="w-full">
            <MockupFit>
              <model.Device>
                <model.Screen />
              </model.Device>
            </MockupFit>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## Android

Galaxy S26 Ultra, Galaxy S24 Ultra, Pixel 10 and Pixel 8, with squared or heavily rounded corners and a punch-hole camera.

- `className` sizes the outer wrapper, which is how you scale the whole mockup.

```tsx
import { useEffect, useRef, useState } from "react";
import {
  GooglePixel10Mockup,
  GooglePixel8Mockup,
  SamsungS24UltraMockup,
  SamsungS26UltraMockup,
  MockupFit,
} from "@/components/custom/blocks/MobileMockupBlock";
import { MockupPicker } from "@/components/custom/ui/mockup-picker";
import { HealthScreen } from "@/components/custom/ui/mockup-screens";

const MODELS = [
  { id: "galaxy-s26-ultra", name: "Galaxy S26 Ultra", note: "Slim bezel and a punch-hole camera", Device: SamsungS26UltraMockup, Screen: HealthScreen },
  { id: "galaxy-s24-ultra", name: "Galaxy S24 Ultra", note: "Squared-off corners", Device: SamsungS24UltraMockup, Screen: HealthScreen },
  { id: "pixel-10", name: "Pixel 10", note: "Rounded corners and a centred camera", Device: GooglePixel10Mockup, Screen: HealthScreen },
  { id: "pixel-8", name: "Pixel 8", note: "Heavily rounded corners, 20:9", Device: GooglePixel8Mockup, Screen: HealthScreen },
];

export default function AndroidGallery() {
  const [value, setValue] = useState(MODELS[0].id);
  const model = MODELS.find((m) => m.id === value) ?? MODELS[0];
  const deviceRef = useRef<HTMLDivElement>(null);

  // The new device blurs in from 14px below.
  useEffect(() => {
    const el = deviceRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = el.animate(
      [
        { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
    );
    return () => animation.cancel();
  }, [value]);

  return (
    <div className="relative w-full">
      <MockupPicker
        className="absolute right-4 top-4 sm:right-6 sm:top-6"
        value={value}
        onChange={setValue}
        options={MODELS.map((m) => ({ value: m.id, label: m.name, note: m.note }))}
      />
      <div className="mx-auto w-full max-w-xl p-4 pt-24 sm:p-6 sm:pt-24 md:p-8 md:pt-24">
        <div className="flex justify-center sm:min-h-[740px]">
          <div ref={deviceRef} className="w-full">
            <MockupFit>
              <model.Device>
                <model.Screen />
              </model.Device>
            </MockupFit>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## Tablet

An iPad Pro and an Android tablet, with a dashboard screen built for the wider frame.

- `src` fills the screen with an image; keep it close to the frame's aspect ratio so it is not cropped.

```tsx
import { useEffect, useRef, useState } from "react";
import {
  AndroidTabletMockup,
  IpadProMockup,
  MockupFit,
} from "@/components/custom/blocks/MobileMockupBlock";
import { MockupPicker } from "@/components/custom/ui/mockup-picker";
import { DashboardScreen } from "@/components/custom/ui/mockup-screens";

const MODELS = [
  { id: "ipad-pro", name: "iPad Pro", note: "Even bezel and a top camera", Device: IpadProMockup, Screen: DashboardScreen },
  { id: "android-tablet", name: "Android tablet", note: "Rounded body and a punch-hole camera", Device: AndroidTabletMockup, Screen: DashboardScreen },
];

export default function TabletGallery() {
  const [value, setValue] = useState(MODELS[0].id);
  const model = MODELS.find((m) => m.id === value) ?? MODELS[0];
  const deviceRef = useRef<HTMLDivElement>(null);

  // The new device blurs in from 14px below.
  useEffect(() => {
    const el = deviceRef.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const animation = el.animate(
      [
        { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)", fill: "backwards" },
    );
    return () => animation.cancel();
  }, [value]);

  return (
    <div className="relative w-full">
      <MockupPicker
        className="absolute right-4 top-4 sm:right-6 sm:top-6"
        value={value}
        onChange={setValue}
        options={MODELS.map((m) => ({ value: m.id, label: m.name, note: m.note }))}
      />
      <div className="mx-auto w-full max-w-xl p-4 pt-24 sm:p-6 sm:pt-24 md:p-8 md:pt-24">
        <div className="flex justify-center sm:min-h-[660px]">
          <div ref={deviceRef} className="w-full">
            <MockupFit>
              <model.Device>
                <model.Screen />
              </model.Device>
            </MockupFit>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Mobile Mockups

**What it is.** **Shadcn Mobile Mockups** is a suite of twelve CSS-only device frames (`Iphone16ProMockup`, `Iphone17ProMaxMockup`, `Iphone14ProMaxMockup`, `Iphone12ProMaxMockup`, `Iphone5Mockup`, `SamsungS24UltraMockup`, `GooglePixel8Mockup`, `GooglePixel10Mockup`, `Iphone18ProMaxMockup`, `SamsungS26UltraMockup`, `IpadProMockup` and `AndroidTabletMockup`) that render images, looping videos, or live React children, plus three ready-made screens.

**How it is built.** Each frame is a `forwardRef` component built from styled `div` elements at a fixed pixel size, driven by one spec table (size, corner radius, rim, bezel, buttons, camera cut-out), so there are no bezel images. The screens use the animated icon set and blur in top to bottom. `MockupFit` scales a frame down to the width it is given, so a tablet still fits a phone screen. The body is lit by a soft shadow and a tonal step rather than a stroke, and the screen background is `bg-background`. The screens skip their motion under `prefers-reduced-motion`.

**When to use it.** Use it for mobile app landing pages, interactive UI demos, app store feature sections, and responsive preview cards.

## For AI agents

**When to use**

- Mobile app landing pages, interactive UI demos
- App store feature sections, responsive preview cards

**When not to use**

- A standalone video: use [Video Player](https://avaraui.com/docs/reactjs/video-player)
- A working chat interface: use [Chat](https://avaraui.com/docs/reactjs/chat)

**Agent notes**

- All twelve frames are named exports from `@/components/custom/blocks/MobileMockupBlock`; `WalletScreen`, `HealthScreen` and `DashboardScreen` come from `@/components/custom/ui/mockup-screens` and fill any frame. The frames share one `MockupProps` type: `children`, `src`, `videoSrc`, `className`, plus any `div` attribute.
- Pass `src` for a static screenshot, `videoSrc` for a muted looping video, or `children` for a live interactive React tree. If more than one is set, `videoSrc` wins, then `src`, and `children` is ignored.
- Images and videos use `object-cover`, so a screenshot with a different aspect ratio is cropped to fill the screen, not letterboxed.
- Give embedded React `children` fixed type sizes and `overflow-y-auto` if scrollable, since Tailwind viewport breakpoints key off the browser window rather than the frame.
- `src` renders with a fixed `alt` of "Mockup". For a described screenshot, pass your own `<img alt="...">` as `children`.

## Props Reference

| Prop | Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom content for the phone screen (useful for complex UIs). Only rendered when neither `videoSrc` nor `src` is set. |
| `src` | `string` | Image URL that fills the screen with `object-cover`. Rendered with `alt="Mockup"`. Ignored when `videoSrc` is set. |
| `videoSrc` | `string` | Video URL that auto-plays inside the screen, muted, looping and inline, with no controls. Takes priority over `src` and `children`. |
| `className` | `string` | Additional CSS classes for the outer wrapper, which has a fixed pixel width and height. Other `div` attributes are passed to it too. |

The three screens take only an optional `className`. `MockupFit` wraps one frame and takes `children`, `className` and any `div` attribute; it only scales down, never up.

## Works with other components

- [Video Player](https://avaraui.com/docs/reactjs/video-player) pairs with a mockup for app demo reels.
- [Chat](https://avaraui.com/docs/reactjs/chat) fills a frame for mobile messenger previews.
- [Booking Card](https://avaraui.com/docs/reactjs/booking-card) suits mobile checkout flows inside a frame.

## Can I render interactive React components inside the device screen?

Yes. Pass JSX as `children` instead of `src` or `videoSrc`, and add `overflow-y-auto` on your inner container if the embedded screen should scroll. `children` only renders when neither `src` nor `videoSrc` is set, because those two take priority over it.

## Why do `sm:` or `lg:` classes inside `children` look oversized?

Tailwind responsive breakpoints read the browser viewport rather than the phone frame, which is only about 280 to 340px wide. A `sm:` class therefore still fires on a desktop and can blow the layout out. Use fixed font and spacing classes inside embedded screens.

## What happens if I pass src, videoSrc and children together?

Only one is shown. The frame renders `videoSrc` first, then `src`, and uses `children` only when neither is set. The rest are ignored without a warning, so a leftover `src` can hide your live React screen. Pass one of the three per mockup.

## How do I change the size of a mobile mockup?

Each frame has a fixed pixel size, from 280 by 580 for `Iphone5Mockup` to 340 by 712 for `Iphone17ProMaxMockup`. A `className` such as `w-[260px]` reaches the outer wrapper, but the bezel, buttons and camera cut-outs are also pixel-sized. To fit a device to a narrow container, wrap it in `<MockupFit>`, which scales it down to the available width; to shrink it by a fixed amount, add a transform class such as `scale-75`.

## How do I add alt text to a screenshot in a mobile mockup?

The `src` prop always renders `alt="Mockup"`, and there is no `alt` prop. When the screenshot carries meaning, skip `src` and pass your own image as a child: `<Iphone16ProMockup><img src="..." alt="Dashboard overview" className="w-full h-full object-cover" /></Iphone16ProMockup>`.

## Does the mobile mockup work outside Next.js?

Yes. The file has no `next/*` imports and no npm dependency beyond the `cn` helper from `@/lib/utils`. Each frame is a `forwardRef` `div`, so it works in Vite or any React app.

---

Live previews and every example: https://avaraui.com/docs/nextjs/mobile-mockup
