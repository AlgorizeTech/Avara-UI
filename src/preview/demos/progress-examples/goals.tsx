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
