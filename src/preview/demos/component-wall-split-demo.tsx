"use client";

import { ComponentWallSplit } from "@/components/custom/blocks/ComponentWallSplitBlock";
import { ComponentWallHero, type ComponentWallHeroProps } from "./component-wall-demo";

export default function ComponentWallSplitDemo(props: ComponentWallHeroProps) {
  return <ComponentWallHero {...props} Wall={ComponentWallSplit} />;
}
