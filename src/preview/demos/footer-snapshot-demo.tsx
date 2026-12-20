"use client";

import { FooterSnapshot } from "@/components/custom/blocks/FooterSnapshotBlock";
import { accentStyle } from "@/lib/accent";

export default function FooterSnapshotDemo({
  color,
  ...props
}: React.ComponentProps<typeof FooterSnapshot>) {
  return (
    <div
      style={accentStyle(color)}
      className="w-full flex items-center justify-center transition-colors"
    >
      <FooterSnapshot color={color} {...props} />
    </div>
  );
}
