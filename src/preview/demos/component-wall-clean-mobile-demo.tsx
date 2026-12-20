"use client";

import { ComponentWallCleanMobile } from "@/components/custom/blocks/ComponentWallCleanMobileBlock";
import { ComponentWallHero, type ComponentWallHeroProps } from "./component-wall-demo";

export default function ComponentWallCleanMobileDemo(props: ComponentWallHeroProps) {
  return <ComponentWallHero {...props} Wall={ComponentWallCleanMobile} />;
}
