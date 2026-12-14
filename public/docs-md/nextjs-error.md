---
title: "Shadcn Error Page"
description: "A full-page error section in a terminal style, built for Next.js error.tsx and global-error.tsx boundaries and for maintenance pages. Free shadcn/ui Error Page."
url: https://avaraui.com/docs/nextjs/error
---

# Shadcn Error Page

A full-page error section in five designs, for error boundaries and maintenance pages.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/error.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/error
```

### Modern Animated Orbital Pulse

An ultra-modern, interactive glassmorphic error canvas featuring concentric counter-rotating orbital rings, sweeping radar beam, live micro-service health monitors, and interactive stacktrace diagnostics.

- `variant="modern-animated"` activates the modern animated orbital radar layout with glassmorphic cards and live telemetry.
- `errorCode="500"` displays the error status code or exception type.
- `errorId="ERR_0x9481FA"` unique incident trace ID for diagnostic triage.

```tsx
"use client";

import { useEffect } from "react";
import ErrorSection from "@/components/custom/blocks/ErrorBlock";

export default function ModernErrorPage({
  error,
  reset,
}: {
  error?: Error & { digest?: string };
  reset?: () => void;
}) {
  useEffect(() => {
    if (error) console.error(error);
  }, [error]);

  return (
    <ErrorSection
      variant="modern-animated"
      errorCode="500"
      title="UNEXPECTED SYSTEM ANOMALY"
      description={
        error?.message ||
        "An unhandled runtime disruption interrupted the telemetry pipeline. Critical memory states were safely captured for telemetry diagnostics."
      }
      errorId={error?.digest || "ERR_0x9481FA"}
      onRetry={() => (reset ? reset() : window.location.reload())}
      onHome={() => (window.location.href = "/")}
      onSupport={() => window.open("/support", "_blank")}
      className="w-full min-h-[560px] sm:min-h-[640px]"
    />
  );
}
```

### Service Pipeline Topology

An architectural, interactive service topology flow featuring animated SVG signal beams, live node health checks, point-of-failure alert ripple, heartbeat flatline telemetry, and remediation playbook.

- `variant="service-pipeline"` activates the interactive service pipeline topology layout with connected animated node beams and heartbeat monitor.
- `errorCode="500"` displays the error status code or exception type.
- `errorId="ERR_0x9481FA"` unique incident trace ID for diagnostic triage.

```tsx
"use client";

import { useEffect } from "react";
import ErrorSection from "@/components/custom/blocks/ErrorBlock";

export default function PipelineErrorPage({
  error,
  reset,
}: {
  error?: Error & { digest?: string };
  reset?: () => void;
}) {
  useEffect(() => {
    if (error) console.error(error);
  }, [error]);

  return (
    <ErrorSection
      variant="service-pipeline"
      errorCode="500"
      title="SERVICE PIPELINE INTERRUPTED"
      description={
        error?.message ||
        "A critical downstream node failed during request execution. The pipeline halted safely to isolate fault propagation."
      }
      errorId={error?.digest || "ERR_0x9481FA"}
      onRetry={() => (reset ? reset() : window.location.reload())}
      onHome={() => (window.location.href = "/")}
      onSupport={() => window.open("/support", "_blank")}
      className="w-full min-h-[560px] sm:min-h-[640px]"
    />
  );
}
```

### Quantum Glitch Bento HUD

A high-tech command center HUD featuring multi-layer chromatic aberration glitch typography, live crash vitals progress telemetry, interactive memory segment hex dump, and collapsible diagnostic drawer.

- `variant="quantum-glitch"` activates the 2-column bento command center HUD with chromatic glitch effect and system vitals telemetry.
- `errorCode="500"` displays the error status code or exception type.
- `errorId="ERR_0x9481FA"` unique incident trace ID for diagnostic triage.

```tsx
"use client";

import { useEffect } from "react";
import ErrorSection from "@/components/custom/blocks/ErrorBlock";

export default function GlitchErrorPage({
  error,
  reset,
}: {
  error?: Error & { digest?: string };
  reset?: () => void;
}) {
  useEffect(() => {
    if (error) console.error(error);
  }, [error]);

  return (
    <ErrorSection
      variant="quantum-glitch"
      errorCode="500"
      title="KERNEL EXECUTION ANOMALY"
      description={
        error?.message ||
        "High-priority execution thread encountered an unrecoverable kernel panic. Isolation protocols engaged to preserve system integrity."
      }
      errorId={error?.digest || "ERR_0x9481FA"}
      onRetry={() => (reset ? reset() : window.location.reload())}
      onHome={() => (window.location.href = "/")}
      onSupport={() => window.open("/support", "_blank")}
      className="w-full min-h-[560px] sm:min-h-[640px]"
    />
  );
}
```

### Prismatic Aurora Glass

An ultra-clean, elegant glassmorphic error canvas featuring a floating diamond glass crystal, rotating rainbow refraction halo ring, liquid aurora glow, and micro-mesh telemetry pills.

- `variant="prismatic-glass"` activates the prismatic aurora glass layout with spinning refraction halo and floating diamond gem.
- `errorCode="500"` displays the error status code or exception type.
- `errorId="ERR_0x9481FA"` unique incident trace ID for diagnostic triage.

```tsx
"use client";

import { useEffect } from "react";
import ErrorSection from "@/components/custom/blocks/ErrorBlock";

export default function PrismaticErrorPage({
  error,
  reset,
}: {
  error?: Error & { digest?: string };
  reset?: () => void;
}) {
  useEffect(() => {
    if (error) console.error(error);
  }, [error]);

  return (
    <ErrorSection
      variant="prismatic-glass"
      errorCode="500"
      title="UNRESOLVED SYSTEM STATE"
      description={
        error?.message ||
        "A transient disruption fractured the runtime pipeline. Cryptographic memory buffers remain sealed and preserved for triage."
      }
      errorId={error?.digest || "ERR_0x9481FA"}
      onRetry={() => (reset ? reset() : window.location.reload())}
      onHome={() => (window.location.href = "/")}
      onSupport={() => window.open("/support", "_blank")}
      className="w-full min-h-[560px] sm:min-h-[640px]"
    />
  );
}
```

## About Shadcn Error Page

**What it is.** `ErrorSection` is a full-page error screen with five designs chosen by `variant`: a cyberpunk `terminal`, a `modern-animated` orbital radar, a `service-pipeline` topology, a `quantum-glitch` bento HUD and a `prismatic-glass` aurora. Each shows an error code, a title, a description, a stack trace with one-click copy, and retry and home actions.

**How it is built.** Plain React and CSS keyframes with theme tokens and `lucide-react` icons, and no animation library. The CSS motion is switched off under `prefers-reduced-motion`. Pass `onRetry` and `onHome` for the buttons, and `errorId`, `errorDetails` and `services` for the diagnostic content.

**When to use it.** Use it for an app's error boundary, a 500 page or a maintenance page, where a plain "something went wrong" would waste the moment. It is the 500 counterpart of [Not Found](https://avaraui.com/docs/nextjs/not-found).

## For AI agents

**When to use**

- A root error boundary (`error.tsx`, `global-error.tsx` or your router's equivalent), a 500 page or a maintenance page
- A screen that lets engineers copy a stack trace and an incident id

**When not to use**

- A missing page (404): use [Not Found](https://avaraui.com/docs/nextjs/not-found)
- A small inline failure message: use [Alert](https://avaraui.com/docs/nextjs/alert)

**Agent notes**

- Import `{ ErrorSection }` from `@/components/custom/blocks/ErrorBlock`. It is one registry item; pick the design with `variant` and ask the user which one first.
- Wire `onRetry` to your boundary's `reset` and `onHome` to your navigation. Pass the real error text as `errorDetails` and an incident id as `errorId`.
- `services` takes `ServiceStatusItem[]` for the pipeline design.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/error

**When to use it.** Error page sections for root application error boundaries, Next.js error.tsx, and system failure screens.

**Gotchas:**

- Install `error` once; choose between the cyberpunk terminal, modern orbital pulse, service pipeline topology, quantum glitch bento HUD, and prismatic aurora glass via `variant`.

### The 5 variants

1. **Cyberpunk Terminal** (`terminal`): Full-width futuristic telemetry enclosure with Mac window indicators, crash icon, and technical trace console.
   - Live: https://avaraui.com/view/error/terminal
   - Best for: developer platforms, cyber/tech apps, and root error boundaries needing technical telemetry
   - Avoid if: you want a soft, minimalist, or non-technical presentation
   - Traits: terminal chrome, stacktrace console, incident hash copy
   - Install: `npx shadcn@latest add @avara-ui/error`
   - Docs: https://avaraui.com/docs/nextjs/error#cyberpunk-terminal-section
2. **Quantum Glitch Bento HUD** (`quantum-glitch`): High-tech command center HUD featuring chromatic aberration glitch typography, live crash vitals, and memory hex dump.
   - Live: https://avaraui.com/view/error/quantum-glitch
   - Best for: cutting-edge developer tools, AI platforms, cloud infrastructure, and cyber-tech applications
   - Avoid if: you prefer an orbital circular radar or simple terminal console
   - Traits: chromatic glitch typography, system vitals telemetry, memory hex dump, bento HUD layout
   - Install: `npx shadcn@latest add @avara-ui/error`
   - Set these props: `{"variant":"quantum-glitch"}`
   - Docs: https://avaraui.com/docs/nextjs/error#quantum-glitch-bento-hud
3. **Modern Animated Pulse** (`modern-animated`): Ultra-modern animated orbital radar with counter-rotating rings, sweeping radar, and micro-health monitors.
   - Live: https://avaraui.com/view/error/modern-animated
   - Best for: SaaS platforms, modern web apps, and polished production error boundaries
   - Avoid if: you prefer dense terminal console output over clean visual aesthetics
   - Traits: animated orbital rings, conic radar sweep, micro-service monitors, expandable trace drawer
   - Install: `npx shadcn@latest add @avara-ui/error`
   - Set these props: `{"variant":"modern-animated"}`
   - Docs: https://avaraui.com/docs/nextjs/error#modern-animated-orbital-pulse
4. **Service Pipeline Topology** (`service-pipeline`): Interactive animated network topology and pipeline failure state with live heartbeat flatline and remediation playbook.
   - Live: https://avaraui.com/view/error/service-pipeline
   - Best for: cloud platforms, API services, microservices architecture, and DevOps developer portals
   - Avoid if: you prefer a dense terminal console or circular radar over topology flows
   - Traits: animated topology flow, heartbeat flatline, remediation playbook, pipeline telemetry
   - Install: `npx shadcn@latest add @avara-ui/error`
   - Set these props: `{"variant":"service-pipeline"}`
   - Docs: https://avaraui.com/docs/nextjs/error#service-pipeline-topology
5. **Prismatic Aurora Glass** (`prismatic-glass`): Glassmorphic floating crystal with spinning rainbow refraction halo, liquid aurora glow, and micro-mesh status pills.
   - Live: https://avaraui.com/view/error/prismatic-glass
   - Best for: modern SaaS, design-led web apps, AI studios, and consumer platforms needing an elegant aesthetic
   - Avoid if: you prefer dense terminal code blocks or raw cyberpunk command lines
   - Traits: prismatic halo spin, floating diamond glass, liquid aurora glow, gradient code typography
   - Install: `npx shadcn@latest add @avara-ui/error`
   - Set these props: `{"variant":"prismatic-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/error#prismatic-aurora-glass

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"terminal" \| "modern-animated" \| "service-pipeline" \| "quantum-glitch" \| "prismatic-glass"` | `"terminal"` | Visual layout variant: `"terminal"` for the cyberpunk diagnostic enclosure, `"modern-animated"` for orbital radar, `"service-pipeline"` for service topology flow, `"quantum-glitch"` for chromatic glitch HUD, or `"prismatic-glass"` for prismatic aurora crystal. |
| `errorCode` | `string` | `"500"` | Primary error code or HTTP status string displayed on the status telemetry badge. |
| `title` | `string` | `"SYSTEM RUNTIME EXCEPTION"` | Primary uppercase diagnostic heading. |
| `description` | `string` | `"Critical process halted..."` | User-friendly explanatory message explaining why execution was suspended. |
| `errorId` | `string` | `"ERR_0x9481FA"` | Unique incident trace or digest identifier for diagnostics. |
| `errorDetails` | `string` | `sample stacktrace` | Raw stacktrace or diagnostic technical dump rendered inside the expandable code console. |
| `services` | `ServiceStatusItem[]` | `default telemetry array` | Custom micro-service health items (name, status, latency) displayed on the live telemetry cards in the modern variant. |
| `onRetry` | `() => void` | `undefined` | Callback invoked when user clicks the "Reboot System" or "Attempt Auto-Recovery" action button. |
| `onHome` | `() => void` | `undefined` | Callback invoked when user clicks the "Return Home" action button. |
| `onSupport` | `() => void` | `undefined` | Callback invoked when user clicks the "Contact Escalation Team" link. |
| `className` | `string` | `""` | Custom Tailwind CSS class overrides for the container section. |

## Works with other components

- Use [Not Found](https://avaraui.com/docs/nextjs/not-found) for missing routes, so errors and 404s match.
- Show smaller failures inline with [Alert](https://avaraui.com/docs/nextjs/alert) or [Toast](https://avaraui.com/docs/nextjs/toast).
- Link back to your [Navbar](https://avaraui.com/docs/nextjs/navbar) layout through `onHome`.

## Which error design should I pick?

Use `terminal` for developer tools, `service-pipeline` when you can show which service failed, `quantum-glitch` for a loud HUD, `modern-animated` for a calm radar and `prismatic-glass` for a soft consumer look. All five are the one `error` item.

## How do I hook it to my error boundary?

Pass your boundary's `reset` function as `onRetry` and a navigation callback as `onHome`. Set `errorDetails` to the message or stack trace and `errorId` to the digest.

## Does the copy button work in every browser?

It writes the error id and details with `navigator.clipboard`, which needs a secure context (HTTPS or localhost).

## Does it respect reduced motion?

Yes. The shipped CSS animations are turned off under `prefers-reduced-motion: reduce`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/error
