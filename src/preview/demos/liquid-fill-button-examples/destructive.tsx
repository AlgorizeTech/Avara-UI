"use client";

import { LiquidFillButton } from "@/components/custom/blocks/LiquidFillButton";

/** Deleting a project: the request runs, then deep red liquid fills and the button says Deleted. */
export default function DeleteButton() {
  return (
    <div className="flex min-h-[260px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <LiquidFillButton
        tone="destructive"
        loadingText="Deleting…"
        doneText="Project deleted"
        resetAfter={1800}
        // Stand-in for your own request.
        action={() => new Promise((resolve) => setTimeout(resolve, 1400))}
      >
        Delete project
      </LiquidFillButton>
    </div>
  );
}
