"use client";

import { REGISTRY_ADD_ARGS } from "@/lib/registry";
import { CodeBlock } from "@/components/custom/blocks/CodeBlock";

const html = `<main class="app" id="app">
  <section class="card">
    <header class="card-header">
      <h2 class="title">Project Alpha</h2>
      <span class="badge">v2.4.1</span>
    </header>
    <p class="description">
      Deploy your applications to the edge in milliseconds.
    </p>
    <button class="btn" onclick="deploy()">Deploy now</button>
  </section>
</main>`;

const css = `:root {
  --primary: #6366f1;
  --surface: rgba(255, 255, 255, 0.1);
}

.card {
  background: var(--surface);
  backdrop-filter: blur(12px);
  border-radius: 16px;
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
}

.btn:hover {
  transform: translateY(-1px);
  transition: transform 300ms ease;
}`;

const tsx = `import { useEffect, useState } from "react";

interface SystemMetrics {
  ping: number;
  load: number;
}

export function SystemStatus({ serverName }: { serverName: string }) {
  const [metrics, setMetrics] = useState<SystemMetrics>({ ping: 45, load: 2.1 });

  useEffect(() => {
    // Simulate real-time monitoring data
    const interval = setInterval(() => {
      setMetrics({
        ping: Math.floor(Math.random() * 20) + 30,
        load: Number((Math.random() * 3 + 1).toFixed(2)),
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl bg-card p-6">
      <h3 className="text-xl font-semibold">{serverName}</h3>
      <p className="text-sm text-muted-foreground">
        {metrics.ping}ms ping, {metrics.load}% load
      </p>
    </div>
  );
}`;

const shell = `# Create the app
npx create-next-app@latest my-app --typescript --tailwind
cd my-app

# Add the component and start the dev server
npx shadcn@latest ${REGISTRY_ADD_ARGS}
npm run dev`;

const diff = `export function getGreeting(name: string) {
  const hour = new Date().getHours();
  return "Hello, " + name;
  const part = hour < 12 ? "morning" : "evening";
  return "Good " + part + ", " + name;
}`;

export default function CodeBlockDemo({
  example = "default",
}: {
  example?: "default" | "tabs" | "install" | "diff" | "shell";
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl lg:p-4">
        {example === "default" && (
          <CodeBlock code={tsx} language="tsx" fileName="SystemStatus.tsx" />
        )}
        {example === "shell" && (
          <CodeBlock code={shell} language="bash" fileName="Terminal" />
        )}
        {example === "tabs" && (
          <CodeBlock
            tabs={[
              { code: html, language: "html", fileName: "index.html" },
              { code: css, language: "css", fileName: "style.css" },
              { code: tsx, language: "tsx", fileName: "SystemStatus.tsx" },
            ]}
          />
        )}
        {example === "install" && (
          <CodeBlock
            language="bash"
            tabs={[
              { label: "npm", code: "npm install gsap" },
              { label: "pnpm", code: "pnpm add gsap" },
              { label: "yarn", code: "yarn add gsap" },
              { label: "bun", code: "bun add gsap" },
            ]}
          />
        )}
        {example === "diff" && (
          <CodeBlock
            code={diff}
            language="ts"
            fileName="greeting.ts"
            marks={{ 3: "remove", 4: "add", 5: "add", 2: "focus" }}
          />
        )}
      </div>
    </div>
  );
}
