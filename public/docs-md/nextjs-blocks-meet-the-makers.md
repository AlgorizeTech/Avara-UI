---
title: "Shadcn Meet the Makers"
description: "An editorial team showcase with four hanging ID cards suspended from a curved wire. Free shadcn/ui Meet the Makers component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/blocks/meet-the-makers
---

# Shadcn Meet the Makers

An editorial team showcase with four hanging ID cards suspended from a curved wire. Hover any card to flip it in 3D and reveal a full-card holographic profile with bio, featured projects, email, and QR code.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/meet-the-makers.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/meet-the-makers
```

## Meet the Makers: hanging studio cards

Four suspended badge cards on a catenary wire. Cards sway gently in a breeze, react to cursor movement, and flip in 3D on hover or tap.

- `members` accepts an array of MakerProfile objects with custom names, roles, bio, projects, email, avatarUrl or built-in avatarPreset, and resting tilt/drop offsets.
- `themeColor` tints the eyebrow dot, second headline line, team badge dot, action badge, and back-face location indicator.

```tsx
"use client";

import React from "react";
import { MeetTheMakers } from "@/components/custom/blocks/MeetTheMakersBlock";

export default function MeetTheMakersExample() {
  return <MeetTheMakers />;
}
```

## About Shadcn Meet the Makers

**What it is.** **Shadcn Meet the Makers** (`MeetTheMakers`) is a responsive team section designed like physical studio badges hanging from a clothesline wire. Each card displays a portrait, name, and role on the front, and flips smoothly in 3D on hover or tap to reveal a holographic profile card on the back.

**How it is built.** Each card and its vertical string form a single pendulum assembly pivoting from the wire dot (`transform-origin: top center`), combining a staggered CSS breeze animation (`maker-breeze`) with cursor-reactive wind sway and 3D perspective tilt. The back face renders a cursor-tracking iridescent holographic mesh tuned separately for light and dark themes, paired with an inline SVG QR code and featured project list. Respects `prefers-reduced-motion`.

**When to use it.** Use it for studio About pages, creative agency team sections, product maker credits, or small-team showcases of 2 to 6 people.

## For AI agents

**When to use**

- A small-team or studio "Meet the team" section with interactive hanging badge cards
- A playful, tactile showcase where hovering or tapping reveals each maker's bio, projects, and contact info

**When not to use**

- Large organization directories with dozens of members
- Multi-column filterable tables or searchable staff rosters

**Agent notes**

- Import `MeetTheMakers`, `DEFAULT_MAKERS`, and types (`MakerProfile`, `MeetTheMakersProps`) from `@/components/custom/blocks/MeetTheMakersBlock`.
- Works zero-config with `<MeetTheMakers />` using the built-in 4 illustrated presets (`"maya" | "leo" | "noah" | "amina"`), or pass custom `members` with `avatarUrl` for real photos.
- `themeColor` defaults to `var(--primary)` so it adapts automatically to the site's theme palette.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | `"OUR CREW · THE BUILDERS"` | Small uppercase label above the main heading. |
| `title` | `string` | `"Know the makers"` | First line of the main section heading. |
| `titleAccent` | `string` | `"shaping the art."` | Second line of the heading, tinted with `themeColor`. |
| `description` | `string` | `"Distinct minds, shared curiosity..."` | Short editorial summary aligned to the right. |
| `teamBadge` | `string` | `"04 MAKERS, ONE CREW"` | Status label under the description. |
| `footerLeft` | `string` | `"THE MAKERS SHAPE THE ART."` | Left caption at the bottom of the section. |
| `footerRight` | `string` | `"MOVE TO SHIMMER · TAP OR HOVER TO FLIP"` | Right interaction hint at the bottom. |
| `members` | `MakerProfile[]` | `DEFAULT_MAKERS` | Team members rendered as hanging cards. |
| `themeColor` | `string` | `"var(--primary)"` | Accent colour for the headline, dots, and action badges. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

### MakerProfile

| Property | Type | Description |
| --- | --- | --- |
| `id`, `number` | `string` | Required. Unique key and badge index (e.g. `"#01"`). |
| `name`, `role` | `string` | Required. Displayed on both front and back faces. |
| `bio`, `specialties` | `string`, `string[]` | Required. Short summary and fallback list for projects. |
| `avatarUrl`, `avatarPreset` | `string`, `"maya" \| "leo" \| "noah" \| "amina"` | Photo URL or one of the four built-in SVG 3D-style illustrations. |
| `backdropGradient` | `string` | CSS gradient string behind the portrait. |
| `projects`, `email`, `location` | `string[]`, `string`, `string` | Shown on the flipped holographic back face. |
| `tiltDeg`, `dropOffsetPx` | `number` | Resting pendulum angle in degrees and string drop offset in pixels. |

## How do I use custom photos instead of the built-in illustrations?

Pass `avatarUrl` on each `MakerProfile` object in `members`. When `avatarUrl` is provided, the portrait frame and back-face mini avatar render your image with `object-cover` instead of the built-in SVG preset.

## Is it accessible on touch devices and keyboards?

Yes. On desktop, hovering flips the card and moves the holographic foil; on touch devices, tapping toggles the flip state. Every card is also a focusable `role="button"` element that flips with `Enter` or `Space`.

## How does the theme colour work?

By default `themeColor` reads `var(--primary)`, so the block follows your Tailwind / shadcn theme automatically in both light and dark modes. Passing a custom hex or CSS colour to `themeColor` overrides the accent across the headline, dots, and badge buttons.

## How do the hanging wires adapt on smaller screens?

On `lg+` screens, all four cards hang from one wide catenary wire. On `sm` and `md` (2-column layout), each pair of cards gets its own curved wire, and on mobile (`<sm`) each individual card hangs from its own mini wire.

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/meet-the-makers
