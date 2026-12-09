"use client";

import {
  TerminalBlock,
  type TerminalColor,
  type TerminalTab,
} from "@/components/custom/blocks/TerminalBlock";

/**
 * Every branch below renders exactly what the matching usage snippet on
 * docs/[framework]/terminal/page.mdx prints: same strings, same props, same
 * wrapper. Copying the usage reproduces the preview.
 */

const installOutput = `✓ Checking registry.
✓ Installing dependencies.
✓ Created 1 file:
  - components/ui/button.tsx`;

const installTabs: TerminalTab[] = [
  { label: "npm", code: `$ npx shadcn@latest add button\n${installOutput}` },
  { label: "pnpm", code: `$ pnpm dlx shadcn@latest add button\n${installOutput}` },
  { label: "yarn", code: `$ yarn dlx shadcn@latest add button\n${installOutput}` },
  { label: "bun", code: `$ bunx --bun shadcn@latest add button\n${installOutput}` },
];

const devSession = `$ git clone https://github.com/acme/storefront.git
$ cd storefront && pnpm install
✓ Packages: +412
✓ Done in 3.4s
$ pnpm dev
▲ Next.js 15.3.0
- Local: http://localhost:3000
✓ Ready in 1.2s`;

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

const fileTabs: TerminalTab[] = [
  { label: "route.ts", code: routeSource, language: "ts", filename: "app/api/subscribe/route.ts" },
  { label: "curl", code: curlSource, language: "bash", filename: "request" },
];

const dockerSession = `$ docker build -t acme/api:latest .
✓ Built acme/api:latest
$ docker run -d -p 8080:8080 acme/api:latest
✓ Container 7f3c9a2 is running`;

const pythonSource = `import httpx

def fetch(url: str) -> dict:
    response = httpx.get(url, timeout=10)
    response.raise_for_status()
    return response.json()

if __name__ == "__main__":
    print(fetch("https://api.example.com/status"))`;

export type TerminalExample = "install" | "session" | "files" | "glass" | "minimal" | "bare";

export default function TerminalDemo({
  example = "install",
  color = "primary",
}: {
  example?: TerminalExample;
  color?: TerminalColor;
}) {
  if (example === "session") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-2xl p-4 sm:p-6 md:p-8">
          <TerminalBlock code={devSession} filename="~/storefront" typing color={color} />
        </div>
      </div>
    );
  }

  if (example === "files") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-2xl p-4 sm:p-6 md:p-8">
          <TerminalBlock tabs={fileTabs} color={color} />
        </div>
      </div>
    );
  }

  if (example === "glass") {
    return (
      // Backdrop-blurred chrome: put it over a full-bleed photo.
      <div className="-mx-4 -my-6 flex min-h-[420px] w-[calc(100%+2rem)] items-center bg-cover bg-center px-4 py-6 sm:px-10" style={{ backgroundImage: "url(https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=80)" }}>
        <TerminalBlock
          code={dockerSession}
          filename="deploy"
          variant="glass"
          color={color}
          className="mx-auto max-w-xl"
        />
      </div>
    );
  }

  if (example === "minimal") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
          <TerminalBlock code="$ pnpm add zod @hookform/resolvers" variant="minimal" color={color} />
        </div>
      </div>
    );
  }

  if (example === "bare") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-2xl p-4 sm:p-6 md:p-8">
          <TerminalBlock code={pythonSource} language="python" filename="status.py" copyable={false} color={color} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-2xl p-4 sm:p-6 md:p-8">
        <TerminalBlock tabs={installTabs} language="bash" color={color} />
      </div>
    </div>
  );
}
