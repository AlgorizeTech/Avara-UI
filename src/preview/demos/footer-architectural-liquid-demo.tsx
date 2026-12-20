"use client";

import { FooterArchitecturalLiquid } from "@/components/custom/blocks/FooterArchitecturalLiquidBlock";
import { accentStyle } from "@/lib/accent";

export default function FooterArchitecturalLiquidDemo({
  color,
  ...props
}: React.ComponentProps<typeof FooterArchitecturalLiquid>) {
  return (
    <div
      style={accentStyle(color)}
      className="w-full flex items-center justify-center transition-colors"
    >
      <FooterArchitecturalLiquid color={color} {...props} />
    </div>
  );
}
