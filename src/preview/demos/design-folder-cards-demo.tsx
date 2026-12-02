"use client";

import { DesignFolderCards } from "@/components/custom/blocks/DesignFolderCards";

export default function DesignFolderCardsDemo({
  color = "primary",
}: {
  color?: string;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <DesignFolderCards color={color} />
      </div>
    </div>
  );
}
