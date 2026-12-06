---
title: "Shadcn Magic Bento"
description: "A bento grid of soft white cards that blur in one after another, hold real dashboard content, and filter with a sliding pill switch. Free shadcn/ui component."
url: https://avaraui.com/docs/nextjs/magic-bento
---

# Shadcn Magic Bento

A bento grid of soft white cards that blur in one after another, hold real dashboard content, and filter with a sliding pill switch.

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

## Workspace overview

A real dashboard in bento form: cards blur in one after another, lists share one sliding hover pill, and the revenue period is a sliding-pill switch.

- `highlight` enlarges the card's title.
- `MagicBentoSwitch` is the same pill switch, exported for controls inside a card, like the revenue period.

```tsx
"use client";

import {
  MagicBento,
  MagicBentoCard,
  MagicBentoSwitch,
} from "@/components/custom/blocks/MagicBentoBlock";
import {
  ActivityIcon,
  ArrowRightIcon,
  ChartLineIcon,
  CircleCheckIcon,
  PlusIcon,
  SearchIcon,
  ShieldCheckIcon,
  UserPlusIcon,
  UsersIcon,
  WebhookIcon,
} from "@/components/custom/ui/animated-icons";
import {
  DiscordIcon,
  GitHubIcon,
  GoogleCalendarIcon,
  SlackIcon,
  StripeIcon,
} from "@/components/custom/blocks/Icons";
import { useHoverPill, useSwapBlur } from "@/lib/animate";
import { useEffect, useRef, useState, type ReactNode } from "react";

const PEOPLE = [
  { name: "Ana R.", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" },
  { name: "Tom M.", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg" },
  { name: "Mara K.", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  { name: "Jin P.", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg" },
  { name: "Lea S.", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg" },
];

const TEAM = [
  { name: "Ana R.", role: "Product designer", status: "online", src: PEOPLE[0].src },
  { name: "Tom M.", role: "Engineering lead", status: "online", src: PEOPLE[1].src },
  { name: "Mara K.", role: "Frontend engineer", status: "away", src: PEOPLE[2].src },
  { name: "Lea S.", role: "Customer success", status: "offline", src: PEOPLE[4].src },
  { name: "Omar D.", role: "Growth marketer", status: "online", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145141/pexels-photo-6311475-1790145143489.jpg" }
];

const STATUS_DOT: Record<string, string> = {
  online: "bg-emerald-500",
  away: "bg-amber-500",
  offline: "bg-muted-foreground/40",
};

const PERIODS = [
  { value: "7d", label: "7D" },
  { value: "30d", label: "30D" },
  { value: "90d", label: "90D" },
];

const REVENUE: Record<string, { total: string; delta: string; bars: number[] }> = {
  "7d": { total: "$12,480", delta: "+8.2%", bars: [38, 52, 44, 61, 57, 72, 66, 80, 74, 69, 88, 92] },
  "30d": { total: "$48,290", delta: "+12.4%", bars: [30, 42, 36, 55, 64, 58, 71, 66, 82, 77, 90, 96] },
  "90d": { total: "$131,760", delta: "+19.1%", bars: [22, 28, 35, 33, 47, 52, 58, 63, 70, 79, 85, 98] },
};

const INTEGRATIONS = [
  { name: "Stripe", note: "Payments", icon: <StripeIcon /> },
  { name: "Slack", note: "Alerts", icon: <SlackIcon /> },
  { name: "GitHub", note: "Deploys", icon: <GitHubIcon /> },
  { name: "Google Calendar", note: "Scheduling", icon: <GoogleCalendarIcon /> },
  { name: "Discord", note: "Community", icon: <DiscordIcon /> },
];

const ACTIVITY = [
  { who: PEOPLE[0], text: "commented on", target: "Q3 roadmap", time: "2m" },
  { who: PEOPLE[1], text: "approved", target: "Pricing page copy", time: "18m" },
  { who: PEOPLE[2], text: "merged", target: "Checkout redesign", time: "1h" },
  { who: PEOPLE[3], text: "assigned you", target: "Onboarding emails", time: "3h" },
  { who: PEOPLE[4], text: "uploaded", target: "Brand guidelines v3", time: "5h" },
];

const STATS = [
  { label: "Orders", value: "1,284" },
  { label: "Avg. order", value: "$37.60" },
  { label: "Refunds", value: "0.8%" },
];

const SECURITY = [
  "Single sign-on enforced",
  "Audit log kept for 365 days",
  "Data encrypted at rest and in transit",
  "Device approvals required",
  "IP allow-list on admin routes",
  "Weekly access reviews",
];

const ADOPTION = [
  { label: "Two-factor adoption", value: 94 },
];

const RESULTS = [
  { kind: "Doc", title: "Launch checklist", where: "Product" },
  { kind: "Task", title: "Review invoice template", where: "Finance" },
  { kind: "File", title: "Brand guidelines v3.pdf", where: "Design" },
  { kind: "Doc", title: "Q3 roadmap", where: "Product" },
  { kind: "Task", title: "Onboarding emails", where: "Growth" },
  { kind: "File", title: "Pricing page copy.docx", where: "Marketing" },
  { kind: "Task", title: "Checkout redesign", where: "Design" },
  { kind: "Doc", title: "Security review notes", where: "Engineering" },
];

/** A list whose hover highlight is one pill sliding between rows. With `scroll` it fills its parent and scrolls. */
function HoverList({ children, scroll = false }: { children: ReactNode; scroll?: boolean }) {
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  return (
    <ul
      {...containerProps}
      className={
        scroll
          ? "absolute inset-y-0 -inset-x-2 flex flex-col overflow-x-hidden overflow-y-auto overscroll-contain px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          : "relative -mx-2 flex flex-col"
      }
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
      />
      {children}
    </ul>
  );
}

/** A well-coloured pill button pinned to the bottom of a card. */
function WellButton({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <div className="mt-auto pt-4">
      <button
        type="button"
        className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] text-xs font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70 sm:text-sm [&_svg]:size-4"
      >
        {icon}
        {children}
      </button>
    </div>
  );
}

function Face({
  person,
  size = "size-9",
}: {
  person: { name: string; src?: string; hue?: number };
  size?: string;
}) {
  if (!person.src) {
    return (
      <span
        className={`${size} grid shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white ring-2 ring-card`}
        style={{ background: `oklch(0.62 0.15 ${person.hue ?? 250})` }}
      >
        {person.name.slice(0, 1)}
      </span>
    );
  }
  return (
    <img
      src={person.src}
      alt={person.name}
      className={`${size} shrink-0 rounded-full object-cover ring-2 ring-card`}
    />
  );
}

/** A working search: type to filter, Escape clears, Cmd/Ctrl+K focuses it. */
function SearchPanel() {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const needle = query.trim().toLowerCase();
  const matches = RESULTS.filter((result) =>
    `${result.kind} ${result.title} ${result.where}`.toLowerCase().includes(needle),
  ).slice(0, 4);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <label className="flex cursor-text items-center gap-2.5 rounded-full bg-[#F7F7F6] px-4 py-2.5 text-xs text-muted-foreground transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring dark:bg-background/50 sm:text-sm">
        <SearchIcon className="size-4 shrink-0" animated={false} />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Escape" && setQuery("")}
          placeholder="Search docs, tasks, files"
          aria-label="Search docs, tasks and files"
          className="min-w-0 flex-1 bg-transparent text-foreground outline-none placeholder:text-muted-foreground"
        />
        <kbd className="hidden rounded-md bg-card px-1.5 py-0.5 text-[10px] font-medium shadow-[0_1px_2px_rgba(0,0,0,0.06)] sm:block">
          ⌘K
        </kbd>
      </label>
      <div className="mt-3 min-h-[8.5rem]">
        {matches.length === 0 ? (
          <p role="status" className="px-2 py-3 text-xs text-muted-foreground sm:text-sm">
            No results for &ldquo;{query.trim()}&rdquo;.
          </p>
        ) : (
          <HoverList key={needle}>
            {matches.map((result) => (
              <li
                key={result.title}
                data-pill
                className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-1.5"
              >
                <span className="w-10 shrink-0 rounded-full bg-[#F7F7F6] py-0.5 text-center text-[10px] font-medium text-muted-foreground dark:bg-background/50">
                  {result.kind}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-medium text-foreground sm:text-sm">
                  {result.title}
                </span>
                <span className="hidden shrink-0 text-xs text-muted-foreground sm:block">{result.where}</span>
              </li>
            ))}
          </HoverList>
        )}
      </div>
    </>
  );
}

function RevenuePanel() {
  const [period, setPeriod] = useState("30d");
  const ref = useRef<HTMLDivElement>(null);
  useSwapBlur(ref, period);
  const { total, delta, bars } = REVENUE[period];
  const peak = Math.max(...bars);

  return (
    <div ref={ref} className="flex flex-1 flex-col gap-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div data-swap className="text-3xl font-semibold tracking-tight text-foreground tabular-nums sm:text-5xl">
            {total}
          </div>
          <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground sm:text-sm">
            <span data-swap className="rounded-full bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-600 dark:text-emerald-400">
              {delta}
            </span>
            vs. previous period
          </div>
        </div>
        <MagicBentoSwitch
          reveal={false}
          label="Revenue period"
          filters={PERIODS}
          value={period}
          onChange={setPeriod}
        />
      </div>
      <div className="flex h-24 max-h-36 min-h-24 flex-1 items-end gap-1.5 sm:gap-2">
        {bars.map((value, i) => (
          <span
            key={i}
            title={`${value}%`}
            className="group/bar relative h-full flex-1 overflow-hidden rounded-full bg-[#F7F7F6] dark:bg-background/50"
          >
            <span
              className={`absolute inset-x-0 bottom-0 rounded-full transition-[height,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                value === peak ? "bg-primary" : "bg-primary/25 group-hover/bar:bg-primary/60"
              }`}
              style={{ height: `${value}%` }}
            />
          </span>
        ))}
      </div>
      <div className="mt-auto grid grid-cols-3 gap-2 sm:gap-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="rounded-[1.25rem] bg-[#F7F7F6] px-3 py-2.5 dark:bg-background/50">
            <div className="text-[11px] text-muted-foreground sm:text-xs">{stat.label}</div>
            <div className="mt-0.5 text-sm font-semibold text-foreground tabular-nums sm:text-base">{stat.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MagicBentoDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <MagicBento>
          <MagicBentoCard
            highlight
            icon={<ChartLineIcon />}
            title="Revenue"
            description="Net volume across every plan."
            className="sm:col-span-2"
          >
            <RevenuePanel />
          </MagicBentoCard>

          <MagicBentoCard
            icon={<UsersIcon />}
            title="Team"
            description="4 online."
          >
            <div className="relative min-h-44 flex-1">
              <HoverList scroll>
                {TEAM.map((member) => (
                  <li
                    key={member.name}
                    data-pill
                    className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-2"
                  >
                    <span className="relative shrink-0">
                      <Face person={member} size="size-8" />
                      <span
                        className={`absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-card ${STATUS_DOT[member.status]}`}
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-foreground">{member.name}</span>
                      <span className="block truncate text-xs text-muted-foreground">{member.role}</span>
                    </span>
                  </li>
                ))}
              </HoverList>
            </div>
            <WellButton icon={<UserPlusIcon />}>Invite teammate</WellButton>
          </MagicBentoCard>

          <MagicBentoCard
            icon={<WebhookIcon />}
            title="Integrations"
            description="Your stack."
          >
            <HoverList>
              {INTEGRATIONS.map((app) => (
                <li
                  key={app.name}
                  data-pill
                  className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-2"
                >
                  <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-[#F7F7F6] dark:bg-background/50">
                    {app.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{app.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{app.note}</span>
                  </span>
                  <span className="size-2 shrink-0 rounded-full bg-emerald-500" />
                </li>
              ))}
            </HoverList>
            <WellButton icon={<PlusIcon />}>Add integration</WellButton>
          </MagicBentoCard>

          <MagicBentoCard
            icon={<ActivityIcon />}
            title="Activity"
            description="What your team shipped today."
            className="sm:col-span-2"
          >
            <HoverList>
              {ACTIVITY.map((item) => (
                <li
                  key={item.target}
                  data-pill
                  className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-2"
                >
                  <Face person={item.who} size="size-8" />
                  <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground sm:text-sm">
                    <span className="font-medium text-foreground">{item.who.name}</span> {item.text}{" "}
                    <span className="font-medium text-foreground">{item.target}</span>
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">{item.time}</span>
                </li>
              ))}
            </HoverList>
            <WellButton icon={<ArrowRightIcon />}>View all activity</WellButton>
          </MagicBentoCard>

          <MagicBentoCard
            icon={<ShieldCheckIcon />}
            title="Security"
            description="Score 96 out of 100."
            className="sm:col-span-2"
          >
            <ul className="flex flex-col gap-2.5">
              {SECURITY.map((rule) => (
                <li key={rule} className="flex items-center gap-2.5 text-xs text-foreground sm:text-sm">
                  <CircleCheckIcon className="size-4 shrink-0 text-emerald-500" />
                  {rule}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-col gap-3 rounded-[1.25rem] bg-[#F7F7F6] p-3 dark:bg-background/50">
              {ADOPTION.map((row) => (
                <div key={row.label}>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    {row.label}
                    <span className="font-medium text-foreground">{row.value}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-card">
                    <div className="h-full rounded-full bg-primary" style={{ width: `${row.value}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <WellButton icon={<ShieldCheckIcon />}>Run security scan</WellButton>
          </MagicBentoCard>

          <MagicBentoCard
            icon={<SearchIcon />}
            title="Search"
            description="Find anything in under 50 ms."
            className="sm:col-span-2 lg:col-span-4"
          >
            <SearchPanel />
          </MagicBentoCard>
        </MagicBento>
      </div>
    </div>
  );
}
```

## About Shadcn Magic Bento

**What it is.** **Shadcn Magic Bento** (`MagicBento` and `MagicBentoCard`) is a bento grid of soft white cards. Each card takes an `icon`, `title`, `description` and any content as children (a chart, a list, a stack of faces), and the grid can show a sliding-pill filter above it.

**How it is built.** Cards use the tray surface (`bg-card`, a soft shadow, no border) and blur in on first view, top to bottom, through `useBlurReveal` from `@/lib/animate`. Hovering lifts the shadow over 700 ms. The filter switch is one `bg-card` pill that slides to the active option, with a fainter hover pill from `useHoverPill`. Theme tokens only, no npm packages, and reduced motion shows the end state.

**When to use it.** Use it for feature overviews, product highlight grids and capability maps with four to eight items of uneven weight. The grid is one column on phones, two from `sm` and four from `lg`, and titles step down a size on small screens.

## For AI agents

**When to use**

- Feature showcases, product highlight grids
- AI capability overviews, interactive landing page bento layouts

**When not to use**

- Cards of varying heights in columns: use [Masonry Grid](https://avaraui.com/docs/nextjs/masonry-grid)
- A single frosted panel: use [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel)

**Agent notes**

- Compose `MagicBento` with `MagicBentoCard` children, sized with `col-span-*` and `row-span-*` in each card's `className`.
- Ask the user whether they want the filter switch. If so, pass `filters` and a `category` on each card; the value `all` shows every card.
- Icons must come from `@/components/custom/ui/animated-icons` so they animate on card hover.
- Both components are `forwardRef` exports from `@/components/custom/blocks/MagicBentoBlock`. Reduced motion shows the end state, 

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
| `MagicBentoCard` | `className` | `string` | `undefined` | Used to control the grid spanning and dimensions of the specific card (e.g., `sm:col-span-2 lg:col-span-4`). |
| `MagicBentoSwitch` | `filters` | `{ value, label }[]` | Required | The options. |
| `MagicBentoSwitch` | `value` | `string` | Required | The active option. |
| `MagicBentoSwitch` | `onChange` | `(value: string) => void` | Required | Called with the picked option. |
| `MagicBentoSwitch` | `label` | `string` | `Filter cards` | Accessible name of the tab list. |
| `MagicBentoSwitch` | `reveal` | `boolean` | `true` | Blur the switch in on first view. Turn off inside a card. |

## Works with other components

Pair `MagicBento` with [Masonry Grid](https://avaraui.com/docs/nextjs/masonry-grid) for editorial image galleries, [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel) for translucent card surfaces, and [Card](https://avaraui.com/docs/nextjs/card) for standard content blocks.

## How do I filter the cards?

Pass `filters` to `MagicBento` and a `category` to each card. Picking a filter blurs the non-matching cards out and the matching ones back in. A card with no `category` always shows, and the value `all` shows everything. Arrow keys, Home and End move between options.

## Can I control individual card sizes in the bento grid?

Yes. Add `col-span-*` and `row-span-*` classes to a card's `className`. The grid is one column on phones, two from `sm` and four from `lg`; override `auto-rows-*` on `MagicBento` to change the base row height. Each card has a `min-h-[190px]`.

## What does the highlight prop do on a MagicBentoCard?

`highlight` enlarges the card's title, so one card leads the grid. It adds no colour or background.

## Does Magic Bento respect reduced motion?

Yes. With `prefers-reduced-motion` set, the entrance, the filter transition and the pill slide are skipped and the end state shows at once.

## Does Magic Bento need an animation library or Next.js?

No. It uses the Web Animations API through `@/lib/animate` and `cn` from `@/lib/utils`, with no npm packages and no `next/*` imports, so it runs in Vite and any other React app. Icons come from the shared `ui-animated-icons` item.

---

Live previews and every example: https://avaraui.com/docs/nextjs/magic-bento
