"use client";

import { CtaSectionTablet, type CtaSectionTabletProps } from "@/components/custom/blocks/CtaSectionTabletBlock";

export default function CtaSectionTabletDemo(props: CtaSectionTabletProps) {
  return (
    <div className="w-full max-w-full min-w-0">
      <CtaSectionTablet {...props} />
    </div>
  );
}
