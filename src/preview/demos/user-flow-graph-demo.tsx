"use client";

import { UserFlowGraph } from "@/components/custom/blocks/UserFlowGraphBlock";

export default function UserFlowGraphDemo({ color = "primary" }: { color?: string }) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <UserFlowGraph color={color} />
      </div>
    </div>
  );
}
