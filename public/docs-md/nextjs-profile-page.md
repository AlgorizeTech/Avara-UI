---
title: "Shadcn Profile Page"
description: "A person as a page: frosted panels over an aurora backdrop, in three surface styles. Free shadcn/ui Profile Page for React, Next.js and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/profile-page
---

# Shadcn Profile Page

A person as a page: frosted panels over an aurora backdrop, in three surface styles.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/profile-page.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/profile-page
```

## Profile page

The full page. Open it fullscreen to see it as a page — the dial reads Farah's local time, so the marker and the working state are honest wherever it is viewed.

- `shape="slab" | "tile" | "disc" | "capsule"` on `GlassPanel` picks the corner treatment. The recipe — blur, hairline border, inset highlight — is the same; only the shape changes, so radius tells the reader what level a panel is.
- Give `WorkdayDial=timeZone, start, end` and it draws the working window as an arc on a labelled 24-hour ring, with a live marker that takes the theme's primary colour inside the window and grey outside it. Hover or focus the ring for the window converted to the viewer's own time and how long until it opens.
- `aurora` on `ProfilePage` takes three colours for the blobs the glass blurs. Any CSS colour works, including `var(--primary)` to tie the first blob to the theme, as the example does. Change them per person or per team; the panels adapt because they are translucent.

```tsx
"use client";

import { useState } from "react";
import { GlassPanel, type SurfaceVariant } from "@/components/custom/blocks/GlassPanelBlock";
import { ProfilePage, WorkdayDial } from "@/components/custom/blocks/ProfilePageBlock";
import { SocialLinks } from "@/components/custom/blocks/SocialLinksBlock";
import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Check,
  Eye,
  FileText,
  GitMerge,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Share2,
  UserPlus,
} from "lucide-react";

const TIME_ZONE = "Asia/Dhaka";
const WORKDAY = { start: 10, end: 18 };

const STATS = [
  { value: "116", label: "Components" },
  { value: "317", label: "PRs merged" },
  { value: "88", label: "Code reviews" },
];

const SKILLS = ["Component APIs", "React", "Animation", "Accessibility", "TypeScript", "Figma"];

const HIGHLIGHTS = [
  {
    title: "Animation toolkit 2.0",
    summary: "A shared set of easings for dialogs, sheets and toasts.",
    status: "In progress",
    progress: 68,
  },
  {
    title: "Brightmoor Kit 4",
    summary: "116 components, a dark theme out of the box, CSS-variable tokens.",
    status: "Released June 2026",
  },
  {
    title: "Colour contrast review",
    summary: "All text and icons verified against a 4.5:1 minimum ratio.",
    status: "Released February 2026",
  },
];

const TEAMMATES = [
  { initials: "MD", name: "Mateo Duarte", role: "Prototypes and animation", zone: "Lisbon", tint: "bg-sky-500/25 text-sky-200 border border-sky-400/40 font-bold shadow-sm" },
  { initials: "IO", name: "Ifeoma Okafor", role: "Inclusive design", zone: "Lagos", tint: "bg-amber-500/25 text-amber-200 border border-amber-400/40 font-bold shadow-sm" },
  { initials: "KI", name: "Kavya Iyer", role: "Design tokens", zone: "Pune", tint: "bg-rose-500/25 text-rose-200 border border-rose-400/40 font-bold shadow-sm" },
];

const ACTIVITY = [
  { icon: GitMerge, text: "Merged #1311, one shared easing for every overlay", when: "2h ago" },
  { icon: Eye, text: "Reviewed Mateo's sheet focus-trap patch", when: "Yesterday" },
  { icon: FileText, text: "Posted the changelog for Brightmoor Kit 4", when: "3 days ago" },
  { icon: MessageCircle, text: "Started an RFC about naming tokens", when: "Last week" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Profile({ variant }: { variant: SurfaceVariant }) {
  const [following, setFollowing] = useState(false);
  const isLiquid = variant === "liquid-glass";

  return (
    <ProfilePage
      variant={variant}
      wrapperClassName="lg:w-full lg:max-w-full"
      // First blob on the theme colour, so the backdrop follows the palette
      // (and the docs picker) along with the dial and the buttons.
      aurora={["var(--primary)", "#7dd3fc", "#fdba74"]}
      className="w-full max-w-full rounded-[var(--radius-3xl,2rem)]"
    >
      {/* Hero */}
      <GlassPanel shape="slab" className="flex flex-col gap-6 p-5 sm:p-8 md:col-span-6 lg:col-span-8">
        <div className="flex items-center justify-between">
          <a
            href="#"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full text-sm transition-colors",
              isLiquid ? "text-white/80 hover:text-white" : "text-foreground/60 hover:text-primary",
              focusRing,
            )}
          >
            <ArrowLeft className="size-4" /> Directory
          </a>
          <button
            type="button"
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full border transition-colors",
              isLiquid
                ? "border-white/20 bg-white/10 text-white hover:bg-white/25 hover:border-white/40"
                : "border-foreground/10 bg-foreground/[0.04] text-foreground/70 hover:bg-foreground/[0.08]",
              focusRing,
            )}
            aria-label="Share profile"
          >
            <Share2 className="size-4" />
          </button>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {/* Squircle avatar — the only shape on the page that isn't a
              rectangle, circle or capsule, so it reads as the person */}
          <div className="relative shrink-0">
            <span
              className={cn(
                "grid size-24 place-items-center rounded-[30%] text-3xl font-semibold sm:size-28 sm:text-4xl",
                isLiquid
                  ? "bg-white/20 text-white border border-white/40 shadow-xl backdrop-blur-md"
                  : "bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-[0_16px_32px_-16px_var(--primary)]",
              )}
            >
              FH
            </span>
          </div>
          <div className="min-w-0">
            <h1 className="flex flex-wrap items-center gap-2.5 text-3xl font-semibold tracking-tight sm:text-[40px] sm:leading-none">
              Farah Haque
              <VerifyBadge size="lg" aria-label="Verified" />
            </h1>
            <p className={cn("mt-2 text-base", isLiquid ? "text-white/80" : "text-foreground/60")}>
              UI engineer at Brightmoor
            </p>
            <ul className={cn("mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm", isLiquid ? "text-white/80" : "text-foreground/60")}>
              <li className="flex items-center gap-1.5">
                <MapPin className="size-3.5" /> Dhaka
              </li>
              <li className="flex items-center gap-1.5">
                <Mail className="size-3.5" /> farah@brightmoor.io
              </li>
              <li className="flex items-center gap-1.5">
                <Globe className="size-3.5" /> farahhaque.dev
              </li>
            </ul>
            <SocialLinks
              size="sm"
              variant="ghost"
              tone="mono"
              className="mt-3 -ml-2 gap-0.5"
              links={[
                { network: "x", href: "https://x.com", label: "Farah on X" },
                { network: "github", href: "https://github.com", label: "Farah on GitHub" },
                { network: "dribbble", href: "https://dribbble.com", label: "Farah on Dribbble" },
              ]}
            />
          </div>
        </div>

        {/* Action capsule */}
        <div className="mt-auto flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={following}
            onClick={() => setFollowing((v) => !v)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors sm:h-11 sm:gap-2 sm:px-5 sm:text-sm",
              following
                ? isLiquid
                  ? "border border-white/30 bg-white/10 text-white hover:bg-white/20"
                  : "border border-foreground/10 bg-foreground/[0.04] text-foreground hover:bg-foreground/[0.08]"
                : isLiquid
                  ? "bg-white/25 text-white border border-white/40 hover:bg-white/40 shadow-sm"
                  : "bg-primary text-primary-foreground hover:bg-primary/90",
              focusRing,
            )}
          >
            {following ? <Check className="size-3.5 sm:size-4" /> : <UserPlus className="size-3.5 sm:size-4" />}
            {following ? "Following" : "Follow"}
          </button>
          <button
            type="button"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-colors sm:h-11 sm:gap-2 sm:px-5 sm:text-sm",
              isLiquid
                ? "border-white/20 bg-white/10 text-white hover:bg-white/25 hover:border-white/40"
                : "border-foreground/10 bg-foreground/[0.04] text-foreground hover:bg-foreground/[0.08]",
              focusRing,
            )}
          >
            <MessageCircle className="size-3.5 sm:size-4" /> Message
          </button>
        </div>
      </GlassPanel>

      {/* Her schedule */}
      <GlassPanel shape="slab" className="flex flex-col p-6 md:col-span-6 lg:col-span-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold">Her schedule</h2>
          <p className={cn("text-xs", isLiquid ? "text-white/60" : "text-foreground/50")}>UTC+6</p>
        </div>
        <div className="my-auto py-4">
          <WorkdayDial
            timeZone={TIME_ZONE}
            start={WORKDAY.start}
            end={WORKDAY.end}
            place="Dhaka"
            name="Farah"
            note="Usually answers the same day"
          />
        </div>
        <p className={cn("text-center text-sm", isLiquid ? "text-white/70" : "text-foreground/60")}>
          Point at the ring to see her hours in your zone
        </p>
      </GlassPanel>

      {/* Stat discs */}
      <div className="grid grid-cols-3 gap-4 md:col-span-6 lg:col-span-4">
        {STATS.map((s) => (
          <GlassPanel key={s.label} shape="disc" className="grid place-items-center text-center">
            <div>
              <p className="text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl">{s.value}</p>
              <p className={cn("mt-0.5 text-[11px] sm:text-xs", isLiquid ? "text-white/70" : "text-foreground/55")}>{s.label}</p>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* About */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-6 lg:col-span-8">
        <h2 className="text-sm font-semibold">About</h2>
        <p className={cn("max-w-prose text-[15px] leading-relaxed", isLiquid ? "text-white/80" : "text-foreground/70")}>
          Maintains the shared UI kit that three product squads build on. Right
          now reworking the animation toolkit so dialogs, sheets and toasts all
          move on one curve. Loves turning a design choice into a single token.
        </p>
        <ul className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className={cn(
                "rounded-full px-3 py-1 text-xs border",
                isLiquid
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-foreground/10 bg-foreground/[0.04]",
              )}
            >
              {skill}
            </li>
          ))}
        </ul>
      </GlassPanel>

      {/* Highlights — three tiles, each its own panel */}
      {HIGHLIGHTS.map((item) => (
        <GlassPanel key={item.title} className="flex flex-col gap-3 p-5 md:col-span-2 lg:col-span-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold leading-snug">{item.title}</p>
            <p className={cn("text-xs leading-relaxed", isLiquid ? "text-white/70" : "text-foreground/60")}>{item.summary}</p>
          </div>
          <div className="mt-auto space-y-2">
            {item.progress !== undefined && (
              <div
                role="progressbar"
                aria-valuenow={item.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${item.title} progress`}
                className={cn("h-1.5 overflow-hidden rounded-full", isLiquid ? "bg-white/20" : "bg-foreground/10")}
              >
                <div
                  className={cn("h-full rounded-full", isLiquid ? "bg-white" : "bg-primary")}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            )}
            <p
              className={cn(
                "text-xs font-medium",
                item.progress !== undefined
                  ? isLiquid
                    ? "text-white font-semibold"
                    : "text-primary"
                  : isLiquid
                    ? "text-white/60"
                    : "text-foreground/50",
              )}
            >
              {item.status}
            </p>
          </div>
        </GlassPanel>
      ))}

      {/* Team */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-3 lg:col-span-5">
        <h2 className="text-sm font-semibold">Frequent collaborators</h2>
        <ul className="flex flex-col gap-3">
          {TEAMMATES.map((m) => (
            <li key={m.name} className="flex items-center gap-3">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-[30%] text-xs font-semibold", m.tint)}>
                {m.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{m.name}</p>
                <p className="truncate text-xs text-foreground/55">{m.role}</p>
              </div>
              <span className="shrink-0 text-xs text-foreground/50">{m.zone}</span>
            </li>
          ))}
        </ul>
      </GlassPanel>

      {/* Activity */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-3 lg:col-span-7">
        <h2 className="text-sm font-semibold">Recent activity</h2>
        <ol className="flex flex-col divide-y divide-foreground/[0.07]">
          {ACTIVITY.map((a) => (
            <li key={a.text} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground/[0.06] text-foreground/60">
                <a.icon className="size-3.5" />
              </span>
              <p className="min-w-0 flex-1 truncate text-sm">{a.text}</p>
              <span className="shrink-0 text-xs text-foreground/50">{a.when}</span>
            </li>
          ))}
        </ol>
      </GlassPanel>
    </ProfilePage>
  );
}

export default function ProfileExample() {
  return <Profile variant="glass" />;
}
```

## Solid

The same page with no glass: white cards, an ordinary shadow, a flat ground. Nothing else changes — every panel reads the variant from the page.

- Set `variant="solid"` on `ProfilePage` and every `GlassPanel` inside turns into a solid card with a normal shadow; the aurora is not drawn. One panel can opt out with its own `variant`.

```tsx
"use client";

import { useState } from "react";
import { GlassPanel, type SurfaceVariant } from "@/components/custom/blocks/GlassPanelBlock";
import { ProfilePage, WorkdayDial } from "@/components/custom/blocks/ProfilePageBlock";
import { SocialLinks } from "@/components/custom/blocks/SocialLinksBlock";
import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Check,
  Eye,
  FileText,
  GitMerge,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Share2,
  UserPlus,
} from "lucide-react";

const TIME_ZONE = "Asia/Dhaka";
const WORKDAY = { start: 10, end: 18 };

const STATS = [
  { value: "116", label: "Components" },
  { value: "317", label: "PRs merged" },
  { value: "88", label: "Code reviews" },
];

const SKILLS = ["Component APIs", "React", "Animation", "Accessibility", "TypeScript", "Figma"];

const HIGHLIGHTS = [
  {
    title: "Animation toolkit 2.0",
    summary: "A shared set of easings for dialogs, sheets and toasts.",
    status: "In progress",
    progress: 68,
  },
  {
    title: "Brightmoor Kit 4",
    summary: "116 components, a dark theme out of the box, CSS-variable tokens.",
    status: "Released June 2026",
  },
  {
    title: "Colour contrast review",
    summary: "All text and icons verified against a 4.5:1 minimum ratio.",
    status: "Released February 2026",
  },
];

const TEAMMATES = [
  { initials: "MD", name: "Mateo Duarte", role: "Prototypes and animation", zone: "Lisbon", tint: "bg-sky-500/25 text-sky-200 border border-sky-400/40 font-bold shadow-sm" },
  { initials: "IO", name: "Ifeoma Okafor", role: "Inclusive design", zone: "Lagos", tint: "bg-amber-500/25 text-amber-200 border border-amber-400/40 font-bold shadow-sm" },
  { initials: "KI", name: "Kavya Iyer", role: "Design tokens", zone: "Pune", tint: "bg-rose-500/25 text-rose-200 border border-rose-400/40 font-bold shadow-sm" },
];

const ACTIVITY = [
  { icon: GitMerge, text: "Merged #1311, one shared easing for every overlay", when: "2h ago" },
  { icon: Eye, text: "Reviewed Mateo's sheet focus-trap patch", when: "Yesterday" },
  { icon: FileText, text: "Posted the changelog for Brightmoor Kit 4", when: "3 days ago" },
  { icon: MessageCircle, text: "Started an RFC about naming tokens", when: "Last week" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Profile({ variant }: { variant: SurfaceVariant }) {
  const [following, setFollowing] = useState(false);
  const isLiquid = variant === "liquid-glass";

  return (
    <ProfilePage
      variant={variant}
      wrapperClassName="lg:w-full lg:max-w-full"
      // First blob on the theme colour, so the backdrop follows the palette
      // (and the docs picker) along with the dial and the buttons.
      aurora={["var(--primary)", "#7dd3fc", "#fdba74"]}
      className="w-full max-w-full rounded-[var(--radius-3xl,2rem)]"
    >
      {/* Hero */}
      <GlassPanel shape="slab" className="flex flex-col gap-6 p-5 sm:p-8 md:col-span-6 lg:col-span-8">
        <div className="flex items-center justify-between">
          <a
            href="#"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full text-sm transition-colors",
              isLiquid ? "text-white/80 hover:text-white" : "text-foreground/60 hover:text-primary",
              focusRing,
            )}
          >
            <ArrowLeft className="size-4" /> Directory
          </a>
          <button
            type="button"
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full border transition-colors",
              isLiquid
                ? "border-white/20 bg-white/10 text-white hover:bg-white/25 hover:border-white/40"
                : "border-foreground/10 bg-foreground/[0.04] text-foreground/70 hover:bg-foreground/[0.08]",
              focusRing,
            )}
            aria-label="Share profile"
          >
            <Share2 className="size-4" />
          </button>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {/* Squircle avatar — the only shape on the page that isn't a
              rectangle, circle or capsule, so it reads as the person */}
          <div className="relative shrink-0">
            <span
              className={cn(
                "grid size-24 place-items-center rounded-[30%] text-3xl font-semibold sm:size-28 sm:text-4xl",
                isLiquid
                  ? "bg-white/20 text-white border border-white/40 shadow-xl backdrop-blur-md"
                  : "bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-[0_16px_32px_-16px_var(--primary)]",
              )}
            >
              FH
            </span>
          </div>
          <div className="min-w-0">
            <h1 className="flex flex-wrap items-center gap-2.5 text-3xl font-semibold tracking-tight sm:text-[40px] sm:leading-none">
              Farah Haque
              <VerifyBadge size="lg" aria-label="Verified" />
            </h1>
            <p className={cn("mt-2 text-base", isLiquid ? "text-white/80" : "text-foreground/60")}>
              UI engineer at Brightmoor
            </p>
            <ul className={cn("mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm", isLiquid ? "text-white/80" : "text-foreground/60")}>
              <li className="flex items-center gap-1.5">
                <MapPin className="size-3.5" /> Dhaka
              </li>
              <li className="flex items-center gap-1.5">
                <Mail className="size-3.5" /> farah@brightmoor.io
              </li>
              <li className="flex items-center gap-1.5">
                <Globe className="size-3.5" /> farahhaque.dev
              </li>
            </ul>
            <SocialLinks
              size="sm"
              variant="ghost"
              tone="mono"
              className="mt-3 -ml-2 gap-0.5"
              links={[
                { network: "x", href: "https://x.com", label: "Farah on X" },
                { network: "github", href: "https://github.com", label: "Farah on GitHub" },
                { network: "dribbble", href: "https://dribbble.com", label: "Farah on Dribbble" },
              ]}
            />
          </div>
        </div>

        {/* Action capsule */}
        <div className="mt-auto flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={following}
            onClick={() => setFollowing((v) => !v)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors sm:h-11 sm:gap-2 sm:px-5 sm:text-sm",
              following
                ? isLiquid
                  ? "border border-white/30 bg-white/10 text-white hover:bg-white/20"
                  : "border border-foreground/10 bg-foreground/[0.04] text-foreground hover:bg-foreground/[0.08]"
                : isLiquid
                  ? "bg-white/25 text-white border border-white/40 hover:bg-white/40 shadow-sm"
                  : "bg-primary text-primary-foreground hover:bg-primary/90",
              focusRing,
            )}
          >
            {following ? <Check className="size-3.5 sm:size-4" /> : <UserPlus className="size-3.5 sm:size-4" />}
            {following ? "Following" : "Follow"}
          </button>
          <button
            type="button"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-colors sm:h-11 sm:gap-2 sm:px-5 sm:text-sm",
              isLiquid
                ? "border-white/20 bg-white/10 text-white hover:bg-white/25 hover:border-white/40"
                : "border-foreground/10 bg-foreground/[0.04] text-foreground hover:bg-foreground/[0.08]",
              focusRing,
            )}
          >
            <MessageCircle className="size-3.5 sm:size-4" /> Message
          </button>
        </div>
      </GlassPanel>

      {/* Her schedule */}
      <GlassPanel shape="slab" className="flex flex-col p-6 md:col-span-6 lg:col-span-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold">Her schedule</h2>
          <p className={cn("text-xs", isLiquid ? "text-white/60" : "text-foreground/50")}>UTC+6</p>
        </div>
        <div className="my-auto py-4">
          <WorkdayDial
            timeZone={TIME_ZONE}
            start={WORKDAY.start}
            end={WORKDAY.end}
            place="Dhaka"
            name="Farah"
            note="Usually answers the same day"
          />
        </div>
        <p className={cn("text-center text-sm", isLiquid ? "text-white/70" : "text-foreground/60")}>
          Point at the ring to see her hours in your zone
        </p>
      </GlassPanel>

      {/* Stat discs */}
      <div className="grid grid-cols-3 gap-4 md:col-span-6 lg:col-span-4">
        {STATS.map((s) => (
          <GlassPanel key={s.label} shape="disc" className="grid place-items-center text-center">
            <div>
              <p className="text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl">{s.value}</p>
              <p className={cn("mt-0.5 text-[11px] sm:text-xs", isLiquid ? "text-white/70" : "text-foreground/55")}>{s.label}</p>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* About */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-6 lg:col-span-8">
        <h2 className="text-sm font-semibold">About</h2>
        <p className={cn("max-w-prose text-[15px] leading-relaxed", isLiquid ? "text-white/80" : "text-foreground/70")}>
          Maintains the shared UI kit that three product squads build on. Right
          now reworking the animation toolkit so dialogs, sheets and toasts all
          move on one curve. Loves turning a design choice into a single token.
        </p>
        <ul className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className={cn(
                "rounded-full px-3 py-1 text-xs border",
                isLiquid
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-foreground/10 bg-foreground/[0.04]",
              )}
            >
              {skill}
            </li>
          ))}
        </ul>
      </GlassPanel>

      {/* Highlights — three tiles, each its own panel */}
      {HIGHLIGHTS.map((item) => (
        <GlassPanel key={item.title} className="flex flex-col gap-3 p-5 md:col-span-2 lg:col-span-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold leading-snug">{item.title}</p>
            <p className={cn("text-xs leading-relaxed", isLiquid ? "text-white/70" : "text-foreground/60")}>{item.summary}</p>
          </div>
          <div className="mt-auto space-y-2">
            {item.progress !== undefined && (
              <div
                role="progressbar"
                aria-valuenow={item.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${item.title} progress`}
                className={cn("h-1.5 overflow-hidden rounded-full", isLiquid ? "bg-white/20" : "bg-foreground/10")}
              >
                <div
                  className={cn("h-full rounded-full", isLiquid ? "bg-white" : "bg-primary")}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            )}
            <p
              className={cn(
                "text-xs font-medium",
                item.progress !== undefined
                  ? isLiquid
                    ? "text-white font-semibold"
                    : "text-primary"
                  : isLiquid
                    ? "text-white/60"
                    : "text-foreground/50",
              )}
            >
              {item.status}
            </p>
          </div>
        </GlassPanel>
      ))}

      {/* Team */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-3 lg:col-span-5">
        <h2 className="text-sm font-semibold">Frequent collaborators</h2>
        <ul className="flex flex-col gap-3">
          {TEAMMATES.map((m) => (
            <li key={m.name} className="flex items-center gap-3">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-[30%] text-xs font-semibold", m.tint)}>
                {m.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{m.name}</p>
                <p className="truncate text-xs text-foreground/55">{m.role}</p>
              </div>
              <span className="shrink-0 text-xs text-foreground/50">{m.zone}</span>
            </li>
          ))}
        </ul>
      </GlassPanel>

      {/* Activity */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-3 lg:col-span-7">
        <h2 className="text-sm font-semibold">Recent activity</h2>
        <ol className="flex flex-col divide-y divide-foreground/[0.07]">
          {ACTIVITY.map((a) => (
            <li key={a.text} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground/[0.06] text-foreground/60">
                <a.icon className="size-3.5" />
              </span>
              <p className="min-w-0 flex-1 truncate text-sm">{a.text}</p>
              <span className="shrink-0 text-xs text-foreground/50">{a.when}</span>
            </li>
          ))}
        </ol>
      </GlassPanel>
    </ProfilePage>
  );
}

export default function ProfileExample() {
  return <Profile variant="solid" />;
}
```

## Liquid glass

Fluid SVG displacement map refraction, specular inner highlights, and ambient depth backdrop using LiquidGlassWrapper and LiquidGlassBackground.

- Set `variant="liquid-glass"` on `ProfilePage` wraps the bento grid with fluid SVG refractive glass, deep backdrop blur, and high-contrast translucent panels.

```tsx
"use client";

import { useState } from "react";
import { GlassPanel, type SurfaceVariant } from "@/components/custom/blocks/GlassPanelBlock";
import { ProfilePage, WorkdayDial } from "@/components/custom/blocks/ProfilePageBlock";
import { SocialLinks } from "@/components/custom/blocks/SocialLinksBlock";
import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Check,
  Eye,
  FileText,
  GitMerge,
  Globe,
  Mail,
  MapPin,
  MessageCircle,
  Share2,
  UserPlus,
} from "lucide-react";

const TIME_ZONE = "Asia/Dhaka";
const WORKDAY = { start: 10, end: 18 };

const STATS = [
  { value: "116", label: "Components" },
  { value: "317", label: "PRs merged" },
  { value: "88", label: "Code reviews" },
];

const SKILLS = ["Component APIs", "React", "Animation", "Accessibility", "TypeScript", "Figma"];

const HIGHLIGHTS = [
  {
    title: "Animation toolkit 2.0",
    summary: "A shared set of easings for dialogs, sheets and toasts.",
    status: "In progress",
    progress: 68,
  },
  {
    title: "Brightmoor Kit 4",
    summary: "116 components, a dark theme out of the box, CSS-variable tokens.",
    status: "Released June 2026",
  },
  {
    title: "Colour contrast review",
    summary: "All text and icons verified against a 4.5:1 minimum ratio.",
    status: "Released February 2026",
  },
];

const TEAMMATES = [
  { initials: "MD", name: "Mateo Duarte", role: "Prototypes and animation", zone: "Lisbon", tint: "bg-sky-500/25 text-sky-200 border border-sky-400/40 font-bold shadow-sm" },
  { initials: "IO", name: "Ifeoma Okafor", role: "Inclusive design", zone: "Lagos", tint: "bg-amber-500/25 text-amber-200 border border-amber-400/40 font-bold shadow-sm" },
  { initials: "KI", name: "Kavya Iyer", role: "Design tokens", zone: "Pune", tint: "bg-rose-500/25 text-rose-200 border border-rose-400/40 font-bold shadow-sm" },
];

const ACTIVITY = [
  { icon: GitMerge, text: "Merged #1311, one shared easing for every overlay", when: "2h ago" },
  { icon: Eye, text: "Reviewed Mateo's sheet focus-trap patch", when: "Yesterday" },
  { icon: FileText, text: "Posted the changelog for Brightmoor Kit 4", when: "3 days ago" },
  { icon: MessageCircle, text: "Started an RFC about naming tokens", when: "Last week" },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

function Profile({ variant }: { variant: SurfaceVariant }) {
  const [following, setFollowing] = useState(false);
  const isLiquid = variant === "liquid-glass";

  return (
    <ProfilePage
      variant={variant}
      wrapperClassName="lg:w-full lg:max-w-full"
      // First blob on the theme colour, so the backdrop follows the palette
      // (and the docs picker) along with the dial and the buttons.
      aurora={["var(--primary)", "#7dd3fc", "#fdba74"]}
      className="w-full max-w-full rounded-[var(--radius-3xl,2rem)]"
    >
      {/* Hero */}
      <GlassPanel shape="slab" className="flex flex-col gap-6 p-5 sm:p-8 md:col-span-6 lg:col-span-8">
        <div className="flex items-center justify-between">
          <a
            href="#"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full text-sm transition-colors",
              isLiquid ? "text-white/80 hover:text-white" : "text-foreground/60 hover:text-primary",
              focusRing,
            )}
          >
            <ArrowLeft className="size-4" /> Directory
          </a>
          <button
            type="button"
            className={cn(
              "inline-flex size-10 items-center justify-center rounded-full border transition-colors",
              isLiquid
                ? "border-white/20 bg-white/10 text-white hover:bg-white/25 hover:border-white/40"
                : "border-foreground/10 bg-foreground/[0.04] text-foreground/70 hover:bg-foreground/[0.08]",
              focusRing,
            )}
            aria-label="Share profile"
          >
            <Share2 className="size-4" />
          </button>
        </div>

        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          {/* Squircle avatar — the only shape on the page that isn't a
              rectangle, circle or capsule, so it reads as the person */}
          <div className="relative shrink-0">
            <span
              className={cn(
                "grid size-24 place-items-center rounded-[30%] text-3xl font-semibold sm:size-28 sm:text-4xl",
                isLiquid
                  ? "bg-white/20 text-white border border-white/40 shadow-xl backdrop-blur-md"
                  : "bg-gradient-to-br from-primary to-primary/70 text-primary-foreground shadow-[0_16px_32px_-16px_var(--primary)]",
              )}
            >
              FH
            </span>
          </div>
          <div className="min-w-0">
            <h1 className="flex flex-wrap items-center gap-2.5 text-3xl font-semibold tracking-tight sm:text-[40px] sm:leading-none">
              Farah Haque
              <VerifyBadge size="lg" aria-label="Verified" />
            </h1>
            <p className={cn("mt-2 text-base", isLiquid ? "text-white/80" : "text-foreground/60")}>
              UI engineer at Brightmoor
            </p>
            <ul className={cn("mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm", isLiquid ? "text-white/80" : "text-foreground/60")}>
              <li className="flex items-center gap-1.5">
                <MapPin className="size-3.5" /> Dhaka
              </li>
              <li className="flex items-center gap-1.5">
                <Mail className="size-3.5" /> farah@brightmoor.io
              </li>
              <li className="flex items-center gap-1.5">
                <Globe className="size-3.5" /> farahhaque.dev
              </li>
            </ul>
            <SocialLinks
              size="sm"
              variant="ghost"
              tone="mono"
              className="mt-3 -ml-2 gap-0.5"
              links={[
                { network: "x", href: "https://x.com", label: "Farah on X" },
                { network: "github", href: "https://github.com", label: "Farah on GitHub" },
                { network: "dribbble", href: "https://dribbble.com", label: "Farah on Dribbble" },
              ]}
            />
          </div>
        </div>

        {/* Action capsule */}
        <div className="mt-auto flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={following}
            onClick={() => setFollowing((v) => !v)}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium transition-colors sm:h-11 sm:gap-2 sm:px-5 sm:text-sm",
              following
                ? isLiquid
                  ? "border border-white/30 bg-white/10 text-white hover:bg-white/20"
                  : "border border-foreground/10 bg-foreground/[0.04] text-foreground hover:bg-foreground/[0.08]"
                : isLiquid
                  ? "bg-white/25 text-white border border-white/40 hover:bg-white/40 shadow-sm"
                  : "bg-primary text-primary-foreground hover:bg-primary/90",
              focusRing,
            )}
          >
            {following ? <Check className="size-3.5 sm:size-4" /> : <UserPlus className="size-3.5 sm:size-4" />}
            {following ? "Following" : "Follow"}
          </button>
          <button
            type="button"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium transition-colors sm:h-11 sm:gap-2 sm:px-5 sm:text-sm",
              isLiquid
                ? "border-white/20 bg-white/10 text-white hover:bg-white/25 hover:border-white/40"
                : "border-foreground/10 bg-foreground/[0.04] text-foreground hover:bg-foreground/[0.08]",
              focusRing,
            )}
          >
            <MessageCircle className="size-3.5 sm:size-4" /> Message
          </button>
        </div>
      </GlassPanel>

      {/* Her schedule */}
      <GlassPanel shape="slab" className="flex flex-col p-6 md:col-span-6 lg:col-span-4">
        <div className="flex items-baseline justify-between">
          <h2 className="text-sm font-semibold">Her schedule</h2>
          <p className={cn("text-xs", isLiquid ? "text-white/60" : "text-foreground/50")}>UTC+6</p>
        </div>
        <div className="my-auto py-4">
          <WorkdayDial
            timeZone={TIME_ZONE}
            start={WORKDAY.start}
            end={WORKDAY.end}
            place="Dhaka"
            name="Farah"
            note="Usually answers the same day"
          />
        </div>
        <p className={cn("text-center text-sm", isLiquid ? "text-white/70" : "text-foreground/60")}>
          Point at the ring to see her hours in your zone
        </p>
      </GlassPanel>

      {/* Stat discs */}
      <div className="grid grid-cols-3 gap-4 md:col-span-6 lg:col-span-4">
        {STATS.map((s) => (
          <GlassPanel key={s.label} shape="disc" className="grid place-items-center text-center">
            <div>
              <p className="text-2xl font-semibold tabular-nums tracking-tight sm:text-3xl">{s.value}</p>
              <p className={cn("mt-0.5 text-[11px] sm:text-xs", isLiquid ? "text-white/70" : "text-foreground/55")}>{s.label}</p>
            </div>
          </GlassPanel>
        ))}
      </div>

      {/* About */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-6 lg:col-span-8">
        <h2 className="text-sm font-semibold">About</h2>
        <p className={cn("max-w-prose text-[15px] leading-relaxed", isLiquid ? "text-white/80" : "text-foreground/70")}>
          Maintains the shared UI kit that three product squads build on. Right
          now reworking the animation toolkit so dialogs, sheets and toasts all
          move on one curve. Loves turning a design choice into a single token.
        </p>
        <ul className="flex flex-wrap gap-2">
          {SKILLS.map((skill) => (
            <li
              key={skill}
              className={cn(
                "rounded-full px-3 py-1 text-xs border",
                isLiquid
                  ? "border-white/25 bg-white/10 text-white"
                  : "border-foreground/10 bg-foreground/[0.04]",
              )}
            >
              {skill}
            </li>
          ))}
        </ul>
      </GlassPanel>

      {/* Highlights — three tiles, each its own panel */}
      {HIGHLIGHTS.map((item) => (
        <GlassPanel key={item.title} className="flex flex-col gap-3 p-5 md:col-span-2 lg:col-span-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold leading-snug">{item.title}</p>
            <p className={cn("text-xs leading-relaxed", isLiquid ? "text-white/70" : "text-foreground/60")}>{item.summary}</p>
          </div>
          <div className="mt-auto space-y-2">
            {item.progress !== undefined && (
              <div
                role="progressbar"
                aria-valuenow={item.progress}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={`${item.title} progress`}
                className={cn("h-1.5 overflow-hidden rounded-full", isLiquid ? "bg-white/20" : "bg-foreground/10")}
              >
                <div
                  className={cn("h-full rounded-full", isLiquid ? "bg-white" : "bg-primary")}
                  style={{ width: `${item.progress}%` }}
                />
              </div>
            )}
            <p
              className={cn(
                "text-xs font-medium",
                item.progress !== undefined
                  ? isLiquid
                    ? "text-white font-semibold"
                    : "text-primary"
                  : isLiquid
                    ? "text-white/60"
                    : "text-foreground/50",
              )}
            >
              {item.status}
            </p>
          </div>
        </GlassPanel>
      ))}

      {/* Team */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-3 lg:col-span-5">
        <h2 className="text-sm font-semibold">Frequent collaborators</h2>
        <ul className="flex flex-col gap-3">
          {TEAMMATES.map((m) => (
            <li key={m.name} className="flex items-center gap-3">
              <span className={cn("grid size-10 shrink-0 place-items-center rounded-[30%] text-xs font-semibold", m.tint)}>
                {m.initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{m.name}</p>
                <p className="truncate text-xs text-foreground/55">{m.role}</p>
              </div>
              <span className="shrink-0 text-xs text-foreground/50">{m.zone}</span>
            </li>
          ))}
        </ul>
      </GlassPanel>

      {/* Activity */}
      <GlassPanel className="flex flex-col gap-4 p-6 md:col-span-3 lg:col-span-7">
        <h2 className="text-sm font-semibold">Recent activity</h2>
        <ol className="flex flex-col divide-y divide-foreground/[0.07]">
          {ACTIVITY.map((a) => (
            <li key={a.text} className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0">
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground/[0.06] text-foreground/60">
                <a.icon className="size-3.5" />
              </span>
              <p className="min-w-0 flex-1 truncate text-sm">{a.text}</p>
              <span className="shrink-0 text-xs text-foreground/50">{a.when}</span>
            </li>
          ))}
        </ol>
      </GlassPanel>
    </ProfilePage>
  );
}

export default function ProfileExample() {
  return <Profile variant="liquid-glass" />;
}
```

## About Shadcn Profile Page

**What it is.** A profile page built from primitives: `ProfilePage` is the aurora backdrop and a 12-column grid, `GlassPanel` takes a `shape` (`slab`, `tile`, `disc` or `capsule`) that encodes hierarchy, and `WorkdayDial` is a 24-hour ring showing when the person is at work, live, in their own time zone. The surface comes in three styles: `glass`, `solid` and `liquid-glass`.

**How it is built.** Plain React and CSS with theme tokens, composed from [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel), [Verify Badge](https://avaraui.com/docs/nextjs/verify-badge) and [Social Links](https://avaraui.com/docs/nextjs/social-links), which install with it. The dial's time comes from `Intl.DateTimeFormat` through the `useLocalTime` hook, with no library. Arcs, buttons and bars use `primary` and `ring`, so a theme preset repaints the page. Nothing animates on load, and the dial marker holds still under `prefers-reduced-motion`.

**When to use it.** Use it for a team member, creator, freelancer or customer profile page. It is a composition rather than a component with forty props: start from three panels and add what your data has.

## For AI agents

**When to use**

- A public profile or team-member page with contact details, a bio and a live local time
- A bento-style personal page over an aurora backdrop

**When not to use**

- A small profile summary inside a list or menu: use [Profile Card](https://avaraui.com/docs/nextjs/profile-card)
- An account settings form: use [Form](https://avaraui.com/docs/nextjs/form)

**Agent notes**

- Import `{ ProfilePage, WorkdayDial }` from `@/components/custom/blocks/ProfilePageBlock` and `GlassPanel` from `@/components/custom/blocks/GlassPanelBlock`. Ask the user which surface (`glass`, `solid` or `liquid-glass`) they want first.
- `WorkdayDial` needs the person's `timeZone`. Pass `var(--primary)` into `aurora` so the backdrop follows your theme.
- Put children in a 12-column grid with ordinary Tailwind column classes.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/profile-page

**When to use it.** A person as a page: a bento of panels with a 24-hour dial showing when they work, live in their own time zone. Three treatments of the same page.

**Gotchas:**

- All three are looks of the one `profile-page` item: install it once and set `variant` from the index (the default glass look needs no `variant`).

### The 3 variants

1. **Glass profile page** (`glass`): An aurora backdrop with frosted panels in four shapes and a live 24-hour working-hours dial.
   - Live: https://avaraui.com/view/profile-page/glass
   - Best for: a team member or founder page that should feel soft and atmospheric
   - Avoid if: you want flat, ordinary cards with no blur
   - Traits: aurora backdrop, frosted panels, 24-hour dial, uses the `profile-page` item
   - Install: `npx shadcn@latest add @avara-ui/profile-page`
   - Docs: https://avaraui.com/docs/nextjs/profile-page#profile-page
2. **Solid profile page** (`solid`): The same page with no glass: white cards, an ordinary shadow and a flat ground.
   - Live: https://avaraui.com/view/profile-page/solid
   - Best for: a clean, conventional page where blur effects would be distracting
   - Avoid if: you want the aurora and glass atmosphere
   - Traits: no glass, ordinary shadow, no aurora, uses the `profile-page` item
   - Install: `npx shadcn@latest add @avara-ui/profile-page`
   - Set these props: `{"variant":"solid"}`
   - Docs: https://avaraui.com/docs/nextjs/profile-page#solid
3. **Liquid glass profile page** (`liquid-glass`): Fluid SVG displacement refraction, specular highlights and a deep backdrop blur behind the bento grid.
   - Live: https://avaraui.com/view/profile-page/liquid-glass
   - Best for: a showpiece profile where a rich glass effect is part of the brand
   - Avoid if: you want a quiet, conventional page
   - Traits: liquid glass, SVG displacement refraction, specular highlights, uses the `profile-page` item
   - Install: `npx shadcn@latest add @avara-ui/profile-page`
   - Set these props: `{"variant":"liquid-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/profile-page#liquid-glass

## Props Reference

### ProfilePage

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"glass" \| "solid"` | `"glass"` | Frosted panels over an aurora, or solid white cards with a shadow on a flat ground. Read by every `GlassPanel` inside. |
| `aurora` | `[string, string, string]` | violet, sky, peach | Colours of the three blobs behind the glass. Ignored by `solid`. |
| `className` | `string` | — | Add `rounded-[36px]` inside a container, `min-h-dvh` when it is the page. |

### GlassPanel

`GlassPanel` comes from [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel) (and so does `useSurface`, imported from `@/components/custom/blocks/glass-panel-context`); its `shape`, `variant` and `interactive` props are documented there. `ProfilePage` is that page's `GlassBackdrop` under the page's own name.

### WorkdayDial

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `timeZone` | `string` | — | IANA zone the person works in, e.g. `&quot;Asia/Dhaka&quot;`. |
| `start` | `number` | — | Hour the working window opens, 0–24, in that zone. |
| `end` | `number` | — | Hour the working window closes, 0–24, in that zone. |
| `place` | `string` | — | Short name shown under the clock. |
| `name` | `string` | — | Used in the accessible description and the tooltip. |
| `note` | `string` | — | One extra line at the bottom of the tooltip, e.g. `"Usually answers the same day"`. |
| `className` | `string` | — | Sizing; the dial fills its width up to `max-w-[220px]`. |

### useLocalTime

Installed alongside the page in `profile-page-hooks.ts`: `import { useLocalTime } from "@/components/custom/blocks/profile-page-hooks";`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `timeZone` | `string` | — | IANA zone to read the clock in. Returns `&#123; hour, label, offsetFromViewer &#125; \| null`: `hour` is fractional (14.5 for 14:30), `label` the readable clock, `offsetFromViewer` how many hours that zone runs ahead of the viewer's own. It is `null` until the first client read, so server and client render the same markup. |

## Works with other components

- The panels are [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel); use it directly for glass surfaces elsewhere.
- Add a [Verify Badge](https://avaraui.com/docs/nextjs/verify-badge) beside the name and [Social Links](https://avaraui.com/docs/nextjs/social-links) under the contact details.
- Use [Profile Card](https://avaraui.com/docs/nextjs/profile-card) for a compact version of the same person.

## Building your own

The page above is a composition, not a component with forty props. Start from three panels and add what your data has.

```tsx
import { GlassPanel } from "@/components/custom/blocks/GlassPanelBlock";
import { ProfilePage, WorkdayDial } from "@/components/custom/blocks/ProfilePageBlock";

export default function Minimal() {
  return (
    <ProfilePage className="rounded-[36px]" aurora={["#f9a8d4", "#a5b4fc", "#fde68a"]}>
      <GlassPanel shape="slab" className="p-8 lg:col-span-8">
        <h1 className="text-3xl font-semibold tracking-tight">Farah Haque</h1>
        <p className="mt-2 text-foreground/60">UI engineer at Brightmoor</p>
      </GlassPanel>

      <GlassPanel shape="slab" className="p-6 lg:col-span-4">
        <WorkdayDial timeZone="Asia/Dhaka" start={10} end={18} place="Dhaka" name="Farah" />
      </GlassPanel>

      <GlassPanel shape="disc" className="grid place-items-center lg:col-span-2">
        <p className="text-3xl font-semibold tabular-nums">116</p>
      </GlassPanel>
    </ProfilePage>
  );
}
```

Grid spans are plain Tailwind: the grid is `grid-cols-1 md:grid-cols-6 lg:grid-cols-12`, so `lg:col-span-8` is two thirds of the page on desktop and full width on a phone. The three-disc row in the example is a nested `grid grid-cols-3` inside one cell, which keeps the discs square at every width.

## How does the working-hours dial know the time?

`WorkdayDial` takes the person's `timeZone` and computes the local time with `Intl.DateTimeFormat` through the `useLocalTime` hook. There is no date library.

## What do the panel shapes mean?

`slab`, `tile`, `disc` and `capsule` differ only in their corners, so the page reads as one material. Use them to rank content by importance.

## How do I change the backdrop colours?

Pass `aurora` to `ProfilePage`, three colours. Pass `var(--primary)` to make the backdrop follow your theme preset.

## Does it work in dark mode?

Yes. Panels are translucent white over the aurora in light mode and over near-black in dark mode, with no extra prop.

---

Live previews and every example: https://avaraui.com/docs/nextjs/profile-page
