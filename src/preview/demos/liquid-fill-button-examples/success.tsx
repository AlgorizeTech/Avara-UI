"use client";

import { LiquidFillButton } from "@/components/custom/blocks/LiquidFillButton";

/** Saving a document: a spinner while the request runs, then green liquid and a message. */
export default function SaveButton() {
  return (
    <div className="flex min-h-[260px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <LiquidFillButton
        tone="success"
        loadingText="Saving…"
        doneText="Saved"
        resetAfter={1800}
        // Stand-in for your own request.
        action={() => new Promise((resolve) => setTimeout(resolve, 1400))}
      >
        Save changes
      </LiquidFillButton>
    </div>
  );
}
