"use client";

import { CtaSectionMobileApp, type CtaSectionMobileAppProps } from "@/components/custom/blocks/CtaSectionMobileAppBlock";
import { CtaSectionStage } from "./cta-section-demo";

export default function CtaSectionMobileAppDemo(props: CtaSectionMobileAppProps) {
  return <CtaSectionStage {...props} Cta={CtaSectionMobileApp} />;
}
