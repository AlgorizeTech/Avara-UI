"use client";

import { NavbarPillBlock, type NavbarPillProps } from "@/components/custom/blocks/NavbarPillBlock";

export default function NavbarPillDemo({ color = "primary", logoText = "Lumen" }: Pick<NavbarPillProps, "color" | "logoText">) {
  return <NavbarPillBlock color={color} logoText={logoText} />;
}
