---
title: "Shadcn Review Section"
description: "Shadcn Review Section. Sixteen review and testimonial layouts: a drifting card marquee, spotlight quote, bento wall, rating summary, social post wall."
url: https://avaraui.com/docs/nextjs/reviews
---

# Shadcn Review Section

Sixteen testimonial layouts, from a drifting card marquee to a wall of posts and six editorial quotes from our templates, each its own install.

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

**What it is.** Sixteen testimonial layouts, each its own component and install. Six come from the site templates: `ReviewsEditorial` (Animora), `ReviewsCounter` (Orbique), `ReviewsChamfer` (Marvella), `ReviewsAtelier` (Artora), `ReviewsArc` (Homio) and `ReviewsStagger` (Mailora), rebuilt on theme tokens. The newer five: `ReviewsInset` (full review cards in a drifting marquee), `ReviewsSpotlight` (one big quote with its result and a rail of faces), `ReviewsBento` (mixed tiles), `ReviewsSummary` (an average, star filter, sort and helpful votes) and `ReviewsWall` (posts from X, LinkedIn and the web). The original five: `ReviewsSwitcher`, `ReviewsLoom`, `ReviewsMarquee`, `ReviewsStacked` and `ReviewsLogoCarousel`. All take `reviews` as `ReviewItem[]` except the wall, which takes `posts`.

**How it is built.** Plain React and CSS with theme tokens and the library's animated icons, and no animation library. Surfaces are white and lit by shadow with soft gray wells, content arrives with a blur-in, and `prefers-reduced-motion` shows the end state and stops autoplay.

**When to use it.** Use `ReviewsSummary` where buyers decide, `ReviewsBento` or `ReviewsSpotlight` for a landing page, `ReviewsInset` beside a heading when you have many reviews, and `ReviewsWall` when proof lives on social posts. Pick the marquee or `ReviewsStagger` for a lively row of short quotes, and the editorial ones (`ReviewsEditorial`, `ReviewsCounter`, `ReviewsChamfer`, `ReviewsAtelier`) when a few long quotes with portraits carry the page.

## For AI agents

**When to use**

- Client testimonials and social proof on a landing page or agency site
- A wall of short reviews (`ReviewsMarquee`) or a few featured quotes with portraits or logos

**When not to use**

- Collecting a rating from a visitor: use [Star Rating](https://avaraui.com/docs/reactjs/star-rating)
- Video-only testimonials with their own player: use [Video Player](https://avaraui.com/docs/reactjs/video-player)

**Agent notes**

- Sixteen registry items, one per layout: ask the user which one they want, then install only that item. Import each from its own file in `@/components/custom/blocks/`: `ReviewsInset` (`reviews-inset`), `ReviewsSpotlight` (`reviews-spotlight`), `ReviewsBento` (`reviews-bento`), `ReviewsSummary` (`reviews-summary`), `ReviewsGuestFavorite` (`reviews-guest-favorite`), `ReviewsWall` (`reviews-wall`), `ReviewsEditorial` (`reviews-editorial`), `ReviewsCounter` (`reviews-counter`), `ReviewsChamfer` (`reviews-chamfer`), `ReviewsAtelier` (`reviews-atelier`), `ReviewsArc` (`reviews-arc`), `ReviewsStagger` (`reviews-stagger`), `ReviewsSwitcher` (`reviews-switcher`), `ReviewsLoom` (`reviews-loom`), `ReviewsMarquee` (`reviews-marquee`), `ReviewsStacked` (`reviews-stacked`) or `ReviewsLogoCarousel` (`reviews-logo-carousel`), each named `<Name>Block`.
- `ReviewsBlock` with `variant` still works and forwards to the original five, but it makes `reviews` install all of them. Do not use it in new code.
- All but `ReviewsWall` take `reviews` as `ReviewItem[]` and show sample reviews without it, so replace them. `ReviewsSpotlight` and `ReviewsBento` read `metric` (an object with `value` and `label`); `ReviewsSummary` reads `title`, `date` (YYYY-MM-DD), `verified` and `helpful`.
- `autoSlide` is read by `ReviewsSpotlight`, `ReviewsStacked` and `ReviewsLoom`, `autoSlideInterval` by `ReviewsSpotlight` and `ReviewsStacked`, and `marqueeSpeed` by `ReviewsMarquee`, `ReviewsLogoCarousel` and `ReviewsLoom`.

**Ask before you pick.** This page has 16 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 16 options as live previews: https://avaraui.com/view/reviews

**When to use it.** A testimonials section. Sixteen designs: six taken from the site templates (an editorial quote, a counter quote, a chamfered portrait, an atelier quote, a tilted arc and a staggered loop), five newer ones (an inset accordion of reviews, a spotlight quote with its result, a bento wall, a rating summary with filter and sort, and a wall of social posts) and the original five: an interactive spotlight card with thumbnail switching and video play modal, an envelope that opens to a letter, rolling stacked cards, a logo-tab carousel with a quote card, and a wall of vertical marquee columns.

**Gotchas:**

- Each look is its own item with its own component (`ReviewsInset`, `ReviewsSpotlight`, `ReviewsBento`, `ReviewsSummary`, `ReviewsWall`, `ReviewsEditorial`, `ReviewsCounter`, `ReviewsChamfer`, `ReviewsAtelier`, `ReviewsArc`, `ReviewsStagger`, `ReviewsSwitcher`, `ReviewsLoom`, `ReviewsMarquee`, `ReviewsStacked`, `ReviewsLogoCarousel`, each in `<Name>Block`): install only the one the user picks. The old `reviews` item and its `variant` prop still work but install the original five.

### The 16 variants

1. **Tilted arc cards** (`arc`): Three cards on a tilted arc, the middle one leading, with arrows and tap-to-advance.
   - Live: https://avaraui.com/view/reviews/arc
   - Best for: consumer or service brands with short, friendly quotes
   - Avoid if: you need star ratings or metrics
   - Traits: arc, tilt, arrows, tap to advance
   - Install: `npx shadcn@latest add @avara-ui/reviews-arc`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-arc-three-cards-on-a-tilted-arc
2. **Staggered card loop** (`stagger`): Soft cards in a slow horizontal loop, every other one dropped lower.
   - Live: https://avaraui.com/view/reviews/stagger
   - Best for: a quiet row of proof under a headline
   - Avoid if: you want the reader to control the pace
   - Traits: horizontal marquee, staggered, pause on hover
   - Install: `npx shadcn@latest add @avara-ui/reviews-stagger`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-stagger-soft-cards-in-a-staggered-loop
3. **Editorial quote** (`editorial`): A sliding portrait beside a large quote whose lines arrive out of order, with a next-story preview.
   - Live: https://avaraui.com/view/reviews/editorial
   - Best for: a few long, editorial quotes
   - Avoid if: you have many short reviews
   - Traits: sliding portrait, line-by-line quote, next story preview
   - Install: `npx shadcn@latest add @avara-ui/reviews-editorial`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-editorial-a-sliding-portrait-and-a-quote-that-arrives-line-by-line
4. **Counter quote** (`counter`): A three-line quote with a 01/05 counter, grayscale face stack and a tall portrait.
   - Live: https://avaraui.com/view/reviews/counter
   - Best for: an agency or studio page
   - Avoid if: you want ratings or metrics shown
   - Traits: counter, face stack, tall portrait
   - Install: `npx shadcn@latest add @avara-ui/reviews-counter`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-counter-a-three-line-quote-with-a-01-05-counter
5. **Chamfered portrait** (`chamfer`): A cut-corner portrait, a large quote, dots and two headline numbers worked out from the reviews.
   - Live: https://avaraui.com/view/reviews/chamfer
   - Best for: a fashion or product brand
   - Avoid if: reviewers have no photos
   - Traits: chamfered portrait, headline numbers, dots
   - Install: `npx shadcn@latest add @avara-ui/reviews-chamfer`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-chamfer-a-cut-corner-portrait-with-headline-numbers
6. **Atelier quote** (`atelier`): A small square portrait with pill arrows, a large line-by-line quote and a quiet proof row.
   - Live: https://avaraui.com/view/reviews/atelier
   - Best for: a minimal studio or portfolio page
   - Avoid if: you need a dense layout
   - Traits: small portrait, pill arrows, proof row
   - Install: `npx shadcn@latest add @avara-ui/reviews-atelier`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-atelier-a-small-portrait-and-a-large-quote
7. **Inset review rows** (`inset`): Full review cards in a slow upward marquee, each with a soft well and a result chip.
   - Live: https://avaraui.com/view/reviews/inset
   - Best for: many reviews beside a heading and an average rating
   - Avoid if: you want every review visible at once
   - Traits: marquee scroll, inset cards, result chip, average rating
   - Install: `npx shadcn@latest add @avara-ui/reviews-inset`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-inset-review-cards-in-a-drifting-marquee
8. **Spotlight quote** (`spotlight`): One large quote with the customer's result beside it and a rail of faces with autoplay.
   - Live: https://avaraui.com/view/reviews/spotlight
   - Best for: a few strong, results-led testimonials on a landing page
   - Avoid if: you have many short reviews
   - Traits: large quote, result stat, face rail, autoplay
   - Install: `npx shadcn@latest add @avara-ui/reviews-spotlight`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-spotlight-one-big-quote-with-its-result
9. **Rating summary** (`summary`): Average score, a bar per star that filters the list, a sort control and helpful votes.
   - Live: https://avaraui.com/view/reviews/summary
   - Best for: product and pricing pages where buyers compare
   - Avoid if: you only have two or three quotes
   - Traits: star filter, sort, helpful vote, verified badge
   - Install: `npx shadcn@latest add @avara-ui/reviews-summary`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-summary-ratings-you-can-filter-and-sort
10. **Bento wall** (`bento`): A featured quote, the average rating, a result stat and short quotes in one bento grid.
   - Live: https://avaraui.com/view/reviews/bento
   - Best for: a landing page proof section that mixes quotes and numbers
   - Avoid if: your reviews are long paragraphs
   - Traits: bento grid, stat tile, rating tile, featured quote
   - Install: `npx shadcn@latest add @avara-ui/reviews-bento`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-bento-mixed-tiles-for-a-landing-page
11. **Wall of posts** (`wall`): A masonry wall of posts from X, LinkedIn and the web.
   - Live: https://avaraui.com/view/reviews/wall
   - Best for: proof that lives on social posts and public reviews
   - Avoid if: you only have private customer quotes
   - Traits: masonry, linked cards, show more
   - Install: `npx shadcn@latest add @avara-ui/reviews-wall`
   - Docs: https://avaraui.com/docs/nextjs/reviews#reviews-wall-posts-from-x-linkedin-and-the-web
12. **Interactive Testimonial Switcher** (`interactive-testimonial-switcher`): A spotlight testimonial card with interactive thumbnail switching, dynamic quotes, and video playback badge.
   - Live: https://avaraui.com/view/reviews/interactive-testimonial-switcher
   - Best for: spotlight video or high-profile client testimonials that visitors click to explore
   - Avoid if: you have text-only reviews without photos
   - Traits: spotlight card, thumbnail row, dynamic quote switcher, play modal
   - Install: `npx shadcn@latest add @avara-ui/reviews-switcher`
   - Docs: https://avaraui.com/docs/nextjs/reviews#interactive-testimonial-switcher
13. **Testimonial loom (envelope carousel)** (`testimonial-loom`): A 3D envelope opens, a ruled testimonial letter slides out and settles on the front with a postmark.
   - Live: https://avaraui.com/view/reviews/testimonial-loom
   - Best for: a few strong, personal testimonials that deserve a moment each
   - Avoid if: you have many short reviews to show at once
   - Traits: 3D envelope flap, letter card, rubber postmark, carousel
   - Install: `npx shadcn@latest add @avara-ui/reviews-loom`
   - Docs: https://avaraui.com/docs/nextjs/reviews#testimonial-loom-pro-envelope-carousel
14. **3D stacked cards carousel** (`stacked-carousel`): Three stacked portrait cards that roll into place with arrow navigation.
   - Live: https://avaraui.com/view/reviews/stacked-carousel
   - Best for: testimonials that come with a portrait of the person
   - Avoid if: you have no portraits or photos of reviewers
   - Traits: 3 stacked portrait cards, rolling rotation, arrow navigation
   - Install: `npx shadcn@latest add @avara-ui/reviews-stacked`
   - Docs: https://avaraui.com/docs/nextjs/reviews#3d-stacked-cards-carousel-with-rolling-motion-arrows
15. **Interactive brand logo carousel** (`logo-carousel`): Company logo tabs that switch a split testimonial quote card with the author's portrait.
   - Live: https://avaraui.com/view/reviews/logo-carousel
   - Best for: B2B proof: quotes from named companies, led by their logos
   - Avoid if: your reviewers are individuals with no company logos
   - Traits: company logo tabs, split quote card, author portrait
   - Install: `npx shadcn@latest add @avara-ui/reviews-logo-carousel`
   - Docs: https://avaraui.com/docs/nextjs/reviews#interactive-brand-logo-carousel
16. **Up-down vertical marquee** (`up-down-marquee`): Four infinite vertical columns of reviews scrolling up and down, pausing on hover.
   - Live: https://avaraui.com/view/reviews/up-down-marquee
   - Best for: a wall of many short reviews that shows volume
   - Avoid if: you have only a few reviews; you want visitors to read each one at their own pace
   - Traits: 4 infinite columns, alternating directions, pauses on hover
   - Install: `npx shadcn@latest add @avara-ui/reviews-marquee`
   - Docs: https://avaraui.com/docs/nextjs/reviews#updown-vertical-marquee

## Props Reference

### ReviewItem

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id / name / role / rating / content` | `string / number` | `required` | The review. `avatar` is optional and falls back to initials. |
| `title` | `string` | `undefined` | A headline, shown by `ReviewsSummary` and `ReviewsInset`. |
| `metric` | `{ value, label }` | `undefined` | A result such as `+40%` and `checkout conversion`, shown as a chip or a stat tile. |
| `date / verified / helpful` | `string / boolean / number` | `undefined` | Used by `ReviewsSummary`: an ISO date, a verified badge and the helpful count. |

### ReviewsInset

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | The rows. |
| `speed` | `number` | `28` | Scroll speed in pixels per second. No motion under reduced motion; the list scrolls by hand. |
| `title / subtitle` | `string` | `sample copy` | The heading beside the list. |

### ReviewsSpotlight

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | The quotes, one per face. |
| `autoSlide` | `boolean` | `true` | Moves on a timer. Pauses on hover and focus. |
| `autoSlideInterval` | `number` | `7000` | Milliseconds each review stays up. |
| `title / subtitle` | `string` | `sample copy` | The heading above the card. |

### ReviewsBento

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | First review fills the featured tile, the first other with a `metric` the stat tile, the next four the quote tiles. |
| `totalReviews` | `number` | `reviews.length` | The count on the rating tile. |
| `title / subtitle` | `string` | `sample copy` | The heading above the grid. |

### ReviewsGuestFavorite

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rating` | `number` | `5.0` | Overall rating score displayed inside the laurel wreath with count-up animation. |
| `title` | `string` | `"Guest favorite"` | Headline displayed below the rating score. |
| `subtitle` | `string` | `"This home is a guest favorite..."` | Supporting copy below the headline. |
| `distribution` | `RatingDistributionItem[]` | 5 to 1 bars | Array of `{ level, percentage }` driving the animated 5-to-1 rating bars. |
| `categories` | `RatingCategoryItem[]` | 6 categories | Array of `{ label, score, icon? }` for the category breakdown columns. |
| `showLaurel` | `boolean` | `true` | Shows or hides the left and right laurel wreaths around the score. |
| `className` | `string` | `undefined` | Classes merged onto the outer tray container. |

### ReviewsSummary

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | The list. The bars count whole-star ratings from it. |
| `listHeight` | `string` | `"28rem"` | Height of the scrolling review list. |
| `title` | `string` | `"Customer reviews"` | The heading on the score panel. |

### ReviewsWall

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `posts` | `ReviewPost[]` | `DEFAULT_POSTS` | Each has `id`, `name`, `message` and optionally `source`, `handle`, `avatar`, `rating`, `url`, `profile`. |
| `highlight` | `string` | `undefined` | A word to bold wherever a message mentions it. |
| `initialCount` | `number` | `6` | How many posts show before Show more. |
| `title / subtitle` | `string` | `sample copy` | The heading above the wall. |

### ReviewsEditorial

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | Name, role, avatar and content per review. A photo is used where the layout shows a portrait. |
| `label` | `string` | `"Partner feedback"` | Small text under the portrait. |
| `className` | `string` | `undefined` | Extra classes on the root. |

### ReviewsCounter

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | Name, role, avatar and content per review. A photo is used where the layout shows a portrait. |
| `caption` | `string` | `sample copy` | Text next to the face stack. |
| `className` | `string` | `undefined` | Extra classes on the root. |

### ReviewsChamfer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | Name, role, avatar and content per review. A photo is used where the layout shows a portrait. |
| `className` | `string` | `undefined` | Extra classes on the root. |

### ReviewsAtelier

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | Name, role, avatar and content per review. A photo is used where the layout shows a portrait. |
| `proof` | `string` | `sample copy` | Line next to the face stack. |
| `className` | `string` | `undefined` | Extra classes on the root. |

### ReviewsArc

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | Name, role, avatar and content per review. A photo is used where the layout shows a portrait. |
| `title / subtitle` | `string` | `sample copy` | The heading and the line under it. |
| `className` | `string` | `undefined` | Extra classes on the root. |

### ReviewsStagger

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `reviews` | `ReviewItem[]` | `sample reviews` | Name, role, avatar and content per review. A photo is used where the layout shows a portrait. |
| `title` | `string` | `sample copy` | The centred heading. |
| `duration` | `number` | `40` | Seconds for one loop. |
| `className` | `string` | `undefined` | Extra classes on the root. |

### The original five and shared props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `ReviewsVariant` | `"up-down-vertical-marquee"` | Only on the deprecated `ReviewsBlock`. The components have no `variant`. |
| `reviews` | `ReviewItem[]` | `DEFAULT_REVIEWS` | Array of review objects. |
| `autoSlide` | `boolean` | `true` | Auto-advance for the stacked and loom layouts. |
| `autoSlideInterval` | `number` | `4000` | Milliseconds between slides in `ReviewsStacked`. |
| `marqueeSpeed` | `number` | `100` | Seconds for one loop in the marquee, logo carousel and loom. |
| `className` | `string` | `undefined` | Extra classes on the section. |

## Works with other components

- Place it above a [CTA Section](https://avaraui.com/docs/reactjs/cta-section) so proof leads into the ask.
- Pair with [Pricing](https://avaraui.com/docs/reactjs/pricing) to reassure buyers before they choose a plan.
- Use [Star Rating](https://avaraui.com/docs/reactjs/star-rating) where visitors should leave a rating themselves.

## Which review layout should I install?

Use `ReviewsSummary` on a product or pricing page, `ReviewsBento` or `ReviewsSpotlight` on a landing page, `ReviewsInset` when you have many reviews and want a quiet list, `ReviewsWall` for posts from social sites, and `ReviewsMarquee` for a lively wall of short quotes. Each is its own item, so install only the one you use.

## How do I use my own reviews?

Pass `reviews` as an array of `ReviewItem`. The wall takes `posts` instead, where only `id`, `name` and `message` are required.

## Where did the editorial layouts come from?

They are the testimonial sections of our Animora, Orbique, Marvella, Artora, Homio and Mailora templates, rebuilt as standalone items: theme tokens instead of each template's palette, plain CSS instead of an animation library, and the shared `ReviewItem` data.

## How does the Reviews Summary count and filter?

It counts the whole-star rating of each item in `reviews`, so the bars always match the list. Pressing a bar filters to that rating and pressing it again clears it. Helpful votes are local state, so connect them to your API if you store them.

## Does the Spotlight move on its own?

Yes, every `autoSlideInterval` milliseconds, and it pauses while the pointer or focus is inside. It does not autoplay under `prefers-reduced-motion`. The faces are a tablist, so the arrow keys move between reviews.

## Can I use it without Next.js?

Yes. Nothing imports from `next/*`, and avatars are plain `<img>` elements, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/reviews
