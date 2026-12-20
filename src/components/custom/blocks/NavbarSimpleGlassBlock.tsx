"use client";

import {
  NavbarSimpleEngine,
  type NavbarSimpleProps,
} from "@/components/custom/ui/navbar-simple-kit";

export type { NavbarSimpleProps as NavbarSimpleGlassProps } from "@/components/custom/ui/navbar-simple-kit";

const SURFACE = "bg-background/60 backdrop-blur-xl";

/** Navbar Simple Glass: a frosted bar that blurs the page scrolling under it. */
export function NavbarSimpleGlassBlock(props: NavbarSimpleProps) {
  return <NavbarSimpleEngine surface={SURFACE} {...props} />;
}

export default NavbarSimpleGlassBlock;
