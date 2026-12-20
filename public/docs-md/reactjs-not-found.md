---
title: "Shadcn 404 Page"
description: "Shadcn 404 Page. Five animated full-page 404 designs: hyperspace, blueprint, search, broken link and map."
url: https://avaraui.com/docs/nextjs/not-found
---

# Shadcn 404 Page

Five animated 404 pages with soft blur-in motion and links back into your site.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/not-found-map.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/not-found-map
```

### Map: off the map, back on a route

```tsx
import { MapNotFoundSection } from "@/components/custom/blocks/NotFoundMapBlock";

export default function NotFound() {
  return (
    <MapNotFoundSection
      title="Looks like you're off the map"
      description="We couldn't find a page at this address. Let's get you back on a route we know."
    />
  );
}
```

## About Shadcn 404 Page

**What it is.** A full-page "page not found" screen in five designs, each its own item: `HyperspaceNotFoundSection`, `AnimatedBeamNotFoundSection` (the blueprint), `SearchNotFoundSection`, `BrokenLinkNotFoundSection` and `MapNotFoundSection`.

**How it is built.** Plain React and CSS keyframes with theme tokens, and animated icons from `ui-animated-icons`. Everything blurs in top to bottom, loops pause while the page is off screen, and `prefers-reduced-motion` shows the end state. The accent follows `color` or your theme's primary.

**When to use it.** As the missing-route page of a site. Pick Search for large sites, Map for shops and travel, Blueprint for builders and design tools, Hyperspace or Broken link for developer products.

## For AI agents

**When to use**

- A site's not-found page (`not-found.tsx` in Next.js or a catch-all route)
- A dead-end screen that should offer links back into the site

**When not to**

- A server or application failure: use [Error](https://avaraui.com/docs/reactjs/error)
- A small empty state inside a page: use [Alert](https://avaraui.com/docs/reactjs/alert)

**Agent notes**

- Five items: ask the user which design they want, then install only that one. `not-found-hyperspace`, `not-found-animated-beam` (blueprint), `not-found-search`, `not-found-broken-link` and `not-found-map` export `HyperspaceNotFoundSection`, `AnimatedBeamNotFoundSection`, `SearchNotFoundSection`, `BrokenLinkNotFoundSection` and `MapNotFoundSection`.
- `primaryAction` and `secondaryAction` take `NotFoundAction`, and `shortcuts` takes `ShortcutItem[]`. Search takes `suggestions` (`NotFoundSuggestion[]`) instead, and Broken link takes `path`.
- Pass `linkComponent` (for example `Link` from `next/link`) so links use the router, and `className="min-h-screen"` to fill the page.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/not-found

**When to use it.** A full-page 404 in five animated designs: a hyperspace warp, an architectural blueprint, a search with suggestions, a broken link and a lost map.

**When to use something else:**

- [Error](https://avaraui.com/docs/reactjs/error): for a runtime error page rather than a missing page.

**Gotchas:**

- Each design is its own item (`not-found-hyperspace`, `not-found-animated-beam`, `not-found-search`, `not-found-broken-link`, `not-found-map`): install only the one the user picks. Pass `linkComponent` to use a router link and `className="min-h-screen"` to fill the page.

### The 5 variants

1. **Search** (`search`): A search field and a suggestions card with category tabs, so visitors find the page they meant.
   - Live: https://avaraui.com/view/not-found/search
   - Best for: docs, SaaS and content sites with many pages
   - Avoid if: you have only a few pages to point to
   - Traits: search field, sliding pill tabs, filtering suggestions, hover pill rows
   - Install: `npx shadcn@latest add @avara-ui/not-found-search`
   - Docs: https://avaraui.com/docs/nextjs/not-found#search-find-the-page-you-meant
2. **Map** (`map`): Drifting topographic contours with a route that draws itself to a bobbing question-mark pin.
   - Live: https://avaraui.com/view/not-found/map
   - Best for: shops, travel, delivery and store-locator sites
   - Avoid if: your product has nothing to do with places or routes
   - Traits: topographic contours, self-drawing route, bobbing pin, shortcuts
   - Install: `npx shadcn@latest add @avara-ui/not-found-map`
   - Docs: https://avaraui.com/docs/nextjs/not-found#map-off-the-map-back-on-a-route
3. **Broken link** (`broken-link`): A plug and socket that drift toward each other, with the failed address struck through.
   - Live: https://avaraui.com/view/not-found/broken-link
   - Best for: developer tools, APIs and connected products
   - Avoid if: you want a calm, text-led page
   - Traits: plug and socket, spark in the gap, address chip, shortcuts
   - Install: `npx shadcn@latest add @avara-ui/not-found-broken-link`
   - Docs: https://avaraui.com/docs/nextjs/not-found#broken-link-a-plug-that-never-quite-connects
4. **Hyperspace** (`hyperspace`): Light streaks fly out of a soft glow behind a focus-pulled 404.
   - Live: https://avaraui.com/view/not-found/hyperspace
   - Best for: a classic, atmospheric 404 for tech and product sites
   - Avoid if: your brand is flat and quiet
   - Traits: warp streaks, soft glow, blur-in 404, shortcut pills
   - Install: `npx shadcn@latest add @avara-ui/not-found-hyperspace`
   - Docs: https://avaraui.com/docs/nextjs/not-found#hyperspace-streaks-out-of-a-soft-glow
5. **Blueprint** (`blueprint`): A CAD floor plan that draws itself, with a marked gap where the route is missing.
   - Live: https://avaraui.com/view/not-found/blueprint
   - Best for: architecture, engineering and design-tool sites
   - Avoid if: you want a playful or cosmic 404
   - Traits: self-drawing plan, dimension line, scan beam, sheet index
   - Install: `npx shadcn@latest add @avara-ui/not-found-animated-beam`
   - Docs: https://avaraui.com/docs/nextjs/not-found#blueprint-a-floor-plan-that-sketches-itself

## Props Reference

All five share the first group. The second group is read by Hyperspace, Blueprint, Broken link and Map only.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | `"404"` | The status code, shown large. |
| `title` | `string` | per design | Main heading. |
| `description` | `string` | per design | One or two sentences on what happened and what to do. |
| `primaryAction` | `NotFoundAction` | per design | Accent button: `label`, `href`, `onClick`, `icon`. |
| `secondaryAction` | `NotFoundAction` | Back to home | Soft button, same shape. |
| `color` | `string` | theme primary | Accent colour. |
| `linkComponent` | `ElementType` | `"a"` | Router link used for every link. |
| `className` | `string` | `""` | Classes for the section, such as `min-h-screen`. |
| `shortcutsTitle` | `string` | per design | Label above the shortcuts. |
| `shortcuts` | `ShortcutItem[]` | per design | Quick links. |
| `showShortcuts` | `boolean` | `true` | Hides the shortcuts. |

### SearchNotFoundSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `suggestions` | `NotFoundSuggestion[]` | six pages | Pages to offer. Each `category` becomes a tab. |
| `placeholder` | `string` | per design | Search field placeholder. |
| `onSearch` | `(query: string) => void` | `undefined` | Runs when the search is submitted. |

### BrokenLinkNotFoundSection and AnimatedBeamNotFoundSection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `path` | `string` | `"/docs/old-page"` | Broken link: the failed address, shown struck through. |
| `sheet` | `string` | `"Sheet 404 · Route not found"` | Blueprint: label in the drawing's title block. |

## Works with other components

- Use [Error](https://avaraui.com/docs/reactjs/error) for server failures so the two pages match.
- Keep a [Navbar](https://avaraui.com/docs/reactjs/navbar) and [Footer](https://avaraui.com/docs/reactjs/footer) around it so visitors can leave the dead end.

## Which 404 design should I pick?

Search for big sites where visitors know what they wanted, Map for shops, travel and delivery, Blueprint for builders and design tools, Hyperspace and Broken link for developer products.

## How do I use it as not-found.tsx?

Render the design from `not-found.tsx`, pass `linkComponent={Link}` from your router and `className="min-h-screen"`. The blocks import nothing from `next/*`.

## How do I change the 404 text and buttons?

Pass `code`, `title` and `description` for the words, and `primaryAction` and `secondaryAction` for the buttons.

## How does the search design filter pages?

It matches the typed text against each suggestion's label and description, and the tabs are the distinct `category` values. Pass `onSearch` to run your own search on submit.

## Can I turn off the shortcuts list?

Yes. Pass `showShortcuts={false}`, or pass your own `shortcuts` and `shortcutsTitle`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/not-found
