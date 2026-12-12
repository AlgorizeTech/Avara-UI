---
title: "Terminal Snippet"
description: "Shadcn Terminal Snippet. A dependency-free terminal window in the macOS style for code in any language, in glass and minimal styles."
url: https://avaraui.com/docs/nextjs/terminal
---

# Terminal Snippet

A calm, animated terminal window for install commands, dev sessions and short code samples. Tabs slide, lines blur in, and commands can type themselves out.

Pass a `code` string, or a list of `tabs`, and the block handles the header, the prompt, the highlighting and the copy button.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/terminal.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/terminal
```

## Install tabs

One command per package manager behind a sliding pill. Copy takes only the command, never the output.

- Pass `tabs` to switch between snippets; each tab can set its own `language` and `filename`.

```tsx
import { TerminalBlock, type TerminalTab } from "@/components/custom/blocks/TerminalBlock";

const installOutput = `✓ Checking registry.
✓ Installing dependencies.
✓ Created 1 file:
  - components/ui/button.tsx`;

const tabs: TerminalTab[] = [
  { label: "npm", code: `$ npx shadcn@latest add button\n${installOutput}` },
  { label: "pnpm", code: `$ pnpm dlx shadcn@latest add button\n${installOutput}` },
  { label: "yarn", code: `$ yarn dlx shadcn@latest add button\n${installOutput}` },
  { label: "bun", code: `$ bunx --bun shadcn@latest add button\n${installOutput}` },
];

export default function InstallCommand() {
  return <TerminalBlock tabs={tabs} language="bash" />;
}
```

## Live session

Commands type out, output blurs in, and the replay button runs it again.

- Set `typing` and start commands with `$ `. Other lines are output; `✓` lines turn green.

```tsx
import { TerminalBlock } from "@/components/custom/blocks/TerminalBlock";

const session = `$ git clone https://github.com/acme/storefront.git
$ cd storefront && pnpm install
✓ Packages: +412
✓ Done in 3.4s
$ pnpm dev
▲ Next.js 15.3.0
- Local: http://localhost:3000
✓ Ready in 1.2s`;

export default function DevSession() {
  // Lines starting with "$ " are typed out; everything else is their output.
  return <TerminalBlock code={session} filename="~/storefront" typing />;
}
```

## File tabs

A route handler and the curl call that hits it, with highlighted code and line numbers.

- `filename` on a tab replaces the language chip in the header.

```tsx
import { TerminalBlock, type TerminalTab } from "@/components/custom/blocks/TerminalBlock";

const routeSource = `import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { email } = await request.json();

  if (!email) {
    return NextResponse.json({ error: "Email is required" }, { status: 400 });
  }

  // Save the subscriber, then confirm.
  return NextResponse.json({ ok: true }, { status: 201 });
}`;

const curlSource = `$ curl -X POST http://localhost:3000/api/subscribe \\
    -H "Content-Type: application/json" \\
    -d '{"email":"ada@example.com"}'
{"ok":true}`;

const tabs: TerminalTab[] = [
  { label: "route.ts", code: routeSource, language: "ts", filename: "app/api/subscribe/route.ts" },
  { label: "curl", code: curlSource, language: "bash", filename: "request" },
];

export default function ApiRoute() {
  return <TerminalBlock tabs={tabs} />;
}
```

## Glass

- Set `variant="glass"` to blur the photo or gradient behind the window.

```tsx
import { TerminalBlock } from "@/components/custom/blocks/TerminalBlock";

const session = `$ docker build -t acme/api:latest .
✓ Built acme/api:latest
$ docker run -d -p 8080:8080 acme/api:latest
✓ Container 7f3c9a2 is running`;

export default function GlassTerminal() {
  return (
    // Backdrop-blurred chrome: put it over a photo.
    <div
      className="-mx-4 -my-6 flex min-h-[420px] w-[calc(100%+2rem)] items-center bg-cover bg-center px-4 py-6 sm:px-10"
      style={{ backgroundImage: "url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80)" }}
    >
      <TerminalBlock
        code={session}
        filename="deploy"
        variant="glass"
        className="mx-auto max-w-xl"
      />
    </div>
  );
}
```

## Minimal

- Set `variant="minimal"` to drop the header and keep a white card with the command and a soft gray copy button.

```tsx
import { TerminalBlock } from "@/components/custom/blocks/TerminalBlock";

export default function InlineCommand() {
  // No header: just the command and a copy button.
  return <TerminalBlock code="$ pnpm add zod @hookform/resolvers" variant="minimal" />;
}
```

## Read-only code

- `copyable={false}` removes the copy button and keeps the header; code languages get line numbers.

```tsx
import { TerminalBlock } from "@/components/custom/blocks/TerminalBlock";

const source = `import httpx

def fetch(url: str) -> dict:
    response = httpx.get(url, timeout=10)
    response.raise_for_status()
    return response.json()

if __name__ == "__main__":
    print(fetch("https://api.example.com/status"))`;

export default function BareSnippet() {
  // No copy button: a read-only block with line numbers.
  return <TerminalBlock code={source} language="python" filename="status.py" copyable={false} />;
}
```

## About Terminal Snippet

**What it is.** **Terminal Snippet** (`TerminalBlock`) is a terminal and code window in three looks (`"default"`, `"glass"`, `"minimal"`), with sliding-pill tabs, a prompt-aware copy button and an optional typing animation.

**How it is built.** Mac-style red, yellow and green dots sit in the header. Dependency-free: a built-in tokenizer highlights shell and common code, motion runs on the Web Animations API, and every colour is a theme token except the accent, which `color` sets. Lines starting with `$ ` are commands and the rest is output. Reduced motion shows the finished state at once.

**When to use it.** Use it for install commands per package manager, dev-server sessions and API request and response pairs. It stays readable down to phone width: type shrinks and long lines scroll inside the window.

## For AI agents

**When to use**

- Install commands with npm, pnpm, yarn and bun tabs
- A shell session (commands plus output) on a landing page or in docs
- A route file and the curl call that hits it, as two tabs

**When not to use**

- Syntax-highlighted source with many files: use [Code Block](https://avaraui.com/docs/reactjs/code-block)
- An interactive request builder: use [API Playground](https://avaraui.com/docs/reactjs/api-playground)

**Agent notes**

- Import `TerminalBlock` and, for tabs, the `TerminalTab` type from `@/components/custom/blocks/TerminalBlock`.
- Start command lines with `$ `; copy then takes only the commands. A shell snippet with no `$` is treated as a list of commands.
- Pass either `code` or `tabs` (`{ label, code, language?, filename? }[]`). Add `typing` for a self-playing session.
- The block has three looks. Ask the user which one they want: `default`, `glass` (over imagery) or `minimal` (no header).

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/terminal

**When to use it.** A dependency-free terminal window for showing code, with sliding-pill tabs, a prompt-aware copy button and an optional typing animation, in three looks: the default, frosted glass and a stripped-down minimal one.

**Gotchas:**

- All three are looks of the one `terminal` item: install it once and set `variant` from the index.
- The language, the filename label, the header controls and the copy button are props on any look; the block ships no heavyweight syntax highlighter.

### The 3 variants

1. **Default** (`default`): The standard window: a soft tray with a header chip, tabs and a copy button.
   - Live: https://avaraui.com/view/terminal/default
   - Best for: docs, portfolios and blog posts that show commands or code
   - Avoid if: you want the code on its own, without window chrome
   - Traits: header chip, tabs, copy button
   - Install: `npx shadcn@latest add @avara-ui/terminal`
   - Docs: https://avaraui.com/docs/nextjs/terminal#install-tabs
2. **Glass** (`glass`): The window blurs whatever sits behind it.
   - Live: https://avaraui.com/view/terminal/glass
   - Best for: a terminal over a photo or gradient
   - Avoid if: the background is plain, since there is nothing to blur
   - Traits: backdrop blur
   - Install: `npx shadcn@latest add @avara-ui/terminal`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/terminal#glass
3. **Minimal** (`minimal`): No header: the command or code and a copy button.
   - Live: https://avaraui.com/view/terminal/minimal
   - Best for: a snippet that should sit quietly inside prose
   - Avoid if: you want it to read clearly as a terminal window
   - Traits: code only
   - Install: `npx shadcn@latest add @avara-ui/terminal`
   - Set these props: `{"variant":"minimal"}`
   - Docs: https://avaraui.com/docs/nextjs/terminal#minimal

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `code` | `string` | `""` | The snippet. Ignored when `tabs` is set. |
| `tabs` | `{ label; code; language?; filename? }[]` | `undefined` | Several snippets behind one sliding-pill tab bar. |
| `language` | `string` | `"bash"` | Shell languages show prompts and output; any other string is highlighted as code with line numbers. |
| `filename` | `string` | `undefined` | Label in the header chip. Falls back to the language. |
| `typing` | `boolean` | `false` | Types out the commands, then shows their output. Adds a replay button. |
| `copyable` | `boolean` | `true` | Shows the copy button. |
| `variant` | `"default" \| "glass" \| "minimal"` | `"default"` | Surface of the window. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Accent for the prompt, flags, keywords and caret. Any other string is used as a CSS colour. |

## Works with other components

- [Code Block](https://avaraui.com/docs/reactjs/code-block) for multi-file source with full syntax highlighting.
- [Copy Button](https://avaraui.com/docs/reactjs/copy-button) for a lighter inline command with a copy action.
- [API Playground](https://avaraui.com/docs/reactjs/api-playground) to let readers run the request instead of reading it.

## What does the copy button copy?

For a session it copies only the lines that start with `$ `, with the prompt removed, so pasting into a shell never runs your output. For code it copies the whole snippet.

## How do I add npm, pnpm, yarn and bun tabs?

Pass `tabs` with one `{ label, code }` per package manager. The active tab slides under a single pill, and the lines blur in again on each switch.

## How does the typing animation work?

Set `typing`. Each `$ ` command types out at about 38 characters a second, its output lines blur in after it, and a replay button appears in the header. It starts when the window scrolls into view, and `prefers-reduced-motion` shows the finished session at once.

## Which languages get highlighting?

Shell languages (`bash`, `sh`, `zsh`, `powershell` and similar) get prompt, binary, flag and string colours. Any other language string gets a small keyword, string, number and comment tokenizer with line numbers. It is not Shiki, so use Code Block for full grammars.

## How do I change the look and accent colour?

Set `variant` to `"default"`, `"glass"` or `"minimal"`, and `color` to a preset name or any CSS colour. The accent paints the prompt, flags, keywords and caret.

---

Live previews and every example: https://avaraui.com/docs/nextjs/terminal
