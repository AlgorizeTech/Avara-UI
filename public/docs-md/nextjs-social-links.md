---
title: "Shadcn Social Links"
description: "Shadcn Social Links. Social media icon links for X, GitHub, LinkedIn, YouTube, Instagram, Facebook, Discord, Dribbble and email, each named for screen readers."
url: https://avaraui.com/docs/nextjs/social-links
---

# Shadcn Social Links

Brand-colour icon rows, a connect card and share buttons that open as a menu, a bubble, a fan or a dialog.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/social-links.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/social-links
```

## Share menu

A share button in a document toolbar. The bubble opens by itself as the page loads, with one row per app, a copy button and an arrow on each, and a copy-link chip at the foot.

- `defaultOpen` opens the bubble a moment after it mounts, so visitors see the opening animation. It still closes on Escape, an outside press or the button.
- `children` is your own trigger, a function that gets `open` and `triggerProps` to spread on its button. Leave it out for the built-in round button.
- `note` is the quiet line at the foot of the list, next to the copy-link chip.

```tsx
import { SocialSharePopover, type SocialLink } from "@/components/custom/blocks/SocialLinksBlock";
import { BookmarkIcon, SendIcon, Share2Icon, Trash2Icon, UsersIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

const url = "https://avara.design/reports/q4-planning";
const q = encodeURIComponent(url);

const links: SocialLink[] = [
  { network: "linkedin", href: "https://www.linkedin.com/sharing/share-offsite/?url=" + q },
  { network: "gmail", href: "mailto:?subject=Q4%20planning&body=" + q },
  { network: "whatsapp", href: "https://wa.me/?text=" + q },
  { network: "facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + q },
  { network: "telegram", href: "https://t.me/share/url?url=" + q },
];

const tool =
  "inline-flex size-10 items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#F7F7F6] hover:text-foreground dark:hover:bg-background/50 active:scale-[0.98]";

export default function DocumentToolbar() {
  return (
    <div className="mx-auto flex w-full max-w-md justify-center p-4 sm:p-6 md:p-8">
      <div className="pt-72">
        <div className="flex items-center gap-1 rounded-full bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <button type="button" aria-label="Send" className={tool}>
            <SendIcon className="size-4" />
          </button>
          <button type="button" aria-label="Delete" className={tool}>
            <Trash2Icon className="size-4" />
          </button>
          <SocialSharePopover defaultOpen links={links} url={url} note="Anyone with this link">
            {({ open, triggerProps }) => (
              <button
                type="button"
                {...triggerProps}
                className={cn(
                  "inline-flex h-10 items-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-sm font-medium text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 active:scale-[0.98]",
                  open && "bg-[#EFEFED] dark:bg-background/70",
                )}
              >
                Share
                <Share2Icon className="size-4" />
              </button>
            )}
          </SocialSharePopover>
          <button type="button" aria-label="People" className={tool}>
            <UsersIcon className="size-4" />
          </button>
          <button type="button" aria-label="Save" className={tool}>
            <BookmarkIcon className="size-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
```

## Brand colours

Every network in its own brand colour on one soft track. This is the default look, and a pill slides to whichever icon you hover.

- `links` is the only required prop: `{ network, href, label? }[]`, drawn in the order given.

```tsx
import { SocialLinks } from "@/components/custom/blocks/SocialLinksBlock";

export default function BrandColours() {
  return (
    <div className="mx-auto flex w-full max-w-xl justify-center p-4 sm:p-6 md:p-8">
      <SocialLinks
        className="justify-center"
        links={[
          { network: "x", href: "#" },
          { network: "github", href: "#" },
          { network: "linkedin", href: "#" },
          { network: "youtube", href: "#" },
          { network: "instagram", href: "#" },
          { network: "facebook", href: "#" },
          { network: "discord", href: "#" },
          { network: "dribbble", href: "#" },
          { network: "whatsapp", href: "#" },
          { network: "telegram", href: "#" },
          { network: "email", href: "#" },
        ]}
      />
    </div>
  );
}
```

## Icons

The same row with every mark in the text colour, for a footer or header that should stay quiet.

- `tone="mono"` draws every mark in the text colour. The default, `"brand"`, paints each in its own colour.

```tsx
import { SocialLinks } from "@/components/custom/blocks/SocialLinksBlock";

export default function MonoIcons() {
  return (
    <div className="mx-auto flex w-full max-w-xl justify-center p-4 sm:p-6 md:p-8">
      <SocialLinks
        tone="mono"
        className="justify-center"
        links={[
          { network: "x", href: "#" },
          { network: "github", href: "#" },
          { network: "linkedin", href: "#" },
          { network: "youtube", href: "#" },
          { network: "instagram", href: "#" },
          { network: "facebook", href: "#" },
          { network: "discord", href: "#" },
          { network: "dribbble", href: "#" },
          { network: "whatsapp", href: "#" },
          { network: "telegram", href: "#" },
          { network: "email", href: "#" },
        ]}
      />
    </div>
  );
}
```

## Share bubble

The built-in round button on an article opens a capsule of icons above it, with a tail pointing back at the button.

- `layout="row"` draws the bubble as a capsule of icons instead of a list of rows.
- `align="end"` lines the bubble up with the button's right edge, so a button at a card's right side stays on it.

```tsx
import { SocialSharePopover } from "@/components/custom/blocks/SocialLinksBlock";

export default function PostCard() {
  return (
    <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
      <article className="rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-5 sm:p-6">
        <p className="text-xs text-muted-foreground">Engineering · 6 min read</p>
        <h3 className="mt-2 text-base font-semibold leading-snug sm:text-lg">
          How we made every hover feel soft
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Slow starts, long settles and a little blur: the motion rules behind our components.
        </p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg"
              alt="Ayesha Karim"
              className="size-8 shrink-0 rounded-full object-cover"
            />
            <div className="min-w-0 leading-tight">
              <p className="truncate text-xs font-medium">Ayesha Karim</p>
              <p className="truncate text-xs text-muted-foreground">Dec 10, 2026</p>
            </div>
          </div>
          <SocialSharePopover
            layout="row"
            align="end"
            url="https://avara.design/blog/soft-hover"
            links={[
              { network: "x", href: "#" },
              { network: "linkedin", href: "#" },
              { network: "facebook", href: "#" },
              { network: "whatsapp", href: "#" },
            ]}
          />
        </div>
      </article>
    </div>
  );
}
```

## Share fan

A floating button on a trail photo fans its links out along an arc. Tap the button again to fold them back.

- `fanDirection="up-left"` picks the corner the arc opens towards. Leave room on that side.
- `radius` is the distance in px from the button's centre to each link's centre. The default is 92; a short card uses less.

```tsx
import { SocialShareFan } from "@/components/custom/blocks/SocialLinksBlock";

export default function TrailCard() {
  return (
    <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
      <article className="rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-2">
        <figure className="relative aspect-[5/4] overflow-hidden rounded-[1.25rem]">
          <img
            src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1000,c_limit/v1790146211/photo-1441974231531-c6227db76b6e-1790146212212.jpg"
            alt="A dirt trail winding through tall pine trees in warm light"
            className="size-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/0 to-black/10" />
          <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-neutral-900 backdrop-blur-sm">
            Featured trail
          </span>
          <figcaption className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
            <div className="min-w-0">
              <p className="truncate text-lg font-semibold leading-tight">Whispering Pines Loop</p>
              <p className="mt-1 truncate text-xs text-white/80">12 km · 3 h 20 min · Easy</p>
            </div>
            <SocialShareFan
              radius={84}
              fanDirection="up-left"
              links={[
                { network: "x", href: "#" },
                { network: "facebook", href: "#" },
                { network: "instagram", href: "#" },
              ]}
            />
          </figcaption>
        </figure>
        <div className="flex items-center gap-2.5 px-3 pb-2 pt-3">
          <img
            src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg"
            alt="Ayesha Karim"
            className="size-7 shrink-0 rounded-full object-cover"
          />
          <p className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Ayesha Karim</span> · 2.4k saves
          </p>
        </div>
      </article>
    </div>
  );
}
```

## Share dialog

A video with a poster image opens a share dialog: round brand buttons with names, the link with a copy button, and a checkbox that adds the start time to the link.

- `variant="solid"` fills each icon's circle with its brand colour and draws the mark in white.
- `labels` writes each network's name under its icon.

```tsx
"use client";

import { useState } from "react";
import { Dialog, DialogBody, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/custom/blocks/DialogBlock";
import { SocialCopyField, SocialLinks } from "@/components/custom/blocks/SocialLinksBlock";
import { PlayIcon, Share2Icon } from "@/components/custom/ui/animated-icons";

export default function ShareVideo() {
  const [startAt, setStartAt] = useState(false);
  const url = "https://avara.video/watch/xaZ8m5zSYRg" + (startAt ? "?t=66" : "");
  const q = encodeURIComponent(url);

  return (
    <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
      <Dialog>
        <article className="rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-3">
          <div className="relative grid aspect-video place-items-center overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-stone-800 via-stone-600 to-stone-400">
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1000,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg"
              alt="Sunlight breaking over green hills and a winding road"
              className="absolute inset-0 size-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/0 to-black/0" />
            <span className="relative grid size-14 place-items-center rounded-full bg-white/25 text-white ring-1 ring-white/30 backdrop-blur-md">
              <PlayIcon className="size-6" />
            </span>
            <span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-2 py-0.5 text-xs font-medium text-white">12:04</span>
          </div>
          <div className="flex items-center justify-between gap-3 px-2 pb-1 pt-4">
            <div className="min-w-0">
              <h3 className="truncate text-sm font-semibold">Designing calm interfaces</h3>
              <p className="mt-0.5 truncate text-xs text-muted-foreground">Avara · 12 min</p>
            </div>
            <DialogTrigger
              variant="plain"
              className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-[#F7F7F6] px-4 text-sm font-medium text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 active:scale-[0.98]"
            >
              <Share2Icon className="size-4" />
              Share
            </DialogTrigger>
          </div>
        </article>
        <DialogContent size="md">
          <DialogHeader>
            <DialogTitle>Share</DialogTitle>
          </DialogHeader>
          <DialogBody className="pb-6">
            <SocialLinks
              variant="solid"
              size="lg"
              labels
              className="justify-between"
              links={[
                { network: "facebook", href: "https://www.facebook.com/sharer/sharer.php?u=" + q },
                { network: "x", href: "https://x.com/intent/post?url=" + q },
                { network: "linkedin", href: "https://www.linkedin.com/sharing/share-offsite/?url=" + q },
                { network: "whatsapp", href: "https://wa.me/?text=" + q },
                { network: "telegram", href: "https://t.me/share/url?url=" + q },
                { network: "email", href: "mailto:?subject=Designing%20calm%20interfaces&body=" + q },
              ]}
            />
            <SocialCopyField className="mt-6" url={url} />
            <label className="mt-5 flex cursor-pointer items-center gap-3 text-sm">
              <input
                type="checkbox"
                checked={startAt}
                onChange={(e) => setStartAt(e.target.checked)}
                className="size-4 accent-primary"
              />
              Start at <span className="text-muted-foreground">1:06</span>
            </label>
          </DialogBody>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

## Link-in-bio profile

A designer's profile page: cover, avatar, role, bio, skills, stats and a booking button on one card, with every account as a row with its handle beside it. It stacks on phones.

- `handle` on a link is the second line of its row, such as `@ayesha`.
- `label` on a link replaces the row's name, as in `Email me`.
- `title` is the small group label above the rows, such as `Find me online`.

```tsx
import { SocialLinkList } from "@/components/custom/blocks/SocialLinksBlock";
import { CheckIcon, MapPinIcon } from "@/components/custom/ui/animated-icons";

export default function DesignerProfile() {
  return (
    <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
      <div className="grid items-start gap-5 sm:grid-cols-[1fr_17rem]">
        <article className="rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-2">
          <div className="relative h-28 overflow-hidden rounded-[1.25rem]">
            <img src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1000,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg" alt="" className="size-full object-cover" />
            <span className="absolute right-3 top-3 inline-flex items-center gap-2 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-neutral-900 backdrop-blur-sm">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Booking Jan 2027
            </span>
          </div>
          <div className="px-4 pb-4">
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_200,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg"
              alt="Ayesha Karim"
              className="relative -mt-9 size-[4.5rem] rounded-full object-cover ring-4 ring-card"
            />
            <div className="mt-3 flex items-center gap-2">
              <h3 className="text-lg font-semibold tracking-tight">Ayesha Karim</h3>
              <span className="grid size-4 place-items-center rounded-full bg-primary text-primary-foreground" title="Verified">
                <CheckIcon className="size-2.5" />
              </span>
            </div>
            <p className="mt-0.5 flex items-center gap-1.5 text-sm text-muted-foreground">
              Product designer
              <span aria-hidden>·</span>
              <MapPinIcon className="size-3.5" />
              Dhaka
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              I design and ship interfaces for fintech and health teams. Previously at Bkash and Pathao.
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {["Design systems", "Prototyping", "Next.js"].map((skill) => (
                <span key={skill} className="rounded-full bg-[#F7F7F6] px-3 py-1 text-xs text-foreground dark:bg-background/50">
                  {skill}
                </span>
              ))}
            </div>
            <dl className="mt-5 grid grid-cols-3 gap-2 rounded-[1.25rem] bg-[#F7F7F6] p-3 text-center dark:bg-background/50">
              {[
                ["8 yrs", "Experience"],
                ["64", "Projects"],
                ["4.9", "Client rating"],
              ].map(([value, label]) => (
                <div key={label}>
                  <dt className="text-base font-semibold leading-none">{value}</dt>
                  <dd className="mt-1.5 text-xs text-muted-foreground">{label}</dd>
                </div>
              ))}
            </dl>
            <a
              href="#"
              className="mt-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-opacity duration-500 hover:opacity-90 active:scale-[0.98]"
            >
              Book a call
            </a>
          </div>
        </article>
        <SocialLinkList
          title="Find me online"
          links={[
            { network: "dribbble", href: "#", handle: "dribbble.com/ayesha" },
            { network: "linkedin", href: "#", handle: "in/ayeshakarim" },
            { network: "github", href: "#", handle: "@ayesha" },
            { network: "x", href: "#", handle: "@ayesha_design" },
            { network: "instagram", href: "#", handle: "@ayesha.designs" },
            { network: "email", href: "#", label: "Email me", handle: "hello@ayesha.design" },
          ]}
        />
      </div>
    </div>
  );
}
```

## About Shadcn Social Links

**What it is.** Five parts for one job. `SocialLinks` is a row of icons, `SocialLinkList` is a card of rows with handles, `SocialSharePopover` opens a bubble with a tail (a list of apps or a row of icons), `SocialShareFan` fans its links along an arc, and `SocialCopyField` is the link field with a copy button for a share dialog. They cover X, GitHub, LinkedIn, YouTube, Instagram, Facebook, Discord, Dribbble, WhatsApp, Telegram, Gmail and email, each in its brand colour by default.

**How it is built.** The brand marks are inline SVG, so no icon package is needed, and the email, share, close and arrow icons are the animated Lucide set that ships with it. Hover uses one pill that slides between icons (`useHoverPill`), the first load blurs the icons in one by one, share bubbles blur in as one piece so their shadow never pops, and `prefers-reduced-motion` shows the end state. Colours come from theme tokens, with one soft grey for the track.

**When to use it.** Footers, contact pages and share actions on articles, photos, documents and videos. Pick `SocialLinks` for a few icons, `SocialLinkList` when each account needs a name and handle, `SocialSharePopover` for a share button in a toolbar or card, `SocialShareFan` for a floating button on media, and a dialog with `variant="solid"` when sharing is the main task.

## For AI agents

**When to use**

- A row of follow icons in a footer, header or byline (`SocialLinks`), a contact card with handles (`SocialLinkList`), or a share button (`SocialSharePopover`, `SocialShareFan`, or a dialog with `SocialLinks variant="solid"` and `SocialCopyField`)

**When not to**

- OAuth sign-in buttons with text labels: use [Button](https://avaraui.com/docs/nextjs/button) (`variant="auth-social"`)

**Agent notes**

- Named exports from `@/components/custom/blocks/SocialLinksBlock`: `SocialLinks`, `SocialLinkList`, `SocialSharePopover`, `SocialShareFan`, `SocialCopyField` and the `SocialLink` type
- `links` is `{ network, href, label?, handle? }[]`. For sharing, put the share-intent URL in `href`
- `tone` defaults to `"brand"` (each mark in its colour); pass `tone="mono"` for one quiet colour
- `SocialLinks` has four looks (`pill`, `tile`, `ghost`, `solid`) and the share buttons open as a menu, a bubble, a fan or a dialog: ask the user which one they want

**Ask before you pick.** This page has 7 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 7 options as live previews: https://avaraui.com/view/social-links

**When to use it.** Brand-colour social links: an icon row, a connect card with handles, and share buttons that open as a menu, a bubble, a fan or a dialog.

**Gotchas:**

- All looks are one `social-links` item: install it once and import `SocialLinks`, `SocialLinkList`, `SocialSharePopover`, `SocialShareFan` or `SocialCopyField`.
- `links` is `{ network, href, label?, handle? }[]`, drawn in the order given; external links open in a new tab with `rel="noopener noreferrer"` unless `external={false}`. For sharing, put the share-intent URL in `href`.
- `tone` defaults to `"brand"` (each mark in its colour); `tone="mono"` draws them in the text colour. `SocialLinks` takes `variant` (`pill`, `tile`, `ghost`, `solid`) and `size`.

### The 7 variants

1. **Share menu** (`menu`): A toolbar share button whose bubble opens on load: a row per app, copy and open buttons, and a copy-link chip.
   - Live: https://avaraui.com/view/social-links/menu
   - Best for: a document, file or dashboard toolbar
   - Avoid if: there is no room above the button
   - Traits: bubble with tail, list of apps, own trigger
   - Install: `npx shadcn@latest add @avara-ui/social-links`
   - Docs: https://avaraui.com/docs/nextjs/social-links#share-menu
2. **Brand colours** (`brand`): Every network in its own brand colour on one soft track, with a pill that slides to the hovered icon: the default.
   - Live: https://avaraui.com/view/social-links/brand
   - Best for: a contact section or footer that lists your accounts
   - Avoid if: the page should stay one colour
   - Traits: brand colours, sliding hover pill, default look
   - Install: `npx shadcn@latest add @avara-ui/social-links`
   - Docs: https://avaraui.com/docs/nextjs/social-links#brand-colours
3. **Icons** (`icons`): The same row with every mark in the text colour.
   - Live: https://avaraui.com/view/social-links/icons
   - Best for: a quiet header or footer
   - Avoid if: people need to recognise networks at a glance
   - Traits: one colour, tone=mono
   - Install: `npx shadcn@latest add @avara-ui/social-links`
   - Docs: https://avaraui.com/docs/nextjs/social-links#icons
4. **Link-in-bio profile** (`list`): A compact profile: who you are and a call to action on the left, every account as a row with its handle on the right.
   - Live: https://avaraui.com/view/social-links/list
   - Best for: a contact or about page that shows handles
   - Avoid if: space is tight and icons alone are enough
   - Traits: handles, sliding hover pill, own component
   - Install: `npx shadcn@latest add @avara-ui/social-links`
   - Docs: https://avaraui.com/docs/nextjs/social-links#link-in-bio-profile
5. **Share bubble** (`bubble`): A round button opens a capsule of icons above it, with a tail pointing back at the button.
   - Live: https://avaraui.com/view/social-links/bubble
   - Best for: an article or post footer
   - Avoid if: there are more than five or six networks
   - Traits: bubble with tail, icon row, built-in button
   - Install: `npx shadcn@latest add @avara-ui/social-links`
   - Docs: https://avaraui.com/docs/nextjs/social-links#share-bubble
6. **Share fan** (`fan`): A floating button on a trail photo fans its links out along an arc.
   - Live: https://avaraui.com/view/social-links/fan
   - Best for: a photo, video or product image
   - Avoid if: the button sits mid-page with no room on the arc's side
   - Traits: arc of round buttons, floating button
   - Install: `npx shadcn@latest add @avara-ui/social-links`
   - Docs: https://avaraui.com/docs/nextjs/social-links#share-fan
7. **Share dialog** (`dialog`): A dialog with round brand buttons, the link with a copy button, and an option that changes the link.
   - Live: https://avaraui.com/view/social-links/dialog
   - Best for: video, document or invite pages where sharing is the main task
   - Avoid if: a small inline button is enough
   - Traits: built on Dialog, solid brand circles, copy field
   - Install: `npx shadcn@latest add @avara-ui/social-links`
   - Docs: https://avaraui.com/docs/nextjs/social-links#share-dialog

## Props Reference

### SocialLinks

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `links` | `SocialLink[]` | — | The row, in order. |
| `variant` | `&quot;pill&quot; \| &quot;tile&quot; \| &quot;ghost&quot; \| &quot;solid&quot;` | `&quot;pill&quot;` | One soft track with a sliding pill, separate cards, no fill until hover, or a round brand-colour fill with a white mark. |
| `labels` | `boolean` | `false` | Write each network's name under its icon. Meant for `solid`. |
| `size` | `&quot;sm&quot; \| &quot;md&quot; \| &quot;lg&quot;` | `&quot;md&quot;` | Icon and target size. `md` and `lg` are one step smaller on phones. |
| `tone` | `&quot;brand&quot; \| &quot;mono&quot;` | `&quot;brand&quot;` | Each mark in its brand colour, or all in the text colour. |
| `external` | `boolean` | `true` | Open absolute `http(s)` links in a new tab with `rel=&quot;noopener noreferrer&quot;`. `mailto:`, `#` and relative hrefs are exempt. |
| `linkComponent` | `React.ElementType` | `&quot;a&quot;` | The element used for each link. Pass `next/link` for internal hrefs. |
| `className` | `string` | — | Applied to the row; other props are spread there too. |

### SocialLinkList

Takes `links`, `tone`, `external`, `linkComponent` and `className` as above, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | A small group label above the rows. |

### SocialSharePopover

Takes `links`, `tone`, `external`, `linkComponent` and `className` as above, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `&quot;list&quot; \| &quot;row&quot;` | `&quot;list&quot;` | A card of rows with copy and open buttons, or a capsule of icons. |
| `align` | `&quot;start&quot; \| &quot;center&quot; \| &quot;end&quot;` | `&quot;center&quot;` | Where the bubble sits over the trigger. `start` and `end` point the tail at a 40 px button. |
| `copyLink` | `boolean` | `true` | Copy buttons: one per row in `list`, one at the end in `row`. |
| `url` | `string` | current page | What the copy buttons copy. |
| `note` | `string` | — | A quiet line at the foot of the `list`. |
| `label` | `string` | `&quot;Share&quot;` | Accessible name of the built-in button. |
| `defaultOpen` | `boolean` | `false` | Open a moment after mounting, so the opening animation plays on arrival. |
| `children` | `(state) => ReactNode` | built-in button | Your own trigger. Receives `open` and `triggerProps` to spread on your button. |

### SocialShareFan

Takes `links`, `tone`, `external`, `linkComponent` and `className` as above, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `fanDirection` | `&quot;up-left&quot; \| &quot;up-right&quot; \| &quot;down-left&quot; \| &quot;down-right&quot;` | `&quot;up-left&quot;` | The corner the arc opens towards. |
| `radius` | `number` | `92` | Distance in px from the button's centre to each link's centre. |
| `label` | `string` | `&quot;Share&quot;` | Accessible name of the button. |

### SocialCopyField

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `url` | `string` | — | The link to show and copy. |
| `label` | `string` | `&quot;Link&quot;` | Accessible name of the field. |

### SocialLink

| Field | Type | Description |
| --- | --- | --- |
| `network` | `&quot;x&quot; \| &quot;github&quot; \| &quot;linkedin&quot; \| &quot;youtube&quot; \| &quot;instagram&quot; \| &quot;facebook&quot; \| &quot;discord&quot; \| &quot;dribbble&quot; \| &quot;whatsapp&quot; \| &quot;telegram&quot; \| &quot;gmail&quot; \| &quot;email&quot;` | Which mark to draw. |
| `href` | `string` | Where it goes. |
| `label` | `string` | Accessible name. Defaults to the network's name. |
| `handle` | `string` | Second line in `SocialLinkList`. |

## Works with other components

- Used inside [Footer](https://avaraui.com/docs/nextjs/footer) and [Profile Card](https://avaraui.com/docs/nextjs/profile-card) layouts.
- Pair with [Tooltip](https://avaraui.com/docs/nextjs/tooltip) to show the network name on hover, or [Copy Button](https://avaraui.com/docs/nextjs/copy-button) next to a share link.

## How do I add social media icons to a React site?

Pass a `links` array to `SocialLinks`, one entry per network, in the order you want them shown. The marks are inline SVG, so no icon font or package is loaded, and each is painted in its brand colour. Add `tone="mono"` to draw them all in the text colour.

## How do I build a share button for a blog post?

Use `SocialSharePopover` and put each network's share-intent URL in `href`, for example `https://x.com/intent/post?url=...` (the examples use `#`). The bubble and the fan open on tap or click, Escape or a press outside closes them, and the copy buttons write `url` (or the page address) to the clipboard.

## How do I build a share dialog?

Put `SocialLinks variant="solid" labels` and `SocialCopyField` inside a [Dialog](https://avaraui.com/docs/nextjs/dialog), as the "Share dialog" example does. Build each `href` from `encodeURIComponent(url)` and the same `url` feeds the copy field.

## How do I use Next.js Link for internal social routes?

Pass `linkComponent={Link}` from `next/link` and set `external={false}`. The default element is a plain `a`, which keeps the component free of any `next/*` import so it also works in Vite.

## Do social links open in a new tab safely?

Yes. `external` defaults to `true`, which opens absolute `http(s)` links in a new tab with `rel="noopener noreferrer"`. `mailto:`, `#` and relative links are exempt. Set `external={false}` for same-tab navigation to pages on your own site.

---

Live previews and every example: https://avaraui.com/docs/nextjs/social-links
