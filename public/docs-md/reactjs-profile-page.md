---
title: "Shadcn Profile Page"
description: "Two profile page layouts on one page: a cover banner with tabs, and a sticky identity column beside tabs. Free shadcn/ui block for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/profile-page
---

# Shadcn Profile Page

Two profile page layouts on one page: a cover banner with tabs, and a sticky identity column beside tabs. Each is its own install and takes the same `profile` data.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/profile-page-split.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/profile-page-split
```

## Profile page split: identity column

One soft card: a white identity card on the left while the tabs scroll on the right. On a phone the card stacks above the tabs.

- `defaultTab="overview" | "work" | "activity"` picks the tab that opens first. This example opens on Work.

```tsx
import { ProfilePageSplit } from "@/components/custom/blocks/ProfilePageSplitBlock";
import { CodeIcon, FileTextIcon, GitBranchIcon, GlobeIcon, MailIcon, MessageCircleIcon, RocketIcon, SparklesIcon, StarIcon, TerminalIcon } from "@/components/custom/ui/animated-icons";

export default function MaintainerProfile() {
  return (
    <ProfilePageSplit
      defaultTab="work"
      profile={{
        name: "Daniel Reyes",
        handle: "dreyes",
        role: "Staff engineer",
        company: "Lumen",
        bio: "Building developer tools that stay out of the way. Maintainer of Parcel Kit and a few small libraries.",
        about:
          "I work on the build and deploy tooling at Lumen and maintain Parcel Kit, a bundler that does less on purpose. I write about performance, review a lot of pull requests, and answer most issues within a day.",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_256,h_256,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
        verified: true,
        status: "Reviewing pull requests",
        location: "Mexico City, Mexico",
        website: { label: "dreyes.dev", href: "https://dreyes.dev" },
        joined: "Joined June 2019",
        stats: [
          { value: "9.4k", label: "Followers" },
          { value: "212", label: "Following" },
          { value: "63", label: "Repos" },
        ],
        skills: ["TypeScript", "Rust", "Build tooling", "Performance", "Open source", "Node.js"],
        links: [
          { label: "Website", href: "https://dreyes.dev", meta: "dreyes.dev", icon: GlobeIcon },
          { label: "GitHub", href: "https://github.com", meta: "github.com/dreyes", icon: GitBranchIcon },
          { label: "Blog", href: "https://dreyes.dev/blog", meta: "Performance notes", icon: FileTextIcon },
          { label: "Email", href: "mailto:daniel@dreyes.dev", meta: "daniel@dreyes.dev", icon: MailIcon },
        ],
        projects: [
          {
            title: "Parcel Kit",
            summary: "A zero-config bundler with cold starts under 200 ms. 11k stars and 140 contributors.",
            status: "v4.2 released",
            hue: 250,
            icon: CodeIcon,
            href: "#",
          },
          {
            title: "ship-cli",
            summary: "Deploy any static site from the terminal with one command and a preview URL.",
            status: "2.1k stars",
            hue: 150,
            icon: TerminalIcon,
            href: "#",
          },
          {
            title: "Edge cache recipes",
            summary: "Copy-paste patterns for caching at the edge without serving stale pages.",
            status: "Open source guide",
            hue: 30,
            icon: SparklesIcon,
            href: "#",
          },
        ],
        activity: [
          { text: "Merged the incremental build cache into Parcel Kit", when: "1h ago", icon: GitBranchIcon },
          { text: "Released Parcel Kit v4.2", when: "Yesterday", icon: RocketIcon },
          { text: "Reviewed 6 pull requests", when: "2 days ago", icon: MessageCircleIcon },
          { text: "Posted notes on cutting cold starts in half", when: "Last week", icon: FileTextIcon },
          { text: "Starred the Biome toolchain repository", when: "Last week", icon: StarIcon },
        ],
      }}
      onFollowChange={(following) => console.log(following ? "Followed" : "Unfollowed")}
    />
  );
}
```

## About Shadcn Profile Page

**What it is.** Two layouts for one person's page. `ProfilePage` is a full-width page: a cover banner across the top with the avatar overlapping it, then the name, bio, stats and tabs in a centred column. `ProfilePageSplit` is one soft card with a white identity card inset on the left and the tabs beside it. Both show Overview, Work and Activity, and both read the same `ProfileData`.

**How it is built.** Plain React and CSS with theme tokens, composed from [Tabs](https://avaraui.com/docs/reactjs/tabs) (the sliding pill and blur-swapped panels), [Verify Badge](https://avaraui.com/docs/reactjs/verify-badge) and the animated icon set, which install with it. The entrance uses the Web Animations API through `useBlurReveal`, and rows in the link and activity lists share the sliding hover pill. `profile-page-parts.tsx` installs alongside and exports the avatar, cover, actions, stats and tabs, so you can rebuild the page around them. Animation stops under `prefers-reduced-motion`.

**When to use it.** Use `ProfilePage` for a creator, designer or member page that should feel personal, and `ProfilePageSplit` for a developer, maintainer or team page with plenty under the tabs. `ProfilePage` is meant to be the page itself; `ProfilePageSplit` fills its container, so give it a `max-w-5xl` column.

## For AI agents

**When to use**

- A public profile or member page with a bio, stats, links, projects and recent activity
- A follow and message page for a creator, freelancer, maintainer or team member

**When not to use**

- A small profile summary inside a list or menu: use [Profile Card](https://avaraui.com/docs/reactjs/profile-card)
- An account settings form: use [Form](https://avaraui.com/docs/reactjs/form)

**Agent notes**

- Ask the user which layout they want, then install only that item: `profile-page` (cover and tabs) or `profile-page-split` (identity column and tabs).
- `profile-page`: named exports `ProfilePage`, `DEFAULT_PROFILE` and `type ProfileData` from `@/components/custom/blocks/ProfilePageBlock`. `profile-page-split`: `ProfilePageSplit` from `@/components/custom/blocks/ProfilePageSplitBlock`.
- Both take `profile` (a `ProfileData`), `defaultTab`, `onFollowChange`, `onMessage`, `onShare` and `className`. `profile` needs `name`, `handle`, `role`, `bio`, `stats`, `skills`, `links`, `projects` and `activity`; icons in the data are components from `@/components/custom/ui/animated-icons`.
- Follow state is internal and starts unfollowed. Listen with `onFollowChange` to save it.

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/profile-page

**When to use it.** A person as a page, with Overview, Work and Activity tabs on one sliding pill and a follow button. Two layouts of the same `ProfileData`.

**Gotchas:**

- The two layouts are separate items (`profile-page` and `profile-page-split`) that take the same `profile` object, so switching later means changing the import, not the data.

### The 2 variants

1. **Cover and tabs** (`cover`): A cover banner with the avatar overlapping it, the follow button and the tabs below, across a full-width page.
   - Live: https://avaraui.com/view/profile-page/cover
   - Best for: a creator, designer or member page that should feel personal and visual
   - Avoid if: the page needs a sticky identity column beside long content
   - Traits: cover banner, overlapping avatar, single column, uses the `profile-page` item
   - Install: `npx shadcn@latest add @avara-ui/profile-page`
   - Docs: https://avaraui.com/docs/nextjs/profile-page#profile-page-cover-and-tabs
2. **Identity column and tabs** (`split`): One soft card with a white identity card beside the tabs, stacking on a phone.
   - Live: https://avaraui.com/view/profile-page/split
   - Best for: a developer, maintainer or team-member profile inside an app or dashboard
   - Avoid if: you want a banner image across the top
   - Traits: two columns, sticky sidebar, no cover image, uses the `profile-page-split` item
   - Install: `npx shadcn@latest add @avara-ui/profile-page-split`
   - Docs: https://avaraui.com/docs/nextjs/profile-page#profile-page-split-identity-column

## Props Reference

### ProfilePage

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `profile` | `ProfileData` | sample profile | The person to show. See `ProfileData` below. |
| `defaultTab` | `"overview" \| "work" \| "activity"` | `"overview"` | The tab that opens first. |
| `onFollowChange` | `(following: boolean) => void` | — | Called when the follow button is toggled. |
| `onMessage` | `() => void` | — | Called when Message is pressed. |
| `onShare` | `() => void` | — | Called when the share button is pressed. |
| `className` | `string` | — | Classes for the outer element. |

### ProfilePageSplit

Takes the same props as `ProfilePage`. The identity column sticks from 1024 px up and stacks above the tabs below that.

### ProfileData

| Field | Type | Description |
| --- | --- | --- |
| `name`, `handle`, `role`, `bio` | `string` | Required. `company` adds "at Company" after the role; `about` is the longer text on the Overview tab and falls back to `bio`. |
| `avatar` | `string` | A photo URL. Without one, or when it fails to load, the initials show on a colour taken from the name. |
| `cover` | `string` | A banner image URL, used by `ProfilePage`. Without it the cover is a gradient from the theme colour. |
| `verified`, `status` | `boolean`, `string` | A verify badge beside the name, and a label with a pulsing green dot such as "Open to new projects". |
| `location`, `website`, `joined` | `string`, `&#123; label, href &#125;`, `string` | The small facts row. Each is optional. |
| `stats` | `&#123; value, label &#125;[]` | Inline counts such as followers. Values are strings, so you format them (`"12.8k"`). |
| `skills` | `string[]` | Chips on the Overview tab. |
| `links` | `&#123; label, href, meta?, icon? &#125;[]` | The "Elsewhere" list on the Overview tab. |
| `projects` | `&#123; title, summary, status, hue, icon?, href? &#125;[]` | Tiles on the Work tab. `hue` (0 to 360) tints the thumbnail. |
| `activity` | `&#123; text, when, icon? &#125;[]` | Rows on the Activity tab. |

## Works with other components

- The tabs are [Tabs](https://avaraui.com/docs/reactjs/tabs) in its `pill` look; use it directly for tabs elsewhere.
- The badge beside the name is [Verify Badge](https://avaraui.com/docs/reactjs/verify-badge).
- Use [Profile Card](https://avaraui.com/docs/reactjs/profile-card) for a compact version of the same person in a list or hover card.

## Which profile page do I install?

Install `profile-page` for a cover banner and a single column, which suits a creator or designer. Install `profile-page-split` for an identity column beside the tabs, which suits a developer or maintainer. They take the same `profile`, so switching later is an import change.

## How do I load the profile from my API?

Map your response to `ProfileData` and pass it as `profile`. Only `name`, `handle`, `role`, `bio`, `stats`, `skills`, `links`, `projects` and `activity` are required, so an empty array simply leaves that list blank.

## What happens when the avatar URL fails?

`ProfileAvatar` catches the image's `onError` and shows the person's initials on an `oklch` colour derived from their name, so the same person always gets the same colour.

## How do I change the cover?

Set `cover` in `profile` to an image URL. Without it the banner is a gradient mixed from `var(--primary)`, so a theme preset restyles it.

## Does it respect reduced motion?

Yes. The blur entrance, the tab pill glide and the pulsing status dot all stop under `prefers-reduced-motion`, and the page shows its final state.

---

Live previews and every example: https://avaraui.com/docs/nextjs/profile-page
