"use client";

import { FooterEditorialCard } from "@/components/custom/blocks/FooterEditorialCardBlock";
import { accentStyle } from "@/lib/accent";

export default function FooterEditorialCardDemo({
  color,
  ...props
}: React.ComponentProps<typeof FooterEditorialCard>) {
  return (
    <div
      style={accentStyle(color)}
      className="w-full flex items-center justify-center transition-colors"
    >
      <FooterEditorialCard color={color} {...props} />
    </div>
  );
}
