"use client";

import { NavbarBlock, type NavbarColor } from "@/components/custom/blocks/NavbarBlock";

export default function NavbarDemo({
  color = "primary",
  logoText = "NUTRIFY",
}: {
  color?: NavbarColor;
  logoText?: string;
}) {
  return <NavbarBlock color={color} logoText={logoText} />;
}
