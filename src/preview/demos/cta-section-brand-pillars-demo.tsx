"use client";

import { CtaSectionBrandPillars, type CtaSectionBrandPillarsProps } from "@/components/custom/blocks/CtaSectionBrandPillarsBlock";
import { CtaSectionStage } from "./cta-section-demo";

export default function CtaSectionBrandPillarsDemo(props: CtaSectionBrandPillarsProps) {
  return <CtaSectionStage {...props} Cta={CtaSectionBrandPillars} />;
}
