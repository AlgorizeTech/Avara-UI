"use client";

import { FloatingContactButtonBlock } from "@/components/custom/blocks/FloatingContactButtonBlock";

export default function FloatingContactButtonDemo({
  variant = "chat",
  position = "bottom-right",
  defaultOpen = true,
  renderKey = 0,
}: {
  variant?: "chat" | "menu";
  position?: "bottom-right" | "bottom-left";
  defaultOpen?: boolean;
  renderKey?: number;
}) {
  return (
    <div className="relative min-h-[660px] w-full overflow-hidden">
      <FloatingContactButtonBlock
        key={`${renderKey}-${variant}-${position}-${defaultOpen}`}
        variant={variant}
        position={position}
        containerMode="absolute"
        defaultOpen={defaultOpen}
      />
    </div>
  );
}
