"use client";

import { FooterAnimora, type FooterAnimoraProps } from "@/components/custom/blocks/FooterAnimoraBlock";

export default function FooterAnimoraDemo(props: FooterAnimoraProps) {
  return (
    <div className="w-full">
      <FooterAnimora {...props} />
    </div>
  );
}
