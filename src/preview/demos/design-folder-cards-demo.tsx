"use client";

import { DesignFolderCards } from "@/components/custom/blocks/DesignFolderCards";

export default function DesignFolderCardsDemo({
  color = "primary",
}: {
  color?: string;
}) {
  return (
    <div className="w-full p-2 sm:p-6 overflow-hidden flex flex-col justify-center items-center rounded-2xl border border-border bg-background">
      <DesignFolderCards color={color} />
    </div>
  );
}
