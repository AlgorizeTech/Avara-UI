---
title: "Shadcn Item"
description: "Shadcn Item. Compose rows and tiles from `ItemMedia`, `ItemContent`, `ItemMeta` and `ItemActions`."
url: https://avaraui.com/docs/nextjs/item
---

# Shadcn Item

Compose rows and tiles from `ItemMedia`, `ItemContent`, `ItemMeta` and `ItemActions`: member lists, settings, integrations and plan pickers with a gliding hover pill.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/item.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/item
```

## List

People rows with a face, a presence dot, a note and a round action, lifted on one soft tray.

- Wrap rows in `ItemGroup` so interactive rows share one hover pill that glides to the row under the pointer.

```tsx
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemGroupLabel,
  ItemMedia,
  ItemMeta,
  ItemTitle,
} from "@/components/custom/blocks/ItemBlock";
import { MessageSquareIcon } from "@/components/custom/ui/animated-icons";

const people = [
  { name: "Ana Watson", role: "Design lead", seen: "Now", status: "online", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" },
  { name: "Tom Hardy", role: "Engineering", seen: "12m", status: "away", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg" },
  { name: "Mara Jade", role: "Operations", seen: "1h", status: "online", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  { name: "Leo Silva", role: "Finance", seen: "Yesterday", status: undefined, src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg" },
] as const;

export default function TeamList() {
  return (
    <ItemGroup>
      <ItemGroupLabel>Team · 4</ItemGroupLabel>
      {people.map((person) => (
        <Item key={person.name} onClick={() => {}}>
          <ItemMedia variant="avatar" src={person.src} name={person.name} status={person.status} />
          <ItemContent>
            <ItemTitle>{person.name}</ItemTitle>
            <ItemDescription>{person.role}</ItemDescription>
          </ItemContent>
          <ItemMeta>{person.seen}</ItemMeta>
          <ItemActions>
            <button
              type="button"
              aria-label={`Message ${person.name}`}
              className="grid size-8 place-items-center rounded-full bg-[#F7F7F6] text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70"
            >
              <MessageSquareIcon className="size-4" />
            </button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}
```

## Settings

Icon rows that behave like links, with a trailing value and a chevron that nudges on hover.

- Pass `onClick` or `href` and the whole row becomes one button or link, with no nested interactive elements.

```tsx
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemMeta,
  ItemTitle,
} from "@/components/custom/blocks/ItemBlock";
import { BellIcon, ChevronRightIcon, CreditCardIcon, LockIcon, UsersIcon } from "@/components/custom/ui/animated-icons";

const rows = [
  { icon: BellIcon, title: "Notifications", description: "Push, email and weekly digests", meta: "On" },
  { icon: LockIcon, title: "Security", description: "Passkeys and two-step sign-in", meta: "Strong" },
  { icon: CreditCardIcon, title: "Billing", description: "Plan, invoices and payment method", meta: "Pro" },
  { icon: UsersIcon, title: "Members", description: "Roles, invites and access", meta: "12" },
];

export default function SettingsList() {
  return (
    <ItemGroup>
      {rows.map(({ icon: Icon, title, description, meta }) => (
        <Item key={title} onClick={() => {}}>
          <ItemMedia>
            <Icon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
          <ItemMeta className="flex items-center gap-1">
            {meta}
            <ChevronRightIcon className="size-4" />
          </ItemMeta>
        </Item>
      ))}
    </ItemGroup>
  );
}
```

## Cards

Stacked tiles with a pinned action, ready for a responsive grid.

- Set `orientation="vertical"` with `variant="card"` to stack media, text and actions into a lit tile.

```tsx
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/custom/blocks/ItemBlock";
import { DatabaseIcon, GitBranchIcon, MailIcon, WebhookIcon } from "@/components/custom/ui/animated-icons";

const apps = [
  { icon: GitBranchIcon, title: "Git sync", description: "Open a pull request for every change you publish." },
  { icon: WebhookIcon, title: "Webhooks", description: "Send events to any endpoint the moment they happen." },
  { icon: DatabaseIcon, title: "Warehouse", description: "Stream usage into your own tables, hourly." },
  { icon: MailIcon, title: "Email digest", description: "A calm summary of the week in your inbox." },
];

export default function IntegrationCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {apps.map(({ icon: Icon, title, description }) => (
        <Item key={title} variant="card" orientation="vertical">
          <ItemMedia>
            <Icon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button
              type="button"
              className="h-9 flex-1 rounded-full bg-[#F7F7F6] px-4 text-sm font-medium text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70"
            >
              Connect
            </button>
          </ItemActions>
        </Item>
      ))}
    </div>
  );
}
```

## Choices

Selectable well rows, such as a plan picker.

- Use `variant="well"` with `selected` for soft gray rows where the current choice lifts to a white card.

```tsx
import { useState } from "react";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemMeta,
  ItemTitle,
} from "@/components/custom/blocks/ItemBlock";
import { CheckIcon, SproutIcon, UsersIcon, ZapIcon } from "@/components/custom/ui/animated-icons";

const plans = [
  { id: "free", icon: SproutIcon, title: "Starter", description: "For side projects and trying things out.", price: "$0" },
  { id: "pro", icon: ZapIcon, title: "Pro", description: "Unlimited projects and priority support.", price: "$12" },
  { id: "team", icon: UsersIcon, title: "Team", description: "Shared workspaces, roles and audit logs.", price: "$29" },
];

export default function PlanPicker() {
  const [plan, setPlan] = useState("pro");

  return (
    <ItemGroup surface="none" className="gap-2">
      {plans.map(({ id, icon: Icon, title, description, price }) => (
        <Item key={id} variant="well" selected={plan === id} onClick={() => setPlan(id)}>
          <ItemMedia className="bg-card group-data-[selected]/item:bg-[#F7F7F6] dark:group-data-[selected]/item:bg-background/50">
            <Icon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
          <ItemMeta className="flex items-center gap-2 text-sm font-medium text-foreground">
            {price}
            <span className="grid size-4 place-items-center text-primary">
              {plan === id && <CheckIcon animateOnMount className="size-4" />}
            </span>
          </ItemMeta>
        </Item>
      ))}
    </ItemGroup>
  );
}
```

## About Shadcn Item

**What it is.** `Item` is a small set of parts for one row or tile of a list: `ItemMedia`, `ItemContent` (with `ItemTitle` and `ItemDescription`), `ItemMeta` and `ItemActions`, grouped by `ItemGroup`. The same parts make a people list, a settings page, an integration grid or a plan picker.

**How it is built.** Plain React and Tailwind with theme tokens, plus two helpers from `@/lib/animate` that install with it: `useHoverPill` for the gliding hover highlight and `useBlurReveal` for the blur entrance, both on the Web Animations API with no animation package. Rows are borderless and lit by tone and shadow. Motion is skipped under `prefers-reduced-motion`.

**When to use it.** Use it for lists of things a person scans and acts on: members, notifications, settings, files, integrations, plans. Rows read at 11 to 13 px on phones and step up from the `sm` breakpoint. For a free-form card with its own header and footer, use [Card](https://avaraui.com/docs/reactjs/card).

## For AI agents

**When to use**

- Lists of rows or tiles with media, a title, a description, a note and actions: members, settings, notifications, integrations, plan choices

**When not to use**

- A card with a header, footer or ecommerce badges: use [Card](https://avaraui.com/docs/reactjs/card)
- Rows of tabular data with sortable columns: use [Data Grid](https://avaraui.com/docs/reactjs/data-grid)

**Agent notes**

- Named exports from `@/components/custom/blocks/ItemBlock`: `ItemGroup`, `ItemGroupLabel`, `Item`, `ItemMedia`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemMeta`, `ItemActions`. The old `ItemBlock` with a `title` prop no longer exists.
- Compose the parts as children. Ask the user which look they want: a tray list, a settings list, vertical cards or selectable wells.
- `onClick` or `href` makes the whole row the target. Put buttons only inside `ItemActions`, never inside another button.
- Import icons from `@/components/custom/ui/animated-icons`, not `lucide-react`.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/item

**When to use it.** A set of parts for list rows and tiles: media, title, description, a note and actions, with a gliding hover pill and a soft blur entrance.

**Gotchas:**

- All four are compositions of the one `item` item: install it once and arrange the parts.
- `onClick` or `href` makes the whole row the target. Keep buttons inside `ItemActions` only.

### The 4 variants

1. **List** (`list`): People or activity rows on one soft white tray, with a face, a presence dot, a note and a round action.
   - Live: https://avaraui.com/view/item/list
   - Best for: member lists; activity and notification feeds
   - Avoid if: you want stacked tiles in a grid
   - Traits: tray surface, gliding hover pill, avatar with initials fallback
   - Install: `npx shadcn@latest add @avara-ui/item`
   - Set these props: `{"example":"team"}`
   - Docs: https://avaraui.com/docs/nextjs/item#list
2. **Settings** (`settings`): Icon rows that act as links, with a trailing value and a chevron.
   - Live: https://avaraui.com/view/item/settings
   - Best for: settings pages; menus that lead to sub-pages
   - Avoid if: rows carry their own buttons and nothing else
   - Traits: whole row clickable, icon wells, trailing value
   - Install: `npx shadcn@latest add @avara-ui/item`
   - Set these props: `{"example":"settings"}`
   - Docs: https://avaraui.com/docs/nextjs/item#settings
3. **Cards** (`cards`): Vertical lit tiles with the action pinned to the bottom, ready for a grid.
   - Live: https://avaraui.com/view/item/cards
   - Best for: integrations; feature tiles
   - Avoid if: you want a compact list row
   - Traits: orientation vertical, card surface, pinned action
   - Install: `npx shadcn@latest add @avara-ui/item`
   - Set these props: `{"example":"integrations"}`
   - Docs: https://avaraui.com/docs/nextjs/item#cards
4. **Choices** (`choices`): Selectable soft gray rows that mark the current choice.
   - Live: https://avaraui.com/view/item/choices
   - Best for: plan pickers; single choice lists
   - Avoid if: you need a native radio group
   - Traits: well variant, selected state, check on select
   - Install: `npx shadcn@latest add @avara-ui/item`
   - Set these props: `{"example":"plans"}`
   - Docs: https://avaraui.com/docs/nextjs/item#choices

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `Item variant` | `"plain" \| "well" \| "card"` | `"plain"` | Borderless row, soft gray well or lit surface. |
| `Item orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Vertical stacks media, text and actions into a tile. |
| `Item size` | `"default" \| "sm"` | `"default"` | Tighter padding and a smaller face for dense lists. |
| `Item selected` | `boolean` | `-` | Marks the current choice and sets `aria-pressed` or `aria-current`. |
| `Item onClick / href` | `() => void / string` | `-` | Makes the whole row a button or a link. |
| `Item linkComponent` | `ElementType` | `"a"` | Router link used for `href`. |
| `Item disabled` | `boolean` | `false` | Fades the row and removes its click target. |
| `Item reveal` | `boolean` | `true` | Blurs the parts in once when the row scrolls into view. |
| `ItemGroup surface` | `"tray" \| "none"` | `"tray"` | A soft white tray, or bare rows. |
| `ItemMedia variant` | `"icon" \| "avatar" \| "image"` | `"icon"` | Round well for an icon, a face, or a rounded thumbnail. |
| `ItemMedia src / name` | `string` | `-` | Avatar photo and name. Initials on a stable colour show when there is no photo. |
| `ItemMedia status` | `"online" \| "away"` | `-` | A presence dot on the corner. |

## Works with other components

- Put a [Toggle](https://avaraui.com/docs/reactjs/toggle) or a [Button](https://avaraui.com/docs/reactjs/button) in `ItemActions` for settings and invitations.
- Use [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack) for a cluster of faces and `ItemMedia variant="avatar"` for one face per row.
- Place an `ItemGroup` inside a [Scroll Area](https://avaraui.com/docs/reactjs/scroll-area) when the list is long.

## How does a whole row become clickable without nesting buttons?

`onClick` or `href` adds one stretched `<button>` or link behind the row's content, named by `ItemTitle` through `aria-labelledby`. Controls in `ItemActions` sit above it, so a row can be a target and still hold its own buttons.

## Why does the hover highlight slide between rows?

Interactive `plain` rows inside an `ItemGroup` mark themselves with `data-pill`, and `useHoverPill` moves one shared highlight to the row under the pointer or keyboard focus. `well` and `card` rows keep their own hover step, and touch input never shows the pill.

## How do avatars fall back when a photo is missing?

`ItemMedia variant="avatar"` shows `src` when it loads. If `src` is missing or the image errors, it shows the initials of `name` on a colour chosen from the name, so one person keeps one colour everywhere.

## Does Item animate on load?

Yes, once. Each row and its media, text, note and actions rise out of a blur one after another when the row first scrolls into view. Pass `reveal={false}` to turn it off, and `prefers-reduced-motion` shows the end state with no animation.

## Why does it import icons from animated-icons?

`@/components/custom/ui/animated-icons` has the same glyphs as Lucide, and each plays a short motion when its row is hovered or focused, because `Item` marks itself as the icon's host. A plain `lucide-react` icon works too but stays still.

---

Live previews and every example: https://avaraui.com/docs/nextjs/item
