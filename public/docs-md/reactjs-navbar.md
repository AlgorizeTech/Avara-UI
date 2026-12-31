---
title: "Shadcn Navbar"
description: "Shadcn Navbar. Four navbars: an e-commerce store header, a floating pill with a sliding indicator, a SaaS mega menu with a morphing panel."
url: https://avaraui.com/docs/nextjs/navbar
---

# Shadcn Navbar

Six navbars: an online-store header, a floating pill, a SaaS mega menu, a plain bar with dropdowns, the same bar on frosted glass, and a SaaS bar whose glass pill grows into the bar as you scroll.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/navbar-roamio.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/navbar-roamio
```

### Navbar Roamio: morphing travel search bar

Five illustrated category tabs, a multi-segment Where / When / Who search pill with date-range and flexible-month pickers, account and language modals, and a mobile search sheet.

```tsx
import { NavbarRoamioBlock } from "@/components/custom/blocks/NavbarRoamioBlock";

export default function TravelHeader() {
  return <NavbarRoamioBlock brandName="roamio" />;
}
```

## About Shadcn Navbar

**What it is.** Six navbars, each its own install. `navbar` is a store header with an announcement strip, search, a live cart and product mega menus. `navbar-pill` is a floating pill with a sliding active indicator. `navbar-mega` is a SaaS bar whose dropdowns share one panel that morphs between sections. `navbar-simple` is a conventional bar with Popover dropdowns and a `layout` of `left` or `center`, and `navbar-simple-glass` is the same bar on a frosted surface. `navbar-saas` is a SaaS bar whose frosted glass is a pill around the centre links at the top of the page and grows into a full-width bar on scroll, with a gradient call to action. All collapse into a slide-in menu on phones.

**How it is built.** Composed from this library's own [Popover](https://avaraui.com/docs/reactjs/popover), [Dialog](https://avaraui.com/docs/reactjs/dialog) and [Drawer](https://avaraui.com/docs/reactjs/drawer), with animated icons and theme tokens, and no animation library. Content blurs in with a short stagger, one pill slides under the hovered or active link, and everything honours `prefers-reduced-motion`. The SaaS bars share `ui-navbar-kit` (types, the phone menu), and their sample menus sit in `navbar-nav-data.tsx`.

**When to use it.** Pick `navbar` for a shop, `navbar-pill` for a landing page with up to six links, `navbar-mega` when a product has sections worth browsing, and `navbar-simple` for everything else, or `navbar-simple-glass` over imagery, and `navbar-saas` over a hero when you want the glass to react to scroll. Past about eight destinations, use `navbar-mega` or `navbar-simple`, not the pill.

## For AI agents

**When to use**

- The top navigation of a site: a store, a landing page, a product site or a docs site
- A header with dropdown menus, a search and a cart (`navbar`), or a floating indicator pill (`navbar-pill`)

**When not to use**

- Navigation down the side of an app: use [Sidebar Section](https://avaraui.com/docs/reactjs/sidebar)
- A trail showing where the visitor is: use [Breadcrumb](https://avaraui.com/docs/reactjs/breadcrumb)

**Agent notes**

- These are six separate items. Ask the user which one they want (`navbar`, `navbar-pill`, `navbar-mega`, `navbar-simple`, `navbar-simple-glass` or `navbar-saas`), then install only that one.
- Imports: `{ NavbarBlock }`, `{ NavbarPillBlock }`, `{ NavbarMegaBlock }`, `{ NavbarSimpleBlock }`, `{ NavbarSimpleGlassBlock }` or `{ NavbarSaasBlock }` from `@/components/custom/blocks/<Name>`. In Next.js pass `linkComponent={Link}` from `next/link`; the blocks never import it.
- The SaaS bars take `items` as `NavItem[]` (a `href` for a link, `items` for a dropdown); the store takes `categories`, `searchItems` and `cartItems`.

**Ask before you pick.** This page has 7 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 7 options as live previews: https://avaraui.com/view/navbar

**When to use it.** A site header in several designs: a store header, a floating pill, a mega-menu bar, a SaaS glass bar and a simple everyday header.

**Gotchas:**

- Each design is its own item; install only the one the user picks. Both simple headers take `layout`; set it from the index.

### The 7 variants

1. **Store navbar** (`store`): An announcement strip, search, a live cart and product mega menus with promos.
   - Live: https://avaraui.com/view/navbar/store
   - Best for: an online shop
   - Avoid if: you have no products or cart
   - Traits: announcement strip, command search, live cart, product mega menus
   - Install: `npx shadcn@latest add @avara-ui/navbar`
   - Docs: https://avaraui.com/docs/nextjs/navbar#store-navbar
2. **Floating pill** (`pill`): A floating pill with a sliding active indicator that narrows once the page scrolls.
   - Live: https://avaraui.com/view/navbar/pill
   - Best for: a landing page with up to six links
   - Avoid if: you have many sections or dropdowns
   - Traits: floating, sliding indicator, shrinks on scroll
   - Install: `npx shadcn@latest add @avara-ui/navbar-pill`
   - Docs: https://avaraui.com/docs/nextjs/navbar#navbar-pill-floating-bar-with-a-sliding-indicator
3. **Morphing mega menu** (`mega`): One panel that resizes and slides under each trigger instead of swapping.
   - Live: https://avaraui.com/view/navbar/mega
   - Best for: a product with sections worth browsing
   - Avoid if: you have only a few plain links
   - Traits: mega menu, morphing panel, hover triggers
   - Install: `npx shadcn@latest add @avara-ui/navbar-mega`
   - Docs: https://avaraui.com/docs/nextjs/navbar#navbar-mega-one-panel-that-morphs-between-sections
4. **Simple header** (`simple`): Logo, links after the logo and Popover dropdowns, with a slot at the right for extras.
   - Live: https://avaraui.com/view/navbar/simple
   - Best for: most sites that need a plain header
   - Avoid if: you want a mega menu or a floating bar
   - Traits: left links, dropdowns, right-hand slot
   - Install: `npx shadcn@latest add @avara-ui/navbar-simple`
   - Docs: https://avaraui.com/docs/nextjs/navbar#navbar-simple-logo-links-and-dropdowns
5. **Centered glass header** (`simple-glass`): The simple header with centered links on a frosted bar that blurs the page scrolling under it.
   - Live: https://avaraui.com/view/navbar/simple-glass
   - Best for: a header over imagery or a gradient
   - Avoid if: your page background is a flat opaque colour
   - Traits: centered links, frosted glass, backdrop blur
   - Install: `npx shadcn@latest add @avara-ui/navbar-simple-glass`
   - Set these props: `{"layout":"center"}`
   - Docs: https://avaraui.com/docs/nextjs/navbar#centered-and-glass
6. **SaaS glass navbar** (`saas`): A glass pill around the centre links that grows into a full-width bar on scroll, with a gradient call to action.
   - Live: https://avaraui.com/view/navbar/saas
   - Best for: a SaaS landing page with a hero under the header
   - Avoid if: you need a store cart or search; your page has no scroll
   - Traits: glass pill, grows on scroll, gradient call to action, popover dropdowns
   - Install: `npx shadcn@latest add @avara-ui/navbar-saas`
   - Docs: https://avaraui.com/docs/nextjs/navbar#navbar-saas-a-glass-pill-that-grows-into-the-bar
7. **Roamio travel search navbar** (`roamio`): Five category tabs, a morphing Where/When/Who search pill with date pickers, modals and a mobile search sheet.
   - Live: https://avaraui.com/view/navbar/roamio
   - Best for: a stays, experiences or travel marketplace
   - Avoid if: you only need plain navigation links
   - Traits: category tabs, morphing search pill, date range picker, mobile search sheet
   - Install: `npx shadcn@latest add @avara-ui/navbar-roamio`
   - Docs: https://avaraui.com/docs/nextjs/navbar#navbar-roamio-morphing-travel-search-bar

## Props Reference

### Navbar (store)

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | The accent. Accepts a named theme or a hex such as `"#8b5cf6"`. |
| `logoText` / `logo` | `string` / `ReactNode` | `"NUTRIFY"` | The brand name, or your own logo element, which replaces it. |
| `categories` | `NavbarCategory[]` | Sample catalogue | Each opens a mega menu: `products` (up to four), `groups` of link chips (two) and a `promo`. |
| `links` | `NavbarLink[]` | Hydration, Bundles | Plain links after the categories. |
| `searchItems` / `trending` | `NavbarSearchItem[]` / `string[]` | Sample products | What the search dialog can find, and the suggestions shown before typing. |
| `cartItems` / `onCartChange` | `NavbarCartItem[]` / `(items) => void` | Two sample lines | The cart's starting contents, and a callback with the new cart after every add, step or removal. |
| `freeShippingThreshold` | `number` | `80` | Spend that unlocks free delivery. Drives the cart's progress bar and the default announcement. |
| `announcement` | `string \| null` | Free delivery text | The strip above the bar. It folds away on scroll. `null` removes it. |
| `currency` | `string` | `"USD"` | ISO 4217 code used to format every price. |
| `checkoutHref` / `homeHref` | `string` | `"#"` | Where Checkout and the logo go. |
| `sticky` | `boolean` | `true` | Keeps the bar fixed to the top while the page scrolls. |
| `linkComponent` / `imageComponent` | `React.ElementType` | `"a"` / `"img"` | In Next.js pass `next/link` and, if you like, `next/image`. |

### Navbar Pill

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `links` | `{ label, href }[]` | Five sample links | The links in the pill. About six at most. |
| `activeHref` / `defaultActiveHref` / `onActiveChange` | `string` / `(href) => void` | First link | The selected link, controlled or not. It gets `aria-current="page"`. |
| `cta` / `signIn` | `{ label, href }` | Get started / Sign in | The button at the right, and a link that appears in the phone menu. |
| `color`, `logoText`, `logo`, `homeHref`, `sticky`, `linkComponent` |  |  | As in the store navbar. |

### Navbar Mega

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `NavItem[]` | Sample menu | A `label` with an `href` for a link, or `items` (`title`, `description`, `href`, `icon`, `badge`) for a dropdown, plus an optional `featured` card. |
| `signIn` / `cta` | `{ label, href }` | Sign in / Start free | The actions at the right. Pass `null` to remove one. |
| `color`, `logoText`, `logo`, `homeHref`, `sticky`, `linkComponent` |  |  | As in the store navbar. |

### Navbar Simple and Navbar Simple Glass

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `NavItem[]` | Sample menu | Links and Popover dropdowns, in the same shape as Navbar Mega. |
| `layout` | `"left" \| "center"` | `"left"` | Links after the logo, or in the middle. |
| `children` | `ReactNode` |  | A slot at the right, before the buttons. |
| `signIn`, `cta`, `color`, `logoText`, `logo`, `homeHref`, `sticky`, `linkComponent` |  |  | As in Navbar Mega. |

### Navbar SaaS

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `NavItem[]` | Sample menu | Links and Popover dropdowns, in the same shape as Navbar Mega. The glass pill wraps these links. |
| `scrolled` | `boolean` | Follows the page | Forces the full-width bar (`true`) or the pill (`false`). |
| `sticky` | `boolean` | `true` | Sticks to the top of the page while scrolling. |
| `children` | `ReactNode` |  | A slot at the right, before the buttons, such as a theme switch. |
| `signIn`, `cta`, `logoText`, `logo`, `homeHref`, `linkComponent` |  |  | As in Navbar Simple. `cta` is drawn as the gradient pill with an icon chip. |

### NavbarRoamio

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `brandName` / `homeHref` | `string` | `"roamio"` / `"/"` | The brand wordmark beside the pin mark and the link destination of the logo. |
| `activeTab` / `onTabChange` | `AirbnbTab` / `(tab) => void` | `"all"` | Controls the active category tab (`"all" \| "homes" \| "hotels" \| "experiences" \| "services"`). |
| `alwaysCompact` | `boolean` | `false` | Keeps the search pill in its compact top-bar form even before scrolling. |
| `nonSticky` | `boolean` | `false` | Renders the header inline instead of fixed to the top of the viewport. |
| `hideAllTab` | `boolean` | `false` | Hides the `All` tab from the desktop category switcher. |
| `hideMobileCategories` / `hideMobileHeader` / `hideMobileBottomNav` | `boolean` | `false` | Toggles the mobile category strip, mobile header, or mobile bottom navigation bar. |
| `onSearch` | `(query) => void` |  | Called when the user clicks Search with `&#123; tab, location, dateLabel, guests &#125;`. |
| `linkComponent` | `React.ElementType` | `"a"` | Element used for navigation links (pass `next/link` in Next.js). |

## Works with other components

- Pair with [Product Details](https://avaraui.com/docs/reactjs/product-details) for the page a product card opens.
- Close the page with [Footer](https://avaraui.com/docs/reactjs/footer).
- For app navigation beside the content, use [Sidebar Section](https://avaraui.com/docs/reactjs/sidebar) instead.

## Which navbar do I install?

A shop with a cart and search wants `navbar`. A landing page with a handful of links wants `navbar-pill`. A product with sections to browse wants `navbar-mega`. Anything else wants `navbar-simple`, `navbar-simple-glass` for a frosted bar, or `navbar-saas` for a glass pill that grows into the bar on scroll. Each installs on its own.

## How do I connect my own cart?

Pass your lines as `cartItems` and listen to `onCartChange`. The block keeps the live cart itself, so quick-add on a card, the quantity steppers and removal all update the badge and subtotal; the callback gives you the new array to save.

## How do I open the search?

Click the search field, press `⌘K` or `Ctrl+K`, or tap the search icon on a phone. Typing filters `searchItems`, `ArrowDown` moves into the results and `Enter` opens the first one.

## Does the mega menu work with a keyboard?

Yes. Press `Enter` or `ArrowDown` on a category to open it, with `ArrowDown` moving focus into the panel, and `Escape` closes it.

## How do I see the mobile menu?

Switch the preview to a phone width. Below the `lg` breakpoint the categories collapse into a menu button that opens a drawer with product grids, link chips and a promo for each category.

---

Live previews and every example: https://avaraui.com/docs/nextjs/navbar
