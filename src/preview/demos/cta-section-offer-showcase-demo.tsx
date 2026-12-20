"use client";

import { CtaSectionOfferShowcase, type CtaSectionOfferShowcaseProps } from "@/components/custom/blocks/CtaSectionOfferShowcaseBlock";
import { CtaSectionStage } from "./cta-section-demo";

export default function CtaSectionOfferShowcaseDemo(props: CtaSectionOfferShowcaseProps) {
  return <CtaSectionStage {...props} Cta={CtaSectionOfferShowcase} />;
}
