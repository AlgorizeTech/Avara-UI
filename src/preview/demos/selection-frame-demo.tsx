"use client";

import { useState } from "react";
import {
  type FrameHandles,
  type FrameLine,
  SelectionFrame,
} from "@/components/custom/blocks/SelectionFrameBlock";

const colorMap: Record<string, string> = {
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  lavender: "#9b8afb",
  amber: "#f59e0b",
  blue: "#0d99ff",
};

const getThemeColor = (c: string) => {
  if (c.startsWith("#")) return c;
  return colorMap[c] || "var(--primary)";
};

const HEADLINE = "text-[28px] font-semibold text-foreground";
const TILE =
  "grid h-16 w-40 place-items-center rounded-2xl bg-[#F7F7F6] text-sm font-medium text-foreground dark:bg-background/50";
const BUTTON =
  "h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground";

export default function SelectionFrameDemo({
  color = "primary",
  handles = "square",
  line = "solid",
  animated = false,
  padding = 4,
  radius = 0,
  example = "default",
}: {
  color?: string;
  handles?: FrameHandles;
  line?: FrameLine;
  animated?: boolean;
  padding?: number;
  radius?: number;
  /** Which preview to render. */
  example?: "default" | "handles" | "lines" | "animated" | "usage" | "block" | "select";
}) {
  const accent = getThemeColor(color);
  const [selected, setSelected] = useState<string | null>("title");

  if (example === "handles") {
    return (
      <div className="relative z-10 flex min-h-[300px] w-full flex-wrap items-center justify-center gap-x-20 gap-y-16 px-6 pb-12 pt-8">
        {(["square", "circle"] as const).map((h) => (
          <SelectionFrame key={h} handles={h} padding={6} radius={24} color={accent} line={line} label={h}>
            <button type="button" className={BUTTON}>Get started</button>
          </SelectionFrame>
        ))}
      </div>
    );
  }

  if (example === "lines") {
    const lines: Array<{ label: string; line: FrameLine; dash?: [number, number] }> = [
      { label: "solid", line: "solid" },
      { label: "dashed · [4, 4]", line: "dashed" },
      { label: "long · [10, 6]", line: "long" },
      { label: "dashed · dash={[1, 3]}", line: "dashed", dash: [1, 3] },
    ];
    return (
      <div className="relative z-10 grid min-h-[300px] w-full grid-cols-1 place-items-center gap-x-12 gap-y-16 px-6 pb-12 pt-8 sm:grid-cols-2">
        {lines.map((l) => (
          <SelectionFrame
            key={l.label}
            line={l.line}
            dash={l.dash}
            padding={6}
            radius={22}
            color={accent}
            handles={handles}
            label={l.label}
          >
            <div className={TILE}>Layer</div>
          </SelectionFrame>
        ))}
      </div>
    );
  }

  if (example === "animated") {
    return (
      <div className="relative z-10 flex min-h-[300px] w-full flex-wrap items-center justify-center gap-x-20 gap-y-16 px-6 pb-12 pt-8">
        <SelectionFrame animated line="dashed" padding={6} radius={22} color={accent} label="animated · dashed">
          <div className={TILE}>Marching</div>
        </SelectionFrame>
        <SelectionFrame
          animated
          line="long"
          color="#e11d48"
          handles="circle"
          padding={6}
          radius={22}
          label="animated · long · circle"
        >
          <div className={TILE}>Ants</div>
        </SelectionFrame>
      </div>
    );
  }

  if (example === "usage") {
    return (
      <div className="relative z-10 flex min-h-[300px] w-full items-center justify-center px-6">
        <span className="text-center text-[42px] font-semibold leading-tight text-foreground">
          Draw attention to what{" "}
          <SelectionFrame animated line="dashed" padding={4} handles="circle" color={accent}>
            matters
          </SelectionFrame>
        </span>
      </div>
    );
  }

  if (example === "block") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-xl p-4 pb-16 sm:p-6 sm:pb-16 md:p-8 md:pb-16">
          <SelectionFrame
            inline={false}
            radius={radius}
            padding={padding}
            color={accent}
            handles={handles}
            line={line}
            animated={animated}
            label="Hero / Cover · 1440 × 720"
            className="mx-auto w-full max-w-xs"
          >
            <div className="space-y-3 rounded-[1.75rem] bg-card p-4 text-card-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60">
              <div className="h-28 rounded-[1.25rem] bg-gradient-to-br from-sky-400/70 to-indigo-500/70" />
              <div className="space-y-1 px-1 pb-1">
                <p className="text-sm font-medium text-foreground">Hero / Cover</p>
                <p className="text-xs text-muted-foreground">Auto layout · Fill</p>
              </div>
            </div>
          </SelectionFrame>
        </div>
      </div>
    );
  }

  if (example === "select") {
    const layers = [
      {
        id: "avatar",
        label: "Avatar · 56",
        radius: 34,
        node: (
          <button
            type="button"
            aria-label="Avatar"
            className="block size-14 rounded-full bg-gradient-to-br from-amber-300 to-rose-400"
          />
        ),
      },
      {
        id: "title",
        label: "Title · 20",
        radius: 10,
        node: <button type="button" className="block text-xl font-semibold text-foreground">Mira Okafor</button>,
      },
      {
        id: "action",
        label: "Button · Primary",
        radius: 24,
        node: <button type="button" className={BUTTON}>Follow</button>,
      },
    ];
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
          <div
            onClick={() => setSelected(null)}
            className="mx-auto flex w-full max-w-xs flex-col items-center gap-14 rounded-[1.75rem] bg-card px-6 pb-14 pt-8 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60"
          >
            {layers.map((l) => (
              <div key={l.id} onClick={(e) => { e.stopPropagation(); setSelected(l.id); }}>
                <SelectionFrame
                  active={selected === l.id}
                  padding={6}
                  radius={l.radius}
                  color={accent}
                  handles={handles}
                  label={l.label}
                >
                  {l.node}
                </SelectionFrame>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative z-10 flex min-h-[300px] w-full items-center justify-center px-6 pb-8">
      <SelectionFrame
        padding={6}
        color={accent}
        handles={handles}
        line={line}
        animated={animated}
        radius={radius}
        label="Headline · 28"
      >
        <span className={HEADLINE}>Consistent by Default</span>
      </SelectionFrame>
    </div>
  );
}
