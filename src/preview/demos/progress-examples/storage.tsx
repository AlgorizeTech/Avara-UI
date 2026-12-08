"use client";

import {
  MultiProgress,
  ProgressSegment,
} from "@/components/custom/blocks/ProgressBlock";
import { VerticalTabs } from "@/components/custom/blocks/VerticalTabs";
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
          <VerticalTabs
            variant="pill"
            bare
            className="gap-4"
            contentClassName="rounded-none bg-transparent p-0 shadow-none ring-0 md:p-0 dark:ring-0"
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
