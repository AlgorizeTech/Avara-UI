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
npx shadcn@latest add https://avaraui.com/r/navigation-menu.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/navigation-menu
```

## With dropdown panels

Hover or focus a trigger and one panel opens under the bar, then resizes and blurs between menus.

- Put `NavigationMenuContent` beside a trigger. All menus share one panel, so moving between them morphs it.
- Set `defaultValue` to the current page's item value. The active pill rests there.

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
  BookOpenIcon,
  ChartLineIcon,
  CompassIcon,
  LifeBuoyIcon,
  RocketIcon,
  ShieldCheckIcon,
  SparklesIcon,
  WebhookIcon,
  WorkflowIcon,
} from "@/components/custom/ui/animated-icons";

export default function SiteNav() {
  return (
    <div className="mx-auto w-full max-w-2xl">
      <NavigationMenu defaultValue="product">
        <NavigationMenuList>
          <NavigationMenuItem value="product">
            <NavigationMenuTrigger>Product</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[17rem] sm:w-[34rem] sm:grid sm:grid-cols-[1fr_1.1fr] sm:gap-1">
              <NavigationMenuLink
                href="#"
                className="hidden flex-col justify-between gap-10 bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 sm:row-span-4 sm:flex"
              >
                <span className="grid size-9 place-items-center rounded-xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                  <SparklesIcon className="size-4" />
                </span>
                <span>
                  <span className="block text-sm font-medium">What&apos;s new</span>
                  <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                    Automations 2.0 ships today, with branching and retries built in.
                  </span>
                </span>
              </NavigationMenuLink>
              <NavigationMenuLink href="#" icon={ChartLineIcon} description="Track growth as it happens.">
                Analytics
              </NavigationMenuLink>
              <NavigationMenuLink href="#" icon={WorkflowIcon} description="Build flows without code.">
                Automations
              </NavigationMenuLink>
              <NavigationMenuLink href="#" icon={WebhookIcon} description="Connect the tools you use.">
                Integrations
              </NavigationMenuLink>
              <NavigationMenuLink href="#" icon={ShieldCheckIcon} description="Audit logs and SSO.">
                Security
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="resources">
            <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
            <NavigationMenuContent className="w-[17rem] sm:w-[20rem]">
              <NavigationMenuLabel>Learn</NavigationMenuLabel>
              <NavigationMenuLink href="#" icon={BookOpenIcon} description="Guides and API reference.">
                Documentation
              </NavigationMenuLink>
              <NavigationMenuLink href="#" icon={CompassIcon} description="Start here, step by step.">
                Tutorials
              </NavigationMenuLink>
              <NavigationMenuLabel>Support</NavigationMenuLabel>
              <NavigationMenuLink href="#" icon={RocketIcon} description="See what shipped this week.">
                Changelog
              </NavigationMenuLink>
              <NavigationMenuLink href="#" icon={LifeBuoyIcon} description="Talk to a real person.">
                Help center
              </NavigationMenuLink>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem value="pricing">
            <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem value="about">
            <NavigationMenuLink href="#">About</NavigationMenuLink>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
}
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
  NavigationMenuSplit,
  NavigationMenuSplitList,
  NavigationMenuSplitPane,
  NavigationMenuSplitPanes,
  NavigationMenuSplitTrigger,
  NavigationMenuTrigger,
} from "@/components/custom/blocks/NavigationMenu";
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

- Installs via `navigation-menu` (`@/components/custom/blocks/NavigationMenu`). There is no `variant` or `color` prop, so there is nothing to ask the user about its look.
- Keep the hierarchy `NavigationMenu` → `NavigationMenuList` → `NavigationMenuItem` → `NavigationMenuTrigger` + `NavigationMenuContent` (or a `NavigationMenuLink`). Every item needs a unique `value`.
- It renders plain `<a>` links. Pass your router's navigation in `onClick`, or wrap the link yourself.
- Give `NavigationMenuContent` an explicit width in `className` (`w-[17rem] sm:w-[34rem]`). The panel sizes itself from it and clamps to the screen.
- For a menu with sub links, use `NavigationMenuSplit` inside `NavigationMenuContent`: `NavigationMenuSplitList` holds `NavigationMenuSplitTrigger` rows, `NavigationMenuSplitPanes` holds one `NavigationMenuSplitPane` per row, and each row's `value` must equal its pane's `value`.
- Icons come from `@/components/custom/ui/animated-icons`, and it installs with the item.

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
- Use [Vertical Tabs](https://avaraui.com/docs/reactjs/vertical-tabs) when the links switch panels on the same page instead of going to other pages.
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
