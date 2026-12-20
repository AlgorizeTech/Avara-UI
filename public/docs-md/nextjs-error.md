---
title: "Shadcn Error Page"
description: "Shadcn Error Page. Full-page error screens in four designs (diagnostic terminal, illustrated 500."
url: https://avaraui.com/docs/nextjs/error
---

# Shadcn Error Page

Full-page error screens in four designs, for error boundaries, incident pages and maintenance windows.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/error-maintenance.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/error-maintenance
```

## Error Maintenance: planned downtime

- `resumeAt=Date.now() + 47 * 60_000` starts the live countdown after mount.
- `onNotify=async (email) => …` receives the email from the notify field and shows the confirmation when it settles.

```tsx
"use client";

import { ErrorMaintenance } from "@/components/custom/blocks/ErrorMaintenanceBlock";

// A maintenance page: set resumeAt to the end of your window.
const BACK_AT = Date.now() + 47 * 60_000;

export default function MaintenancePage() {
  return (
    <ErrorMaintenance
      errorCode="503"
      title="We're upgrading, back shortly"
      description="We're moving to faster infrastructure. Your work is saved, and the app comes back by itself when we finish."
      resumeAt={BACK_AT}
      onNotify={async (email) => {
        await fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
      }}
    />
  );
}
```

## About Shadcn Error Page

**What it is.** Four full-page error screens, each its own item: `ErrorTerminal` (diagnostic console), `ErrorUnplugged` (illustrated 500), `ErrorStatusBoard` (incident page with service health) and `ErrorMaintenance` (countdown with a notify field). Each has a title, a description and retry and home actions.

**How it is built.** Plain React with theme tokens and the dependency-free animated icons, with no animation library. Content arrives with the blur-in sequence, the tabs use the shared sliding pill, and loops run only while on screen. Motion stops under `prefers-reduced-motion`. Only the Terminal, Status Board and Maintenance draw a card; Unplugged sits on your page background.

**When to use it.** Use one for an app's error boundary, a 500 page, an incident page or a maintenance window, where a plain "something went wrong" wastes the moment. It is the 500 counterpart of [Not Found](https://avaraui.com/docs/nextjs/not-found).

## For AI agents

**When to use**

- A root error boundary (`error.tsx`, `global-error.tsx` or your router's equivalent), a 500 page, an incident page or a maintenance page
- A screen that lets engineers copy a stack trace and an incident id

**When not to use**

- A missing page (404): use [Not Found](https://avaraui.com/docs/nextjs/not-found)
- A small inline failure message: use [Alert](https://avaraui.com/docs/nextjs/alert)

**Agent notes**

- Four items: ask the user which design they want, then install only that one. Each is a named export of `@/components/custom/blocks/Error<Design>Block`: `ErrorTerminal`, `ErrorUnplugged`, `ErrorStatusBoard`, `ErrorMaintenance`.
- Wire `onRetry` to your boundary's `reset` and `onHome` to your navigation. Pass the real digest as `errorId`; the Terminal also takes the stack as `errorDetails`.
- The designs read different props: see the tables below. The old `error` wrapper and its `variant` prop no longer exist.

**Ask before you pick.** This page has 4 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 4 options as live previews: https://avaraui.com/view/error

**When to use it.** Full-page error screens for root error boundaries, 500 pages, incident pages and maintenance windows.

**Gotchas:**

- Each design is its own item (`error-terminal`, `error-unplugged`, `error-status-board`, `error-maintenance`): install only the one the user picks.
- The old `error` wrapper and the radar, pipeline, glitch and prismatic items are gone. Replace them with one of the four.

### The 4 variants

1. **Diagnostic Terminal** (`terminal`): A soft console card with Trace, Request and Runtime tabs, copy and a glowing status chip.
   - Live: https://avaraui.com/view/error/terminal
   - Best for: developer tools, internal dashboards and root error boundaries that should show a stack trace
   - Avoid if: end users should not see technical detail
   - Traits: stack trace tabs, copy trace, incident id, sliding pill tabs
   - Install: `npx shadcn@latest add @avara-ui/error-terminal`
   - Docs: https://avaraui.com/docs/nextjs/error#error-terminal-diagnostic-console
2. **Incident Status Board** (`status-board`): An incident card with service health rows, 30-day bars and an update timeline.
   - Live: https://avaraui.com/view/error/status-board
   - Best for: platforms and APIs that publish status and want a 503 page that explains what is down
   - Avoid if: you have no per-service health data
   - Traits: service health, uptime bars, incident timeline, sliding pill tabs
   - Install: `npx shadcn@latest add @avara-ui/error-status-board`
   - Docs: https://avaraui.com/docs/nextjs/error#error-status-board-incident-page
3. **Unplugged Illustration** (`unplugged`): An animated cable-and-socket illustration over a soft giant status number.
   - Live: https://avaraui.com/view/error/unplugged
   - Best for: consumer and SaaS apps that want a friendly, calm 500 page
   - Avoid if: you want to show a stack trace or service health
   - Traits: illustration, no card surface, reference id copy, centered
   - Install: `npx shadcn@latest add @avara-ui/error-unplugged`
   - Docs: https://avaraui.com/docs/nextjs/error#error-unplugged-friendly-500-page
4. **Maintenance Countdown** (`maintenance`): A live countdown, an animated server rack and a notify-me email field.
   - Live: https://avaraui.com/view/error/maintenance
   - Best for: planned downtime, migrations and 503 pages with a known return time
   - Avoid if: the outage is unplanned with no return time
   - Traits: live countdown, email capture, server rack illustration, two-column
   - Install: `npx shadcn@latest add @avara-ui/error-maintenance`
   - Docs: https://avaraui.com/docs/nextjs/error#error-maintenance-planned-downtime

## Props Reference

All four share `title`, `description`, `errorId`, `onRetry`, `onHome`, `onSupport` and `className`, and spread the rest onto the `<section>`.

### Shared props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | per design | The heading. |
| `description` | `string` | per design | The message under the heading. |
| `errorId` | `string` | `"ERR_0x9481FA"` | Digest or incident id. `"INC-2048"` on the Status Board. |
| `onRetry` | `() => void` | none | Called by the primary button, which shows a retrying state for about a second. |
| `onHome` | `() => void` | none | Shows the home button when set. Not used by Maintenance. |
| `onSupport` | `() => void` | none | Shows the support link when set (Subscribe to updates on the Status Board). Not used by Maintenance. |

### ErrorTerminal

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `errorCode` | `string` | `"500"` | The status in the chip and on the Request tab. |
| `errorDetails` | `string` | sample trace | The text of the Trace tab. |

### ErrorUnplugged

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `errorCode` | `string` | `"500"` | The number behind the illustration and in the chip. |

### ErrorStatusBoard

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `services` | `ServiceStatusItem[]` | four sample services | Name, status (`operational`, `degraded`, `outage`) and optional latency. |
| `updates` | `IncidentUpdate[]` | four sample updates | Time, label and state (`done`, `current`, `next`), oldest first. |

### ErrorMaintenance

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `errorCode` | `string` | `"503"` | The status in the chip. |
| `resumeAt` | `Date \| number \| string` | 47 minutes from mount | When the service is back. The countdown shows `--` until the page has mounted. |
| `onNotify` | `(email: string) => void \| Promise<void>` | none | Receives the visitor's email. The confirmation shows once it settles. |

## Works with other components

- Use [Not Found](https://avaraui.com/docs/nextjs/not-found) for missing routes, so errors and 404s match.
- Show smaller failures inline with [Alert](https://avaraui.com/docs/nextjs/alert) or [Toast](https://avaraui.com/docs/nextjs/toast).
- Link back to your [Navbar](https://avaraui.com/docs/nextjs/navbar) layout through `onHome`.

## Which error design should I pick?

Use the terminal when engineers read the page, the status board when you can say which service failed, unplugged for a calm customer-facing 500, and maintenance when you know when you will be back. Each is its own item, so you install only the one you use.

## How do I hook it to my error boundary?

Pass your boundary's `reset` function as `onRetry` and a navigation callback as `onHome`. Pass `error.digest` as `errorId`, and on the terminal `error.stack` as `errorDetails`.

## Does the copy button work in every browser?

It uses `navigator.clipboard`, which needs a secure context (HTTPS or localhost). Without it the button does nothing.

## Why does the maintenance countdown show dashes first?

The remaining time is computed after the page mounts, so the server render and the browser never disagree about "now". The numbers appear on the first tick.

## Does it respect reduced motion?

Yes. The arrival, the drifting glow, the plug and the rack lights are skipped under `prefers-reduced-motion: reduce`, and the end state shows.

---

Live previews and every example: https://avaraui.com/docs/nextjs/error
