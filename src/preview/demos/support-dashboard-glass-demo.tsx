"use client";

import {
  SupportDashboardGlass,
  type SupportColor,
  type SupportLayout,
} from "@/components/custom/blocks/SupportDashboardGlassBlock";
import { sampleData } from "./support-demo";

export default function SupportDashboardGlassDemo({
  color: pickedColor = "primary",
  layout = "chat",
  bgImage,
  ...props
}: {
  color?: SupportColor | "lavender";
  layout?: SupportLayout;
  bgImage?: string;
}) {
  // No lavender palette and no hex support: "primary" follows --primary, which
  // the sandbox points at the picked swatch.
  const color: SupportColor =
    pickedColor === "lavender" ? "primary" : pickedColor;

  return (
    <div className="w-full flex items-center justify-center">
      <SupportDashboardGlass
        key={`glass-${color}-${layout}-${bgImage || ""}`}
        color={color}
        layout={layout}
        bgImage={bgImage}
        data={sampleData}
        {...props}
      />
    </div>
  );
}
