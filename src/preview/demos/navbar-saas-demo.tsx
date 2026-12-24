"use client";

import { NavbarSaasBlock } from "@/components/custom/blocks/NavbarSaasBlock";

export default function NavbarSaasDemo({
  logoText = "Lumen",
  scrolled = false,
}: {
  logoText?: string;
  scrolled?: boolean;
}) {
  // The docs frame never scrolls, so `scrolled` stands in for the page's scroll position.
  return (
    <div className="w-full min-h-[22rem] bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,color-mix(in_oklab,var(--primary)_14%,transparent),transparent_70%)]">
      <NavbarSaasBlock logoText={logoText} scrolled={scrolled} sticky={false} />
    </div>
  );
}
