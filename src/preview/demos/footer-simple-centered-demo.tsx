"use client";

import { FooterSimpleCentered } from "@/components/custom/blocks/FooterSimpleCenteredBlock";
import { accentStyle } from "@/lib/accent";

export default function FooterSimpleCenteredDemo({
  color,
  ...props
}: React.ComponentProps<typeof FooterSimpleCentered>) {
  return (
    <div
      style={accentStyle(color)}
      className="w-full flex items-center justify-center transition-colors"
    >
      <FooterSimpleCentered color={color} {...props} />
    </div>
  );
}
