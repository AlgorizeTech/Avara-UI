---
title: "Shadcn Wizard"
description: "Shadcn Wizard. A multi-step wizard card with a gliding step rail, selectable option cards, blur transitions and an animated height."
url: https://avaraui.com/docs/nextjs/wizard
---

# Shadcn Wizard

A multi-step wizard in two looks: a soft card with a gliding step rail, or one large question per screen on a thin progress bar. Both have selectable option cards and a footer that keeps Back, Skip and Continue in place.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/wizard.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/wizard
```

## Focus

One large question per screen, with no card and no chrome: the classic Typeform-style flow. Questions slide up and away, and Enter continues.

- `variant` on `Wizard` is `"card"` (default) or `"focus"`. Focus drops the card and the step rail, so it sits straight on your page, up to `max-w-6xl` wide.

```tsx
"use client";

import {
  Wizard,
  WizardContainer,
  WizardDescription,
  WizardInput,
  WizardNavigation,
  WizardStep,
  WizardTitle,
} from "@/components/custom/blocks/WizardBlock";
import { CheckCircle2Icon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

export default function FocusFlow() {
  const [runKey, setRunKey] = useState(0);

  return (
    <Wizard key={runKey} variant="focus">
      <WizardContainer>
        <WizardStep index={0} label="Name">
          <WizardTitle>1. What's your first name?</WizardTitle>
          <WizardInput placeholder="Type your answer here..." autoComplete="given-name" aria-label="First name" />
          <WizardNavigation />
        </WizardStep>

        <WizardStep index={1} label="Role">
          <WizardTitle>2. What is your role?</WizardTitle>
          <WizardDescription>We will customize your dashboard based on this.</WizardDescription>
          <WizardInput placeholder="e.g. Frontend Developer" aria-label="Role" />
          <WizardNavigation />
        </WizardStep>

        <WizardStep index={2} label="Done">
          <div className="flex flex-col items-center text-center">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20">
              <CheckCircle2Icon className="h-10 w-10" animateOnMount />
            </div>
            <WizardTitle>You're all set!</WizardTitle>
            <WizardDescription>Your workspace has been successfully configured.</WizardDescription>
            <button
              type="button"
              onClick={() => setRunKey((n) => n + 1)}
              className="mt-8 rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-105"
            >
              Finish & Restart
            </button>
          </div>
        </WizardStep>
      </WizardContainer>
    </Wizard>
  );
}
```

## Workspace onboarding

A five-step setup flow with a step rail, a text field with a two-option question, single and multiple choice cards, a review and a closing screen.

- `label` on each `WizardStep` is its name in the rail.
- `disabled` on `WizardNavigation` blocks Continue and Enter until the step is valid.
- `onNext` on a `WizardStep` can return a promise; Continue shows a spinner until it settles.

```tsx
"use client";

import {
  Wizard,
  WizardContainer,
  WizardDescription,
  WizardInput,
  WizardNavigation,
  WizardOption,
  WizardOptionGroup,
  WizardProgress,
  WizardStep,
  WizardSuccess,
  WizardTitle,
} from "@/components/custom/blocks/WizardBlock";
import {
  CodeIcon,
  GitBranchIcon,
  LayersIcon,
  MessageSquareIcon,
  PaletteIcon,
  RocketIcon,
  SparklesIcon,
  UserIcon,
  UsersIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const TEAMS = [
  { value: "product", title: "Product", description: "Roadmaps, specs and launches", icon: <RocketIcon /> },
  { value: "engineering", title: "Engineering", description: "Sprints, bugs and releases", icon: <CodeIcon /> },
  { value: "design", title: "Design", description: "Reviews, assets and handoff", icon: <PaletteIcon /> },
  { value: "marketing", title: "Marketing", description: "Campaigns and content", icon: <SparklesIcon /> },
];

const AUDIENCES = [
  { value: "team", title: "My team", description: "Shared with people I work with", icon: <UsersIcon /> },
  { value: "me", title: "Just me", description: "A personal space to start", icon: <UserIcon /> },
];

const TOOLS = [
  { value: "github", title: "GitHub", description: "Link pull requests", icon: <GitBranchIcon /> },
  { value: "slack", title: "Slack", description: "Post updates to a channel", icon: <MessageSquareIcon /> },
  { value: "figma", title: "Figma", description: "Embed design files", icon: <LayersIcon /> },
  { value: "zapier", title: "Zapier", description: "Automate the rest", icon: <ZapIcon /> },
];

const labelOf = (list: typeof TEAMS, value: string) => list.find((o) => o.value === value)?.title ?? "None";

export default function WorkspaceOnboarding() {
  const [name, setName] = useState("");
  const [audience, setAudience] = useState("");
  const [team, setTeam] = useState("");
  const [tools, setTools] = useState<string[]>([]);
  // Remounting the Wizard is what resets it to the first step.
  const [runKey, setRunKey] = useState(0);

  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const restart = () => {
    setName("");
    setAudience("");
    setTeam("");
    setTools([]);
    setRunKey((n) => n + 1);
  };

  return (
    <Wizard key={runKey} className="mx-auto max-w-4xl">
      <WizardProgress />

      <WizardContainer>
        <WizardStep index={0} label="Workspace">
          <WizardTitle>Set up your workspace</WizardTitle>
          <WizardDescription>This is where your team's projects will live. You can change it later.</WizardDescription>
          <WizardInput
            label="Workspace name"
            placeholder="Acme Inc."
            value={name}
            onChange={(e) => setName(e.target.value)}
            hint={slug ? "Your link: avaraui.com/" + slug : "Use your company or team name."}
            autoComplete="organization"
          />
          <p className="-mb-2 text-xs font-medium text-foreground sm:text-[13px]">Who is this workspace for?</p>
          <WizardOptionGroup value={audience} onValueChange={setAudience} aria-label="Who the workspace is for">
            {AUDIENCES.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation disabled={name.trim().length < 2 || !audience} />
        </WizardStep>

        <WizardStep index={1} label="Team">
          <WizardTitle>What will your team use it for?</WizardTitle>
          <WizardDescription>We'll set up the right templates and views to start.</WizardDescription>
          <WizardOptionGroup value={team} onValueChange={setTeam} aria-label="Team type">
            {TEAMS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation disabled={!team} />
        </WizardStep>

        <WizardStep index={2} label="Tools">
          <WizardTitle>Connect your tools</WizardTitle>
          <WizardDescription>Pick any that you use today. You can add more from Settings.</WizardDescription>
          <WizardOptionGroup multiple value={tools} onValueChange={setTools} aria-label="Integrations">
            {TOOLS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation skip nextLabel={tools.length ? "Continue with " + tools.length : "Continue"} />
        </WizardStep>

        <WizardStep
          index={3}
          label="Review"
          // Simulates the request that creates the workspace; the button shows a spinner while it runs.
          onNext={() => new Promise<void>((resolve) => setTimeout(resolve, 900))}
        >
          <WizardTitle>Ready to launch?</WizardTitle>
          <WizardDescription>Check the details below, then create your workspace.</WizardDescription>
          <dl className="rounded-[1.25rem] bg-[#F7F7F6] px-4 py-1.5 text-sm dark:bg-background/50">
            {[
              ["Workspace", name || "Untitled"],
              ["For", labelOf(AUDIENCES, audience)],
              ["Team", labelOf(TEAMS, team)],
              ["Integrations", tools.length ? tools.map((t) => labelOf(TOOLS, t)).join(", ") : "None yet"],
            ].map(([term, detail]) => (
              <div key={term} className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="min-w-0 truncate text-right font-medium text-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
          <WizardNavigation nextLabel="Create workspace" />
        </WizardStep>

        <WizardStep index={4} label="Done">
          <WizardSuccess
            title={(name || "Your workspace") + " is live"}
            description="We've set everything up. Invite your teammates to get started."
          >
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity duration-500 hover:opacity-90"
            >
              <UsersIcon className="size-4" />
              Invite teammates
            </button>
          </WizardSuccess>
        </WizardStep>
      </WizardContainer>
    </Wizard>
  );
}
```

## Without the rail

Leave out `WizardProgress` for short flows that don't need a step list.

```tsx
"use client";

import {
  Wizard,
  WizardContainer,
  WizardDescription,
  WizardInput,
  WizardNavigation,
  WizardOption,
  WizardOptionGroup,
  WizardProgress,
  WizardStep,
  WizardSuccess,
  WizardTitle,
} from "@/components/custom/blocks/WizardBlock";
import {
  CodeIcon,
  GitBranchIcon,
  LayersIcon,
  MessageSquareIcon,
  PaletteIcon,
  RocketIcon,
  SparklesIcon,
  UserIcon,
  UsersIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const TEAMS = [
  { value: "product", title: "Product", description: "Roadmaps, specs and launches", icon: <RocketIcon /> },
  { value: "engineering", title: "Engineering", description: "Sprints, bugs and releases", icon: <CodeIcon /> },
  { value: "design", title: "Design", description: "Reviews, assets and handoff", icon: <PaletteIcon /> },
  { value: "marketing", title: "Marketing", description: "Campaigns and content", icon: <SparklesIcon /> },
];

const AUDIENCES = [
  { value: "team", title: "My team", description: "Shared with people I work with", icon: <UsersIcon /> },
  { value: "me", title: "Just me", description: "A personal space to start", icon: <UserIcon /> },
];

const TOOLS = [
  { value: "github", title: "GitHub", description: "Link pull requests", icon: <GitBranchIcon /> },
  { value: "slack", title: "Slack", description: "Post updates to a channel", icon: <MessageSquareIcon /> },
  { value: "figma", title: "Figma", description: "Embed design files", icon: <LayersIcon /> },
  { value: "zapier", title: "Zapier", description: "Automate the rest", icon: <ZapIcon /> },
];

const labelOf = (list: typeof TEAMS, value: string) => list.find((o) => o.value === value)?.title ?? "None";

export default function BareOnboarding() {
  const [name, setName] = useState("");
  const [audience, setAudience] = useState("");
  const [team, setTeam] = useState("");
  const [tools, setTools] = useState<string[]>([]);
  // Remounting the Wizard is what resets it to the first step.
  const [runKey, setRunKey] = useState(0);

  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const restart = () => {
    setName("");
    setAudience("");
    setTeam("");
    setTools([]);
    setRunKey((n) => n + 1);
  };

  return (
    <Wizard key={runKey} className="mx-auto max-w-4xl">
      <WizardContainer>
        <WizardStep index={0} label="Workspace">
          <WizardTitle>Set up your workspace</WizardTitle>
          <WizardDescription>This is where your team's projects will live. You can change it later.</WizardDescription>
          <WizardInput
            label="Workspace name"
            placeholder="Acme Inc."
            value={name}
            onChange={(e) => setName(e.target.value)}
            hint={slug ? "Your link: avaraui.com/" + slug : "Use your company or team name."}
            autoComplete="organization"
          />
          <p className="-mb-2 text-xs font-medium text-foreground sm:text-[13px]">Who is this workspace for?</p>
          <WizardOptionGroup value={audience} onValueChange={setAudience} aria-label="Who the workspace is for">
            {AUDIENCES.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation disabled={name.trim().length < 2 || !audience} />
        </WizardStep>

        <WizardStep index={1} label="Team">
          <WizardTitle>What will your team use it for?</WizardTitle>
          <WizardDescription>We'll set up the right templates and views to start.</WizardDescription>
          <WizardOptionGroup value={team} onValueChange={setTeam} aria-label="Team type">
            {TEAMS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation disabled={!team} />
        </WizardStep>

        <WizardStep index={2} label="Tools">
          <WizardTitle>Connect your tools</WizardTitle>
          <WizardDescription>Pick any that you use today. You can add more from Settings.</WizardDescription>
          <WizardOptionGroup multiple value={tools} onValueChange={setTools} aria-label="Integrations">
            {TOOLS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation skip nextLabel={tools.length ? "Continue with " + tools.length : "Continue"} />
        </WizardStep>

        <WizardStep
          index={3}
          label="Review"
          // Simulates the request that creates the workspace; the button shows a spinner while it runs.
          onNext={() => new Promise<void>((resolve) => setTimeout(resolve, 900))}
        >
          <WizardTitle>Ready to launch?</WizardTitle>
          <WizardDescription>Check the details below, then create your workspace.</WizardDescription>
          <dl className="rounded-[1.25rem] bg-[#F7F7F6] px-4 py-1.5 text-sm dark:bg-background/50">
            {[
              ["Workspace", name || "Untitled"],
              ["For", labelOf(AUDIENCES, audience)],
              ["Team", labelOf(TEAMS, team)],
              ["Integrations", tools.length ? tools.map((t) => labelOf(TOOLS, t)).join(", ") : "None yet"],
            ].map(([term, detail]) => (
              <div key={term} className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="min-w-0 truncate text-right font-medium text-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
          <WizardNavigation nextLabel="Create workspace" />
        </WizardStep>

        <WizardStep index={4} label="Done">
          <WizardSuccess
            title={(name || "Your workspace") + " is live"}
            description="We've set everything up. Invite your teammates to get started."
          >
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity duration-500 hover:opacity-90"
            >
              <UsersIcon className="size-4" />
              Invite teammates
            </button>
          </WizardSuccess>
        </WizardStep>
      </WizardContainer>
    </Wizard>
  );
}
```

## Feedback survey

Three quick questions and a thank-you screen, with a text area and a skippable step.

- `skip` on `WizardNavigation` adds a text button that moves on; pass a string to rename it.

```tsx
"use client";

import {
  Wizard,
  WizardContainer,
  WizardDescription,
  WizardNavigation,
  WizardOption,
  WizardOptionGroup,
  WizardStep,
  WizardSuccess,
  WizardTextarea,
  WizardTitle,
} from "@/components/custom/blocks/WizardBlock";
import { ThumbsDownIcon, ThumbsUpIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const RATINGS = [
  { value: "great", title: "Loving it", description: "It does what I need", icon: <ThumbsUpIcon /> },
  { value: "rough", title: "Needs work", description: "Something gets in the way", icon: <ThumbsDownIcon /> },
];

const AREAS = [
  { value: "speed", title: "Speed", description: "Pages and saves feel slow" },
  { value: "design", title: "Design", description: "Layout or readability" },
  { value: "features", title: "Missing features", description: "Something I can't do yet" },
  { value: "bugs", title: "Bugs", description: "Things that break" },
];

export default function FeedbackWizard() {
  const [rating, setRating] = useState("");
  const [areas, setAreas] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [runKey, setRunKey] = useState(0);

  return (
    <Wizard key={runKey} className="mx-auto max-w-4xl">
      <WizardContainer>
        <WizardStep index={0}>
          <WizardTitle>How is Avara UI working for you?</WizardTitle>
          <WizardDescription>It takes under a minute and goes straight to the team.</WizardDescription>
          <WizardOptionGroup value={rating} onValueChange={setRating} aria-label="Overall rating">
            {RATINGS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation disabled={!rating} />
        </WizardStep>

        <WizardStep index={1}>
          <WizardTitle>What should we improve first?</WizardTitle>
          <WizardDescription>Choose as many as you like.</WizardDescription>
          <WizardOptionGroup multiple value={areas} onValueChange={setAreas} aria-label="Areas to improve">
            {AREAS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation skip />
        </WizardStep>

        <WizardStep index={2} onNext={() => new Promise<void>((resolve) => setTimeout(resolve, 700))}>
          <WizardTitle>Anything else we should know?</WizardTitle>
          <WizardDescription>Optional, but the details help us a lot.</WizardDescription>
          <WizardTextarea
            label="Your message"
            placeholder="Tell us what happened or what you'd love to see…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <WizardNavigation nextLabel="Send feedback" />
        </WizardStep>

        <WizardStep index={3}>
          <WizardSuccess title="Thanks for the feedback" description="Every note is read by someone on the team.">
            <button
              type="button"
              onClick={() => {
                setRating("");
                setAreas([]);
                setMessage("");
                setRunKey((n) => n + 1);
              }}
              className="inline-flex h-11 items-center rounded-full bg-[#F7F7F6] px-5 text-sm font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70"
            >
              Send another
            </button>
          </WizardSuccess>
        </WizardStep>
      </WizardContainer>
    </Wizard>
  );
}
```

## About Shadcn Wizard

**What it is.** A compound multi-step flow (`Wizard`, `WizardProgress`, `WizardContainer`, `WizardStep`, `WizardNavigation`) with ready-made parts for the fields real onboarding needs: `WizardInput`, `WizardTextarea`, `WizardOptionGroup` and `WizardSuccess`.

**How it is built.** Step state lives in React context, and each `WizardStep` registers its own label. It uses the Web Animations API and CSS only, with no animation library. Content blurs in top to bottom, the card eases to the height of the step on screen, one pill glides along the rail and across single-choice cards, and `prefers-reduced-motion` shows the end state. Colours come from theme tokens.

**When to use it.** Use `card` for onboarding, setup and intake flows of three to six steps, and `focus` for waitlists, surveys and quizzes that ask one thing at a time. Keep the card between `max-w-md` and `max-w-4xl`. For a numbered header you drive yourself, use [Stepper](https://avaraui.com/docs/nextjs/stepper).

## For AI agents

**When to use**

- Onboarding, workspace setup, intake or survey flows where each screen asks one thing

**When not to use**

- A single screen of fields — use [Form](https://avaraui.com/docs/nextjs/form)
- A step header you control from outside — use [Stepper](https://avaraui.com/docs/nextjs/stepper)

**Agent notes**

- Named exports from `@/components/custom/blocks/WizardBlock`; keep field values in your own state and use `disabled` on `WizardNavigation` to gate each step
- Every `WizardStep` needs a unique 0-based `index`; give it a `label` when `WizardProgress` is shown
- Put `WizardNavigation` inside the step: the step is a `form`, so Enter submits it

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Wizard` | `variant` | "card" \| "focus" | `"card"` | The card with a step rail, or one large question per screen on a thin progress bar. |
| `Wizard` | `initialStep` | `number` | `0` | Step to open on, 0-based. |
| `Wizard` | `color` | `"primary" \| "indigo" \| "blue" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Accent for the active step, buttons and selections. Any other string is read as a CSS colour. |
| `Wizard` | `onComplete` | `() => void` | — | Fires when Continue is pressed on the last step. |
| `Wizard` | `onStepChange` | `(step: number) => void` | — | Fires with the new index whenever the step changes. Use it to persist progress. |
| `WizardStep` | `index` | `number` | Required | 0-based position of the step. |
| `WizardStep` | `label` | `string` | `"Step n"` | Name shown in `WizardProgress`. |
| `WizardStep` | `onNext` | `() => void \| Promise<void>` | — | Runs on Continue or Enter before moving on. Awaited, with a spinner on the button; a throw keeps the step. |
| `WizardNavigation` | `nextLabel / backLabel` | `string` | `"Continue"` / `"Back"` | Button labels. |
| `WizardNavigation` | `skip` | `boolean \| string` | `false` | Adds a text button that moves on without submitting. A string renames it. |
| `WizardNavigation` | `disabled` | `boolean` | `false` | Blocks Continue and the Enter key. |
| `WizardInput` | `label, hint, error, leading` | `string, string, string, ReactNode` | — | Field label, helper text, error text (announced with `role="alert"`) and fixed text before the value. Native input props pass through. |
| `WizardTextarea` | `label, hint, error` | `string` | — | The same field shell around a text area. Native props pass through. |
| `WizardOptionGroup` | `value, onValueChange` | `string \| string[]` | — | Selection and its setter. Single choice acts as a radio group; with `multiple` the value is an array. |
| `WizardOptionGroup` | `multiple, columns` | `boolean, 1 \| 2 \| 3` | `false`, `2` | Allow several choices; cards per row from the `sm` breakpoint. |
| `WizardOption` | `value, title, description, icon` | `string, ReactNode` | value, title required | One card. The icon sits in the round chip. |
| `WizardSuccess` | `title, description` | `ReactNode` | — | Closing step with a drawn check; children are its actions. |

## Works with other components

- Pair `onComplete` with [Sonner](https://avaraui.com/docs/nextjs/sonner) or [Dialog](https://avaraui.com/docs/nextjs/dialog) for completion feedback.
- Use [Stepper](https://avaraui.com/docs/nextjs/stepper) when the step header is controlled from outside the flow.
- Put a [Radio Button](https://avaraui.com/docs/nextjs/radio-button) or [Select](https://avaraui.com/docs/nextjs/select) inside a step when `WizardOptionGroup` doesn't fit the choice.

## How do I keep what the user typed when they go back?

Keep values in `useState` (or `react-hook-form`) in the component that renders `Wizard`. Every `WizardStep` stays mounted and is only hidden, so inputs keep their state when someone goes Back or clicks a finished step in the rail.

## How do I stop someone moving on before a step is valid?

Pass `disabled` to that step's `WizardNavigation`. It disables Continue, and because a disabled submit button blocks implicit submission, Enter stops advancing too.

## How do I save to my API before moving on?

Give the `WizardStep` an async `onNext`. The wizard awaits it, shows a spinner on Continue and disables Back and Skip meanwhile. If it throws, the step stays put so you can show an `error` on a field.

## Does Enter move to the next step?

Yes. Each `WizardStep` renders a `form`, so Enter in a field submits it and runs `onNext`, then advances. On the last step the same submit calls `onComplete`.

## How do single and multiple choice cards behave?

`WizardOptionGroup` without `multiple` is a `radiogroup`: arrow keys move and select, one card is a tab stop, and a pill slides to the chosen card. With `multiple` it is a `group` of `checkbox` cards that each toggle.

## How do I change the accent colour?

Set `color` to `"indigo"`, `"blue"`, `"rose"`, `"emerald"`, `"zinc"` or any CSS colour. It overrides `--primary` for that wizard only, so the active step, buttons and selected cards follow it.

---

Live previews and every example: https://avaraui.com/docs/nextjs/wizard
