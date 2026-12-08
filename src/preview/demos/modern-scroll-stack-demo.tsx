"use client";

import React, { useRef } from "react";
import {
  ModernScrollStack,
  type ModernScrollStackProps,
} from "@/components/custom/blocks/ModernScrollStackBlock";

export default function ModernScrollStackDemo(props: ModernScrollStackProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <div ref={scrollerRef} className="h-[560px] w-full overflow-y-auto overflow-x-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <ModernScrollStack scrollerRef={scrollerRef} {...props} />
        </div>
      </div>
    </div>
  );
}
