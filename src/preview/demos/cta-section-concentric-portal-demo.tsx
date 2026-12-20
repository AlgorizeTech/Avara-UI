"use client";

import { CtaSectionConcentricPortal, type CtaSectionConcentricPortalProps } from "@/components/custom/blocks/CtaSectionConcentricPortalBlock";
import { CtaSectionStage } from "./cta-section-demo";

export default function CtaSectionConcentricPortalDemo(props: CtaSectionConcentricPortalProps) {
  return <CtaSectionStage {...props} Cta={CtaSectionConcentricPortal} />;
}
