"use client";

import React from "react";
import SplitFlap, { SplitFlapProps } from "@/components/custom/motion/split-flap";

export default function SplitFlapMotionDemo(props: SplitFlapProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <SplitFlap {...props} />
      </div>
    </div>
  );
}
