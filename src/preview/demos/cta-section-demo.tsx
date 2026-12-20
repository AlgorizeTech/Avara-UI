"use client";

import type { ElementType } from "react";
import {
  CTASection,
  CtaSectionProps,
} from "@/components/custom/blocks/CtaSectionBlock";

/** The frame every call-to-action design previews in; `Cta` is the item under test. */
export function CtaSectionStage({ Cta = CTASection, ...props }: CtaSectionProps & { Cta?: ElementType }) {
  return (
    <div className="w-full max-w-full flex items-center justify-center transition-colors duration-300 relative rounded-2xl">
      <div className="relative z-10 w-full max-w-full min-w-0 flex justify-center">
        <Cta {...props} />
      </div>
    </div>
  );
}

export default function CtaSectionDemo(props: CtaSectionProps) {
  return <CtaSectionStage {...props} />;
}
