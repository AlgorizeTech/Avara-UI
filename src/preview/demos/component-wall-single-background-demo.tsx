"use client";

import { ComponentWallSingleBackground } from "@/components/custom/blocks/ComponentWallSingleBackgroundBlock";
import { ComponentWallHero, type ComponentWallHeroProps } from "./component-wall-demo";

export default function ComponentWallSingleBackgroundDemo(props: ComponentWallHeroProps) {
  return <ComponentWallHero {...props} Wall={ComponentWallSingleBackground} />;
}
