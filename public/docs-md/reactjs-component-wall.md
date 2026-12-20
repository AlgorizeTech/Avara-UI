---
title: "Shadcn Component Wall"
description: "Shadcn Component Wall. A landing hero for a component library: a headline that keeps one word changing."
url: https://avaraui.com/docs/nextjs/component-wall
---

# Shadcn Component Wall

A landing hero with two endless walls of screenshots and a copyable install line.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/component-wall-split.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/component-wall-split
```

## Copy beside the wall

The copy on the left, one wall filling the right. With one camera, the install line follows it card by card.

- `stack` sits over the lower edge of the wall on desktop and under the band on smaller screens.

```tsx
import { ComponentWallSplit, type ComponentWallItem } from "@/components/custom/blocks/ComponentWallSplitBlock";
import { TechStack, TechStackGroup, TechStackTool } from "@/components/custom/blocks/TechStackBlock";
import { GitHubIcon, MotionIcon, GsapIcon } from "@/components/custom/blocks/Icons";

// slug is what the install line calls the card; it defaults to the title in kebab-case.
const ITEMS: ComponentWallItem[] = [
  { slug: "collage-hero", title: "Collage hero", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516057/collage-hero-1790516064493.jpg" },
  { slug: "support-hero", title: "Support hero", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516059/support-hero-1790516064502.jpg" },
  { slug: "pricing", title: "Product showcase", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516058/pricing-1790516064500.jpg" },
  { slug: "book-appointment", title: "Book appointment", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516057/book-appointment-1790516064490.jpg" },
  { slug: "calendar", title: "Calendar", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516057/calendar-1790516064491.jpg" },
  { slug: "fashion-hero", title: "Fashion hero", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516058/fashion-hero-1790516064495.jpg" },
  { slug: "hero-carousel", title: "Hero carousel", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516059/hero-carousel-1790516064496.jpg" },
  { slug: "honeycomb-hero", title: "Honeycomb hero", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516059/honeycomb-hero-1790516064497.jpg" },
  { slug: "gallery", title: "Gallery", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516058/orbit-gallery-1790516064499.jpg" },
  { slug: "newsletter", title: "Newsletter", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516058/newsletter-1790516064499.jpg" },
  { slug: "waitlist", title: "Waitlist", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516059/waitlist-1790516064503.jpg" },
  { slug: "footer", title: "Footer", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516057/footer-1790516064495.jpg" },
  { slug: "bento-showcase", title: "Bento showcase", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516057/bento-showcase-1790516064489.jpg" },
  { slug: "profile-page", title: "Profile page", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516058/profile-page-1790516064501.jpg" },
  { slug: "data-flow", title: "Data flow", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516056/data-flow-1790516064493.jpg" },
  { slug: "navbar", title: "Navbar", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516057/navbar-1790516064499.jpg" },
  { slug: "login-form", title: "Login form", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516058/login-form-1790516064498.jpg" },
  { slug: "chart", title: "Chart", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516056/chart-1790516064492.jpg" },
  { slug: "product-details", title: "Product details", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516058/product-details-1790516064500.jpg" },
  { slug: "reviews", title: "Reviews", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516059/reviews-1790516064502.jpg" },
  { slug: "platform-grid", title: "Platform grid", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516057/platform-grid-1790516064500.jpg" },
  { slug: "invoice", title: "Invoice", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516059/invoice-1790516064498.jpg" },
  { slug: "data-grid", title: "Data grid", image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_720,c_limit/v1790516056/data-grid-1790516064494.jpg" },
  // … as many as you like; four columns of six reads well
];

// Faces for the trust line — shown as an Avatar Group (shift on hover, name tooltip).
const AVATARS = [
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg", alt: "Ana Watson" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg", alt: "Tom Hardy" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg", alt: "Mara Jade" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg", alt: "Leo Silva" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg", alt: "June Carter" },
  { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg", alt: "Sam Wilson" },
];

// The marks variant shows only the logos and takes turns between groups
// every few seconds.
const STACK = (
  <TechStack label="Built with" variant="marks" interval={3600}>
    <TechStackGroup>
      <TechStackTool name="React" icon={<img src="/assets/tech-icons/react.png" alt="" />} />
      <TechStackTool name="Next.js" icon={<img src="/assets/tech-icons/nextjs.png" alt="" className="dark:invert" />} />
      <TechStackTool name="shadcn/ui" icon={<img src="/assets/tech-icons/shadcn.svg" alt="" className="dark:invert" />} />
      <TechStackTool name="TypeScript" icon={<img src="/assets/tech-icons/TypeScript.png" alt="" />} />
      <TechStackTool name="Tailwind CSS" icon={<img src="/assets/tech-icons/tailwind.png" alt="" />} />
      <TechStackTool name="CSS" icon={<img src="/assets/tech-icons/css.png" alt="" />} />
      <TechStackTool name="HTML" icon={<img src="/assets/tech-icons/HTML.png" alt="" />} />
    </TechStackGroup>
    <TechStackGroup>
      <TechStackTool name="shadcn/ui" icon={<img src="/assets/tech-icons/shadcn.svg" alt="" className="dark:invert" />} />
      <TechStackTool name="Tailwind CSS" icon={<img src="/assets/tech-icons/tailwind.png" alt="" />} />
      <TechStackTool name="Motion" icon={<MotionIcon />} />
      <TechStackTool name="GSAP" icon={<GsapIcon />} />
      <TechStackTool name="React" icon={<img src="/assets/tech-icons/react.png" alt="" />} />
      <TechStackTool name="TypeScript" icon={<img src="/assets/tech-icons/TypeScript.png" alt="" />} />
      <TechStackTool name="CSS" icon={<img src="/assets/tech-icons/css.png" alt="" />} />
    </TechStackGroup>
    <TechStackGroup>
      <TechStackTool name="JavaScript" icon={<img src="/assets/tech-icons/JavaScript.png" alt="" />} />
      <TechStackTool name="TypeScript" icon={<img src="/assets/tech-icons/TypeScript.png" alt="" />} />
      <TechStackTool name="React" icon={<img src="/assets/tech-icons/react.png" alt="" />} />
      <TechStackTool name="Next.js" icon={<img src="/assets/tech-icons/nextjs.png" alt="" className="dark:invert" />} />
      <TechStackTool name="GSAP" icon={<GsapIcon />} />
      <TechStackTool name="Motion" icon={<MotionIcon />} />
      <TechStackTool name="HTML" icon={<img src="/assets/tech-icons/HTML.png" alt="" />} />
    </TechStackGroup>
  </TechStack>
);

export default function Hero() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-border">
    <ComponentWallSplit
      badge={{ label: "Next-gen React components", href: "#" }}
      heading="Build interactive {word}."
      headingWords={["interfaces", "components", "experiences", "animations", "dashboards"]}
      accent="interactive"
      description="A meticulous library of React components and interactive blocks, engineered for seamless performance with Tailwind CSS, TypeScript, GSAP and Motion."
      install={{ command: "npx shadcn@latest add @avara-ui/{item}" }}
      primaryAction={{ label: "Browse components", href: "#" }}
      secondaryAction={{ label: "Star on GitHub", href: "#", icon: <GitHubIcon size={16} /> }}
      trust={{ text: "Loved by developers shipping real products with it", avatars: AVATARS, rating: 5 }}
      items={ITEMS}
      stack={STACK}
      interval={true}
      intervalTime={5500}
      draggable={false}
      highlightFocus={true}
    />
    </div>
  );
}
```

## About Shadcn Component Wall

**What it is.** A hero for a component library: the headline, install command, actions and a line of trust sit between two walls of screenshots that never end. Each wall has a camera that glides from card to card, and the install line always names the card the camera has just landed on. Five designs, each its own install: centred between two walls, centred with the walls behind, centred with phones kept clean, one full-width wall, or the copy beside one wall.

**How it is built.** Composed from [Image Wall](https://avaraui.com/docs/reactjs/image-wall), [Animated Typography](https://avaraui.com/docs/reactjs/animated-typography), [Copy Button](https://avaraui.com/docs/reactjs/copy-button), [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack), [Star Rating](https://avaraui.com/docs/reactjs/star-rating) and [Tech Stack](https://avaraui.com/docs/reactjs/tech-stack) (passed as `stack`), and no animation library. Colours read theme tokens, and the headline uses `font-serif` and the command `font-mono`. Under `prefers-reduced-motion` everything is simply there and words cut instead of moving.

**When to use it.** Use it as the hero of a component library, template store or design system, where the product is the screenshots. Pass `items` with a slug for each card.

## For AI agents

**When to use**

- The hero of a component library, template or UI kit site
- A hero where the install command should follow the card the visitor is looking at

**When not to use**

- A general hero with a photo or product: use [Hero](https://avaraui.com/docs/reactjs/hero)
- A single gallery of images: use [Image Wall](https://avaraui.com/docs/reactjs/image-wall)

**Agent notes**

- Each design is its own registry item with its own block: `component-wall` (`ComponentWall`), `component-wall-persistent-background`, `component-wall-clean-mobile`, `component-wall-single-background` and `component-wall-split`. Ask the user which one they want, then install only that.
- `items` is required (`ComponentWallItem[]`, each with its slug). `install.command` sets the command, `heading` and `headingWords` set the headline.
- Pass a Tech Stack as `stack`; group the marks so the strip shows one group at a time. Links render through `linkComponent`, which defaults to `<a>`.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/component-wall

**When to use it.** A landing hero for a library or product: a wall of screenshot cards that a camera glides across, with an install command that follows the card it lands on. Five designs, each its own install.

**When to use something else:**

- [Portfolio Showcase](https://avaraui.com/docs/reactjs/portfolio-showcase): for an edge-to-edge draggable wall with no copy over it, where the wall itself is the content.

**Gotchas:**

- Each design is its own registry item; install only the one you want. They share one engine, `ui-component-wall-kit`.

### The 5 variants

1. **Centred copy between two walls** (`center`): The copy sits in the middle with a wall of cards on each side; two cameras take turns gliding to a card.
   - Live: https://avaraui.com/view/component-wall/center
   - Best for: a library or product launch hero that wants the copy centred and the product shown on both sides
   - Avoid if: you want the copy on one side only
   - Traits: two walls, auto-sliding cameras, install line follows the card, uses the `component-wall` item
   - Install: `npx shadcn@latest add @avara-ui/component-wall`
   - Docs: https://avaraui.com/docs/nextjs/component-wall#build-interactive-interfaces
2. **Centred with walls behind the copy** (`persistent-background`): The centred hero with the walls kept behind the copy on every screen, still and draggable.
   - Live: https://avaraui.com/view/component-wall/persistent-background
   - Best for: a hero where the screenshots are atmosphere behind the copy, on phones too
   - Avoid if: you want phones to show a clean hero with no wall
   - Traits: walls behind the copy on all screens, draggable, cameras held still
   - Install: `npx shadcn@latest add @avara-ui/component-wall-persistent-background`
   - Docs: https://avaraui.com/docs/nextjs/component-wall#centred-with-persistent-background
3. **Centred, walls hidden on phones** (`clean-mobile`): The centred hero with the walls hidden below lg, so phones show only the copy and tools.
   - Live: https://avaraui.com/view/component-wall/clean-mobile
   - Best for: a hero that must stay light and fast on phones while desktop keeps both walls moving
   - Avoid if: phones should still show the screenshots
   - Traits: two walls on desktop, no wall below lg, draggable
   - Install: `npx shadcn@latest add @avara-ui/component-wall-clean-mobile`
   - Docs: https://avaraui.com/docs/nextjs/component-wall#clean-mobile-view-no-background-animation
4. **One full-width background wall** (`single-background`): One full-width wall behind the centred copy, hidden below lg.
   - Live: https://avaraui.com/view/component-wall/single-background
   - Best for: a cinematic hero with a single backdrop of screenshots
   - Avoid if: you want a wall on each side of the copy
   - Traits: one background wall, no wall below lg, draggable
   - Install: `npx shadcn@latest add @avara-ui/component-wall-single-background`
   - Docs: https://avaraui.com/docs/nextjs/component-wall#clean-mobile-view-with-single-full-width-background-wall
5. **Copy beside one wall** (`split`): The copy on the left and a single wall filling the right, fading in under the copy.
   - Live: https://avaraui.com/view/component-wall/split
   - Best for: a conventional two-column hero with the wall as the visual
   - Avoid if: you want the copy centred
   - Traits: one wall, one camera, wall becomes a band under the copy on small screens
   - Install: `npx shadcn@latest add @avara-ui/component-wall-split`
   - Docs: https://avaraui.com/docs/nextjs/component-wall#copy-beside-the-wall

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `badge` | `&#123; label: string; href?: string &#125;` | — | The small link above the headline. |
| `heading` | `string` | — | The headline, revealed word by word. `&#123;word&#125;` is where `headingWords` take turns. |
| `headingWords` | `string[]` | — | Words that take turns at `&#123;word&#125;`, each blurring in like the headline did. |
| `wordInterval` | `number` | `2400` | Milliseconds each heading word stays. |
| `accent` | `string` | — | A word of the headline set in the primary colour. |
| `description` | `ReactNode` | — | The lead under it — a string, or inline JSX (it renders inside a `<p>`) to set a phrase apart. |
| `install` | `&#123; command: string &#125;` | — | The install line; `&#123;item&#125;` becomes the focused card's slug. Omit to drop the box. |
| `primaryAction`, `secondaryAction` | `&#123; label: string; href: string; icon?: ReactNode &#125;` | — | The primary button and the outlined one. |
| `trust` | `&#123; text: string; avatars?: &#123; src; alt? &#125;[]; rating?: number &#125;` | — | The trust line under the actions. |
| `items` | `&#123; title: string; image: string; slug?: string &#125;[]` | — | The cards on the wall, each in a 493:332 frame. `items`, `columns`, `order`, `interval`, `zoom`, `intro` and `onFocus` are passed straight to the [Image Wall](https://avaraui.com/docs/reactjs/image-wall). |
| `stack` | `ReactNode` | — | The tools — a [Tech Stack](https://avaraui.com/docs/reactjs/tech-stack), over the wall or closing the centred column (use `variant="marks"` there). Omit to drop the strip. |
| `columns` | `number` | `4` | Columns in one tile. |
| `order` | `"serial" \| "shuffle"` | `"serial"` | Card by card, or every card once per round in a random order. |
| `interval` | `number` | `4500` | Milliseconds the camera rests; `0` holds still. |
| `zoom` | `number` | `1.35` (`0.9` centred) | The camera's resting scale. |
| `intro` | `number` | `1800` | Milliseconds the camera drifts with no card in focus while the copy arrives, before landing on the first card. `0` starts on it. |
| `onFocus` | `(index: number) => void` | — | Called when the camera settles on a card. |
| `showMobileWall` | `boolean` | `true` | Whether the walls show below `lg`. Already `false` in Clean mobile view and Single background, which do not take it. |
| `mobileBackground` | `boolean` | `true` | Alias for `showMobileWall`. |
| `persistentBackground` | `boolean` | `false` | Keeps the walls behind the copy on small screens instead of a band under it. Already on in Persistent background, which does not take it. |
| `singleBackground` | `boolean` | `false` | Draws one wall across the whole hero instead of one on each side. Already on in Single background, which does not take it; `singleWall` is an alias. |
| `compactWall` | `boolean` | `true` | Deprecated; use `showMobileWall`. |
| `linkComponent` | `ElementType` | `"a"` | What renders every link; pass `next/link` in Next.js. |

## Works with other components

- Build on [Image Wall](https://avaraui.com/docs/reactjs/image-wall) directly for a wall without the hero copy.
- Follow it with [Bento Showcase](https://avaraui.com/docs/reactjs/bento-showcase) or [Pricing](https://avaraui.com/docs/reactjs/pricing).
- Use [Hero](https://avaraui.com/docs/reactjs/hero) for a conventional landing hero.

## Which layout should I use?

Centred puts the copy between two walls, Split puts it beside one wall on the right, and Persistent background keeps the walls behind the copy. Single background and Clean mobile view hide the walls below `lg`.

## How does the install line change?

The wall reports the card it has settled on. The hero puts that card's slug into the command and slides the old name out.

## How do I show the tools I build with?

Pass a Tech Stack as `stack`. Group the marks into batches; the strip shows one group at a time.

## Can I use it without Next.js?

Yes. Links render through `linkComponent`, which defaults to `<a>`, and the block imports nothing from `next/*`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/component-wall
