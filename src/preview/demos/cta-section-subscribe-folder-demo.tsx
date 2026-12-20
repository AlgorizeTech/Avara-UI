"use client";

import { CtaSectionSubscribeFolder, type CtaSectionSubscribeFolderProps } from "@/components/custom/blocks/CtaSectionSubscribeFolderBlock";
import { CtaSectionStage } from "./cta-section-demo";

export default function CtaSectionSubscribeFolderDemo(props: CtaSectionSubscribeFolderProps) {
  return <CtaSectionStage {...props} Cta={CtaSectionSubscribeFolder} />;
}
