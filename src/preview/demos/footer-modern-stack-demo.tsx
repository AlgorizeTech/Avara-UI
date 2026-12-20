"use client";

import { FooterModernStack } from "@/components/custom/blocks/FooterModernStackBlock";
import { accentStyle } from "@/lib/accent";

export default function FooterModernStackDemo({
  color,
  ...props
}: React.ComponentProps<typeof FooterModernStack>) {
  return (
    <div
      style={accentStyle(color)}
      className="w-full flex items-center justify-center transition-colors"
    >
      <FooterModernStack color={color} {...props} />
    </div>
  );
}
