---
title: "Shadcn Tech Stack"
description: "Shadcn Tech Stack. A tabbed \"Our stack\" or integrations card: a sliding pill between categories, hoverable tool tiles that blur in."
url: https://avaraui.com/docs/nextjs/tech-stack
---

# Shadcn Tech Stack

A tabbed "Built with" and integrations card: one pill glides between groups, the tools blur in as tiles.

It is composed, not configured: a `TechStack` holds `TechStackGroup`s (each one a tab), and each group holds `TechStackTool`s, so your list of tools never has to take a particular shape. [Component Wall](https://avaraui.com/docs/reactjs/component-wall) takes one in its `stack` slot.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/tech-stack.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/tech-stack
```

## Tabbed tray

The default for a landing page or an About section: a white tray with a tab per category, and a soft gray well of tiles underneath. Hover the tiles, then change tab.

- `title` on each `TechStackGroup` is its tab. When every group has one, the pill switch appears and glides to the active tab; arrow keys, Home and End move it.
- `note` is the small line under a tool's name. Skip it for a tighter tile.
- `icon` is any node: a brand SVG from the Icons block or an `<img>`. Add `dark:invert` to a black logo so it stays visible in dark mode.

```tsx
import { TechStack, TechStackGroup, TechStackTool } from "@/components/custom/blocks/TechStackBlock";
import { GsapIcon, MotionIcon, NextjsIcon, ReactIcon, StripeIcon, TailwindIcon, TypeScriptIcon } from "@/components/custom/blocks/Icons";

const logo = (slug: string, className?: string) => (
  <img src={"https://cdn.simpleicons.org/" + slug} alt="" loading="lazy" className={className} />
);

export default function OurStack() {
  return (
    <TechStack label="Our stack" description="What we build and ship Acme with.">
      <TechStackGroup title="Frontend">
        <TechStackTool name="React" note="UI library" icon={<ReactIcon />} />
        <TechStackTool name="Next.js" note="App Router" icon={<NextjsIcon fill="currentColor" />} />
        <TechStackTool name="TypeScript" note="Type safety" icon={<TypeScriptIcon />} />
        <TechStackTool name="Tailwind CSS" note="Styling" icon={<TailwindIcon />} />
        <TechStackTool name="Motion" note="Animation" icon={<MotionIcon />} />
        <TechStackTool name="GSAP" note="Scroll effects" icon={<GsapIcon />} />
      </TechStackGroup>
      <TechStackGroup title="Backend">
        <TechStackTool name="Node.js" note="Runtime" icon={logo("nodedotjs")} />
        <TechStackTool name="PostgreSQL" note="Database" icon={logo("postgresql")} />
        <TechStackTool name="Prisma" note="ORM" icon={logo("prisma", "dark:invert")} />
        <TechStackTool name="Redis" note="Cache and queues" icon={logo("redis")} />
        <TechStackTool name="Stripe" note="Payments" icon={<StripeIcon />} />
        <TechStackTool name="Resend" note="Email" icon={logo("resend", "dark:invert")} />
      </TechStackGroup>
      <TechStackGroup title="Infrastructure">
        <TechStackTool name="Vercel" note="Hosting" icon={logo("vercel", "dark:invert")} />
        <TechStackTool name="Cloudflare" note="CDN and DNS" icon={logo("cloudflare")} />
        <TechStackTool name="Docker" note="Containers" icon={logo("docker")} />
        <TechStackTool name="GitHub Actions" note="CI and CD" icon={logo("githubactions")} />
        <TechStackTool name="Sentry" note="Error tracking" icon={logo("sentry")} />
        <TechStackTool name="PostHog" note="Product analytics" icon={logo("posthog")} />
      </TechStackGroup>
    </TechStack>
  );
}
```

## Integrations

The same strip with no card, for a page of your own: every tile is a link, and an arrow slides in on hover.

- `variant="plain"` drops the card and keeps the tabs, the well and the tiles.
- `href` turns a tile into a link; an absolute URL opens in a new tab.

```tsx
import { TechStack, TechStackGroup, TechStackTool } from "@/components/custom/blocks/TechStackBlock";
import { DiscordIcon, GitHubIcon, SlackIcon } from "@/components/custom/blocks/Icons";

const logo = (slug: string, className?: string) => (
  <img src={"https://cdn.simpleicons.org/" + slug} alt="" loading="lazy" className={className} />
);

export default function Integrations() {
  return (
    <TechStack variant="plain" label="Integrations" description="Connect Acme to the tools your team already uses.">
      <TechStackGroup title="Developer">
        <TechStackTool name="GitHub" note="Sync pull requests" href="https://github.com" icon={<GitHubIcon />} />
        <TechStackTool name="Linear" note="Link issues" href="https://linear.app" icon={logo("linear")} />
        <TechStackTool name="Sentry" note="Attach errors" href="https://sentry.io" icon={logo("sentry")} />
        <TechStackTool name="Vercel" note="Preview deploys" href="https://vercel.com" icon={logo("vercel", "dark:invert")} />
      </TechStackGroup>
      <TechStackGroup title="Team">
        <TechStackTool name="Slack" note="Channel alerts" href="https://slack.com" icon={<SlackIcon />} />
        <TechStackTool name="Discord" note="Community feed" href="https://discord.com" icon={<DiscordIcon />} />
        <TechStackTool name="Notion" note="Publish docs" href="https://notion.so" icon={logo("notion", "dark:invert")} />
        <TechStackTool name="Figma" note="Design handoff" href="https://figma.com" icon={logo("figma")} />
      </TechStackGroup>
    </TechStack>
  );
}
```

## Logo strip

Only the marks under a centred label, turning to the next group by itself while it is on screen. The strip for a hero or a footer.

- `variant="marks"` shows logos only; each name is the tooltip and is still read to screen readers.
- `interval=3600` is how many milliseconds each group stays. It runs only on screen, pauses under the pointer, and is a cut under prefers-reduced-motion.

```tsx
import { TechStack, TechStackGroup, TechStackTool } from "@/components/custom/blocks/TechStackBlock";
import { DiscordIcon, GitHubIcon, GsapIcon, MotionIcon, NextjsIcon, ReactIcon, SlackIcon, StripeIcon, TailwindIcon, TypeScriptIcon } from "@/components/custom/blocks/Icons";

const logo = (slug: string, className?: string) => (
  <img src={"https://cdn.simpleicons.org/" + slug} alt="" loading="lazy" className={className} />
);

export default function BuiltWith() {
  return (
    <TechStack variant="marks" label="Built with" interval={3600}>
      <TechStackGroup>
        <TechStackTool name="React" icon={<ReactIcon />} />
        <TechStackTool name="Next.js" icon={<NextjsIcon fill="currentColor" />} />
        <TechStackTool name="TypeScript" icon={<TypeScriptIcon />} />
        <TechStackTool name="Tailwind CSS" icon={<TailwindIcon />} />
        <TechStackTool name="Motion" icon={<MotionIcon />} />
        <TechStackTool name="GSAP" icon={<GsapIcon />} />
        <TechStackTool name="Stripe" icon={<StripeIcon />} />
      </TechStackGroup>
      <TechStackGroup>
        <TechStackTool name="GitHub" icon={<GitHubIcon />} />
        <TechStackTool name="Slack" icon={<SlackIcon />} />
        <TechStackTool name="Discord" icon={<DiscordIcon />} />
        <TechStackTool name="Vercel" icon={logo("vercel", "dark:invert")} />
      </TechStackGroup>
    </TechStack>
  );
}
```

## One group

A single group has nothing to switch to: no tabs, no timer, just the tiles.

- `TechStackGroup` used once gives a plain "powered by" card.

```tsx
import { TechStack, TechStackGroup, TechStackTool } from "@/components/custom/blocks/TechStackBlock";
import { NextjsIcon, StripeIcon, TailwindIcon } from "@/components/custom/blocks/Icons";

export default function PoweredBy() {
  return (
    <TechStack label="Powered by" description="The pieces behind this page.">
      <TechStackGroup>
        <TechStackTool name="Next.js" note="Framework" icon={<NextjsIcon fill="currentColor" />} />
        <TechStackTool name="Tailwind CSS" note="Styling" icon={<TailwindIcon />} />
        <TechStackTool name="Stripe" note="Payments" icon={<StripeIcon />} />
      </TechStackGroup>
    </TechStack>
  );
}
```

## About Shadcn Tech Stack

**What it is.** **Shadcn Tech Stack** (`TechStack`, `TechStackGroup` and `TechStackTool`) is a composable strip of the tools a product is built with or connects to. In its `tray` and `plain` looks each group is a tab and each tool a tile with an icon, a name and a note; `marks` is a quiet logo strip that turns by itself.

**How it is built.** Plain React and Tailwind with the shared `useActivePill` and `useHoverPill` hooks: one pill glides to the active tab and another follows the pointer across the tiles. Changing group blurs the old tiles out and the new ones in, and the well animates its height. Tiles reflow with container queries (one, two, three or four columns), so it fits a narrow column or a wide section. The cycle runs only while on screen, pauses under the pointer, and is a cut under `prefers-reduced-motion`. Colours are theme tokens.

**When to use it.** Use it for an About or Product page ("Our stack"), an integrations section, a footer credit or a hero logo strip. Four to eight tools per group read well.

## For AI agents

**When to use**

- A stack or integrations section grouped by category (Frontend, Backend, Infrastructure)
- A "Built with" logo strip in a hero or footer (`variant="marks"`)

**When not to**

- Overlapping people avatars: use [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack)
- Links to social profiles: use [Social Links](https://avaraui.com/docs/reactjs/social-links)

**Agent notes**

- Compose `TechStack` with `TechStackGroup` children holding `TechStackTool` items (`name`, `icon` node, optional `note` and `href`). Give every group a `title` to get tabs. Ask the user which look they want (`tray`, `plain` or `marks`).
- Logos: use the Icons block or an `<img>` such as `https://cdn.simpleicons.org/<slug>`; add `dark:invert` to black logos.
- `interval` defaults to `0` (no turning); set it for untitled groups that should take turns.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/tech-stack

**When to use it.** The tools a product is built with, grouped by category: a tab per group, tiles with a name and a note, in three looks: tray, plain or marks.

**When to use something else:**

- [Component Wall](https://avaraui.com/docs/reactjs/component-wall): for a full hero that already includes a tech stack line.

**Gotchas:**

- All three are looks of the one `tech-stack` item: install it once and set `variant` from the index.
- Compose it: a `TechStack` holds `TechStackGroup`s (give each a `title` for tabs) and each holds `TechStackTool`s, so your list of tools needs no particular shape. Four to eight tools per group read well.
- `interval` defaults to 0, so nothing turns by itself; set it for untitled groups in `marks`.
- Black logos need `dark:invert` on the `<img>` to stay visible in dark mode.

### The 3 variants

1. **Tray** (`tray`): A white card with a sliding-pill tab per category and a gray well of tiles. The default.
   - Live: https://avaraui.com/view/tech-stack/tray
   - Best for: an Our stack section on an About or Product page; grouping tools by category
   - Avoid if: you only need a strip of logos
   - Traits: tabs, tiles with notes, default look
   - Install: `npx shadcn@latest add @avara-ui/tech-stack`
   - Docs: https://avaraui.com/docs/nextjs/tech-stack#tabbed-tray
2. **Plain** (`plain`): The same tabs and tiles with no card, for your own ground; tiles can be links.
   - Live: https://avaraui.com/view/tech-stack/plain
   - Best for: an integrations section; a page that already has its own surface
   - Avoid if: you want a card with a shadow
   - Traits: no card, linked tiles
   - Install: `npx shadcn@latest add @avara-ui/tech-stack`
   - Set these props: `{"variant":"plain"}`
   - Docs: https://avaraui.com/docs/nextjs/tech-stack#integrations
3. **Marks** (`marks`): Only the logos under a centred label, groups taking turns by themselves.
   - Live: https://avaraui.com/view/tech-stack/marks
   - Best for: a Built with line in a hero or footer
   - Avoid if: visitors may not recognise the logos without names
   - Traits: logos only, auto-turning, names as tooltips
   - Install: `npx shadcn@latest add @avara-ui/tech-stack`
   - Set these props: `{"variant":"marks"}`
   - Docs: https://avaraui.com/docs/nextjs/tech-stack#logo-strip

## Props Reference

### TechStack

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `children` | `TechStackGroup` elements | Required | The groups, shown one at a time in order. |
| `label` | `ReactNode` | — | The heading of the strip. |
| `description` | `ReactNode` | — | A quieter line under the label (`tray` and `plain`). |
| `variant` | `"tray" \| "plain" \| "marks"` | `"tray"` | A card with tabs and tiles, the same on your own ground, or logos only under a centred label. |
| `interval` | `number` | `0` | Milliseconds each group stays, while on screen and not hovered. `0` never turns by itself. |

### TechStackGroup

A `<ul>`; takes `TechStackTool` children and any list attribute.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | The group's tab. The tabs appear when every group has one; `marks` never shows tabs. |

### TechStackTool

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | Required | Shown on the tile; the tooltip of a mark, and always read to screen readers. |
| `icon` | `ReactNode` | Required | The mark: an inline SVG or an `<img>`, sized for you. |
| `note` | `string` | — | A small line under the name (`tray` and `plain`). |
| `href` | `string` | — | Makes the tile a link; an absolute URL opens in a new tab. |

## Works with other components

- [Component Wall](https://avaraui.com/docs/reactjs/component-wall) takes a `marks` strip in its `stack` slot.
- [Tabs](https://avaraui.com/docs/reactjs/tabs) uses the same sliding pill when you need panels of your own under the switch.
- [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack) pairs for team credits beside the stack.
- [Tooltip](https://avaraui.com/docs/reactjs/tooltip) adds richer hover detail to a `marks` logo.

## How do I build a tabbed tech stack section in React?

Compose a `TechStack` holding one `TechStackGroup` per category, each with a `title`, and a `TechStackTool` per tool. When every group has a title the tabs appear and the active pill glides between them, so your list of tools can have any shape.

## Does TechStack animate when it is off screen?

No. The intro waits until the strip is first scrolled into view, and the `interval` timer runs only while it is visible and not under the pointer, so a footer the visitor has not reached does no work.

## How do I show a static logo strip with no rotation?

Use one `TechStackGroup`, or leave `interval` at its default of `0` so no group turns by itself. In `marks` set `interval` (for example `3600`) only when you want the groups to take turns.

## Which logos can I use, and what about dark mode?

Any node works as `icon`: an SVG from the Icons block or an `img`, such as `https://cdn.simpleicons.org/postgresql`. Black logos disappear on a dark card, so give the image `dark:invert`.

## How does the grid fit a narrow column?

The tiles use container queries, not screen width: one column in a very narrow container, two from 24rem, three from 36rem and four from 48rem. Names and notes truncate instead of wrapping, and the text steps down a size on phones.

---

Live previews and every example: https://avaraui.com/docs/nextjs/tech-stack
