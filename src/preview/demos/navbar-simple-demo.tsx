"use client";

import {
  NavbarSimpleBlock,
  type NavbarSimpleProps,
} from "@/components/custom/blocks/NavbarSimpleBlock";

export default function NavbarSimpleDemo({
  color = "primary",
  logoText = "Lumen",
  layout = "left",
  variant = "default",
}: Pick<NavbarSimpleProps, "color" | "logoText" | "layout" | "variant">) {
  return <NavbarSimpleBlock color={color} logoText={logoText} layout={layout} variant={variant} />;
}
