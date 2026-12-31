---
title: "Shadcn Blog Details"
description: "The page of a single blog article: a header, a cover, a styled body and a sidebar with the author and related articles, each its own part. Free shadcn/ui block."
url: https://avaraui.com/docs/nextjs/blog-details
---

# Shadcn Blog Details

The page of a single blog article: a header, a cover, a styled body and a sidebar with the author and related articles, each its own part.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/blog-details.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/blog-details
```

### Header, cover, article and sidebar

From lg up the article takes eight columns and the sidebar four, and the sidebar sticks while you read.

- `BlogDetails.Content` styles the plain HTML you give it: paragraphs, headings, lists, quotes, images and code. Pass a CMS body with `dangerouslySetInnerHTML` after sanitising it.
- `BlogDetails.Header` takes `title`, `breadcrumb`, `categories`, `author` and `date`. The reading-progress bar is on by default; the docs frame never scrolls, so it is off here.

```tsx
"use client";

import { BlogDetails } from "@/components/custom/blocks/BlogDetailsBlock";

export default function Post() {
  return (
    <BlogDetails>
      <BlogDetails.Header
        title="What is new in Lumen 4: faster dashboards and scheduled reports"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "What is new in Lumen 4" }]}
        categories={[{ name: "Product", href: "/category/product" }]}
        author={{ name: "Elena Park", avatar: "/authors/elena.jpg", href: "/author/elena-park" }}
        date="Dec 12, 2026"
        dateTime="2026-12-12"
      />
      <BlogDetails.Layout>
        <BlogDetails.Article>
          <BlogDetails.Cover src="/blog/lumen-4.jpg" alt="The Lumen dashboard on a laptop" />
          {/* Plain HTML: from a CMS, as dangerouslySetInnerHTML, or written in JSX */}
          <BlogDetails.Content>
            <p>Lumen 4 is the biggest release since launch.</p>
            <h2>Dashboards that open instantly</h2>
            <p>We moved every chart to a shared cache.</p>
          </BlogDetails.Content>
          <BlogDetails.BackLink href="/blog" />
        </BlogDetails.Article>

        <BlogDetails.Sidebar>
          <BlogDetails.AuthorCard author={{ name: "Elena Park", avatar: "/authors/elena.jpg", href: "/author/elena-park" }} role="Product designer" />
          <BlogDetails.Related
            articles={[
              { title: "How we rebuilt the query editor without a rewrite", href: "/blog/query-editor", image: "/blog/query-editor.jpg", date: "Dec 11, 2026" },
            ]}
          />
        </BlogDetails.Sidebar>
      </BlogDetails.Layout>
    </BlogDetails>
  );
}
```

### Without a sidebar

Leave out the Sidebar and the article is centred at reading width.

```tsx
"use client";

import { BlogDetails } from "@/components/custom/blocks/BlogDetailsBlock";

// No Sidebar: the article is centred at reading width.
export default function Post() {
  return (
    <BlogDetails>
      <BlogDetails.Header title="What is new in Lumen 4" date="Dec 12, 2026" author={{ name: "Elena Park" }} />
      <BlogDetails.Layout>
        <BlogDetails.Article>
          <BlogDetails.Content>
            <p>Lumen 4 is the biggest release since launch.</p>
          </BlogDetails.Content>
          <BlogDetails.BackLink href="/blog" />
        </BlogDetails.Article>
      </BlogDetails.Layout>
    </BlogDetails>
  );
}
```

## About Shadcn Blog Details

**What it is.** The reading page of one blog article: a breadcrumb, category pills, a large title and an author line that settle in on load, a wide cover, a body, a back link and a sidebar with an author card and related articles. A thin bar across the top of the window fills as the page is read.

**How it is built.** Composed from this library's [Breadcrumb](https://avaraui.com/docs/nextjs/breadcrumb), [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel) and Avatar, so installing it pulls those in. The entrance is plain CSS, the progress bar writes straight to the DOM instead of re-rendering on scroll, and everything honours `prefers-reduced-motion`. Colours come from theme tokens.

**When to use it.** Use it for the `/blog/[slug]` page of a product or marketing site. The body styles plain HTML elements itself, so a CMS body or MDX renders well without a typography plugin in your project.

## For AI agents

**When to use**

- The page of a single blog article, news post or changelog entry
- Any long-form reading page with an author and related links

**When not to use**

- A list of articles with filters and pagination: build that from [Card](https://avaraui.com/docs/nextjs/card) and [Pagination](https://avaraui.com/docs/nextjs/pagination)
- A documentation page: use the docs layout of your site

**Agent notes**

- Import `{ BlogDetails }` from `@/components/custom/blocks/BlogDetailsBlock`. Place `BlogDetails.Header`, then `BlogDetails.Layout` holding a `BlogDetails.Article` and, optionally, a `BlogDetails.Sidebar`.
- The block fetches nothing. Pass the article's fields as props and its HTML body as `BlogDetails.Content` children. Sanitise any HTML from a CMS before rendering it.
- In Next.js pass `linkComponent={Link}` from `next/link` to Header, BackLink, AuthorCard and Related. Images are plain `<img>` elements.

## Props Reference

### BlogDetails.Header

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` |  | The page's `h1`. |
| `breadcrumb` | `{ label, href? }[]` |  | The trail above the title. The last crumb is the current page. |
| `categories` | `{ name, href? }[]` |  | Pills under the breadcrumb. |
| `author` | `{ name, avatar?, href? }` |  | The face and name beside the date. Initials show without an `avatar`. |
| `date`, `dateTime` | `string` |  | The date as shown, and its machine-readable form for the `time` element. |
| `progress` | `boolean` | `true` | The reading-progress bar at the top of the window. |
| `linkComponent` | `ElementType` | `"a"` | In Next.js pass `next/link`. |

### The other parts

| Part | Prop | Type | Description |
| --- | --- | --- | --- |
| `Layout` | `children` | `ReactNode` | An `Article` and an optional `Sidebar`. Without a Sidebar the article is centred. |
| `Cover` | `src`, `alt` | `string` | The wide image at the top of the article. |
| `Content` | `children` | `ReactNode` | The body, as plain HTML elements. |
| `BackLink` | `href`, `children` | `string`, `ReactNode` | The pill link under the article. Label defaults to "Back to all articles". |
| `AuthorCard` | `author`, `role`, `title` | `BlogDetailsAuthor`, `string` | The "About the author" card. |
| `Related` | `articles`, `title` | `{ title, href, image?, date? }[]`, `string` | The related list. Renders nothing when empty. |

## Works with other components

- Close the page with [Footer](https://avaraui.com/docs/nextjs/footer) and open it with [Navbar](https://avaraui.com/docs/nextjs/navbar).
- Put a [Newsletter](https://avaraui.com/docs/nextjs/newsletter) sign-up under the article to turn readers into subscribers.
- The trail at the top is [Breadcrumb](https://avaraui.com/docs/nextjs/breadcrumb).

## How do I render a CMS body?

Pass it to `BlogDetails.Content` with `dangerouslySetInnerHTML={{ __html: html }}`, after sanitising it on the server. The content styles target plain elements (`p`, `h2`, `h3`, `ul`, `ol`, `blockquote`, `img`, `pre`, `a`), so no typography plugin is needed.

## How do I use Next.js links?

Pass `linkComponent={Link}` from `next/link` to `Header`, `BackLink`, `AuthorCard` and `Related`. The block never imports it, so it also works in a Vite app.

## How do I turn off the reading bar?

Set `progress={false}` on `BlogDetails.Header`.

## Does it respect reduced motion?

Yes. With `prefers-reduced-motion` set the header shows its finished state with no blur-in and the related thumbnails do not zoom.

---

Live previews and every example: https://avaraui.com/docs/nextjs/blog-details
