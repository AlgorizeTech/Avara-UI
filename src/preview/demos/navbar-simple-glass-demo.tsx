"use client";

import {
  NavbarSimpleGlassBlock,
  type NavbarSimpleGlassProps,
} from "@/components/custom/blocks/NavbarSimpleGlassBlock";

export default function NavbarSimpleGlassDemo({
  color = "primary",
  logoText = "Lumen",
  layout = "left",
}: Pick<NavbarSimpleGlassProps, "color" | "logoText" | "layout">) {
  return <NavbarSimpleGlassBlock color={color} logoText={logoText} layout={layout} />;
}
