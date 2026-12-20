---
title: "Shadcn Profile Reveal Card"
description: "Shadcn Profile Reveal Card. A full-bleed portrait profile card with a frosted bottom mist at rest that smoothly retracts into a framed upper portrait on hover."
url: https://avaraui.com/docs/nextjs/blocks/profile-reveal-card
---

# Shadcn Profile Reveal Card

A full-bleed portrait profile card with a frosted bottom mist at rest that smoothly retracts into a framed upper portrait on hover, revealing a crisp surface with verified badge, follower/project counts, and an interactive follow button.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/profile-reveal-card.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/profile-reveal-card
```

## Profile Reveal Card: full-bleed to framed hover transition

Starts with a full-bleed portrait and frosted bottom gradient overlay, then smoothly crops into an upper rounded portrait frame on hover with interactive Follow state.

- `name` sets the creator's display name.
- `bio` sets the two-line designer or creator bio.
- `themeColor` tints the verified badge and active Following pill.

```tsx
"use client";

import React from "react";
import { ProfileRevealCard } from "@/components/custom/blocks/ProfileRevealCardBlock";

export default function ProfileRevealCardExample() {
  return <ProfileRevealCard />;
}
```

## About Shadcn Profile Reveal Card

**What it is.** **Shadcn Profile Reveal Card** (`ProfileRevealCard`) is a tactile profile card that opens with a full-bleed portrait and frosted mist overlay, then smoothly transitions on hover into a framed upper portrait above a clean white or dark surface.

**How it is built.** The image container animates its height and fades out the gradient/blur overlay with a cubic-bezier easing curve (`0.22, 1, 0.36, 1`), while the footer keeps follower/project counts and an interactive `Follow` pill button aligned.

**When to use it.** Use it for designer portfolios, talent directories, creator marketplaces, or social profile grids.

## For AI agents

**When to use**

- Full-bleed portrait profile card that transitions to a clean framed layout on hover
- Creator or designer card with verified badge, follower/project counts, and Follow toggle

**When not to use**

- Multi-row data tables or dense directory lists
- Full-screen hero banners

**Agent notes**

- Import `ProfileRevealCard`, `DEFAULT_PROFILE_REVEAL`, and `ProfileRevealCardProps` from `@/components/custom/blocks/ProfileRevealCardBlock`.
- Works zero-config with `<ProfileRevealCard />` using a verified Cloudinary portrait image.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `"Sarah Swift"` | Creator display name. |
| `bio` | `string` | `"Product Designer..."` | Short bio text below the name. |
| `avatar` | `string` | Cloudinary URL | Portrait image URL. |
| `followers` | `number` | `312` | Initial follower count (increments when followed). |
| `projects` | `number` | `48` | Project/post count. |
| `verified` | `boolean` | `true` | Shows the verified check badge next to the name. |
| `themeColor` | `string` | `undefined` | Optional accent color for the verified badge and Following state. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/profile-reveal-card
