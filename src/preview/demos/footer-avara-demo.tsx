"use client";

import { FooterAvara, type FooterAvaraProps } from "@/components/custom/blocks/FooterAvaraBlock";

export default function FooterAvaraDemo(props: FooterAvaraProps) {
  return (
    <div className="w-full">
      <FooterAvara {...props} />
    </div>
  );
}
