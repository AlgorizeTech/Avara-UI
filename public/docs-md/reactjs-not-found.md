---
title: "Shadcn 404 Page"
description: "A full-page 404 section with a radial glow, a masked grid backdrop, an animated compass and customisable shortcut links. Free shadcn/ui 404 Page."
url: https://avaraui.com/docs/nextjs/not-found
---

# Shadcn 404 Page

A full-page 404 section in six designs, with a shortcuts list.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/not-found.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/not-found
```

### Architectural CAD Blueprint 404 (Zero Shadow)

- `variant="animated-beam-border"` activates zero-shadow architectural modular CAD blueprint layout with clean modular grid division and precision drafting details.
- `code="404"` monumental typographic drafting display with drafting ticks ruler bar and protocol telemetry spec.
- `showShortcuts=true` displays tactical navigation directory with pure white icon hover transitions.

```tsx
import { useState } from "react";
import { NotFoundSection } from "@/components/custom/blocks/NotFoundBlock";
import { Activity, BookOpen, LayoutGrid, Sparkles } from "lucide-react";

export default function NotFound() {
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2500);
  };

  const shortcuts = [
      {
        label: "All Components",
        href: "#",
        icon: <LayoutGrid className="h-4 w-4" />,
        onClick: () => showNotice("Shortcut clicked: All Components"),
      },
      {
        label: "Installation Guide",
        href: "#",
        icon: <BookOpen className="h-4 w-4" />,
        onClick: () => showNotice("Shortcut clicked: Installation Guide"),
      },
      {
        label: "Templates Library",
        href: "#",
        icon: <Sparkles className="h-4 w-4" />,
        onClick: () => showNotice("Shortcut clicked: Templates Library"),
      },
      {
        label: "Live Changelog",
        href: "#",
        icon: <Activity className="h-4 w-4" />,
        onClick: () => showNotice("Shortcut clicked: Live Changelog"),
      },
    ];

  const primaryAction = {
    label: "Explore Documentation",
    href: "#",
    onClick: () => showNotice(`Action triggered: Explore Documentation`),
  };

  const secondaryAction = {
    label: "Return to Homepage",
    href: "/",
    onClick: () => showNotice(`Action triggered: Return to Homepage`),
  };

  return (
    <div className="relative w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col items-center justify-center overflow-hidden bg-background">
      {notice && (
        <div className="absolute top-6 z-50 text-xs px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono shadow-lg backdrop-blur-md">
          {notice}
        </div>
      )}

      <div className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col">
        <NotFoundSection
          variant="animated-beam-border"
          code="404"
          badge="CAD SPEC // 0x404 ROUTE EXCEPTION"
          title="Lost in the Digital Architecture?"
          description="The requested navigation vector has collapsed or relocated to an unindexed partition. Re-anchor to safety using the architectural directory below."
          showShortcuts={true}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          shortcuts={shortcuts}
          className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch"
        />
      </div>
    </div>
  );
}
```

### Hyperspace 404 Section

- `variant="hyperspace"` classic celestial cosmic grid backdrop with ambient radial glow and rotating compass.
- `code="404"` displays the primary numerical status code with serif typography.
- `badge="Error 404 • Page Not Found"` floating status badge with animated rotating compass icon.

```tsx
import { useState } from "react";
import { NotFoundSection } from "@/components/custom/blocks/NotFoundBlock";
import { BookOpen, LayoutGrid } from "lucide-react";

export default function NotFound() {
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2500);
  };

  const shortcuts = [
      {
        label: "All Components",
        href: "#",
        icon: <LayoutGrid className="h-3.5 w-3.5 shrink-0 text-primary" />,
        onClick: () => showNotice("Shortcut clicked: All Components"),
      },
      {
        label: "Installation",
        href: "#",
        icon: <BookOpen className="h-3.5 w-3.5 shrink-0 text-primary" />,
        onClick: () => showNotice("Shortcut clicked: Installation"),
      },
    ];

  const primaryAction = {
    label: "Explore Documentation",
    href: "#",
    onClick: () => showNotice(`Action triggered: Explore Documentation`),
  };

  const secondaryAction = {
    label: "Back to Home",
    href: "/",
    onClick: () => showNotice(`Action triggered: Back to Home`),
  };

  return (
    <div className="relative w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col items-center justify-center overflow-hidden bg-background">
      {notice && (
        <div className="absolute top-6 z-50 text-xs px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono shadow-lg backdrop-blur-md">
          {notice}
        </div>
      )}

      <div className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col">
        <NotFoundSection
          variant="hyperspace"
          code="404"
          badge="Error 404 • Page Not Found"
          title="Lost in Hyperspace?"
          description="The page you are looking for doesn't exist, was relocated, or is temporarily unavailable in this documentation."
          showShortcuts={true}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          shortcuts={shortcuts}
          className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch"
        />
      </div>
    </div>
  );
}
```

### Quantum Hologram 404 (Advanced Animated)

- `variant="quantum-hologram"` activates 3D gyroscopic orbital singularity with chromatic glitch aberration and quantum radar telemetry.
- `code="404"` tri-layer chromatic glitch headline with audio frequency bars and HUD coordinate brackets.
- `showShortcuts=true` displays holographic trajectory recovery grid with live telemetry nodes and pure white icon hover transitions.

```tsx
import { useState } from "react";
import { NotFoundSection } from "@/components/custom/blocks/NotFoundBlock";
import { Activity, BookOpen, Cpu, LayoutGrid } from "lucide-react";

export default function NotFound() {
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2500);
  };

  const shortcuts = [
      {
        label: "Component Matrix",
        href: "#",
        icon: <LayoutGrid className="h-4 w-4" />,
        onClick: () => showNotice("Shortcut clicked: Component Matrix"),
      },
      {
        label: "System Quickstart",
        href: "#",
        icon: <BookOpen className="h-4 w-4" />,
        onClick: () => showNotice("Shortcut clicked: System Quickstart"),
      },
      {
        label: "Telemetry Hub",
        href: "#",
        icon: <Cpu className="h-4 w-4" />,
        onClick: () => showNotice("Shortcut clicked: Telemetry Hub"),
      },
      {
        label: "Live Changelog",
        href: "#",
        icon: <Activity className="h-4 w-4" />,
        onClick: () => showNotice("Shortcut clicked: Live Changelog"),
      },
    ];

  const primaryAction = {
    label: "Re-anchor to Orbit",
    href: "#",
    onClick: () => showNotice(`Action triggered: Re-anchor to Orbit`),
  };

  const secondaryAction = {
    label: "Return to Base",
    href: "/",
    onClick: () => showNotice(`Action triggered: Return to Base`),
  };

  return (
    <div className="relative w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col items-center justify-center overflow-hidden bg-background">
      {notice && (
        <div className="absolute top-6 z-50 text-xs px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono shadow-lg backdrop-blur-md">
          {notice}
        </div>
      )}

      <div className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col">
        <NotFoundSection
          variant="quantum-hologram"
          code="404"
          badge="QUANTUM ROUTE ANOMALY // 0x404"
          title="Lost in the Quantum Singularity?"
          description="The spacetime coordinates of this page have drifted into an unmapped event horizon. Re-align your navigational trajectory via the recovery vectors below."
          showShortcuts={true}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          shortcuts={shortcuts}
          className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch"
        />
      </div>
    </div>
  );
}
```

### Infinite Horizon Animated Color 404

- `variant="spatial-portal"` activates full-background 3D perspective moving grid runway with chromatic color-animated 404 and mirror reflection.
- `code="404"` monumental hero typography with smooth chromatic color wave animation and soft diffuse glow.
- `primaryAction={ label: "Back to Home", href: "/" }` primary navigation CTA button routing the user back to the application homepage.

```tsx
import { useState } from "react";
import { NotFoundSection } from "@/components/custom/blocks/NotFoundBlock";

export default function NotFound() {
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2500);
  };

  const primaryAction = {
    label: "Back to Home",
    href: "/",
    onClick: () => showNotice(`Action triggered: Back to Home`),
  };

  const secondaryAction = {
    label: "Explore Documentation",
    href: "#",
    onClick: () => showNotice(`Action triggered: Explore Documentation`),
  };

  return (
    <div className="relative w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col items-center justify-center overflow-hidden bg-background">
      {notice && (
        <div className="absolute top-6 z-50 text-xs px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono shadow-lg backdrop-blur-md">
          {notice}
        </div>
      )}

      <div className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col">
        <NotFoundSection
          variant="spatial-portal"
          code="404"
          title="Page Not Found"
          description="The page you are looking for doesn't exist, has been relocated, or is temporarily unavailable."
          showShortcuts={true}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          shortcuts={undefined}
          className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch"
        />
      </div>
    </div>
  );
}
```

### Aurora Celestial Singularity 404 (Ultra Animated)

- `variant="aurora-glass"` activates clean cinematic celestial singularity with concentric spacetime gravitational ripples, volumetric aurora light beams, and an animated portal inside the 0.
- `code="404"` monumental typography with chromatic wave animation and a mesmerizing multi-layer dimensional singularity portal in the central 0.
- `primaryAction={ label: "Return to Safety", href: "/" }` primary navigation CTA button routing the user back to the application homepage.

```tsx
import { useState } from "react";
import { NotFoundSection } from "@/components/custom/blocks/NotFoundBlock";

export default function NotFound() {
  const [notice, setNotice] = useState<string | null>(null);

  const showNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(null), 2500);
  };

  const primaryAction = {
    label: "Return to Safety",
    href: "/",
    onClick: () => showNotice(`Action triggered: Return to Safety`),
  };

  const secondaryAction = {
    label: "Explore Documentation",
    href: "#",
    onClick: () => showNotice(`Action triggered: Explore Documentation`),
  };

  return (
    <div className="relative w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col items-center justify-center overflow-hidden bg-background">
      {notice && (
        <div className="absolute top-6 z-50 text-xs px-4 py-1.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono shadow-lg backdrop-blur-md">
          {notice}
        </div>
      )}

      <div className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch flex flex-col">
        <NotFoundSection
          variant="aurora-glass"
          code="404"
          title="Lost Beyond the Horizon"
          description="The coordinate you were navigating to has drifted into uncharted space or never existed. Let's guide you back to safety."
          showShortcuts={true}
          primaryAction={primaryAction}
          secondaryAction={secondaryAction}
          shortcuts={undefined}
          className="w-full h-full min-h-[660px] sm:min-h-[720px] lg:min-h-screen flex-1 self-stretch"
        />
      </div>
    </div>
  );
}
```

## About Shadcn 404 Page

**What it is.** `NotFoundSection` is a full-page "page not found" screen with six designs chosen by `variant`: `hyperspace`, `quantum-hologram`, `spatial-portal` (an infinite horizon), `aurora-glass`, `component-wall` and an `animated-beam-border` CAD blueprint. Each shows a big code, a badge, a title, a description, a primary and secondary action and an optional list of shortcuts.

**How it is built.** Plain React and CSS with theme tokens, and `lucide-react` icons, and no animation library. The accent follows `color` or your theme's primary. Set `primaryAction`, `secondaryAction` and `shortcuts` to point at your own routes.

**When to use it.** Use it as the missing-route page of a site, where you want the dead end to still feel designed. Show `shortcuts` to send visitors back to the pages they most likely wanted.

## For AI agents

**When to use**

- A site's not-found page (`not-found.tsx` in Next.js or a catch-all route)
- A dead-end screen that should offer shortcuts back into the site

**When not to use**

- A server or application failure: use [Error](https://avaraui.com/docs/reactjs/error)
- A small empty state inside a page: use [Alert](https://avaraui.com/docs/reactjs/alert)

**Agent notes**

- Import `{ NotFoundSection }` from `@/components/custom/blocks/NotFoundBlock`. It is one registry item; pick the design with `variant` and ask the user which one first.
- `primaryAction` and `secondaryAction` take `NotFoundAction`; `shortcuts` takes `ShortcutItem[]` and `showShortcuts` hides the list.
- Use `color` for the accent and `code` to change the "404".

**Ask before you pick.** This page has 6 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 6 options as live previews: https://avaraui.com/view/not-found

**When to use it.** A full-page 404 section in six looks: a component wall mosaic, an architectural blueprint, a hyperspace grid, a quantum hologram, a 3D perspective infinite horizon, and an aurora celestial singularity.

**When to use something else:**

- [Error](https://avaraui.com/docs/reactjs/error): for a runtime error page rather than a missing page.

**Gotchas:**

- Choose between the component wall mosaic, architectural blueprint, hyperspace grid, quantum hologram, 3D perspective infinite horizon, and aurora celestial singularity via `variant`.

### The 6 variants

1. **Component Wall Mosaic 404** (`component-wall`): A clean, aesthetic 404 mosaic of rounded component screenshots forming the digits 4, 0, 4 without text clutter.
   - Live: https://avaraui.com/view/not-found/component-wall
   - Best for: component libraries, design systems, creative portfolios, and visual showcase websites
   - Avoid if: you want a minimalist monochrome CAD blueprint or terminal display
   - Traits: screenshot mosaic cards, 404 letterform arrangement, Cloudinary component screenshots, clean zero-text look
   - Install: `npx shadcn@latest add @avara-ui/not-found`
   - Set these props: `{"variant":"component-wall"}`
   - Docs: https://avaraui.com/docs/nextjs/not-found#component-wall-mosaic-404
2. **Aurora celestial singularity** (`aurora-glass`): Clean cinematic 404 with hyperspace warp light streaks, horizon laser pulse, and an animated portal inside the 0.
   - Live: https://avaraui.com/view/not-found/aurora-glass
   - Best for: modern SaaS, design-led web apps, AI platforms, and animated showcase 404 pages
   - Avoid if: you need a flat zero-shadow blueprint or minimal text-only layout
   - Traits: warp light streaks, animated 0 portal, horizon laser beam, clean minimal CTAs
   - Install: `npx shadcn@latest add @avara-ui/not-found`
   - Set these props: `{"variant":"aurora-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/not-found#aurora-celestial-singularity-404-ultra-animated
3. **Architectural CAD blueprint** (`blueprint`): A zero-shadow modular CAD blueprint with a drafting ruler bar, protocol telemetry and a navigation directory.
   - Live: https://avaraui.com/view/not-found/blueprint
   - Best for: architecture, engineering and design-led sites
   - Avoid if: you want a playful or cosmic 404
   - Traits: blueprint grid, no shadows, typographic drafting display, navigation directory
   - Install: `npx shadcn@latest add @avara-ui/not-found`
   - Set these props: `{"variant":"animated-beam-border"}`
   - Docs: https://avaraui.com/docs/nextjs/not-found#architectural-cad-blueprint-404-zero-shadow
4. **Infinite Horizon Color 404** (`spatial-portal`): 3D perspective moving grid runway with an animated chromatic 404, mirror reflection, and clean CTAs.
   - Live: https://avaraui.com/view/not-found/spatial-portal
   - Best for: modern SaaS, design-led web apps, developer platforms, and clean uncluttered 404 pages
   - Avoid if: you prefer a flat CAD blueprint or terminal interface
   - Traits: 3D perspective grid, color-animated 404, mirror reflection, clean CTAs
   - Install: `npx shadcn@latest add @avara-ui/not-found`
   - Set these props: `{"variant":"spatial-portal"}`
   - Docs: https://avaraui.com/docs/nextjs/not-found#infinite-horizon-animated-color-404
5. **Hyperspace** (`hyperspace`): A celestial cosmic grid backdrop with ambient radial glow, a rotating compass badge and a serif status code.
   - Live: https://avaraui.com/view/not-found/hyperspace
   - Best for: a classic, atmospheric 404 that fits most tech and product sites
   - Avoid if: your brand is flat and light
   - Traits: masked cyber grid, radial glow, rotating compass, customisable shortcuts
   - Install: `npx shadcn@latest add @avara-ui/not-found`
   - Set these props: `{"variant":"hyperspace"}`
   - Docs: https://avaraui.com/docs/nextjs/not-found#hyperspace-404-section
6. **Quantum hologram** (`quantum-hologram`): A 3D gyroscopic orbital singularity with a chromatic glitch headline, audio frequency bars and HUD brackets.
   - Live: https://avaraui.com/view/not-found/quantum-hologram
   - Best for: sci-fi, gaming and showpiece sites where the 404 can be a moment
   - Avoid if: you want a calm, quick-to-read error page
   - Traits: 3D orbital animation, chromatic glitch headline, radar telemetry, most animated of the three
   - Install: `npx shadcn@latest add @avara-ui/not-found`
   - Set these props: `{"variant":"quantum-hologram"}`
   - Docs: https://avaraui.com/docs/nextjs/not-found#quantum-hologram-404-advanced-animated

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"hyperspace" \| "animated-beam-border" \| "quantum-hologram" \| "spatial-portal" \| "aurora-glass" \| "component-wall"` | `"hyperspace"` | Visual style variant: component wall screenshot mosaic, classic cosmic hyperspace, architectural CAD blueprint, quantum orbital hologram, kinetic animated radar with color 404, or modern aurora spatial glass card. |
| `color` | `string` | `undefined` | Custom theme accent color applied live across borders, badges, buttons, and glow effects. |
| `code` | `string` | `"404"` | Primary numerical status code heading rendered in elegant serif typography or shifting gradient. |
| `badge` | `string` | `"Error 404 • Page Not Found"` | Floating status pill text with animated rotating compass icon. |
| `title` | `string` | `"Lost in Hyperspace?"` | Main title heading describing the missing resource. |
| `description` | `string` | `"The page you are looking for..."` | Explanatory text providing context and guidance to the user. |
| `primaryAction` | `NotFoundAction` | `&#123; label: "Explore Documentation", href: "#" &#125;` | Primary high-emphasis action button (accepts `label`, `href`, `onClick`, `icon`). |
| `secondaryAction` | `NotFoundAction` | `&#123; label: "Back to Home", href: "/" &#125;` | Secondary subtle action button (accepts `label`, `href`, `onClick`, `icon`). |
| `shortcutsTitle` | `string` | `"Popular Shortcuts"` | Header label displayed above the shortcut navigation grid. |
| `shortcuts` | `ShortcutItem[]` | `[All Components, Installation]` | Array of shortcut quick-links rendered in a 2-column side-by-side grid. |
| `showShortcuts` | `boolean` | `true` | Toggles visibility of the shortcut quick-links card. |
| `className` | `string` | `""` | Custom Tailwind CSS class overrides for the container section. |

## Works with other components

- Use [Error](https://avaraui.com/docs/reactjs/error) for server failures so the two pages match.
- Keep a [Navbar](https://avaraui.com/docs/reactjs/navbar) and [Footer](https://avaraui.com/docs/reactjs/footer) around it so visitors can leave the dead end.
- Link `shortcuts` to your most visited pages, such as docs or pricing.

## Which 404 design should I pick?

Use `hyperspace` for a space-flight feel, `aurora-glass` for a soft glass look, `component-wall` for a mosaic of your UI, `quantum-hologram` for a hologram, `spatial-portal` for an infinite horizon and `animated-beam-border` for a CAD blueprint. All six are the one `not-found` item.

## How do I use it as not-found.tsx?

Render `NotFoundSection` from the file and set the actions' `href` to your home and docs routes. The block imports nothing from `next/*`.

## How do I change the 404 text and buttons?

Pass `code`, `badge`, `title` and `description` for the words, and `primaryAction` and `secondaryAction` for the buttons.

## Can I turn off the shortcuts list?

Yes. Pass `showShortcuts={false}`, or pass your own `shortcuts` and `shortcutsTitle`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/not-found
