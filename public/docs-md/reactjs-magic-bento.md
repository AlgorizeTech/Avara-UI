---
title: "Shadcn Magic Bento"
description: "Shadcn Magic Bento. A bento grid of soft white cards that blur in one after another, light up with a pointer-following wash."
url: https://avaraui.com/docs/nextjs/magic-bento
---

# Shadcn Magic Bento

A bento grid of soft white cards that blur in one after another, light up with a pointer-following wash, and filter with a sliding pill switch.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/magic-bento.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/magic-bento
```

## Filtered grid

Pass `filters` and give each card a `category`: one pill slides between the options and the cards blur out and back in.

- `filters` adds the sliding pill switch. The value `all` shows every card.
- `highlight` washes a card in the accent colour and enlarges its title.

```tsx
import {
  MagicBento,
  MagicBentoCard,
} from "@/components/custom/blocks/MagicBentoBlock";
import {
  ActivityIcon,
  LockIcon,
  UsersIcon,
  WebhookIcon,
  WorkflowIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";

const RUNS = [
  { name: "Weekly digest", note: "2 min ago", dot: "bg-emerald-500" },
  { name: "Sync CRM contacts", note: "14 min ago", dot: "bg-emerald-500" },
  { name: "Invoice reminders", note: "1 hr ago", dot: "bg-amber-500" },
];

function RunList() {
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  return (
    <ul {...containerProps} className="relative flex flex-col gap-0.5">
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
      />
      {RUNS.map((run) => (
        <li
          key={run.name}
          data-pill
          className="relative z-10 flex items-center gap-3 rounded-2xl px-3 py-2"
        >
          <span className={`size-2 shrink-0 rounded-full ${run.dot}`} />
          <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
            {run.name}
          </span>
          <span className="shrink-0 text-xs text-muted-foreground">{run.note}</span>
        </li>
      ))}
    </ul>
  );
}

export default function FeatureGrid() {
  return (
    <MagicBento
      filters={[
        { value: "all", label: "All" },
        { value: "product", label: "Product" },
        { value: "team", label: "Team" },
        { value: "security", label: "Security" },
      ]}
    >
      <MagicBentoCard
        highlight
        category="product"
        icon={<ActivityIcon />}
        title="Automation that keeps running"
        description="Every run, at a glance."
        className="sm:col-span-2 lg:row-span-2"
      >
        <RunList />
      </MagicBentoCard>
      <MagicBentoCard category="product" icon={<WebhookIcon />} title="Integrations" description="Connect the tools you already use." />
      <MagicBentoCard category="security" icon={<LockIcon />} title="Security" description="Encrypted in transit and at rest." />
      <MagicBentoCard category="team" icon={<UsersIcon />} title="Collaboration" description="Comment, assign and review together." />
      <MagicBentoCard category="product" icon={<ZapIcon />} title="Instant search" description="Find anything in under 50 ms." />
      <MagicBentoCard category="team" icon={<WorkflowIcon />} title="Workflows" description="Hand work off without a meeting." className="sm:col-span-2" />
    </MagicBento>
  );
}
```

## Plain grid

Leave `filters` out and the grid is just the cards.

```tsx
import {
  MagicBento,
  MagicBentoCard,
} from "@/components/custom/blocks/MagicBentoBlock";
import {
  LockIcon,
  UsersIcon,
  WebhookIcon,
  WorkflowIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

export default function SimpleGrid() {
  return (
    <MagicBento>
      <MagicBentoCard highlight icon={<WebhookIcon />} title="Integrations" description="Connect the tools you already use." className="sm:col-span-2 lg:row-span-2" />
      <MagicBentoCard icon={<LockIcon />} title="Security" description="Encrypted in transit and at rest." />
      <MagicBentoCard icon={<UsersIcon />} title="Collaboration" description="Comment, assign and review together." />
      <MagicBentoCard icon={<ZapIcon />} title="Instant search" description="Find anything in under 50 ms." />
      <MagicBentoCard icon={<WorkflowIcon />} title="Workflows" description="Hand work off without a meeting." className="sm:col-span-2" />
    </MagicBento>
  );
}
```

## Theming the glow

The pointer wash and the `highlight` aurora read one colour, your theme's `--primary` by default. To re-tint a whole grid, set the variables on any ancestor:

```tsx
<div
  style={{
    "--magic-color": "#6366f1",
    "--magic-glow": "color-mix(in srgb, #6366f1 14%, transparent)",
  } as React.CSSProperties}
>
  <MagicBento>…</MagicBento>
</div>
```

`--magic-glow` is optional: with only `--magic-color` set, the wash is that colour at 14%.

## About Shadcn Magic Bento

**What it is.** **Shadcn Magic Bento** (`MagicBento` and `MagicBentoCard`) is a bento grid of soft white cards. Each card takes an `icon`, `title`, `description` and any visual as children, and the grid can show a sliding-pill filter above it.

**How it is built.** Cards use the tray surface (`bg-card`, a soft shadow, no border) and blur in on first view, top to bottom, through `useBlurReveal` from `@/lib/animate`. A pointer-following wash is written straight into CSS variables, so a mouse move never re-renders. The filter switch is one `bg-card` pill that slides to the active option, with a fainter hover pill from `useHoverPill`. Theme tokens only, no npm packages, and reduced motion shows the end state.

**When to use it.** Use it for feature overviews, product highlight grids and capability maps with four to eight items of uneven weight. The grid is one column on phones, two from `sm` and four from `lg`, and titles step down a size on small screens.

## For AI agents

**When to use**

- Feature showcases, product highlight grids
- AI capability overviews, interactive landing page bento layouts

**When not to use**

- Cards of varying heights in columns: use [Masonry Grid](https://avaraui.com/docs/reactjs/masonry-grid)
- A single frosted panel: use [Glass Panel](https://avaraui.com/docs/reactjs/glass-panel)

**Agent notes**

- Compose `MagicBento` with `MagicBentoCard` children, sized with `col-span-*` and `row-span-*` in each card's `className`.
- Ask the user whether they want the filter switch. If so, pass `filters` and a `category` on each card; the value `all` shows every card.
- Icons must come from `@/components/custom/ui/animated-icons` so they animate on card hover.
- Tint with `--magic-color` and `--magic-glow` on an ancestor. Both components are `forwardRef` exports from `@/components/custom/blocks/MagicBentoBlock`. Reduced motion shows the end state, and touch input skips the pointer wash.

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `MagicBento` | `children` | `ReactNode` | Required | The `MagicBentoCard` components to be rendered inside the grid. |
| `MagicBento` | `filters` | `{ value, label }[]` | `undefined` | Shows a sliding-pill switch above the grid. The value `all` shows every card. |
| `MagicBento` | `defaultFilter` | `string` | first filter | The filter that starts active. |
| `MagicBento` | `onFilterChange` | `(value: string) => void` | `undefined` | Called when the visitor picks a filter. |
| `MagicBento` | `className` | `string` | `undefined` | Custom Tailwind classes to override the default grid layout (e.g., modifying `auto-rows` to change the baseline height of the grid tracks). |
| `MagicBentoCard` | `children` | `ReactNode` | `undefined` | A free-form visual between the icon and the title: a list, a chart, an image. |
| `MagicBentoCard` | `icon` | `ReactNode` | `undefined` | A round chip at the top of the card. Pass an animated icon. |
| `MagicBentoCard` | `title` | `ReactNode` | `undefined` | The card heading. |
| `MagicBentoCard` | `description` | `ReactNode` | `undefined` | Supporting text under the title. |
| `MagicBentoCard` | `category` | `string` | `undefined` | Matched against the grid's active filter. No category means always shown. |
| `MagicBentoCard` | `highlight` | `boolean` | `false` | Washes the card in two soft blurred layers of the accent colour and enlarges its title. Use it on the one card the eye should land on first. |
| `MagicBentoCard` | `className` | `string` | `undefined` | Used to control the grid spanning and dimensions of the specific card (e.g., `col-span-1 md:col-span-2 lg:row-span-2`). |
| CSS variable | `--magic-color` | `<color>` | `var(--primary)` | Colour of the `highlight` aurora and the pointer wash. Set it on any ancestor to re-tint every card below it. |
| CSS variable | `--magic-glow` | `<color>` | `--magic-color` at 14% | Colour of the soft wash that follows the cursor. Defaults to a translucent version of `--magic-color`. |

## Works with other components

Pair `MagicBento` with [Masonry Grid](https://avaraui.com/docs/reactjs/masonry-grid) for editorial image galleries, [Glass Panel](https://avaraui.com/docs/reactjs/glass-panel) for translucent card surfaces, and [Card](https://avaraui.com/docs/reactjs/card) for standard content blocks.

## How do I customize the glow color?

Set `--magic-color` on `MagicBento` or any ancestor and every card below it picks it up. `--magic-glow` is optional: left out, the wash is `--magic-color` at 14%. With neither set, both follow your theme's `--primary`.

## How do I filter the cards?

Pass `filters` to `MagicBento` and a `category` to each card. Picking a filter blurs the non-matching cards out and the matching ones back in. A card with no `category` always shows, and the value `all` shows everything. Arrow keys, Home and End move between options.

## Can I control individual card sizes in the bento grid?

Yes. Add `col-span-*` and `row-span-*` classes to a card's `className`. The grid is one column on phones, two from `sm` and four from `lg`; override `auto-rows-*` on `MagicBento` to change the base row height. Each card has a `min-h-[190px]`.

## How does Magic Bento track the cursor without re-rendering React?

Each card handles `onPointerMove`, reads its bounding box, and writes `--mb-x` and `--mb-y` on the wash layer. A `radial-gradient` reads those variables, so only the browser repaints. Touch pointers are ignored.

## What does the highlight prop do on a MagicBentoCard?

`highlight` adds two blurred washes of `--magic-color` behind the card that swell slowly on hover, and enlarges the title. Nothing spins, so it stays calm with or without the cursor.

## Does Magic Bento respect reduced motion?

Yes. With `prefers-reduced-motion` set, the entrance, the filter transition and the pill slide are skipped and the end state shows at once.

## Does Magic Bento need an animation library or Next.js?

No. It uses the Web Animations API through `@/lib/animate` and `cn` from `@/lib/utils`, with no npm packages and no `next/*` imports, so it runs in Vite and any other React app. Icons come from the shared `ui-animated-icons` item.

---

Live previews and every example: https://avaraui.com/docs/nextjs/magic-bento
