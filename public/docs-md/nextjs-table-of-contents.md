---
title: "Shadcn Table of Contents"
description: "Shadcn Table of Contents. An \"On this page\" outline (`TableOfContentsBlock`) with scroll spy, one pill that glides to the section you are reading."
url: https://avaraui.com/docs/nextjs/table-of-contents
---

# Shadcn Table of Contents

An "On this page" outline (`TableOfContentsBlock`) with scroll spy, one pill that glides to the section you are reading, a reading progress bar, and a fold-away bar on phones.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/table-of-contents.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/table-of-contents
```

## Docs page outline

A white tray beside the article. The pill glides to the section you are in, the bar fills as you read, and on a phone it folds into one bar that names the current section.

- `headings` The outline: an id, a title and a level (1, 2 or 3) per section.
- `offset` Pixels kept clear above a heading after a jump, for a sticky header.

```tsx
"use client";

import { TableOfContentsBlock, type TOCHeading } from "@/components/custom/blocks/TableOfContentsBlock";


type Section = TOCHeading & { body: string[]; code?: string };

const SECTIONS: Section[] = [
	{
		id: "overview",
		title: "Overview",
		level: 1,
		body: [
			"Webhooks let your server hear about events the moment they happen, instead of asking for them on a timer. When an invoice is paid or a subscription changes, we send a signed POST request to the endpoint you registered.",
			"Every delivery carries the event type, a unique id and the object that changed, so one handler can serve a whole product without extra API calls.",
		],
	},
	{
		id: "quickstart",
		title: "Quickstart",
		level: 1,
		body: [
			"You need an HTTPS endpoint that answers within ten seconds and a signing secret from the dashboard. The two steps below take about five minutes.",
		],
	},
	{
		id: "create-an-endpoint",
		title: "Create an endpoint",
		level: 2,
		body: [
			"Register the URL under Developers, then Webhooks. Pick only the events you handle: a narrow subscription keeps your logs readable and your queue short.",
		],
	},
	{
		id: "verify-signatures",
		title: "Verify signatures",
		level: 2,
		body: [
			"Each request includes a timestamp and an HMAC of the raw body. Recompute it with your secret and reject anything that does not match, or is older than five minutes.",
		],
		code: 'const expected = hmac("sha256", secret, `${timestamp}.${rawBody}`);\nif (!timingSafeEqual(expected, signature)) return new Response("Bad signature", { status: 400 });',
	},
	{
		id: "event-types",
		title: "Event types",
		level: 1,
		body: [
			"Events are named by resource and action, such as invoice.paid or subscription.canceled. New types are added without a version bump, so ignore the ones you do not recognise rather than failing.",
		],
	},
	{
		id: "retries",
		title: "Retries and delivery",
		level: 1,
		body: [
			"A delivery counts as successful when you return any 2xx status. Anything else, including a timeout, schedules a retry, and the dashboard shows every attempt with its response.",
		],
	},
	{
		id: "backoff-schedule",
		title: "Backoff schedule",
		level: 2,
		body: [
			"Retries run after 1 minute, 5 minutes, 30 minutes, 2 hours and 12 hours. After the last attempt the event is marked failed and can be replayed by hand for 30 days.",
		],
	},
	{
		id: "idempotency",
		title: "Idempotency",
		level: 2,
		body: [
			"The same event can arrive more than once. Store the event id you have processed and return 200 early when you see it again, so a retry never charges a customer twice.",
		],
	},
	{
		id: "testing-locally",
		title: "Testing locally",
		level: 1,
		body: [
			"Forward live events to your laptop with the CLI, or send a sample payload for any event type from the dashboard. Both use the same signing flow as production.",
		],
	},
	{
		id: "going-live",
		title: "Going to production",
		level: 1,
		body: [
			"Before you switch to live mode, rotate the test secret, confirm your endpoint answers inside the timeout under load, and alert on a run of failed deliveries.",
			"Keep the handler thin: verify, store the event, return 200, then do the heavy work from a queue.",
		],
	},
];

export default function ArticleWithOutline() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        {/* On a real page the window scrolls; this box stands in for it. */}
        <div className="h-[32rem] [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
            <aside className="sticky top-2 z-20 self-start md:top-1">
              <TableOfContentsBlock
                variant="tray"
                offset={72}
                headings={SECTIONS.map(({ id, title, level }) => ({ id, title, level }))}
              />
            </aside>
            <article className="min-w-0 space-y-8 pb-24 pt-1">
              {SECTIONS.map((section) => {
                const Heading = section.level === 1 ? "h2" : "h3";
                return (
                  <section key={section.id} className="space-y-3">
                    <Heading
                      id={section.id}
                      className={
                        section.level === 1
                          ? "text-lg font-semibold tracking-tight sm:text-xl"
                          : "text-base font-semibold tracking-tight"
                      }
                    >
                      {section.title}
                    </Heading>
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-7 text-muted-foreground">
                        {paragraph}
                      </p>
                    ))}
                    {section.code && (
                      <pre className="rounded-2xl bg-[#F7F7F6] p-4 text-xs leading-6 text-foreground [overflow-x:auto] dark:bg-background/50">
                        <code>{section.code}</code>
                      </pre>
                    )}
                  </section>
                );
              })}
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## Line (blog and changelog)

No card: a thin track beside the text, with one marker that slides to the section you are reading. It suits articles where the outline should stay quiet.

- `variant` line drops the card and draws the track and marker on the page.

```tsx
"use client";

import { TableOfContentsBlock, type TOCHeading } from "@/components/custom/blocks/TableOfContentsBlock";


type Section = TOCHeading & { body: string[]; code?: string };

const SECTIONS: Section[] = [
	{
		id: "overview",
		title: "Overview",
		level: 1,
		body: [
			"Webhooks let your server hear about events the moment they happen, instead of asking for them on a timer. When an invoice is paid or a subscription changes, we send a signed POST request to the endpoint you registered.",
			"Every delivery carries the event type, a unique id and the object that changed, so one handler can serve a whole product without extra API calls.",
		],
	},
	{
		id: "quickstart",
		title: "Quickstart",
		level: 1,
		body: [
			"You need an HTTPS endpoint that answers within ten seconds and a signing secret from the dashboard. The two steps below take about five minutes.",
		],
	},
	{
		id: "create-an-endpoint",
		title: "Create an endpoint",
		level: 2,
		body: [
			"Register the URL under Developers, then Webhooks. Pick only the events you handle: a narrow subscription keeps your logs readable and your queue short.",
		],
	},
	{
		id: "verify-signatures",
		title: "Verify signatures",
		level: 2,
		body: [
			"Each request includes a timestamp and an HMAC of the raw body. Recompute it with your secret and reject anything that does not match, or is older than five minutes.",
		],
		code: 'const expected = hmac("sha256", secret, `${timestamp}.${rawBody}`);\nif (!timingSafeEqual(expected, signature)) return new Response("Bad signature", { status: 400 });',
	},
	{
		id: "event-types",
		title: "Event types",
		level: 1,
		body: [
			"Events are named by resource and action, such as invoice.paid or subscription.canceled. New types are added without a version bump, so ignore the ones you do not recognise rather than failing.",
		],
	},
	{
		id: "retries",
		title: "Retries and delivery",
		level: 1,
		body: [
			"A delivery counts as successful when you return any 2xx status. Anything else, including a timeout, schedules a retry, and the dashboard shows every attempt with its response.",
		],
	},
	{
		id: "backoff-schedule",
		title: "Backoff schedule",
		level: 2,
		body: [
			"Retries run after 1 minute, 5 minutes, 30 minutes, 2 hours and 12 hours. After the last attempt the event is marked failed and can be replayed by hand for 30 days.",
		],
	},
	{
		id: "idempotency",
		title: "Idempotency",
		level: 2,
		body: [
			"The same event can arrive more than once. Store the event id you have processed and return 200 early when you see it again, so a retry never charges a customer twice.",
		],
	},
	{
		id: "testing-locally",
		title: "Testing locally",
		level: 1,
		body: [
			"Forward live events to your laptop with the CLI, or send a sample payload for any event type from the dashboard. Both use the same signing flow as production.",
		],
	},
	{
		id: "going-live",
		title: "Going to production",
		level: 1,
		body: [
			"Before you switch to live mode, rotate the test secret, confirm your endpoint answers inside the timeout under load, and alert on a run of failed deliveries.",
			"Keep the handler thin: verify, store the event, return 200, then do the heavy work from a queue.",
		],
	},
];

export default function ArticleWithOutline() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        {/* On a real page the window scrolls; this box stands in for it. */}
        <div className="h-[32rem] [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
            <aside className="sticky top-2 z-20 self-start md:top-1">
              <TableOfContentsBlock
                variant="line"
                offset={72}
                headings={SECTIONS.map(({ id, title, level }) => ({ id, title, level }))}
              />
            </aside>
            <article className="min-w-0 space-y-8 pb-24 pt-1">
              {SECTIONS.map((section) => {
                const Heading = section.level === 1 ? "h2" : "h3";
                return (
                  <section key={section.id} className="space-y-3">
                    <Heading
                      id={section.id}
                      className={
                        section.level === 1
                          ? "text-lg font-semibold tracking-tight sm:text-xl"
                          : "text-base font-semibold tracking-tight"
                      }
                    >
                      {section.title}
                    </Heading>
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-7 text-muted-foreground">
                        {paragraph}
                      </p>
                    ))}
                    {section.code && (
                      <pre className="rounded-2xl bg-[#F7F7F6] p-4 text-xs leading-6 text-foreground [overflow-x:auto] dark:bg-background/50">
                        <code>{section.code}</code>
                      </pre>
                    )}
                  </section>
                );
              })}
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## Read the headings from the page

For MDX, CMS output or any rendered article: point contentRef at it and the outline builds itself from its h2, h3 and h4, adding ids where they are missing.

- `contentRef` Reads the outline from the headings inside this element and keeps it in step as the content changes.

```tsx
"use client";

import { TableOfContentsBlock, type TOCHeading } from "@/components/custom/blocks/TableOfContentsBlock";
import { useRef } from "react";

type Section = TOCHeading & { body: string[]; code?: string };

const SECTIONS: Section[] = [
	{
		id: "overview",
		title: "Overview",
		level: 1,
		body: [
			"Webhooks let your server hear about events the moment they happen, instead of asking for them on a timer. When an invoice is paid or a subscription changes, we send a signed POST request to the endpoint you registered.",
			"Every delivery carries the event type, a unique id and the object that changed, so one handler can serve a whole product without extra API calls.",
		],
	},
	{
		id: "quickstart",
		title: "Quickstart",
		level: 1,
		body: [
			"You need an HTTPS endpoint that answers within ten seconds and a signing secret from the dashboard. The two steps below take about five minutes.",
		],
	},
	{
		id: "create-an-endpoint",
		title: "Create an endpoint",
		level: 2,
		body: [
			"Register the URL under Developers, then Webhooks. Pick only the events you handle: a narrow subscription keeps your logs readable and your queue short.",
		],
	},
	{
		id: "verify-signatures",
		title: "Verify signatures",
		level: 2,
		body: [
			"Each request includes a timestamp and an HMAC of the raw body. Recompute it with your secret and reject anything that does not match, or is older than five minutes.",
		],
		code: 'const expected = hmac("sha256", secret, `${timestamp}.${rawBody}`);\nif (!timingSafeEqual(expected, signature)) return new Response("Bad signature", { status: 400 });',
	},
	{
		id: "event-types",
		title: "Event types",
		level: 1,
		body: [
			"Events are named by resource and action, such as invoice.paid or subscription.canceled. New types are added without a version bump, so ignore the ones you do not recognise rather than failing.",
		],
	},
	{
		id: "retries",
		title: "Retries and delivery",
		level: 1,
		body: [
			"A delivery counts as successful when you return any 2xx status. Anything else, including a timeout, schedules a retry, and the dashboard shows every attempt with its response.",
		],
	},
	{
		id: "backoff-schedule",
		title: "Backoff schedule",
		level: 2,
		body: [
			"Retries run after 1 minute, 5 minutes, 30 minutes, 2 hours and 12 hours. After the last attempt the event is marked failed and can be replayed by hand for 30 days.",
		],
	},
	{
		id: "idempotency",
		title: "Idempotency",
		level: 2,
		body: [
			"The same event can arrive more than once. Store the event id you have processed and return 200 early when you see it again, so a retry never charges a customer twice.",
		],
	},
	{
		id: "testing-locally",
		title: "Testing locally",
		level: 1,
		body: [
			"Forward live events to your laptop with the CLI, or send a sample payload for any event type from the dashboard. Both use the same signing flow as production.",
		],
	},
	{
		id: "going-live",
		title: "Going to production",
		level: 1,
		body: [
			"Before you switch to live mode, rotate the test secret, confirm your endpoint answers inside the timeout under load, and alert on a run of failed deliveries.",
			"Keep the handler thin: verify, store the event, return 200, then do the heavy work from a queue.",
		],
	},
];

export default function ArticleWithOutline() {
  const articleRef = useRef<HTMLElement>(null);
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        {/* On a real page the window scrolls; this box stands in for it. */}
        <div className="h-[32rem] [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="grid gap-4 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-10">
            <aside className="sticky top-2 z-20 self-start md:top-1">
              <TableOfContentsBlock
                variant="tray"
                offset={72}
                contentRef={articleRef}
              />
            </aside>
            <article ref={articleRef} className="min-w-0 space-y-8 pb-24 pt-1">
              {SECTIONS.map((section) => {
                const Heading = section.level === 1 ? "h2" : "h3";
                return (
                  <section key={section.id} className="space-y-3">
                    <Heading
                      className={
                        section.level === 1
                          ? "text-lg font-semibold tracking-tight sm:text-xl"
                          : "text-base font-semibold tracking-tight"
                      }
                    >
                      {section.title}
                    </Heading>
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-sm leading-7 text-muted-foreground">
                        {paragraph}
                      </p>
                    ))}
                    {section.code && (
                      <pre className="rounded-2xl bg-[#F7F7F6] p-4 text-xs leading-6 text-foreground [overflow-x:auto] dark:bg-background/50">
                        <code>{section.code}</code>
                      </pre>
                    )}
                  </section>
                );
              })}
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Table of Contents

**What it is.** `TableOfContentsBlock` is the "On this page" outline for long articles, docs and changelogs. It highlights the section you are reading, shows how far down you are, and jumps to any heading on click. It takes a `headings` array or reads one from the page through `contentRef`.

**How it is built.** One `nav` landmark with a list of real links (`aria-current="location"` on the active one) and no animation library. The active pill and the hover pill use the shared `useActivePill` and `useHoverPill` hooks from `@/lib/animate`; rows blur in on first load. The accent is the `primary` token, so a theme or a `--primary` override restyles it, and `prefers-reduced-motion` shows the end state.

**When to use it.** Use it beside any page longer than two screens. Put it in a sticky column from 768 px up; below that it folds into a bar by default, so place it above the article. Choose `tray` for docs and `line` for editorial pages.

## For AI agents

**When to use**

- A sticky "On this page" outline for a docs page, blog post, changelog or legal text, with scroll spy and reading progress

**When not to use**

- Switching between panels of content — use [Tabs](https://avaraui.com/docs/nextjs/vertical-tabs)
- Site or app navigation — use [Sidebar](https://avaraui.com/docs/nextjs/sidebar) or [Navigation Menu](https://avaraui.com/docs/nextjs/navigation)
- Jumping between chat turns — use [Conversation Timeline](https://avaraui.com/docs/nextjs/conversation-timeline)

**Agent notes**

- Named exports: `TableOfContentsBlock`, `type TOCHeading`, `type TOCVariant` from `@/components/custom/blocks/TableOfContentsBlock`. It renders the outline only, never the article.
- Pass `headings` (`{ id, title, level }`, level 1 to 3, each `id` on a heading in the page) or `contentRef` to read them from an element. Wrap it in a `sticky` column and set `offset` to the height of any sticky header. The agent must ask which look the user wants: `tray` or `line`.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `headings` | `TOCHeading[]` | — | The outline: `id`, `title` and `level` (1, 2 or 3). Each `id` must exist on a heading in the page. |
| `contentRef` | `RefObject<HTMLElement>` | — | Builds the outline from the `h2`, `h3` and `h4` inside this element, adding missing ids. |
| `variant` | `"tray" \| "line"` | `"tray"` | `tray` is a card lit by a shadow; `line` sits on the page beside a thin track. |
| `showProgress` | `boolean` | `true` | Shows the percentage and the reading progress bar. |
| `sidebarTitle` | `string` | `"On this page"` | The heading above the list and the landmark's accessible name. |
| `collapsible` | `"mobile" \| "always" \| "never"` | `"mobile"` | Folds into a bar below 768 px, at every width, or never. |
| `offset` | `number` | `24` | Pixels kept clear above a heading after a jump. |
| `activeId` | `string` | Scroll spy | Controls the highlighted section. The progress bar still follows the scroll. |
| `onSelectHeading` | `(id: string) => void` | — | Called when an entry is clicked, before the page scrolls. |

## Works with other components

- Put it beside a [Breadcrumb](https://avaraui.com/docs/nextjs/breadcrumb) header on long documentation layouts, so the page shows where it is and where you are in it.
- Use [Tabs](https://avaraui.com/docs/nextjs/vertical-tabs) instead when each section is its own panel rather than one long page.
- Use [Conversation Timeline](https://avaraui.com/docs/nextjs/conversation-timeline) when the rail should jump between chat turns.

## How do I add a table of contents with scroll spy in React?

Render `TableOfContentsBlock` in a `sticky` column beside the article and pass `headings` whose `id` values match your headings. The active entry is the last heading that has passed a reading line just below the top, and a click scrolls the nearest scrolling ancestor to it.

## Can it build the outline from rendered content?

Yes. Pass `contentRef` pointing at the article and it reads every `h2`, `h3` and `h4` inside, gives headings without an `id` a unique one, and updates when the content changes. That suits MDX and CMS output.

## Does it work on phones?

Below 768 px the outline folds into one bar that shows the current section and the percentage read, and opens as a list on tap. Set `collapsible="never"` to keep it open, or `"always"` to fold it at every width.

## How do I keep headings clear of a sticky header?

Set `offset` to the height of whatever is pinned above the content. A click scrolls until the heading sits `offset` pixels below the top of the scroll area, and the spy uses the same line.

## Can I control the highlighted section myself?

Pass `activeId` to set it and `onSelectHeading` to hear every click. While `activeId` is set the highlight follows your value, and the progress bar still follows the scroll.

---

Live previews and every example: https://avaraui.com/docs/nextjs/table-of-contents
