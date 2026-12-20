"use client";

import {
  NavbarSimpleEngine,
  type NavbarSimpleProps,
} from "@/components/custom/ui/navbar-simple-kit";

export type { NavbarSimpleProps } from "@/components/custom/ui/navbar-simple-kit";

const SURFACE = "bg-background";

/** Navbar Simple: a solid bar. */
export function NavbarSimpleBlock(props: NavbarSimpleProps) {
  return <NavbarSimpleEngine surface={SURFACE} {...props} />;
}

export default NavbarSimpleBlock;
