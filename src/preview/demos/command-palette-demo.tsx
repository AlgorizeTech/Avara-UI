"use client";

import {
  CommandPalette,
  type CommandPaletteVariant,
} from "@/components/custom/blocks/CommandPaletteBlock";

export default function CommandPaletteDemo({
  variant = "linear",
}: {
  variant?: CommandPaletteVariant;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-2xl p-4 sm:p-6 md:p-8">
        <CommandPalette variant={variant} />
      </div>
    </div>
  );
}
