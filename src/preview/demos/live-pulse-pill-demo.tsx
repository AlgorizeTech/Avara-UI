"use client";

import { LivePulsePill } from "@/components/custom/blocks/LivePulsePillBlock";

export default function LivePulsePillDemo({
  variant = "default",
  title = "Live Session",
  actionLabel = "Join Now",
  count,
  themeColor,
}: {
  variant?: "default" | "pulse" | "solid";
  title?: string;
  actionLabel?: string;
  count?: number | string;
  themeColor?: string;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto flex min-h-[200px] w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
        <LivePulsePill
          variant={variant}
          title={title}
          actionLabel={actionLabel}
          count={count}
          themeColor={themeColor}
        />
      </div>
    </div>
  );
}
