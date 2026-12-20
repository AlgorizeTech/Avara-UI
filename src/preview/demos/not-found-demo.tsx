"use client";

import type { ComponentProps } from "react";
import { AnimatedBeamNotFoundSection } from "@/components/custom/blocks/NotFoundAnimatedBeamBlock";
import { BrokenLinkNotFoundSection } from "@/components/custom/blocks/NotFoundBrokenLinkBlock";
import { HyperspaceNotFoundSection } from "@/components/custom/blocks/NotFoundHyperspaceBlock";
import { MapNotFoundSection } from "@/components/custom/blocks/NotFoundMapBlock";
import { SearchNotFoundSection } from "@/components/custom/blocks/NotFoundSearchBlock";

type Design = {
  hyperspace: ComponentProps<typeof HyperspaceNotFoundSection>;
  blueprint: ComponentProps<typeof AnimatedBeamNotFoundSection>;
  search: ComponentProps<typeof SearchNotFoundSection>;
  "broken-link": ComponentProps<typeof BrokenLinkNotFoundSection>;
  map: ComponentProps<typeof MapNotFoundSection>;
};

/** Picks one of the five designs and renders it as is: the docs examples pass the props. */
export default function NotFoundDemo({
  variant = "hyperspace",
  ...props
}: { variant?: keyof Design } & Design[keyof Design]) {
  switch (variant) {
    case "blueprint":
      return <AnimatedBeamNotFoundSection {...props} />;
    case "search":
      return <SearchNotFoundSection {...props} />;
    case "broken-link":
      return <BrokenLinkNotFoundSection {...props} />;
    case "map":
      return <MapNotFoundSection {...props} />;
    default:
      return <HyperspaceNotFoundSection {...props} />;
  }
}
