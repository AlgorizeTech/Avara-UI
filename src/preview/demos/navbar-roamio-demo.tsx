"use client";

import {
  NavbarRoamioBlock,
  type NavbarRoamioProps,
} from "@/components/custom/blocks/NavbarRoamioBlock";

export function NavbarRoamioDemo(props: NavbarRoamioProps) {
  return (
    <div className="min-h-[810px] w-full bg-[#FAFAFA]">
      <NavbarRoamioBlock
        nonSticky
        hideMobileBottomNav
        {...props}
      />
    </div>
  );
}

export default NavbarRoamioDemo;
