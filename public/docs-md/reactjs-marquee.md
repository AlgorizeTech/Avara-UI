---
title: "Shadcn Marquee"
description: "Shadcn Marquee component. A soft, endless ticker for logo walls, testimonials and photo strips."
url: https://avaraui.com/docs/nextjs/marquee
---

# Shadcn Marquee

A soft, endless ticker for logo walls, testimonials and photo strips. On hover the loop eases to a stop and the item under the pointer comes into focus. Supply one set of items and the block closes the loop for you.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/marquee.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/marquee
```

## Logo cloud

Bare images, a flat silhouette until hovered. Any element marked `data-marquee-item` joins the hover focus.

- Use `MarqueeLogo` (see Tech stack) when you want a soft chip with a name. Give the row `py-5` so the chip shadows are not clipped.
- Rest the logo as a silhouette with `brightness-0` (plus `dark:invert`) so light and dark logos both read, and `hover:brightness-100 hover:invert-0` brings back its colour. Only the logo under the pointer changes.

```tsx
import { MarqueeBlock, MarqueeLogo } from "@/components/custom/blocks/MarqueeBlock";

const sponsors = [
  { title: "AI Interview", image: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746179/upload/vvupd-removebg-preview-1775746179435.webp" },
  { title: "ChatBot", image: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746025/upload/screenshot_5-removebg-preview-1775746024681.webp" },
  { title: "TrackCer", image: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775729872/upload/6_tracker-removebg-preview-1775729872125.webp" },
  { title: "Neo Digital", image: "https://res.cloudinary.com/dw8lendk0/image/upload/v1775746354/upload/5_neo_digital-removebg-preview-1775746354264.webp" },
  { title: "PreHospitalHalo", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771304264/upload/logo-new.png" },
  { title: "Manhattan Suites", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1763025820/upload/manhattan.png" },
  { title: "Gamehunt", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771175425/upload/1%2520transparent%2520bg.png" },
  { title: "TELE DOCTOR", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074014/upload/teledoc.png" },
  { title: "Fevafit", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074043/upload/fevafit.png" },
  { title: "Lawtio", image: "https://res.cloudinary.com/dygyhxplr/image/upload/v1771074056/upload/lawtio.png" },
];

export default function LogoCloud() {
  return (
    <div className="w-full">
      <div className="w-full p-4 sm:p-6 md:p-8">
        <MarqueeBlock speed="slow" gap="3rem" fade pauseOnHover className="py-2">
          {sponsors.map((s) => (
            <img
              key={s.title}
              src={s.image}
              alt={s.title}
              data-marquee-item
              className="h-7 w-auto max-w-32 shrink-0 object-contain opacity-50 brightness-0 transition-[filter,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-100 hover:brightness-100 hover:invert-0 dark:invert sm:h-9 sm:max-w-40"
            />
          ))}
        </MarqueeBlock>
      </div>
    </div>
  );
}
```

## Tech stack

The same chip with the stack's own marks. Any image works as a mark.

```tsx
import { MarqueeBlock, MarqueeLogo } from "@/components/custom/blocks/MarqueeBlock";

const tech = [
  { name: "HTML", src: "https://avaraui.com/assets/tech-icons/HTML.png" },
  { name: "CSS", src: "https://avaraui.com/assets/tech-icons/css.png" },
  { name: "JavaScript", src: "https://avaraui.com/assets/tech-icons/JavaScript.png" },
  { name: "TypeScript", src: "https://avaraui.com/assets/tech-icons/TypeScript.png" },
  { name: "React", src: "https://avaraui.com/assets/tech-icons/react.png" },
  { name: "Next.js", src: "https://avaraui.com/assets/tech-icons/nextjs.png" },
  { name: "Tailwind", src: "https://avaraui.com/assets/tech-icons/tailwind.png" },
  { name: "shadcn/ui", src: "https://avaraui.com/assets/tech-icons/shadcn-avatar.jpg" },
];

export default function TechStack() {
  return (
    <div className="w-full">
      <div className="w-full p-4 sm:p-6 md:p-8">
        <MarqueeBlock direction="right" speed="slow" gap="0.75rem" fade pauseOnHover className="py-5">
          {tech.map((t) => (
            <MarqueeLogo key={t.name} name={t.name} mark={<img src={t.src} alt="" />} />
          ))}
        </MarqueeBlock>
      </div>
    </div>
  );
}
```

## Testimonial wall

Two opposing columns from tablet up. On a phone only the first column shows.

- Use `direction="up"` and `"down"` for opposing columns. Vertical travel needs a bounded height on the block.

```tsx
import { MarqueeBlock, MarqueeQuote } from "@/components/custom/blocks/MarqueeBlock";

const quotes = [
  { name: "Ana Reyes", role: "Product Lead, Lumen", text: "We replaced three tools with this and the team noticed within a week.", avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" },
  { name: "Tom Marsh", role: "CTO, Northwind", text: "Clean code, sensible defaults, and nothing I had to fight to restyle.", avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg" },
  { name: "Mara Kim", role: "Designer, Orbital", text: "It finally feels calm. The motion is there, but it never shouts.", avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  { name: "Jonas Weber", role: "Engineer, Fable", text: "Dropped it in on Monday and shipped the landing page on Tuesday." },
  { name: "Priya Nair", role: "Founder, Kite", text: "Our sign-ups moved the week we added real customer quotes." },
  { name: "Leo Santos", role: "Head of Growth, Pulse", text: "The one section on the page people actually mention to us." },
];

export default function TestimonialWall() {
  return (
    <div className="w-full">
      <div className="w-full p-4 sm:p-6 md:p-8">
        <div className="mx-auto grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          <MarqueeBlock direction="up" speed={60} gap="1rem" fade pauseOnHover className="h-[24rem] px-2 sm:h-[28rem]">
            {quotes.slice(0, 3).map((q) => (
              <MarqueeQuote key={q.name} {...q} className="w-full sm:w-full" />
            ))}
          </MarqueeBlock>
          <MarqueeBlock direction="down" speed={60} gap="1rem" fade pauseOnHover className="hidden h-[28rem] px-2 sm:flex">
            {quotes.slice(3).map((q) => (
              <MarqueeQuote key={q.name} {...q} className="w-full sm:w-full" />
            ))}
          </MarqueeBlock>
        </div>
      </div>
    </div>
  );
}
```

## Photo strip

Any element works as an item. Mark it `data-marquee-item` to join the hover focus.

- `focusOnHover` dims and blurs the other items while one is under the pointer.

```tsx
import { MarqueeBlock } from "@/components/custom/blocks/MarqueeBlock";

const images = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1469474968028-56623f02e42e-1790146212205.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148863/photo-1447752875215-b2761acb3c5d-1790148865109.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146211/photo-1519681393784-d120267933ba-1790146212210.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
];

export default function PhotoStrip() {
  return (
    <div className="w-full">
      <div className="w-full p-4 sm:p-6 md:p-8">
        <MarqueeBlock speed="slow" gap="1rem" fade pauseOnHover focusOnHover className="py-5">
          {images.map((src) => (
            <div
              key={src}
              data-marquee-item
              className="h-32 w-48 shrink-0 overflow-hidden rounded-[1.25rem] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:h-40 sm:w-56"
            >
              <img src={src} alt="Landscape" className="size-full object-cover" />
            </div>
          ))}
        </MarqueeBlock>
      </div>
    </div>
  );
}
```

## About Shadcn Marquee

**What it is.** **Shadcn Marquee** (`MarqueeBlock`) is a seamless infinite scrolling ticker for logos, testimonials, and image strips in horizontal (`left`, `right`) or vertical (`up`, `down`) directions.

**How it is built.** Supply your children once; `MarqueeBlock` renders them in four flex tracks, the first readable and the other three `aria-hidden`, and animates each by `calc(-100% - gap)` so loops never jump. It is CSS keyframes with no npm dependency. `pauseOnHover` eases the playback rate to zero through the Web Animations API instead of freezing, `focusOnHover` dims and blurs the other items, and `fade` uses an eased edge mask. It blurs in once on mount and holds still under `prefers-reduced-motion`. `MarqueeLogo` and `MarqueeQuote` are exported parts for the two common item shapes.

**When to use it.** Use it for customer logo walls, live testimonial columns, social proof strips, and gallery tickers.

## For AI agents

**When to use**

- Customer logo walls, live testimonial columns
- Social proof strips, gallery tickers

**When not to use**

- A grouped "built with" strip that cycles through tool groups: use [Tech Stack](https://avaraui.com/docs/reactjs/tech-stack)
- A 3D arc of cards instead of a flat ticker: use [Curved Carousel](https://avaraui.com/docs/reactjs/carousel)

**Agent notes**

- Named exports: `import { MarqueeBlock, MarqueeLogo, MarqueeQuote } from "@/components/custom/blocks/MarqueeBlock"`. `MarqueeBlock` forwards a ref and other `div` attributes. `MarqueeLogo` takes `mark` (an `<img>` or SVG node) and `name`; `MarqueeQuote` takes `name`, `role`, `text` and an optional `avatar` (initials on a stable hue when omitted).
- Chips carry a soft shadow, so give a horizontal row `py-5` or the shadow clips.
- Pass `children` once. They are rendered four times in total, so keep them non-interactive and avoid `id` attributes on them.
- `gap` must be a CSS length (like `"4rem"`), not a percentage.
- Vertical marquees (`direction="up" | "down"`) require a bounded height on the container to scroll.
- `fade`, `pauseOnHover` and `focusOnHover` all default to `false`, so pass them explicitly when you want them.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `React.ReactNode` | Required | One set of items. The block repeats them in hidden tracks to close the loop. |
| `direction` | `"left" \| "right" \| "up" \| "down"` | `"left"` | Travel direction. Vertical values need a bounded height on the container. |
| `speed` | `"slow" \| "normal" \| "fast" \| number` | `"normal"` | Preset pace, or the duration of one full pass in seconds. |
| `pauseOnHover` | `boolean` | `false` | Eases the loop to a stop while the pointer is over the marquee, and back up when it leaves. Touch is ignored. |
| `fade` | `boolean` | `false` | Applies an eased `mask-image` so items dissolve at both edges. |
| `focusOnHover` | `boolean` | `false` | Dims and blurs every item except the hovered one. Items must carry `data-marquee-item` (the exported parts do). |
| `gap` | `string` | `"1rem"` | CSS gap between items. Any CSS length keeps the loop seamless; avoid percentages. |

## Works with other components

- [Tech Stack](https://avaraui.com/docs/reactjs/tech-stack) pairs with `MarqueeBlock` for alternating tool strips.
- [Curved Carousel](https://avaraui.com/docs/reactjs/carousel) is the option for a 3D concave arc of cards.
- [Flow Gallery](https://avaraui.com/docs/reactjs/flow-gallery) suits diagonal image streams.

## Why isn't my vertical marquee scrolling?

Vertical marquees (`direction="up"` or `"down"`) need a fixed or bounded height on the container, such as `className="h-[380px]"`. Without one, the flex column grows to fit every track at once, so the content has nothing to scroll past. Horizontal marquees fill the width of their parent.

## Should I use percentage values for the Marquee gap?

No. Pass `gap` as a concrete CSS length such as `"4rem"` or `"24px"`. The same value spaces the items and feeds the `calc(-100% - gap)` offset that closes the loop, and a percentage resolves against different boxes in each place, so the tracks no longer line up.

## How do I change the Marquee speed?

Set `speed` to `"slow"`, `"normal"` or `"fast"`, which run one pass in 40, 20 and 10 seconds. A number sets the seconds directly, so `speed={30}` is 30 seconds. It is a duration for one pass of the track, not a pixel rate, so a longer set of items moves faster at the same value.

## Does the Marquee respect prefers-reduced-motion?

Yes. The block injects a `prefers-reduced-motion: reduce` rule that sets `animation-play-state: paused` and drops the entrance blur, so the track holds still for visitors who asked for less motion. Everything else, including `fade` and `gap`, behaves normally, and the first copy of your items stays readable.

## Is it safe to put links or buttons inside a Marquee?

Be careful. `MarqueeBlock` renders your children four times: the first track is readable and the other three are `aria-hidden`. That hides the copies from screen readers, but not from keyboard focus, so links and buttons appear several times in the tab order. Use it for logos, quotes and images.

## How do I pause the Marquee on hover or fade its edges?

Pass `pauseOnHover` to ease the animation to a stop while the pointer is over the container, and `fade` to apply an eased mask over the first and last 16% so items dissolve at both edges. Both default to `false`. The mask runs left to right for horizontal marquees and top to bottom for vertical ones.

---

Live previews and every example: https://avaraui.com/docs/nextjs/marquee
