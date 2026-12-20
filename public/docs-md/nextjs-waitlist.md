---
title: "Shadcn Waitlist"
description: "Shadcn Waitlist. Five waitlists for a pre-launch page: a full-bleed coming-soon scene, a referral pass with a reward ladder, a countdown panel."
url: https://avaraui.com/docs/nextjs/waitlist
---

# Shadcn Waitlist

Five waitlists for a pre-launch page: a full-bleed coming-soon scene, a referral pass with a reward ladder, a countdown panel, a compact card and a spots-claimed queue. The pass and the scene are their own installs.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/waitlist.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/waitlist
```

### Card

A compact card with the field over the button — for a sidebar, a footer or a modal. Submit an empty field to see the input report it.

- Use `variant="card"` for the card: the heading and intro size down and the button goes full width.

```tsx
"use client";

import { Waitlist } from "@/components/custom/blocks/WaitlistBlock";

// Faces from Pexels, free to use.
const FACES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2379004-1790158812208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158810/pexels-photo-220453-1790158812206.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2381069-1790158812209.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-1130626-1790158812207.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-3785079-1790158812209.jpg",
];

// Resolve with a number and it becomes the reader's place in line.
async function join(email: string): Promise<number> {
  const res = await fetch("/api/waitlist", { method: "POST", body: JSON.stringify({ email }) });
  if (!res.ok) throw new Error("We couldn't add that address. Please retry.");
  const { position } = await res.json();
  return position; // shown as "#2,341 in line"
}

export default function JoinCard() {
  return (
    <div className="flex w-full items-center justify-center px-4 py-12">
      <Waitlist variant="card" reveal="immediate" className="w-full">
        <Waitlist.Heading>Reserve your spot</Waitlist.Heading>
        <Waitlist.Intro>Hear the moment we launch. A single email, nothing more.</Waitlist.Intro>
        <Waitlist.Form
          action="Save my spot"
          onJoin={join}
          note="Signing up means we may email you about the launch."
        />
        <Waitlist.Proof avatars={FACES}>2,300 people already queued</Waitlist.Proof>
      </Waitlist>
    </div>
  );
}
```

### Queue

The form as a pill on a soft ground, the faces already in line under it, and a bar of early spots claimed.

- Set `variant="queue"` for the pill and the soft ground. Both light and dark mode are covered.
- `Spots` takes `claimed` and `total`, counts the figure up and fills a `Progress` bar to match.

```tsx
"use client";

import { Waitlist } from "@/components/custom/blocks/WaitlistBlock";

// Faces from Pexels, free to use.
const FACES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2379004-1790158812208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158810/pexels-photo-220453-1790158812206.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2381069-1790158812209.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-1130626-1790158812207.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-3785079-1790158812209.jpg",
];

// Resolve with a number and it becomes the reader's place in line.
async function join(email: string): Promise<number> {
  const res = await fetch("/api/waitlist", { method: "POST", body: JSON.stringify({ email }) });
  if (!res.ok) throw new Error("We couldn't add that address. Please retry.");
  const { position } = await res.json();
  return position; // shown as "#2,341 in line"
}

export default function GetInLine() {
  return (
    <Waitlist variant="queue" reveal="immediate" className="mx-auto max-w-5xl rounded-[28px]">
      <Waitlist.Heading>Great products open to a few first. Be one of them.</Waitlist.Heading>
      <Waitlist.Intro>
        Tidewell lets people in a batch at a time, so everyone gets a real onboarding. Sign up today and your place is reserved.
      </Waitlist.Intro>
      <Waitlist.Form action="Notify me" onJoin={join} shareUrl="https://tidewell.app/?ref=k7x2q" />
      <Waitlist.Proof avatars={FACES}>10,000+ people waiting</Waitlist.Proof>
      <Waitlist.Spots claimed={1240} total={2000} />
    </Waitlist>
  );
}
```

## About Shadcn Waitlist

**What it is.** Three items. `waitlist-eclipse` is a full-bleed coming-soon scene with a glass sign-up panel and social links. `waitlist-pass` is a referral waitlist in one card: the pitch and field beside a ladder of rewards, then the reader's place in line, invite link and share buttons once they join. `waitlist` is a pre-launch sign-up with three layouts chosen by `variant`. `card` is a compact card, `launch` adds your mark and a live countdown to the opening `date`, and `queue` shows the faces of who is in and a bar of early spots claimed. When `onJoin` resolves with a number, the form becomes the reader's place in line, with an invite link to copy.

**How it is built.** It is composed from [Countdown](https://avaraui.com/docs/nextjs/counter), [Input](https://avaraui.com/docs/nextjs/input), [Button](https://avaraui.com/docs/nextjs/button), [Avatar Stack](https://avaraui.com/docs/nextjs/avatar-stack), [Progress](https://avaraui.com/docs/nextjs/progress) and [Copy Button](https://avaraui.com/docs/nextjs/copy-button), which install with it. Motion is CSS only with theme tokens, and `prefers-reduced-motion` renders the finished state.

**When to use it.** Pick the pass when each friend invited should move people up, and `waitlist` when you only need emails. Use either on a coming-soon or early-access page where you want emails before launch. Every piece of copy is a named part (`Mark`, `Countdown`, `Heading`, `Intro`, `Form`, `Proof`, `Spots`).

## For AI agents

**When to use**

- A coming-soon or early-access page that collects emails
- A launch page with a countdown to a date
- A referral waitlist where invites unlock rewards

**When not to use**

- An ongoing newsletter sign-up: use [Newsletter](https://avaraui.com/docs/nextjs/newsletter)
- A full login or registration flow: use [Auth Forms](https://avaraui.com/docs/nextjs/auth-forms)

**Agent notes**

- Three registry items; ask the user which one, then install only that. `waitlist-eclipse` imports `{ WaitlistEclipse }` from `@/components/custom/blocks/WaitlistEclipseBlock` (always dark, takes `onJoin`, `socials`). `waitlist-pass` imports `{ WaitlistPass }` from `@/components/custom/blocks/WaitlistPassBlock` and needs `tiers` and an `onJoin` that resolves `{ position, referrals, shareUrl }`. `waitlist` imports `{ Waitlist }` from `@/components/custom/blocks/WaitlistBlock`; pick its layout with `variant`.
- `onJoin(email)` may return a promise of a number; that number becomes the place in line. A thrown error shows its message under the field.
- `launch` needs a `date`; `queue` uses `avatars` and a spots bar; `shareUrl` enables the invite link.
- No animation library is needed.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/waitlist

**When to use it.** A pre-launch sign-up section: a countdown panel, a compact card, a pill with early spots claimed, a referral ladder or a full-bleed coming-soon scene.

**When to use something else:**

- [Newsletter](https://avaraui.com/docs/nextjs/newsletter): for an ongoing subscription rather than a place in line before launch.

**Gotchas:**

- Launch, Card and Queue are layouts of the one `waitlist` item: install it once and set `variant` from the index. Referral pass and Eclipse are their own items.

### The 5 variants

1. **Launch** (`launch`): Your mark, a live countdown to the opening date, and the form beside its button on a wide panel.
   - Live: https://avaraui.com/view/waitlist/launch
   - Best for: a product with a fixed launch date
   - Avoid if: you have no launch date to count down to
   - Traits: countdown to a date, place in line after joining, invite-link copy button, wide panel
   - Install: `npx shadcn@latest add @avara-ui/waitlist`
   - Set these props: `{"variant":"launch"}`
   - Docs: https://avaraui.com/docs/nextjs/waitlist#launch
2. **Card** (`card`): A compact card with the field over the button, for a sidebar, a footer or a modal.
   - Live: https://avaraui.com/view/waitlist/card
   - Best for: small spaces: a sidebar, a footer or a modal
   - Avoid if: you want the sign-up to be a full section on the page
   - Traits: compact, full-width button, validates an empty field
   - Install: `npx shadcn@latest add @avara-ui/waitlist`
   - Set these props: `{"variant":"card"}`
   - Docs: https://avaraui.com/docs/nextjs/waitlist#card
3. **Queue** (`queue`): A pill form on a soft ground, faces already in line under it, and a bar of early spots claimed that fills in.
   - Live: https://avaraui.com/view/waitlist/queue
   - Best for: limited early access, where scarcity and a visible crowd help
   - Avoid if: there is no limit on spots
   - Traits: spots claimed bar, faces in line, light and dark mode
   - Install: `npx shadcn@latest add @avara-ui/waitlist`
   - Set these props: `{"variant":"queue"}`
   - Docs: https://avaraui.com/docs/nextjs/waitlist#queue
4. **Referral pass** (`referral-pass`): Join for your place in line and an invite link, with a referral ladder that unlocks rewards as friends join.
   - Live: https://avaraui.com/view/waitlist/referral-pass
   - Best for: a launch that grows by referral and rewards invites
   - Avoid if: you have no rewards to offer for referrals
   - Traits: place in line, invite link and share buttons, referral reward tiers
   - Install: `npx shadcn@latest add @avara-ui/waitlist-pass`
   - Docs: https://avaraui.com/docs/nextjs/waitlist#waitlist-pass-referral-ladder
5. **Eclipse** (`eclipse`): A full-bleed dark coming-soon scene with a frosted glass panel that turns into a thank-you with your place in line.
   - Live: https://avaraui.com/view/waitlist/eclipse
   - Best for: a teaser page that is the whole site until launch
   - Avoid if: the sign-up sits inside a larger page
   - Traits: full-bleed dark scene, frosted glass panel, social links, thank-you state
   - Install: `npx shadcn@latest add @avara-ui/waitlist-eclipse`
   - Docs: https://avaraui.com/docs/nextjs/waitlist#waitlist-eclipse-coming-soon-scene

## Props Reference

### WaitlistEclipse

| Prop | Type | Description |
| --- | --- | --- |
| `badge`, `title`, `heading`, `description` | `ReactNode` | The pill, the headline, the panel heading and its line. |
| `onJoin` | `(email) => void \| number \| Promise` | A number resolved becomes the place in line; a thrown `Error` shows under the field. |
| `socials` | `{ label, href, icon }[]` | The round links under the panel. |
| `placeholder`, `action`, `successTitle`, `successText`, `reveal` | `string` | Field and button copy, the thank-you, and `"in-view" \| "immediate"`. |

### WaitlistPass

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title`, `description`, `eyebrow` | `ReactNode` | — | The pitch. The eyebrow sits over the title with a live dot. |
| `tiers` | `{ title, description?, referrals }[]` | — | The rewards, in unlock order. `referrals` is the friends needed. |
| `onJoin` | `(email: string) => Promise<WaitlistMember>` | — | Resolve `{ position, referrals?, shareUrl }`. A thrown `Error` shows its message under the field. |
| `onRefresh` | `(member) => Promise<WaitlistMember>` | — | Given, the pass shows Check my spot and updates the number and ladder. |
| `avatars`, `proof` | `string[]`, `ReactNode` | — | Faces and the line beside them. |
| `placesPerReferral`, `shareText` | `number`, `string` | — | The line under the number, and the message in the share links. |
| `placeholder`, `action`, `note`, `accent`, `reveal` | `string` | — | Field and button copy, a line under the field, the theme colour override, and `"in-view" \| "immediate"`. |

### Waitlist

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"card" \| "launch" \| "queue"` | `"card"` | The layout. |
| `accent` | `string` | theme primary | Colour of the mark, the button and the spots bar. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the reveal plays. |
| `children` | `ReactNode` | — | The parts, in reading order. |

### Waitlist.Form

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onJoin` | `(email: string) => void \| number \| Promise<void \| number>` | — | Called on submit. A promise holds the busy state; a number becomes the place in line; a thrown `Error` shows its message under the field. |
| `placeholder` | `string` | `"name@email.com"` | Field placeholder. |
| `action` | `string` | `"Get on the list"` | Button label. |
| `successTitle`, `successText` | `string` | `"Your spot is saved"`, `"Expect an email from us as soon as your invite opens up."` | The thank-you. |
| `positionLabel` | `string` | `"in line"` | The word after the number. |
| `shareUrl` | `string` | — | The reader's invite link. Given, the thank-you shows a copy button. |
| `shareLabel`, `shareHint` | `string` | `"Copy referral link"`, `"Each friend who joins bumps you forward."` | The copy button's label and the line beside it. |
| `note` | `string` | — | A small line under the form. |

### Waitlist.Countdown, Proof, Spots

| Part | Prop | Type | Description |
| --- | --- | --- | --- |
| `Countdown` | `date` | `Date \| string` | When the doors open. Days, hours, minutes and seconds to it are shown, ticking — the [Countdown](https://avaraui.com/docs/nextjs/counter)'s `slide` variant. |
| `Countdown` | `label`, `doneLabel` | `string` | The line over the figures (`"Launching in"`), and what replaces them once the date has passed (`"Now live"`). |
| `Proof` | `avatars` | `string[]` | Up to four faces, stacked, with the rest folded into a count; the line is the children. |
| `Spots` | `claimed`, `total` | `number` | How many early places are gone, of how many. The figure counts up and the bar fills to match; pass children to write the line yourself. |

`Mark` takes children — a letter, an `<img>` or an SVG — and sits in a square of the accent. `Heading` and `Intro` take children and any heading / paragraph props.

## Works with other components

- The pass shows faces with [Avatar Stack](https://avaraui.com/docs/nextjs/avatar-stack) and copies the invite link with [Copy Button](https://avaraui.com/docs/nextjs/copy-button).
- Use [Newsletter](https://avaraui.com/docs/nextjs/newsletter) after launch for an ongoing list.
- Pair with [Hero](https://avaraui.com/docs/nextjs/hero) above it on a coming-soon page.
- The countdown is the [Counter](https://avaraui.com/docs/nextjs/counter)'s Countdown, and the spots bar is [Progress](https://avaraui.com/docs/nextjs/progress).

## Which waitlist do I install?

Install `waitlist-pass` for a referral ladder with share links. Install `waitlist` for a simpler sign-up: use `card` for a compact box, `launch` when there is a date to count down to, and `queue` when you can show who has joined and how many early spots are taken. Its layouts are the one `waitlist` item.

## How does the pass unlock rewards?

`onJoin` and `onRefresh` return the member's `referrals`. A tier unlocks when that number reaches its `referrals`, and the connecting line fills toward the next one. Counting referrals is your server's job.

## How do I show the reader's place in line?

Return a number from `onJoin`. The form becomes that place, counting up. Add `shareUrl` and the thank-you also offers a link to copy.

## What happens when the email is invalid or the request fails?

A bad address shows an alert under the field. If `onJoin` throws, its message is shown there and the form stays.

## Does it respect reduced motion?

Yes. With `prefers-reduced-motion` set the section renders its finished state.

---

Live previews and every example: https://avaraui.com/docs/nextjs/waitlist
