"use client";

import { ComponentWallPersistentBackground } from "@/components/custom/blocks/ComponentWallPersistentBackgroundBlock";
import { ComponentWallHero, type ComponentWallHeroProps } from "./component-wall-demo";

export default function ComponentWallPersistentBackgroundDemo(props: ComponentWallHeroProps) {
  return <ComponentWallHero {...props} Wall={ComponentWallPersistentBackground} />;
}
