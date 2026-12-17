"use client";

import { FooterMarvella, type FooterMarvellaProps } from "@/components/custom/blocks/FooterMarvellaBlock";

export default function FooterMarvellaDemo(props: FooterMarvellaProps) {
  return (
    <div className="w-full">
      <FooterMarvella {...props} />
    </div>
  );
}
