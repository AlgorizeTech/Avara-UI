---
title: "Shadcn Review Section"
description: "A review and testimonial section with either a rotating 3D globe marquee or a 3D stacked portrait carousel with arrow navigation. Free shadcn/ui Review Section."
url: https://avaraui.com/docs/nextjs/reviews
---

# Shadcn Review Section

A testimonials section in five layouts, from a marquee to a stacked carousel.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/reviews-logo-carousel.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/reviews-logo-carousel
```

### Interactive Brand Logo Carousel

- Render `ReviewsLogoCarousel` with `reviews`; each review's `logo` and `company` make its tab.

```tsx
import { ReviewsLogoCarousel } from "@/components/custom/blocks/ReviewsLogoCarouselBlock";

export default function LogoCarouselDemo() {
  return <ReviewsLogoCarousel />;
}
```

## About Shadcn Review Section

**What it is.** A review and testimonial section in five components, one per layout: `ReviewsSwitcher`, `ReviewsLoom`, `ReviewsMarquee`, `ReviewsStacked` and `ReviewsLogoCarousel`. Pass `reviews` as `ReviewItem[]` with a name, role, avatar, rating and quote; set `title` and `subtitle` for the heading.

**How it is built.** Plain React and CSS with theme tokens, `lucide-react` icons and the library's Star Rating, and no animation library. The carousels use CSS transitions and the optional `autoSlide` timer; the marquee moves four columns, two up and two down, and pauses on hover.

**When to use it.** Use it for social proof near the end of a landing page. Pick the marquee for a lively wall of short quotes, the stacked or logo carousel for a few longer quotes, and the switcher when some reviews are videos.

## For AI agents

**When to use**

- Client testimonials and social proof on a landing page or agency site
- A wall of short reviews (`ReviewsMarquee`) or a few featured quotes with portraits or logos

**When not to use**

- Collecting a rating from a visitor: use [Star Rating](https://avaraui.com/docs/reactjs/star-rating)
- Video-only testimonials with their own player: use [Video Player](https://avaraui.com/docs/reactjs/video-player)

**Agent notes**

- Five registry items, one per layout: ask the user which one they want, then install only that item. Import it from its own file: `ReviewsSwitcher` (`reviews-switcher`), `ReviewsLoom` (`reviews-loom`), `ReviewsMarquee` (`reviews-marquee`), `ReviewsStacked` (`reviews-stacked`) or `ReviewsLogoCarousel` (`reviews-logo-carousel`), each from `@/components/custom/blocks/<Name>Block`.
- `ReviewsBlock` with `variant` still works and forwards to these, but it makes `reviews` install all five. Do not use it in new code.
- `reviews` takes `ReviewItem[]`. Without it the block shows built-in sample reviews, so replace them.
- `autoSlide` is read by `ReviewsStacked` and `ReviewsLoom`, `autoSlideInterval` by `ReviewsStacked`, and `marqueeSpeed` by `ReviewsMarquee`, `ReviewsLogoCarousel` and `ReviewsLoom`. `ReviewsSwitcher` has none of them.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/reviews

**When to use it.** A testimonials section. Five designs: an interactive spotlight card with thumbnail switching and video play modal, an envelope that opens to a letter, rolling stacked cards, a logo-tab carousel with a quote card, and a wall of vertical marquee columns.

**Gotchas:**

- Each look is its own item with its own component (`ReviewsSwitcher`, `ReviewsLoom`, `ReviewsMarquee`, `ReviewsStacked`, `ReviewsLogoCarousel`, each in `<Name>Block`): install only the one the user picks. The old `reviews` item and its `variant` prop still work but install all five.

### The 5 variants

1. **Interactive Testimonial Switcher** (`interactive-testimonial-switcher`): A spotlight testimonial card with interactive thumbnail switching, dynamic quotes, and video playback badge.
   - Live: https://avaraui.com/view/reviews/interactive-testimonial-switcher
   - Best for: spotlight video or high-profile client testimonials that visitors click to explore
   - Avoid if: you have text-only reviews without photos
   - Traits: spotlight card, thumbnail row, dynamic quote switcher, play modal
   - Install: `npx shadcn@latest add @avara-ui/reviews-switcher`
   - Docs: https://avaraui.com/docs/nextjs/reviews#interactive-testimonial-switcher
2. **Testimonial loom (envelope carousel)** (`testimonial-loom`): A 3D envelope opens, a ruled testimonial letter slides out and settles on the front with a postmark.
   - Live: https://avaraui.com/view/reviews/testimonial-loom
   - Best for: a few strong, personal testimonials that deserve a moment each
   - Avoid if: you have many short reviews to show at once
   - Traits: 3D envelope flap, letter card, rubber postmark, carousel
   - Install: `npx shadcn@latest add @avara-ui/reviews-loom`
   - Docs: https://avaraui.com/docs/nextjs/reviews#testimonial-loom-pro-envelope-carousel
3. **3D stacked cards carousel** (`stacked-carousel`): Three stacked portrait cards that roll into place with arrow navigation.
   - Live: https://avaraui.com/view/reviews/stacked-carousel
   - Best for: testimonials that come with a portrait of the person
   - Avoid if: you have no portraits or photos of reviewers
   - Traits: 3 stacked portrait cards, rolling rotation, arrow navigation
   - Install: `npx shadcn@latest add @avara-ui/reviews-stacked`
   - Docs: https://avaraui.com/docs/nextjs/reviews#3d-stacked-cards-carousel-with-rolling-motion-arrows
4. **Interactive brand logo carousel** (`logo-carousel`): Company logo tabs that switch a split testimonial quote card with the author's portrait.
   - Live: https://avaraui.com/view/reviews/logo-carousel
   - Best for: B2B proof: quotes from named companies, led by their logos
   - Avoid if: your reviewers are individuals with no company logos
   - Traits: company logo tabs, split quote card, author portrait
   - Install: `npx shadcn@latest add @avara-ui/reviews-logo-carousel`
   - Docs: https://avaraui.com/docs/nextjs/reviews#interactive-brand-logo-carousel
5. **Up-down vertical marquee** (`up-down-marquee`): Four infinite vertical columns of reviews scrolling up and down, pausing on hover.
   - Live: https://avaraui.com/view/reviews/up-down-marquee
   - Best for: a wall of many short reviews that shows volume
   - Avoid if: you have only a few reviews; you want visitors to read each one at their own pace
   - Traits: 4 infinite columns, alternating directions, pauses on hover
   - Install: `npx shadcn@latest add @avara-ui/reviews-marquee`
   - Docs: https://avaraui.com/docs/nextjs/reviews#updown-vertical-marquee

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `ReviewsVariant` | `"up-down-vertical-marquee"` | Only on the deprecated `ReviewsBlock`, which renders the matching component below. The five components have no `variant`. |
| `title` | `string` | `"Loved by Teams Worldwide"` | Main headline text rendered at the top of the reviews section. |
| `subtitle` | `string` | `"See what founders, designers, and engineers are saying..."` | Supporting paragraph description displayed below the title. |
| `reviews` | `ReviewItem[]` | `DEFAULT_REVIEWS` | Array of review objects with `id`, `name`, `role`, `avatar`, `rating`, and `content`. |
| `autoSlide` | `boolean` | `true` | Enables automatic card sliding for stacked carousel variants. |
| `autoSlideInterval` | `number` | `5000` | Interval duration in milliseconds for auto-sliding stacked cards. |
| `className` | `string` | `undefined` | Additional custom Tailwind CSS class names applied to the container. |

## Works with other components

- Place it above a [CTA Section](https://avaraui.com/docs/reactjs/cta-section) so proof leads into the ask.
- Pair with [Pricing](https://avaraui.com/docs/reactjs/pricing) to reassure buyers before they choose a plan.
- Use [Star Rating](https://avaraui.com/docs/reactjs/star-rating) where visitors should leave a rating themselves.

## Which review layout should I pick?

Use `ReviewsMarquee` for many short quotes, `ReviewsStacked` for three portrait cards, `ReviewsLogoCarousel` for quotes tied to company logos, and `ReviewsSwitcher` or `ReviewsLoom` for a featured quote with a thumbnail switcher. Each is its own item, so install only the one you use.

## How do I use my own reviews?

Pass `reviews` as an array of `ReviewItem`. Each has a name, role, avatar, rating and quote text.

## Can the carousels move on their own?

Yes. Set `autoSlide` (`ReviewsStacked`, `ReviewsLoom`) and optionally `autoSlideInterval` in milliseconds (`ReviewsStacked`). The arrow buttons always work.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*` and uses plain `<img>` elements, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/reviews
