"use client";

import { FooterWordmarkGlow } from "@/components/custom/blocks/FooterWordmarkGlowBlock";
import { accentStyle } from "@/lib/accent";

export default function FooterWordmarkGlowDemo({
  color,
  ...props
}: React.ComponentProps<typeof FooterWordmarkGlow>) {
  return (
    <div
      style={accentStyle(color)}
      className="w-full flex items-center justify-center transition-colors"
    >
      <FooterWordmarkGlow color={color} {...props} />
    </div>
  );
}
