"use client";

import { FooterArtora, type FooterArtoraProps } from "@/components/custom/blocks/FooterArtoraBlock";

export default function FooterArtoraDemo(props: FooterArtoraProps) {
  return (
    <div className="w-full">
      <FooterArtora {...props} />
    </div>
  );
}
