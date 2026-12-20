"use client";

import { forwardRef } from "react";
import {
  ComponentWallBase,
  type ComponentWallProps as ComponentWallBaseProps,
} from "@/components/custom/ui/component-wall-kit";

export type { ComponentWallItem } from "@/components/custom/ui/component-wall-kit";

export type ComponentWallProps = Omit<ComponentWallBaseProps, "layout">;

/** Centred copy between two walls of screenshots, a camera on each. */
export const ComponentWall = forwardRef<HTMLElement, ComponentWallProps>((props, ref) => (
  <ComponentWallBase {...props} ref={ref} layout="center" />
));
ComponentWall.displayName = "ComponentWall";

export default ComponentWall;
