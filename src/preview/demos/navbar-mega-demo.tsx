"use client";

import { NavbarMegaBlock, type NavbarMegaProps } from "@/components/custom/blocks/NavbarMegaBlock";

export default function NavbarMegaDemo({ color = "primary", logoText = "Lumen" }: Pick<NavbarMegaProps, "color" | "logoText">) {
  return <NavbarMegaBlock color={color} logoText={logoText} />;
}
