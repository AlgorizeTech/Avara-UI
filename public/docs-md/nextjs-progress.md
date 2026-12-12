---
title: "Shadcn Progress"
description: "Shadcn Progress. A composable progress suite (`Progress`, `ProgressField`, `MultiProgress`, `ProgressSegment`, `CircularProgress`) with count-up animations."
url: https://avaraui.com/docs/nextjs/progress
---

# Shadcn Progress

A composable progress suite (`Progress`, `ProgressField`, `MultiProgress`, `ProgressSegment`, `CircularProgress`) with count-up animations, threshold `stages`, and semantic `status` hues.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/progress.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/progress
```

## Upload queue

A tray of brand-logo rows, each a `ProgressField` over a `Progress`. Rows blur in top to bottom; the four statuses are real states, not mock-ups.

- `status` turns the readout and hint green, amber or red and swaps in an animated glyph, so a failed file is obvious without reading it.
- `barSize="sm"` keeps a bar slim enough to sit beside a logo tile on a narrow phone.

```tsx
"use client";

import { useEffect, useState } from "react";
import {
  Progress,
  ProgressField,
  ProgressStatus,
} from "@/components/custom/blocks/ProgressBlock";

const LOGO = (name: string) => `https://svgl.app/library/${name}.svg`;

const FILES: {
  name: string;
  logo: string;
  value: number;
  status: ProgressStatus;
  hint: string;
}[] = [
  { name: "Brand guidelines", logo: "drive", value: 72, status: "active", hint: "84 MB · about a minute left" },
  { name: "Launch notes", logo: "notion", value: 100, status: "success", hint: "2.1 MB · uploaded" },
  { name: "Customer export", logo: "slack", value: 58, status: "error", hint: "Connection lost · tap to retry" },
  { name: "Inbox archive", logo: "gmail", value: 31, status: "warning", hint: "Slow network · still going" },
];

export default function UploadQueue() {
  // Rows blur in one after another, top to bottom.
  const [arrived, setArrived] = useState(false);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setArrived(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
          <div className="flex items-baseline justify-between px-2 pb-2 pt-1">
            <h3 className="text-sm font-medium text-foreground">Uploading</h3>
            <span className="text-xs text-muted-foreground">{FILES.length} files</span>
          </div>
          <ul className="flex flex-col">
            {FILES.map((file, i) => (
              <li
                key={file.name}
                style={{ transitionDelay: `${i * 60}ms` }}
                className={`flex items-center gap-3 rounded-[1.25rem] p-2 transition-[opacity,transform,filter,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50 motion-reduce:transition-none sm:gap-4 ${
                  arrived ? "" : "translate-y-3.5 opacity-0 blur-[10px]"
                }`}
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#F7F7F6] dark:bg-white/90 sm:size-11">
                  <img src={LOGO(file.logo)} alt="" className="size-5 sm:size-6" />
                </span>
                <ProgressField
                  className="min-w-0 flex-1"
                  label={file.name}
                  value={file.value}
                  status={file.status}
                  hint={file.hint}
                >
                  <Progress value={file.value} status={file.status} barSize="sm" />
                </ProgressField>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
```

## Storage breakdown

A multi-colour `MultiProgress` under a sliding-pill period switch. Hover the legend and one highlight follows the pointer.

- Compose `MultiProgress` with one `ProgressSegment` per slice; each takes its own `color` and fills from zero when the tab's panel blurs in.

```tsx
"use client";

import {
  MultiProgress,
  ProgressSegment,
} from "@/components/custom/blocks/ProgressBlock";
import { Tabs } from "@/components/custom/blocks/Tabs";
import { useHoverPill } from "@/lib/animate";

const LOGO = (name: string) => `https://svgl.app/library/${name}.svg`;

type Slice = { label: string; value: number; color: string; dot: string };

// One segment colour per kind, with the matching legend dot.
const SLICES: Record<string, Slice[]> = {
  week: [
    { label: "Photos", value: 34, color: "emerald", dot: "bg-emerald-600" },
    { label: "Videos", value: 21, color: "rose", dot: "bg-rose-600" },
    { label: "Documents", value: 18, color: "primary", dot: "bg-primary" },
    { label: "System", value: 9, color: "zinc", dot: "bg-zinc-400" },
  ],
  month: [
    { label: "Photos", value: 41, color: "emerald", dot: "bg-emerald-600" },
    { label: "Videos", value: 28, color: "rose", dot: "bg-rose-600" },
    { label: "Documents", value: 22, color: "primary", dot: "bg-primary" },
    { label: "System", value: 9, color: "zinc", dot: "bg-zinc-400" },
  ],
  year: [
    { label: "Photos", value: 52, color: "emerald", dot: "bg-emerald-600" },
    { label: "Videos", value: 61, color: "rose", dot: "bg-rose-600" },
    { label: "Documents", value: 34, color: "primary", dot: "bg-primary" },
    { label: "System", value: 9, color: "zinc", dot: "bg-zinc-400" },
  ],
};

const MAX = 250;

function Breakdown({ slices }: { slices: Slice[] }) {
  // One hover highlight that slides to the row under the pointer.
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  const used = slices.reduce((sum, s) => sum + s.value, 0);

  return (
    <div className="rounded-[1.25rem] bg-[#F7F7F6]/60 p-3 dark:bg-background/30 sm:p-4">
      <p className="px-1 pb-3 text-2xl font-medium tabular-nums text-foreground sm:text-3xl">
        {used} GB
        <span className="pl-2 text-xs font-normal text-muted-foreground sm:text-sm">
          of {MAX} GB used
        </span>
      </p>
      <MultiProgress max={MAX} barSize="lg" gap={3} className="bg-card/80 shadow-none dark:bg-card/40">
        {slices.map((s) => (
          <ProgressSegment
            key={s.label}
            value={s.value}
            color={s.color}
            label={`${s.label}: ${s.value} GB`}
          />
        ))}
      </MultiProgress>
      <ul {...containerProps} className="relative mt-4 flex flex-col">
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-card/70 opacity-0"
        />
        {slices.map((s) => (
          <li
            key={s.label}
            data-pill
            className="relative z-10 flex items-center gap-3 rounded-2xl px-3 py-2 text-sm"
          >
            <span className={`size-2.5 rounded-full ${s.dot}`} />
            <span className="text-foreground">{s.label}</span>
            <span className="ml-auto tabular-nums text-muted-foreground">
              {s.value} GB
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function StorageBreakdown() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-5">
          <div className="mb-4 flex items-center gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-2xl bg-[#F7F7F6] dark:bg-white/90">
              <img src={LOGO("drive")} alt="" className="size-5" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-medium text-foreground">Google Drive</h3>
              <p className="text-xs text-muted-foreground">Storage by file type</p>
            </div>
          </div>
          <Tabs
            variant="pill"
            bare
            orientation="horizontal"
            defaultActiveId="week"
            tabs={[
              { id: "week", label: "Week", content: <Breakdown slices={SLICES.week} /> },
              { id: "month", label: "Month", content: <Breakdown slices={SLICES.month} /> },
              { id: "year", label: "Year", content: <Breakdown slices={SLICES.year} /> },
            ]}
          />
        </div>
      </div>
    </div>
  );
}
```

## Rings with logos

`CircularProgress` with a logo in the centre. `stages` shifts a ring to amber as it nears its limit.

- `children` replaces the centred percentage, so a logo, icon or count can sit inside the ring.

```tsx
"use client";

import { CircularProgress } from "@/components/custom/blocks/ProgressBlock";

const LOGO = (name: string) => `https://svgl.app/library/${name}.svg`;

const GOALS = [
  { label: "Drive", note: "Storage", logo: "drive", value: 72 },
  { label: "Slack", note: "Seats", logo: "slack", value: 48 },
  { label: "Notion", note: "Pages", logo: "notion", value: 91 },
];

export default function IntegrationGoals() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="grid grid-cols-3 gap-2 rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:gap-3 sm:p-4">
          {GOALS.map((goal) => (
            <div
              key={goal.label}
              className="flex flex-col items-center gap-3 rounded-[1.25rem] bg-[#F7F7F6] px-2 py-4 dark:bg-background/50 sm:py-5"
            >
              <CircularProgress
                value={goal.value}
                barSize="sm"
                circleSize={76}
                showValue={false}
                stages={[
                  { from: 0, color: "primary" },
                  { from: 90, color: "amber" },
                ]}
              >
                <img src={LOGO(goal.logo)} alt="" className="size-7 sm:size-8" />
              </CircularProgress>
              <div className="text-center">
                <p className="text-sm font-medium tabular-nums text-foreground">
                  {goal.value}%
                </p>
                <p className="text-[11px] text-muted-foreground sm:text-xs">
                  {goal.label} · {goal.note}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

## Circular progress

The same value drawn as a ring: the default percentage readout, and a custom centre.

- `circleSize` sets the outer diameter in pixels; `barSize` still controls the ring thickness.
- `children` replaces the centred percentage with anything. As a function, `(value, max) => node`, it receives the value while it counts up so the centre animates with the arc.

```tsx
"use client";

import { CircularProgress } from "@/components/custom/blocks/ProgressBlock";

export default function CircularRings() {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl flex-wrap items-center justify-center gap-8 p-4 sm:gap-12 sm:p-6 md:p-8">
        {/* The default readout: the percentage, counted up in step with the arc. */}
        <CircularProgress value={68} variant="glow" circleSize={132} tooltip />

        {/* Children replace the readout. A function child gets the counting value. */}
        <CircularProgress value={68} barSize="lg" circleSize={148} tooltip>
          {(shown) => (
            <>
              <span className="text-3xl font-semibold tabular-nums">{shown}</span>
              <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                of 100 credits
              </span>
            </>
          )}
        </CircularProgress>
      </div>
    </div>
  );
}
```

## Indeterminate

- Set `indeterminate` when the duration is unknown. A short bar slides along the track; `value` is ignored and reduced-motion users get a still, full bar.

```tsx
import { Progress, ProgressField } from "@/components/custom/blocks/ProgressBlock";

export default function ScanningLibrary() {
  // No value: the bar slides along the track until you know how far along you are.
  return (
    <ProgressField label="Scanning library" showValue={false} hint="This can take a while for large libraries.">
      <Progress indeterminate />
    </ProgressField>
  );
}
```

## Stage colours

Run it: neutral while starting, the brand colour from 10%, green at 100 — or red the moment it fails. The ring and the bar share one value, so they always agree.

- `stages` is a list of `{ from, color }` — each colour takes over from its `from` percent until the next threshold. Works on `Progress` and `CircularProgress` alike.
- `status` on both `Progress` and `ProgressField`: `"success"`, `"warning"` or `"error"` override every colour and turn the readout green, amber or red with a glyph.
- `hint` is one line under the bar — what happened, or what to do next — in the status colour.

```tsx
"use client";

import {
  CircularProgress,
  Progress,
  ProgressField,
  type ProgressStatus,
} from "@/components/custom/blocks/ProgressBlock";
import { Play, RotateCcw, XOctagon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

// A simulated upload you can run, fail and reset. Each stage takes over from
// its `from` percent until the next: neutral while it starts, the theme
// colour once under way, green when done. `status` wins over stages, so a
// failure is red no matter how far it got.
const STAGES = [
  { from: 0, color: "zinc" }, // starting up
  { from: 10, color: "primary" }, // under way
  { from: 100, color: "emerald" }, // done
];

export default function UploadProgress() {
  const [value, setValue] = useState(0);
  const [status, setStatus] = useState<ProgressStatus>("active");
  const [running, setRunning] = useState(false);
  // Bumped on run/reset to remount the indicators, so a fresh run starts at
  // zero instead of tweening down from wherever the last one ended.
  const [run, setRun] = useState(0);
  const failAtRef = useRef<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const timer = setInterval(() => {
      setValue((v) => {
        const next = Math.min(100, v + 1);
        if (failAtRef.current !== null && next >= failAtRef.current) {
          setStatus("error");
          setRunning(false);
          return failAtRef.current;
        }
        if (next >= 100) {
          setStatus("success");
          setRunning(false);
        }
        return next;
      });
    }, 45);
    return () => clearInterval(timer);
  }, [running]);

  const start = () => {
    failAtRef.current = null;
    setValue(0);
    setStatus("active");
    setRunning(true);
    setRun((r) => r + 1);
  };
  const fail = () => {
    failAtRef.current = Math.max(value + 1, 60);
    if (!running) {
      setStatus("active");
      setRunning(true);
    }
  };
  const reset = () => {
    failAtRef.current = null;
    setRunning(false);
    setValue(0);
    setStatus("active");
    setRun((r) => r + 1);
  };

  const hint =
    status === "error"
      ? "Connection lost — the file was not uploaded."
      : status === "success"
        ? "Uploaded and verified."
        : running
          ? value < 10
            ? "Preparing…"
            : "Uploading…"
          : "Press Run to start.";

  return (
    <div className="w-full flex flex-col items-center justify-center min-h-[360px] py-8 relative z-10 overflow-hidden">
      <div className="w-full max-w-2xl mx-auto flex flex-col gap-8">
        {/* The ring and the bar share the value, stages and status, so they always agree. */}
        <div key={run} className="flex flex-col sm:flex-row items-center gap-8 sm:gap-10">
          <CircularProgress
            value={value}
            max={100}
            variant="default"
            barSize="lg"
            color="primary"
            status={status}
            stages={STAGES}
            circleSize={160}
            tooltip
          />
          <ProgressField
            className="min-w-0 flex-1 w-full [&_label]:text-base [&_label+span]:text-base"
            label="brand-guidelines.pdf"
            value={value}
            max={100}
            status={status}
            hint={hint}
          >
            <Progress
              value={value}
              max={100}
              variant="default"
              barSize="lg"
              color="primary"
              status={status}
              stages={STAGES}
              tooltip
            />
          </ProgressField>
        </div>

        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
          <button
            type="button"
            onClick={start}
            disabled={running}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4" /> Run
          </button>
          <button
            type="button"
            onClick={fail}
            disabled={status !== "active"}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl border border-border text-sm font-semibold text-foreground hover:bg-muted disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <XOctagon className="w-4 h-4" /> Fail at 60%
          </button>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 h-10 px-4 rounded-xl text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" /> Reset
          </button>
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Progress

**What it is.** A composable progress family (`Progress`, `ProgressField`, `MultiProgress`, `ProgressSegment`, `CircularProgress`) supporting linear bars, circular rings, multi-segment storage meters, threshold `stages`, and semantic `status` states (`active`, `success`, `warning`, `error`).

**How it is built.** Animates from zero on mount and tweens updates with synchronized number count-ups, while respecting `prefers-reduced-motion` (or disabling via `animate={false}`).

**When to use it.** Use `Progress` or `CircularProgress` for uploads, storage meters, and task completion. For unknown-duration spinners, use [Loader](https://avaraui.com/docs/nextjs/loader).

## For AI agents

**When to use**

- Determinate linear bars (`Progress`, `ProgressField`), rings (`CircularProgress`), and multi-segment tracks (`MultiProgress` + `ProgressSegment`)
- Threshold-colored progress (`stages`) or semantic `status="active" | "success" | "warning" | "error"`

**When not to use**

- Unknown-duration spinners — use [Loader](https://avaraui.com/docs/nextjs/loader)
- Multi-step form headers — use [Stepper](https://avaraui.com/docs/nextjs/stepper)

**Agent notes**

- Named exports from `@/components/custom/blocks/ProgressBlock`
- Pass `children={(value, max) => ...}` on `CircularProgress` to animate custom center readouts alongside the arc
- `color` defaults to `"primary"` (the theme `--primary`); named colors are `indigo`, `rose`, `emerald`, `amber`, `red` and `zinc`, and a custom color must be a hex string starting with `#`
- `Progress`, `CircularProgress` and `ProgressSegment` render `role="progressbar"`; add `aria-label` yourself, since `ProgressField` does not link its label to the bar
- `ProgressSegment` throws when rendered outside `MultiProgress`

**Ask before you pick.** This page has 2 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 2 options as live previews: https://avaraui.com/view/progress

**When to use it.** An animated progress indicator for loading, storage meters and step-by-step wizards. Every form fills from zero when it first appears and its numbers count up with it. Two forms: a linear bar and a circular ring.

**Gotchas:**

- Both are parts of the one `progress` item (`Progress` and `CircularProgress`): install it once.
- Statuses, an indeterminate bar, step progress (a small `max`) and stage colours are props or usage of these two forms, not separate designs.

### The 2 variants

1. **Linear bar** (`bar`): A bar that fills along a track, with a percentage bubble on hover; `value` and `max` are all it needs.
   - Live: https://avaraui.com/view/progress/bar
   - Best for: loading states, storage meters and form steps
   - Avoid if: you want a compact ring that fits a small tile
   - Traits: horizontal fill, hover percentage tooltip, optional label and readout
   - Install: `npx shadcn@latest add @avara-ui/progress`
   - Docs: https://avaraui.com/docs/nextjs/progress#upload-queue
2. **Circular ring** (`circular`): The value drawn as an animated ring with a centred percentage, replaceable with a count or an icon.
   - Live: https://avaraui.com/view/progress/circular
   - Best for: a goal or completion figure on a card or dashboard tile
   - Avoid if: you want to show progress along a line
   - Traits: ring, custom centre content, adjustable diameter and thickness
   - Install: `npx shadcn@latest add @avara-ui/progress`
   - Docs: https://avaraui.com/docs/nextjs/progress#circular-progress

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Progress` | `value` | `number` | `0` | The current progress value to display. |
| `Progress` | `max` | `number` | `100` | The maximum possible value. Used internally to calculate the percentage fill. |
| `Progress` | `variant` | `"default" \| "glass" \| "glow" \| "minimal"` | `"default"` | Determines the visual styling of the track background and the active indicator fill. |
| `Progress` | `color` | `"indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Applies the active color theme to the progress indicator. Accepts a named color or a custom hex code starting with `#`; the default and any unrecognised name follow the theme's `--primary`. |
| `Progress` | `barSize` | `"sm" \| "md" \| "lg"` | `"md"` | Adjusts the vertical thickness (height) of the progress bar track and indicator. |
| `Progress` | `indicatorClassName` | `string` | `undefined` | Optional Tailwind classes to append directly to the moving inner fill element. |
| `Progress` | `stages` | `{ from: number; color: ProgressColor }[]` | `undefined` | Colour by threshold. `from` is a percentage; each stage's colour applies from that point until the next stage. Also on `CircularProgress`. |
| `Progress` | `status` | `"active" \| "success" \| "warning" \| "error"` | `"active"` | Semantic override: emerald, amber or red replace the theme colour and any stage. Exposed as `data-status` on the element. Also on `CircularProgress`, where it colours the centre readout. |
| `Progress` | `indeterminate` | `boolean` | `false` | Unknown duration: a short bar slides along the track and `aria-busy` is set. Honours `prefers-reduced-motion`. |
| `Progress` | `tooltip` | `boolean \| (value, max) => ReactNode` | `false` | Hover readout in a bubble — at the fill's leading edge on the bar, above the ring on `CircularProgress`. `true` shows the percentage; a function formats it. Not shown while `indeterminate`. |
| `Progress` | `animate` | `boolean` | `true` | Fill from zero on mount and tween every later change of `value`; stage colours are crossed on the way. Also on `ProgressField`, `MultiProgress` and `CircularProgress`. Off under `prefers-reduced-motion`. |
| `Progress` | `duration` | `number` | `1200` | Length of the mount fill in milliseconds. Later changes take a slice proportional to how far they travel, so a 1% tick stays snappy. Set the same value on a `ProgressField` and its bar so the readout keeps step. Also on `MultiProgress` and `CircularProgress`. |
| `ProgressField` | `status` | `"active" \| "success" \| "warning" \| "error"` | `"active"` | Colours the readout and adds a glyph — a check on success, an alert on warning or error. |
| `ProgressField` | `hint` | `ReactNode` | `undefined` | One line under the bar, in the status colour when a status is set. |
| `ProgressField` | `label` | `ReactNode` | `undefined` | The text or React element to display on the top-left above the progress bar. |
| `ProgressField` | `value` | `number` | `0` | The current numerical value passed down to handle display formatting. |
| `ProgressField` | `max` | `number` | `100` | The maximum numerical value passed down to handle display formatting. |
| `ProgressField` | `showValue` | `boolean` | `true` | If true, displays the current value/percentage on the top-right above the progress bar. |
| `ProgressField` | `valueFormat` | `(value: number, max: number) => ReactNode` | `undefined` | A custom formatter function. If not provided, it defaults to calculating and displaying `[percentage]%`. |
| `MultiProgress` | `max` | `number` | `100` | The shared denominator every child segment measures its value against. |
| `MultiProgress` | `gap` | `number` | `0` | Pixels between segments. Any value above `0` also rounds each segment's ends; `0` fuses them into one continuous bar. |
| `MultiProgress` | `variant` | `"default" \| "glass" \| "glow" \| "minimal"` | `"default"` | Styles the shared track behind the segments. Segment fills are colored individually. |
| `MultiProgress` | `barSize` | `"sm" \| "md" \| "lg"` | `"md"` | Height of the shared track. Thicker tracks make multi-segment breakdowns easier to read. |
| `ProgressSegment` | `value` | `number` | `0` | This slice's portion of the parent's `max`. Must be rendered inside a `MultiProgress`. |
| `ProgressSegment` | `color` | `"indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Color for this slice alone, so one track can carry several themes. Supports custom hex codes. |
| `ProgressSegment` | `label` | `string` | `undefined` | Accessible name for the slice, also used as its native hover tooltip. |
| `CircularProgress` | `value` | `number` | `0` | The current progress value, drawn as a filled arc starting at twelve o'clock. |
| `CircularProgress` | `circleSize` | `number` | `120` | Outer diameter of the ring in pixels; the centred readout scales with it. The `glow` variant's halo fades out past this edge, the way a `box-shadow` does. |
| `CircularProgress` | `barSize` | `"sm" \| "md" \| "lg"` | `"md"` | Ring thickness, on the same scale as the bar — `5`, `9` and `14` pixels of stroke. |
| `CircularProgress` | `showValue` | `boolean` | `true` | Draws the percentage in the middle of the ring. Ignored when `children` are supplied. |
| `CircularProgress` | `children` | `ReactNode \| (value, max) => ReactNode` | `undefined` | Replaces the centred readout entirely — use it for a count, an icon, or a caption. As a function it receives `(value, max)` with the value counting up, so a custom centre animates with the arc. |
| `CircularProgress` | `trackClassName` | `string` | `undefined` | Optional classes for the unfilled ring underneath the arc. |

## Works with other components

- Pair `Progress` with [File Upload](https://avaraui.com/docs/nextjs/file-upload) queues and [Card](https://avaraui.com/docs/nextjs/card) storage/quota panels.
- Use [Loader](https://avaraui.com/docs/nextjs/loader) when task duration is unknown.

## How do stages and status work together?

`stages` (`{ from, color }[]`) colors the fill by threshold: the last stage whose `from` percentage has been reached wins, and the base `color` applies before the first. A non-`"active"` `status` overrides every stage with emerald, amber or red, and `ProgressField` adds a matching glyph.

## How do I give Progress a custom color?

Set `color` to a named theme (`"indigo"`, `"rose"`, `"emerald"`, `"amber"`, `"red"` or `"zinc"`) or a hex string beginning with `#`. The default is `"primary"`, which follows the theme's `--primary` token. Any other string, such as an `rgb()` value, falls back to that default.

## How do I show progress when the duration is unknown?

Set `indeterminate` on `Progress`. A short bar slides along the track, `value` is ignored, `aria-valuenow` is dropped and `aria-busy` is set. Users with `prefers-reduced-motion` get a still, full-width bar. For a spinner instead of a bar, use [Loader](https://avaraui.com/docs/nextjs/loader).

## How do I build a multi-segment storage bar with MultiProgress?

Nest `ProgressSegment` children inside `MultiProgress`, each with its own `value`, `color` and `label`. They all measure against the parent's `max`. A `gap` above `0` separates and rounds the segments. A segment rendered outside `MultiProgress` throws an error.

## How do I replace the center text of CircularProgress?

Pass `children`, either a node or a function `(value, max) => node` that receives the value as it counts up. This replaces the percentage, and `showValue` is then ignored. To keep the percentage but change its text, use `valueFormat`. `circleSize` sets the diameter in pixels.

## Is Progress accessible and does it respect reduced motion?

`Progress` renders `role="progressbar"` with `aria-valuemin`, `aria-valuemax` and `aria-valuenow`, plus an `aria-valuetext` such as `"45%, error"` when a status is set. Pass your own `aria-label`. Under `prefers-reduced-motion` the count-up tween is skipped and values snap to the target.

---

Live previews and every example: https://avaraui.com/docs/nextjs/progress
