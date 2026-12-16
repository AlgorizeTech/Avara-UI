"use client";

import { FooterOrbique, type FooterOrbiqueProps } from "@/components/custom/blocks/FooterOrbiqueBlock";

export default function FooterOrbiqueDemo(props: FooterOrbiqueProps) {
  return (
    <div className="w-full">
      <FooterOrbique {...props} />
    </div>
  );
}
