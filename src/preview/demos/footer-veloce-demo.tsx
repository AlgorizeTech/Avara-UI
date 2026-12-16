"use client";

import { FooterVeloce, type FooterVeloceProps } from "@/components/custom/blocks/FooterVeloceBlock";

export default function FooterVeloceDemo(props: FooterVeloceProps) {
  return (
    <div className="w-full">
      <FooterVeloce {...props} />
    </div>
  );
}
