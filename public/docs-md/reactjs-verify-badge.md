---
title: "Shadcn Verify Badge"
description: "An animated verified seal that sits beside a name, or grows into a labelled pill. Free shadcn/ui Verify Badge component for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/verify-badge
---

# Shadcn Verify Badge

An animated verified seal that sits beside a name, or grows into a labelled pill.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/verify-badge.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/verify-badge
```

## Profile header

The seal beside a display name, the way most social and creator profiles show it.

- `size="md"` is the default and suits a name in body or title text.

```tsx
import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";

export default function ProfileHeader() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg"
          alt="Ana Reyes"
          className="size-12 shrink-0 rounded-full object-cover sm:size-14"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
              Ana Reyes
            </span>
            <VerifyBadge size="md" />
          </div>
          <p className="truncate text-xs text-muted-foreground">@ana.reyes</p>
        </div>
        <button
          type="button"
          className="h-9 shrink-0 rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
        >
          Follow
        </button>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        Product designer at Northwind. Writing about calm interfaces, design
        systems and the small details that make software feel considered.
      </p>
      <div className="mt-4 flex gap-5 text-xs text-muted-foreground">
        <span>
          <strong className="font-semibold text-foreground">1.2k</strong> following
        </span>
        <span>
          <strong className="font-semibold text-foreground">48.6k</strong> followers
        </span>
      </div>
    </div>
  );
}
```

## Sizes

- Match `size` to the text it follows: `sm` for comments, `md` for rows, `lg` and `xl` for titles.

```tsx
import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";

const rows = [
  { size: "sm", text: "text-xs", name: "Comment author", note: "14 px, beside small text" },
  { size: "md", text: "text-sm", name: "Feed and list rows", note: "16 px, the default" },
  { size: "lg", text: "text-base", name: "Card and profile titles", note: "20 px" },
  { size: "xl", text: "text-lg sm:text-xl", name: "Profile page header", note: "24 px, 28 px on desktop" },
] as const;

export default function BadgeSizes() {
  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      {rows.map((row) => (
        <div
          key={row.size}
          className="flex items-center justify-between gap-3 rounded-2xl px-3 py-3 sm:px-4"
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className={`${row.text} truncate font-semibold tracking-tight text-foreground`}>
              {row.name}
            </span>
            <VerifyBadge size={row.size} />
          </div>
          <span className="shrink-0 text-[11px] text-muted-foreground sm:text-xs">
            {row.note}
          </span>
        </div>
      ))}
    </div>
  );
}
```

## Labelled pill

A marketplace list where each seller says what was verified.

- `label` turns the seal into a pill. `variant` picks `soft`, `well` or `solid`.

```tsx
import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";

const listings = [
  {
    name: "Northwind Studio",
    note: "Brand and product design, 214 projects",
    badge: <VerifyBadge label="Verified seller" variant="soft" className="self-start" />,
  },
  {
    name: "Kite & Co. Ceramics",
    note: "Handmade tableware, ships in 2 days",
    badge: <VerifyBadge label="Verified maker" variant="well" className="self-start" />,
  },
  {
    name: "Halden Labs",
    note: "Hardware sensors for smart homes",
    badge: <VerifyBadge label="Verified business" variant="solid" tone="emerald" className="self-start" />,
  },
] as const;

export default function VerifiedLabels() {
  return (
    <div className="mx-auto w-full max-w-lg rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <p className="px-3 pb-1 pt-3 text-xs text-muted-foreground sm:px-4">
        Trusted sellers · 3
      </p>
      {listings.map((item) => (
        <div
          key={item.name}
          className="flex flex-col gap-2 rounded-2xl px-3 py-2.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
            <p className="truncate text-xs text-muted-foreground">{item.note}</p>
          </div>
          {item.badge}
        </div>
      ))}
    </div>
  );
}
```

## Verification tiers

One tone per kind of account, switched with the house pill tabs.

- `tone` is `primary`, `gold`, `emerald` or `slate`. Pass `color` for anything else.

```tsx
import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";
import { VerticalTabs } from "@/components/custom/blocks/VerticalTabs";

function Tier({
  name,
  handle,
  note,
  tone,
  label,
}: {
  name: string;
  handle: string;
  note: string;
  tone: "primary" | "gold" | "slate";
  label: string;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
            {name}
          </span>
          <VerifyBadge tone={tone} size="md" />
        </div>
        <p className="text-xs text-muted-foreground">{handle}</p>
        <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">{note}</p>
      </div>
      <VerifyBadge tone={tone} label={label} size="md" className="self-start" />
    </div>
  );
}

export default function VerificationTiers() {
  return (
    <div className="mx-auto w-full max-w-lg rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
      <VerticalTabs
        variant="pill"
        bare
        contentClassName="p-3 pt-5 shadow-none bg-transparent ring-0 border-transparent sm:p-4"
        tabs={[
          {
            id: "individual",
            label: "Individual",
            content: (
              <Tier
                name="Maya Chen"
                handle="@mayachen"
                tone="primary"
                label="Verified person"
                note="ID checked and email confirmed. For creators, writers and public figures."
              />
            ),
          },
          {
            id: "business",
            label: "Business",
            content: (
              <Tier
                name="Northwind Studio"
                handle="@northwind"
                tone="gold"
                label="Verified business"
                note="Legal entity and domain confirmed. For companies, shops and teams."
              />
            ),
          },
          {
            id: "official",
            label: "Official",
            content: (
              <Tier
                name="City of Portland"
                handle="@portland_gov"
                tone="slate"
                label="Official account"
                note="Confirmed by a public body. For governments and public services."
              />
            ),
          },
        ]}
      />
    </div>
  );
}
```

## Explained on hover

Comments where the badge opens a short reason in a Tooltip.

- Wrap the badge in a `TooltipTrigger` so keyboard focus shows the same explanation.

```tsx
import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/custom/blocks/TooltipBlock";

const comments = [
  {
    name: "Tom Marlowe",
    time: "2h ago",
    verified: true,
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
    text: "Shipped this to production last week. The migration guide was spot on, zero downtime.",
  },
  {
    name: "Mara Kowalski",
    time: "5h ago",
    verified: false,
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
    text: "Does it work with the app router? Trying it out this afternoon.",
  },
] as const;

export default function CommentThread() {
  return (
    <div className="mx-auto w-full max-w-lg rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      {comments.map((c) => (
        <div key={c.name} className="flex gap-3 rounded-2xl px-3 py-3 sm:px-4">
          <img
            src={c.avatar}
            alt={c.name}
            className="size-9 shrink-0 rounded-full object-cover"
          />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <span className="text-sm font-medium text-foreground">{c.name}</span>
              {c.verified && (
                <Tooltip>
                  <TooltipTrigger className="inline-flex rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                    <VerifyBadge size="sm" />
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    title="Verified account"
                    description="Identity confirmed by our team on March 4."
                  />
                </Tooltip>
              )}
              <span className="text-xs text-muted-foreground">{c.time}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-foreground/85 sm:text-sm">
              {c.text}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
```

## About Shadcn Verify Badge

**What it is.** `VerifyBadge` is an inline scalloped seal with a check that draws itself. Give it a `label` and it becomes a pill in one of three skins. `tone` or `color` sets the accent, and four sizes keep it level with the text beside it.

**How it is built.** One span, inline SVG and the Web Animations API, so it adds no animation library. The seal blurs in, the check draws, one soft halo spreads and fades, and the label follows. Hover and focus replay the check with a passing sheen. It is silent under `prefers-reduced-motion`, and `animate={false}` turns every effect off.

**When to use it.** Beside names in profiles, comments, directories and seller lists. Keep `sm` or `md` inline with text and use the labelled pill where the reason for trust needs words.

## For AI agents

**When to use**

- Verified account markers next to usernames (`size="sm"` / `"md"`) or profile headers (`size="lg"` / `"xl"`)

**When not to use**

- Generic status pills or counts — use [Live Pulse Pill](https://avaraui.com/docs/reactjs/live-pulse-pill) or [Table](https://avaraui.com/docs/reactjs/table) `TableBadge`

**Agent notes**

- Named export: `import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock"`
- Icon-only badges announce "Verified" (`role="img"`); override with `aria-label`. With a `label` the text is the name
- `animate` defaults to `true` and plays once on mount; set `false` for long lists
- Ask the user which look they want: seal only, or a labelled pill (`soft`, `well`, `solid`)

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | `undefined` | Any CSS colour. Overrides `tone`. |
| `tone` | `"primary" \| "gold" \| "emerald" \| "slate"` | `"primary"` | Accent for the kind of account. |
| `size` | `"sm" \| "md" \| "lg" \| "xl"` | `"md"` | Scales the seal and the pill text. |
| `variant` | `"soft" \| "well" \| "solid"` | `"soft"` | Skin of the pill. Needs `label`. |
| `label` | `ReactNode` | `undefined` | Text beside the seal. Makes it a pill. |
| `animate` | `boolean` | `true` | Entrance on mount, and the replay on hover and focus. |
| `...props` | `HTMLAttributes<HTMLSpanElement>` | `undefined` | Forwarded to the root span (`className`, `aria-label`, `ref`). |

## Works with other components

- Display beside names in [Profile Card](https://avaraui.com/docs/reactjs/profile-card), [Avatar Stack](https://avaraui.com/docs/reactjs/avatar-stack) and [Table](https://avaraui.com/docs/reactjs/table).
- Pair with [Tooltip](https://avaraui.com/docs/reactjs/tooltip) to explain verification criteria on hover.
- Switch account tiers with [Tabs](https://avaraui.com/docs/reactjs/vertical-tabs) (`variant="pill"`).

## How do I add a verified checkmark next to a username?

Render `<VerifyBadge />` beside the name. It is an inline seal that follows your primary colour and announces "Verified" to screen readers.

## Which size should I use?

Match the text: `sm` next to small text and comments, `md` (default) in rows and feeds, `lg` and `xl` in card and profile titles.

## How do I show a label like "Verified seller"?

Pass `label`. The seal becomes a pill, and `variant` chooses `soft` (tinted), `well` (the house grey) or `solid` (filled with the accent).

## How do I mark different kinds of account?

Use `tone`: `primary`, `gold`, `emerald` or `slate`. `color` accepts any CSS colour and wins over `tone`.

## How do I stop the animation?

Set `animate={false}` to remove the entrance, hover replay and sheen. With `prefers-reduced-motion` they are skipped automatically.

## How do I explain what verified means?

Wrap the badge in a [Tooltip](https://avaraui.com/docs/reactjs/tooltip) trigger, as in the last example. Focus and hover then open the same text.

---

Live previews and every example: https://avaraui.com/docs/nextjs/verify-badge
