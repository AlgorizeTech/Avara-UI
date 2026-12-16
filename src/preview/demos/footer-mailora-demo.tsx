"use client";

import { FooterMailora, type FooterMailoraProps } from "@/components/custom/blocks/FooterMailoraBlock";

export default function FooterMailoraDemo(props: FooterMailoraProps) {
  return (
    <div className="w-full">
      <FooterMailora {...props} />
    </div>
  );
}
