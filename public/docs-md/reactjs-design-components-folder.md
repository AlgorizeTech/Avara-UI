---
title: "Shadcn Components Folder"
description: "Shadcn Components Folder. A multi-tab folder showing live AI Chat, Analytics, Auth Form and Terminal components in a desktop window."
url: https://avaraui.com/docs/nextjs/design-components-folder
---

# Shadcn Components Folder

An animated folder (`DesignComponentsFolder`) that fans out eight component preview cards, plus `DesignFolderCards`, the same folder with a photo on each card, built with Tailwind CSS and CSS transitions.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/design-folder-cards.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/design-folder-cards
```

### Folder cards

The cards fan out of the folder once it scrolls into view, then retract one at a time. Hover lifts a card.

```tsx
import { DesignFolderCards } from "@/components/custom/blocks/DesignFolderCards";

export default function Showcase() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <DesignFolderCards color="primary" />
      </div>
    </div>
  );
}
```

## About Shadcn Components Folder

**What it is.** `DesignComponentsFolder` fans eight mini previews (Calendar, Data Table, Map, Breadcrumb, Dock, File Upload, Network Graph, Navbar) out of a folder, and each card links to its docs page. `DesignFolderCards` is the same folder and motion with a photo on each of the eight cards instead.

**How it is built.** Tailwind CSS and CSS transitions drawn from spring curves, with no animation library; the only npm dependency is `lucide-react`. The fan-out starts when an `IntersectionObserver` sees the folder, and the accent follows `--primary` or the `color` you pass.

**When to use it.** Use `DesignComponentsFolder` as a landing-page or docs-home showcase of your component library. Use `DesignFolderCards` when you want the same motion with your own photos instead of component previews. For general file/photo folders, use [Folder](https://avaraui.com/docs/reactjs/folder).

## For AI agents

**When to use**

- Interactive component-showcase folder (`DesignComponentsFolder`) or the same folder with a photo on each card (`DesignFolderCards`)

**When not to use**

- File/photo collection folders or upload drop targets — use [Folder](https://avaraui.com/docs/reactjs/folder)

**Agent notes**

- `DesignComponentsFolder` installs via `design-components-folder`; `DesignFolderCards` installs via `design-folder-cards`
- Leave `color` unset to inherit the active `--primary` theme token
- `DesignComponentsFolder` takes `cards` (up to eight `FolderCard`); the shipped ones sit in `DEFAULT_FOLDER_CARDS` at the top of its file. The "Design Components" wordmark is fixed; `DesignFolderCards` takes `images` (up to eight URLs), `imageComponent`, `color` and `className`
- Card links point at `/docs/nextjs/<slug>`: pass `disableLinks` or your own `linkComponent` in an app that has no such routes

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/design-components-folder

**When to use it.** An animated folder that fans out eight cards. Find out whether each card is a miniature component preview with a link, or just a photo.

**Gotchas:**

- `design-components-folder` takes a `cards` array (id, href, title, subtitle, file, tone, preview); the default cards link to this site's docs, so pass your own or set `disableLinks`.
- `design-folder-cards` takes `images` (up to eight URLs) and has no links.

### The 2 variants

1. **Components folder** (`components`): The folder fans out eight component preview cards in little windows, each a link.
   - Live: https://avaraui.com/view/design-components-folder/components
   - Best for: a landing page or docs home that shows off a component library
   - Avoid if: you only have photos to show
   - Traits: preview cards, links, cards array
   - Install: `npx shadcn@latest add @avara-ui/design-components-folder`
   - Docs: https://avaraui.com/docs/nextjs/design-components-folder#design-components-folder
2. **Folder with photo cards** (`photos`): The same folder and motion, with a photo on each of the eight cards.
   - Live: https://avaraui.com/view/design-components-folder/photos
   - Best for: a gallery, a portfolio or a team page
   - Avoid if: you want cards that link to pages with a title
   - Traits: photos, images array, no links
   - Install: `npx shadcn@latest add @avara-ui/design-folder-cards`
   - Docs: https://avaraui.com/docs/nextjs/design-components-folder#folder-cards

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `DesignComponentsFolder` | `color` | `string` | `undefined` | Accent for the folder and its cards. Accepts `"indigo"`, `"rose"`, `"emerald"`, `"zinc"` or any CSS color; it is applied by overriding the `--primary` variable on the wrapper. Left unset (or set to `"primary"`) it inherits your theme. |
| `DesignComponentsFolder` | `disableLinks` | `boolean` | `false` | Points every card at `#` and cancels the click, so the cards no longer navigate to the `/docs/nextjs` pages. |
| `DesignComponentsFolder` | `linkComponent` | `React.ElementType` | `"a"` | Element used for the card links. Pass `next/link` in Next.js for client-side navigation. |
| `DesignComponentsFolder` | `className` | `string` | `undefined` | Merged onto the outer section for layout overrides. |
| `DesignComponentsFolder` | `cards` | `FolderCard[]` | `DEFAULT_FOLDER_CARDS` | Up to eight cards: `id`, `href`, `title`, `subtitle`, `file`, `tone` and a `preview` node. |
| `DesignFolderCards` | `color` | `string` | `undefined` | Same accent resolution as the hub — a preset name, a CSS color, or unset to inherit the theme. |
| `DesignFolderCards` | `className` | `string` | `undefined` | Merged onto the outer section for layout overrides. |
| `DesignFolderCards` | `images` | `string[]` | `eight sample photos` | Image URLs for the cards, in the order they come out. Fewer than eight repeat from the start. |
| `DesignFolderCards` | `imageComponent` | `React.ElementType` | `"img"` | Element used for the card images, for example a wrapper around `next/image`. |

## Works with other components

- Compare with [Folder](https://avaraui.com/docs/reactjs/folder) for file/photo folders and [Designs Toolkit](https://avaraui.com/docs/reactjs/designs-toolkit) for section showcases.

## How do I change the accent color on DesignComponentsFolder?

Pass `color` as `indigo`, `rose`, `emerald`, `zinc` or any CSS color. The component writes it to `--primary` on its wrapper, and the folder fill and wordmark are derived from that variable. Leave `color` unset, or use `primary`, to inherit your theme.

## Why do the cards in DesignComponentsFolder link to /docs/nextjs pages?

Each default card's `href` is a docs path such as `/docs/nextjs/calendar`, set in `DEFAULT_FOLDER_CARDS`; pass your own `cards` to change it. In an app without those routes, set `disableLinks` so the cards render `#` and cancel the click. In Next.js, pass `linkComponent={Link}` from `next/link` to keep client-side navigation.

## Can I change the cards or the wordmark in DesignComponentsFolder?

Yes: pass `cards`, an array of up to eight `{ id, href, title, subtitle, file, tone, preview }`, where `preview` is the picture inside the little window. The shipped cards are `DEFAULT_FOLDER_CARDS` at the top of `DesignComponentsFolder`, so change one entry there. The "Design Components" wordmark is in `DesignFolderScene`, a file you own after install.

## What is the difference between DesignComponentsFolder and DesignFolderCards?

`DesignComponentsFolder` is the full scene: eight preview cards fan out and retract around a solid folder. `DesignFolderCards` is the same folder with the same motion, but each card is a photo you pass in `images` instead of a component preview that links to a page. They share one scene and install separately as `design-components-folder` and `design-folder-cards`.

## When does the DesignComponentsFolder animation play?

The cards fan out the first time the folder scrolls into view. After about two seconds one card at a time retracts into the folder and returns, and the loop pauses while the folder is off screen. Pointer hover lifts a card; touch input does not. The component does not read `prefers-reduced-motion`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/design-components-folder
