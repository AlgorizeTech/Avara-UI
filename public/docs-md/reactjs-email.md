---
title: "Shadcn Email (moved to Mailbox)"
description: "An interactive email client dashboard in default, minimal, glass and liquid-glass styles. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/email
---

# Shadcn Email (moved to Mailbox)

The Email dashboard and its `default`, `minimal`, `glass` and `liquid-glass` variants were replaced by [Mailbox](https://avaraui.com/docs/reactjs/mailbox): one calm, animated mail client with folders, labels, hover actions, keyboard shortcuts, undo and a compose dialog.

## What changed

- The component is now `Mailbox` from `@/components/custom/blocks/MailboxBlock`, with `initialMessages` instead of `initialEmails`. `unread` replaces `isRead` (inverted), `starred` replaces `isStarred`, and labels take a `tone` instead of class strings.
- There are no variants and no `color` prop: it follows your theme tokens.
- The `email` item still installs and still exports `EmailApp`, which maps the old data onto `Mailbox` and ignores `variant` and `color`. It is deprecated and will be removed in a later release.

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/email.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/email
```

---

Live previews and every example: https://avaraui.com/docs/nextjs/email
