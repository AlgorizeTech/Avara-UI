---
title: "Shadcn Newsletter"
description: "A newsletter sign-up section in three layouts, plus a photo-led Crowd variant, built from the library's own pieces. Shadcn/ui with GSAP and Motion builds."
url: https://avaraui.com/docs/nextjs/newsletter
---

# Shadcn Newsletter

A newsletter sign-up section in three layouts, plus a photo-led Crowd variant, built from the library's own pieces.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/newsletter.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/newsletter
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/newsletter-motion.json
```

### Spotlight

A glow in the accent colour follows the pointer, and a ticker of who just joined runs along the foot. Switch the docs to dark mode to see the same panel by night.

- Set `variant="spotlight"` for the glow and the ticker. The panel, form and proof restyle themselves for light and dark mode; the glow uses `--primary`, so pass `accent` to colour it.
- `Ticker` takes `items` of `{ name, avatar?, when }` and runs them left on a `MarqueeBlock` that pauses under the pointer.

```tsx
"use client";

import { Newsletter } from "@/components/custom/blocks/NewsletterBlock";

// Faces from Pexels, free to use.
const FACES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2379004-1790158812208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158810/pexels-photo-220453-1790158812206.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2381069-1790158812209.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-1130626-1790158812207.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-3785079-1790158812209.jpg",
];

const JOINED = [
  { name: "Iris", avatar: FACES[0], when: "just now" },
  { name: "Ben", avatar: FACES[1], when: "2 min ago" },
  { name: "Yuki", avatar: FACES[2], when: "5 min ago" },
  { name: "Dev", avatar: FACES[3], when: "8 min ago" },
  { name: "Sol", avatar: FACES[4], when: "12 min ago" },
  { name: "Omar", when: "15 min ago" },
];

// Resolve to show the thank-you; throw to stay on the form.
async function subscribe(email: string) {
  const res = await fetch("/api/subscribe", { method: "POST", body: JSON.stringify({ email }) });
  if (!res.ok) throw new Error("We couldn't subscribe that address.");
}

export default function Signup() {
  return (
    <Newsletter variant="spotlight" reveal="immediate" className="max-w-5xl rounded-[28px]">
      <Newsletter.Heading>Your Thursday read, worth opening</Newsletter.Heading>
      <Newsletter.Intro>
        A weekly note on making products people stick with. No filler, no chain letters, and you can opt out anytime.
      </Newsletter.Intro>
      <Newsletter.Form action="Sign up free" onSubscribe={subscribe} />
      <Newsletter.Proof avatars={FACES}>24,000 founders and designers subscribe</Newsletter.Proof>
      <Newsletter.Ticker items={JOINED} />
    </Newsletter>
  );
}
```

### Issues

Copy and form on the left, the latest three issues fanned on the right. Hover the stack — it spreads, and the top card tilts.

- Set `variant="issues"` for the two-column layout, left-aligned copy, on a white ground.
- `Issues` takes `items` of `{ title, date, excerpt, cover?, tag? }`: the first is the card in front — on a `TiltedCard`, with its cover and tag — and the next two sit behind it, turned.

```tsx
"use client";

import { Newsletter } from "@/components/custom/blocks/NewsletterBlock";

const ISSUES = [
  {
    title: "Defaults do the heavy lifting",
    date: "Issue 42 · This week",
    excerpt: "The settings nobody touches end up defining your product more than the features you debate for weeks — so choose them deliberately.",
    cover: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790148864/photo-1618005182384-a83a8bd57fbe-1790148865111.jpg",
    tag: "Design",
  },
  { title: "The case for smaller releases", date: "Issue 41", excerpt: "" },
  { title: "First-run experiences, revisited", date: "Issue 40", excerpt: "" },
];

// Faces from Pexels, free to use.
const FACES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2379004-1790158812208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158810/pexels-photo-220453-1790158812206.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2381069-1790158812209.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-1130626-1790158812207.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-3785079-1790158812209.jpg",
];

// Resolve to show the thank-you; throw to stay on the form.
async function subscribe(email: string) {
  const res = await fetch("/api/subscribe", { method: "POST", body: JSON.stringify({ email }) });
  if (!res.ok) throw new Error("We couldn't subscribe that address.");
}

export default function Signup() {
  return (
    <Newsletter variant="issues" reveal="immediate" className="max-w-5xl rounded-[28px] border border-border">
      <Newsletter.Heading>Notes on building with care</Newsletter.Heading>
      <Newsletter.Intro>
        Writing on product, craft and the little choices that add up over time. Try the newest one before you commit.
      </Newsletter.Intro>
      <Newsletter.Form action="Subscribe" onSubscribe={subscribe} />
      <Newsletter.Proof avatars={FACES}>24,000 readers and counting</Newsletter.Proof>
      <Newsletter.Issues items={ISSUES} />
    </Newsletter>
  );
}
```

## About Shadcn Newsletter

**What it is.** A sign-up section with three layouts chosen by `variant`. `portraits` puts four readers' faces around a centred form, `spotlight` adds a glow under the cursor and a ticker of who just joined, and `issues` places the form beside a fanned stack of recent issues. The form turns into a thank-you when your `onSubscribe` promise resolves.

**How it is built.** It is composed from [Input](https://avaraui.com/docs/nextjs/input), [Button](https://avaraui.com/docs/nextjs/button), [Marquee](https://avaraui.com/docs/nextjs/marquee) and [Tilted Card](https://avaraui.com/docs/nextjs/tilted-card), so installing it pulls those in. The reveal and pointer motion use GSAP, and a Motion twin (`newsletter-motion`) installs to the same path. Colours come from theme tokens, and `prefers-reduced-motion` renders the finished state.

**When to use it.** Use it where a page should collect emails: above a footer, at the end of a blog or on a launch page. Every piece of copy is a named part (`Heading`, `Intro`, `Form`, `Proof`, `Ticker`, `Issues`), so the words are yours.

## For AI agents

**When to use**

- A newsletter or mailing-list sign-up band on a marketing page
- A sign-up with social proof: faces, a ticker of joiners or a stack of past issues

**When not to use**

- A pre-launch list with a countdown and place in line: use [Waitlist](https://avaraui.com/docs/nextjs/waitlist)
- A general login or registration form: use [Auth Forms](https://avaraui.com/docs/nextjs/auth-forms)

**Agent notes**

- Import `{ Newsletter }` from `@/components/custom/blocks/NewsletterBlock`. It is one registry item; pick the layout with `variant` and ask the user which one first.
- `onSubscribe(email)` may return a promise. Resolve it for the thank-you, reject it to return to the form with your message.
- Uses GSAP. For the Motion library install `newsletter-motion` instead; never both.
- `portraits`, `ticker` and `issues` take your own images and entries; the defaults are placeholders.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/newsletter

**When to use it.** An email sign-up section in three layouts: faces around the form, a pointer glow with a ticker of recent sign-ups, or the latest issues fanned beside the form.

**When to use something else:**

- [Waitlist](https://avaraui.com/docs/nextjs/waitlist): for a pre-launch sign-up that gives a place in line rather than a subscription.

**Gotchas:**

- All three are layouts of the one `newsletter` item: install it once and set `variant` from the index.

### The 4 variants

1. **Portraits** (`portraits`): Four readers' faces around a centred form on a soft panel, drifting with the pointer; the button becomes a thank-you.
   - Live: https://avaraui.com/view/newsletter/portraits
   - Best for: a newsletter with a community feel, where showing real readers builds trust
   - Avoid if: you have no portraits of readers to show
   - Traits: four drifting portraits, centred form, thank-you animation, avatar proof line
   - Install: `npx shadcn@latest add @avara-ui/newsletter`
   - Set these props: `{"variant":"portraits"}`
   - Docs: https://avaraui.com/docs/nextjs/newsletter#portraits
2. **Spotlight** (`spotlight`): A glow in the accent colour follows the pointer, with a ticker of who just joined running along the foot.
   - Live: https://avaraui.com/view/newsletter/spotlight
   - Best for: a product or community that wants live social proof next to the sign-up
   - Avoid if: you have no recent sign-ups to show in the ticker
   - Traits: pointer-following glow, who-just-joined ticker, light and dark mode
   - Install: `npx shadcn@latest add @avara-ui/newsletter`
   - Set these props: `{"variant":"spotlight"}`
   - Docs: https://avaraui.com/docs/nextjs/newsletter#spotlight
3. **Issues** (`issues`): Copy and form on the left, the latest three issues fanned on the right; the stack spreads on hover.
   - Live: https://avaraui.com/view/newsletter/issues
   - Best for: a publication with past issues to show before asking for the sign-up
   - Avoid if: you have no issues yet to display
   - Traits: two columns, three fanned issue cards, tilting front card, white ground
   - Install: `npx shadcn@latest add @avara-ui/newsletter`
   - Set these props: `{"variant":"issues"}`
   - Docs: https://avaraui.com/docs/nextjs/newsletter#issues
4. **Crowd** (`crowd`): A group photo rises out of a soft panel, with a pill form, a privacy line and a slow row of company logos.
   - Live: https://avaraui.com/view/newsletter/crowd
   - Best for: a clean, photo-led sign-up with company logos as proof
   - Avoid if: you have no studio group photo on a white ground; you want to switch with a `variant` prop (this is its own item)
   - Traits: group photo, pill form, logo row, its own item `newsletter-crowd`
   - Install: `npx shadcn@latest add @avara-ui/newsletter-crowd`
   - Docs: https://avaraui.com/docs/nextjs/newsletter#crowd

## Props Reference

### Newsletter

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"portraits" \| "spotlight" \| "issues"` | `"portraits"` | The layout. |
| `portraits` | `&#123; src: string; alt?: string &#125;[]` | `[]` | Up to four faces for the `portraits` layout. |
| `accent` | `string` | theme primary | Colour of the button, tags and the spotlight glow. |
| `reveal` | `"in-view" \| "immediate"` | `"in-view"` | When the reveal plays. |
| `children` | `ReactNode` | — | The parts, in reading order. |

### Newsletter.Form

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onSubscribe` | `(email: string) => void \| Promise<void>` | — | Called on submit. A promise holds the busy state; a rejection stays on the form. |
| `placeholder` | `string` | `"name@email.com"` | Field placeholder. |
| `action` | `string` | `"Subscribe now"` | Button label. |
| `successTitle`, `successText` | `string` | `"You're subscribed"`, `"Look out for the next edition in your inbox."` | The thank-you. |

### Newsletter.Proof, Ticker, Issues

| Part | Prop | Type | Description |
| --- | --- | --- | --- |
| `Proof` | `avatars` | `string[]` | Up to five faces, stacked; the line is the children. |
| `Ticker` | `items` | `&#123; name: string; avatar?: string; when: string &#125;[]` | Who just joined, run as a marquee (`spotlight`). |
| `Issues` | `items` | `&#123; title: string; date: string; excerpt: string; cover?: string; tag?: string &#125;[]` | The first is the card in front, the next two sit behind (`issues`). |

`Heading` and `Intro` take children and any heading / paragraph props.

## Works with other components

- Place it above [Footer](https://avaraui.com/docs/nextjs/footer) to end a page on a sign-up.
- Use [Waitlist](https://avaraui.com/docs/nextjs/waitlist) instead when the product has not launched and you want a countdown.
- Its field and action are [Input](https://avaraui.com/docs/nextjs/input) and [Button](https://avaraui.com/docs/nextjs/button), so they follow the same theme.

## Which newsletter layout should I pick?

Use Crowd (the `newsletter-crowd` item) for a clean, photo-led panel with one field and a row of logos. Use `portraits` for a calm, face-led sign-up, `spotlight` when you want a live-feeling ticker of joiners, and `issues` when you have past issues to show. All three are the one `newsletter` item.

## How do I handle the submit?

Pass `onSubscribe`, a function that receives the email and may return a promise. While it runs the button shows a busy state; when it resolves the form becomes a thank-you.

## Is there a Motion version instead of GSAP?

Yes. Install `newsletter-motion`, which writes to the same path and uses the Motion library. The docs examples show both in tabs.

## Does it respect reduced motion?

Yes. With `prefers-reduced-motion` set it renders the finished state, with no reveal, drift or stack spread.

---

Live previews and every example: https://avaraui.com/docs/nextjs/newsletter
