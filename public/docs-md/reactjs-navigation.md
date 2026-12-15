---
title: "Shadcn Navigation Menu"
description: "Shadcn Navigation Menu. A floating pill nav with one dropdown panel that morphs between menus, a sliding active pill and a hover pill that follows the pointer."
url: https://avaraui.com/docs/nextjs/navigation
---

# Shadcn Navigation Menu

A floating pill nav with one dropdown panel that morphs between menus, a sliding active pill and a hover pill that follows the pointer.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/navigation-menu-split.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/navigation-menu-split
```

## Sub links

Point at a row on the left and the gray well on the right swaps to that row's own sub links.

- Wrap `NavigationMenuSplit` around a list of rows and a well. Each row's `value` picks the pane it shows.

```tsx
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLabel,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/custom/blocks/NavigationMenu";
import {
  NavigationMenuSplit,
  NavigationMenuSplitList,
  NavigationMenuSplitPane,
  NavigationMenuSplitPanes,
  NavigationMenuSplitTrigger,
} from "@/components/custom/blocks/NavigationMenuSplit";
import {
  ChartLineIcon,
  LifeBuoyIcon,
  RocketIcon,
  ShieldCheckIcon,
  UsersIcon,
  WebhookIcon,
  WorkflowIcon,
} from "@/components/custom/ui/animated-icons";

export default function ProductNav() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <NavigationMenu defaultValue="product">
        <NavigationMenuList>
          <NavigationMenuItem value="product">
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[17rem] sm:w-[36rem]">
              <NavigationMenuSplit defaultValue="analytics">
                <NavigationMenuSplitList>
                  <NavigationMenuSplitTrigger value="analytics" icon={ChartLineIcon}>Analytics</NavigationMenuSplitTrigger>
                  <NavigationMenuSplitTrigger value="automations" icon={WorkflowIcon}>Automations</NavigationMenuSplitTrigger>
                  <NavigationMenuSplitTrigger value="integrations" icon={WebhookIcon}>Integrations</NavigationMenuSplitTrigger>
                  <NavigationMenuSplitTrigger value="security" icon={ShieldCheckIcon}>Security</NavigationMenuSplitTrigger>
                </NavigationMenuSplitList>
                <NavigationMenuSplitPanes>
                  <NavigationMenuSplitPane value="analytics">
                    <NavigationMenuLabel>Analytics</NavigationMenuLabel>
                    <NavigationMenuLink href="#" description="Live metrics for every team.">Dashboards</NavigationMenuLink>
                    <NavigationMenuLink href="#" description="See where people drop off.">Funnels</NavigationMenuLink>
                    <NavigationMenuLink href="#" description="Share a weekly summary.">Reports</NavigationMenuLink>
                  </NavigationMenuSplitPane>
                  <NavigationMenuSplitPane value="automations">
                    <NavigationMenuLabel>Automations</NavigationMenuLabel>
                    <NavigationMenuLink href="#" description="Build flows without code.">Workflows</NavigationMenuLink>
                    <NavigationMenuLink href="#" description="Start on any event.">Triggers</NavigationMenuLink>
                    <NavigationMenuLink href="#" description="Run on a timer.">Schedules</NavigationMenuLink>
                  </NavigationMenuSplitPane>
                  <NavigationMenuSplitPane value="integrations">
                    <NavigationMenuLabel>Integrations</NavigationMenuLabel>
                    <NavigationMenuLink href="#" description="Over 120 connected tools.">Browse all</NavigationMenuLink>
                    <NavigationMenuLink href="#" description="Build on our endpoints.">API</NavigationMenuLink>
                    <NavigationMenuLink href="#" description="Push events to your app.">Webhooks</NavigationMenuLink>
                  </NavigationMenuSplitPane>
                  <NavigationMenuSplitPane value="security">
                    <NavigationMenuLabel>Security</NavigationMenuLabel>
                    <NavigationMenuLink href="#" description="Okta, Google and more.">Single sign-on</NavigationMenuLink>
                    <NavigationMenuLink href="#" description="Every change, recorded.">Audit logs</NavigationMenuLink>
                    <NavigationMenuLink href="#" description="SOC 2 and GDPR.">Compliance</NavigationMenuLink>
                  </NavigationMenuSplitPane>
                </NavigationMenuSplitPanes>
              </NavigationMenuSplit>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="company">
            <NavigationMenuTrigger>Company</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[17rem] sm:w-[20rem]">
              <NavigationMenuLink href="#" icon={UsersIcon} description="The people behind the product.">
                About us
              </NavigationMenuLink>
              <NavigationMenuLink href="#" icon={RocketIcon} description="Join a small, fast team.">
                Careers
              </NavigationMenuLink>
              <NavigationMenuLink href="#" icon={LifeBuoyIcon} description="Talk to a real person.">
                Contact
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="pricing">
            <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
```

## About Shadcn Navigation Menu

**What it is.** `NavigationMenu` is a floating pill of links and dropdown triggers. An active pill slides to the current page, a fainter pill follows the pointer, and every dropdown shares one panel that grows, shrinks and blurs from menu to menu.

**How it is built.** Plain React, Tailwind and the shared animated icons, with no animation library. The panel and pills move with CSS transitions on the Soft settle curve, and rows blur in with the Web Animations API. Everything reads the shadcn theme tokens, and `prefers-reduced-motion` shows the end state at once.

**When to use it.** Use it for a marketing site header or a section switcher. It is the centre piece only, so put your logo and call to action beside it, or take [Navbar](https://avaraui.com/docs/reactjs/navbar) for a complete header with a mobile drawer.

## For AI agents

**When to use**

- A site header or section switcher with links and grouped dropdown panels

**When not to use**

- A full header with logo, actions and a mobile drawer — use [Navbar](https://avaraui.com/docs/reactjs/navbar)
- Desktop File/Edit/View command bars — use [Menubar](https://avaraui.com/docs/reactjs/menubar)
- Position in a hierarchy — use [Breadcrumb](https://avaraui.com/docs/reactjs/breadcrumb)

**Agent notes**

- Two items: `navigation-menu` (`@/components/custom/blocks/NavigationMenu`) is the bar, and `navigation-menu-split` (`@/components/custom/blocks/NavigationMenuSplit`) is the optional sub-links flyout. Ask whether the user wants sub links, then install `navigation-menu` alone or with the flyout. There is no `variant` or `color` prop.
- Keep the hierarchy `NavigationMenu` → `NavigationMenuList` → `NavigationMenuItem` → `NavigationMenuTrigger` + `NavigationMenuContent` (or a `NavigationMenuLink`). Every item needs a unique `value`.
- It renders plain `<a>` links. Pass your router's navigation in `onClick`, or wrap the link yourself.
- Give `NavigationMenuContent` an explicit width in `className` (`w-[17rem] sm:w-[34rem]`). The panel sizes itself from it and clamps to the screen.
- For a menu with sub links, install `navigation-menu-split` and use `NavigationMenuSplit` inside `NavigationMenuContent`: `NavigationMenuSplitList` holds `NavigationMenuSplitTrigger` rows, `NavigationMenuSplitPanes` holds one `NavigationMenuSplitPane` per row, and each row's `value` must equal its pane's `value`.
- Icons come from `@/components/custom/ui/animated-icons`, and it installs with the item.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/navigation

**When to use it.** A floating pill nav with one dropdown panel that morphs between menus, and an optional split flyout for sub links inside a panel.

**When to use something else:**

- [Navbar](https://avaraui.com/docs/reactjs/navbar): for a complete header with a logo, actions and a mobile drawer.
- [Menubar](https://avaraui.com/docs/reactjs/menubar): for File/Edit/View command menus in an app.

**Gotchas:**

- The split flyout only works inside a `NavigationMenuContent`, so `navigation-menu-split` is added next to `navigation-menu`, never on its own.
- `navigation-menu` still re-exports the split parts for one release, so old imports keep working; new code imports them from `NavigationMenuSplit`.

### The 2 variants

1. **Dropdown panels** (`panels`): A pill bar of links and triggers; one shared panel opens under it and morphs between menus.
   - Live: https://avaraui.com/view/navigation/panels
   - Best for: a marketing site header or a section switcher
   - Avoid if: the menu needs a second column of sub links
   - Traits: sliding active pill, hover pill, one morphing panel
   - Install: `npx shadcn@latest add @avara-ui/navigation-menu`
   - Docs: https://avaraui.com/docs/nextjs/navigation#with-dropdown-panels
2. **Sub links flyout** (`sub-links`): Inside a panel, rows on the left swap a gray well on the right; on phones each row expands in place.
   - Live: https://avaraui.com/view/navigation/sub-links
   - Best for: a product menu where every entry has its own short list of links
   - Avoid if: every menu is a flat list of links
   - Traits: row and pane share a value, accordion on phones, needs navigation-menu
   - Install: `npx shadcn@latest add @avara-ui/navigation-menu-split`
   - Docs: https://avaraui.com/docs/nextjs/navigation#sub-links

## Props Reference

| Part | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `NavigationMenu` | `value` | `string \| null` | `undefined` | The current page's item value. Pass it to control the active pill. |
| `NavigationMenu` | `defaultValue` | `string \| null` | `null` | The starting current page when uncontrolled. |
| `NavigationMenu` | `onValueChange` | `(value: string) => void` | - | Runs when a link is clicked. |
| `NavigationMenuItem` | `value` | `string` | Required | Ties the item to the active pill and its panel. |
| `NavigationMenuSplit` | `defaultValue` | `string` | Required | The row whose pane shows first. |
| `NavigationMenuSplitTrigger`, `NavigationMenuSplitPane` | `value` | `string` | Required | Pairs a left row with the pane it shows. The row also takes `icon` and `description`. |
| `NavigationMenuLink` | `active` | `boolean` | item matches `value` | Forces the current-page state and sets `aria-current="page"`. |
| `NavigationMenuLink` | `icon` | `IconComponent` | - | Inside a panel, an icon in a soft well beside the title. |
| `NavigationMenuLink` | `description` | `ReactNode` | - | Inside a panel, muted text under the title. |

## Works with other components

- Pair it with [Navbar](https://avaraui.com/docs/reactjs/navbar) when you need a full header, or place it inside your own header beside a logo and button.
- Use [Tabs](https://avaraui.com/docs/reactjs/tabs) when the links switch panels on the same page instead of going to other pages.
- Add a [Breadcrumb](https://avaraui.com/docs/reactjs/breadcrumb) below it to show where the page sits.
- Use [Menubar](https://avaraui.com/docs/reactjs/menubar) for File/Edit/View style application menus.

## How do I mark the current page in NavigationMenu?

Set `defaultValue` (or `value` with `onValueChange`) to the `value` of the matching `NavigationMenuItem`. The active pill rests on it, and a link click moves it. To follow your router instead, pass `value={currentRoute}` and leave the clicks to the router.

## How do I add sub links under a menu item?

Put `NavigationMenuSplit` inside `NavigationMenuContent`. A pane can hold sub links or any content you like. Pointing at, focusing or tapping a `NavigationMenuSplitTrigger` row blurs in the pane with the same `value`, and a gray pill slides to the active row. `ArrowRight` moves into the pane and `ArrowLeft` back to the row. Below 640 px there is no second column: each row unfolds in place, accordion style, with its sub links right under it, and a second tap folds it again.

## Why does one panel move between menus?

All `NavigationMenuContent` blocks render into the same panel. Each one reports its size, so the panel grows or shrinks to meet the menu you moved to, while the old menu blurs out and the new one blurs in from the side it sits on.

## Does NavigationMenu work with touch and the keyboard?

Hover only opens a panel for a mouse. On touch a tap on a trigger toggles it, and a click on a hovered trigger pins it open. `ArrowDown` or `Tab` on an open trigger moves into the panel, the arrow keys move between rows, `Left` and `Right` move along the bar, and `Escape` closes and returns focus to the trigger.

## How does it behave on small screens?

The bar uses smaller type under 640 px and scrolls sideways if the links do not fit. Under 640 px the panel sits in the middle of the screen. Above that it is centred under its trigger and clamped to 8 px from each screen edge. Either way, give `NavigationMenuContent` a width that fits a phone, as in the examples.

## Why was `variant` and `color` removed?

The old `default`, `minimal` and `glass` skins and the `color` prop are gone. The look now follows your theme tokens, so a theme preset restyles it, and one design replaces three. `NavigationMenuIndicator` is gone too, because the list draws both pills itself.

---

Live previews and every example: https://avaraui.com/docs/nextjs/navigation
