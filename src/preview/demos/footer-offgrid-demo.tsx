"use client";

import { FooterOffgrid, type FooterOffgridProps } from "@/components/custom/blocks/FooterOffgridBlock";

export default function FooterOffgridDemo(props: FooterOffgridProps) {
  return (
    <div className="w-full">
      <FooterOffgrid {...props} />
    </div>
  );
}
